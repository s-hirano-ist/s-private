# Search パッケージ仕様書

## 1. 概要

RAGベースのベクトル検索システム。
取り込みCLIは s-contents リポジトリのコンテンツを Qdrant に索引化する。Web/API は検索候補を所有者のDBレコードに解決する。

## 2. データソース一覧

| ソース | glob パターン | Qdrant type | 備考 |
|--------|-------------|-------------|------|
| ノート | `markdown/note/**/*.md` | `markdown_note` | YAML frontmatter あり |
| 書籍メモ | `markdown/book/**/*.md` | `markdown_note` | YAML frontmatter あり |
| ブックマーク | `json/article/**/*.json` | `bookmark_json` | カテゴリ別JSON |
| 取得済み記事本文 | `raw/article/*.md` | `bookmark_json` | ハイブリッド版のオプション |

ingest設定: `packages/scripts/src/rag/ingest-config.ts`

## 3. 各データ形式の詳細

### 3.1 Markdown Note (`markdown/note/**/*.md`)

```markdown
---
heading: architecture
description: 建築とは?
draft: false
---

## セクション見出し
本文テキスト...
```

- `heading`: カテゴリ名 → `top_heading` に使用
- `draft: true` のファイルはスキップ
- H2/H3 で見出し分割

### 3.2 Markdown Book (`markdown/book/**/*.md`)

```markdown
---
heading: 書籍タイトル
description: 書籍の説明
draft: false
---

本文テキスト...

## セクション
...
```

- YAML frontmatter あり（notes と同一構造: `heading`, `description`, `draft`）
- `heading`: 書籍タイトル → `top_heading` に使用
- `draft: true` のファイルはスキップ
- H2/H3 で見出し分割

### 3.3 Article JSON (`json/article/**/*.json`)

```json
{
  "heading": "ai",
  "description": "AIについて",
  "body": [
    {
      "title": "記事タイトル",
      "url": "https://...",
      "ogImageUrl": "...",
      "ogTitle": "...",
      "ogDescription": "...",
      "quote": "引用テキスト"
    }
  ]
}
```

- `heading` → `top_heading` に使用
- 各 `body` 要素が1チャンク
- テキスト = `title + ogTitle(titleと異なる場合) + ogDescription + quote` を改行結合

## 4. チャンキング戦略

ソース: `packages/search/src/chunker.ts`

**Markdown系:**
1. frontmatter 解析（YAML簡易パーサー）
2. H1行（`# タイトル`）を除去（frontmatter の `description` と重複するため）
3. H2/H3 見出しで階層分割（`splitMarkdownByHeadings`）
4. 最初の H2/H3 前のコンテンツを「プリアンブル」セクションとしてキャプチャ
   - H2/H3 が存在しないファイルの場合、全コンテンツがプリアンブルになる
   - プリアンブルの `title` = `frontmatter.description ?? frontmatter.heading`
   - プリアンブルの `heading_path` = `[frontmatter.heading]`
5. 各セクションが `maxChunkLength`(2000文字) 超過時にパラグラフ分割
6. 通常セクションの `heading_path` = `[frontmatter.heading, ...見出し階層]`

**JSON系:**
- 各body要素 = 1チャンク（分割なし）
- `heading_path` = `[json.heading]`
- `--include-article-bodies` を指定した場合、記事URLに対応する保存済みMarkdownの `## Content` を追加する。見出しと段落を優先して最大600文字に分け、記事全体から最大12チャンクを採用する。記事メタデータのチャンクは常に残す。

**DB連携パーサー:**

`parseDbNote(noteId, title, markdown)`:
- DB上のnoteをMarkdownチャンカーで処理
- `doc_id` = `db:note:{noteId}`

`parseDbArticle(article)`:
- 引数: `{ id, title, url, ogTitle?, ogDescription?, quote?, categoryName }`
- DB上のarticleを1チャンクとして処理
- `doc_id` = `db:article:{id}`

## 5. ペイロード構造

チャンクと検索結果の項目は [config.ts](src/config.ts) の `QdrantPayload` と `SearchResult` を参照。ハイブリッド検索用の `search_text` は [保存時](src/qdrant-client.ts) に索引用ペイロードへ追加する。

## 6. Embedding

- 既定のモデルは `intfloat/multilingual-e5-small`（384次元、Cosine）。
- 本番とPreviewではQdrant Cloud Inferenceを使う。ローカルでは `LOCAL_DEV_MODE=true` かつVercel外・非productionの場合に `EMBEDDING_URL` のTEIを使用できる。
- ハイブリッド版の E5 入力には `query: ` または `passage: ` を付け、本文には文書タイトル・見出し・メタデータを添える。

## 7. ベクトルDB (Qdrant)

- コレクション名は `QDRANT_COLLECTION_NAME` で指定する。
- 共通のキーワード索引は `type`、`top_heading`、`content_type`。
- `QDRANT_SEARCH_PROFILE=legacy` は既存のデータ形式とベクトル検索を使う。
- `QDRANT_SEARCH_PROFILE=hybrid` は Qdrant 1.20 以降の多言語BM25用 `search_text` を索引に追加し、チャンクIDからUUIDを生成する。

**`deleteCollection(collectionName)`:**
- 指定名のコレクションを削除
- モデル変更等でコレクション移行後、旧コレクションの削除に使用

**`getCollectionStats()`:**
- コレクション統計取得（`pointsCount`, `status`）
- コレクション未作成時は `{ pointsCount: 0, status: "not_found" }` を返却

## 8. Ingestパイプライン

[Ingestの実装](src/ingest.ts) に入出力型、バッチサイズ、再試行間隔を定義する。[CLI](../scripts/src/rag/ingest.ts) がファイルを読み取り、チャンクを渡す。

- 変更検出は `content_hash` を使う。`force: true` で全チャンクを再処理する。ハイブリッド版では検索用メタデータとモデルも変更検出に含める。
- 全入力の解析と変更の投入が成功した後に、孤立チャンクを削除する。

## 9. 検索フロー

ハイブリッド版はE5ベクトル検索と多言語BM25に同一の条件（`type`、`top_heading`、`content_type`）を適用し、RRFで統合する。結果を記事URL、書籍ファイル名、ノートのルート見出しでまとめ、文書ごとに最上位チャンクを返す。Web/APIは所有者のレコードを解決してから結果件数を制限する。

コレクションの投入、精度比較、切り替えの手順は [Qdrant 検索精度の評価と切り替え](../../docs/search-relevance.md) を参照。

## 参照ファイル

- `packages/search/src/config.ts` - 設定・型定義
- `packages/search/src/chunker.ts` - チャンキングロジック
- `packages/search/src/qdrant-client.ts` - Qdrant操作
- `packages/search/src/ingest.ts` - Ingestコアロジック
- `packages/scripts/src/rag/ingest.ts` - Ingest CLIエントリポイント
- `packages/scripts/src/rag/ingest-config.ts` - globパターン設定
- `packages/scripts/src/rag/delete-collection.ts` - コレクション削除CLIスクリプト
