# アプリケーションセキュリティ診断

対象コミットは `450ef8b83a4fb8fab16df56d1d621fcef0784f6a`。診断対象は [Issue #2669](https://github.com/s-hirano-ist/s-private/issues/2669) に記録した。

## 修正の判断

- RSSのHTTPキャッシュ検証子は、それを発行した取得先にだけ送る。リダイレクトの各段階でURLを照合するため、レスポンスのURLのSHA-256を保存する。移行前のレコードは次回の通常取得で検証子を取り直す。
- コンテンツのエクスポートは、作業ディレクトリ内の所定の出力先でのみ行う。通常の階層は保持し、ディレクトリを抜ける相対パスやリンクへの読み書きを拒否する。
- 開発用Webサーバーの既定の待ち受け先をループバックに限定する。固定開発ユーザーの自動ログインは手元のブラウザで利用できる。
- 直接依存の更新を待たず、既存のpnpm overrideに修正バージョンを指定する。対象は [glob](https://github.com/advisories/GHSA-qxr8-q827-836c)、[cross-spawn](https://github.com/advisories/GHSA-ghv9-86vm-4v8m)、[ws](https://github.com/advisories/GHSA-37g9-w4hg-h9qr)、[terser](https://github.com/advisories/GHSA-6jpm-p5cq-9q44)。

## 検査台帳

| 入口と信頼境界 | 確認項目 | 根拠 | 状態 |
| --- | --- | --- | --- |
| Webの公開ページ、静的配信、画像最適化、監視トンネル | 公開範囲、CSP、画像の宛先とサイズ | `apps/web/src/proxy.ts`、`apps/web/next.config.mjs`、CSPテスト、インストール済みNext.jsの画像最適化処理 | 確認済み |
| Webの認証済みSSRとServer Actions | セッション、リクエスト間の分離、入力とMarkdown出力 | `apps/web/src/common/backend/server-client.ts` とテスト、`apps/web/src/application-services/`、Markdown表示テスト | 確認済み |
| WebのAPI、認証、サインイン、ヘルスチェック | 転送先の固定、ヘッダー選別、Cookie、本文上限、キャッシュ | `apps/web/src/common/backend/forward-request.ts` とテスト、`apps/web/src/app/api/` | 確認済み |
| 開発用WebとHono | 自動ログインの待ち受け範囲 | `apps/web/package.json`、`apps/backend/src/dev.ts`、ローカル起動ログ | 修正済み |
| Honoの公開・認証ルート、Web Cookieセッション | 信頼済みorigin、認証プロバイダー、Cookie、CSRF、OAuth state | `apps/backend/src/api/http-app.ts`、`api/middleware.ts`、`auth/web-auth.test.ts`、`auth/web-origin.test.ts` | 確認済み |
| iOSからHonoへのBearer認証 | JWT署名、issuer、audience、期限、連携アカウント、Cookie fallbackの抑止 | `apps/backend/src/auth/access-token.ts`、`auth/mobile-auth.ts`、`api/app.test.ts`、`packages/infrastructure/src/mobile/prisma-persistence.ts` | 確認済み |
| コンテンツの一覧・件数・詳細・検索・作成・削除、カテゴリ、同期 | 操作の登録、所有者、入力上限、DTO、ストレージ境界 | `apps/backend/src/api/app.ts` とテスト、`packages/application/src/content/queries.ts`、`packages/infrastructure/src/content/query-repository.ts`、`shared/tenant-filter.ts` | 確認済み |
| 画像・書影・分割アップロード | メディアの所有権、実データ、サイズ、再送・取消、オブジェクトの削除 | `apps/backend/src/api/upload-routes.ts`、`packages/application/src/mobile/uploads.ts`、`packages/infrastructure/src/mobile/upload-repository.ts`、mediaとuploadの既存テスト | 確認済み |
| Web Pushの登録・解除・テストと定期通知 | 所有者、送信先の制約、Cronの認証 | `packages/infrastructure/src/notifications/`、`packages/application/src/notifications/push-endpoint.ts`、`apps/backend/src/api/push-service.test.ts`、`notifications/cron.ts` | 確認済み |
| RSSの購読・解除・一覧・既読・保存・インポート・更新 | 所有者、入力、RSSのDNSとリダイレクト、XML・本文上限、検証子の送信先、更新lease | `apps/backend/src/api/rss-routes.ts`、`packages/infrastructure/src/rss/` の取得・構文解析・実DBテスト | 修正済み |
| RSS更新とメディア削除のCron | 有効化・共有シークレット、所有者引継ぎ、再実行 | `apps/backend/src/rss/refresh-cron.ts` とテスト、`content/cleanup-cron.ts`、バックエンドのVercel設定 | 確認済み |
| MCP公開メタデータ、HTTP入口、読み取り・作成・ファイルツール | origin、Bearer、audience、クライアント、scope、所有者、入力上限 | `apps/backend/src/mcp/app.ts`、`auth.ts`、`tools.ts`、`app.test.ts` | 確認済み |
| iOSのアプリ、共有、Spotlight、App Intents、認証コールバック | Keychain、App Groupとファイル保護、拡張の入力、Bearerの転送 | `apps/ios/project.yml`、各ターゲットのentitlements、`AuthenticationModel.swift`、`Shared/SpotlightSnapshot.swift`、`SPrivateAPI` のトランスポート | 確認済み |
| CLIのエクスポート | 所有者の指定、出力先とリンク | `packages/scripts/src/fetch-*.ts`、`src/lib/export-path.test.ts` | 修正済み |
| CLIのインポート、リセット、復元、RAG、メンテナンス | 操作者が指定する入力・接続先と資格情報、共有ユースケース、ローカル出力 | `packages/scripts/README.md`、`packages/scripts/src/`、共有パッケージ。外部の取得先・運用先でのCLI実行は省略 | 確認済み |
| HTTPとバッチのエラー、アプリ監視 | トークンや入力を含む例外、ログ属性 | `apps/backend/src/error-reporter.ts`、`observability.ts`、`apps/web/src/common/observability/sentry-options.ts`、診断エラーテスト | 確認済み |
| pnpmと追跡ファイル | 直接・推移依存、lockfile、秘密情報 | `pnpm audit --json`、`pnpm-workspace.yaml`、`pnpm lint:secret` | 修正済み |
| SwiftとGitHub Actionsの依存 | 公開アドバイザリ、Actionsの解決先と実行権限 | GitHub Advisory Database、`apps/ios/project.yml`、Swiftの `Package.resolved`、`gh actions-lock --verify` | 確認済み |
| VercelとローカルComposeの宣言 | 配置境界、環境変数、TLS、公開ポート、イメージの固定 | `apps/backend/src/env.ts`、両アプリのVercel設定、`compose.yaml`、提供元の公開アドバイザリ | 確認済み |
| コンテナに含まれるOSパッケージ | ダイジェスト単位の脆弱性照合 | Docker Scoutのアカウント認証が必要 | 未確認 |
| Preview・Production、クラウドのDB・ストレージ・検索、iOS実機 | 稼働中の設定と資格情報の権限、実機のストレージと認証 | ローカルの合成データと参照可能なリポジトリ上の宣言で検証 | 未確認 |

## 検証

- npm監査は修正前に4件、更新後は全重大度で0件。Gitleaksはマスク付き検査で検出なし。Actionsロックの17ワークフローは有効。
- 専用のローカルCockroachDBに `pnpm dev` で16件のマイグレーションを適用した。Prismaのmigrationsとschemaの差分は空。RSSの実DB統合テストは15件成功し、取得先識別子が保存され、失敗後の再取得でも利用できることを確認した。
- `pnpm check:agent` は1,402件成功、57件スキップ。`SKIP_ENV_VALIDATION=true pnpm build` は14タスク成功。
- PlaywrightのRSSテスト4件が成功した。RSSの一覧・保存済み一覧の追加読み込み、保存・既読・インポート、更新中の既読操作をブラウザから専用DBまで確認した。開発用Webとbackendのループバック待ち受けを起動ログとlisten socketで確認した。
- インストール済みworkspaceのCLIで、合成ノートを一時ディレクトリにMarkdownとして出力した。拒否条件はエクスポートの回帰テストで確認した。

PreviewでRSSを操作するには先にDBマイグレーションが必要となる。マイグレーションを伴う操作は隔離したローカル環境で確認した。
