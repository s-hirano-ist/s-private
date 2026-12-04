import Foundation
import Network
import Observation
import SPrivateAPI

@MainActor
@Observable
final class RssReaderModel {
    private(set) var snapshot = RssSnapshot()
    private(set) var newUnreadEntries: [RssEntry] = []
    private(set) var isRecoveringUnread = false
    private var previewFeeds: [RssFeed]?
    var displayFeeds: [RssFeed] { previewFeeds ?? snapshot.feeds }
    private(set) var isLoading = false
    private(set) var isMutating = false
    private(set) var isComplete = false
    var errorMessage: String? { operationError ?? synchronizationFailure?.message }
    private(set) var importSummary: String?
    private(set) var isOnline = true
    private(set) var scope = ""
    private(set) var sessionID = UUID()
    private(set) var identityID = UUID()
    private(set) var dataRevision = 0
    private(set) var unreadBaseline = 0
    private(set) var pendingKeys: Set<String> = []
    private(set) var isClearingCache = false
    private var operationError: String?
    private var synchronizationFailure: (message: String, isConnectionFailure: Bool)?
    private var firstPageCounts: [RssList: Int] = [:]
    @ObservationIgnored private let cache: RssCacheStore
    @ObservationIgnored private let client: any RssClient
    @ObservationIgnored private let authenticated: () -> Bool
    @ObservationIgnored private var loadingTask: Task<Void, Never>?
    @ObservationIgnored private var metadataTask: Task<Void, Never>?
    @ObservationIgnored private var restorationTask: Task<Void, Never>?
    @ObservationIgnored private var clearTask: Task<Void, Never>?
    @ObservationIgnored private var mutationTask: Task<Void, Never>?
    @ObservationIgnored private var importParsingTask: Task<[RssImportBatch], Error>?
    @ObservationIgnored private var monitor: NWPathMonitor?
    @ObservationIgnored private var session = RssSession()
    @ObservationIgnored private var readVersion = UUID()
    @ObservationIgnored private var metadataFence: RssSession?
    @ObservationIgnored private var lastAttempt: Date?
    @ObservationIgnored private var fixtureMode = false
    @ObservationIgnored private var needsReload = false
    @ObservationIgnored private var cacheDirty = false
    @ObservationIgnored private var pendingReads: Set<String> = []
    @ObservationIgnored private var unreadIDs: Set<String> = []
    @ObservationIgnored private var mutations: [Mutation] = []
    @ObservationIgnored private var allMutations: [UUID: Mutation] = [:]
    @ObservationIgnored private var hasActiveWrite = false

    @ObservationIgnored private var firstPages: Set<RssList> = []
    @ObservationIgnored private var refreshWaiters: [UUID: (RssList, CheckedContinuation<Void, Never>)] = [:]

    private enum Superseded: Error { case read }
    private typealias Work = @MainActor (RssSession) async throws -> Void
    @MainActor
    private final class Mutation {
        let id = UUID()
        let key: String
        let reads: Set<String>
        let bulk: Bool
        let steps: [Work]
        var next = 0
        var succeeded = true
        var continuation: CheckedContinuation<Bool, Never>?
        init(key: String, reads: Set<String>, bulk: Bool, steps: [Work], continuation: CheckedContinuation<Bool, Never>) {
            self.key = key
            self.reads = reads
            self.bulk = bulk
            self.steps = steps
            self.continuation = continuation
        }
        func finish(_ success: Bool) {
            continuation?.resume(returning: success)
            continuation = nil
        }
    }

    init(cache: RssCacheStore, client: any RssClient, authenticated: @escaping () -> Bool = { true }, monitorNetwork: Bool = true) {
        self.cache = cache
        self.client = client
        self.authenticated = authenticated
        if monitorNetwork {
            let monitor = NWPathMonitor()
            self.monitor = monitor
            monitor.pathUpdateHandler = { [weak self] path in
                let online = path.status == .satisfied
                Task { @MainActor [weak self] in self?.setOnline(online) }
            }
            monitor.start(queue: DispatchQueue(label: "ist.s-hirano.rss.connectivity"))
        }
    }
    deinit { monitor?.cancel() }

    func configure(owner: String, endpoint: String, signedIn: Bool) {
        let next = signedIn ? "\(owner.utf8.count):\(owner):\(endpoint)" : ""
        guard next != scope else { return }
        identityID = UUID()
        invalidateSession()
        scope = next
        snapshot = RssSnapshot()
        isComplete = false
        operationError = nil
        synchronizationFailure = nil
        importSummary = nil
        changed()
        guard !next.isEmpty else { return }
        restoreCurrentCache()
    }

    private func restoreCurrentCache() {
        let next = scope
        let current = session
        let clearing = clearTask
        restorationTask = Task { [weak self] in
            guard let self else { return }
            await clearing?.value
            do {
                let saved = try await cache.load(scope: next)
                try check(current)
                if let saved { snapshot = saved; isComplete = true; changed() }
            } catch { report(error, session: current) }
        }
    }

    func restoreCache() async { await restorationTask?.value }

    func totalCount(for list: RssList) -> Int? {
        if list == .unread && !newUnreadEntries.isEmpty { return firstPageCounts[.unread] }
        if isComplete {
            return list == .unread ? snapshot.unread.count : snapshot.saved.count
        }
        return firstPageCounts[list]
    }

    func setOnline(_ online: Bool) {
        guard online != isOnline else { return }
        isOnline = online
        lastAttempt = nil
        if !online {
            invalidateSession()
            if !isComplete && !scope.isEmpty { restoreCurrentCache() }
        }
    }

    // Readers only download DB metadata. The server Cron polls external feeds.
    func synchronize(manual: Bool = false) async {
        await restoreCache()
        await startSynchronization(manual: manual)?.value
    }

    func synchronizeAfterForeground() async {
        let current = session
        await synchronize()
        guard session === current, canMutate, !Task.isCancelled,
            synchronizationFailure?.isConnectionFailure == true else { return }
        do { try await Task.sleep(for: .seconds(2)) } catch { return }
        guard session === current, synchronizationFailure?.isConnectionFailure == true else { return }
        await startSynchronization(bypassThrottle: true)?.value
    }

    // Pull-to-refresh releases after the first page of a background download.
    func refresh(_ list: RssList) async {
        let current = session
        await restoreCache()
        guard session === current, !Task.isCancelled,
            startSynchronization(manual: true) != nil, !firstPages.contains(list) else { return }
        let id = UUID()
        await withTaskCancellationHandler {
            await withCheckedContinuation { continuation in
                guard !Task.isCancelled else { continuation.resume(); return }
                refreshWaiters[id] = (list, continuation)
            }
        } onCancel: {
            Task { @MainActor [weak self] in self?.refreshWaiters.removeValue(forKey: id)?.1.resume() }
        }
    }

    private func startSynchronization(manual: Bool = false, bypassThrottle: Bool = false) -> Task<Void, Never>? {
        guard !fixtureMode, canMutate, !Task.isCancelled else { return nil }
        if let loadingTask { return loadingTask }
        guard manual || bypassThrottle || lastAttempt.map({ Date().timeIntervalSince($0) >= 300 }) != false else { return nil }
        lastAttempt = .now
        let current = session
        isLoading = true
        firstPages = []
        if manual {
            operationError = nil
            synchronizationFailure = nil
        }
        let task = Task { [weak self] in
            guard let self else { return }
            await reload(current)
            guard session === current else { return }
            loadingTask = nil
            isLoading = false
            finishRefreshWaiters()
        }
        loadingTask = task
        return task
    }

    private func receivedFirstPage(_ list: RssList) {
        firstPages.insert(list)
        let completed = refreshWaiters.filter { $0.value.0 == list }
        for (id, waiter) in completed {
            refreshWaiters.removeValue(forKey: id)
            waiter.1.resume()
        }
    }

    private func finishRefreshWaiters() {
        let waiters = refreshWaiters.values.map { $0.1 }
        refreshWaiters.removeAll()
        for waiter in waiters { waiter.resume() }
    }

    private var hasPendingWrites: Bool { hasActiveWrite || !mutations.isEmpty }

    // One metadata downloader; mutations fence its results and defer the replacement pass.
    private func reload(_ current: RssSession) async {
        guard session === current, current.isValid else { return }
        needsReload = true
        if let metadataTask { await metadataTask.value; return }
        guard !hasPendingWrites else { return }
        let task = Task { [weak self] in
            guard let self else { return }
            defer { if session === current { metadataTask = nil } }
            while needsReload && !hasPendingWrites && session === current && current.isValid {
                needsReload = false
                let version = readVersion
                do {
                    try await loadAll(current, version: version)
                    try checkRead(current, version)
                    synchronizationFailure = nil
                } catch {
                    guard session === current, current.isValid,
                        !MobileOperationError.isCancellation(error, taskIsCancelled: Task.isCancelled) else { return }
                    if readVersion != version || error is Superseded {
                        needsReload = true
                    } else {
                        discardUnreadPreview()
                        if let message = message(error) {
                            synchronizationFailure = (message, MobileOperationError.isConnectionFailure(error))
                        }
                    }
                }
            }
        }
        metadataTask = task
        await task.value
    }

    private func loadAll(_ current: RssSession, version: UUID) async throws {
        let fence = RssSession()
        metadataFence = fence
        let replacingEmptyUnread = isComplete && snapshot.unread.isEmpty
        if isComplete, let revision = snapshot.snapshotRevision,
            let complete = try await catchUp(snapshot, after: revision, preview: true, session: current, version: version) {
            try checkRead(current, version)
            var needsBootstrap = false
            if replacingEmptyUnread, complete.unread.isEmpty, let through = complete.snapshotRevision {
                // The journal can advance an incomplete local list without detecting missing rows.
                needsBootstrap = try await client.rssHasUnread(at: through)
                try checkRead(current, version)
            }
            if !needsBootstrap {
                try await commit(complete, fence: fence, session: current, version: version)
                return
            }
        }
        for attempt in 0..<2 {
            do {
                let status = try await client.rssFeedStatus()
                try checkRead(current, version)
                let unread = try await client.rssBootstrap(.unread, cursor: nil)
                try checkRead(current, version)
                try publishFirstPage(unread, list: .unread, feeds: status.feeds)
                let saved = try await client.rssBootstrap(.saved, cursor: nil)
                try checkRead(current, version)
                try publishFirstPage(saved, list: .saved, feeds: status.feeds)
                let unreadEntries = try await download(.unread, first: unread, session: current, version: version)
                let savedEntries = try await download(.saved, first: saved, session: current, version: version)
                let initial = RssSnapshot(feeds: status.feeds, unread: unreadEntries, saved: savedEntries)
                // The keyset scan may overlap server writes. Replay from before its first page.
                guard let complete = try await catchUp(initial, after: status.snapshotRevision,
                                                       preview: false, session: current, version: version) else {
                    throw RssError.changingPages
                }
                try await commit(complete, fence: fence, session: current, version: version,
                                 replacingEmptyUnread: replacingEmptyUnread)
                return
            } catch RssError.changingPages {
                if attempt == 1 { throw RssError.changingPages }
            }
        }
    }

    private func publishFirstPage(_ page: RssBootstrapPage, list: RssList, feeds: [RssFeed]) throws {
        guard page.count >= page.entries.count, page.entries.count <= 50,
            (page.nextCursor != nil) == (page.count > page.entries.count),
            Set(page.entries.map(\.id)).count == page.entries.count else { throw RssError.changingPages }
        firstPageCounts[list] = page.count
        if !isComplete {
            snapshot.feeds = feeds
            if list == .unread { snapshot.unread = page.entries } else { snapshot.saved = page.entries }
            changed()
        } else if list == .unread && snapshot.unread.isEmpty {
            if page.entries.isEmpty {
                discardUnreadPreview()
            } else {
                // Keep the committed cache intact while displaying the recovered prefix.
                isRecoveringUnread = true
                newUnreadEntries = page.entries
                previewFeeds = feeds
                dataRevision += 1
            }
        }
        receivedFirstPage(list)
    }

    private func download(_ list: RssList, first: RssBootstrapPage, session current: RssSession, version: UUID) async throws -> [RssEntry] {
        var entries = first.entries
        var ids = Set(entries.map(\.id))
        var cursor = first.nextCursor
        var visited: Set<String> = []
        var lastPublication = ContinuousClock.now
        let publishRecovery = list == .unread && isRecoveringUnread
        while let requested = cursor {
            guard visited.insert(requested).inserted else { throw RssError.changingPages }
            let page = try await client.rssBootstrap(list, cursor: requested)
            try checkRead(current, version)
            guard page.entries.count <= 50, page.nextCursor == nil || !page.entries.isEmpty else { throw RssError.changingPages }
            for entry in page.entries {
                guard ids.insert(entry.id).inserted else { throw RssError.changingPages }
                entries.append(entry)
            }
            cursor = page.nextCursor
            if (!isComplete || publishRecovery)
                && (entries.count <= 100 || cursor == nil || lastPublication.duration(to: .now) >= .milliseconds(250)) {
                if publishRecovery {
                    newUnreadEntries = entries
                    dataRevision += 1
                } else {
                    if list == .unread { snapshot.unread = entries } else { snapshot.saved = entries }
                    changed()
                }
                lastPublication = .now
            }
        }
        return entries
    }

    private func catchUp(_ base: RssSnapshot, after revision: Int, preview: Bool,
                         session current: RssSession, version: UUID) async throws -> RssSnapshot? {
        var page = try await client.rssChanges(after: revision, through: nil, cursor: nil)
        try checkRead(current, version)
        guard !page.reset else { return nil }
        let through = page.through
        let feeds = page.feeds
        guard through >= revision else { throw RssError.changingPages }
        if preview {
            if page.nextCursor != nil {
                publishUnreadPreview(page.changes, feeds: feeds, baseCount: base.unread.count)
                receivedFirstPage(.unread)
                receivedFirstPage(.saved)
            }
            if through == revision && page.nextCursor == nil && page.changes.isEmpty {
                var unchanged = base
                unchanged.feeds = feeds
                return unchanged
            }
        }
        var changes = page.changes
        var visited: Set<String> = []
        while let cursor = page.nextCursor {
            guard visited.insert(cursor).inserted else { throw RssError.changingPages }
            page = try await client.rssChanges(after: revision, through: through, cursor: cursor)
            try checkRead(current, version)
            guard !page.reset else { return nil }
            guard page.through == through else { throw RssError.changingPages }
            changes.append(contentsOf: page.changes)
        }
        let events = changes
        return await Task.detached(priority: .userInitiated) {
            base.applying(events, feeds: feeds, revision: through)
        }.value
    }

    private func publishUnreadPreview(_ changes: [RssChange], feeds: [RssFeed], baseCount: Int) {
        var byID: [String: RssEntry] = [:]
        let feedIDs = Set(feeds.map(\.id))
        for change in changes {
            switch change {
            case let .unread(entry):
                if !unreadIDs.contains(entry.id), let id = entry.feedID, feedIDs.contains(id) {
                    byID[entry.id] = entry
                }
            case let .removeUnread(id): byID[id] = nil
            default: break
            }
        }
        guard !byID.isEmpty else { discardUnreadPreview(); return }
        newUnreadEntries = byID.values.sorted(by: RssSnapshot.newestFirst)
        previewFeeds = feeds
        firstPageCounts[.unread] = baseCount + newUnreadEntries.count
        dataRevision += 1
    }

    private func commit(_ complete: RssSnapshot, fence: RssSession,
                        session current: RssSession, version: UUID, replacingEmptyUnread: Bool = false) async throws {
        try checkRead(current, version)
        if isComplete && snapshot == complete {
            discardUnreadPreview()
        } else {
            try await cache.save(complete, scope: scope, session: fence)
            try checkRead(current, version)
            snapshot = complete
            if replacingEmptyUnread && !complete.unread.isEmpty { unreadBaseline += 1 }
            isRecoveringUnread = false
            newUnreadEntries = []
            previewFeeds = nil
            isComplete = true
            cacheDirty = false
            changed()
        }
        receivedFirstPage(.unread)
        receivedFirstPage(.saved)
    }

    func markRead(_ entries: [RssEntry], sessionID expected: UUID? = nil) async {
        guard expected == nil || expected == sessionID, canMutate else { return }
        let previewIDs = Set(newUnreadEntries.map(\.id))
        let ids = Set(entries.filter { $0.feedID != nil && (!isComplete || unreadIDs.contains($0.id) || previewIDs.contains($0.id)) }.map(\.id))
        guard !ids.isEmpty else { return }
        _ = await enqueue(key: "read-\(UUID())", reads: ids, steps: [])
    }

    private func readSteps(_ ids: [String]) -> [Work] {
        stride(from: 0, to: ids.count, by: 100).map { offset in
            let batch = Array(ids[offset..<min(offset + 100, ids.count)])
            return { current in
                try await self.client.rssRead(ids: batch)
                try self.check(current)
                let removed = Set(batch)
                self.snapshot.unread.removeAll { removed.contains($0.id) }
                self.newUnreadEntries.removeAll { removed.contains($0.id) }
                self.cacheDirty = true
                self.changed()
            }
        }
    }

    func toggleSaved(_ entry: RssEntry, sessionID expected: UUID? = nil) async {
        guard expected == nil || expected == sessionID else { return }
        let shouldSave = entry.savedID == nil
        _ = await enqueue(key: "save:\(entry.url)", steps: [{ current in
            let savedID = self.snapshot.saved.first { $0.url == entry.url }?.id
                ?? self.snapshot.unread.first { $0.url == entry.url }?.savedID ?? entry.savedID
            if shouldSave {
                if let savedID {
                    self.updateUnreadStar(url: entry.url, savedID: savedID)
                    self.cacheDirty = true
                    self.changed()
                    return
                }
                let saved = try await self.client.rssSave(entry)
                try self.check(current)
                self.snapshot.saved.removeAll { $0.url == saved.url }
                let insertion = self.snapshot.saved.firstIndex {
                    $0.receivedAt < saved.receivedAt || ($0.receivedAt == saved.receivedAt && $0.id < saved.id)
                } ?? self.snapshot.saved.count
                self.snapshot.saved.insert(saved, at: insertion)
                self.updateUnreadStar(url: saved.url, savedID: saved.id)
            } else if let savedID {
                try await self.removeSaved(id: savedID, current: current)
            }
            self.cacheDirty = true
            self.changed()
        }])
    }

    private func updateUnreadStar(url: String, savedID: String) {
        for index in snapshot.unread.indices where snapshot.unread[index].url == url {
            snapshot.unread[index].savedID = savedID
        }
        for index in newUnreadEntries.indices where newUnreadEntries[index].url == url {
            newUnreadEntries[index].savedID = savedID
        }
    }

    func removeMovedFavorite(_ entry: RssEntry, identity: UUID, whileValid: @escaping @MainActor () -> Bool) async -> Bool {
        guard let savedID = entry.savedID, identityID == identity, whileValid() else { return false }
        return await enqueue(key: "save:\(entry.url)", steps: [{ current in
            guard self.identityID == identity, whileValid() else { throw CancellationError() }
            try await self.removeSaved(id: savedID, current: current)
            self.cacheDirty = true
            self.changed()
        }])
    }

    private func removeSaved(id: String, current: RssSession) async throws {
        try await client.rssUnsave(id: id)
        try check(current)
        snapshot.saved.removeAll { $0.id == id }
        for index in snapshot.unread.indices where snapshot.unread[index].savedID == id {
            snapshot.unread[index].savedID = nil
        }
        for index in newUnreadEntries.indices where newUnreadEntries[index].savedID == id {
            newUnreadEntries[index].savedID = nil
        }
    }

    func subscribe(url: String, title: String, folder: String, sessionID expected: UUID? = nil) async -> Bool {
        guard expected == nil || expected == sessionID else { return false }
        return await enqueue(key: "subscribe:\(url)", steps: [{ current in
            try await self.client.rssSubscribe(url: url, title: title.isEmpty ? url : title, folder: folder)
            try self.check(current)
            self.needsReload = true
            self.lastAttempt = nil
        }])
    }

    func unsubscribe(_ feed: RssFeed, sessionID expected: UUID? = nil) async {
        guard expected == nil || expected == sessionID else { return }
        _ = await enqueue(key: "unsubscribe:\(feed.id)", steps: [{ current in
            try await self.client.rssUnsubscribe(id: feed.id)
            try self.check(current)
            self.snapshot.feeds.removeAll { $0.id == feed.id }
            self.snapshot.unread.removeAll { $0.feedID == feed.id }
            self.previewFeeds?.removeAll { $0.id == feed.id }
            self.newUnreadEntries.removeAll { $0.feedID == feed.id }
            self.cacheDirty = true
            self.changed()
        }])
    }

    func importFile(_ url: URL, sessionID expected: UUID? = nil) async {
        let current = session
        await restoreCache()
        guard session === current, expected == nil || expected == sessionID else { return }
        guard canMutate, !pendingKeys.contains("import") else { return }
        pendingKeys.insert("import")
        importSummary = nil
        let parsing = Task.detached { try RssImport.read(url) }
        importParsingTask = parsing
        do {
            let batches = try await parsing.value
            try check(current)
            importParsingTask = nil
            var added = 0, duplicates = 0, invalid = 0
            let steps: [Work] = batches.map { batch in
                { current in
                    let result = try await self.client.rssImport(batch)
                    try self.check(current)
                    added += result.added; duplicates += result.duplicates; invalid += result.invalid
                    self.importSummary = String(format: String(localized: "追加 %lld件・重複 %lld件・無効 %lld件"), added, duplicates, invalid)
                    self.needsReload = true
                    self.lastAttempt = nil
                }
            }
            // The parsing phase already reserved the import key.
            pendingKeys.remove("import")
            if !steps.isEmpty { _ = await enqueue(key: "import", bulk: true, steps: steps) }
        } catch { report(error, session: current) }
        if session === current { pendingKeys.remove("import"); importParsingTask = nil }
    }

    var canMutate: Bool { !scope.isEmpty && authenticated() && isOnline && !isClearingCache }
    func canSave(_ entry: RssEntry) -> Bool { canMutate && !pendingKeys.contains("save:\(entry.url)") }

    private func enqueue(key: String, reads: Set<String> = [], bulk: Bool = false, steps: [Work]) async -> Bool {
        let current = session
        await restoreCache()
        guard session === current, canMutate, !pendingKeys.contains(key) else { return false }
        let acceptedReads = reads.subtracting(pendingReads)
        guard reads.isEmpty || !acceptedReads.isEmpty else { return false }
        let work = reads.isEmpty ? steps : readSteps(acceptedReads.sorted())
        return await withCheckedContinuation { continuation in
            let mutation = Mutation(key: key, reads: acceptedReads, bulk: bulk || work.count > 1, steps: work, continuation: continuation)
            mutations.append(mutation)
            allMutations[mutation.id] = mutation
            pendingKeys.insert(key)
            pendingReads.formUnion(acceptedReads)
            readVersion = UUID()
            metadataFence?.invalidate()
            if metadataTask != nil || !isComplete { needsReload = true }
            isMutating = true
            operationError = nil
            if mutationTask == nil { mutationTask = Task { await self.drain(current) } }
        }
    }

    private func drain(_ current: RssSession) async {
        let owner = identityID
        var finished: [Mutation] = []
        while session === current && current.isValid {
            while !mutations.isEmpty {
                let index = mutations.firstIndex { !$0.bulk } ?? 0
                let mutation = mutations.remove(at: index)
                hasActiveWrite = true
                do {
                    try check(current)
                    try await mutation.steps[mutation.next](current)
                    try check(current)
                    mutation.next += 1
                } catch {
                    mutation.succeeded = false
                    if session === current { needsReload = true; report(error, session: current) }
                }
                guard session === current else {
                    reconcileInvalidatedWrite(owner: owner)
                    return
                }
                hasActiveWrite = false
                if mutation.succeeded && mutation.next < mutation.steps.count { mutations.append(mutation) }
                else {
                    // A completed star action need not wait for an unrelated bulk import.
                    if mutation.key.hasPrefix("save:") { pendingKeys.remove(mutation.key) }
                    finished.append(mutation)
                }
            }
            do { try await persist(current) } catch { report(error, session: current) }
            guard session === current else { return }
            if !mutations.isEmpty { continue }
            if needsReload { await reload(current) }
            guard session === current else { return }
            if mutations.isEmpty { break }
        }
        guard session === current else { return }
        mutationTask = nil
        isMutating = false
        for mutation in finished {
            pendingKeys.remove(mutation.key)
            pendingReads.subtract(mutation.reads)
            allMutations.removeValue(forKey: mutation.id)
            mutation.finish(mutation.succeeded)
        }
    }

    // A request may commit after connectivity cancellation. Re-read only within the same owner/cache lifetime.
    private func reconcileInvalidatedWrite(owner: UUID) {
        guard identityID == owner else { return }
        needsReload = true
        guard canMutate else { return }
        let current = session
        Task { await reload(current) }
    }

    func clearCache() {
        identityID = UUID()
        invalidateSession()
        snapshot = RssSnapshot()
        isComplete = false
        isClearingCache = true
        changed()
        let task = Task { [weak self] in
            guard let self else { return }
            do { try await cache.clear(); await RssThumbnailLoader.shared.clear() } catch { operationError = message(error) }
            isClearingCache = false
        }
        clearTask = task
        restorationTask = task
    }

    private func persist(_ current: RssSession) async throws {
        try check(current)
        guard isComplete && cacheDirty else { return }
        let revision = dataRevision
        let value = snapshot
        let requestedScope = scope
        try await cache.save(value, scope: requestedScope, session: current)
        try check(current)
        if dataRevision == revision { cacheDirty = false }
    }
    private func changed() {
        unreadIDs = Set(snapshot.unread.map(\.id))
        dataRevision += 1
    }
    private func discardUnreadPreview() {
        guard previewFeeds != nil else { return }
        isRecoveringUnread = false
        newUnreadEntries = []
        previewFeeds = nil
        dataRevision += 1
    }
    private func message(_ error: Error) -> String? {
        if let error = error as? RssError { return error.localizedDescription }
        return MobileOperationError.message(error)
    }
    private func report(_ error: Error, session current: RssSession) {
        guard session === current, current.isValid, !(error is CancellationError), !(error is Superseded) else { return }
        if let message = message(error) { operationError = message }
    }
    private func check(_ current: RssSession) throws {
        try Task.checkCancellation()
        guard session === current, current.isValid, !scope.isEmpty, authenticated() else { throw CancellationError() }
    }
    private func checkRead(_ current: RssSession, _ version: UUID) throws {
        try check(current)
        guard readVersion == version else { throw Superseded.read }
    }
    private func invalidateSession() {
        discardUnreadPreview()
        session.invalidate()
        metadataFence?.invalidate()
        metadataFence = nil
        session = RssSession()
        sessionID = UUID()
        readVersion = UUID()
        loadingTask?.cancel(); loadingTask = nil
        metadataTask?.cancel(); metadataTask = nil
        restorationTask?.cancel(); restorationTask = nil
        mutationTask?.cancel(); mutationTask = nil
        importParsingTask?.cancel(); importParsingTask = nil
        for mutation in allMutations.values { mutation.finish(false) }
        allMutations = [:]; mutations = []; pendingKeys = []; pendingReads = []
        hasActiveWrite = false
        needsReload = false
        cacheDirty = false
        lastAttempt = nil
        isLoading = false
        firstPages = []
        firstPageCounts = [:]
        finishRefreshWaiters()
        isMutating = false
    }

    #if DEBUG
    func useFixtures(offline: Bool = false, live: Bool = false, bootstrap: Bool = false) {
        invalidateSession()
        fixtureMode = !live
        isOnline = !offline
        snapshot = bootstrap ? RssSnapshot() : RssFixtureClient.snapshot
        if RssFixtureClient.usesMissingUnreadFixture { snapshot.unread = [] }
        if live && !bootstrap && !RssFixtureClient.usesMissingUnreadFixture { snapshot.snapshotRevision = 0 }
        isComplete = !bootstrap
        changed()
    }
    #endif
}
