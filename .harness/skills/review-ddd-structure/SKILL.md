---
name: review-ddd-structure
description: DDDとClean Architectureの観点からレイヤーの配置と依存方向をレビューし、改善候補をGitHub Issuesへ記録する。レイヤー境界や構成の監査を依頼されたときに使用する。
---

# Review DDD Structure Skill

プロジェクトのディレクトリ構成をドメイン駆動設計（DDD）の観点からレビューし、改善候補をissue化する。

## ワークフロー

### 1. 構成確認
- プロジェクトのディレクトリ構成を確認
- リポジトリ指示書の設計方針を把握
- docs/architecture.mdの詳細を確認

### 2. DDDレイヤー検証
以下の観点でディレクトリ構成をレビュー:

#### レイヤー分離
- **ドメイン層** (`packages/core/`): entities, events, repositories, services, types, shared-kernel
- **アプリケーション層** (`packages/application/src/`): ユースケースと依存先の port
- **インフラ層** (`packages/infrastructure/src/`): 永続化・外部サービスの adapter
- **HTTP host** (`apps/backend/src/`): 依存の組み立てと HTTP の入口
- **プレゼンテーション層** (`apps/web/src/app/` = Next.js App Router のルート/ページ、`apps/web/src/components/` および `packages/ui/` = UIコンポーネント)

Webの `apps/web/src/application-services/` は生成API clientのadapterとし、core・backend・DBへの直接依存を禁止する。

#### チェック項目（優先度順）

| Priority | Category | Check |
|----------|----------|-------|
| CRITICAL | 依存方向 | 下位レイヤーが上位レイヤーに依存していないか |
| CRITICAL | ドメイン汚染 | ドメイン層にインフラ依存（Prisma等）が混入していないか |
| HIGH | 境界づけられたコンテキスト | 各ドメイン（articles, notes, images, books）が独立しているか |
| HIGH | Cross-domain Import | ドメイン間の不正なimportがないか |
| MEDIUM | リポジトリパターン | インターフェースがドメイン層、実装がインフラ層にあるか |
| MEDIUM | 集約境界 | 集約ルートが適切に定義されているか |
| MEDIUM | 値オブジェクト | 適切な値オブジェクトが定義されているか |
| LOW | Shared Kernel | 共有カーネルの使用が適切か |
| LOW | ファイル配置 | 各ファイルが適切なディレクトリに配置されているか |

### 3. Issue作成
- 検出した各問題をGitHub Issuesに登録
- タイトルには構造上の問題を具体的に示す

## 制約
- **1問題 = 1 Issue**: 複数の問題を1つのIssueにまとめない
- **具体的なパス参照**: 抽象的な指摘ではなく、具体的なディレクトリ・ファイルを示す
- **実装は行わない**: このスキルはレビューとissue作成のみ
- **既存issueと重複しない**: GitHub Issuesの既存課題を確認

## 出力形式

````markdown
# Issue: {問題のタイトル}

## Metadata

| Field | Value |
|-------|-------|
| **DDD Principle** | {違反している原則} |
| **Priority** | {CRITICAL/HIGH/MEDIUM/LOW} |
| **Layer** | {Domain/Application/Infrastructure/Presentation} |
| **Affected Path** | `{directory-or-file-path}` |

## Problem Description

{DDDの原則に照らした問題の説明}

### Current Structure

```
{現在のディレクトリ構造}
```

### Issues

1. {問題点1}
2. {問題点2}

## DDD Principle

{違反しているDDD原則の説明}

## Proposed Solution

{DDDに基づく修正方針}

### Recommended Structure

```
{推奨されるディレクトリ構造}
```

## Implementation Steps

1. [ ] ステップ1
2. [ ] ステップ2

## References

- docs/architecture.md
- DDD原則: {該当する原則名}
````

## DDDチェックポイント詳細

### 依存方向の原則
```text
Presentation → Application → Domain ← Infrastructure
                    ↓
               Domain (中心)
```
- ドメイン層は他のレイヤーに依存しない
- インフラ層はドメイン層のインターフェースに依存する（依存性逆転）

### 境界づけられたコンテキスト
- articles, notes, images, booksは独立したコンテキスト
- コンテキスト間の通信は明示的なインターフェース経由

### 集約パターン
- 集約ルートのみが外部からアクセス可能
- 集約内のエンティティは集約ルート経由でのみ操作

## 注意事項
- GitHub Issuesの既存課題と重複しないよう確認する
- CRITICALとHIGHの問題を優先的に検出する
- プロジェクト固有の設計判断は尊重する（docs/を参照）
