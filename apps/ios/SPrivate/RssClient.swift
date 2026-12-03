import Foundation
import SPrivateAPI

@MainActor
protocol RssClient: Sendable {
    func rssFeedStatus() async throws -> (feeds: [RssFeed], snapshotRevision: Int)
    func rssHasUnread(at revision: Int) async throws -> Bool
    func rssBootstrap(_ list: RssList, cursor: String?) async throws -> RssBootstrapPage
    func rssChanges(after: Int, through: Int?, cursor: String?) async throws -> RssChangePage
    func rssSubscribe(url: String, title: String, folder: String) async throws
    func rssUnsubscribe(id: String) async throws
    func rssRead(ids: [String]) async throws
    func rssSave(_ entry: RssEntry) async throws -> RssEntry
    func rssUnsave(id: String) async throws
    func rssImport(_ batch: RssImportBatch) async throws -> Components.Schemas.RssImportResult
}

extension MobileClient {
    private func performRss<T>(_ operation: @MainActor (Client) async throws -> T) async throws -> T {
        let owner = authentication.ownerKey
        return try await perform(whileValid: { self.authentication.ownerKey == owner }, operation)
    }
    func rssFeedStatus() async throws -> (feeds: [RssFeed], snapshotRevision: Int) {
        try await performRss { client in
            let page = try await client.getRssPage(.init(query: .init(view: .feeds))).ok.body.json
            return (page.feeds.map(RssFeed.init), page.snapshotRevision)
        }
    }
    func rssHasUnread(at revision: Int) async throws -> Bool {
        try await performRss { client in
            let page = try await client.getRssPage(
                .init(query: .init(snapshotRevision: revision, view: .unread))
            ).ok.body.json
            guard page.snapshotRevision == revision else { throw RssError.changingPages }
            return page.unreadCount > 0
        }
    }
    func rssBootstrap(_ list: RssList, cursor: String?) async throws -> RssBootstrapPage {
        try await performRss { client in
            let page = try await client.getRssBootstrap(
                .init(query: .init(view: list == .unread ? .unread : .saved, cursor: cursor))
            ).ok.body.json
            return .init(entries: list == .unread ? page.unread.map(RssEntry.init) : page.saved.map(RssEntry.init),
                         count: page.count, nextCursor: page.nextCursor)
        }
    }
    func rssChanges(after: Int, through: Int?, cursor: String?) async throws -> RssChangePage {
        try await performRss { client in
            let page = try await client.getRssChanges(
                .init(query: .init(afterRevision: after, throughRevision: through, cursor: cursor))
            ).ok.body.json
            return .init(through: page.throughRevision, nextCursor: page.nextCursor, reset: page.reset,
                         feeds: page.feeds.map(RssFeed.init), changes: try page.changes.compactMap { event in
                switch event.kind {
                case .checkpoint: return nil
                case .unreadUpsert: return .unread(RssEntry(try Self.requireChangeValue(event.unread)))
                case .savedUpsert: return .saved(RssEntry(try Self.requireChangeValue(event.saved)))
                case .unreadDelete: return .removeUnread(try Self.requireChangeValue(event.id))
                case .savedDelete: return .removeSaved(try Self.requireChangeValue(event.id))
                case .feedDelete: return .removeFeed(try Self.requireChangeValue(event.id))
                }
            })
        }
    }
    private static func requireChangeValue<T>(_ value: T?) throws -> T {
        guard let value else { throw RssError.changingPages }
        return value
    }
    func rssSubscribe(url: String, title: String, folder: String) async throws {
        try await performRss {
            _ = try await $0.subscribeRss(.init(body: .json(.init(url: url, title: title, folder: folder)))).ok.body
                .json
        }
    }
    func rssUnsubscribe(id: String) async throws {
        try await performRss { _ = try await $0.unsubscribeRss(.init(path: .init(id: id))).noContent }
    }
    func rssRead(ids: [String]) async throws {
        try await performRss { _ = try await $0.markRssRead(.init(body: .json(.init(ids: ids)))).noContent }
    }
    func rssSave(_ entry: RssEntry) async throws -> RssEntry {
        try await performRss { client in
            let result = try await client.saveRss(.init(body: .json(entry.input))).ok.body.json
            return RssEntry(result.saved)
        }
    }
    func rssUnsave(id: String) async throws {
        try await performRss { _ = try await $0.unsaveRss(.init(path: .init(id: id))).noContent }
    }
    func rssImport(_ batch: RssImportBatch) async throws -> Components.Schemas.RssImportResult {
        try await performRss {
            try await $0.importRss(
                .init(body: .json(.init(kind: batch.kind == .opml ? .opml : .starred, content: batch.content)))
            ).ok.body.json
        }
    }
}
