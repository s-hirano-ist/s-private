# Security Policy

This document outlines the security practices and policies for this project.

## Table of Contents

- [Reporting a Vulnerability](#reporting-a-vulnerability)
- [Dependency Management](#dependency-management)
- [npm/pnpm Security Configuration](#npmpnpm-security-configuration)
- [CI/CD Security](#cicd-security)
- [Security Auditing](#security-auditing)
- [Content Security Policy](#content-security-policy)
- [Application Security Scanning (Aikido)](#application-security-scanning-aikido)
- [Secret Monitoring (GitGuardian)](#secret-monitoring-gitguardian)
- [Supply Chain Attack Prevention](#supply-chain-attack-prevention)

## Reporting a Vulnerability

If you discover a security vulnerability, please report it by:

1. **DO NOT** create a public GitHub issue
2. Contact the maintainer directly at s-hirano-ist@outlook.com
3. Include detailed information about the vulnerability
4. Allow reasonable time for a fix before public disclosure

We take all security reports seriously and will respond as quickly as possible.

## Dependency Management

### Automated Updates with Renovate

This project uses [Renovate](https://docs.renovatebot.com/) for automated dependency management with a security-first approach.

**Configuration**: [.github/renovate.json5](.github/renovate.json5)

**Key Features**:
- **Weekly Schedule**: Updates run every Monday before 11am JST
- **Vulnerability Alerts**: Immediate PRs for security issues (labeled `security`)
- **Managed Scope**: Renovate handles `npm` / `mise` / `nvm` only. GitHub Actions and docker-compose are handled by Dependabot ([.github/dependabot.yml](.github/dependabot.yml))
- **Grouped Updates**:
  - 非メジャー更新（patch + minor）を依存種別ごとに集約: `non-major`（dependencies / peerDependencies）と `non-major (devDependencies)`
  - default catalogの非メジャー更新は`pnpm catalog`に集約し、runtime依存を含むため手動レビュー
  - `mise` ツール群、および Node.js + pnpm はそれぞれ専用グループ（`mise` / `node and pnpm`）
- **Minimum Release Age**: npmパッケージはRenovate側でも1日待機し、pnpmのstrict policyに達するまでブランチを作成しない
- **Lock File Maintenance**: 現在は無効。必要時にDependency Dashboardまたは設定変更で実行

**Renovate Settings**:
```json5
{
  timezone: 'Asia/Tokyo',
  baseBranchPatterns: ['main'],
  extends: [
    'config:recommended',
    'config:best-practices',
    ':semanticCommitTypeAll(chore)',
    ':enableVulnerabilityAlertsWithLabel(security)',
  ],
  // github-actions / docker-compose are handled by Dependabot, not Renovate.
  enabledManagers: ['npm', 'mise', 'nvm'],
  // Suppress dependency lifecycle scripts during Renovate installs.
  ignoreScripts: true,
  schedule: ['before 11am on monday'],
	automerge: false,
	packageRules: [
		{
			matchDatasources: ['npm'],
			minimumReleaseAge: '1 day',
			internalChecksFilter: 'strict',
		},
		{
			matchManagers: ['npm'],
			matchUpdateTypes: ['patch', 'minor'],
			matchDepTypes: [
				'dependencies',
				'devDependencies',
				'peerDependencies',
				'pnpm.catalog.default',
			],
			groupName: 'non-major',
			groupSlug: 'non-major',
		},
		{
			matchManagers: ['npm'],
			matchUpdateTypes: ['major'],
			matchPackageNames: ['eslint-plugin-unicorn', '@googleapis/books'],
			groupName: 'non-major',
			groupSlug: 'non-major',
		},
	],
  vulnerabilityAlerts: {
    labels: ['security'],
  },
	lockFileMaintenance: { enabled: false },
}
```

### Manual Security Commands

```bash
# Check for vulnerabilities (fails on moderate+ severity)
pnpm security

# Automatically fix security vulnerabilities
pnpm security:fix

# Generate JSON security audit report
pnpm security:report
```

## npm/pnpm Security Configuration

### Version Pinning

**Workspace-level pinning** ([pnpm-workspace.yaml](pnpm-workspace.yaml)):
```yaml
savePrefix: ''
```

This ensures all dependencies are installed with exact versions (e.g., `1.2.3` instead of `^1.2.3`).
`.npmrc` is reserved for auth/registry settings; non-auth pnpm options live in `pnpm-workspace.yaml`.

### Lifecycle Script Protection

**Configuration** ([pnpm-workspace.yaml](pnpm-workspace.yaml)):
```yaml
allowBuilds:
  '@parcel/watcher': true
  '@prisma/engines': true
  '@sentry/cli': true
  '@swc/core': true
  esbuild: true
  prisma: true
  puppeteer: true
  sharp: false
  sleep: true
  unrs-resolver: true
```

**Why this matters**:
- `allowBuilds` のキーに `true` が設定されたパッケージのみがライフサイクルスクリプト（`postinstall`、`preinstall`等）を実行可能
- 値を `false` にすれば明示的な deny も表現可能
- `sharp: false` は Next.js の optional dependency として解決される画像処理パッケージの build script を明示的に拒否するための設定
- 未登録パッケージのスクリプトはブロックされ、サプライチェーン攻撃を防止
- 新しい依存追加時は `pnpm approve-builds` で対話的にレビュー・承認

### pnpm Hardening

**Configuration** ([pnpm-workspace.yaml](pnpm-workspace.yaml)):
```yaml
minimumReleaseAge: 1440
minimumReleaseAgeStrict: true
minimumReleaseAgeIgnoreMissingTime: false
trustPolicy: no-downgrade
trustPolicyIgnoreAfter: 10080
trustLockfile: false
strictDepBuilds: true
blockExoticSubdeps: true
```

| 設定 | 役割 |
|------|------|
| `minimumReleaseAge: 1440` | 公開から24時間未満の直接・推移依存を解決対象から除外 |
| `minimumReleaseAgeStrict: true` | 24時間を経過した候補がない場合に新しいバージョンへフォールバックせず、解決を失敗させる |
| `minimumReleaseAgeIgnoreMissingTime: false` | レジストリが公開時刻を返さないパッケージを安全側で拒否 |
| `trustPolicy: no-downgrade` | 公開後7日以内のリリースで署名・provenanceの信頼レベルが過去より下がった場合に拒否 |
| `trustLockfile: false` | frozen lockfileのエントリにも供給網ポリシーを再検証 |
| `strictDepBuilds: true` | `allowBuilds` 未登録のパッケージがライフサイクルスクリプトを持つ場合、インストールをハードエラー化 |
| `blockExoticSubdeps: true` | 推移的依存が npm レジストリ以外のソース（Git URL / tarball URL）から取得されることをブロック。直接依存は対象外 |

緊急更新で24時間待てない場合や、正当な公開方法変更でtrust policyに抵触する場合は、パッケージ名全体ではなく確認済みの正確な`package@version`だけを一時的に除外する。

### Workspace Catalog

複数workspaceで同じバージョンを使う外部依存は、`pnpm-workspace.yaml`のdefault catalogを正本とし、各`package.json`から`catalog:`で参照する。`catalogMode: prefer`は既存catalogと互換な追加・更新で再利用を優先する。Renovateが更新できる平坦な`catalog`形式を使い、最後の参照を削除するときは対応するcatalogエントリも削除する。公開APIを表すpeer dependencyの範囲と、ローカル依存を表す`workspace:*`はcatalogへ移さない。

### Frozen Lockfiles in CI/CD

**All CI workflows** install via the shared composite action ([.github/actions/setup-pnpm](.github/actions/setup-pnpm/action.yaml)), which runs:
```bash
pnpm i --frozen-lockfile
```

**Why this matters**:
- Ensures reproducible builds
- Prevents unexpected dependency updates during CI
- Catches missing lockfile updates before deployment
- Enforces dependency review process

## CI/CD Security

### GitHub Actions

**Security Best Practices**:
- ✅ Pinned action versions with commit SHA (e.g., `actions/checkout@<full-commit-sha>`)
- ✅ Minimal permissions (`permissions: {}` by default)
- ✅ `persist-credentials: false` for checkout actions
- ✅ Frozen lockfiles (`--frozen-lockfile`)
- ✅ Timeout limits (10 minutes)
- ✅ Concurrency controls to prevent resource exhaustion

### Secret Management

**Environment Variables**:
- CI build/test uses committed localhost-only placeholder values and never connects to external services.
- Preview/Production application secrets are managed in Vercel, never in repository files.
- Values are validated at build time using `@t3-oss/env-nextjs`.

**Required GitHub configuration**:
- Secret: `PRODUCTION_DIRECT_URL` - Production Prisma migration connection
- Secret: `RENOVATE_APP_PRIVATE_KEY` - Private key for the GitHub App used by Renovate and PR/release automation
- Actions Variable: `RENOVATE_CLIENT_ID` - Client ID for that GitHub App
- npm publishing uses trusted publishing (OIDC); no npm access token is stored in GitHub.

## Security Auditing

### Automated Checks

**pnpm audit**:
- Runs via `pnpm security` command
- Configured to fail on moderate+ severity vulnerabilities
- Threshold: `--audit-level=moderate`

**Renovate vulnerability alerts**:
- Automatic PRs for vulnerable dependencies
- Labeled with `security` for easy identification
- Prioritized over regular dependency updates

### Recommended Audit Schedule

1. **Weekly**: Review Renovate PRs (automated)
2. **Before release**: Run `pnpm security` manually
3. **After security announcements**: Run `pnpm security:fix` and `pnpm security:report`

### アプリケーション全体のセキュリティ診断

Codexで `$review-application-security` を指定すると、現在のソース・設定・防御テストからアプリケーション全体を診断する。入口と信頼境界は毎回棚卸しする。

確認した脆弱性は診断中に修正・検証し、検査範囲、修正の判断理由、検証結果、未確認範囲を記録した `docs/adr/` のADRと同じPRにまとめる。公開前の取り扱いは[脆弱性の報告手順](#reporting-a-vulnerability)に従う。

## Content Security Policy

The application uses a deterministic Content Security Policy generated from
the deployment environment. `apps/web/src/proxy.ts` adds the enforced policy only
to browser responses, including unauthenticated redirects. It does not inject
CSP or private headers into the upstream server-rendering request.

### Policy

- `script-src` permits self; development also allows `unsafe-eval`.
- `script-src-elem` permits self, Vercel Analytics, Preview-only Vercel Toolbar, and `unsafe-inline` as a compatibility fallback for Next.js/Vercel streamed or error responses that can emit parser-inserted scripts without a nonce. Development-only React Scan runs through its local CLI rather than an application script.
- Production `style-src-elem` requires self or documented deterministic framework/library hashes. Add a specific hash for a verified new inline style instead of broadening Production with `unsafe-inline`.
  The next-themes transition-suppression style is allowed by `sha256-skqujXORqzxt1aE0NNXxujEanPTX6raoqSscTV/Ww/Y=`. Recheck its exact text and hash when updating next-themes; exercise light, dark and system themes under the Production policy.
- `style-src-attr 'unsafe-inline'` remains enabled because UI positioning and syntax highlighting use dynamic style attributes.
- Preview deployments allow the additional script, connection, image, frame, style, and font sources documented for Vercel Toolbar.
- CSP violations are reported to the configured Sentry reporting endpoint through `report-uri` and `Report-To`.

### Enforcement verification

Exercise authentication, locale navigation, theme switching, Toast, Dialog,
Drawer, Lightbox, and Markdown code rendering in Preview after policy changes.
Confirm that Sentry contains no unexplained violations from supported browsers.
Preview intentionally has a broader Vercel Toolbar policy than Production.

Cache Components and Partial Prefetching are enabled because the policy no
longer depends on a request nonce. The reusable App Shell contains only static
locale messages and navigation/loading UI. Authentication, request URL data,
and tenant-specific database results stream through Suspense boundaries and are
not stored in the shared shell. Database query results remain cached with
tenant-scoped `unstable_cache` keys and tags containing the authenticated user
ID.

Removing nonces trades per-request authorization of inline elements for a
deterministic allowlist. Production keeps the existing narrow style hash and
the framework compatibility allowance in `script-src-elem`; experimental SRI
is not treated as protection for inline Flight or theme scripts.

## Application Security Scanning (Aikido)

This project uses [Aikido Security](https://www.aikido.dev/) (Forever Free plan) for
application-level security scanning, complementing the dependency- and supply-chain-focused
controls above.

### Integration: GitHub App (Zero Code Integration)

Aikido is connected via its **GitHub App**, not a CI workflow:

- **Read-only** access through the GitHub App system — no tokens are stored and the source
  code is wiped after each analysis
- **No GitHub Actions minutes** are consumed and **no `AIKIDO_SECRET_KEY`** is stored in
  repository secrets
- Scans run automatically and re-scan every 3 days

### Scope (free plan)

ダッシュボードで以下を可視化（無料枠でフル機能）:

| スキャン | 役割 |
|---------|------|
| SAST | oxlint の sonarjs ルールでは拾えないアプリ脆弱性パターン |
| Secrets | ハードコードされたシークレット/クレデンシャル検出 |
| IaC | `compose.yaml` / Dockerfile 等の設定不備検出 |
| SCA (dependencies) | 依存 CVE（既存 Renovate / `pnpm audit` と重複するため副次的） |

### PR Gating

- Aikido GitHub App が PR に**ステータスチェックを直接投稿**する
- `main` の branch protection で当該チェックを **required** に指定してマージを制御する
- **無料枠で実際にマージをブロックできるのは依存 CVE のみ。** SAST / IaC / ライセンスの
  ブロックは有償プラン限定のため、本プロジェクトではこれらは**可視化（検知・レポート）**に
  留める

### Why a GitHub App instead of a CI workflow

無料枠でブロックできる対象（依存 CVE のみ）はどちらの方式でも同じ。GitHub App 方式は CI 分を
消費せず、`AIKIDO_SECRET_KEY` の保存も不要で、read-only のため採用した。

### Why Zen is not used

Aikido の in-app firewall [Zen](https://www.aikido.dev/zen)（`@aikidosec/firewall`）は不採用。
Next.js では `output: "standalone"` ＋ `node -r @aikidosec/firewall/instrument server.js` での
カスタム起動が必須で、起動コマンドを制御できない **Vercel サーバーレスでは動作しない**
（`middleware` / `instrumentation` への組み込みも Next.js のビルド都合で不可）。VPS 側は
Node.js アプリではない（TEI / MinIO）ため適用先もない。

### Setup (one-time, dashboard / GitHub settings)

1. [aikido.dev](https://www.aikido.dev/) に GitHub アカウントでサインアップ（Forever Free プラン）
2. GitHub App を本リポジトリに接続（対象リポジトリのみ許可可）
3. ダッシュボードの GitHub CI ページで対象リポジトリを選び **Setup PR Scans**（severity・実行スキャンを設定）
4. GitHub の `main` branch protection で Aikido のステータスチェックを required に指定

> 無料枠制約: 2 ユーザー / 10 リポジトリ / 1 ドメイン / 1 クラウド接続 / 再スキャン 3 日ごと。

## Secret Monitoring (GitGuardian)

GitGuardian は GitHub App で PR 内の各コミットと過去の履歴を検査する。
Gitleaks は pre-commit / CI で現在のファイルとプロジェクト固有ルールを検査するため継続する。
GitGuardian 用の Actions workflow、API キー、コード書き込み用 App は追加しない。

### 導入状況

2026-11-14 に Issue [#2688](https://github.com/s-hirano-ist/s-private/issues/2688) の導入を確認。
無料 Starter で本リポジトリのみを監視し、初回履歴スキャンは成功した。
履歴からの検出3件は、所有者による失効・変更済みの確認を記録して解決した。
PR チェックは検出時 `Failed`、skip 操作なし、merge commit も対象、PR コメント通知あり。
管理者のメール通知は全 incident・全 severity を対象とする。

main の `main branch rule` Ruleset（ID: `932273`）に
`GitGuardian Security Checks`（GitHub App ID: `46505`）を必須チェックとして登録済み。
[検証 PR #3009](https://github.com/s-hirano-ist/s-private/pull/3009) で以下を確認し、マージせずクローズした。

- 正常な PR のチェック成功。
- 未登録・未使用の使い捨て RSA 鍵追加によるチェック失敗。
- 次のコミットでファイルを削除しても履歴内の鍵を検出し、マージをブロック。
- 検証値を根拠付きでテスト資格情報に分類し、再実行後に成功へ戻ること。

設定の再構築と運用時の検証は以下の手順に従う。

### 初回セットアップ

1. [GitGuardian](https://dashboard.gitguardian.com/) で無料 Starter を使用する。
   Plan & usage で無料枠（貢献開発者25人、スキャン容量1GB）に収まることを確認する。
   超える場合は有料化せず停止し、試用期間限定の機能には依存しない。
2. GitHub App の対象を `s-hirano-ist/s-private` だけに限定する。
   ソースコードの読み取りを許可し、追加の `GitGuardian:write` App は導入しない。
3. リアルタイム監視と初回履歴スキャンを実行する。
   有効な秘密情報は失効・再発行し、誤検知とテスト値は理由を記録して分類する。
   秘密値は Issue、PR、ログへ転記しない。
4. GitHub Check Runs を有効にし、検出時の結論を `Failed` にする。
   PR コメント通知と管理者へのメール通知を有効にする。
   PR 上の skip 操作は無効化し、merge commit も検査対象に含める。
5. 以下の検証後、既存の `main branch rule` Ruleset（ID: `932273`）に必須チェックを追加する。
   実際に発行されたチェック名と GitGuardian App の識別子を指定する。
   既存ルールと bypass 設定は保持し、ブランチ最新化の要求は追加しない。

### 導入検証

使い捨ての PR で以下を確認し、検証 PR はマージしない。
実際の認証情報は使用せず、GitGuardian での検知を事前確認した無効なテスト用サンプルを使う。

- 秘密情報のない PR でチェックが成功する。
- テスト用サンプルを含むコミットでチェックが失敗する。
- 次のコミットでサンプルを削除しても、過去コミットの検出が残る。
- 管理画面でテスト値として理由付きで処理し、再実行するとチェックが通る。
- Ruleset 必須化後、失敗中はマージ不可となり、成功後は当該条件を満たす。

### 検出・障害時の対応

- 有効な秘密情報は、ファイル削除だけで対応を終えず、先に失効・再発行する。
- 誤検知やテスト値は管理画面で根拠を残して処理し、チェックを再実行する。
  同じ値は過去の incident 処理により再通知されない場合があるため、再検証時は注意する。
- タイムアウトによる自動 skip があり、必須チェックでも外部障害時に必ずマージを拒否する保証はない。
  skip や実行失敗時は再実行し、回復しなければ管理者が状況を判断する。
  通常の復旧では必須チェックを解除しない。
- 無料枠超過や長期障害で撤去する場合は、必須チェックを先に外してから App の監視を停止する。
  Gitleaks の pre-commit / CI 検査は継続する。

設定の根拠: [GitHub 連携](https://docs.gitguardian.com/internal-monitoring/integrate-sources/vcs-integrations/github)、
[PR チェック](https://docs.gitguardian.com/internal-monitoring/prevent/detect-secrets-in-real-time-in-github)、
[無料枠と機能](https://docs.gitguardian.com/platform/user-account/plan-usage)。
無料枠には履歴スキャン最大500回、ファイル最大1MBなどの制約もあり、全ファイルの検査を保証しない。
無料枠では独自検知ルールやファイル・パターンの除外設定を使わず、独自ルールは Gitleaks で管理する。

## Supply Chain Attack Prevention

### Multi-layered Defense Strategy

1. **Version Pinning**: Exact versions prevent unexpected updates
2. **Lifecycle Script Protection**: `allowBuilds` で承認済みパッケージのみスクリプト実行可能
3. **Strict Build Enforcement**: `strictDepBuilds: true` で未登録パッケージの build script をハードエラー化
4. **Exotic Subdep Blocking**: `blockExoticSubdeps: true` で npm レジストリ以外由来の推移的依存を遮断
5. **Frozen Lockfiles**: Reproducible builds in CI/CD
6. **Automated Monitoring**: Renovate tracks vulnerabilities
7. **Manual Auditing**: `pnpm audit` for on-demand checks

### Package Installation Safety

**When adding new dependencies**:
```bash
# Check package reputation first
npm view <package-name>

# Verify maintainers and download stats
# Install with exact version
pnpm add <package-name> --save-exact

# Review package contents before using
ls node_modules/<package-name>
```

**Red flags to watch for**:
- ⚠️ Newly published packages with no history
- ⚠️ Packages with very few downloads
- ⚠️ Unusual lifecycle scripts
- ⚠️ Obfuscated code
- ⚠️ Requests for unnecessary permissions

### Dependency Review Process

**Before merging Renovate PRs**:
1. ✅ Check changelog for breaking changes
2. ✅ Review security labels
3. ✅ Verify CI passes
4. ✅ Test in preview environment
5. ✅ Check for unexpected behavior

## Best Practices for Contributors

### Local Development

```bash
# Always use frozen lockfile locally for consistency
pnpm install --frozen-lockfile

# Run security audit before committing
pnpm security

# Keep dependencies up to date (let Renovate handle it)
# DO NOT manually update dependencies without good reason
```

### Adding New Dependencies

1. Search for existing alternatives in the project
2. Check package reputation (downloads, maintainers, last update)
3. Review package security advisories
4. Add with exact version: `pnpm add <pkg> --save-exact`
5. Document why the dependency is needed

### Code Review Checklist

- [ ] No hardcoded secrets or credentials
- [ ] Environment variables properly validated
- [ ] New dependencies reviewed for security
- [ ] No bypass of security controls
- [ ] Error messages don't leak sensitive info

## References

### Security Resources

- [npm Security Best Practices](https://github.com/bodadotsh/npm-security-best-practices)
- [pnpm Security](https://pnpm.io/security)
- [Renovate Documentation](https://docs.renovatebot.com/)
- [OWASP Dependency Check](https://owasp.org/www-project-dependency-check/)
- [Snyk Advisor](https://snyk.io/advisor/)
- [Aikido Security](https://www.aikido.dev/) - Application security scanning (SAST / secrets / IaC)

### Internal Documentation

- [.npmrc](.npmrc) - npm/pnpm configuration
- [pnpm-workspace.yaml](pnpm-workspace.yaml) - Workspace and security settings
- [.github/renovate.json5](.github/renovate.json5) - Renovate configuration
- [CLAUDE.md](CLAUDE.md) - Development guidelines including security commands

---


For questions about this security policy, contact s-hirano-ist@outlook.com.
