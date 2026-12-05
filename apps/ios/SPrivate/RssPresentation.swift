import Foundation

enum RssSort: String, Hashable, Sendable {
    case newest, oldest
    case feedNewest = "feed-newest"
    case feedOldest = "feed-oldest"

    static func options(for list: RssList) -> [Self] {
        list == .unread ? [.newest, .oldest, .feedNewest, .feedOldest] : [.newest, .oldest]
    }

    var title: String {
        switch self {
        case .newest: String(localized: "新しい順")
        case .oldest: String(localized: "古い順")
        case .feedNewest: String(localized: "購読ごと・新しい順")
        case .feedOldest: String(localized: "購読ごと・古い順")
        }
    }

    var oldestFirst: Bool { self == .oldest || self == .feedOldest }
    var groupsByFeed: Bool { self == .feedNewest || self == .feedOldest }
}

// Rebuilt only when the data, display conditions or accepted arrivals change.
struct RssPresentation: Sendable {
    var entries: [RssEntry] = []
    var newCount = 0
    var unreadCount = 0
    var unreadCounts: [String: Int] = [:]
    var sources: [String: String] = [:]
    var feedHeadings: [String: String] = [:]

    init() {}
    init(snapshot: RssSnapshot, list: RssList, feedID: String, acceptedIDs: Set<String>, initialized: Bool,
         unreadQuery: String = "", savedFilter: RssSavedFilter = .init(), sort: RssSort = .newest) {
        sources = Dictionary(snapshot.feeds.map { ($0.id, $0.title) }, uniquingKeysWith: { first, _ in first })
        if list == .saved { entries = savedFilter.apply(to: snapshot.saved) }
        let keywords = RssKeywordQuery(unreadQuery)
        entries.reserveCapacity(max(entries.count, snapshot.unread.count))
        for entry in snapshot.unread {
            let accepted = !initialized || acceptedIDs.contains(entry.id)
            if accepted {
                unreadCount += 1
                if let feedID = entry.feedID { unreadCounts[feedID, default: 0] += 1 }
            }
            guard list == .unread, feedID.isEmpty || entry.feedID == feedID, keywords.matches(entry) else { continue }
            if accepted { entries.append(entry) }
            else { newCount += 1 }
        }
        func dateOrder(_ first: RssEntry, _ second: RssEntry) -> Bool {
            sort.oldestFirst ? RssSnapshot.newestFirst(second, first) : RssSnapshot.newestFirst(first, second)
        }
        if list == .unread && feedID.isEmpty && sort.groupsByFeed {
            // Sync delivers feeds in the same folder/title/ID order as the Web subscription filter.
            let feeds = Dictionary(uniqueKeysWithValues: snapshot.feeds.enumerated().map { ($0.element.id, $0.offset) })
            entries.sort { first, second in
                if first.feedID != second.feedID {
                    let firstRank = first.feedID.flatMap { feeds[$0] } ?? Int.max
                    let secondRank = second.feedID.flatMap { feeds[$0] } ?? Int.max
                    if firstRank != secondRank { return firstRank < secondRank }
                    return (first.feedID ?? "") < (second.feedID ?? "")
                }
                return dateOrder(first, second)
            }
            var seen = Set<String>()
            for entry in entries {
                if let id = entry.feedID, let rank = feeds[id], seen.insert(id).inserted {
                    feedHeadings[entry.id] = snapshot.feeds[rank].label
                }
            }
        } else {
            entries.sort(by: dateOrder)
        }
    }
}
