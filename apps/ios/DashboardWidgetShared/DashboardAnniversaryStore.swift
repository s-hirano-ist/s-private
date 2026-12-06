import Foundation

struct DashboardAnniversary: Codable, Equatable, Sendable {
    enum Mode: String, Codable, Sendable {
        case countUp, countDown

        func allows(date: Date, today: Date, calendar: Calendar) -> Bool {
            let day = calendar.startOfDay(for: date)
            let today = calendar.startOfDay(for: today)
            switch self {
            case .countUp: return day <= today
            case .countDown: return day >= today
            }
        }
    }

    enum DayCount: Equatable {
        case elapsed(Int)
        case remaining(Int)
        case ended
    }

    let name: String
    let mode: Mode
    private let startDay: DateComponents

    static var calendar: Calendar {
        var calendar = Calendar(identifier: .gregorian)
        calendar.timeZone = .current
        return calendar
    }

    init?(name: String, date: Date, mode: Mode, now: Date = .now, calendar: Calendar = Self.calendar) {
        let name = name.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !name.isEmpty, mode.allows(date: date, today: now, calendar: calendar) else {
            return nil
        }
        self.name = name
        self.mode = mode
        startDay = calendar.dateComponents([.year, .month, .day], from: date)
    }

    private enum CodingKeys: String, CodingKey {
        case name, mode, startDay
    }

    init(from decoder: any Decoder) throws {
        let container = try decoder.container(keyedBy: CodingKeys.self)
        name = try container.decode(String.self, forKey: .name)
        mode = try container.decodeIfPresent(Mode.self, forKey: .mode) ?? .countUp
        startDay = try container.decode(DateComponents.self, forKey: .startDay)
    }

    func referenceDate(in calendar: Calendar) -> Date? {
        calendar.date(from: startDay)
    }

    func dayCount(on date: Date, calendar: Calendar) -> DayCount {
        let today = calendar.startOfDay(for: date)
        let reference = referenceDate(in: calendar).map { calendar.startOfDay(for: $0) } ?? today
        let elapsed = calendar.dateComponents([.day], from: reference, to: today).day ?? 0
        switch mode {
        case .countUp: return .elapsed(max(0, elapsed))
        case .countDown: return elapsed > 0 ? .ended : .remaining(-elapsed)
        }
    }
}

struct DashboardAnniversaries: Codable, Equatable, Sendable {
    enum Slot: Int, CaseIterable, Identifiable {
        case first = 1, second, third, fourth

        var id: Int { rawValue }

        fileprivate var entry: WritableKeyPath<DashboardAnniversaries, DashboardAnniversary?> {
            switch self {
            case .first: \.first
            case .second: \.second
            case .third: \.third
            case .fourth: \.fourth
            }
        }
    }

    private var first: DashboardAnniversary?
    private var second: DashboardAnniversary?
    private var third: DashboardAnniversary?
    private var fourth: DashboardAnniversary?

    subscript(slot: Slot) -> DashboardAnniversary? {
        get { self[keyPath: slot.entry] }
        set { self[keyPath: slot.entry] = newValue }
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
