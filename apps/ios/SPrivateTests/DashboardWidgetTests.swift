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

    @Test("Anniversaries count calendar days across midnight and daylight saving time")
    func anniversaryDays() throws {
        var calendar = Calendar(identifier: .gregorian)
        calendar.timeZone = try #require(TimeZone(identifier: "America/Los_Angeles"))
        let start = try #require(calendar.date(from: DateComponents(year: 2026, month: 3, day: 7, hour: 23)))
        let midnight = try #require(calendar.dateInterval(of: .day, for: start)?.end)
        let afterClockChange = try #require(calendar.dateInterval(of: .day, for: midnight)?.end)
        let april = try #require(calendar.date(from: DateComponents(year: 2026, month: 4, day: 1)))
        let anniversary = try #require(DashboardAnniversary(name: "  Work  ", date: start, mode: .countUp, now: midnight, calendar: calendar))

        #expect(anniversary.name == "Work")
        #expect(anniversary.dayCount(on: start, calendar: calendar) == .elapsed(0))
        #expect(anniversary.dayCount(on: midnight, calendar: calendar) == .elapsed(1))
        #expect(anniversary.dayCount(on: afterClockChange, calendar: calendar) == .elapsed(2))
        #expect(anniversary.dayCount(on: april, calendar: calendar) == .elapsed(25))
        #expect(DashboardAnniversary(name: "Work", date: april, mode: .countUp, now: midnight, calendar: calendar) == nil)
        #expect(DashboardAnniversary(name: "   ", date: start, mode: .countUp, now: midnight, calendar: calendar) == nil)

        calendar.timeZone = try #require(TimeZone(identifier: "Asia/Tokyo"))
        let sameDayInTokyo = try #require(calendar.date(from: DateComponents(year: 2026, month: 3, day: 7)))
        #expect(anniversary.referenceDate(in: calendar) == sameDayInTokyo)
    }

    @Test("September 6 anniversaries count 365 or 366 days depending on the year")
    func anniversaryYear() throws {
        let calendar = DashboardAnniversary.calendar
        let firstYear = try #require(calendar.date(from: DateComponents(year: 2026, month: 9, day: 6)))
        let secondYear = try #require(calendar.date(from: DateComponents(year: 2027, month: 9, day: 6)))
        let leapYear = try #require(calendar.date(from: DateComponents(year: 2028, month: 9, day: 6)))
        let first = try #require(DashboardAnniversary(name: "First", date: firstYear, mode: .countUp, now: secondYear, calendar: calendar))
        let second = try #require(DashboardAnniversary(name: "Second", date: secondYear, mode: .countUp, now: leapYear, calendar: calendar))
        #expect(first.dayCount(on: secondYear, calendar: calendar) == .elapsed(365))
        #expect(second.dayCount(on: leapYear, calendar: calendar) == .elapsed(366))
    }

    @Test("Countdowns reach zero on the target date and end the following day")
    func countdownDays() throws {
        var calendar = Calendar(identifier: .gregorian)
        calendar.timeZone = try #require(TimeZone(identifier: "America/Los_Angeles"))
        let target = try #require(calendar.date(from: DateComponents(year: 2027, month: 3, day: 14, hour: 15)))
        let dayBefore = try #require(calendar.date(byAdding: .day, value: -1, to: target))
        let dayAfter = try #require(calendar.dateInterval(of: .day, for: target)?.end)
        let countdown = try #require(DashboardAnniversary(name: "Trip", date: target, mode: .countDown, now: dayBefore, calendar: calendar))
        #expect(countdown.dayCount(on: dayBefore, calendar: calendar) == .remaining(1))
        #expect(countdown.dayCount(on: calendar.startOfDay(for: target), calendar: calendar) == .remaining(0))
        #expect(countdown.dayCount(on: dayAfter, calendar: calendar) == .ended)
        #expect(DashboardAnniversary(name: "Trip", date: target, mode: .countDown, now: dayAfter, calendar: calendar) == nil)
    }

    @Test("The original two slots decode as count-ups and leave the new slots available")
    func legacyAnniversaries() throws {
        let json = """
            {"first":{"name":"First","startDay":{"year":2026,"month":9,"day":6}},
             "second":{"name":"Second","startDay":{"year":2026,"month":10,"day":1}}}
            """
        let anniversaries = try JSONDecoder().decode(DashboardAnniversaries.self, from: Data(json.utf8))
        #expect(anniversaries.registered.map(\.name) == ["First", "Second"])
        #expect(anniversaries.registered.map(\.mode) == [.countUp, .countUp])
        #expect(anniversaries[.third] == nil)
        #expect(anniversaries[.fourth] == nil)
    }

    @Test("Four anniversary slots persist in order and can be independently edited and removed")
    func anniversaryStore() throws {
        let directory = FileManager.default.temporaryDirectory.appending(path: UUID().uuidString)
        try FileManager.default.createDirectory(at: directory, withIntermediateDirectories: true)
        defer { try? FileManager.default.removeItem(at: directory) }
        let store = DashboardAnniversaryStore(containerURL: directory)
        var anniversaries = try store.load()
        #expect(anniversaries.registered.isEmpty)

        let today = Date.now
        for slot in DashboardAnniversaries.Slot.allCases.reversed() {
            anniversaries[slot] = try #require(DashboardAnniversary(name: "Slot \(slot.rawValue)", date: today, mode: .countUp, now: today))
        }
        try store.save(anniversaries)
        let reloaded = try DashboardAnniversaryStore(containerURL: directory).load()
        #expect(reloaded == anniversaries)
        #expect(reloaded.registered.map(\.name) == ["Slot 1", "Slot 2", "Slot 3", "Slot 4"])

        anniversaries[.first] = nil
        anniversaries[.fourth] = try #require(DashboardAnniversary(name: "Trip", date: today, mode: .countDown, now: today))
        try store.save(anniversaries)
        let afterRemoval = try store.load()
        #expect(afterRemoval[.first] == nil)
        #expect(afterRemoval.registered.map(\.name) == ["Slot 2", "Slot 3", "Trip"])
        #expect(afterRemoval[.fourth]?.mode == .countDown)
    }

    @Test("Midnight entries keep anniversaries current after the counts expire and before setup")
    func anniversarySchedule() throws {
        let calendar = DashboardAnniversary.calendar
        let now = Date.now
        let midnight = try #require(calendar.dateInterval(of: .day, for: now)?.end)
        let nextMidnight = try #require(calendar.dateInterval(of: .day, for: midnight)?.end)
        let counts = DashboardWidgetCounts(unreadRssCount: 1, unexportedArticleCount: 2, fetchedAt: now)
        let state = DashboardWidgetState.counts(counts, expiresAt: midnight)
        let schedule = DashboardWidgetSchedule(now: now, state: state, hasAnniversaries: true, calendar: calendar)
        #expect(Array(schedule.dates.prefix(3)) == [now, midnight, nextMidnight])
        #expect(schedule.state(at: now) == state)
        #expect(schedule.state(at: midnight) == .setup)
        #expect(schedule.state(at: nextMidnight) == .setup)
        #expect(schedule.reloadAfter == now.addingTimeInterval(30 * 60))

        let setup = DashboardWidgetSchedule(now: now, state: .setup, hasAnniversaries: true, calendar: calendar)
        #expect(setup.dates == schedule.dates)
        #expect(setup.reloadAfter == setup.dates.last)
        let empty = DashboardWidgetSchedule(now: now, state: .setup, hasAnniversaries: false, calendar: calendar)
        #expect(empty.dates == [now])
        #expect(empty.reloadAfter == nil)
    }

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
