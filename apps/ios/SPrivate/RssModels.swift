import Foundation
import SPrivateAPI
import SwiftData

// Local metadata models deliberately stay independent of content delta sync.
struct RssFeed: Codable, Identifiable, Equatable, Sendable {
    let id: String
    let url: String
    let title: String
    let folder: String
    let lastFetchedAt: Date?
    let error: String?

    init(_ value: Components.Schemas.RssFeed) {
        id = value.value2.id
        url = value.value1.url
        title = value.value1.title
        folder = value.value1.folder
        lastFetchedAt = value.value2.lastFetchedAt
        error = value.value2.error
    }
    init(id: String, url: String, title: String, folder: String = "", lastFetchedAt: Date? = nil, error: String? = nil)
    {
        self.id = id
        self.url = url
        self.title = title
        self.folder = folder
        self.lastFetchedAt = lastFetchedAt
        self.error = error
    }
    var label: String { folder.isEmpty ? title : "\(folder) / \(title)" }
}

struct RssEntry: Codable, Identifiable, Equatable, Sendable {
    let id: String
    let feedID: String?
    let url: String
    let title: String
    let publishedAt: Date?
    let imageURL: String?
    let receivedAt: Date
    var savedID: String?

    init(
        id: String, feedID: String? = nil, url: String, title: String, publishedAt: Date? = nil,
        imageURL: String? = nil, receivedAt: Date = .now, savedID: String? = nil
    ) {
        self.id = id
        self.feedID = feedID
        self.url = url
        self.title = title
        self.publishedAt = publishedAt
        self.imageURL = imageURL
        self.receivedAt = receivedAt
        self.savedID = savedID
    }
    init(_ value: Components.Schemas.RssUnread) {
        self.init(
            id: value.value2.id, feedID: value.value2.feedId, url: value.value1.url, title: value.value1.title,
            publishedAt: value.value1.publishedAt, imageURL: value.value1.imageUrl, receivedAt: value.value2.receivedAt,
            savedID: value.value2.savedId)
    }
    init(_ value: Components.Schemas.RssSaved) {
        self.init(
            id: value.value2.id, url: value.value1.url, title: value.value1.title,
            publishedAt: value.value1.publishedAt,
            imageURL: value.value1.imageUrl, receivedAt: value.value2.savedAt, savedID: value.value2.id)
    }
    var input: Components.Schemas.RssEntryInput {
        .init(imageUrl: imageURL, url: url, title: title, publishedAt: publishedAt)
    }
    var link: URL? {
        guard let link = URL(string: url), ["http", "https"].contains(link.scheme?.lowercased() ?? ""), link.host != nil
        else { return nil }
        return link
    }
}

struct RssBootstrapPage: Sendable {
    let entries: [RssEntry]
    let count: Int
    let nextCursor: String?
}

enum RssChange: Sendable {
    case unread(RssEntry)
    case saved(RssEntry)
    case removeUnread(String)
    case removeSaved(String)
    case removeFeed(String)
}

struct RssChangePage: Sendable {
    let through: Int
    let nextCursor: String?
    let reset: Bool
    let feeds: [RssFeed]
    let changes: [RssChange]
}

enum RssList: String, CaseIterable, Identifiable, Hashable, Sendable {
    case unread, saved
    var id: String { rawValue }
    var title: String { self == .unread ? String(localized: "未読") : String(localized: "保存済み") }
}

struct RssSnapshot: Codable, Equatable, Sendable {
    var feeds: [RssFeed] = []
    var unread: [RssEntry] = []
    var saved: [RssEntry] = []
    var fetchedAt: Date?
    var snapshotRevision: Int?
}

extension RssSnapshot {
    static func newestFirst(_ first: RssEntry, _ second: RssEntry) -> Bool {
        if first.receivedAt != second.receivedAt { return first.receivedAt > second.receivedAt }
        return first.id > second.id
    }

    func applying(_ changes: [RssChange], feeds: [RssFeed], revision: Int) -> RssSnapshot {
        var unread = Dictionary(self.unread.map { ($0.id, $0) }, uniquingKeysWith: { _, last in last })
        var saved = Dictionary(self.saved.map { ($0.id, $0) }, uniquingKeysWith: { _, last in last })
        var removedFeeds: Set<String> = []
        for change in changes {
            switch change {
            case let .unread(entry): unread[entry.id] = entry
            case let .saved(entry): saved[entry.id] = entry
            case let .removeUnread(id): unread[id] = nil
            case let .removeSaved(id): saved[id] = nil
            case let .removeFeed(id): removedFeeds.insert(id)
            }
        }
        let stars = Dictionary(saved.values.map { ($0.url, $0.id) }, uniquingKeysWith: { _, last in last })
        let sortedUnread = unread.values.compactMap { entry -> RssEntry? in
            if let feedID = entry.feedID, removedFeeds.contains(feedID) { return nil }
            var entry = entry
            entry.savedID = stars[entry.url]
            return entry
        }.sorted(by: Self.newestFirst)
        return RssSnapshot(feeds: feeds, unread: sortedUnread, saved: saved.values.sorted(by: Self.newestFirst),
                           fetchedAt: .now, snapshotRevision: revision)
    }
}

@Model
final class CachedRssSnapshot {
    @Attribute(.unique) var scope: String
    var data: Data
    init(scope: String, data: Data) {
        self.scope = scope
        self.data = data
    }
}

// Shared cancellation fence also guards work already queued on the cache actor.
final class RssSession: @unchecked Sendable {
    private let lock = NSLock()
    private var valid = true
    func invalidate() { lock.withLock { valid = false } }
    var isValid: Bool { lock.withLock { valid } }
}

actor RssCacheStore {
    private let container: ModelContainer
    private var storedContext: ModelContext?
    init(container: ModelContainer) { self.container = container }
    private var context: ModelContext {
        if let storedContext { return storedContext }
        let context = ModelContext(container)
        context.autosaveEnabled = false
        storedContext = context
        return context
    }
    func load(scope: String) throws -> RssSnapshot? {
        let row = try context.fetch(FetchDescriptor<CachedRssSnapshot>(predicate: #Predicate { $0.scope == scope })).first
        return try row.map { try JSONDecoder().decode(RssSnapshot.self, from: $0.data) }
    }
    // Encoding and the atomic generation commit stay off the main actor.
    func save(_ snapshot: RssSnapshot, scope: String, session: RssSession? = nil) throws {
        guard session?.isValid != false else { return }
        let data = try JSONEncoder().encode(snapshot)
        guard session?.isValid != false else { return }
        if let row = try context.fetch(FetchDescriptor<CachedRssSnapshot>(predicate: #Predicate { $0.scope == scope })).first {
            row.data = data
        } else {
            context.insert(CachedRssSnapshot(scope: scope, data: data))
        }
        do { try context.save() } catch { context.rollback(); throw error }
    }
    func clear() throws {
        do {
            try context.delete(model: CachedRssSnapshot.self)
            try context.save()
        } catch { context.rollback(); throw error }
    }
}
