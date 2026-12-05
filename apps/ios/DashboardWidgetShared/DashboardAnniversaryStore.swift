import Foundation

struct DashboardAnniversary: Codable, Equatable, Sendable {
    let name: String
    private let startDay: DateComponents

    static var calendar: Calendar {
        var calendar = Calendar(identifier: .gregorian)
        calendar.timeZone = .current
        return calendar
    }

    init?(name: String, startDate: Date, now: Date = .now, calendar: Calendar = Self.calendar) {
        let name = name.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !name.isEmpty, calendar.startOfDay(for: startDate) <= calendar.startOfDay(for: now) else {
            return nil
        }
        self.name = name
        startDay = calendar.dateComponents([.year, .month, .day], from: startDate)
    }

    func startDate(in calendar: Calendar) -> Date? {
        calendar.date(from: startDay)
    }

    func elapsedDays(on date: Date, calendar: Calendar) -> Int {
        guard let start = startDate(in: calendar) else { return 0 }
        let days = calendar.dateComponents(
            [.day], from: calendar.startOfDay(for: start), to: calendar.startOfDay(for: date)
        ).day
        return max(0, days ?? 0)
    }
}

struct DashboardAnniversaries: Codable, Equatable, Sendable {
    enum Slot: Int, CaseIterable, Identifiable {
        case first = 1, second

        var id: Int { rawValue }
    }

    private var first: DashboardAnniversary?
    private var second: DashboardAnniversary?

    subscript(slot: Slot) -> DashboardAnniversary? {
        get { slot == .first ? first : second }
        set {
            switch slot {
            case .first: first = newValue
            case .second: second = newValue
            }
        }
    }

    var registered: [DashboardAnniversary] {
        Slot.allCases.compactMap { self[$0] }
    }
}

struct DashboardAnniversaryStore {
    private let fileURL: URL?

    init(containerURL: URL? = FileManager.default.containerURL(
        forSecurityApplicationGroupIdentifier: "group.ist.s-hirano.s-private"
    )) {
        fileURL = containerURL?.appending(path: "DashboardAnniversaries.json")
    }

    func load() throws -> DashboardAnniversaries {
        guard let fileURL else { throw CocoaError(.fileNoSuchFile) }
        do {
            return try JSONDecoder().decode(DashboardAnniversaries.self, from: Data(contentsOf: fileURL))
        } catch let error as CocoaError where error.code == .fileReadNoSuchFile {
            return DashboardAnniversaries()
        }
    }

    func save(_ anniversaries: DashboardAnniversaries) throws {
        guard let fileURL else { throw CocoaError(.fileNoSuchFile) }
        try JSONEncoder().encode(anniversaries).write(to: fileURL, options: .atomic)
    }
}
