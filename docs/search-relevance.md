# Qdrant 検索精度の評価と切り替え

Qdrant 1.20 以降で `QDRANT_SEARCH_PROFILE=hybrid` を指定すると、E5 のベクトル検索と多言語 BM25 を RRF で統合する。同じ記事 URL、書籍、ノートから複数のチャンクが見つかっても、上位の1件を返す。`legacy` は現在のデータ形式を使用する。

## ローカルで比較する

`pnpm install` と `pnpm packages:build` を実行し、ローカルの Qdrant と TEI を起動する。`CONTENTS` は `s-contents` checkout の絶対パスとする。データ量や索引方式ごとの差を測るため、それぞれ異なる未使用のコレクション名を指定する。

```sh
export CONTENTS=/path/to/s-contents
export LOCAL_DEV_MODE=true NODE_ENV=development VERCEL=0
export QDRANT_URL=http://127.0.0.1:6333 QDRANT_API_KEY=
export EMBEDDING_URL=http://127.0.0.1:3001
export EMBEDDING_MODEL=intfloat/multilingual-e5-small EMBEDDING_VECTOR_SIZE=384

QDRANT_SEARCH_PROFILE=legacy QDRANT_COLLECTION_NAME=search_eval_legacy \
  /usr/bin/time -p node packages/scripts/dist/rag/ingest.js --source "$CONTENTS"
QDRANT_SEARCH_PROFILE=hybrid QDRANT_COLLECTION_NAME=search_eval_metadata \
  /usr/bin/time -p node packages/scripts/dist/rag/ingest.js --source "$CONTENTS"
QDRANT_SEARCH_PROFILE=hybrid QDRANT_COLLECTION_NAME=search_eval_bodies \
  /usr/bin/time -p node packages/scripts/dist/rag/ingest.js --source "$CONTENTS" \
    --include-article-bodies
```

`--dry-run` を付けると解析件数を確認できる。本文あり版はリンク一覧と照合できた `raw/article` の `## Content` を取り込み、追加のネットワーク取得は行わない。

ローカルに評価用 JSON を作る。30件以上を目安に、固有名詞、識別子、言い換え、記事本文にしかない語を含める。`relevant` は確認した文書のキーを配列で指定する。記事は `articles:<URL>`、書籍は `books:<ファイル名から .md を除いた値>`、ノートは `notes:<frontmatter の heading>` とする。

```json
[
  {
    "kind": "proper-name",
    "query": "サンプル著者名",
    "relevant": ["books:9780000000000"]
  }
]
```

3つのコレクションで次のコマンドを実行する。それぞれのプロファイルとコレクション名は取り込み時と揃える。クエリと正解データは手元で管理する。

```sh
QDRANT_SEARCH_PROFILE=hybrid QDRANT_COLLECTION_NAME=search_eval_bodies \
  node packages/scripts/dist/rag/search.js --evaluate /path/to/judgments.json
```

結果には文書単位の Recall@10、MRR@10、nDCG@10、ウォームアップ後3回の p95、投入ポイント数が出る。取り込み時の経過時間と、ローカル Qdrant のストレージにある各コレクションディレクトリの `du -sk` も記録する。本文あり版は、本文クエリの Recall@10 が上がり、全体の nDCG@10 と固有名詞の MRR@10 が下がらず、全体の p95 が本文なし版の1.25倍以内なら採用する。

## Preview と本番の準備

1. 対象の Qdrant Cloud クラスターが 1.20 以降で、Cloud Inference が有効であることを確認する。新しいコレクション名を決め、`QDRANT_SEARCH_PROFILE=hybrid`、`QDRANT_COLLECTION_NAME`、`QDRANT_URL`、`QDRANT_API_KEY`、モデル・次元数を投入ジョブに設定する。ローカル TEI 用の設定は使わない。
2. 現行の `s-contents` リビジョンを指定して `rag-ingest --source "$CONTENTS"` を実行する。評価基準を満たした場合は `--include-article-bodies` も指定する。差分投入時も同じフラグを渡す。省くと既存の本文チャンクは取り込み元から削除された扱いになる。
3. Preview バックエンドを新コレクション名と `QDRANT_SEARCH_PROFILE=hybrid` で設定し直す。記事 URL、書籍・ノート、絞り込み、所有者のレコードへの解決、期待する件数と応答時間を確認する。
4. 本番を切り替える場合は公開済みの新しい `s-scripts` を `s-contents` の取り込みワークフローに指定し、投入時のコレクション名・プロファイル・本文フラグを揃える。バックエンドにも同じコレクション名とプロファイルを設定して再デプロイする。
5. 切り戻す場合はバックエンドと投入ジョブを旧コレクション名・`legacy` に戻し、本文フラグを外す。旧コレクションは切り戻し検証が済むまで保持する。
