# アーキテクチャ

RUM・Web Vitals・Replay と無料枠の運用は [Sentry RUM](rum.md) を参照する。

## 目次
- [クリーンアーキテクチャの構成](#クリーンアーキテクチャの構成)
- [ドメインモデル](#ドメインモデル)
- [コードスタイルとアーキテクチャルール](#コードスタイルとアーキテクチャルール)
- [セキュリティ](#セキュリティ)
- [Authorization Pattern](#authorization-pattern)
- [i18n Pattern](#i18n-pattern)
- [Loader Pattern](#loader-pattern)
- [Error Boundary Pattern](#error-boundary-pattern)
- [静的 CSP と Instant Navigation](#静的-csp-と-instant-navigation)
- [Dynamic Rendering](#dynamic-rendering)
- [Server Actions Architecture Pattern](#server-actions-architecture-pattern)
- [Value Object Pattern with Zod Branding](#value-object-pattern-with-zod-branding)
- [Domain Entity Creation Pattern](#domain-entity-creation-pattern)
- [Server-Side Error Handling Pattern](#server-side-error-handling-pattern)
- [Form Data Parsing Pattern](#form-data-parsing-pattern)
- [Client Form Pattern](#client-form-pattern)
- [Cache Invalidation Pattern](#cache-invalidation-pattern)
- [Data Fetching Pattern](#data-fetching-pattern)
- [DTO Transform Pattern](#dto-transform-pattern)
- [Event-Driven Architecture Pattern](#event-driven-architecture-pattern)
- [Repository CQRS Pattern](#repository-cqrs-pattern)
- [Dependency Injection Factory Pattern](#dependency-injection-factory-pattern)
- [Workspace task graph](#workspace-task-graph)

## クリーンアーキテクチャの構成

共有Application/Infrastructureの責務と移行履歴は[backend責務の整理](backend-layer-refactoring.md)を参照する。

Web、iOS、共通backendの責務を分離する。Webからドメイン・DB・storageへの直接依存はdependency-cruiserの `boundary-web-frontend-only` で禁止する。

| 配置 | 責務 |
|------|------|
| `packages/core/` | ドメインごとのエンティティ、値オブジェクト、repository interface、ドメインサービス |
| `packages/application/` | HTTP・CLIで共有するユースケース、入出力、Applicationエラー、技術に依存しないport |
| `packages/infrastructure/` | Prisma・storage・画像処理・検索・配信・監視adapter |
| `apps/backend/` | Hono HTTP host、環境設定・DI、認証protocol、Cron入口 |
| `packages/api-contracts/` | HonoルートとZodによるHTTP契約。core・ORM・Next.jsに依存しない |
| `packages/api-client/` | Orval生成のDTO・検証schema・fetchと共通transport |
| `apps/web/src/application-services/` | WebのServer Action。生成client呼び出し、フォーム値・表示エラー変換、画面更新 |
| `apps/web/src/common/backend/` | Cookieをリクエスト単位で束縛するSSR clientと固定upstreamへのBFF転送 |
| `apps/web/src/infrastructures/` | Webのi18n・ブラウザ認証・セキュリティ等。PrismaやドメインDIを置かない |
| `apps/ios/` | Swift生成client、端末の表示・同期・保留中の項目 |

```mermaid
flowchart LR
    Web[Next.js SSR / BFF] --> API[Hono共通backend]
    iOS[SwiftUI] --> API
    API --> UseCases[共有ユースケース]
    UseCases --> Core[ドメイン]
    API --> Adapters[Prisma / S3 / 検索 / 通知]
```

各ドメイン間の直接importは禁止し、共通要素はshared-kernelへ置く。repositoryはcoreのinterfaceを実装し、外部設定はhostで構成する。Web用Sentryとbackend用Sentryはそれぞれの実行環境で扱う。
移行履歴は[共通backend移行](backend-migration.md)、手動配置は[Vercelセットアップ](backend-vercel-setup.md)を参照する。

## ドメインモデル

ドメインモデルの詳細（エンティティ、ステータスライフサイクル、集約境界、Application Service層）については [docs/domain-model.md](domain-model.md) を参照してください。

スキーマは `packages/database/prisma/schema.prisma` で管理されています。

## コードスタイルとアーキテクチャルール

### フォーマッターとリンター
- **フォーマッター**: Vite+（`vp fmt`）経由のoxfmt（Prettier互換）- `pnpm format` / `pnpm format:check`を使用
  - インポート整理（sortImports）、Tailwindクラス並べ替え（sortTailwindcss）を含む
  - Biomeから移行済み（タブ・行幅80を踏襲）。設定は`.oxfmtrc.json`
  - **コンポーネントa11yテスト**: Storybookの全ストーリーに対して`@storybook/addon-a11y`（axe-core）で自動チェック（詳細は[testing.md](testing.md)を参照）
- **リンター**: oxlint + ESLint - `pnpm lint`を使用
  - oxlint: TypeScript/JavaScriptのtype-aware検査、React/Next.js/jsx-a11y、旧Biome base lint
  - ESLint: YAML/JSONの検査に限定
  - rumdl: Rust製Markdown構造検査（`pnpm lint:md`）
  - Gitleaks: credential・token・接続文字列の検査（`pnpm lint:secret`）

### アーキテクチャルール
- **パッケージマネージャー**: pnpm（必須）
- **インポートルール**: 上位ディレクトリへの相対インポート禁止（`../../*`）- 絶対インポートを使用
- **ドメイン境界**: クロスドメインインポート禁止 - 各ドメインは独立
- **コンポーネント規則**: TypeScriptインターフェースは`type`として定義（`interface`ではない）、Reactフックルールを強制
- **依存関係管理**: 循環依存検出用にdependency cruiserを設定（詳細は[code-analysis.md](code-analysis.md)を参照）

### UIの色

`packages/ui/src/styles.css` の `--sui-*` をライト・ダーク両モードの色の定義元とする。`apps/web/src/app/globals.css` と共通 UI の Tailwind CSS ビルドは既定の色パレットを無効にし、用途別の `--color-*` のみを公開する。コンポーネントでは `bg-background`、`text-destructive` などの用途別クラスを使用し、固定用途の色も新しいトークンとして定義する。`pnpm lint:colors` はパレット色と任意の色指定の再混入を検出し、通常の `pnpm lint` に含まれる。

iOS のコンテンツ色は `apps/ios/SPrivate/Assets.xcassets` の動的 Color Set で定義し、通常のライト・ダーク値を Web の `background`、`foreground`、`muted`、`muted-foreground`、`primary`、`destructive`、`success` と一致させる。各 Color Set にはコントラスト強調時の値も設定する。`AppColors` を SwiftUI 側の用途別入口とし、背景・本文・補助文字・エラー表示へ適用する。タブバー、ツールバー、標準ボタン、共有拡張のシステムシートは iOS の描画に任せ、アプリの primary 色を操作要素の tint に使う。通常値の一致は `pnpm lint:colors` で検証する。

### インポートルール

**バレルインポート禁止**

バレルインポート（`index.ts`経由でのre-export）は以下の理由から禁止です：
- バンドルサイズの増大（Tree-shakingの効果低下）
- 循環依存の発生リスク
- ビルド時間の増加
- 依存関係の不明確化

**ディープパスインポートを使用**

coreの例はbackend内だけで使用する。Webは生成API clientと表示moduleを参照する。
```typescript
// ✅ Good: 直接ファイルからインポート
import { ArticlesDomainService } from "@s-hirano-ist/s-core/articles/services/articles-domain-service";
import type { IArticlesQueryRepository } from "@s-hirano-ist/s-core/articles/repositories/articles-query-repository.interface";
import { ArticlesStackLoader } from "@/loaders/articles/articles-stack-loader";

// ❌ Bad: バレルインポート
import { ArticlesDomainService } from "@s-hirano-ist/s-core/articles";
import { ArticlesStackLoader } from "@/loaders/articles";
```

### 設定ファイル
- `vite.config.ts` - Vite+の入口。以下のoxfmt・oxlint設定を読み込む
- `.oxfmtrc.json` - フォーマッター設定（oxfmt: format + import/Tailwind並べ替え）
- `.oxlintrc.json` - リンター設定（oxlint, type-aware）
- `eslint.config.js` - YAML/JSON用ESLint設定
- `dependency-cruiser.config.js` - アーキテクチャ境界の強制（詳細は[code-analysis.md](code-analysis.md)を参照）

## セキュリティ

### 自動依存関係管理（Renovate）
- **対象**: npm（pnpm catalog・overrides・型定義を含む）/ mise / nvm / Docker Compose / GitHub Actions / Swift Package Manager / XcodeGen。Dependabotとの二重管理は行わない。
- **Swift packages**: `swift` managerで `apps/ios/Packages/**/Package.swift`、`xcodegen` managerで `apps/ios/project.yml` のリモートpackageを更新する。ローカルpackageの `path` は対象外。
- **更新PR**: GitHub Actions / npm（nvmのNode.js・miseのpnpmを含む）/ Swift（Swift Package Manager・XcodeGen）/ tooling（pnpm以外のmise・Docker Compose）の4グループに分割する。各グループ内のmajor・minor・patch・digestは1つのPRに集約し、すべて手動レビューでマージする。同時PR数・ブランチ数・1時間あたりのPR作成数はそれぞれ4件。
- **スケジュール**: 通常更新は月曜11時前（Asia/Tokyo）。脆弱性修正は該当グループのPRに集約する。修正版のある未解決アラートを検出した日は、週次の更新窓を待たず全グループのPRを更新する。
- **npm PR作成前の検証**: `renovate/npm-dependencies` へのpushで `pnpm install --frozen-lockfile --ignore-scripts` を実行する。通常更新の新規PRはブランチのチェック成功後に作成する。月曜の定期実行は01:00と05:23（Asia/Tokyo）。脆弱性アラートのPRは即時作成し、ビルドとテストはPR上のCIで実行する。
- **Node.js**: `.nvmrc` は26系の完全バージョン、`engines.node` とVercelの両projectは `26.x`。RenovateはNode.jsと `@types/node` を26系に制限する。次のmajor移行では制約・型定義・Vercel設定も同じPRで変更する。
- **CockroachDB**: ローカルイメージは26.2系に制限する。26.3.4では既存のモバイル同期row triggerを持つテーブルへの書き込みが `could not decorrelate subquery with mutation` で失敗することを確認済み。次の系列への移行時は、migration・trigger適用後のCRUDとE2Eを検証する。
- **lockfile**: 各依存更新で再生成する。定期的な全件再生成は無効。
- **設定**: [.github/renovate.json5](../.github/renovate.json5) を参照。

### npm/pnpmセキュリティ設定
- **バージョン固定**: pnpm-workspace.yamlの`savePrefix: ''`
- **Catalog**: 複数workspaceで共有する外部依存のバージョンを`catalog`に集約し、`catalogMode: prefer`で追加・更新時の再利用を優先
- **ライフサイクルスクリプト保護**: `allowBuilds`（明示許可制）+ `strictDepBuilds: true`で未登録パッケージのスクリプト実行をハードエラー化
- **推移的依存の制限**: `blockExoticSubdeps: true`でnpmレジストリ以外（Git/tarball URL）由来の間接依存をブロック
- **信頼レベル低下の拒否**: 公開後7日以内のパッケージは`trustPolicy: no-downgrade`で過去リリースより署名・provenanceが弱い場合に拒否
- **CI/CD**: 全CIワークフローで`--frozen-lockfile`を強制
- **最小リリース経過時間**: `minimumReleaseAge: 1440`とstrict modeを明示し、公開から24時間未満の直接・推移依存を拒否

完全なセキュリティベストプラクティスについては[SECURITY.md](../SECURITY.md)を参照してください。

## Authorization Pattern

共通backendが認証・所有者検証・tenant contextを確立する。WebはBetter AuthのCookieセッション、iOSはAuth0のBearerトークンを使う。
BearerはRS256・issuer・audience・必須claimsをJWKSで検証し、既存Auth0 Accountのsubjectから所有者を解決する。不正なBearerからCookie認証へfallbackしない。
Cookieによるmutationは信頼されたOriginを必須とする。tenant filterをデータアクセスにも適用し、他の所有者のレコードやupload sessionへアクセスさせない。

Webの `getBackendClient` はReactのリクエスト単位cacheでCookieと公開Originを束縛する。SSRから受信Authorizationは転送しない。期限切れセッションは認証入口へ戻し、backend障害を認証成功として扱わない。
OAuth callbackの公開URLはWeb側の `/api/auth/callback/auth0` を維持し、BFFからbackendへ中継する。詳細は[配置手順](backend-deployment.md)を参照する。

## i18n Pattern

next-intlを使用した国際化パターン。

### ディレクトリ構成

```text
apps/web/src/infrastructures/i18n/
├── routing-config.ts   # Proxyでも利用する副作用のないlocale設定
├── routing.ts          # Server/Client用ナビゲーション（Link, redirect, useRouter等）
└── request.ts          # リクエストスコープ設定

apps/web/messages/
├── ja.json             # 日本語翻訳
└── en.json             # 英語翻訳
```

### 翻訳ファイル構造

```json
// apps/web/messages/ja.json
{
  "label": {
    "save": "保存",
    "cancel": "キャンセル",
    "delete": "削除"
  },
  "message": {
    "inserted": "追加しました",
    "deleted": "削除しました"
  },
  "statusCode": {
    "403": "アクセス権限がありません",
    "404": "ページが見つかりません"
  }
}
```

### Server Componentでの使用

```typescript
import { getTranslations } from "next-intl/server";

export async function ServerComponent() {
  const t = await getTranslations("statusCode");

  return <h1>{t("403")}</h1>;
}
```

### Client Componentでの使用

```typescript
"use client";
import { useTranslations } from "next-intl";

export function ClientComponent() {
  const label = useTranslations("label");
  const message = useTranslations("message");

  return (
    <button onClick={() => toast(message("inserted"))}>
      {label("save")}
    </button>
  );
}
```

### Navigationコンポーネント

```typescript
// ❌ Bad: next/linkから直接インポート
import Link from "next/link";
import { redirect } from "next/navigation";

// ✅ Good: routing.tsからインポート（ロケール自動付与）
import { Link, redirect, useRouter } from "@/infrastructures/i18n/routing";
```

**ポイント:**
- `Link`, `redirect`, `useRouter`は`@/infrastructures/i18n/routing`からインポート
- これにより現在のロケールが自動的にURLに付与される
- `next/link`や`next/navigation`から直接インポートしない

### 使い分けまとめ

| コンテキスト | API |
|------------|-----|
| Server Component | `getTranslations()` |
| Client Component | `useTranslations()` |
| Navigation | `@/infrastructures/i18n/routing` |

### 動的ルートレイアウトと生成型

`apps/web/src/app/[locale]/layout.tsx`をルートレイアウトとし、`apps/web/src/app/layout.tsx`は置かない。これによりNext.jsが生成する`next/root-params`の`locale()`をServer Componentとserver-side utilityから利用できる。Client Component、Server Action、Route Handlerではroot params getterを使用せず、それぞれの公開インターフェースからlocaleを受け取る。

localeの妥当性検証と翻訳メッセージの読み込みは`infrastructures/i18n/request.ts`に集約し、next-intlから明示されたlocale、middlewareのrequest locale、`next/root-params`の順で解決する。不正localeはdefault localeへ暗黙変換せず`notFound()`とする。ProxyはServer Component用navigationをmiddleware bundleへ混入させないよう`routing-config.ts`だけを参照する。locale配下の404は`apps/web/src/app/[locale]/not-found.tsx`、どのlocaleルートにも一致しないURLは完全なHTML文書を返す`apps/web/src/app/global-not-found.tsx`が担当する。global 404は既定localeの静的な404を即時表示し、`NEXT_LOCALE` cookie、`Accept-Language`、`ja`の順で決定する表示を局所`Suspense`からストリームする。

認証済みWeb画面の共通ナビゲーションは`apps/web/src/app/[locale]/(authenticated)/layout.tsx`に置く。下タブはコンテンツ種別、上バーは公開状態と作成・検索・設定を担当する。公開状態は`/{domain}`（公開済み・初期表示）と`/{domain}/unexported`（未公開）で表し、種別を切り替えるときもURL上の状態を維持する。作成フォームは共通レイアウトからダイアログへ渡し、各ページは一覧データの描画を担当する。検索はドロワー、設定は`/settings`画面で表示する。

routeファイルのprops型は手書きせず、次のNext.js生成型を唯一の定義元とする。

| 対象 | 生成型 |
|------|--------|
| page / `generateMetadata` | `PageProps<"/route">` |
| layout | `LayoutProps<"/route">` |
| 動的Route Handler | `RouteContext<"/route">` |

`pnpm --filter s-private-app typegen`で`.next/types`を生成する。appの`typecheck`はtypegenを先に実行し、CIのlintも同じscriptを使用するため、クリーン環境でもroute literalと`next/root-params`のexportが検証される。

React Compilerは`reactCompiler: true`と`experimental.turbopackRustReactCompiler: true`でTurbopack内蔵のRust実装を使用する。WebpackなどTurbopack以外のビルド経路を追加する場合は、この設定とBabel版compilerの再導入を合わせて評価する。

`output: "standalone"`はDocker等の自己ホストbuildでのみ有効化する。Vercel buildでは`VERCEL=1`を判定して無効化し、Next.jsのdeployment adapterが直接生成するbuild outputsを使用する。adapter利用時は`next-server.js.nft.json`が意図的に生成されないため、standalone outputと併用しない。

## Loader Pattern

`apps/web/src/loaders/` は生成API clientから取得した値をServer Componentへ渡す。認証は `getBackendClient` が扱い、loaderでDBやドメインサービスを構成しない。
一覧・件数・検索・media URLも共通APIから取得する。同一SSR内の重複取得にはReactのリクエスト単位cacheを使い、ユーザーをまたぐ永続cacheは使わない。
表示日時などのUI変換はloaderまたは表示用queryに置き、wire DTOの定義は生成契約を使用する。

## Error Boundary Pattern

WebのSSR表示エラーはWeb用Sentryへ記録し、各loaderのfallback表示へ変換する。Next.jsのredirect・not-found・認証例外は `unstable_rethrow` で再throwし、通常の表示エラーとして吸収しない。
Server Actionは `backendActionError` でAPIエラーと入力値を表示用結果へ変換する。backendのドメインエラー通知やイベントをWebから重ねて発行しない。

## Web認証の初期化と通知診断

Auth0のWeb認証インスタンスは要求時に`getAuth()`で初期化する。同時要求では初期化Promiseを共有し、
OIDC discovery・署名検証情報・Auth0 provider登録を確認できたインスタンスだけを再利用する。
初期化失敗時は250ms後に1回だけ再試行し、両方失敗した場合は30秒後の要求から再初期化する。
OAuth開始・callback・session取得そのものは再送しない。認証入口は`Retry-After: 30`付き503、
共通APIは既存の`API_UNAVAILABLE`を返す。失敗報告は初期化単位で行い、待機中の要求では重複しない。
復旧時は1回だけinfoを記録する。Node fetchの診断はdiscoveryのURLに限定し、既知の通信エラーコードだけを保存する。
Cookie・OAuth code・token・request全体を保存せず、不明な通信原因は`UNKNOWN`とする。

Push送信失敗ではHTTP status・失敗分類・送信先hostname・購読IDだけを報告し、providerの生のErrorや応答本文は送らない。
404/410は期限切れとして削除する。401/403・429・5xx・通信失敗は購読を保持し、送信の自動再試行は行わない。
プロバイダーのエラー応答のうち、Apple (`web.push.apple.com`) の400
`VapidPkHashMismatch` を再登録待ちに分類する。
Web Pushの送信先は、登録時と配信直前にApple、Google FCM、Mozilla、Microsoftの
HTTPSエンドポイントに制限する。既存の未対応エンドポイントは送信せず再登録待ちにする。
infrastructureが秘密鍵から導出した公開鍵と設定公開鍵を検証し、設定不足・不一致は503として購読を変更しない。
applicationは取得時のIDと`updatedAt`が一致する購読のみ`requiresResubscribe=true`へ変更し、その変更時にだけ診断する。
再登録待ちはCronの取得対象から除外する。集計の`requiresResubscribe`は今回の該当送信件数で、他の失敗がなければ200を返す。
テスト送信にも同じ方針を適用し、再登録待ちは409 `PUSH_RESUBSCRIPTION_REQUIRED`でWebへ伝える。

認証付きPOST `/api/v1/push/subscriptions/status` は任意endpointをJSONで受け取り、backendの検証済み公開鍵と本人の登録状態を返す。
Webは設定画面を開く時にこの鍵とブラウザ購読の`applicationServerKey`をバイト比較する。
鍵不一致・鍵取得不能・再登録待ちは、利用者の「再登録」操作で旧購読を解除してから現行鍵で再購読する。
登録APIは`applicationServerKey`を検証し、新旧endpointの所有権確認、新購読保存、旧購読の配信停止を同一transactionで行う。
同一endpointの保存は再登録待ちを解除する。保存失敗時は新しいブラウザ購読と置換元endpointを保持して保存だけ再試行する。
現行鍵のブラウザ購読がDB未登録の場合も保存のみ行い、再登録に伴う自動テスト送信は行わない。
購読の鍵を変更できない理由は[Push API仕様](https://w3c.github.io/push-api/)を参照。
トップページの死活監視は認証経路も監視するため継続し、`/health`による浅い監視には置き換えない。

## 静的 CSP と Instant Navigation

本コードベースは、同じdeployment環境では常に同じ値になる決定的なCSPを使用する。Proxyはbrowser responseだけへ`Content-Security-Policy`を付与し、上流requestへCSPや`x-nonce`を注入しない。認証失敗redirectにも同じCSPを付与する。

Next.js/Vercelのstreamed responseやerror responseで生成されるparser-inserted framework scriptとの互換性のため、既存の`script-src-elem 'unsafe-inline'`は維持する。Productionのstyle elementは`self`と確認済みの個別hashだけを許可し、新しい違反には対象を検証してhashを追加する。PreviewのVercel Toolbarだけは環境別allowlistを使用する。DevelopmentのReact Scanは`instrumentation-client.ts`で初期化し、Productionでは起動しない。experimental SRIはinline Flight scriptや`next-themes`のinline scriptを保護しないため導入しない。

`cacheComponents: true`と`partialPrefetching: true`により、ナビゲーション時は静的なApp Shellを即時commitし、認証、backend取得、`params`、`searchParams`に依存する部分をSuspenseのholeとして後からstreamする。静的locale JSONはlocaleをkeyにした`use cache`関数からShellへ読み込む。`headers()`、`cookies()`、tenantデータ、認証結果を共有Shellへ直接含めない。

nonce廃止により、inline elementをリクエスト単位で認可する性質は失われる。一方、CSPが静的になりShell再利用が可能になる。Productionで`unsafe-inline`の許可範囲を追加で広げず、既存のcompatibility許可、既知style hash、Sentry reportingを継続して差分を抑える。

### データキャッシュ

コンテンツは共通backendから `no-store` で取得し、Webはtenantデータをリクエスト間に永続キャッシュしない。Reactの `cache` は同一リクエスト内の重複取得だけを抑える。
Server Actionsは成功後に `refresh()` で表示を更新する。バッチ更新後の内部キャッシュ無効化APIは不要。
静的locale/App Shellのキャッシュと、認証済みコンテンツの取得を分ける。

### Loader Pattern

LoaderとSuspense境界はInstant Navigationの動的holeとして使用する。認証確認とtenant別データ取得は静的Shellへ移さず、常にリクエストコンテキスト内で処理する。form、counter、stack、動的詳細、paginationはそれぞれ最寄りの境界からstreamする。

## Dynamic Rendering

Next.jsでの動的レンダリングの制御方法。

### 動的レンダリングのトリガー

以下のAPIを使用すると、そのルート/コンポーネントは動的にレンダリングされる:

| API | 用途 |
|-----|------|
| `cookies()` | Cookie読み取り |
| `headers()` | リクエストヘッダー読み取り |
| `searchParams` | クエリパラメータ |
| `connection()` | 明示的な動的オプトイン |

### `connection()` API

動的レンダリングを明示的にオプトインする:

```typescript
import { connection } from "next/server";

async function DynamicComponent() {
  await connection(); // このコンポーネントを動的にする

  const data = await fetchRealTimeData();
  return <div>{data}</div>;
}
```

**使用場面:**
- リアルタイムデータが必要な場合
- キャッシュを完全に回避したい場合
- リクエスト時の最新データが必須な場合

### 本コードベースでの方針

1. **ページ**: 同期的にApp Shellを返し、request依存箇所だけをSuspense配下で動的レンダリング
2. **データ**: 共通backendの `no-store` 取得とリクエスト内のReact `cache`
3. **認証**: `headers()`を使ったsession検証をページ・Server Actionごとに実施
4. **リアルタイム要件**: `connection()` APIで明示的にオプトイン

## Server Actions Architecture Pattern

WebのServer Actionは薄いAPI adapterとする。`"use server"` と `server-only` を使い、FormDataから生成Zodモデルで入力を読み取り、`getBackendClient` の生成メソッドを呼ぶ。
成功時は `refresh()` で表示を更新し、失敗時は `backendActionError` へ渡す。Webに `*.core.ts`、`*.deps.ts`、default repository、ドメイン不変条件を再実装しない。

実装例は `apps/web/src/application-services/notes/add-note.ts`。作成・削除の検証、永続化、イベント発行とその回帰テストは `packages/application/src/{domain}/use-cases.ts` と対応テストに置く。
画像・書影はブラウザから共通APIへ分割アップロードし、完了後にbackendの同じユースケースを実行する。

## Value Object Pattern with Zod Branding

Zodスキーマとbranded型を使用した型安全な値オブジェクト。

### 命名規則

| パターン | 例 |
|---------|-----|
| Schema 定数 | `CategoryName` |
| 型 | `type CategoryName = z.infer<typeof CategoryName>` |
| Factory 関数 | `makeCategoryName` |

### 実装例

```typescript
// packages/core/articles/entities/article-entity.ts
import { z } from "zod";

// Schema定義
export const CategoryName = z
  .string({ message: "required" })
  .trim()
  .min(1, { message: "required" })
  .max(16, { message: "tooLong" })
  .brand<"CategoryName">();

// 型定義
export type CategoryName = z.infer<typeof CategoryName>;

// Factory関数
export const makeCategoryName = (v: string): CategoryName =>
  CategoryName.parse(v);
```

```typescript
// packages/core/shared-kernel/entities/common-entity.ts
export const UserId = z.string().min(1, "required").brand<"UserId">();
export type UserId = z.infer<typeof UserId>;
export const makeUserId = (v: string): UserId => UserId.parse(v);
```

### 使用例

```typescript
// Value Objectの作成（バリデーション実行）
const categoryName = makeCategoryName("Technology"); // 成功
const invalidName = makeCategoryName(""); // ZodError: required

// 型安全：branded型により異なるValue Object間の混同を防止
function createArticle(title: ArticleTitle, category: CategoryName) { ... }
createArticle(categoryName, title); // コンパイルエラー
```

### バリデーションエラーハンドリング

backendでZodとドメインのエラーをHTTP契約へ変換する。Webは生成schemaの入力エラーとAPIエラーを `backendActionError` で表示用結果へ変換する。

## Domain Entity Creation Pattern

エンティティ生成時に`[entity, event]`タプルを返すパターン。

### 実装例

```typescript
// packages/core/articles/entities/article-entity.ts
// package内外とも明示的subpathからimportする
import { createEntityWithErrorHandling } from "@s-hirano-ist/s-core/shared-kernel/services/entity-factory";
import { ArticleCreatedEvent } from "@s-hirano-ist/s-core/articles/events/article-created-event";

export type ArticleWithEvent = readonly [UnexportedArticle, ArticleCreatedEvent];

export const articleEntity = {
  create: (args: CreateArticleArgs): ArticleWithEvent => {
    const { caller, ...entityArgs } = args;

    // エンティティ作成（Object.freezeで不変性を保証）
    const article = createEntityWithErrorHandling(() =>
      Object.freeze({
        id: makeId(),
        status: "UNEXPORTED",
        createdAt: makeCreatedAt(),
        ...entityArgs,
      }),
    );

    // ドメインイベント作成
    const event = new ArticleCreatedEvent({
      title: article.title as string,
      url: article.url as string,
      quote: (article.quote as string) ?? "",
      categoryName: article.categoryName as string,
      userId: article.userId as string,
      caller,
    });

    return [article, event] as const;
  },
};
```

```typescript
// packages/core/shared-kernel/services/entity-factory.ts
export const createEntityWithErrorHandling = <T>(factory: () => T): T => {
  try {
    return factory();
  } catch (error) {
    if (error instanceof ZodError) throw new InvalidFormatError();
    throw new UnexpectedError();
  }
};
```

### 使用例

```typescript
// エンティティとイベントを同時に取得
const [article, event] = articleEntity.create({
  title: makeArticleTitle("記事タイトル"),
  url: makeUrl("https://example.com"),
  categoryName: makeCategoryName("Tech"),
  userId: makeUserId("user-123"),
  caller: "addArticle",
});

// 永続化とイベントディスパッチ
await commandRepository.create(article);
await eventDispatcher.dispatch(event);
```

### 注意事項

- `Object.freeze()`によりエンティティの不変性を保証
- `createEntityWithErrorHandling`でZodエラーをドメインエラーに変換
- イベントはエンティティ作成時に同時生成し、永続化後にディスパッチ

## Server-Side Error Handling Pattern

backendのユースケースは型付き依存を受け取り、ドメインエラー、operation phase、storage診断を共有実装で扱う。HTTP入口で契約に沿ったステータスとエラーへ変換し、監視portへ記録する。
WebはHTTPエラーを表示用結果へ変換する。固定upstreamへの通信失敗は `API_UNAVAILABLE` の503となり、内部backendへのfallbackやmutationの自動retryは行わない。取消は通常エラーとして再送せず、呼び出し元へ伝える。

## Form Data Parsing Pattern

WebではFormDataの文字列・operation IDを生成Zodモデルへ渡す。必須項目、数値queryの上限・下限・既定値は共通契約から生成し、手書きのwire型や型assertionで補わない。
backendはHTTP入力検証の後にcoreの値オブジェクトとドメイン不変条件を検証する。
画像は所有者に束縛したupload sessionへ1 MiB単位で保存する。署名とdecode形式、thumbnail、metadata、合計サイズの検証はbackendが行い、完了時のみ元画像→thumbnail→DB→イベントの順序で処理する。

## Client Form Pattern

`GenericFormWrapper`を使用した再利用可能なフォームパターン。

### GenericFormWrapper Props

| Props | 型 | 説明 |
|-------|---|------|
| `action` | `(formData: FormData) => Promise<T>` | Server Action |
| `afterSubmit` | `(response: ServerAction) => void` | 成功・失敗に応じたtoast表示 |
| `onSubmit` | `(formData: FormData) => Promise<CreateOutcome>` | 複数画像などのカスタム送信処理 |
| `saveLabel` | `string` | 保存ボタンのラベル |
| `children` | `ReactNode` | フォームフィールド |

### 基本的な使用パターン

```typescript
"use client";
import { useTranslations } from "next-intl";
import { useToast } from "@s-hirano-ist/s-ui/toast";
import { addArticle } from "@/application-services/articles/add-article";
import { GenericFormWrapper } from "@/components/common/forms/generic-form-wrapper";
import { FormInput } from "@/components/common/forms/fields/form-input";
import { FormTextarea } from "@/components/common/forms/fields/form-textarea";

export function ArticleForm() {
	const toast = useToast();
  const label = useTranslations("label");
  const message = useTranslations("message");

  return (
    <GenericFormWrapper<ServerAction>
      action={addArticle}
      afterSubmit={(response) => toast[response.success ? "success" : "error"](message(response.message))}
      saveLabel={label("save")}
    >
      <FormInput name="title" label={label("title")} required />
      <FormInput name="url" label={label("url")} type="url" required />
      <FormTextarea name="quote" label={label("quote")} />
    </GenericFormWrapper>
  );
}
```

### 内部実装の仕組み

`GenericFormWrapper` は送信データを収集し、`ServerAction` の結果を `afterSubmit` に渡す。作成ダイアログ内では `CreateFlowContext` に処理を委譲する。共通ナビゲーションがダイアログの外で処理状態と `FormData` を保持するため、送信中にダイアログを閉じても結果を受け取り、失敗時に再表示できる。文字列は `FormValuesContext`、ファイルは `FormFilesContext` から復元する。画像の複数ファイル送信では `CreateOutcome.retryData` に失敗したファイルだけを入れる。

### useFormValues Hook

エラー時に保存されたフォーム値へ子フィールドからアクセスするためのContext consumer。引数は取らず、保存済みの値（`Record<string, string>`）を返す。`GenericFormWrapper`と同一ファイルで定義・exportされる:

```typescript
// apps/web/src/components/common/forms/generic-form-wrapper.tsx
export const useFormValues = () => use(FormValuesContext);

// 利用例（フィールドコンポーネント側）
function MyFormField({ name }: { name: string }) {
  const formValues = useFormValues();
  return <input name={name} defaultValue={formValues[name]} />;
}
```

`GenericFormWrapper`が失敗時のフォーム値を`FormValuesContext`へ流し込み、各フィールドは`defaultValue`として値を復元する。ファイル入力は保持したファイル名を表示し、再送時に保持済みファイルを`FormData`へ追加する。

### Toast連携

```typescript
// afterSubmit コールバックでの toast 表示
afterSubmit={(response) => toast[response.success ? "success" : "error"](message(response.message))}

// message(msg) は i18n キーを解決
// 例: msg = "inserted" → "追加しました"
```

### 実装箇所

| ファイル | 内容 |
|---------|------|
| [generic-form-wrapper.tsx](../apps/web/src/components/common/forms/generic-form-wrapper.tsx) | Next.js Server Action用`GenericFormWrapper` + `useFormValues`（アプリ固有） |
| [フォームフィールド](../apps/web/src/components/common/forms/fields/) | 値復元とi18nを扱うアプリ用フィールド |
| `/packages/ui/src/field.tsx` | 状態管理を持たない汎用Field compound components |

## Cache Invalidation Pattern

Webの読み取り、タグの失効、外部からの更新が反映されるタイミングは [Webのprivate cache](#webのprivate-cache) を参照。バッチ処理はキャッシュ無効化用のHTTP通信を行わない。

## Data Fetching Pattern

WebとiOSは共通の `/api/v1` 契約を利用する。Webの生成fetch transportは `no-store` とし、SSRはCookieをリクエスト単位で付与する。BFFは許可したAPI・認証・サインイン経路のみを `BACKEND_URL` へ転送する。
一覧offset・limit、検索、同期、upload partの数値制約もOpenAPIへ出力する。load-moreや検索Server Actionも生成queryモデルで検証し、coreの型に依存させない。
media stream、複数Set-Cookie、redirectの応答をBFFで保持する。接続先の自動切替や書き込みの二重実行は行わない。

## DTO Transform Pattern

HTTPのDTOは `packages/api-contracts` を正本とし、trackedな `docs/openapi/backend-v1.json` からOrvalとSwift OpenAPI Generatorで生成する。生成ソースはGit管理せず、build・typecheck前に再生成し契約の差分をCIで検証する。
backendがドメイン値をHTTPレスポンスへ変換する。WebとSwiftは生成DTOから表示日時・端末cacheモデルへ明示的に変換する。wire型を別途手書きしたり、coreのbranded型をWebへ漏らしたりしない。

### API境界の契約と型

HTTP契約の正本は `packages/api-contracts` とする。入力スキーマからquery・body・OpenAPI・生成clientを一貫して扱い、正規化前の入力を冪等性hashへ渡す順序を維持する。正規表現のOpenAPI `pattern` はliteralの区切りやflagsを含まない形式で明示する。trimやISBNのハイフン除去など、wire入力とドメイン値の違いも契約へ記載する。

エラーコードとHTTP statusの対応は契約の共通定義に集約する。backendの `ApiError` はコードのみを受け取り、statusを導出する。各ルートは共通の認証・障害レスポンスに操作固有のstatusを加え、生成clientでもstatus別のコードを検証する。入力エラーは422、保存値・出力の検証失敗は500として監視へ送る。

DB adapterが未検証の取得結果をドメイン別の読み取りモデルへ変換する。内部ではDateを保持し、一覧・詳細・同期で共通のDTO変換を使ってISO文字列と公開項目だけを出力する。同期のupsertはドメインとレコードを組にしたunion、deleteはドメインとIDで表し、型assertionやJSON再シリアライズで型を復元しない。

`createApiApp` はmiddleware・エラー処理・機能別ルートの組み立てを担う。4ドメインの一覧・件数・詳細・削除は契約と同じfactoryで登録し、ISBN・タイトル検索を先に登録する。すべてのJSON成功レスポンスはHTTP境界で契約検証し、204とmedia streamは専用処理とする。契約一覧・実ルート・OpenAPI登録の一致をテストで固定する。

## Event-Driven Architecture Pattern

作成・削除ユースケースは永続化後にドメインイベントを発行する。共有dispatcherとhandlerは `packages/infrastructure/src/events/` に置き、ログ・通知・検索等の依存をhostから注入する。

`apps/backend` がhandlerを登録し、Webのinstrumentationからイベントを初期化しない。登録の重複防止とhandler構成はbackendの回帰テストで検証する。
DBと通知の原子性を保証するOutboxは導入していない。外部処理の失敗時動作は[ドメインモデル](domain-model.md)の設計上の制約を参照する。

### コンテンツ削除と保存ファイルの後処理

4ドメインの削除は所有者を検証し、UNEXPORTED・LAST_UPDATED・EXPORTEDのすべてを対象に物理削除する。Webの未公開・公開済み一覧、iOSの記事行のスワイプ操作、その他のiOS詳細・ギャラリーから確認後に既存DELETE APIを呼ぶ。成功は204、存在しないIDや他の所有者のIDは404とする。削除用MCP toolは提供しない。取り込み元は変更せず、次回の同期CLIによる再登録を許可する。外部ソース由来の検索インデックスはこの操作では更新しない。

画像・書籍はDB削除と同じトランザクションで `media_deletions` に保存パスの削除予約を記録する。書籍の `imagePath` がnullなら予約は不要。コミット後に原本・サムネイルを削除し、両方の完了後に予約を消去する。オブジェクトの404は成功扱い。ストレージ障害でもDB削除の結果は成功とし、Sentryに記録して予約を残す。DB行の削除により既存の同期トリガーが削除履歴を記録する。

`/api/cron/media-cleanup` は既存の `CRON_SECRET` と `BACKEND_CRON_ENABLED` で保護し、毎日UTC 01:00に期限到来分を最大100件処理する。失敗時は24時間後以降に再試行する。予約の処理leaseは10分で、プロセス停止後も期限切れから復旧できる。1回の処理予算は240秒、Functionの上限は300秒とし、原本・サムネイル各60秒の通信予算を残して次の項目を開始する。

RSSの `GET /api/cron/rss-refresh` はVercel Schedulesの `rss-refresh` から毎時呼び出す内部入口とする。
`apps/backend/vercel.json` にstatic scheduleを定義し、Productionで稼働させる。
Hobbyのjitterは15分とし、PreviewではscheduleとbackendのCronを無効のまま維持する。
`CRON_SECRET`・`BACKEND_CRON_ENABLED` で保護し、期限到来購読をsystem contextで選択後、
所有者ごとのtenant contextで既存RSS serviceを実行する。定期取得と画面からの取得は
同じlease・重複排除を使う。詳細と有効化条件は [RSSリーダー](rss-reader.md) を参照する。

保存パスは所有者間で共有され得るため、後処理時の参照確認はsystem tenant contextで全所有者を対象にする。共有参照があればファイルを保持して予約を消去し、最後の参照を削除するときに改めて予約する。HTTPの作成、同期CLIのメディア保存・DB反映、ファイル後処理は `media_object_locks` のドメイン・パス別leaseを共用する。処理開始時と各書き込み・DB確定前に有効性を確認し、競合時はOPERATION_IN_PROGRESSとする。leaseは10分、ストレージの書き込み・削除はSDK再試行を含め60秒で打ち切る。正常終了時にlock行を消去する。ストレージ通信をDBトランザクションへ含めない。

先にmigrationを適用してから新しいbackend・CLIを利用する。未適用のPreview DBでは新しい予約処理を検証できないため、migration済みローカルDB・MinIOで確認する。運用時はSentryのエラーと予約の `attempts`・`nextAttemptAt` を確認する。原因解消後は通常のCronで再処理し、急ぐ場合だけ予約の `nextAttemptAt` を現在以前へ変更して認証付きCronを実行する。

## Repository CQRS Pattern

coreでドメインごとにCommand/Query repository interfaceを分離し、`packages/infrastructure/src/{domain}/` のPrisma実装で永続化する。
Commandは所有者条件と操作ごとに必要な状態条件で書き込みを行い、Queryは認証済みtenant内を読み取る。Next.jsのcache・Cookie・画面更新をrepositoryへ持ち込まない。
RSSでは一覧と同期を読み取り用の契約にまとめ、HTTPの参照ルートとMCPの `list_rss` に渡す。購読・既読化・保存・フィード更新はコマンド用の契約に置き、同期用の変更履歴も更新と同じトランザクションで記録する。Cronは更新対象の選択と更新コマンドを個別に呼ぶ。
これはrepositoryの責務分離であり、別DBやイベントソーシングを導入したCQRSではない。

### コンテンツ一覧と件数の絞り込み

記事・ノート・画像・書籍の一覧と件数は `ContentQueryRepository` で取得する。共通の絞り込み条件を追加するときは、各層で次の箇所を更新する。

- API Contracts の `countQuerySchema` に入力の検証を追加する。`listQuerySchema` はこのスキーマにページングを追加する。HTTP と MCP は同じスキーマを使う。
- Application の `ContentFilter` に条件を追加する。`ContentPageQuery` はこれに `limit` と `offset` を加える。
- Infrastructure の `contentWhere` で条件を Prisma の検索条件に変換する。所有者 ID は認証済みの引数から取得する。ページングは一覧の行取得にだけ適用し、一覧の `totalCount` と単独の件数には同じ集計処理を使う。

## Dependency Injection Factory Pattern

`apps/backend` が環境変数を検証し、Prisma・storage・監視等の実装を生成する。`apps/backend/src/api/composition.ts` の `createApiServices` へ型付きで渡し、repository、domain service、ユースケース、HTTP handlerを組み立てる。
ユースケースのテストは同じ依存型のmockを注入し、DBやNext.jsを必要としない。ドメイン別の実装が起動入口・環境設定やWebのmoduleをimportする逆向き依存は禁止する。

## Workspace task graph

独立した実行対象は `apps/`（Web・iOS・backend）、共有ライブラリは `packages/` に置く。iOSはpnpm packageではなく、ルートのMise taskから生成・ビルドする。

iOSのSwift依存はAPI生成・単体テスト用とXcodeアプリ用のlockfileを分け、双方をGit管理する。`ios:generate`はアプリ用lockfileを生成project内へコピーし、XcodeがAPI packageのlockfileを採用して上書きすることを防ぐ。アプリ用正本には絶対パスに依存する`originHash`を含めず、versionとrevisionを保持する。通常の生成・CLIビルド・CI APIテストではlockfileのバージョンだけを使用する。依存更新手順は[iOS開発ガイド](../apps/ios/README.md#swift-dependency-lockfiles)を参照する。

Workspace package 間の依存関係は各 `package.json` の `workspace:*` dependency を正本とし、タスクの依存順と build 成果物は `pnpm-workspace.yaml` の `tasks` で定義する。`pnpm build` は `pnpm pipeline build --full` を実行し、全 workspace の build を依存順に実行してローカルキャッシュを利用する。`packages:build` と `typecheck` は pnpm の再帰実行を使う。開発起動や Storybook・Pages など成果物を読むルート task は、必要な package をビルドしてから実行する。公開 package は別 repository から単独利用されるため、配布対象の `dist` や generated code を package 自身の publish lifecycle で生成する。

pnpm pipeline は実験的機能で、キャッシュは全体ビルドにだけ利用する。VercelではWebを `apps/web`、backendを `apps/backend` の別projectとして配置し、それぞれとworkspace依存を再帰buildする。個別の lint・生成コマンドは毎回実行する。

## iOSの共有受け渡しと認証境界

RSSはコンテンツのdelta syncとは独立し、Swift生成clientから `/api/v1/rss` を呼び出す。
RSS専用のObservationモデルが取得・操作・進捗を管理し、SwiftDataには所有者とAPI接続先を
キーにした未読・保存済み・購読情報の完全キャッシュを保持する。全ページを一時的に組み立て、
取得完了時の単一saveで置換する。取得途中の失敗では前回の完全キャッシュを残す。
完全キャッシュを表示中は、未読の先頭ページで見つかった新着をメモリ上で表示し、残りのページの取得を並行して続ける。
同期に失敗した場合は先頭ページだけで表示した新着を取り除き、完全キャッシュに戻す。
所有者変更・ログアウト・キャッシュ削除は進行中の要求を無効化し、古い応答を反映しない。
RSSのオフライン操作はメタデータの閲覧のみとし、既存の送信待ちキューには登録しない。
iOSでバックグラウンドから復帰したときはRSSの取得を再開する。通信エラーが残っていれば、
オンラインかつ同じセッションで2秒後に一度だけ再試行する。取得の成功で同期エラーを解除し、既読・保存などの操作エラーは保持する。

記事・ノート・画像・書籍の閲覧はSwiftDataの所有者別ローカルコピーを正本とする。初回同期は`/api/v1/sync/head`で所有者の変更版を記録し、`/sync/snapshot`をIDのkeysetで全ドメインとカテゴリについてページ取得する。以後は`/sync/changes`で版以降の追加・更新・削除のみ取得し、端末へ適用したページのカーソルだけを保存する。変更履歴は各コンテンツとカテゴリのDB行トリガーが同一トランザクションで記録するため、Webと取り込みスクリプトの更新を含む。カテゴリ名はローカルカテゴリから表示時に解決する。一覧はSwiftDataから30件ずつ取得し、詳細はIDで1件取得する。縮小画像は同期後に少量ずつディスクへ保存し、原本は必要時に取得する。削除はオンラインでのみ行う。終了中のバックグラウンド同期は保証しない。旧mobile APIの `/manifest` は撤去済み。

iOSの4ドメイン一覧は公開済みを初期表示とし、上バーのボタンで未公開と1タップで相互に切り替える。選択は各タブの表示状態として保持し、永続化せず再起動時は公開済みに戻す。切り替え時は一覧とページングをリセットする。ボタンには選択中の状態の総件数を表示する。RSSも同じボタンで未読と保存済みを切り替え、初回取得中は先頭ページ応答の総件数、取得完了後は完全キャッシュの件数を表示する。

記事は同期済みカテゴリをIDで選び、絞り込みをページ分割の前に適用する。既存のSwiftDataレコードに格納済みのカテゴリIDは一覧検索用の列へ補完する。カテゴリやRSS購読の絞り込み中も、切り替えボタンは状態全体の総件数を表示する。一覧・検索・システム経由で記事を選ぶと保存済みのURLをシステムに渡す。記事の削除は行のスワイプ操作から確認して実行する。

記事一覧のURL、概要、OGP画像URLは同期済みレコードから表示する。既存端末は初回のオンライン同期で所有者別スナップショットを再取得し、OGP項目を補完する。OGP画像はRSSと共通のメモリキャッシュを使用する。

iOSの詳細画面は、本文表示とページコンテナを分離する。ページの識別子はドメインとレコードIDの組とし、一覧の公開状態・表示順または検索結果の順序を引き継ぐ。ページコンテナが選択項目・削除確認・削除対象を所有し、削除中はページ移動と戻る操作を抑止する。横ページングには `UIPageViewController(.scroll)` を使い、本文と画像の実体化は現在と隣接ページに限定する。ドラッグ中はページの実体と順序を固定し、選択変更は遷移完了時に確定する。キャンセル時は元の選択を保ち、ページ追加・同期による削除は遷移終了後にコンテナへ反映する。一覧の続きは最後の項目の作成日時とIDによるkeysetでローカルキャッシュから30件ずつ取得し、同期による新着の挿入で順序を変えない。同期で表示対象外になった項目は除外し、現在の項目が消えた場合は次、なければ前へ移る。

画像一覧と画像検索結果のタップでは、詳細ページを経由せず全画面ギャラリーを開く。画像一覧のギャラリーは同じ公開状態の全キャッシュIDを開始時の順序で保持し、画像検索では選択した1件を表示する。原本の読み込みは現在と隣接ページに限定し、拡大中はページ送りより画像内のパンを優先する。削除成功後は次、末尾なら前の画像へ移り、最後の1件ならギャラリーを閉じる。

iOSの同期要求は`SyncCoordinator`で単一のタスクにまとめる。手動の強制更新は進行中の同期が終わった後にも実行し、呼び出し元は完了を待てる。端末への登録が確定した後の通信は画面の表示期間に依存させない。タスクの取消はユーザー向けエラーや送信失敗として保存しない。一覧はローカルデータを表示しながら更新し、初回取得中・空・失敗の表示を重ねない。

iOSの初回コンテンツ取得には実際の行・グリッドに沿った静的なスケルトンを使い、キャッシュ表示中の更新では既存の内容を維持する。画像は読み込み・成功・失敗で同じ表示枠を使う。詳細書影は2:3、詳細写真とMarkdown画像は4:3の枠に画像全体を収め、RSSサムネイルは72×72を確保する。画像URLや書影がない項目には不要な取得領域を設けない。スケルトンは既存のsemantic colorに従い、ダミー要素を読み上げず「読み込み中」をまとめて伝える。操作ボタンは通常のアイコン・文字が占める領域を維持し、処理中だけ同じ枠内にラベルなしの標準スピナーを重ねて重複操作を無効化する。操作名は読み上げ用に維持し、処理状態は操作コントロール本体に設定する。通常のボタン・選択コントロールではaccessibility valueを使い、値が公開されないツールバーのボタン・メニューでは操作名と処理状態をaccessibility labelに含める。ラベル内の値だけに依存しない。RSSの同期状態は必要時だけ一覧下部のsafe area insetに表示し、通常時に空白領域を予約しない。更新中も記事の上端位置と既存データ・画像を維持する。写真選択の進捗は選択ボタン内に表示し、選択済みプレビューは固定の画像枠に収める。エラー、新着、選択内容、削除完了など実際の情報の増減に伴うレイアウト変更は許容する。pull-to-refreshは標準の表示を保つ。RSSの配信元取得はサーバーCronが担当し、Web・iOSはDBを読む。iOSのpull-to-refreshは選択中一覧の先頭ページ応答で終了し、完全なオフラインコピーの取得はモデル所有のタスクで継続する。


共通APIは `apps/backend` の独立Hono hostで提供する。iOSはSwift OpenAPI生成clientで直接接続し、Webは薄いRoute Handlerで固定upstreamへ中継する。Auth0の既存API audienceと所有者IDを維持し、backendでBearer認証・tenant contextを確立する。作成は所有者・operation ID・正規化入力hash・結果を永続化し、同一入力の再送へ同じ結果を返す。未完了upload、同期cursor、端末draftは接続先切替時も保持する。共通契約は `docs/openapi/backend-v1.json` を参照する。

iOS本体とShare Extensionは`group.ist.s-hirano.s-private`のApp Groupだけを共有する。Extensionは認証情報を保持せず、サーバー通信もしない。共有されたURL、テキスト、画像はschema version、operation ID、種別、本文または添付相対パス、作成日時を持つJSONとして、一時ディレクトリからoperation IDディレクトリへのrenameで原子的に確定する。本体は未処理ディレクトリを取り込み済み領域へ移動し、同じoperation IDの二重取り込みを防ぐ。

記事カテゴリは本体が同期済みの所有者別ローカルコピーから候補名だけをApp Groupの`ArticleCategories.json`へ原子的に書き出し、Share Extensionが選択肢として読む。Extensionは候補がなくても新規名を入力できる。同期完了時に候補を更新し、ログアウト、所有者切替、キャッシュ削除時に共有コピーを消去する。カテゴリ名は記事作成時に既存名の選択または新規入力で指定し、前後の空白を除いた1〜16 UTF-16コード単位を端末側でも検証する。

Auth0のNative Application設定はWeb用Applicationと分離する。iOSはAuth0.swiftのAuthorization Code + PKCEを使用し、資格情報をKeychainへ保存する。無料Personal Teamを前提とする段階ではUniversal Linksを使わず、`ist.s-hirano.s-private` URL schemeでコールバックを受ける。Team ID、Auth0 client ID、domain、audience、API接続先はGit管理外の`apps/ios/Config/Local.xcconfig`から生成済みInfo.plistへ注入し、クライアントシークレットは使用しない。

### iOSホーム画面のダッシュボード

WidgetKit拡張はホーム画面にRSS未読件数と `UNEXPORTED` の記事件数を表示する。
iOS本体がAuth0で認証して端末を登録する。サーバーは所有者・端末ID・専用トークンのハッシュ・30日間の有効期限を管理する。
拡張は専用Keychainアクセスグループからトークンを読み、`GET /api/v1/widget/counts` を呼ぶ。
トークンの権限はこのAPIに限定し、Auth0資格情報はiOS本体のKeychainに保持する。
通信障害時は同じ登録の直近の件数を取得時刻とともに表示する。
ログアウトや接続先の変更時は端末の資格情報と件数を消去する。
横長ウィジェットの右側には、設定画面で登録した最大4件の記念日の経過日数や予定日までの残り日数を表示する。
名前と基準日、カウント方法はApp Groupに端末内設定として保存し、端末の暦日で数える。
開始日と予定日当日は0日とし、予定日の翌日からは終了と表示する。カウント方法の記録がない既存項目は経過日数として読み込む。
WidgetKitのタイムラインに日付境界の表示を登録し、ログアウト中やオフラインでも日数を更新する。

### iOSの表示と操作の共通ルール

iOSは標準のツールバー・フォーム・文字スタイルを使い、余白は共有の`AppLayout`（4・8・12・16・24pt）を基準にする。独自の操作要素は44×44pt以上のタップ領域を確保し、処理中もサイズを変えない。閲覧用の一覧は行の区切り線を使わず、左右16pt・上下12ptの余白で区別する。設定と入力フォームは標準のグループ構造を維持する。空状態は一覧の行に入れず、利用可能領域に`AppEmptyState`を表示する。登録可能な空の一覧には登録への操作を設け、読込・失敗・空状態を重ねない。

5つのメインタブの一覧ヘッダーは、左に状態切り替え、右に更新または登録・設定・検索の順で操作を置く。左右の余白には `AppLayout.inset`、操作アイコンには `.body` を使う。RSSとArticlesはヘッダー内で検索を展開し、Notes・Images・Booksは検索シートを開く。

RSSは未読／保存済みの切り替えと購読フィルターを記事一覧から分離する。未読件数は「すべての購読 (100)」「購読名 (12)」のようにフィルターへ集約し、全件数の独立行を設けない。件数は描画済みの50件に制限せず、受け入れ済み未読記事全体からメインスレッド外で集計する。未受け入れの新着は別の新着操作で伝える。最終取得・同期日時と接続先は設定の診断情報に集約し、通常の閲覧画面には表示しない。購読管理は統一したフィード行と操作メニューを使う。

### HTTP境界の共通処理

JSON成功応答の検証と返却はbackendの `jsonResponse` にまとめ、契約のスキーマと200／201を渡す。JSON bodyのサイズ制限対象は契約のrequest bodyから導出する。認証入口の `publicOriginHeaders` は検証済み公開Originに対する転送ヘッダー除去とHost設定だけを担い、Origin選択と信頼性検証は呼び出し元で行う。API一覧と共通化判断は [backend API棚卸し](backend-api-inventory.md) を参照する。

## Hono共通backendへの段階移行

共通backendとWebの分離実装は完了している。`BACKEND_URL` は必須で、Web内のHono・Prisma・storage・ドメインadapterは撤去した。旧 `/api/mobile/v1`、cache無効化入口、Web Cronは404となる。
共有契約・生成client・backendの依存境界は上記の構成に従う。stacked PRの順序と本番適用gateは[移行履歴](backend-migration.md)、環境変数と手動切替は[Vercelセットアップ](backend-vercel-setup.md)を参照する。
コードの完了と本番切替は別であり、対応iOS配布、外部認証、実機、Cronの単独稼働を確認してから旧入口撤去を適用する。

### オブジェクトストレージ

`packages/storage`がAWS SDK v3でS3互換APIを扱う。本番は非公開Backblaze B2、
ローカルはMinIOへ接続する。backendとbatch scriptsだけが資格情報を持ち、
Web/iOSは認証付きbackend APIから画像・書影を取得する。分割uploadのchunkは
`mobile-uploads/`に通常objectとして保存する。設定・保持方針は
[Backblaze B2セットアップ](backblaze-b2-setup.md)を参照。

## npm配布の境界

npm公開は別repositoryから直接利用される `@s-hirano-ist/s-ui`（s-public）と `@s-hirano-ist/s-scripts`（s-contents）のみに限定する。core・Application・Infrastructure・database・storage・notification・search・image-processingは `private: true` の内部workspaceとし、独立したnpm公開とrelease-please管理を行わない。package分割は責務と依存方向を表し、npm配布単位とは一致させない。

CLIは必要な内部workspaceコードと生成済みPrisma clientを `dist-package` に同梱し、外部ライブラリ（Sharp等）は通常の依存として宣言する。利用側で内部packageやPrisma生成を要求しない。bin名と設定ファイルを維持し、`pnpm check:publish` で公開対象・CLI依存・コマンドを検査する。内部コードを同梱するため、そのコード自体はCLIの公開物に含まれる。

内部workspaceだけの変更もCLIへ反映されるよう、CLIは次回releaseからrootアプリと同じversionで公開する。rootのrelease-pleaseがCLI manifestのversionを同時に更新する。UIは独立releaseを維持する。

既存npmバージョンは削除・unpublish・deprecateしない。旧CLIの依存解決を維持したまま、内部packageの新規公開を停止する。

## 運用通知（Sentry / Pushover）

運用Logs / Application MetricsはhostでSDKを構成し、infrastructureの
`OperationalTelemetry` adapterを `ServerLogger` に任意注入する。
coreとapplicationの業務portにはSentry依存を追加しない。
Webは独自の薄いadapterでSDKを使い、infrastructureへ直接依存しない。
送信する値・無料枠・Feedback / Cron / Uptimeは [Sentry RUM](rum.md) を参照する。


予期しないエラーはSentryへ記録する。入力検証・認証拒否など想定内の4xxは対象外とする。
`Logger.error` の `severity: "critical"` は、CLI・バッチ全体の失敗や認証初期化不能に使用し、Sentry記録後にPushoverへ追加通知する。個別API・Prisma・配信の失敗は通常エラーとし、HTTP 5xxだけではcriticalにしない。Cronは処理の例外終了、または一時的な配信失敗があり成功配信が0件の場合にcriticalとする。期限切れ・再登録待ちの購読だけの場合はcriticalにしない。

正常系は既存のバッチ完了と障害復旧を `notifyCompletion: true` でPushoverへ送る。Sentryのエラーイベントには記録しない。CRUD成功はログだけを残す。システムエラーイベントは `severity` を渡し、警告イベントにはPushover通知指定を持たせない。

Pushover adapterは送信失敗を呼び出し側へ返す。共通 `ServerLogger` がその失敗をSentryへ記録し、再通知せず、業務の成否を変更しない。Sentryの記録失敗時もcriticalのPushover送信を試みる。

CLIは `runCli` で初期化・処理・終了処理の例外を捕捉し、異常終了コードを設定した後、通知とSentryのflushを待つ。継続可能な個別失敗は `reportCliError` で記録する。RAGの設定評価を伴うimportもこの境界内で実行する。外部送信する診断は既知の秘密情報・資格情報付きURL・認証ヘッダーを除去し、requestや任意の例外オブジェクトをシリアライズしない。

### Webのprivate cache

一覧・件数・詳細・記事カテゴリーの取得関数に `use cache: private` と `cacheLife({ stale: 60 })` を設定し、ブラウザの同じタブ内で描画結果を再利用する。ページ番号・公開状態・詳細識別子は引数で区別する。認証情報の読み取りと詳細のセッション検証はprivate cache内で行い、backendが認証・所有者検証を担う。静的App Shell、エラー表示、検索、通知設定はこのキャッシュの対象外とする。カテゴリー取得失敗時の空配列fallbackはキャッシュの外で処理する。

4ドメインの公開済み・未公開一覧ページには `unstable_dynamicStaleTime = 60` も指定する。Next.js 16.4.6では通常のクライアントナビゲーションに使う再訪期限がprivate cacheの `stale` と別に管理されるため、一覧ページ単位で60秒に合わせる。全体の `staleTimes.dynamic: 0` は維持し、検索・設定等にはこの再訪期限を適用しない。このページ設定はNext.jsの実験的APIに依存するため、更新時は本番ビルドの再訪・失効E2Eで検証する。

本番のサーバーにはリクエスト間のprivate cacheを保存せず、backendへの `no-store` 通信も維持する。開発時にはNext.js自体のインメモリキャッシュが働くため、再訪と無効化は本番ビルドでも検証する。Next.js 16.3の[公式仕様](https://github.com/vercel/next.js/blob/v16.3.0/docs/01-app/03-api-reference/01-directives/use-cache-private.mdx)を参照。

Webの更新成功後は対象ドメインの `content:<domain>` タグを `updateTag` で失効させる。画像・書籍の分割アップロードは完了API成功後に認証付きServer Actionを呼び、タグ失効と画面更新を行う。即時無効化は操作したタブに限定し、別タブ・iOS・外部APIの更新は保持期限後の再取得またはページ再読み込みで反映する。

## MCPの参照・追加adapter

共通backendは任意設定の `/mcp` を公開し、Auth0を外部OAuth認可サーバーとして使う。
公式MCP SDKがステートレスHTTP transportと認可challengeを担い、
MCP adapterは既存ReadService・WriteService・UploadService・RSSサービスを本人のowner・tenant contextで呼び出す。
MCP audienceはモバイルAPIから分離し、許可clientを毎回検証する。参照は `content:read`、追加は `content:create` をtool単位で要求する。
Web CookieをMCPへ流用せず、認可コード・トークン発行・クライアント登録を自作しない。
コンテンツ・RSSの参照と追加を提供し、更新・削除・既読化・フィード再取得・exportは公開しない。
サービス依存は必要なメソッドだけに限定し、既存の所有者検証・冪等性・重複排除を再利用する。
DTOから内部ストレージパスを除き、画像参照は最大1 MiBのbase64 byteページで返す。
画像・書籍の追加は既存のupload lifecycleを利用し、base64チャンクをデコードして送信する。
全toolで厳密な入力・出力schema、非破壊性と冪等性のannotationsを宣言する。
認可メタデータは公開し、tool実行を含む `/mcp` は認証必須とする。
配置と利用者の接続手順は[MCP設定](mcp-setup.md)を参照。

## 開発エージェントの共通接続設定

`.harness/mcp.json` を接続定義の正本とし、`pnpm harness:sync` がCodexとClaude Codeの
project設定を生成する。`pnpm harness:check` で差分を検出する。
生成対象外のCodex設定とhooksは維持し、token・secretは個人の認証ストアまたは
実行時の環境変数で管理する。詳細は [開発用MCP設定](development-mcp.md) を参照。

## RSSリーダー

`rss` は未読と保存リンクを管理する独立ドメイン。公開状態・mobile delta syncとは分離し、
Webの生成client → Hono → RSSユースケース → repository／feed reader portの順で依存する。
購読単位のlease、取得済みID hash、物理削除、外部URL取得の制限と無料枠の検証は
[RSSリーダー](rss-reader.md)を参照する。

### 作成フォームのセッション下書き

メモ作成の `title`・`markdown` のみを、同一タブの `sessionStorage` に保存する。
キーは `s-private:form-draft:v1:<userId>:notes:create`（各要素はURLエンコード）で、
現行tenant境界である認証済みユーザーID・ドメイン・用途・スキーマバージョンを含む。
URL・localeには依存しない。保存値は許可した文字列と形式バージョン・更新日時だけとし、
hidden値、認証情報、operation ID、添付ファイルを一括保存しない。
他フォームへ広げる場合も保存フィールドを明示する。

復元の優先順位は送信失敗時の値、メモリ内の下書き、Storageの順。
Storageはダイアログを開く前に読み込み、編集中の遅延復元は行わない。
入力時は250msのdebounceで保存し、フォーム破棄時・送信前にflushする。
`pagehide` はリロード等の補助として使う。空文字や日本語入力も保存する。
送信中は再編集を許さず、失敗時は下書きを維持、成功時と「下書きを破棄」で削除する。
削除時は待機中の保存も取り消す。ログアウト時は保存処理を無効化して全下書きを削除し、
ユーザー切り替え時も旧ユーザーの保存処理を無効化してデータを削除する。
認証済みlayoutはユーザーIDでナビゲーションを再生成してメモリ内の値も分離する。
不正なJSON・形式不一致・Storage無効・容量超過でもフォーム操作とメモリ内保持を継続する。
添付ファイルは従来どおりメモリ内のみで保持し、リロード後は再選択が必要。
長期保存、別タブ・別端末の同期、クラッシュ復旧保証は提供しない。
