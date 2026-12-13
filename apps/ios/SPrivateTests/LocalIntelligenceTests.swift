import CoreSpotlight
import Foundation
import SwiftData
import Testing
@testable import SPrivate

struct LocalIndexIdentityTests {
    @Test("Spotlight identifiers are stable, owner-scoped, and reversible")
    func stableOwnerScopedIdentifier() throws {
        let first = LocalIndexIdentity(owner: "auth0|private-user", domain: .notes, recordID: "note/42")
        let same = LocalIndexIdentity(owner: "auth0|private-user", domain: .notes, recordID: "note/42")
        let otherOwner = LocalIndexIdentity(owner: "auth0|other-user", domain: .notes, recordID: "note/42")

        #expect(first == same)
        #expect(first.uniqueIdentifier != otherOwner.uniqueIdentifier)
        #expect(!first.uniqueIdentifier.contains("private-user"))
        #expect(LocalIndexIdentity(uniqueIdentifier: first.uniqueIdentifier) == first)
    }

    @Test("Malformed identifiers are rejected")
    func rejectsMalformedIdentifiers() {
        #expect(LocalIndexIdentity(uniqueIdentifier: "notes|missing-owner") == nil)
        #expect(LocalIndexIdentity(uniqueIdentifier: "digest|unknown|record") == nil)
    }
}

struct SpotlightSnapshotEntryTests {
    @Test("A snapshot preserves searchable text and a local deep link")
    func mapsSearchAttributes() throws {
        let entry = SpotlightSnapshotEntry(
            uniqueIdentifier: "owner|notes|note-1",
            domainIdentifier: "owner",
            contentTypeIdentifier: "public.plain-text",
            title: "Local note",
            textContent: "Private searchable body",
            contentDescription: "Private summary",
            keywords: ["notes", "local"],
            createdAt: Date(timeIntervalSince1970: 1_700_000_000),
            modifiedAt: Date(timeIntervalSince1970: 1_700_000_100),
            contentURL: try #require(URL(string: "memdex://content/notes/note-1"))
        )

        let item = entry.searchableItem
        #expect(item.uniqueIdentifier == entry.uniqueIdentifier)
        #expect(item.domainIdentifier == entry.domainIdentifier)
        #expect(item.attributeSet.title == "Local note")
        #expect(item.attributeSet.textContent == "Private searchable body")
        #expect(item.attributeSet.contentURL == entry.contentURL)
    }
}

@MainActor
struct MobileSearchRankingTests {
    @Test("Exact titles and ISBNs rank above body matches, with OGP available offline")
    func ranksOwnerCache() async throws {
        let container = try ModelContainer(for: CachedMobileRecord.self, configurations: ModelConfiguration(isStoredInMemoryOnly: true))
        let context = ModelContext(container)
        let records = [
            ("owner", MobileDomain.notes, #"""
              {"id":"note","title":"Notes","markdown":"Ｑｄｒａｎｔ 9784000000000"}
              """#),
            ("owner", .books, #"""
              {"id":"book","title":"Qdrant","isbn":"9784000000000"}
              """#),
            ("owner", .articles, #"""
              {"id":"link","title":"Guide","ogDescription":"日本語全文検索の設定"}
              """#),
            ("other", .notes, #"""
              {"id":"private","title":"Qdrant"}
              """#),
        ]
        for (owner, domain, data) in records {
            var fields = try #require(JSONSerialization.jsonObject(with: Data(data.utf8)) as? [String: String])
            fields["status"] = "UNEXPORTED"
            fields["createdAt"] = "2026-09-21T01:02:03Z"
            fields["updatedAt"] = "2026-09-21T01:02:03Z"
            let record = try MobileAPICoding.decoder().decode(MobileRecord.self, from: JSONEncoder().encode(fields))
            context.insert(try CachedMobileRecord(ownerKey: owner, domain: domain, record: record))
        }
        try context.save()
        let search = MobileLexicalSearch(container: container)
        let owner = MobileSearchContext(owner: "owner", revision: 0)
        let title = try await search.search("ＱＤＲＡＮＴ", context: owner)
        #expect(title.merged(with: []).map(\.id) == ["book", "note"])
        let isbn = try await search.search("978-4-0000-0000-0", context: owner)
        #expect(isbn.merged(with: []).map(\.id) == ["book"])
        let ogp = try await search.search("全文検索 設定", context: owner)
        #expect(ogp.merged(with: []).map(\.id) == ["link"])
        let other = try await search.search("Qdrant", context: MobileSearchContext(owner: "other", revision: 0))
        #expect(other.merged(with: []).map(\.id) == ["private"])
        let obsolete = Task { try await search.search("Qdrant", context: owner) }
        obsolete.cancel()
        await #expect(throws: CancellationError.self) { try await obsolete.value }
    }

    @Test("Merges meaning-based matches once and excludes Spotlight items missing from the cache")
    func mergesSearchSources() {
        let match = MobileSearchResult(id: "exact", type: .notes, title: "Exact", snippet: "")
        let shared = MobileSearchResult(id: "shared", type: .articles, title: "Shared", snippet: "")
        let semantic = MobileSearchResult(id: "related", type: .books, title: "Related", snippet: "")
        let stale = MobileSearchResult(id: "deleted", type: .books, title: "Deleted", snippet: "")
        let lexical = LexicalSearchResults(exact: [match], ranked: [shared], cachedIDs: Set([match, shared, semantic].map(\.pageID)))
        #expect(lexical.merged(with: [stale, match, semantic, shared, shared]).map(\.id) == ["exact", "shared", "related"])
    }
}

@MainActor
struct LocalIntelligenceNavigationTests {
    @Test("A Memdex deep link opens the matching domain and record")
    func opensDeepLink() throws {
        let navigation = AppNavigationModel()
        navigation.open(url: try #require(URL(string: "memdex://content/books/book%2F42")))

        #expect(navigation.selectedTab == .domain(.books))
        #expect(navigation.recordRequest?.domain == .books)
        #expect(navigation.recordRequest?.recordID == "book/42")
    }

    @Test("Article search and deep links open the article view of the reading tab")
    func opensArticles() throws {
        let navigation = AppNavigationModel()
        navigation.selectedTab = .domain(.notes)
        navigation.showSearch("Swift", domain: .articles)
        #expect(navigation.isShowingArticles)
        #expect(navigation.searchRequest?.query == "Swift")

        navigation.showReading(.rss)
        navigation.open(url: try #require(URL(string: "memdex://content/articles/article%2F42")))
        #expect(navigation.isShowingArticles)
        #expect(navigation.recordRequest?.domain == .articles)
        #expect(navigation.recordRequest?.recordID == "article/42")
    }

    @Test("Unrelated URL schemes are ignored")
    func ignoresUnrelatedURL() throws {
        let navigation = AppNavigationModel()
        navigation.open(url: try #require(URL(string: "https://example.com/content/notes/1")))

        #expect(navigation.isShowingRss)
        #expect(navigation.recordRequest == nil)
    }
}
