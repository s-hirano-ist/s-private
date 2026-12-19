# Repository Agent Instructions

Next.js + TypeScript + Clean Architectureベースのコンテンツ管理システム。
`docs/**` にはより詳細な設計等のルールが記載されています。必要に応じて参照してください。
また、新たな設計パターンを追加する場合は、`docs/**` の設計該当箇所に適宜内容を追加してください。

- Codex での作業は `pstack@s-private` の `$pstack:poteto-mode` から開始する。スキルを読み込めない場合や適用できない場合は、その旨を伝えて停止する。pstack のプレイブックにもこのリポジトリの作業手順と検証条件を適用する。
- UI、frontend、Reactの開発前に、必ず現在のworktreeで`pnpm exec storybook skills stories`を実行し、その指示に従うこと。コンポーネントまたはstoryを作成・編集する前には`pnpm exec storybook skills write-story`も実行すること。
- Storybookの調査、変更検出、テスト、レビューには`pnpm exec storybook tools ...`を使用する。直接Storybook MCPツールが公開されていることを前提にしない。`[requires running Storybook]`と表示される操作でのみ`pnpm storybook:agent`を起動し、ポートを固定せず、現在のworktreeからCLIに対象instanceを解決させること。
- 新しい worktree で実装を始める前に `git fetch origin main` を実行し、作業起点が最新の `origin/main` を含むことを確認する。含まない場合は、既存の変更を保護したうえで `origin/main` を取り込んでから編集する。worktree 作成時の自動更新を前提にしないこと。
- 課題管理は GitHub Issues で行う。新しい課題を登録する前に既存 Issue との重複を確認すること。Issue の open/closed 状態は、ユーザーからその Issue について明示的な依頼があった場合に限り変更すること。通常は Production 環境へのデプロイ後にユーザーがクローズするため、PR作成時やマージ時に自動・手動でクローズしないこと。
- プロンプトが `#123` のような Issue 番号のみの場合は、このリポジトリの GitHub Issue 対応依頼として扱う。対象 Issue の本文と関連コメントを読み、コードや既存設計と照合する。実装に影響する要件が不足している場合のみユーザーに確認し、明確になったら実装、検証、DraftではないPRの作成まで進めること。
- 計画時、後方互換性は基本的に捨てること。
- ハーネス共通資産の正本は `.harness/` に置く。`AGENTS.md`、`CLAUDE.md`、`.agents/skills/`、`.claude/skills/` のリンク先を直接編集しないこと。
- 開発用MCPの正本は `.harness/mcp.json`。変更後は `pnpm harness:sync` と `pnpm harness:check` を実行し、生成設定へ秘密情報を記録しない。
- Skillを追加・削除したら `pnpm harness:sync` でリンクを同期し、`pnpm harness:check` で検証すること。
- `apps/ios/`配下のSwiftUIアプリを変更、ビルド、テスト、Simulatorデバッグするときは`develop-ios-app` Skillを使用する。現在のworktree内のXcode projectとDerivedDataだけを使い、主checkoutや別worktreeの生成物を参照しないこと。

## 技術スタック

- Next.js (App Router, Server Actions) + Hono (共通backend)
- TypeScript + Zod
- Prisma + CockroachDB
- Shadcn/ui + Tailwind CSS
- Auth0 + Better Auth
- Backblaze B2（本番・Preview）/ MinIO（ローカル開発用）、AWS SDK v3 / S3互換API
- Qdrant（Vector Database）+ Qdrant Cloud Inference（本番・Preview）/ Hugging Face TEI（ローカル）

## コマンド

- `pnpm dev` - 開発サーバー
- `pnpm build` - ビルド
- `pnpm check:agent` - AIエージェント向けの標準完了検証（format、typecheck、lint、依存境界、packages build、test）
- `pnpm test` - テスト実行
- `pnpm lint` - oxlint（TypeScript/JavaScript、type-aware）+ ESLint（YAML/JSON）
- `pnpm lint:fix` - oxlint + ESLint自動修正
- `pnpm lint:md` - rumdl（Markdown）
- `pnpm lint:secret` - Gitleaks（秘密情報）
- `pnpm deps:check` - dependency-cruiser（Clean Architecture層境界の強制を含む）
- `pnpm format` - Vite+経由のoxfmt（Prettier互換。フォーマット + import並べ替え + Tailwindクラス並べ替え。Biomeから移行済み）
- `pnpm format:check` - Vite+経由のoxfmtフォーマットチェック（書き込みなし）
- `pnpm --filter @s-hirano-ist/s-database prisma:migrate:diff` - 新規マイグレーションSQL生成（既存マイグレーション群とschema.prismaのdiff。ルートにスクリプトは無く packages/database にのみ存在。`--from-migrations` はシャドウDBを必要とする。`migrate dev` はクラウドの `crdb_internal_region` drift で失敗するため不使用）
- `pnpm prisma:deploy` - マイグレーション適用（クラウドはこちらを使う）
- `pnpm storybook` - Storybook起動
- `pnpm storybook:agent` - AIエージェント向けにStorybookを非対話で空きポートに起動
- `mise run ios:generate` - 現在のworktree内にXcodeプロジェクトを生成
- `mise run ios:build` - iOS 27 Simulator向けビルド
- `mise run ios:test` - iOS単体テストとUIテスト
- `mise run ios:run` - iPhone 17 Simulatorへインストールして起動

## AIエージェントの作業完了

- コードを変更したタスクでは、完了を報告する前に `pnpm check:agent` を成功させること。
- アプリのビルド、環境設定、データベース、E2Eに関係する変更では、`pnpm check:agent` に加えて変更内容に対応する `pnpm build`、Prisma、Playwright等の検証も実行すること。
- DB migrationを含むPRでは、Preview環境のDBにそのmigrationが適用されていないため、新しいスキーマを必要とする操作は`pnpm dev`でmigrationを適用したローカル環境で動作確認すること。PR本文に確認した操作と結果、未確認の操作があればその旨を記載すること。
- コード・設定・文書を変更したタスクでは、変更内容に応じた動作確認と差分レビューを行い、検証に失敗した場合は修正して再実行すること。その後、変更をコミット・pushし、DraftではないGitHub PRをCodexから作成してPR URLを報告すること。調査・計画のみのタスクにはPRを作成しない。
- PR の作成・更新後は、GitHub のチェックが最新の PR head SHA に対して実行されていることを確認し、必須チェックと変更に関係する CI がすべて成功するまで監視すること。例えば `gh pr view` で head SHA を確認し、`gh pr checks --watch` で結果を追う。ローカル検証の成功や PR の作成をもって作業完了としない。
- CI が失敗・キャンセルされた場合は、該当ジョブのログを確認し、修正・push または一時的な基盤障害からの再実行後に、最新の head SHA で再度確認すること。外部承認やサービス障害などで続行できない場合は、未完了として該当チェック・原因・確認済みの検証を報告すること。
- PR本文は日本語で簡潔に書き、実施した確認と残課題を記載すること。Issue対応時は対象 Issue 番号を本文に記載して関連付け、Issue を自動クローズするキーワードは使わないこと。PRのマージは作業完了条件に含めない。
- 長時間タスクで自動的に実装・検証・修正を反復する場合だけ Codex の `/goal` を使い、目的、変更範囲、検証コマンド、停止条件を明記すること。
- 外部承認や外部サービス障害で検証またはPR作成ができない場合は無限に再試行せず、実行済みの検証とブロッカーを報告すること。

## ディレクトリ構造

- `packages/core/` - ドメイン層（entities, repositories, services, shared-kernel）
- `packages/ui/` - React 19汎用デザインシステム（Next.js・アプリ固有ロジック禁止、明示的subpath exports）
- `packages/database/` - データベース層（Prisma ORM・マイグレーション）
- `packages/notification/` - 通知サービス（Pushover）
- `packages/storage/` - AWS SDK v3のS3互換ストレージクライアント
- `packages/scripts/` - データ操作CLI・CLI用DI（リポジトリのビルド補助はルートの `scripts/`）
- `packages/application/` - HTTP・CLIで共有するユースケース・入出力・port
- `packages/infrastructure/` - Prisma・storage・画像処理・検索・配信adapter
- `packages/image-processing/` - 共有画像処理
- `apps/backend/` - Hono HTTP host・環境設定・DI・認証protocol・Cron入口
- `packages/api-contracts/` - Hono + Zodの共通HTTP契約
- `packages/api-client/` - Orval生成client・DTO・検証schema
- `apps/web/src/application-services/` - WebのServer Action API adapter
- `apps/web/src/infrastructures/` - Webのi18n・ブラウザ認証・セキュリティ
- `apps/web/src/loaders/` - データローダー層
- `packages/search/` - RAG検索ライブラリ（Qdrant・Embedding APIクライアント）
- `apps/web/src/app/[locale]/` - Next.js App Router（i18n対応: en/ja）

## 主要ドメイン

`articles`, `notes`, `images`, `books` - 各コンテンツのCRUDと状態管理（UNEXPORTED → LAST_UPDATED → EXPORTED）

## 設計方針

- Clean Architecture + ドメイン駆動設計
- 共通Hono backendが `/api/v1` の認証・所有者検証・tenant context・ドメインルール・mutationを担う。WebのServer Actionは生成client呼び出しと表示結果変換を行う。
- Webは薄いSSR/BFFとし、backend・core・DB・storageへの直接依存を禁止する。`BACKEND_URL` は必須で、埋め込みbackendへのfallbackは行わない。
- OpenAPIはGit管理し、OrvalとSwiftの生成ソースはGit管理せずbuild・typecheck前に再生成する。
- 各ドメインは独立（cross-domain import禁止）
- Zod schemaで入力バリデーション
- 絶対パスimport必須（`../../*`禁止）

## 外部サービス

- CockroachDB Cloud + Prisma ORM
- Backblaze B2（本番・Previewのオブジェクトストレージ）、MinIO（ローカル）
- Sentry（エラー監視）+ Pushover（通知）
- Auth0 + Better Auth（認証）
- next-intl（i18n）
- Qdrant Cloud Inference（本番・Previewのembedding）、Hugging Face TEI（ローカルDocker）
- Qdrant（ベクトルデータベース）

## 環境設定

環境変数はローカル環境では`.env.local`、Preview/Production環境ではVercel Dashboardで管理します。Doppler MCPも環境変数管理に使用します。Miseがプロジェクトルートの`.env.local`を読み込み、`pnpm dev`がDocker依存サービスの起動、migration、検索初期化、独立backendとNext.js起動を順番に実行します。環境変数定義はWebの`apps/web/src/env.ts`とbackendの`apps/backend/src/env.ts`を参照してください。初回セットアップ: `mise install` → `pnpm install` → `pnpm dev`。

## 詳細資料

- セットアップ: [docs/setup.md](docs/setup.md)
- テスト: [docs/testing.md](docs/testing.md)
- アーキテクチャ: [docs/architecture.md](docs/architecture.md)
- ドメインモデル: [docs/domain-model.md](docs/domain-model.md)
- セキュリティ: [SECURITY.md](SECURITY.md)
- ストレージ: [docs/backblaze-b2-setup.md](docs/backblaze-b2-setup.md)
- 開発用MCP: [docs/development-mcp.md](docs/development-mcp.md)
- コード分析: [docs/code-analysis.md](docs/code-analysis.md)
- スキーマ: [packages/database/prisma/schema.prisma](packages/database/prisma/schema.prisma)
