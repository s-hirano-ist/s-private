import Foundation

enum MobileOperationError {
    static func isCancellation(_ error: Error, taskIsCancelled: Bool = false) -> Bool {
        if taskIsCancelled || error is CancellationError { return true }
        let nsError = error as NSError
        return (nsError.domain == NSURLErrorDomain && nsError.code == URLError.cancelled.rawValue)
            || (nsError.domain == NSCocoaErrorDomain && nsError.code == NSUserCancelledError)
    }

    static func isConnectionFailure(_ error: Error) -> Bool {
        guard let urlError = error as? URLError else { return false }
        return [.notConnectedToInternet, .networkConnectionLost, .timedOut, .cannotConnectToHost, .cannotFindHost]
            .contains(urlError.code)
    }

    static func message(_ error: Error, taskIsCancelled: Bool = false) -> String? {
        if isCancellation(error, taskIsCancelled: taskIsCancelled) { return nil }
        if let clientError = error as? MobileClientError {
            switch clientError {
            case .http(401, _), .authenticationRequired:
                return String(localized: "ログインしてから再試行してください")
            case .http(409, _):
                return String(localized: "既に登録されています。内容を確認してください")
            case .http(422, _):
                return String(localized: "入力内容を確認して修正してください")
            case .http:
                return String(localized: "サーバーの処理に失敗しました。再試行してください")
            default:
                return clientError.localizedDescription
            }
        }
        if isConnectionFailure(error) {
            return String(localized: "通信環境を確認して再試行してください")
        }
        return String(localized: "操作を完了できませんでした。再試行してください")
    }
}
