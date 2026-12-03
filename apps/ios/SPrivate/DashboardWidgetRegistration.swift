import Foundation
import OSLog
import SPrivateAPI
import WidgetKit

@MainActor
final class DashboardWidgetRegistration {
    private let store = DashboardWidgetStore()
    private let log = Logger(subsystem: "ist.s-hirano.s-private", category: "DashboardWidget")
    private let endpoint: URL?
    private var task: Task<Void, Never>?
    private var generation = UUID()

    private var installationID: String {
        let key = "DashboardWidgetInstallationID"
        if let saved = UserDefaults.standard.string(forKey: key) { return saved }
        let id = UUID().uuidString.lowercased()
        UserDefaults.standard.set(id, forKey: key)
        return id
    }

    init(bundle: Bundle = .main) {
        let configured = URL(string: bundle.object(forInfoDictionaryKey: "MobileAPIBaseURL") as? String ?? "")
        if let configured, let host = configured.host,
           configured.scheme == "https" ||
            (configured.scheme == "http" && ["localhost", "127.0.0.1"].contains(host)) {
            endpoint = configured
        } else {
            endpoint = nil
        }
    }

    func update(authentication: AuthenticationModel) {
        guard authentication.status == .authenticated, let endpoint else {
            invalidate()
            return
        }
        guard !authentication.isLoggingOut else { return }
        let owner = authentication.ownerKey
        do {
            if let grant = try store.grant(), grant.owner != owner || grant.endpoint != endpoint {
                invalidate()
            }
        } catch {
            log.error("Could not read the dashboard credential")
            return
        }
        guard task == nil else { return }
        let version = generation
        task = Task { [weak authentication] in
            defer {
                if version == generation { task = nil }
            }
            guard let authentication else { return }
            do {
                let current = try store.grant()
                let rejected = try current.map { try store.cache(for: $0) == .rejected } ?? false
                if let current, !rejected, current.expiresAt.timeIntervalSinceNow > 7 * 24 * 60 * 60 { return }
                let configurations = try await WidgetCenter.shared.currentConfigurations()
                guard configurations.contains(where: { $0.kind == DashboardWidgetLoader.kind }),
                      isCurrent(authentication, owner: owner, version: version) else { return }

                let accessToken = try await authentication.widgetAccessToken()
                guard isCurrent(authentication, owner: owner, version: version) else { return }
                let reusable = current.flatMap { !rejected && $0.expiresAt > .now ? $0.token : nil }
                let token = try reusable ?? DashboardWidgetGrant.makeToken()
                let client = BackendAPI.widgetClient(serverURL: endpoint, accessToken: accessToken)
                let response = try await client.putWidgetRegistration(
                    path: .init(installationId: installationID),
                    body: .json(.init(tokenHash: DashboardWidgetGrant.hash(token)))
                ).ok.body.json
                guard isCurrent(authentication, owner: owner, version: version) else { return }
                if let current, current.token != token { try store.clear() }
                try store.save(DashboardWidgetGrant(token: token, owner: owner,
                                                   endpoint: endpoint, expiresAt: response.expiresAt))
                reload()
            } catch {
                log.error("Could not register the dashboard widget")
            }
        }
    }

    func invalidate() {
        _ = clearLocal()
    }

    func signOut(accessToken: @MainActor () async throws -> String) async {
        let pending = task
        let hadRegistration = clearLocal()
        guard hadRegistration || pending != nil, let endpoint else { return }
        await pending?.value
        do {
            let token = try await accessToken()
            let client = BackendAPI.widgetClient(serverURL: endpoint, accessToken: token)
            _ = try await client.deleteWidgetRegistration(path: .init(installationId: installationID)).noContent
        } catch {
            log.error("Could not revoke the dashboard registration")
        }
    }

    private func isCurrent(_ authentication: AuthenticationModel, owner: String, version: UUID) -> Bool {
        generation == version && authentication.status == .authenticated &&
            authentication.ownerKey == owner && !authentication.isLoggingOut
    }

    private func clearLocal() -> Bool {
        generation = UUID()
        task = nil
        do {
            guard try store.grant() != nil else { return false }
            try store.clear()
            reload()
            return true
        } catch {
            log.error("Could not clear the dashboard credential")
            reload()
            return true
        }
    }

    private func reload() {
        WidgetCenter.shared.reloadTimelines(ofKind: DashboardWidgetLoader.kind)
    }
}
