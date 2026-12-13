import Foundation
import SwiftData

struct MobileSearchContext: Hashable, Sendable {
    let owner: String
    let revision: Int
}

struct LexicalSearchResults: Sendable {
    let exact: [MobileSearchResult]
    let ranked: [MobileSearchResult]
    let cachedIDs: Set<RecordPageID>

    func merged(with spotlight: [MobileSearchResult], limit: Int = 100) -> [MobileSearchResult] {
        let exactIDs = Set(exact.map(\.pageID))
        var ranks: [RecordPageID: Double] = [:]
        var results: [RecordPageID: MobileSearchResult] = [:]
        for list in [ranked, spotlight.filter { cachedIDs.contains($0.pageID) }] {
            var contributed = Set<RecordPageID>()
            for (rank, result) in list.enumerated() {
                let key = result.pageID
                guard !exactIDs.contains(key), contributed.insert(key).inserted else { continue }
                ranks[key, default: 0] += 1 / Double(61 + rank)
                if results[key] == nil { results[key] = result }
            }
        }
        let fused = results.values.sorted { left, right in
            let leftRank = ranks[left.pageID, default: 0]
            let rightRank = ranks[right.pageID, default: 0]
            if leftRank != rightRank { return leftRank > rightRank }
            if left.type != right.type { return left.type.rawValue < right.type.rawValue }
            return left.id < right.id
        }
        return Array((exact + fused).prefix(limit))
    }
}

actor MobileLexicalSearch {
    private struct Entry {
        let result: MobileSearchResult
        let titles: [String]
        let url: String?
        let isbn: String?
        let keywords: String
        let body: String

        init(_ record: MobileRecord, domain: MobileDomain) {
            let description = record.markdown ?? record.quote?.nilIfEmpty ?? record.ogDescription?.nilIfEmpty ?? record.url ?? ""
            result = MobileSearchResult(id: record.id, type: domain, title: record.displayTitle, snippet: String(description.prefix(500)))
            titles = [record.title, record.ogTitle].compactMap { $0 }.map(MobileLexicalSearch.normalize)
            url = record.url.map(MobileLexicalSearch.normalize)
            isbn = record.isbn.map(MobileLexicalSearch.normalizeISBN)
            keywords = MobileLexicalSearch.normalize(([record.categoryName, record.url, record.isbn].compactMap { $0 } + (record.tags ?? [])).joined(separator: " "))
            body = MobileLexicalSearch.normalize([record.markdown, record.quote, record.ogDescription].compactMap { $0 }.joined(separator: "\n"))
        }

        func score(_ phrase: String, terms: [Substring], isbn: String) -> Int? {
            if titles.contains(phrase) || url == phrase || (!isbn.isEmpty && self.isbn == isbn) { return 4 }
            if titles.contains(where: { $0.hasPrefix(phrase) }) { return 3 }
            if terms.allSatisfy({ term in titles.contains { $0.contains(term) } }) { return 2 }
            if terms.allSatisfy({ term in titles.contains { $0.contains(term) } || keywords.contains(term) || body.contains(term) }) {
                return keywords.contains(phrase) ? 1 : 0
            }
            return nil
        }
    }

    private let container: ModelContainer
    private var current: MobileSearchContext?
    private var entries: [Entry] = []
    private var cachedIDs: Set<RecordPageID> = []

    init(container: ModelContainer) {
        self.container = container
    }

    func search(_ query: String, context: MobileSearchContext) throws -> LexicalSearchResults {
        try Task.checkCancellation()
        let phrase = Self.normalize(query)
        guard !phrase.isEmpty else { return LexicalSearchResults(exact: [], ranked: [], cachedIDs: []) }
        if current != context {
            let owner = context.owner
            let modelContext = ModelContext(container)
            var descriptor = FetchDescriptor<CachedMobileRecord>(
                predicate: #Predicate { $0.ownerKey == owner },
                sortBy: [SortDescriptor(\.createdAt, order: .reverse), SortDescriptor(\.cacheKey)]
            )
            descriptor.includePendingChanges = false
            let decoder = MobileAPICoding.decoder()
            let newEntries = try modelContext.fetch(descriptor, batchSize: 128).compactMap { item -> Entry? in
                try Task.checkCancellation()
                guard let domain = MobileDomain(rawValue: item.domainValue),
                      let record = try? decoder.decode(MobileRecord.self, from: item.recordData) else { return nil }
                return Entry(record, domain: domain)
            }
            let byDomain = Dictionary(grouping: newEntries, by: \.result.type)
            entries = MobileDomain.allCases.flatMap { byDomain[$0] ?? [] }
            cachedIDs = Set(newEntries.map { $0.result.pageID })
            current = context
        }

        let terms = phrase.split(whereSeparator: \.isWhitespace)
        let isbn = Self.normalizeISBN(phrase)
        var levels = [[MobileSearchResult]](repeating: [], count: 5)
        for entry in entries {
            try Task.checkCancellation()
            if let score = entry.score(phrase, terms: terms, isbn: isbn), levels[score].count < 100 {
                levels[score].append(entry.result)
            }
        }
        return LexicalSearchResults(exact: levels[4], ranked: Array(levels[..<4].reversed().joined().prefix(100)), cachedIDs: cachedIDs)
    }

    private static func normalize(_ text: String) -> String {
        text.precomposedStringWithCompatibilityMapping
            .folding(options: [.caseInsensitive], locale: Locale(identifier: "en_US_POSIX"))
            .split(whereSeparator: \.isWhitespace).joined(separator: " ")
    }

    private static func normalizeISBN(_ text: String) -> String {
        normalize(text).filter { !$0.isWhitespace && $0 != "-" }
    }
}

private extension String {
    var nilIfEmpty: String? { isEmpty ? nil : self }
}
