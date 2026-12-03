import Foundation
import SPrivateAPI

enum DashboardWidgetState: Equatable, Sendable {
    case setup
    case unavailable
    case counts(DashboardWidgetCounts, expiresAt: Date)
}

struct DashboardWidgetLoader: Sendable {
    static let kind = "MemdexDashboard"

    let store: DashboardWidgetStore
    var fetch: @Sendable (DashboardWidgetGrant) async throws -> DashboardWidgetCounts = { grant in
        let response = try await BackendAPI.widgetClient(serverURL: grant.endpoint, accessToken: grant.token)
            .getWidgetCounts(.init()).ok.body.json
        return DashboardWidgetCounts(unreadRssCount: response.unreadRssCount,
                                     unexportedArticleCount: response.unexportedArticleCount,
                                     fetchedAt: .now)
    }

    func snapshot() -> DashboardWidgetState {
        do {
            guard let grant = try store.grant(), grant.expiresAt > .now else { return .setup }
            switch try store.cache(for: grant) {
            case .counts(let counts): return .counts(counts, expiresAt: grant.expiresAt)
            case .rejected: return .setup
            case nil: return .unavailable
            }
        } catch {
            return .unavailable
        }
    }

    func refresh() async -> DashboardWidgetState {
        do {
            guard let grant = try store.grant(), grant.expiresAt > .now else { return .setup }
            if try store.cache(for: grant) == .rejected { return .setup }
            do {
                let counts = try await fetch(grant)
                try Task.checkCancellation()
                try store.cache(.counts(counts), for: grant)
            } catch {
                if let status = BackendHTTPError.from(error)?.status, status == 401 || status == 403 {
                    try store.cache(.rejected, for: grant)
                }
            }
            return snapshot()
        } catch {
            return .unavailable
        }
    }
}
