import Foundation
import SPrivateAPI
import Security
import SwiftData
import Testing
import UIKit
@testable import SPrivate

struct ThumbnailStoreTests {
    @Test("Thumbnails are decoded within the requested pixel size")
    @MainActor
    func downsamplesThumbnail() async throws {
        let renderer = UIGraphicsImageRenderer(size: CGSize(width: 1200, height: 800))
        let data = renderer.jpegData(withCompressionQuality: 0.8) { context in
            UIColor.red.setFill()
            context.fill(CGRect(x: 0, y: 0, width: 1200, height: 800))
        }
        let owner = UUID().uuidString
        let image = await ThumbnailStore.shared.saveAndDecode(data, owner: owner, domain: .images, id: "image", pixelSize: 160)
        let decoded = try #require(image)
        #expect(max(decoded.cgImage?.width ?? 0, decoded.cgImage?.height ?? 0) <= 160)
        #expect(await ThumbnailStore.shared.image(owner: owner, domain: .images, id: "image", pixelSize: 160) != nil)
    }
}

@MainActor
struct SyncErrorMessageTests {
    @Test("Cancelled synchronization has no user-facing error")
    func hidesCancellation() {
        #expect(SyncCoordinator.syncErrorMessage(for: CancellationError()) == nil)
        #expect(SyncCoordinator.syncErrorMessage(for: URLError(.cancelled)) == nil)
        #expect(SyncCoordinator.syncErrorMessage(for: URLError(.timedOut), taskIsCancelled: true) == nil)
        #expect(MobileOperationError.message(CancellationError()) == nil)
        #expect(MobileOperationError.message(URLError(.cancelled)) == nil)
        #expect(MobileOperationError.message(NSError(domain: NSCocoaErrorDomain, code: NSUserCancelledError)) == nil)
        #expect(MobileOperationError.message(URLError(.timedOut)) != nil)
    }

    @Test("Authentication and connection failures explain how to retry")
    func explainsFailures() {
        let authentication = SyncCoordinator.syncErrorMessage(for: MobileClientError.authenticationRequired)
        let connection = SyncCoordinator.syncErrorMessage(for: URLError(.notConnectedToInternet))
        let other = SyncCoordinator.syncErrorMessage(for: MobileClientError.invalidResponse)
        #expect(authentication != nil)
        #expect(authentication == SyncCoordinator.syncErrorMessage(for: MobileClientError.http(401, nil)))
        #expect(connection != nil && connection != URLError(.notConnectedToInternet).localizedDescription)
        #expect(other != nil && other != MobileClientError.invalidResponse.localizedDescription)
        #expect(authentication != connection && connection != other)
    }

    @Test("Stable HTTP error codes are not shown to the user")
    func localizesHTTPFailures() {
        for status in [401, 409, 422, 500] {
            let message = MobileOperationError.message(MobileClientError.http(status, "VALIDATION_ERROR"))
            #expect(message != nil)
            #expect(!(message?.contains("VALIDATION_ERROR") ?? true))
        }
    }
}

@MainActor
struct SyncRequestTests {
    @Test("A manual refresh requested during synchronization runs before both callers finish", arguments: [false, true])
    func preservesManualRefresh(initialForce: Bool) async throws {
        let container = try ModelContainer(
            for: CachedMobileRecord.self, CachedMobileCategory.self, PendingMobileOperation.self, MobileSyncState.self,
            configurations: ModelConfiguration(isStoredInMemoryOnly: true)
        )
        let client = PausedSyncClient()
        let coordinator = SyncCoordinator(
            container: container,
            authentication: AuthenticationModel(),
            clientFactory: { client }
        )

        let initial = Task { await coordinator.synchronize(force: initialForce) }
        while !client.isWaitingForHead { await Task.yield() }
        let manual = Task { await coordinator.synchronize(force: true) }
        try await Task.sleep(for: .milliseconds(20))
        client.resumeHead()
        await initial.value
        await manual.value

        #expect(client.headRequests == 1)
        #expect(client.changeRequests == 2)
        #expect(!coordinator.isSynchronizing)
    }

    @Test("Existing caches keep their rows while the article metadata snapshot retries")
    func refreshesLegacyArticleMetadata() async throws {
        let container = try ModelContainer(
            for: CachedMobileRecord.self, CachedMobileCategory.self, PendingMobileOperation.self, MobileSyncState.self,
            configurations: ModelConfiguration(isStoredInMemoryOnly: true)
        )
        let authentication = AuthenticationModel()
        let state = MobileSyncState(ownerKey: authentication.ownerKey)
        state.cursor = "legacy-cursor"
        container.mainContext.insert(state)
        try container.mainContext.save()
        let client = PausedSyncClient(pausesAtHead: false)
        let coordinator = SyncCoordinator(container: container, authentication: authentication, clientFactory: { client })
        let legacyJSON = Data(#"{"id":"article","status":"UNEXPORTED","createdAt":"2026-09-21T01:02:03Z","updatedAt":"2026-09-21T01:02:03Z","title":"Saved article","url":"https://example.com/article","categoryId":"news"}"#.utf8)
        let legacy = try MobileAPICoding.decoder().decode(MobileRecord.self, from: legacyJSON)
        try coordinator.cache(domain: .articles, records: [legacy])
        client.articleSnapshot = legacy
        client.articleSnapshot?.ogDescription = "Newly available overview"

        client.failsArticleSnapshot = true
        await coordinator.synchronize(force: true)
        #expect(coordinator.cachedRecord(domain: .articles, id: legacy.id)?.url == legacy.url)
        #expect(coordinator.cachedRecord(domain: .articles, id: legacy.id)?.ogDescription == nil)
        #expect(client.changeRequests == 0)

        client.failsArticleSnapshot = false
        await coordinator.synchronize(force: true)
        #expect(coordinator.cachedRecord(domain: .articles, id: legacy.id)?.ogDescription == "Newly available overview")
        #expect(client.headRequests == 2)
        #expect(client.changeRequests == 1)

        await coordinator.synchronize(force: true)
        #expect(client.headRequests == 2)
        #expect(client.changeRequests == 2)
    }
}

@MainActor
private final class PausedSyncClient: MobileSyncClient {
    private var headContinuation: CheckedContinuation<Void, Never>?
    private let pausesAtHead: Bool
    private(set) var headRequests = 0
    private(set) var changeRequests = 0
    var failsArticleSnapshot = false
    var articleSnapshot: MobileRecord?
    var isWaitingForHead: Bool { headContinuation != nil }

    init(pausesAtHead: Bool = true) {
        self.pausesAtHead = pausesAtHead
    }

    func resumeHead() {
        headContinuation?.resume()
        headContinuation = nil
    }

    func create(_ domain: MobileDomain, input: MobileCreate) async throws {}
    func chunkedUpload(_ domain: MobileDomain, operationId: UUID, image: Data, fields: [String: String]) async throws {}
    func media(_ domain: MobileDomain, id: String, variant: String) async throws -> Data { Data() }

    func syncHead() async throws -> String {
        headRequests += 1
        if pausesAtHead {
            await withCheckedContinuation { headContinuation = $0 }
        }
        return "cursor-0"
    }

    func snapshot(_ domain: String, after: String) async throws -> MobileSnapshotPage<MobileRecord> {
        guard domain == MobileDomain.articles.rawValue else { return MobileSnapshotPage(data: [], nextAfter: nil) }
        if failsArticleSnapshot { throw URLError(.notConnectedToInternet) }
        return MobileSnapshotPage(data: articleSnapshot.map { [$0] } ?? [], nextAfter: nil)
    }

    func categorySnapshot(after: String) async throws -> MobileSnapshotPage<MobileCategory> {
        MobileSnapshotPage(data: [], nextAfter: nil)
    }

    func changes(cursor: String) async throws -> MobileSyncChanges {
        changeRequests += 1
        return MobileSyncChanges(data: [], nextCursor: "cursor-\(changeRequests)", hasMore: false)
    }
}

struct SharedInboxStoreTests {
    @Test("Shared items are saved atomically and imported once")
    func savesAndImportsOnce() throws {
        let containerURL = temporaryDirectory()
        defer { try? FileManager.default.removeItem(at: containerURL) }
        let store = try SharedInboxStore(containerURL: containerURL)
        let item = SharedInboxItem(
            operationID: UUID(),
            kind: .image,
            text: "shared image",
            attachmentRelativePath: "attachments/image.jpg",
            createdAt: Date(timeIntervalSince1970: 1_700_000_000)
        )

        try store.save(item, attachmentData: Data([0x01, 0x02]))

        let rootContents = try FileManager.default.contentsOfDirectory(
            at: containerURL.appending(path: "SharedInbox"),
            includingPropertiesForKeys: nil
        )
        #expect(!rootContents.contains { $0.lastPathComponent.hasPrefix(".tmp-") })
        let firstImport = try store.importPending()
        let secondImport = try store.importPending()
        let loadedItems = try store.loadImported()
        #expect(firstImport == [item])
        #expect(secondImport.isEmpty)
        #expect(loadedItems == [item])
    }

    @Test("An operation ID cannot be stored twice")
    func rejectsDuplicateOperationID() throws {
        let containerURL = temporaryDirectory()
        defer { try? FileManager.default.removeItem(at: containerURL) }
        let store = try SharedInboxStore(containerURL: containerURL)
        let item = SharedInboxItem(kind: .text, text: "duplicate")
        try store.save(item)

        do {
            try store.save(item)
            Issue.record("Expected duplicate operation to fail")
        } catch let error as SharedInboxStoreError {
            #expect(error == .duplicateOperation(item.operationID))
        }
    }

    @Test("Corrupted metadata is rejected")
    func rejectsCorruptedMetadata() throws {
        let containerURL = temporaryDirectory()
        defer { try? FileManager.default.removeItem(at: containerURL) }
        let store = try SharedInboxStore(containerURL: containerURL)
        let corruptedURL = containerURL
            .appending(path: "SharedInbox/Pending/corrupted", directoryHint: .isDirectory)
        try FileManager.default.createDirectory(at: corruptedURL, withIntermediateDirectories: true)
        try Data("not-json".utf8).write(to: corruptedURL.appending(path: "item.json"))

        #expect(throws: DecodingError.self) {
            try store.importPending()
        }
    }

    private func temporaryDirectory() -> URL {
        let url = FileManager.default.temporaryDirectory
            .appending(path: UUID().uuidString, directoryHint: .isDirectory)
        try? FileManager.default.createDirectory(at: url, withIntermediateDirectories: true)
        return url
    }
}

struct ArticleCategoryTests {
    @Test("Article categories follow the server's trimmed 1–16 UTF-16 unit rule")
    func validatesCategoryNames() {
        #expect(ArticleCategoryName.normalized("  Tech  ") == "Tech")
        #expect(ArticleCategoryName.isValid("  Tech  "))
        #expect(!ArticleCategoryName.isValid(" \n "))
        #expect(ArticleCategoryName.isValid(String(repeating: "a", count: 16)))
        #expect(!ArticleCategoryName.isValid(String(repeating: "a", count: 17)))
        #expect(!ArticleCategoryName.isValid(String(repeating: "😀", count: 9)))
    }

    @Test("The share extension reads only the latest category snapshot")
    func sharesAndClearsCategoryChoices() throws {
        let directory = FileManager.default.temporaryDirectory.appending(path: UUID().uuidString, directoryHint: .isDirectory)
        try FileManager.default.createDirectory(at: directory, withIntermediateDirectories: true)
        defer { try? FileManager.default.removeItem(at: directory) }
        let store = try SharedCategoryStore(containerURL: directory)

        #expect(try store.load().isEmpty)
        try store.replace(with: [" News ", "News", "Tech", " ", String(repeating: "x", count: 17)])
        #expect(try store.load() == ["News", "Tech"])
        try store.replace(with: ["Books"])
        #expect(try store.load() == ["Books"])
        try store.clear()
        #expect(try store.load().isEmpty)
    }
}

struct Auth0ConfigurationTests {
    @Test("Empty Auth0 values are reported as unconfigured")
    func detectsMissingConfiguration() {
        let configuration = Auth0Configuration(
            clientID: "",
            domain: "",
            audience: "",
            bundleIdentifier: "ist.s-hirano.s-private"
        )

        #expect(!configuration.isConfigured)
        #expect(configuration.callbackURL == nil)
    }

    @Test("Only the configured custom-scheme callback is accepted")
    func validatesCallbackURL() throws {
        let configuration = Auth0Configuration(
            clientID: "client-id",
            domain: "example.jp.auth0.com",
            audience: "https://example.invalid/mobile",
            bundleIdentifier: "ist.s-hirano.s-private"
        )
        let callbackURL = try #require(configuration.callbackURL)

        #expect(configuration.isConfigured)
        #expect(configuration.acceptsCallbackURL(callbackURL))
        #expect(
            !configuration.acceptsCallbackURL(
                try #require(URL(string: "other-app://example.jp.auth0.com/ios/ist.s-hirano.s-private/callback"))
            )
        )
    }
}

struct MobileAPIContractTests {
    @Test("Article pages decode string IDs and ISO 8601 dates")
    func decodesArticlePage() throws {
        let payload = Data(#"{"data":[{"id":"article-1","title":"Example","url":"https://example.com","quote":null,"categoryId":"category-1","categoryName":"News","status":"UNEXPORTED","createdAt":"2026-09-21T01:02:03.000Z","updatedAt":"2026-09-21T01:02:03.000Z","exportedAt":null}],"totalCount":1,"offset":0,"limit":30}"#.utf8)
        let page = try MobileAPICoding.decoder().decode(Components.Schemas.ArticlesPage.self, from: payload)
        #expect(page.data.first?.id == "article-1")
        #expect(page.data.first?.status == .UNEXPORTED)
        #expect(page.totalCount == 1)
    }

    @Test("Stable API error codes decode without localized messages")
    func decodesError() throws {
        let payload = Data(#"{"error":{"code":"UNAUTHORIZED"}}"#.utf8)
        let envelope = try MobileAPICoding.decoder().decode(Components.Schemas.ApiError.self, from: payload)
        #expect(envelope.error.code == .UNAUTHORIZED)
    }

    @Test("Existing device cache records still decode for all four domains")
    func decodesDomainRecords() throws {
        let base = #""id":"one","status":"UNEXPORTED","createdAt":"2026-09-21T01:02:03Z","updatedAt":"2026-09-21T01:02:03Z""#
        let fixtures = [
            "{\(base),\"title\":\"Article\",\"url\":\"https://example.com\",\"categoryId\":\"c\",\"categoryName\":\"News\"}",
            "{\(base),\"title\":\"Note\",\"markdown\":\"# Heading\"}",
            "{\(base),\"path\":\"image.jpg\",\"contentType\":\"image/jpeg\"}",
            "{\(base),\"title\":\"Book\",\"isbn\":\"123\",\"rating\":3,\"tags\":[\"swift\"]}",
        ]
        for fixture in fixtures {
            let record = try MobileAPICoding.decoder().decode(MobileRecord.self, from: Data(fixture.utf8))
            #expect(record.id == "one")
        }
    }

    @Test("Cached record preserves server update time including milliseconds")
    func cacheDateRoundTrip() throws {
        let payload = Data(#"{"id":"one","status":"UNEXPORTED","createdAt":"2026-09-21T01:02:03.123Z","updatedAt":"2026-09-21T01:02:03.456Z","title":"Note","markdown":"Body"}"#.utf8)
        let record = try MobileAPICoding.decoder().decode(MobileRecord.self, from: payload)
        let restored = try MobileAPICoding.decoder().decode(MobileRecord.self, from: JSONEncoder.mobile.encode(record))
        #expect(restored.updatedAt == record.updatedAt)
    }

    @Test("Create JSON omits fields for other domains")
    func createPayloadIsDomainSpecific() throws {
        let input = MobileCreate(operationId: UUID(), title: "Note", url: nil, category: nil, quote: nil, markdown: "text")
        let object = try #require(JSONSerialization.jsonObject(with: JSONEncoder().encode(input)) as? [String: Any])
        #expect(object["markdown"] as? String == "text")
        #expect(object["url"] == nil)
        #expect(object["category"] == nil)
    }

    @Test("An upload rejects images over ten MiB before authentication")
    @MainActor
    func rejectsLargeUpload() async {
        let client = MobileClient(authentication: AuthenticationModel())
        do {
            try await client.chunkedUpload(.images, operationId: UUID(), image: Data(count: MobileClient.imageLimit + 1), fields: [:])
            Issue.record("Expected upload size rejection")
        } catch MobileClientError.uploadTooLarge {
            // Expected.
        } catch {
            Issue.record("Unexpected error: \(error)")
        }
    }
}

struct NativeMarkdownParserTests {
    @Test("Markdown blocks render with native headings, lists, tables, code and images")
    func parsesNativeBlocks() {
        let source = "# Heading\n- one\n- two\n| A | B |\n| --- | --- |\n| 1 | 2 |\n```swift\nlet n = 1\n```\n![alt](https://example.com/image.png)"
        let blocks = NativeMarkdownParser.parse(source)
        #expect(blocks.count == 5)
        if case let .table(rows) = blocks[2].kind { #expect(rows.count == 2) }
        else { Issue.record("Expected table") }
    }
}

@MainActor
struct OfflineQueueTests {
    @Test("Pending operations survive a new coordinator and cache deletion")
    func persistsPendingOperations() throws {
        let configuration = ModelConfiguration(isStoredInMemoryOnly: true)
        let container = try ModelContainer(
            for: CachedMobileRecord.self,
            CachedMobileCategory.self,
            PendingMobileOperation.self,
            MobileSyncState.self,
            configurations: configuration
        )
        let authentication = AuthenticationModel()
        let first = SyncCoordinator(container: container, authentication: authentication)
        let operationID = UUID()
        try first.enqueue(
            domain: .notes,
            input: MobileCreate(operationId: operationID, title: "Offline", markdown: "Body")
        )
        first.clearCache()

        let restored = SyncCoordinator(container: container, authentication: authentication)
        #expect(restored.pendingOperations().map(\.operationID) == [operationID])
    }

    @Test("Cancelling a pending operation removes it")
    func cancelsPendingOperation() throws {
        let container = try ModelContainer(
            for: CachedMobileRecord.self,
            CachedMobileCategory.self,
            PendingMobileOperation.self,
            MobileSyncState.self,
            configurations: ModelConfiguration(isStoredInMemoryOnly: true)
        )
        let coordinator = SyncCoordinator(container: container, authentication: AuthenticationModel())
        try coordinator.enqueue(
            domain: .articles,
            input: MobileCreate(operationId: UUID(), title: "Link", url: "https://example.com", category: "Shared")
        )
        let pending = try #require(coordinator.pendingOperations().first)
        coordinator.cancel(pending)
        #expect(coordinator.pendingOperations().isEmpty)
    }

    @Test("Local upserts retain other records and support offline search")
    func upsertsAndSearches() async throws {
        let container = try ModelContainer(
            for: CachedMobileRecord.self, CachedMobileCategory.self, PendingMobileOperation.self, MobileSyncState.self,
            configurations: ModelConfiguration(isStoredInMemoryOnly: true)
        )
        let coordinator = SyncCoordinator(container: container, authentication: AuthenticationModel())
        func record(_ id: String, _ title: String, _ markdown: String) throws -> MobileRecord {
            let json = "{\"id\":\"\(id)\",\"status\":\"UNEXPORTED\",\"createdAt\":\"2026-09-21T01:02:03Z\",\"updatedAt\":\"2026-09-21T01:02:03Z\",\"title\":\"\(title)\",\"markdown\":\"\(markdown)\"}"
            return try MobileAPICoding.decoder().decode(MobileRecord.self, from: Data(json.utf8))
        }
        try coordinator.cache(domain: .notes, records: [record("one", "First", "alpha"), record("two", "Second", "beta")])
        try coordinator.cache(domain: .notes, records: [record("one", "Updated", "gamma")])
        #expect(coordinator.cached(domain: .notes).count == 2)
        let results = try await coordinator.localSearch("gamma", context: coordinator.searchContext)
        #expect(results.merged(with: []).map(\.id) == ["one"])
        coordinator.removeCached(domain: .notes, id: "two")
        #expect(coordinator.cached(domain: .notes).map(\.id) == ["one"])
    }

    @Test("The local list fetches one page and filters before decoding")
    func paginatesCachedRecords() throws {
        let container = try ModelContainer(
            for: CachedMobileRecord.self, CachedMobileCategory.self, PendingMobileOperation.self, MobileSyncState.self,
            configurations: ModelConfiguration(isStoredInMemoryOnly: true)
        )
        let coordinator = SyncCoordinator(container: container, authentication: AuthenticationModel())
        let records = try (0..<65).map { index -> MobileRecord in
            let status = index.isMultiple(of: 2) ? "UNEXPORTED" : "EXPORTED"
            let json = "{\"id\":\"\(index)\",\"status\":\"\(status)\",\"createdAt\":\"2026-09-21T01:02:03Z\",\"updatedAt\":\"2026-09-21T01:02:03Z\",\"title\":\"Note \(index)\"}"
            return try MobileAPICoding.decoder().decode(MobileRecord.self, from: Data(json.utf8))
        }
        try coordinator.cache(domain: .notes, records: records)
        let first = coordinator.cachedPage(domain: .notes, status: nil, offset: 0)
        let second = coordinator.cachedPage(domain: .notes, status: nil, offset: 30)
        #expect(first.records.count == 30 && first.hasMore)
        #expect(second.records.count == 30 && second.hasMore)
        #expect(Set(first.records.map(\.id)).isDisjoint(with: Set(second.records.map(\.id))))
        let filtered = coordinator.cachedPage(domain: .notes, status: .unexported, offset: 0)
        #expect(filtered.records.count == 30 && filtered.hasMore)
        #expect(filtered.records.allSatisfy { $0.status == .unexported })
        #expect(coordinator.cachedRecord(domain: .notes, id: "64")?.id == "64")
    }

    @Test("A repeated change page is safe to apply and deletion removes the record")
    func replaysChangePages() async throws {
        let container = try ModelContainer(
            for: CachedMobileRecord.self, CachedMobileCategory.self, PendingMobileOperation.self, MobileSyncState.self,
            configurations: ModelConfiguration(isStoredInMemoryOnly: true)
        )
        let authentication = AuthenticationModel()
        let coordinator = SyncCoordinator(container: container, authentication: authentication)
        let upsert = Data(#"[{"version":"1","domain":"notes","id":"one","action":"upsert","record":{"id":"one","status":"UNEXPORTED","createdAt":"2026-09-21T01:02:03Z","updatedAt":"2026-09-21T01:02:03Z","title":"Offline"}}]"#.utf8)
        let changes = try MobileAPICoding.decoder().decode([MobileSyncChange].self, from: upsert)
        try await coordinator.applyChanges(changes, owner: authentication.ownerKey)
        try await coordinator.applyChanges(changes, owner: authentication.ownerKey)
        #expect(coordinator.cachedPage(domain: .notes, status: nil, offset: 0).records.map(\.id) == ["one"])
        let deleted = Data(#"[{"version":"2","domain":"notes","id":"one","action":"delete"}]"#.utf8)
        try await coordinator.applyChanges(MobileAPICoding.decoder().decode([MobileSyncChange].self, from: deleted), owner: authentication.ownerKey)
        #expect(coordinator.cachedRecord(domain: .notes, id: "one") == nil)
    }

    @Test("Article category and keyword queries filter legacy rows before pagination")
    func paginatesArticleCategories() async throws {
        let container = try ModelContainer(
            for: CachedMobileRecord.self, CachedMobileCategory.self, PendingMobileOperation.self, MobileSyncState.self,
            configurations: ModelConfiguration(isStoredInMemoryOnly: true)
        )
        let authentication = AuthenticationModel()
        func record(_ id: String, category: String, status: String = "EXPORTED", title: String = "SwiftUI notes") throws -> MobileRecord {
            let json = """
            {"id":"\(id)","status":"\(status)","createdAt":"2026-09-21T01:02:03Z","updatedAt":"2026-09-21T01:02:03Z","title":"\(title)","categoryId":"\(category)"}
            """
            return try MobileAPICoding.decoder().decode(MobileRecord.self, from: Data(json.utf8))
        }
        let oldRow = try CachedMobileRecord(ownerKey: authentication.ownerKey, domain: .articles, record: record("legacy", category: "reading"))
        oldRow.articleCategoryID = nil
        oldRow.searchText = nil
        container.mainContext.insert(oldRow)
        try container.mainContext.save()

        let coordinator = SyncCoordinator(container: container, authentication: authentication)
        let reading = try (0..<31).map { try record("reading-\($0)", category: "reading") }
        try coordinator.cache(domain: .articles, records: reading + [
            record("archive", category: "archive"),
            record("z-nonmatch", category: "reading", title: "Other article"),
            record("unexported", category: "reading", status: "UNEXPORTED")
        ])

        let deadline = ContinuousClock.now + .seconds(3)
        while coordinator.dataRevision == 1 && ContinuousClock.now < deadline { await Task.yield() }
        let first = coordinator.cachedPage(domain: .articles, status: .exported, categoryID: "reading", keyword: "swiftui", offset: 0)
        let second = coordinator.cachedPage(domain: .articles, status: .exported, categoryID: "reading", keyword: "swiftui", offset: 30)
        #expect(first.records.count == 30 && first.hasMore)
        #expect(second.records.count == 2 && !second.hasMore)
        #expect(Set((first.records + second.records).map(\.id)) == Set(reading.map(\.id) + ["legacy"]))
        #expect(coordinator.cachedCount(domain: .articles, status: .exported) == 34)
        coordinator.removeCached(domain: .articles, id: "legacy")
        #expect(coordinator.cachedCount(domain: .articles, status: .exported) == 33)
        #expect(coordinator.cachedCount(domain: .articles, status: .unexported) == 1)
    }
}

struct SimulatorEntitlementTests {
    @Test("App Group and default Keychain are available to the installed app")
    func appCapabilities() throws {
        #expect(FileManager.default.containerURL(
            forSecurityApplicationGroupIdentifier: "group.ist.s-hirano.s-private"
        ) != nil)

        let account = UUID().uuidString
        let query: [String: Any] = [
            kSecClass as String: kSecClassGenericPassword,
            kSecAttrService as String: "ist.s-hirano.s-private.entitlement-test",
            kSecAttrAccount as String: account,
            kSecValueData as String: Data("test".utf8),
        ]
        let status = SecItemAdd(query as CFDictionary, nil)
        defer { SecItemDelete(query as CFDictionary) }
        #expect(status == errSecSuccess)
    }
}
