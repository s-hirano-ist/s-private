import CryptoKit
import Foundation
import Security

struct DashboardWidgetGrant: Codable, Equatable, Sendable {
    let token: String
    let owner: String
    let endpoint: URL
    let expiresAt: Date

    var cacheKey: String { "counts.\(Self.hash(token))" }

    static func makeToken() throws -> String {
        var bytes = [UInt8](repeating: 0, count: 32)
        let status = SecRandomCopyBytes(kSecRandomDefault, bytes.count, &bytes)
        guard status == errSecSuccess else { throw DashboardWidgetStore.KeychainError(status: status) }
        return "mdw_" + hex(bytes)
    }

    static func hash(_ token: String) -> String {
        hex(SHA256.hash(data: Data(token.utf8)))
    }

    private static func hex(_ bytes: some Sequence<UInt8>) -> String {
        bytes.map { String(format: "%02x", $0) }.joined()
    }
}

struct DashboardWidgetCounts: Codable, Equatable, Sendable {
    let unreadRssCount: Int
    let unexportedArticleCount: Int
    let fetchedAt: Date
}

enum DashboardWidgetCache: Codable, Equatable, Sendable {
    case counts(DashboardWidgetCounts)
    case rejected
}

struct DashboardWidgetStore: Sendable {
    struct KeychainError: Error {
        let status: OSStatus
    }

    private let accessGroup: String
    private let service: String
    private let grantKey = "registration"

    init(
        accessGroup: String = Bundle.main.object(forInfoDictionaryKey: "WidgetKeychainGroup") as? String ?? "",
        service: String = "ist.s-hirano.s-private.widget"
    ) {
        self.accessGroup = accessGroup
        self.service = service
    }

    func grant() throws -> DashboardWidgetGrant? { try read(grantKey) }
    func save(_ grant: DashboardWidgetGrant) throws { try write(grant, for: grantKey) }

    func clear() throws {
        let previous = try grant()
        try remove(grantKey)
        if let previous { try remove(previous.cacheKey) }
    }

    func cache(for grant: DashboardWidgetGrant) throws -> DashboardWidgetCache? {
        try read(grant.cacheKey)
    }

    func cache(_ value: DashboardWidgetCache, for grant: DashboardWidgetGrant) throws {
        guard try self.grant()?.token == grant.token else { return }
        try write(value, for: grant.cacheKey)
        // A response from an old session may finish between the read and write.
        if try self.grant()?.token != grant.token { try remove(grant.cacheKey) }
    }

    private func query(_ key: String) throws -> [String: Any] {
        guard !accessGroup.isEmpty else { throw KeychainError(status: errSecMissingEntitlement) }
        return [
            kSecClass as String: kSecClassGenericPassword,
            kSecAttrAccessGroup as String: accessGroup,
            kSecAttrService as String: service,
            kSecAttrAccount as String: key,
        ]
    }

    private func read<Value: Decodable>(_ key: String) throws -> Value? {
        var query = try query(key)
        query[kSecReturnData as String] = true
        query[kSecMatchLimit as String] = kSecMatchLimitOne
        var result: CFTypeRef?
        let status = SecItemCopyMatching(query as CFDictionary, &result)
        if status == errSecItemNotFound { return nil }
        guard status == errSecSuccess, let data = result as? Data else {
            throw KeychainError(status: status)
        }
        return try JSONDecoder().decode(Value.self, from: data)
    }

    private func write(_ value: some Encodable, for key: String) throws {
        let query = try query(key)
        let attributes = [kSecValueData as String: try JSONEncoder().encode(value)]
        let updated = SecItemUpdate(query as CFDictionary, attributes as CFDictionary)
        if updated == errSecSuccess { return }
        guard updated == errSecItemNotFound else { throw KeychainError(status: updated) }

        var item = query.merging(attributes) { _, new in new }
        item[kSecAttrAccessible as String] = kSecAttrAccessibleAfterFirstUnlockThisDeviceOnly
        let added = SecItemAdd(item as CFDictionary, nil)
        let status = added == errSecDuplicateItem
            ? SecItemUpdate(query as CFDictionary, attributes as CFDictionary)
            : added
        guard status == errSecSuccess else { throw KeychainError(status: status) }
    }

    private func remove(_ key: String) throws {
        let status = SecItemDelete(try query(key) as CFDictionary)
        guard status == errSecSuccess || status == errSecItemNotFound else {
            throw KeychainError(status: status)
        }
    }
}
