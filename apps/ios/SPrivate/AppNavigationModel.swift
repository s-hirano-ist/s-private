import Foundation

enum AppTab: Hashable {
    case reading
    case domain(MobileDomain)
}

enum ReadingMode {
    case rss
    case articles
}

struct SearchNavigationRequest: Equatable, Sendable {
    let id = UUID()
    let domain: MobileDomain
    let query: String
}

struct RecordNavigationRequest: Equatable, Sendable {
    let id = UUID()
    let domain: MobileDomain
    let recordID: String
}

struct SavedRssNavigationRequest: Equatable, Sendable {
    let id = UUID()
    let query: String
    let readerIdentity: UUID
}

@MainActor
final class AppNavigationModel: ObservableObject, @unchecked Sendable {
    @Published var selectedTab: AppTab = .reading
    @Published private(set) var readingMode: ReadingMode = .rss
    @Published private(set) var searchRequest: SearchNavigationRequest?
    @Published private(set) var recordRequest: RecordNavigationRequest?
    @Published private(set) var savedRssRequest: SavedRssNavigationRequest?

    var isShowingRss: Bool { selectedTab == .reading && readingMode == .rss }
    var isShowingArticles: Bool { selectedTab == .reading && readingMode == .articles }

    func showReading(_ mode: ReadingMode) {
        readingMode = mode
        selectedTab = .reading
    }

    func showSavedRss(_ query: String, readerIdentity: UUID) {
        savedRssRequest = SavedRssNavigationRequest(query: query, readerIdentity: readerIdentity)
        showReading(.rss)
    }

    func consumeSavedRssRequest(id: UUID) {
        if savedRssRequest?.id == id { savedRssRequest = nil }
    }

    func showSearch(_ query: String, domain: MobileDomain = .notes) {
        select(domain: domain)
        searchRequest = SearchNavigationRequest(domain: domain, query: query)
    }

    func open(domain: MobileDomain, recordID: String) {
        select(domain: domain)
        recordRequest = RecordNavigationRequest(domain: domain, recordID: recordID)
    }

    private func select(domain: MobileDomain) {
        if domain == .articles {
            showReading(.articles)
        } else {
            selectedTab = .domain(domain)
        }
    }

    func consumeSearchRequest(id: UUID) {
        if searchRequest?.id == id { searchRequest = nil }
    }

    func consumeRecordRequest(id: UUID) {
        if recordRequest?.id == id { recordRequest = nil }
    }

    func open(url: URL) {
        guard url.scheme == "memdex" else { return }
        if url.host == "widget", url.path == "/rss" {
            showReading(.rss)
            return
        }
        guard url.host == "content" else { return }
        let components = url.pathComponents.filter { $0 != "/" }
        guard components.count >= 2, let domain = MobileDomain(rawValue: components[0]) else { return }
        open(domain: domain, recordID: components.dropFirst().joined(separator: "/"))
    }
}
