# Performance Profiling

React Compiler (`reactCompiler: true`) が有効な環境で、コンポーネントレベルのレンダリングコストを計測するためのツールとワークフロー。

## ProfilerWrapper

`@/components/common/dev/profiler-wrapper` が提供する開発専用の `<Profiler>` ラッパー。

引数と既定値は [ProfilerWrapper の実装](../apps/web/src/components/common/dev/profiler-wrapper.tsx) を参照。

### Production での挙動

`enabled` が `false` の場合は `<Profiler>` を描画せず、`children` を返す。本番で計測を無効にする例は [BaseCardStackWrapper](../apps/web/src/components/common/layouts/cards/base-card-stack.tsx) を参照。

### 使用例

```tsx
import { ProfilerWrapper } from "@/components/common/dev/profiler-wrapper";

<ProfilerWrapper id="MyComponent" threshold={10}>
  <MyComponent />
</ProfilerWrapper>
```

### 適用済みコンポーネント

| コンポーネント | ID | ファイル |
|----------------|-----|---------|
| `BaseCardStackWrapper` | `BaseCardStack` | `apps/web/src/components/common/layouts/cards/base-card-stack.tsx` |

## ベンチマークコマンド

```bash
# packages 内のベンチマーク（Node 環境）
pnpm bench

# コンポーネントベンチマーク（happy-dom 環境）
pnpm bench:components

# 全ベンチマーク実行
pnpm bench:all
```

## ブラウザでのプロファイリング

### Chrome DevTools

1. `pnpm dev` で開発サーバー起動
2. Chrome DevTools → Performance タブ → Record
3. 対象ページで操作を実行
4. Recording 停止後、Timings セクションで React のレンダリングを確認

### React DevTools Profiler

1. React DevTools 拡張をインストール
2. Profiler タブ → Start profiling
3. 操作実行後 Stop
4. Flamegraph / Ranked で各コンポーネントの render 時間を確認

## React Compiler 比較

`apps/web/next.config.mjs` で `reactCompiler` を一時的に無効化して比較可能：

```js
// apps/web/next.config.mjs
const nextConfig = {
  reactCompiler: false, // 一時的に無効化
  // ...
};
```

### 注意事項

- Vitest の happy-dom 環境では React Compiler は適用されない（babel transform が走らないため）
- 正確な React Compiler 有効/無効の比較はブラウザ上の DevTools Profiler で行うこと
- ベンチマーク結果はコンポーネントの相対的なコストの把握に使用する
