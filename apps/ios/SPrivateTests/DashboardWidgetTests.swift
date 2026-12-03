import Foundation
import Testing
@testable import SPrivate

struct DashboardWidgetTests {
    private func makeStore() -> DashboardWidgetStore {
        DashboardWidgetStore(service: "ist.s-hirano.s-private.widget.test.\(UUID())")
    }

    private func makeGrant(owner: String = "first", expiresAt: Date = .now.addingTimeInterval(600)) throws -> DashboardWidgetGrant {
        DashboardWidgetGrant(token: try DashboardWidgetGrant.makeToken(), owner: owner,
                             endpoint: URL(string: "https://example.com/api/v1")!, expiresAt: expiresAt)
    }

    private struct Offline: Error {}

    @Test("First launch, zero counts and the last successful fetch are distinct")
    func currentAndCachedCounts() async throws {
        let store = makeStore()
        defer { try? store.clear() }
        let counts = DashboardWidgetCounts(unreadRssCount: 0, unexportedArticleCount: 0, fetchedAt: .now)
        let loader = DashboardWidgetLoader(store: store, fetch: { _ in counts })
        #expect(await loader.refresh() == .setup)

        let grant = try makeGrant()
        try store.save(grant)
        let offline = DashboardWidgetLoader(store: store, fetch: { _ in throw Offline() })
        #expect(await offline.refresh() == .unavailable)
        #expect(await loader.refresh() == .counts(counts, expiresAt: grant.expiresAt))
        #expect(await offline.refresh() == .counts(counts, expiresAt: grant.expiresAt))
        try store.cache(.rejected, for: grant)
        #expect(await loader.refresh() == .setup)
    }

    @Test("Expired grants never display previously fetched counts")
    func expiredGrant() async throws {
        let store = makeStore()
        defer { try? store.clear() }
        let grant = try makeGrant(expiresAt: .now.addingTimeInterval(-1))
        try store.save(grant)
        try store.cache(.counts(.init(unreadRssCount: 4, unexportedArticleCount: 2, fetchedAt: .now)), for: grant)
        let loader = DashboardWidgetLoader(store: store, fetch: { _ in
            Issue.record("An expired grant should not request counts")
            throw Offline()
        })
        #expect(await loader.refresh() == .setup)
    }

    @Test("Logout and account changes discard in-flight counts from the previous grant")
    func oldResponse() async throws {
        let store = makeStore()
        defer { try? store.clear() }
        let previous = try makeGrant()
        try store.save(previous)
        let counts = DashboardWidgetCounts(unreadRssCount: 4, unexportedArticleCount: 2, fetchedAt: .now)
        let loader = DashboardWidgetLoader(store: store, fetch: { _ in
            try store.clear()
            return counts
        })
        #expect(await loader.refresh() == .setup)

        try store.save(previous)
        let next = try makeGrant(owner: "next")
        let switched = DashboardWidgetLoader(store: store, fetch: { _ in
            try store.clear()
            try store.save(next)
            return counts
        })
        #expect(await switched.refresh() == .unavailable)
        #expect(try store.cache(for: previous) == nil)
        #expect(try store.cache(for: next) == nil)
    }

    @MainActor
    @Test("The widget deep link opens the RSS tab")
    func deepLink() {
        let navigation = AppNavigationModel()
        navigation.selectedTab = .domain(.articles)
        navigation.open(url: URL(string: "memdex://widget/rss")!)
        #expect(navigation.selectedTab == .rss)
    }
}
