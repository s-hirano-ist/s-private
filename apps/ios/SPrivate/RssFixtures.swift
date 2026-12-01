#if DEBUG
    import Foundation
    import Observation
    import SPrivateAPI

    // In-memory server for previews and UI tests; never contacts the configured API.
    @MainActor
    @Observable
    final class RssFixtureClient: RssClient {
        static let usesCompactScrollFixture = ProcessInfo.processInfo.arguments.contains("-ui-testing-rss-infinite-scroll")

        static var snapshot: RssSnapshot {
            var value = RssSnapshot(
                feeds: [
                    .init(
                        id: "fixture-feed", url: "https://example.com/feed", title: "Example Feed", folder: "News",
                        lastFetchedAt: .now)
                ],
                unread: [
                    .init(
                        id: "fixture-unread", feedID: "fixture-feed", url: "https://example.com/article",
                        title: "RSSの記事タイトル — a long title that remains readable across multiple lines")
                ],
                saved: [
                    .init(
                        id: "fixture-saved", url: "https://example.com/saved", title: "Saved article",
                        savedID: "fixture-saved")
                ], fetchedAt: .now)
            if usesCompactScrollFixture {
                // Cross two full display batches and a partial last one without
                // making XCTest query a large accessibility tree on every swipe.
                value.unread += (1..<33).map {
                    .init(id: "fixture-large-unread-\($0)", feedID: "fixture-feed", url: "https://example.com/large/\($0)", title: "Unread article \($0)")
                }
                value.saved += (1..<33).map {
                    .init(id: "fixture-large-saved-\($0)", url: "https://example.com/large-saved/\($0)", title: "Saved article \($0)", savedID: "fixture-large-saved-\($0)")
                }
            }
            if ProcessInfo.processInfo.arguments.contains("-ui-testing-rss-saved-search") {
                value.saved += (1...55).map {
                    .init(id: "fixture-search-\($0)", url: "https://example.com/archive/\($0)", title: "Archive article \($0)", savedID: "fixture-search-\($0)")
                }
                value.saved.append(.init(id: "fixture-search-swiftui", url: "https://example.com/archive/target",
                                         title: "SwiftUI guide", savedID: "fixture-search-swiftui"))
            }
            if ProcessInfo.processInfo.arguments.contains("-ui-testing-rss-empty") {
                return RssSnapshot(fetchedAt: .now)
            }
            return value
        }
        var data = snapshot
        var failsNextUnsave = ProcessInfo.processInfo.arguments.contains("-ui-testing-rss-move-unsave-failure")
        private var movedArticle: MobileRecord?
        private var revision = 0
        private let delayed: Bool
        var remainingMetadataFailures = 0
        let controlledPages: Bool
        let controlledMutations = ProcessInfo.processInfo.arguments.contains("-ui-testing-rss-controlled-mutations")
        let mutationRequest = MediaFixtureRequest()

        private func waitForMutation() async throws {
            if controlledMutations { try await mutationRequest.waitForCompletion() }
        }
        private(set) var holdsRemainingPages = false
        private(set) var isPagePending = false
        @ObservationIgnored private var pendingPages: [UUID: CheckedContinuation<Void, Error>] = [:]

        init(
            delayed: Bool = ProcessInfo.processInfo.arguments.contains("-ui-testing-rss-delayed"),
            controlledPages: Bool = ProcessInfo.processInfo.arguments.contains("-ui-testing-rss-controlled-pages")
        ) {
            self.delayed = delayed
            self.controlledPages = controlledPages
            let arguments = ProcessInfo.processInfo.arguments
            if arguments.contains("-ui-testing-rss-error") {
                remainingMetadataFailures = 2
            } else if arguments.contains("-ui-testing-rss-foreground-error") {
                remainingMetadataFailures = 1
            }
            if delayed {
                data.unread += [
                    .init(id: "fixture-second", feedID: "fixture-feed", url: "https://example.com/second", title: "Second unread article"),
                    .init(id: "fixture-third", feedID: "fixture-feed", url: "https://example.com/third", title: "Third unread article"),
                ]
            }
            if controlledPages {
                data.unread += (0..<118).map {
                    .init(id: "fixture-extra-\($0)", feedID: "fixture-feed", url: "https://example.com/extra/\($0)", title: "Extra article \($0)")
                }
            }
        }
        func rssFeedStatus() async throws -> (feeds: [RssFeed], snapshotRevision: Int) {
            try failMetadataIfNeeded()
            return (data.feeds, revision)
        }

        func rssPage(_ list: RssList, offset: Int, snapshotRevision: Int?) async throws -> RssPage {
            try failMetadataIfNeeded()
            if holdsRemainingPages && offset > 0 { try await waitForPageRelease() }
            else if delayed { try await Task.sleep(for: .milliseconds(150)) }
            let entries = list == .unread ? data.unread : data.saved
            return .init(feeds: data.feeds, entries: Array(entries.dropFirst(offset).prefix(50)),
                         count: entries.count, offset: offset, snapshotRevision: snapshotRevision ?? revision)
        }

        private func failMetadataIfNeeded() throws {
            guard remainingMetadataFailures > 0 else { return }
            remainingMetadataFailures -= 1
            throw URLError(.timedOut)
        }
        // UI tests arm this after initial sync, then release it after asserting the
        // real reader's intermediate state. No timeout can hide that state.
        func holdRemainingPages() {
            if ProcessInfo.processInfo.arguments.contains("-ui-testing-rss-new-on-refresh"),
                !data.unread.contains(where: { $0.id == "fixture-new-on-refresh" }) {
                data.unread.insert(.init(id: "fixture-new-on-refresh", feedID: "fixture-feed",
                                         url: "https://example.com/new", title: "New on refresh"), at: 0)
            }
            revision += 1
            holdsRemainingPages = true
        }

        func releaseRemainingPages() {
            holdsRemainingPages = false
            let waiters = Array(pendingPages.values)
            pendingPages = [:]
            isPagePending = false
            for waiter in waiters { waiter.resume() }
        }

        private func waitForPageRelease() async throws {
            let id = UUID()
            try await withTaskCancellationHandler {
                try Task.checkCancellation()
                try await withCheckedThrowingContinuation { continuation in
                    pendingPages[id] = continuation
                    isPagePending = true
                }
            } onCancel: {
                Task { @MainActor in
                    let waiter = self.pendingPages.removeValue(forKey: id)
                    self.isPagePending = !self.pendingPages.isEmpty
                    waiter?.resume(throwing: CancellationError())
                }
            }
        }

        func rssSubscribe(url: String, title: String, folder: String) async throws {
            try await waitForMutation()
            data.feeds.append(.init(id: UUID().uuidString, url: url, title: title, folder: folder, lastFetchedAt: .now))
            revision += 1
        }
        func rssUnsubscribe(id: String) async throws {
            try await waitForMutation()
            data.feeds.removeAll { $0.id == id }
            data.unread.removeAll { $0.feedID == id }
            revision += 1
        }
        func rssRead(ids: [String]) async throws {
            try await waitForMutation()
            if delayed { try await Task.sleep(for: .milliseconds(300)) }
            data.unread.removeAll { ids.contains($0.id) }
            revision += 1
        }
        func rssSave(_ entry: RssEntry) async throws -> RssEntry {
            try await waitForMutation()
            if delayed { try await Task.sleep(for: .milliseconds(300)) }
            if let existing = data.saved.first(where: { $0.url == entry.url }) { return existing }
            let id = UUID().uuidString
            data.saved.insert(
                .init(
                    id: id, url: entry.url, title: entry.title, publishedAt: entry.publishedAt,
                    imageURL: entry.imageURL, savedID: id), at: 0)
            for index in data.unread.indices where data.unread[index].url == entry.url {
                data.unread[index].savedID = id
            }
            revision += 1
            return data.saved[0]
        }
        func rssUnsave(id: String) async throws {
            try await waitForMutation()
            if failsNextUnsave {
                failsNextUnsave = false
                throw URLError(.networkConnectionLost)
            }
            data.saved.removeAll { $0.id == id }
            for index in data.unread.indices where data.unread[index].savedID == id { data.unread[index].savedID = nil }
            revision += 1
        }
        func rssImport(_ batch: RssImportBatch) async throws -> Components.Schemas.RssImportResult {
            .init(added: 0, duplicates: 0, invalid: 0)
        }
    }

    extension RssFixtureClient: MobileSyncClient {
        func create(_ domain: MobileDomain, input: MobileCreate) async throws {
            let args = ProcessInfo.processInfo.arguments
            guard domain == .articles, movedArticle == nil, !args.contains("-ui-testing-rss-move-duplicate") else {
                throw MobileClientError.http(409, "DUPLICATE")
            }
            movedArticle = MobileRecord(
                id: "rss-moved-article", status: .unexported, createdAt: .now, updatedAt: .now, exportedAt: nil,
                title: input.title, url: input.url, quote: input.quote, categoryId: "reading", categoryName: input.category,
                markdown: nil, isbn: nil, rating: nil, tags: nil, path: nil, imagePath: nil, contentType: nil, fileSize: nil)
            if args.contains("-ui-testing-rss-move-ambiguous") { throw URLError(.networkConnectionLost) }
        }

        func chunkedUpload(_ domain: MobileDomain, operationId: UUID, image: Data, fields: [String: String]) async throws {
            throw MobileClientError.invalidResponse
        }

        func syncHead() async throws -> String { "0" }

        func snapshot(_ domain: String, after: String) async throws -> MobileSnapshotPage<MobileRecord> {
            .init(data: domain == MobileDomain.articles.rawValue ? [movedArticle].compactMap { $0 } : [], nextAfter: nil)
        }

        func categorySnapshot(after: String) async throws -> MobileSnapshotPage<MobileCategory> {
            .init(data: [.init(id: "reading", name: movedArticle?.categoryName ?? "Reading")], nextAfter: nil)
        }

        func changes(cursor: String) async throws -> MobileSyncChanges {
            .init(data: [], nextCursor: cursor, hasMore: false)
        }

        func media(_ domain: MobileDomain, id: String, variant: String) async throws -> Data {
            throw MobileClientError.invalidResponse
        }
    }
#endif

#if DEBUG
    import SwiftData
    import SwiftUI

    // Only installed by the controlled UI-test fixture, never by the production reader.
    struct RssFixtureControls: View {
        let client: RssFixtureClient

        var body: some View {
            HStack {
                if client.controlledMutations {
                    Button("Complete RSS mutation") { client.mutationRequest.complete() }
                        .disabled(!client.mutationRequest.isPending)
                        .accessibilityIdentifier("fixture-rss-complete-mutation")
                }
                if client.controlledPages {
                    Button("Hold RSS pages") { client.holdRemainingPages() }
                        .disabled(client.holdsRemainingPages)
                        .accessibilityIdentifier("fixture-rss-hold-pages")
                    Button("Release RSS pages") { client.releaseRemainingPages() }
                        .disabled(!client.isPagePending)
                        .accessibilityIdentifier("fixture-rss-release-pages")
                }
            }
            .font(.caption)
            .padding(8)
        }
    }

    @MainActor
    private func rssPreview(offline: Bool = false, error: Bool = false) -> RssReaderModel {
        let container = try! ModelContainer(
            for: CachedRssSnapshot.self, configurations: ModelConfiguration(isStoredInMemoryOnly: true))
        let client = RssFixtureClient()
        client.remainingMetadataFailures = error ? 2 : 0
        let model = RssReaderModel(
            cache: .init(container: container), client: client, monitorNetwork: false)
        model.configure(owner: "preview", endpoint: "https://example.com/api/v1", signedIn: true)
        model.useFixtures(offline: offline, live: error)
        return model
    }

    private struct RssReaderPreview: View {
        let list: RssList
        @State private var rss: RssReaderModel
        @StateObject private var navigation = AppNavigationModel()
        @StateObject private var authentication: AuthenticationModel
        @StateObject private var sync: SyncCoordinator
        @State private var showingSettings = false

        init(list: RssList = .unread, offline: Bool = false, error: Bool = false) {
            let authentication = AuthenticationModel()
            let container = try! ModelContainer(
                for: CachedMobileRecord.self, CachedMobileCategory.self, PendingMobileOperation.self, MobileSyncState.self,
                configurations: ModelConfiguration(isStoredInMemoryOnly: true))
            self.list = list
            _rss = State(initialValue: rssPreview(offline: offline, error: error))
            _authentication = StateObject(wrappedValue: authentication)
            _sync = StateObject(wrappedValue: SyncCoordinator(container: container, authentication: authentication,
                                                             clientFactory: { RssFixtureClient() }))
        }

        var body: some View {
            TabView {
                RssReaderView(initialList: list, showingSettings: $showingSettings, suggestArticle: { _, _ in
                    .init(title: "Saved article", category: "Reading")
                })
                .tabItem { Label("RSS", systemImage: "dot.radiowaves.left.and.right") }
            }
            .tabBarMinimizeBehavior(.onScrollDown)
            .tabViewBottomAccessory(isEnabled: !showingSettings && rss.isOnline && rss.errorMessage != nil) {
                RssErrorAccessory()
            }
            .environment(rss)
            .environmentObject(navigation)
            .environmentObject(authentication)
            .environmentObject(sync)
        }
    }

    #Preview("RSS — Unread") { RssReaderPreview() }
    #Preview("RSS — Refresh error") { RssReaderPreview(error: true) }
    #Preview("RSS — Offline") { RssReaderPreview(offline: true) }
    #Preview("RSS — Saved search") { RssReaderPreview(list: .saved) }
    #Preview("RSS — Subscriptions") { NavigationStack { RssSubscriptionsView().environment(rssPreview()) } }
#endif
