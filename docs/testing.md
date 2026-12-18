# Testing

## Commands

- `pnpm check:agent` - Run the standard completion checks for AI-authored changes
- `pnpm test` - Run Storybook browser tests with Vitest, then the remaining projects with Vite+ (`vp test`)
- `pnpm storybook:ui:build` - Build the framework-agnostic React Vite Storybook
- `pnpm storybook:ui:test` - Run every s-ui story interaction and a11y check in Chromium
- `pnpm --filter @s-hirano-ist/s-ui test:consumer` - Build the published s-ui entries in a Vite React fixture
- `pnpm test:watch` - Run Vitest in watch mode
- `pnpm typecheck` - Run TypeScript type checking across all workspaces (`tsc --noEmit`)

The mutation-test CI job installs Vitest 4.1.11 in its disposable checkout
before running Stryker 10. To reproduce its result locally, make the same
temporary install in a separate checkout; the regular test toolchain uses
Vite+ and Vitest 5. The core test files keep direct `vitest` imports so Stryker
can find them.

Vite+ runs the Node and component suites. Storybook 10.6 still needs the
standalone Vitest runner for its browser addon. Both runners write blob reports,
which Vitest merges into the existing CI coverage files. The test setups register jest-dom
matchers on the active Vite+ `expect` instance.

## AI-assisted Storybook Workflow

AIエージェントは、固定URLのStorybook MCPへ直接接続せず、リポジトリにインストールされたStorybook CLIを現在のworktreeから実行する。

```bash
# UI作業全体の必須手順を取得
pnpm exec storybook skills stories

# コンポーネントまたはstoryを編集する前に規約を取得
pnpm exec storybook skills write-story

# Storybookを起動せずに利用できる調査・テストの例
pnpm exec storybook tools docs list
pnpm exec storybook tools stories changed
pnpm exec storybook tools test run
```

`pnpm exec storybook tools --help`で`[local]`と表示される操作には、起動中のStorybookは不要。`[requires running Storybook]`と表示されるpreview／review操作の場合だけ、同じworktreeで`pnpm storybook:agent`を起動する。このスクリプトはCIモードで対話確認を無効化し、ポート指定を省略して空きポートへ起動する。ポートをハードコードせず、`storybook tools`に現在のworktreeを基準として対応するinstanceを解決させる。

`@storybook/addon-mcp`はStorybook runtimeとCLIの機能提供に使用するが、エージェントに直接MCPツールが公開されることは前提にしない。これにより、CodexセッションにStorybook MCPが登録されていない場合でも、UI作業の開始、ドキュメント参照、変更検出、テストを継続できる。

## AI Agent Completion Checks

`pnpm check:agent` is the standard completion gate for code changes made by an AI agent. It fails fast and runs the following checks in order:

1. Formatting check
2. OpenAPI snapshot check and client generation
3. Type checking with environment validation skipped
4. Type-aware linting with environment validation skipped
5. Clean Architecture dependency checks
6. Workspace package builds required by the test suite
7. All Vitest projects, including Storybook browser tests

Install dependencies with `pnpm install --frozen-lockfile` before running the command. Add checks that are specific to the change when necessary. For example, run `pnpm build` for application build or environment configuration changes, Prisma checks for database changes, and Playwright tests for E2E behavior.

DB migrationを含むPRでは、Preview環境のDBにそのmigrationが適用されていないため、新しいスキーマを必要とする操作をPreviewで動作確認できない。`pnpm dev`でローカルDBにmigrationを適用し、影響する操作をローカルで確認する。PR本文にはローカルで確認した操作と結果を記載し、未確認の操作があればその旨も記載する。

For tasks that change code, configuration, or documentation, verify the affected behavior and review the final diff. Fix failed checks and rerun them. Then commit and push the change, create a ready-for-review GitHub PR from Codex, and report its URL. Write the PR body concisely in Japanese, including checks performed and any remaining issues. Link an existing issue when the work addresses one. Investigation and planning tasks without changes do not require a PR. If an external approval or service outage prevents verification or PR creation, report completed checks and the blocker instead of retrying indefinitely.

### Long-running Codex tasks

Use Codex Goal mode only for work that benefits from repeated implementation, verification, and repair. A goal must state the outcome, constraints, verification commands, and a verifiable stopping condition. See the official [Follow a goal](https://learn.chatgpt.com/use-cases/follow-goals) and [Long-running work](https://learn.chatgpt.com/docs/long-running-work) guidance.

```text
/goal Complete <objective> within <allowed scope>. Read AGENTS.md and the relevant docs first. After making changes, run pnpm check:agent and fix every failure. Run <additional checks> when required by the changed subsystem. Review the final diff, commit and push, create a ready-for-review GitHub PR, and report its URL. Stop only when the required checks pass, the PR is created, and no requested work remains. If external approval or an unavailable service blocks verification or PR creation, stop retrying and report the completed checks and exact blocker.
```

Normal investigations, planning tasks, and small one-turn changes do not need Goal mode.

## Vitest Workspace Configuration

The project uses Vitest workspace to manage tests across multiple packages:
- **Workspace Root**: `vitest.config.ts` defines test projects via `test.projects`: `api`, `backend`, `application`, `infrastructure`, `app`, `components` (packages/ui), `core`, `database`, `image-processing`, `notification`, `scripts`, `search`, `storybook` (browser mode), plus benchmark projects `bench` and `app-bench`
- **Individual Configs**: Each package has its own `vitest.config.ts` with specific settings
- **Unified Execution**: Run all tests from the root with `pnpm test`

RSS tests in the `application`, `infrastructure`, and `backend` projects resolve
RSS workspace imports to `src` through `rssSourceAliases`. Production exports
still resolve to `dist`. This keeps tested source files in the merged LCOV report;
coverage excludes compiled `dist` files. Repository unit tests cover tenant predicates,
lease guards, and receipt deduplication without requiring a database. The optional
CockroachDB integration suite separately verifies actual transaction behavior.

## Test Setup per Package

### app
- **Environment**: happy-dom with Next.js-specific mocks (auth, prisma, minio, env)
- **Config**: [apps/web/vitest.config.ts](../apps/web/vitest.config.ts)
- **Setup**: [apps/web/vitest-setup.tsx](../apps/web/vitest-setup.tsx)
- **Features**: Includes Storybook integration with browser testing

### packages/ui (project: components)
- **Environment**: happy-dom for React component testing
- **Config**: [packages/ui/vitest.config.ts](../packages/ui/vitest.config.ts)
- **Setup**: [packages/ui/vitest-setup.tsx](../packages/ui/vitest-setup.tsx)
- **Storybook**: `packages/ui/.storybook` uses `@storybook/react-vite` and has no Next.js mocks or providers
- **Distribution checks**: tsup build, compiled CSS, Vite fixture, publint, and Are The Types Wrong

### packages/core
- **Environment**: Node for domain logic testing
- **Config**: [packages/core/vitest.config.ts](../packages/core/vitest.config.ts)
- **Setup**: [packages/core/vitest-setup.tsx](../packages/core/vitest-setup.tsx)

### packages/notification
- **Environment**: Node
- **Config**: [packages/notification/vitest.config.ts](../packages/notification/vitest.config.ts)

### packages/search
- **Environment**: Node（root `vitest.config.ts` 内にインライン定義、専用ファイルなし）

### storybook
- **Environment**: Browser mode（Chromium via `@vitest/browser` + `@vitest/browser-playwright`）
- **Setup**: [.storybook/vitest.setup.ts](../.storybook/vitest.setup.ts)
- The root Storybook covers the Next.js application. The s-ui catalog is built separately with `pnpm storybook:ui:build`.

## Technologies

- **Test Framework**: Vitest with `@testing-library/react` for component tests
- **Coverage**: `@vitest/coverage-v8` enabled for all packages
- **Type Checking**: TypeScript type checking enabled in tests
- **Storybook**: Component testing with coverage support and Playwright browser testing

## Component Benchmarks

Vitest bench によるコンポーネントレンダリングのベンチマーク。

```bash
pnpm bench              # パッケージベンチマークのみ（bench project）
pnpm bench:components   # コンポーネントベンチマークのみ
pnpm bench:all          # 全ベンチマーク（packages + components）
```

詳細は [performance-profiling.md](./performance-profiling.md) を参照。

## Storybook Accessibility Testing

Storybookの全ストーリーに対して axe-core ベースのa11yテストを自動実行する。

### 仕組み

- `@storybook/addon-a11y` がインストール済み
- `.storybook/preview.tsx` で `a11y: { test: "error" }` を設定 → a11y違反時にテスト失敗
- a11yのannotationsは `@storybook/addon-vitest` の `storybookTest()` プラグイン（`vitest.config.ts`）が `.storybook/preview.tsx` 経由で自動適用。`.storybook/vitest.setup.ts` は `next/navigation` / `next-intl/server` のモック専用
- `pnpm test` の `--project storybook` で自動実行（CI含む）

### axe-core ルール設定

`.storybook/preview.tsx` の `parameters.a11y` で設定:

- **有効ルール** (`options.rules`): `html-has-lang`, `html-lang-valid`, `color-contrast`, `image-alt`, `label`, `landmark-unique`
- **無効ルール** (`config.rules`): `region`（Storybook環境ではlandmark不要）

### ストーリー単位でのa11y無効化

インタラクションテスト等でa11yチェックが不要な場合:

```typescript
export const MyStory: Story = {
  parameters: { a11y: { disable: true } },
};
```

### 実行コマンド

```bash
# Storybookテストのみ実行（a11y含む）
pnpm vitest run --project storybook

# 全テスト実行（a11y含む）
pnpm test
```

## Mutation Testing（Stryker Mutator）

[Stryker Mutator](https://stryker-mutator.io/) によるミューテーションテスト。コードに意図的な変異（mutant）を加え、テストがそれを検知できるか（killed）を計測する。

### 対象

`packages/core/` のドメインロジック層:
- `**/entities/*.ts`
- `**/events/*.ts`
- `**/services/*.ts`
- `**/errors/*.ts`

### コマンド

```bash
pnpm test:mutation        # ミューテーションテスト実行（デフォルト設定）
pnpm test:mutation:core   # packages/core対象のミューテーションテスト実行
```

### Thresholds

| レベル | スコア | 意味 |
|-------|--------|------|
| high | 80% | 良好 |
| low | 60% | 警告 |
| break | 50% | CI失敗 |

### レポート

HTMLレポートが `reports/mutation/index.html` に生成される（`.gitignore`で除外済み）。

### CI統合

GitHub Actionsの `mutation-test.yaml` ワークフローで、PRにて `packages/core/**/*.ts` または `stryker.config.json` が変更された場合に自動実行。レポートはartifactとして14日間保持。

### 設定

- 設定ファイル: [`stryker.config.json`](../stryker.config.json)
- テストランナー: `@stryker-mutator/vitest-runner`
- 型チェッカー: `@stryker-mutator/typescript-checker` のネイティブモード。`patches/` の Stryker パッチは TypeScript 7.1 の設定読み込みと変異ごとの型検査に使用する。上流対応後に `pnpm test:mutation:core` で確認して削除する。

## Chaos レジリエンステスト（Playwright CDP）

Playwright の CDP (Chrome DevTools Protocol) を使ったネットワークシミュレーションにより、UIレジリエンスを検証する。

### 前提条件

- Webが `http://localhost:3000`、共通backendが `http://127.0.0.1:3002` で起動済み、または `webServer` 設定で両方を自動起動
- ローカルでは `LOCAL_DEV_MODE=true`。Auth0経由で検証する場合は `E2E_AUTH0_USERNAME` / `E2E_AUTH0_PASSWORD` を設定
- Chromium ブラウザ（CDP はChromiumのみ対応）

### コマンド

```bash
pnpm test:chaos           # 全Chaosテスト実行
pnpm test:chaos --headed  # ブラウザ表示付きで実行
```

### テストシナリオ

| テストファイル | シナリオ | 検証内容 |
|--------------|---------|---------|
| `e2e/chaos/network-delay.spec.ts` | 3G遅延 | loading表示、タブナビゲーション、フォーム送信 |
| `e2e/chaos/network-offline.spec.ts` | オフライン | エラーtoast、ナビゲーション、復帰後リカバリ |
| `e2e/chaos/error-boundary.spec.ts` | サーバーエラー | error.tsx表示、Try again復帰、Server Action toast |

### 構成

- `playwright.config.ts` - Playwright設定（Chromiumのみ、workers:1）
- `e2e/fixtures/auth.setup.ts` - Auth0認証セットアップ
- `e2e/helpers/cdp-network.ts` - CDPネットワーク条件プリセット（slow3G, offline, fast）
- `e2e/helpers/selectors.ts` - 共有セレクタ・ルート定数

## Instant Navigation E2E

Next.jsと同じバージョンへ固定した実験的`@next/playwright`の`instant()`を使い、動的データのstreamを一時停止した状態でApp Shellが即時commitされることを検証する。

### 前提条件

- ローカルでは `LOCAL_DEV_MODE=true`。Auth0経由で検証する場合は実行環境に `E2E_AUTH0_USERNAME` / `E2E_AUTH0_PASSWORD` を設定し、テストユーザーがログイン可能であること
- Playwright Chromiumをインストール済み
- `.auth/user.json`は既存の`e2e/fixtures/auth.setup.ts`が生成し、各テストが再利用

### コマンド

```bash
pnpm test:instant-navigation
pnpm test:instant-navigation --headed
```

### 検証範囲

- `/ja/articles`のhard navigationでShellとloading UIが動的データより先に表示される
- articles、notes、books、imagesのDumper入力フォームが、一覧の動的streamを待たずに表示される
- ARTICLESからNOTESへのLink遷移とDUMPERからVIEWERへのprogrammatic navigationが即時commitする
- note/bookの動的slugとimagesの`?page=`がURL依存データを待たずShellを返す
- storage stateを持たないrequestは従来どおりAuth0へredirectする

Production buildではInstant testing APIを公開しない。Vercel PreviewではNavigation Inspectorも併用し、hard/soft navigation、CSP違反、テーマ、Toast、Dialog、Drawer、Lightbox、error/streaming responseを手動確認する。

## Hermetic main-flow E2E

`.github/workflows/e2e.yaml` は PR と `main` への push でローカル用 Docker stack を起動し、migration、検索初期化、固定 seed の順に準備してから Playwright を実行する。外部 Auth0 やクラウド DB は使用しない。

`e2e/main-flows.spec.ts` は articles、notes、books、images の Dumper 入力と、Viewer に seed 済みコンテンツが表示されることを検証する。ローカルで同じテストを実行する場合は、`pnpm dev` で stack とアプリを起動してローカルユーザーを作成した後、別ターミナルで `pnpm seed:e2e && pnpm test:e2e:main` を実行する。

## iOS 実機での API 通信確認

iOS も利用する共通backendの `/api/v1` の変更は、対応する API を Production にデプロイしてから実機で確認する。PR 作成時点で未デプロイなら、実機での API 通信確認は「未実施」と記録し、Production デプロイ後に実施する。実機では Production の API 接続先を設定し、ログイン、一覧取得、レコード作成、保留中の項目の同期を確認する。署名と実機での操作手順は [`apps/ios/README.md`](../apps/ios/README.md) を参照する。

## operation・uploadの実DB検証

ローカルCockroachDBに専用DBを作成し、そのURLを`DATABASE_URL`に指定して`pnpm dev`でmigrationを適用する。以下はMiseによる`.env.local`読込後に検証用URLを指定する例。テストはlocalhost以外のDB URLを拒否し、既定の標準テストでは実DB接続を省略する。

```sh
mise exec -- env \
  TEST_DATABASE_URL='postgresql://root@127.0.0.1:26257/issue2951?sslmode=disable' \
  TEST_UPLOAD_INTEGRATION=1 \
  pnpm exec vp test run --project backend --project infrastructure \
  apps/backend/src/api/flow.integration.test.ts \
  packages/infrastructure/src/transaction.integration.test.ts \
  packages/infrastructure/src/mobile/upload.integration.test.ts
```

ローカルMinIO（127.0.0.1:9000）と`MINIO_ROOT_USER`・`MINIO_ROOT_PASSWORD`を使い、テストごとに専用bucketを作成・削除する。本番runtimeのstorage停止設定は変更しない。4ドメインのHTTP作成・成功再送・所有者分離・同期・削除、実画像のoriginal/thumbnail取得、通知失敗時の成功維持、lease競合・期限切れ再取得・旧token拒否、part再送と完了/取消の排他、cleanup障害後の再送を検証する。

## Private Cache Production Tests

`SKIP_ENV_VALIDATION=true pnpm build` の後に `pnpm test:private-cache` を実行する。現在のworktreeの本番ビルドを4327番ポートで起動し、4328番ポートの隔離backend fixtureに接続する。外部DB・認証サービスは使わない。

4ドメインの公開済み・未公開一覧の再訪時のbackend呼び出し回数、60秒後の再取得、再読み込み、作成・削除・分割アップロード後の無効化、公開状態・ページoffsetの分離、セッションの分離と破棄を検証する。開発サーバーのキャッシュ動作だけで本番の動作を判断しない。通常のPlaywright設定からはこの専用suiteを除外する。
