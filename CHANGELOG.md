# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

## [4.19.1](https://github.com/s-hirano-ist/s-private/compare/s-private-v4.19.0...s-private-v4.19.1) (2026-12-29)


### Bug Fixes

* **ci:** restore frozen installs for Renovate npm updates ([4ea2a67](https://github.com/s-hirano-ist/s-private/commit/4ea2a674f1421e6e538504ab17376dc40872422d))
* **deps:** update pnpm patches and migrate Zod validation options ([d19bb39](https://github.com/s-hirano-ist/s-private/commit/d19bb39d7ce676cf1f3f42866ab707dae4debd39))
* **deps:** update three audited dependencies and adapt iterm2-version to plist 5 ([0994dcc](https://github.com/s-hirano-ist/s-private/commit/0994dcc03ef485c728f43f9efc2f8aa3ca82b119))
* **renovate:** keep Prisma on v7 for CockroachDB ([bd3c2e6](https://github.com/s-hirano-ist/s-private/commit/bd3c2e698fd1d067719c976433516841e9a0b4e9))
* **renovate:** npm のロックファイルを PR 作成前に検証する ([b6be09c](https://github.com/s-hirano-ist/s-private/commit/b6be09c03ecd70a692892a988ce0a2a666ba62fd))
* **renovate:** validate npm lockfiles before opening PRs ([e42ab06](https://github.com/s-hirano-ist/s-private/commit/e42ab062ac5f746cc0126cdc926e1364ef42f762))
* **rss:** report lost refresh leases as skipped ([f759332](https://github.com/s-hirano-ist/s-private/commit/f7593327d3b48f0c5563549fed033480374d31c4))


### Documentation

* align local skills and specs with implementation ([4ca6dba](https://github.com/s-hirano-ist/s-private/commit/4ca6dba7baaadb7079c51c7069c9063104dcbd07))
* **application:** drop obsolete batch factory example ([64f9d97](https://github.com/s-hirano-ist/s-private/commit/64f9d97a2ca6ad8f652d95fe6c4eb4abe5248c17))
* **application:** pin media lease loss between uploads ([60e475b](https://github.com/s-hirano-ist/s-private/commit/60e475b974885ebb91144c701fafdd822466b63b))
* close resolved issues when pull requests merge ([9ef3205](https://github.com/s-hirano-ist/s-private/commit/9ef320562821cd81fc3e88c9fcb331d7a3a84dac))
* **codex:** explain pstack PR monitoring setup ([16bec1c](https://github.com/s-hirano-ist/s-private/commit/16bec1c14bda50ae6cb81e62f40cfb937262029c))
* collect coverage from shared package source ([55f1f24](https://github.com/s-hirano-ist/s-private/commit/55f1f248859a5365109c614df024d05cfc5f5751))
* collect coverage from shared package source ([199f589](https://github.com/s-hirano-ist/s-private/commit/199f5892130d5d3ea352be64490679f9778c0245))
* **content:** verify filters and counts in the standard backend suite ([0859d39](https://github.com/s-hirano-ist/s-private/commit/0859d39be5e039d1e348ed24d5ff5445092208e9))
* **content:** 一覧と件数の絞り込みと所有者分離を検証 ([8142b73](https://github.com/s-hirano-ist/s-private/commit/8142b73d239c2343d838a2fb438333b5d293b527))
* **infrastructure:** pin batch status update behavior ([4e8ff5e](https://github.com/s-hirano-ist/s-private/commit/4e8ff5ee60ea4917e45681bd43379099f387ed67))
* point cache and form guidance to current sources ([d955f1f](https://github.com/s-hirano-ist/s-private/commit/d955f1f339fa457a4cdd796f7ec921d17ab6ae50))
* reference executable and generated sources ([01fdef2](https://github.com/s-hirano-ist/s-private/commit/01fdef2448005367a2101a08da9e76e435f8fed7))
* **scripts:** pin reset and revert command behavior ([d9c4d42](https://github.com/s-hirano-ist/s-private/commit/d9c4d4245ec5b9955ce90e0423410ce3aa62ba43))
* **web:** pin ImageStack lightbox behavior ([75fe777](https://github.com/s-hirano-ist/s-private/commit/75fe77789d92c7705098cd59920e447e5585242c))


### Maintenance

* **application:** share leased media variant uploads ([18787ac](https://github.com/s-hirano-ist/s-private/commit/18787ac5e7e3669e96e535690652fd2f00c6534c))
* **codex:** add pstack to project marketplace ([1d27b80](https://github.com/s-hirano-ist/s-private/commit/1d27b801db8d8745b6d2ccdd788ea6dedec5810c))
* **codex:** pstack をプロジェクトの Plugins に追加 ([5231de2](https://github.com/s-hirano-ist/s-private/commit/5231de2238410b04e5beeefa8303917fc0dd25c3))
* **codex:** pstack をプロジェクト作業に必須化 ([6f42fa4](https://github.com/s-hirano-ist/s-private/commit/6f42fa49cf33aa06e9d97ebc61daffbe562df557))
* **codex:** require the pstack workflow ([e0f0d41](https://github.com/s-hirano-ist/s-private/commit/e0f0d418c3ef0e90f349e26b545567a7aa087ca9))
* **content:** ContentQueryRepository で一覧と件数の条件を共通化 ([99e7925](https://github.com/s-hirano-ist/s-private/commit/99e7925f4d090f0b352053b34abed84551032f3c))
* **content:** ContentQueryRepository で一覧と件数の絞り込みを共通化 ([d2f30e1](https://github.com/s-hirano-ist/s-private/commit/d2f30e1b8eedff9d4d42ef1e34b5212b1a0ad2d8))
* **deps:** update dependency jdx/mise to v2026.12.14 ([ecb1a66](https://github.com/s-hirano-ist/s-private/commit/ecb1a665f52f95722e6126b16b576f4c839c2a94))
* **deps:** update dependency jdx/mise to v2026.12.15 ([464b845](https://github.com/s-hirano-ist/s-private/commit/464b84571a7436524a9b2720c86d9d970cd36893))
* **deps:** update dependency jdx/mise to v2026.12.18 ([5721a7c](https://github.com/s-hirano-ist/s-private/commit/5721a7c899b3f25e425ddf5304aa25d499e31774))
* **deps:** update dependency jdx/mise to v2026.12.18 ([d88e1ca](https://github.com/s-hirano-ist/s-private/commit/d88e1caab8fe7466ed274944e997a07e15b0091e))
* **deps:** update dependency rumdl to v0.4.4 ([04b3cae](https://github.com/s-hirano-ist/s-private/commit/04b3caeecbd4908b92cf09dfca96b5a0ffd7b307))
* **deps:** update github actions dependencies ([a77774c](https://github.com/s-hirano-ist/s-private/commit/a77774c1beb462b17cdc6748cea88daf9ae5e8a4))
* **deps:** update github actions dependencies ([61aebe6](https://github.com/s-hirano-ist/s-private/commit/61aebe651c67fae2fc869ad17134fd2b887e698d))
* **deps:** update github actions dependencies ([f91eecd](https://github.com/s-hirano-ist/s-private/commit/f91eecddb80c6363aa8f7a3b21cd2968bf19bc3e))
* **deps:** update npm dependencies ([37ce1ad](https://github.com/s-hirano-ist/s-private/commit/37ce1ad89ca3e983f20990aad1b2906c4619a150))
* **deps:** update npm dependencies ([1fc8795](https://github.com/s-hirano-ist/s-private/commit/1fc87959fc8ba31faabd524bc7764ad1a5ec9ed5))
* **deps:** update tooling dependencies ([a761856](https://github.com/s-hirano-ist/s-private/commit/a761856947954f96ef03fdb367382288b370e2ca))
* **infrastructure:** share batch status transitions ([33bc209](https://github.com/s-hirano-ist/s-private/commit/33bc2090d48585e97a1e67f9ba380c3d5881e3f0))
* **knip:** register the pstack prompt hook ([f53ab03](https://github.com/s-hirano-ist/s-private/commit/f53ab0304f73f724cde81b613cef7ae7b1e72c31))
* remove redundant agent and media prose ([1634de7](https://github.com/s-hirano-ist/s-private/commit/1634de71ff99e2185c61df740f38e6d658f64314))
* **rss:** separate query and command dependencies ([3a21e52](https://github.com/s-hirano-ist/s-private/commit/3a21e524b5beb4949167c85b8421fdf414e6aa48))
* **scripts:** share reset and revert command lifecycle ([5f2c4ed](https://github.com/s-hirano-ist/s-private/commit/5f2c4ed0d95bd4b2f2790b45f39ed1f5493dbfab))
* **web:** share ImageStack lightbox lifecycle ([0397dc5](https://github.com/s-hirano-ist/s-private/commit/0397dc597805dfbf60fde609b75d2c5bfedb795b))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @s-hirano-ist/s-ui bumped to 3.0.9

## [4.19.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v4.18.4...s-private-v4.19.0) (2026-12-19)


### Features

* **observability:** measure latency of content reads ([9b5cefc](https://github.com/s-hirano-ist/s-private/commit/9b5cefc20626b7889f694ece4e22061534abb7b6))


### Bug Fixes

* **backend:** resolve Node types in Vercel compiler projects ([70fda77](https://github.com/s-hirano-ist/s-private/commit/70fda779f226342a8455e9638c380b6218690a7f))
* **ci:** regenerate the Renovate npm lockfile ([8b5959a](https://github.com/s-hirano-ist/s-private/commit/8b5959a33c109072407a58e42808f97fc44182e1))
* **observability:** preserve pg callback return semantics ([137d6f7](https://github.com/s-hirano-ist/s-private/commit/137d6f7242c91d15c68cea7da01cab2f9a5d94d4))
* **rss:** report upstream 403 responses as warnings ([f86c719](https://github.com/s-hirano-ist/s-private/commit/f86c719e82496aeb1fad30bdd2cfe7da00d87eb8))


### Documentation

* **observability:** cover pg acquisition outcomes ([4c33344](https://github.com/s-hirano-ist/s-private/commit/4c33344a04d850dd5270375b64214ec47ae49121))
* **ui:** cover native Tailwind class migration ([79dcbad](https://github.com/s-hirano-ist/s-private/commit/79dcbad5a21e4f531030547885803ed3a32d8d1f))


### Maintenance

* **backend:** run Vercel functions in Singapore ([fe0ab2f](https://github.com/s-hirano-ist/s-private/commit/fe0ab2ff9b6d7312f2fbb743c174d337ccaaf6e3))
* **deps:** migrate tooling to TypeScript 7.1 ([3972461](https://github.com/s-hirano-ist/s-private/commit/397246109d275e998f5dd1a45b94f465abfeddee))
* **deps:** update dependency apple/swift-http-types to v1.9.0 ([247b975](https://github.com/s-hirano-ist/s-private/commit/247b975fd6cd8078032333adb2256a811a70ae73))
* **deps:** update github actions dependencies ([c63d1f5](https://github.com/s-hirano-ist/s-private/commit/c63d1f56abc937965905561120b1a1775d3353c8))
* **deps:** update npm dependencies ([0ae3b8e](https://github.com/s-hirano-ist/s-private/commit/0ae3b8e2ceb81c7402f962417f8fed3fa1b2f1f6))
* **deps:** update npm dependencies ([c387019](https://github.com/s-hirano-ist/s-private/commit/c3870190136591c1c7b4dbc0f7151b79ee0d4c8e))
* **deps:** update tooling dependencies ([71ea2d2](https://github.com/s-hirano-ist/s-private/commit/71ea2d215538e4ba2e099e7bce3a9ed20584b522))
* **pnpm:** remove deprecated catalog pruning setting ([96c9657](https://github.com/s-hirano-ist/s-private/commit/96c965722e7bee718e2479068eccfeb68c4133b7))
* **pnpm:** 非推奨のカタログ自動削除設定を外す ([fd8e425](https://github.com/s-hirano-ist/s-private/commit/fd8e42504229afbf99f3710857ed8346e09c37ef))
* **renovate:** allow TypeScript updates beyond 7.1 ([d066afe](https://github.com/s-hirano-ist/s-private/commit/d066afe911b0aeeb50b4acbf8d1c52bbf760af77))
* **renovate:** TypeScript 7.1 の更新制限を外す ([8a83df1](https://github.com/s-hirano-ist/s-private/commit/8a83df124a4c43dd3bd46f7c6471ae66799563cd))
* 記事・RSSの遅延を計測しバックエンドをシンガポールへ移す ([2c9f2da](https://github.com/s-hirano-ist/s-private/commit/2c9f2daf6771ab9736ffe397134a7fce629c5fcc))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @s-hirano-ist/s-ui bumped to 3.0.8

## [4.18.4](https://github.com/s-hirano-ist/s-private/compare/s-private-v4.18.3...s-private-v4.18.4) (2026-12-14)


### Bug Fixes

* **deps:** remove legacy OpenTelemetry trace SDK ([4bf0e3d](https://github.com/s-hirano-ist/s-private/commit/4bf0e3d8f6360efd931f59e41f1ba752b95421d6))
* recover from Sentry runtime errors ([f1ebf71](https://github.com/s-hirano-ist/s-private/commit/f1ebf71531c625d605a727b2b17bc6ccd4258358))
* **rss:** show confirmed star changes before list refresh ([f051df2](https://github.com/s-hirano-ist/s-private/commit/f051df2172ef5c14483a7c3f162deb54fc1b6380))


### Maintenance

* **deps:** update npm dependencies ([ac642d7](https://github.com/s-hirano-ist/s-private/commit/ac642d7a0fdf5e2fe4b5d2fbc44a0303f985e86c))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @s-hirano-ist/s-ui bumped to 3.0.7

## [4.18.3](https://github.com/s-hirano-ist/s-private/compare/s-private-v4.18.2...s-private-v4.18.3) (2026-12-13)


### Maintenance

* **ci:** Actions lockfile の検証を共通化 ([76cd2ec](https://github.com/s-hirano-ist/s-private/commit/76cd2ecfe2bb9aee630477acc56fabdf5ac0f838))
* **ci:** pnpm 検査・Pages・更新処理を共通化 ([80867c4](https://github.com/s-hirano-ist/s-private/commit/80867c4b8ea23c42cafc45b4cd4b15f75f334919))
* **ci:** reuse Actions lockfile verification ([1a896c0](https://github.com/s-hirano-ist/s-private/commit/1a896c071bafcae113509a7f92e4d5768da1bbeb))
* **ci:** use shared pnpm workflows and actions ([cec7320](https://github.com/s-hirano-ist/s-private/commit/cec7320ecc28bcb47088be24a0ab60d998e068fb))

## [4.18.2](https://github.com/s-hirano-ist/s-private/compare/s-private-v4.18.1...s-private-v4.18.2) (2026-12-13)


### Maintenance

* **ci:** reuse the shared dependency audit ([d8b8183](https://github.com/s-hirano-ist/s-private/commit/d8b8183083ebdc63eb49cb0ae00ab4b558f73e81))
* **ci:** 依存監査を共通ワークフローへ移行 ([90a6f91](https://github.com/s-hirano-ist/s-private/commit/90a6f91f1cef0ad7dd857873e0d738fb811ff1ca))

## [4.18.1](https://github.com/s-hirano-ist/s-private/compare/s-private-v4.18.0...s-private-v4.18.1) (2026-12-13)


### Maintenance

* **web:** configure the Memdex Workers custom domain ([c4e6cac](https://github.com/s-hirano-ist/s-private/commit/c4e6cac2a4f25895cc0e2f5ab83943b5c60e5f0f))

## [4.18.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v4.17.2...s-private-v4.18.0) (2026-12-13)


### Features

* **backend:** allow the production Memdex web origin ([6c583b4](https://github.com/s-hirano-ist/s-private/commit/6c583b44faef0fe893fc64943b4bd6a06221d00a))
* **search:** improve iOS and Qdrant relevance ([df1107d](https://github.com/s-hirano-ist/s-private/commit/df1107de7f67494b7d6598c881c2efa57eaf381a))
* **web:** support local Cloudflare Workers builds ([28e7883](https://github.com/s-hirano-ist/s-private/commit/28e788324a91a0f2a54a15b34f0b7b42a150f07c))


### Bug Fixes

* **web:** remediate Workers dependency audit findings ([9b939b1](https://github.com/s-hirano-ist/s-private/commit/9b939b1e200401784856936c3a8a30179bf1f2bd))


### Maintenance

* **ios:** bound and retry simulator UI tests ([460c0f3](https://github.com/s-hirano-ist/s-private/commit/460c0f33357350d2fdde4075475880cc1e53e221))

## [4.17.2](https://github.com/s-hirano-ist/s-private/compare/s-private-v4.17.1...s-private-v4.17.2) (2026-12-13)


### Bug Fixes

* **ci:** stabilize Renovate updates and iOS swipe tests ([22f45bb](https://github.com/s-hirano-ist/s-private/commit/22f45bbd27368bd0f224deae475c45a4f9a1e8b8))
* **deps:** resolve dependency audit findings ([bf35cbb](https://github.com/s-hirano-ist/s-private/commit/bf35cbb2bdb5776c355d6e09b447e3f89a30f830))
* **navigation:** rename reading tab to articles ([e4f42f6](https://github.com/s-hirano-ist/s-private/commit/e4f42f674dc41808f9145b464a3110ccd0ca60d3))


### Documentation

* **ios:** stabilize RSS error accessory checks ([4ef0969](https://github.com/s-hirano-ist/s-private/commit/4ef09693d560e0ce54a9ff63bbdb3b7616c4a736))


### Maintenance

* **deps:** update dependency jdx/mise to v2026.12.7 ([c947c05](https://github.com/s-hirano-ist/s-private/commit/c947c0530b72ad481252f148f816521e90356cae))
* **deps:** update dependency jdx/mise to v2026.12.7 ([6faff6a](https://github.com/s-hirano-ist/s-private/commit/6faff6a9aa1132fdeb29a66f5d09474d06822858))
* **deps:** update dependency rumdl to v0.4.2 ([a5c5527](https://github.com/s-hirano-ist/s-private/commit/a5c55272ba71459a410981e2102e4787fcb77c66))
* **deps:** update dependency rumdl to v0.4.2 ([9723c32](https://github.com/s-hirano-ist/s-private/commit/9723c3267e0de1ebd7f64351b36ed7826403c1ac))
* **deps:** update npm dependencies ([62eed4a](https://github.com/s-hirano-ist/s-private/commit/62eed4a68128ef739cab2efa48ff8029c0f77bd8))
* report dependency audits on pull requests ([71c7fe6](https://github.com/s-hirano-ist/s-private/commit/71c7fe60d2d25aba2091a610fc905ebecf67537e))
* report deprecation scan outages without blocking ([29815a8](https://github.com/s-hirano-ist/s-private/commit/29815a87823f93e09ee68313346cdf5b146c30e5))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @s-hirano-ist/s-ui bumped to 3.0.6

## [4.17.1](https://github.com/s-hirano-ist/s-private/compare/s-private-v4.17.0...s-private-v4.17.1) (2026-12-11)


### Bug Fixes

* **backend:** retain route templates with Hono 5 ([2b47c52](https://github.com/s-hirano-ist/s-private/commit/2b47c52e8a280f1edeeb4a02cd48f95ac0d46f4c))
* **ios:** handle simulator delays in layout CI ([e4eea09](https://github.com/s-hirano-ist/s-private/commit/e4eea09c78408b3df1491155ba0e14dcda4adc62))
* **ios:** mark RSS articles as read in one request ([ce858df](https://github.com/s-hirano-ist/s-private/commit/ce858df2b820fa217add24fe9420c5511ca034fb))
* **ios:** mark RSS articles as read in one request ([c1899e7](https://github.com/s-hirano-ist/s-private/commit/c1899e760b514dc9325e56cc884a3d6a6d923904))
* **ios:** stabilize UI tests on CI ([eb54adc](https://github.com/s-hirano-ist/s-private/commit/eb54adcaf6eac64ed174574ad772f422974be6ba))

## [4.17.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v4.16.0...s-private-v4.17.0) (2026-12-09)


### Features

* **ios:** add four widget counters with countdowns ([558d735](https://github.com/s-hirano-ist/s-private/commit/558d735f2391876fd880f3e6f09bde342911a224))
* unify RSS and article navigation ([610ae02](https://github.com/s-hirano-ist/s-private/commit/610ae023ebbceb22a3b5b6f13a1bae84c8738534))


### Bug Fixes

* **ci:** keep Prisma and cross-spawn overrides compatible ([300b5bd](https://github.com/s-hirano-ist/s-private/commit/300b5bd457e09dda17cbfb685bd99065d6b43db7))
* **ci:** restore compatibility after npm dependency updates ([acba371](https://github.com/s-hirano-ist/s-private/commit/acba37194a67644714574779ae4225a38c3d3d7d))
* **ci:** stabilize and report browser test runs ([59dceac](https://github.com/s-hirano-ist/s-private/commit/59dceacff4fd7ee92533106d158e5747fe99630b))
* **ios:** wait for typed values on slow CI simulators ([5a8753e](https://github.com/s-hirano-ist/s-private/commit/5a8753e6784c6a851230c42168d622bdc45f52cc))


### Maintenance

* **deps:** update github actions dependencies ([546d372](https://github.com/s-hirano-ist/s-private/commit/546d372ec552a09881b48337338cf316c374174f))
* **deps:** update github actions dependencies ([fe9562d](https://github.com/s-hirano-ist/s-private/commit/fe9562d7209b2629af5cfc438b00587dd7a7b2ec))
* **deps:** update github actions dependencies ([05abb3b](https://github.com/s-hirano-ist/s-private/commit/05abb3bfd376fcabde5b070c0ba3a32b147f739c))
* **deps:** update github actions dependencies ([c697951](https://github.com/s-hirano-ist/s-private/commit/c697951051c60949bfe449cbb089e0878fbc80e7))
* **deps:** update npm dependencies ([e46d6ff](https://github.com/s-hirano-ist/s-private/commit/e46d6fff3385ac0da56efdbfe94298ec7aef2ce5))
* **deps:** update npm dependencies ([a7b95dd](https://github.com/s-hirano-ist/s-private/commit/a7b95dd3217693357b50647f76681e733adbf564))
* **deps:** update tooling dependencies ([8f2da47](https://github.com/s-hirano-ist/s-private/commit/8f2da479d3914073a1962b3aa672f387712433db))
* **ios:** balance UI test groups by runtime ([dca86f4](https://github.com/s-hirano-ist/s-private/commit/dca86f4075deb4b24bd7f45975c779a3565b661d))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @s-hirano-ist/s-ui bumped to 3.0.5

## [4.16.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v4.15.0...s-private-v4.16.0) (2026-12-05)


### Features

* **ios:** show anniversary day counts in the dashboard widget ([4a0751e](https://github.com/s-hirano-ist/s-private/commit/4a0751e777de5b9b8874aecb33ec6000672b148c))
* **rss:** add article sorting to web and iOS ([dc7ce78](https://github.com/s-hirano-ist/s-private/commit/dc7ce7850b0b18f4b0f8bce08657cd66193e329e))


### Bug Fixes

* **ios:** shorten English anniversary widget labels ([e5d3391](https://github.com/s-hirano-ist/s-private/commit/e5d33911e015a6854e2c254745a1e96e4f48dda0))


### Documentation

* **ios:** stabilize UI checks and require passing CI ([da4b3c7](https://github.com/s-hirano-ist/s-private/commit/da4b3c7ff169e00f0f4efe0df13bc80698ef8a48))

## [4.15.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v4.14.0...s-private-v4.15.0) (2026-12-05)


### Features

* **harness:** add application security review skill ([ee2f0ae](https://github.com/s-hirano-ist/s-private/commit/ee2f0ae7bdb0225eb8ec82ca523676c690a463c0))
* **ios:** add Memdex dashboard widget ([cfd8b9b](https://github.com/s-hirano-ist/s-private/commit/cfd8b9be2e34929f40cf3e0e83e96670aa26b5b2))


### Bug Fixes

* **ci:** restore TypeDoc and cover security boundaries ([7154ee0](https://github.com/s-hirano-ist/s-private/commit/7154ee0c7a9c27e9fbc92fe2e233e4896fd5de22))
* **ios:** isolate article and image pagination tests ([1f2402c](https://github.com/s-hirano-ist/s-private/commit/1f2402c443a638fb81c47ed2a36d87fa06b7062d))
* **ios:** recover missing unread RSS from cache ([8cadf66](https://github.com/s-hirano-ist/s-private/commit/8cadf66483b4aa06ad37c2e334405432b2370f2a))
* **ios:** recover RSS sync when returning to foreground ([8534921](https://github.com/s-hirano-ist/s-private/commit/853492174a78bd3f098ad9d646a52ea0d00ef32f))
* **ios:** show unread RSS during cache recovery ([5b28e90](https://github.com/s-hirano-ist/s-private/commit/5b28e90bb13de4aa7d507b4e6a9b710b5fb6d211))
* **ios:** stack RSS reader row actions ([17be884](https://github.com/s-hirano-ist/s-private/commit/17be884973350fc67c65d050c3faafffee553ee8))
* **ios:** surface RSS arrivals during sync ([ebbfc5d](https://github.com/s-hirano-ist/s-private/commit/ebbfc5d00d10cbaa3d0a7b10962dfbeba3f85bef))
* **ios:** sync RSS changes and restore infinite scrolling ([cead807](https://github.com/s-hirano-ist/s-private/commit/cead80773f2e5407a52a40a46d2a3ec69b7a9a1b))
* **ios:** wait for UI state in RSS and article tests ([18e698e](https://github.com/s-hirano-ist/s-private/commit/18e698e1fdad645fb81fc03bc1bfcd33842723e4))
* **security:** address application audit findings ([0ebe0f2](https://github.com/s-hirano-ist/s-private/commit/0ebe0f23e4d98d3428360ebf9f4e67f2d021a385))
* **security:** harden request boundaries and update vulnerable dependencies ([68a8548](https://github.com/s-hirano-ist/s-private/commit/68a8548dac8a5cfce7f9115ffb20ca6d7383565d))


### Documentation

* cover dashboard widget persistence in CI ([6419fbf](https://github.com/s-hirano-ist/s-private/commit/6419fbf0f97ee8fae12ee8c4974573efe88ecc7f))
* **ios:** wait for keyboard before typing article search ([9482055](https://github.com/s-hirano-ist/s-private/commit/9482055a2277e7b35361edd06a1faefc890d51c7))
* **rss:** cover cursor sync and journal retention ([2c89dfe](https://github.com/s-hirano-ist/s-private/commit/2c89dfe88446b1f17093a4a925e2e8fcf045194b))

## [4.14.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v4.13.0...s-private-v4.14.0) (2026-11-30)


### Features

* **ios:** add saved RSS search and Siri filtering ([7969277](https://github.com/s-hirano-ist/s-private/commit/79692775a50efbe2e30f1be39c7898b28a4b5c1f))
* **ios:** align RSS and article search toolbars ([c194f1b](https://github.com/s-hirano-ist/s-private/commit/c194f1b6d851d90e56a3a4ddcaeaa125230fd7b3))
* **ios:** collapse RSS header search while scrolling ([388c5cd](https://github.com/s-hirano-ist/s-private/commit/388c5cdf19d3046f566feb6d5ec2d1fd50cde51b))
* **ios:** combine RSS search and filters ([93fb832](https://github.com/s-hirano-ist/s-private/commit/93fb8326df83a7dfafece44649fb92a4e549882e))
* **ios:** expand RSS search from grouped toolbar ([f832354](https://github.com/s-hirano-ist/s-private/commit/f832354f25eda7bff350a8d258b9f4b85f523362))
* **ios:** refresh the sign-in screen ([4dda562](https://github.com/s-hirano-ist/s-private/commit/4dda5626d2549bc51236bae1c6f6ab6448caff43))
* **ios:** 保存済みRSSの検索・カテゴリ絞り込みとSiri連携 ([ff262b6](https://github.com/s-hirano-ist/s-private/commit/ff262b6df77731fcd68e83b536c793a0f1259640))


### Bug Fixes

* **ci:** align Vitest runners and use the declared Oxlint CLI ([e839cd6](https://github.com/s-hirano-ist/s-private/commit/e839cd67e6ae9bba0107ca2cb082d5bd33abc0a0))
* **ios:** align list header controls across tabs ([6ad5a04](https://github.com/s-hirano-ist/s-private/commit/6ad5a04740095f3bc6b9f638eac12462816f8cf8))
* **ios:** align settings section margins ([1f9ce2f](https://github.com/s-hirano-ist/s-private/commit/1f9ce2f8fda21da3986dff3b2bf88f3e487627d5))
* **ios:** follow the tab bar with RSS errors ([981c2e0](https://github.com/s-hirano-ist/s-private/commit/981c2e0787818382b9a666f3aca9ffaf22b623f5))
* **ios:** follow the tab bar with RSS sync status ([b03dd51](https://github.com/s-hirano-ist/s-private/commit/b03dd519421137a16a88b113faa4f5dd00872066))
* **ios:** improve list layout and automatic pagination ([8820e84](https://github.com/s-hirano-ist/s-private/commit/8820e84d1e4b31726032f028b820dbbf0cc7bd8a))
* **ios:** make RSS refresh quiet and skip unchanged copies ([e90e450](https://github.com/s-hirano-ist/s-private/commit/e90e450c3d0566d41db7e049d1acf47aa4f095aa))
* **ios:** preserve RSS settings navigation ([adea23d](https://github.com/s-hirano-ist/s-private/commit/adea23d42c9523a25458647fa18243c23686193a))
* **ios:** preserve the RSS settings toolbar container ([e4dd374](https://github.com/s-hirano-ist/s-private/commit/e4dd374ff5fb8b5480f5726088f3a465e8c23632))
* **ios:** refine settings and sign-in layout ([76c732a](https://github.com/s-hirano-ist/s-private/commit/76c732a882016b23812d4986865879e326a33134))
* **ios:** remove duplicate settings insets ([05a2114](https://github.com/s-hirano-ist/s-private/commit/05a2114a201f97fb52ff9f07f109e3ccd405e73b))
* **ios:** restore translucent RSS sync status ([682eeca](https://github.com/s-hirano-ist/s-private/commit/682eeca8d9a6868c79dc95a7e90ff44bcfe49c5d))
* **ios:** RSS 同期トーストをタブバーの縮小に追従させる ([9e50b3a](https://github.com/s-hirano-ist/s-private/commit/9e50b3adbc9047170e044b611307efd3667efb16))
* **ios:** 設定画面とログインボタンの余白を整える ([2be7a64](https://github.com/s-hirano-ist/s-private/commit/2be7a647a384491904e306af15b44c8952789cad))
* **renovate:** keep the Vite+ and Vitest versions compatible ([e987cd1](https://github.com/s-hirano-ist/s-private/commit/e987cd1780a2572ef2488097d12b99cf71897832))
* **rss:** handle bare ampersands in feed text ([aef089d](https://github.com/s-hirano-ist/s-private/commit/aef089d4337497e5d7aafbfecbbcfc96022fbe0f))
* **rss:** フィード内の未エスケープのアンパサンドを補正 ([6b53d6d](https://github.com/s-hirano-ist/s-private/commit/6b53d6dfcd427ac263af3b2bc99032a507a2d7b1))


### Maintenance

* **deps:** update cloudflare/cloudflared:latest docker digest to 55c7e3e ([513c3cd](https://github.com/s-hirano-ist/s-private/commit/513c3cdcafd1764570773aa54e2380859b974310))
* **deps:** update github actions dependencies ([151028d](https://github.com/s-hirano-ist/s-private/commit/151028d8ff622fb7b650bd2aa71732b9cbbee112))
* **deps:** update github actions dependencies ([e05ab95](https://github.com/s-hirano-ist/s-private/commit/e05ab95ae44f49c42c7a9d552327647c1018bccc))
* **deps:** update npm dependencies ([03f654f](https://github.com/s-hirano-ist/s-private/commit/03f654fdbc0635552d4837541e752296d8d003d4))
* **deps:** update tooling dependencies ([7ada60c](https://github.com/s-hirano-ist/s-private/commit/7ada60c78086828edcd74e5c113b449ba50d489f))
* **deps:** update tooling dependencies ([4cffe54](https://github.com/s-hirano-ist/s-private/commit/4cffe54b52ef37bae5b0ab67033ab6011e43550e))
* remove obsolete VPS deployment configuration ([9018245](https://github.com/s-hirano-ist/s-private/commit/9018245c3c76cef126a8d903c6ce48c3c966d093))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @s-hirano-ist/s-ui bumped to 3.0.4

## [4.13.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v4.12.0...s-private-v4.13.0) (2026-11-23)


### Features

* **ios:** add immersive browsing controls ([7a6ae31](https://github.com/s-hirano-ist/s-private/commit/7a6ae313c9b31b83c46b4a9a1c9e7b257c96a473))
* **ios:** show article metadata in the list ([4fc3942](https://github.com/s-hirano-ist/s-private/commit/4fc3942162f316116e726e90f93363585c58a87b))
* **ios:** streamline content lists and article opening ([82dada7](https://github.com/s-hirano-ist/s-private/commit/82dada7ddc77057dd869264129d2d09fab9a3116))


### Bug Fixes

* **ci:** isolate iOS simulator device sets ([b12688f](https://github.com/s-hirano-ist/s-private/commit/b12688f6a864373b84b3d1881812b494b76ad145))
* **ci:** select a compatible iOS simulator runtime ([6745ff5](https://github.com/s-hirano-ist/s-private/commit/6745ff5b5b1160b8c09bef07872d6e0608d44843))
* **ios:** present record deletion in an alert ([df53f0a](https://github.com/s-hirano-ist/s-private/commit/df53f0af45b83255a047d907ae2975800688e65f))
* **ios:** unify reader layouts and interaction styles ([ff5db63](https://github.com/s-hirano-ist/s-private/commit/ff5db630de725c15afe4e1dfda0a61056a19de14))
* **rss:** bulk insert saved imports to prevent timeouts ([036717f](https://github.com/s-hirano-ist/s-private/commit/036717f7370b55d0c667d26ed37c85a0dddd9d0d))
* **rss:** keep opened articles unread ([356e336](https://github.com/s-hirano-ist/s-private/commit/356e3364474751686868c5654f40104239fab911))
* **rss:** 記事を開いても未読のままにする ([fe74ad5](https://github.com/s-hirano-ist/s-private/commit/fe74ad58bce3256ca8e0b1a1dfd0eaf9c0042f2b))


### Documentation

* **ios:** reduce RSS scroll fixture load ([debf3fb](https://github.com/s-hirano-ist/s-private/commit/debf3fbb6d259227ee1f9de36746dfd02b6e12be))
* **ios:** separate zoom geometry from gesture UI checks ([bf08307](https://github.com/s-hirano-ist/s-private/commit/bf0830798a0e2982d14a1c8d03e1678f2ab50a6a))
* **ios:** stabilize synthetic pinch zoom assertions ([7582891](https://github.com/s-hirano-ist/s-private/commit/7582891e87be9fa82a7033854a1b1203a189cc35))
* **ios:** verify exported article deletion from its row ([697f0a5](https://github.com/s-hirano-ist/s-private/commit/697f0a5815d004f099747c887e4436e442417c78))


### Maintenance

* **ios:** merge main and resolve RSS conflicts ([36b9b72](https://github.com/s-hirano-ist/s-private/commit/36b9b72aeb1384349977c0f37c486fdc765093af))
* **ios:** merge main into RSS read changes ([e118513](https://github.com/s-hirano-ist/s-private/commit/e11851351b81aa0e8971b6396b285f9faaaf6223))
* merge main and reconcile iOS UI integration ([f9d9527](https://github.com/s-hirano-ist/s-private/commit/f9d9527c3d536b2f628a770fa3cfa335192f8424))

## [4.12.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v4.11.0...s-private-v4.12.0) (2026-11-22)


### Features

* **ios:** add local Apple Intelligence search ([f345ac1](https://github.com/s-hirano-ist/s-private/commit/f345ac1abbf44c199f67878e345b088c09af587c))


### Bug Fixes

* **ios:** ignore locally resolved Swift dependencies ([a780666](https://github.com/s-hirano-ist/s-private/commit/a780666a589a12a38c62e43e5b9f8413580d88cb))
* **ios:** lockfileを分離して端末間の依存差分を防止 ([d6266b8](https://github.com/s-hirano-ist/s-private/commit/d6266b8ef062b33139f37cbf876e0fd7052e3501))
* **ios:** separate and enforce Swift dependency lockfiles ([08e24d6](https://github.com/s-hirano-ist/s-private/commit/08e24d61da1b7710021ad38a6e65065f75a2ae5a))
* **ios:** stabilize interactive detail paging ([5c43f8f](https://github.com/s-hirano-ist/s-private/commit/5c43f8fa90379db0873fe4aa31155ed850879ee8))


### Documentation

* **ios:** stabilize record deletion UI test ([b38933d](https://github.com/s-hirano-ist/s-private/commit/b38933daa41f457655d546861d5efc8f6cd0b341))

## [4.11.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v4.10.0...s-private-v4.11.0) (2026-11-22)


### Features

* **ios:** animate status filtering with a flip ([c504c2c](https://github.com/s-hirano-ist/s-private/commit/c504c2c22265c4e97d5d2e533f18b336638e7b04))
* **ios:** open images directly in a swipeable gallery ([587359f](https://github.com/s-hirano-ist/s-private/commit/587359f2884c93daf34de4a5a035ce68b705dec2))
* **ios:** support swiping between record details ([257e8a5](https://github.com/s-hirano-ist/s-private/commit/257e8a57d1484728ff63603ad9552fd9edf5827a))


### Bug Fixes

* **ci:** allow cold simulator startup before iOS tests ([ee8e146](https://github.com/s-hirano-ist/s-private/commit/ee8e146dd4cb39cc0613cc462d3e56e702b2c822))
* **deps:** regenerate lockfile and retain compatible test tooling ([7a05f6b](https://github.com/s-hirano-ist/s-private/commit/7a05f6ba6ad1eed9d1f750d13a0f16a7b725af2b))
* **web:** retain content lists on client revisits ([43fa601](https://github.com/s-hirano-ist/s-private/commit/43fa601ff494a5de3dff437a7e3184263b2be785))


### Documentation

* **ios:** target native pager for horizontal swipes ([af31a8d](https://github.com/s-hirano-ist/s-private/commit/af31a8d8f38638497ea3a68e06a6781c74875b60))


### Maintenance

* **deps:** update github actions dependencies ([8528844](https://github.com/s-hirano-ist/s-private/commit/8528844cb130261f56765eca9f2be4a3c671d54d))
* **deps:** update npm dependencies ([b77a05c](https://github.com/s-hirano-ist/s-private/commit/b77a05c7aa8679ad086ca8804aa9dd4748fcb623))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @s-hirano-ist/s-ui bumped to 3.0.3

## [4.10.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v4.9.0...s-private-v4.10.0) (2026-11-20)


### Features

* default content lists to exported on web and iOS ([3f49b0e](https://github.com/s-hirano-ist/s-private/commit/3f49b0e829c64bfc107dd053124e080662524d58))
* **rss:** replace reader pagination with infinite scrolling ([872cf2b](https://github.com/s-hirano-ist/s-private/commit/872cf2ba7da82de882916efff1137b46471e74c0))


### Bug Fixes

* **ios:** align bottom tab order with web ([a798658](https://github.com/s-hirano-ist/s-private/commit/a798658afa628205c627303f67933e946a91dc0b))
* **ios:** fit image previews to viewport width with pinch zoom ([41840f5](https://github.com/s-hirano-ist/s-private/commit/41840f55de0e75a7fb41abeca28da19db5c68304))
* **ios:** hide book detail status ([b569acf](https://github.com/s-hirano-ist/s-private/commit/b569acf624e7fa7bbf81882f64b820a868b95af7))
* **ios:** prepare simulator and expose busy control state ([80590eb](https://github.com/s-hirano-ist/s-private/commit/80590eb343ece2c78e54c188a2f36234a1210f43))
* **ios:** preserve accessible RSS status labels ([21e33e3](https://github.com/s-hirano-ist/s-private/commit/21e33e36c198332e30f5c7631d71c3cee77c9343))
* **ios:** preserve layout during asynchronous actions ([606ee54](https://github.com/s-hirano-ist/s-private/commit/606ee5492738932a1cf0ac589b8c5fb4276d9eb1))
* **ios:** reveal new arrivals before RSS UI test actions ([dd7c02d](https://github.com/s-hirano-ist/s-private/commit/dd7c02dcdbb2fc4c0b4794a77f8e3cbb32187555))
* **ios:** stabilize RSS operations and reduce metadata reloads ([5aff384](https://github.com/s-hirano-ist/s-private/commit/5aff384fa3a569743e520d75ecded02f03379b56))
* **ios:** use square book detail cover frame ([f410293](https://github.com/s-hirano-ist/s-private/commit/f410293d39f24f1ef0f1c05b3caa4e99e939aee5))
* keep iOS content status visible in toolbar ([8a1478b](https://github.com/s-hirano-ist/s-private/commit/8a1478b35a5f5336fc4320a903737f7e41d4e75b))
* **rss:** schedule feed refreshes with Vercel Schedules ([976025a](https://github.com/s-hirano-ist/s-private/commit/976025a469f1615fc0a72cbf5ea39262dddbe56c))
* **rss:** separate reader refreshes from server feed polling ([1e5b16d](https://github.com/s-hirano-ist/s-private/commit/1e5b16d861a30cad1e9e2315b9eabb964aea96fe))
* **web:** keep RSS refresh spinner inside the button ([e030d49](https://github.com/s-hirano-ist/s-private/commit/e030d4908af448c9912d2c1267b706acafc56e23))


### Documentation

* **ios:** control RSS page responses during refresh assertions ([6b4050f](https://github.com/s-hirano-ist/s-private/commit/6b4050f514f7c246ce528023bc7d7e5d7020680d))
* **ios:** dismiss confirmation through native popover region ([3c842ca](https://github.com/s-hirano-ist/s-private/commit/3c842ca3ec435289249a07f0b48f92e706545717))
* **ios:** enter ASCII fixtures with the Latin keyboard ([18f0a0c](https://github.com/s-hirano-ist/s-private/commit/18f0a0c4ef2da7724a600afe5c6c473060bc8db6))
* **ios:** stabilize zoom gestures and split layout checks ([0bc06af](https://github.com/s-hirano-ist/s-private/commit/0bc06af1b0038023c0dfcceb3ac8050ad7451c13))
* **ios:** verify queued saves after metadata reconciliation ([2c451d8](https://github.com/s-hirano-ist/s-private/commit/2c451d88e532d6135279ede863197588faddaf19))


### Maintenance

* **deps:** update swift dependencies ([38fc68a](https://github.com/s-hirano-ist/s-private/commit/38fc68aac334ff4b75d506db471a080d67899acf))
* **deps:** update tooling dependencies ([bb4ac0c](https://github.com/s-hirano-ist/s-private/commit/bb4ac0c7791fa6a9e12c3b84bccb984211069a4d))
* **ios:** balance list tests and allow simulator startup variance ([5424cfa](https://github.com/s-hirano-ist/s-private/commit/5424cfa56ec448f83cb29369db14ec1cfab2a815))
* **ios:** build test products for arm64 simulators ([99f921f](https://github.com/s-hirano-ist/s-private/commit/99f921f8ba533b6a89ce1e7d3ba227831ab47456))
* **ios:** reuse test products and distribute UI tests ([d2106f6](https://github.com/s-hirano-ist/s-private/commit/d2106f6d18fc20a8be47b6671bc8eff11f13a8c2))
* merge latest main and align iOS test groups ([dc33469](https://github.com/s-hirano-ist/s-private/commit/dc3346919d58cdb40c42a57d1a56b4c24adfb106))
* merge latest main into book detail fix ([f7a258f](https://github.com/s-hirano-ist/s-private/commit/f7a258fe64322af9d0136c32bcd93f98ffa2f4ac))
* merge main and retain loading layout UI tests ([54eabdc](https://github.com/s-hirano-ist/s-private/commit/54eabdc86af9adfcb8928e85b5858fcb873cc7ab))
* merge main into ios layout fix ([ab53875](https://github.com/s-hirano-ist/s-private/commit/ab53875d51ad8f1d04f999c0fb9d5cf925d781ae))
* **renovate:** enable Swift package updates ([4441e58](https://github.com/s-hirano-ist/s-private/commit/4441e58e6235ce248abb67e36ea8813efdb499e2))
* **renovate:** split dependency updates by ecosystem ([af736e0](https://github.com/s-hirano-ist/s-private/commit/af736e0d736ade4f854359ecdaf4171d91e974a9))
* **renovate:** Swift packagesの自動更新を有効化 ([c974064](https://github.com/s-hirano-ist/s-private/commit/c9740641a0b35cd123ff305637621bb48788bbcb))
* **renovate:** 依存更新PRを種類別に分割 ([aa9a0ba](https://github.com/s-hirano-ist/s-private/commit/aa9a0baa6f115a63677a55fab227a18e6a34aa34))

## [4.9.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v4.8.0...s-private-v4.9.0) (2026-11-18)


### Features

* **ios:** add RSS reader with offline metadata cache ([8a9153c](https://github.com/s-hirano-ist/s-private/commit/8a9153c0bd0185872a47143dde37b509378f80cc))


### Bug Fixes

* **ios:** stabilize loading layouts with skeletons ([8e6b94c](https://github.com/s-hirano-ist/s-private/commit/8e6b94c39476d6b781821beab651e73e07c28e05))
* **rss:** preserve reading snapshots during concurrent updates ([7e6dc73](https://github.com/s-hirano-ist/s-private/commit/7e6dc73ae9aaa7f508487518f908c03643e9b73d))
* **web:** default to RSS reader ([cfe9008](https://github.com/s-hirano-ist/s-private/commit/cfe9008cea95efa88247a4a6c89b5bad766dde36))


### Documentation

* **ios:** control media loading phases explicitly ([79c9218](https://github.com/s-hirano-ist/s-private/commit/79c9218b3150092ccb218b45d0cd270ca29835c1))


### Maintenance

* **deps:** update all dependencies ([a30ef98](https://github.com/s-hirano-ist/s-private/commit/a30ef9848a28c63b7bf04523e3b00acc9257d9ff))
* **rss:** reduce reader queries and add hourly background refresh ([5e408e8](https://github.com/s-hirano-ist/s-private/commit/5e408e8b6d573fbae7a7b9b7c1b2a72322eb5d45))
* **rss:** register refresh workflow in actions lockfile ([1d6068e](https://github.com/s-hirano-ist/s-private/commit/1d6068ef54315180314ee0357e72a48739ceb8e5))

## [4.8.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v4.7.0...s-private-v4.8.0) (2026-11-17)


### Features

* **mcp:** expose content and RSS read/create tools ([eae6cf6](https://github.com/s-hirano-ist/s-private/commit/eae6cf6d184dfb28b96588b7fae18feb7b9042ef))
* **rss:** add compact stars and article thumbnails ([67961c7](https://github.com/s-hirano-ist/s-private/commit/67961c7c2526825b9c79d1004e21e59694146b18))


### Bug Fixes

* **rss:** show loading feedback without blocking reader operations ([bd5bc43](https://github.com/s-hirano-ist/s-private/commit/bd5bc43013ef9e30b0967bc754bdfdd9775aad1c))
* **web:** align RSS controls on mobile ([9ee45a4](https://github.com/s-hirano-ist/s-private/commit/9ee45a4f81c0ce6afd3bcfd8bf85c645516bbc75))
* **web:** polish RSS and settings layouts ([15df3f6](https://github.com/s-hirano-ist/s-private/commit/15df3f651896be9bf21d65b27eb2325119a8e974))


### Maintenance

* **codex:** update worktrees from remote main during setup ([1be939f](https://github.com/s-hirano-ist/s-private/commit/1be939f8df7852c847f05624ee0fffa1e6bbd230))
* **codex:** worktree作成時に最新mainを取り込む ([96b3611](https://github.com/s-hirano-ist/s-private/commit/96b36113d0e2f0c0d7de2328eb77d7a42f4a4e3c))
* **deps:** update all dependencies ([d73f11a](https://github.com/s-hirano-ist/s-private/commit/d73f11a27eb77745fea28c71dc21b63544f0c321))
* **deps:** update all dependencies ([bfe8ebe](https://github.com/s-hirano-ist/s-private/commit/bfe8ebe2a5c27ff78c32fbc69bb84fb2f8d88c77))

## [4.7.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v4.6.0...s-private-v4.7.0) (2026-11-16)


### Features

* **mcp:** add readonly RSS listing for agent summaries ([a116984](https://github.com/s-hirano-ist/s-private/commit/a11698428ca46089c943a2eeca117e6e07092c75))
* **rss:** move subscription management into settings ([7f007a8](https://github.com/s-hirano-ist/s-private/commit/7f007a82154c8913cd390b00669ef23bb193fcf4))
* **rss:** switch unread and saved views from the header ([2bd1ac5](https://github.com/s-hirano-ist/s-private/commit/2bd1ac5f2dbb850699197e970330ff4896ba981e))


### Bug Fixes

* **rss:** collect safe feed refresh diagnostics ([53ec936](https://github.com/s-hirano-ist/s-private/commit/53ec936adcacad9e5f5fd2445b0d725cb07ac01d))
* **rss:** constrain feed filters on mobile screens ([c133b39](https://github.com/s-hirano-ist/s-private/commit/c133b39f9afd3fba695c1d077da4184938dc7031))
* **rss:** decode feed charsets and repair damaged titles ([de900a0](https://github.com/s-hirano-ist/s-private/commit/de900a0625ba5323bc9e00a73e440cac6dbcd78c))
* **rss:** decode numeric references and repair persisted titles ([5478238](https://github.com/s-hirano-ist/s-private/commit/5478238a48da38f67345c2dd685c05131b813a61))
* **rss:** highlight the active bottom navigation tab ([8f3c773](https://github.com/s-hirano-ist/s-private/commit/8f3c773c2e07496bb3a264a3262ae862ed638443))
* **rss:** keep feed refreshes from blocking reader operations ([560b35d](https://github.com/s-hirano-ist/s-private/commit/560b35df4541e923221de9c9b794ee17ed1e37c6))
* **rss:** repair persisted titles with reversible encoding damage ([98c7b1f](https://github.com/s-hirano-ist/s-private/commit/98c7b1ff6cf97ab436a1bd95b70e139469af49bb))
* **rss:** support RSS 1.0 RDF feeds ([8c30bd9](https://github.com/s-hirano-ist/s-private/commit/8c30bd9233feb233951b82f6313a0856cf2a326e))


### Maintenance

* **rss:** refresh individual feeds with bounded concurrency ([3aa729f](https://github.com/s-hirano-ist/s-private/commit/3aa729f70352f32092b9293d9d7ae2989eec0bb3))

## [4.6.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v4.5.0...s-private-v4.6.0) (2026-11-15)


### Features

* allow content deletion with durable media cleanup ([c462991](https://github.com/s-hirano-ist/s-private/commit/c462991dd5a5321639785d3259c007937c74f377))
* resume note creation drafts within the tab session ([e7526f7](https://github.com/s-hirano-ist/s-private/commit/e7526f7a3821500f47b7567d75200f140348430f))
* **rss:** add lightweight unread reader and Inoreader import ([3d1f925](https://github.com/s-hirano-ist/s-private/commit/3d1f925890105151ef11893873f05042927b0153))


### Bug Fixes

* **rss:** resolve CI analysis and coverage failures ([43f63e7](https://github.com/s-hirano-ist/s-private/commit/43f63e7e86e0e77dc1a55e0101ce52b7e2f9e068))
* show deletion confirmation and wait for keyboard in iOS tests ([ffc3222](https://github.com/s-hirano-ist/s-private/commit/ffc3222ff95ca5dcfb9823bc8fbc739b17e81919))


### Documentation

* dismiss native iOS confirmation popovers correctly ([3cc9d4d](https://github.com/s-hirano-ist/s-private/commit/3cc9d4d10e520f9305b01a41fa49853fc2745d31))


### Maintenance

* **deps:** update all dependencies ([477b9d7](https://github.com/s-hirano-ist/s-private/commit/477b9d7d320ac134734597366ed9cb96892f1876))
* merge latest main into RSS reader ([352dd5d](https://github.com/s-hirano-ist/s-private/commit/352dd5db33d0ea5ed9bd349b284e0ddd209f77cc))

## [4.5.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v4.4.0...s-private-v4.5.0) (2026-11-15)


### Features

* **harness:** share project MCP configuration across agents ([de1b125](https://github.com/s-hirano-ist/s-private/commit/de1b1252a2870b8e8b6fbc375a8869d5dae8a48f))
* **harness:** 開発用MCPをリポジトリで共通管理 ([ee16b98](https://github.com/s-hirano-ist/s-private/commit/ee16b98cb9e399885c0b3ba1e093e49bb28b2b7a))


### Bug Fixes

* **deploy:** Preview起動時500の検出とAuth0設定整理 ([106a810](https://github.com/s-hirano-ist/s-private/commit/106a8105ef1642deea71438f3ac1a4502ac21c56))
* **deploy:** validate backend configuration before Vercel builds ([603068b](https://github.com/s-hirano-ist/s-private/commit/603068b202a6029ec4f7a9fcdd3b298a4cf18b19))


### Documentation

* **auth:** describe current tenant configuration only ([8d7572e](https://github.com/s-hirano-ist/s-private/commit/8d7572ebaec6c7816fde5367c1afcf1051cfd832))
* **auth:** record Auth0 environment settings and verification ([219e045](https://github.com/s-hirano-ist/s-private/commit/219e0455cd95b4f62b891ae99bde665339710df3))
* **auth:** record dev connection hardening and tenant audit ([dd2fb0a](https://github.com/s-hirano-ist/s-private/commit/dd2fb0ad4552abb72cab8f40f494089cc02dcaa8))
* **auth:** record Preview login and sign-out verification ([01c71a6](https://github.com/s-hirano-ist/s-private/commit/01c71a6a4abf427d6ecb96f8a9b3f7463469c055))
* **auth:** 現在のAuth0設定を整理 ([70e199d](https://github.com/s-hirano-ist/s-private/commit/70e199da9d589c525e4cbd22fc65e6f7bf17b928))
* **deploy:** record Preview storage recovery and smoke checks ([3fb375a](https://github.com/s-hirano-ist/s-private/commit/3fb375a6bccf33cdf60d44bff5afe3cd9924f18e))
* **mcp:** add per-client OAuth setup for Muse ([d47e576](https://github.com/s-hirano-ist/s-private/commit/d47e576bfb5c7ba4157e0c8cae8501b37b40a154))
* **mcp:** ChatGPTとMuseのOAuth接続手順を整備 ([735f862](https://github.com/s-hirano-ist/s-private/commit/735f86295efde255713d5106b8f868cb33d81fa6))
* **mcp:** document ChatGPT CIMD setup ([55f87ff](https://github.com/s-hirano-ist/s-private/commit/55f87ffe4632f9c4f80ddc2edb70e64f8ad05129))
* **mcp:** specify Muse public OAuth client settings ([66e6802](https://github.com/s-hirano-ist/s-private/commit/66e6802293b4e86343a9ffa46d9a7a94a458b2f2))


### Maintenance

* **deps:** update dependency better-auth to v1.7.23 ([37c8d6e](https://github.com/s-hirano-ist/s-private/commit/37c8d6e9c2cacc0c898ec60c2f9b9533b2d64624))
* **deps:** update dependency better-auth to v1.7.23 ([174392d](https://github.com/s-hirano-ist/s-private/commit/174392d4db7d6fdb9322a4e55af787af679ae98e))
* **deps:** update dependency npm:agent-browser to v0.43.0 ([92183f3](https://github.com/s-hirano-ist/s-private/commit/92183f367f3f54202c9a1ca64908f9a4e98b5178))
* **deps:** update dependency npm:agent-browser to v0.43.0 ([ea51511](https://github.com/s-hirano-ist/s-private/commit/ea51511dd3ccf11efa7a64a3af4b4373d18f9605))
* remove obsolete tooling and align development docs ([e98ae8b](https://github.com/s-hirano-ist/s-private/commit/e98ae8bf46d65b38715a8661dc190b6d6ade4cf3))

## [4.4.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v4.3.0...s-private-v4.4.0) (2026-11-14)


### Features

* **backend:** add Auth0-protected read-only MCP server ([0440a52](https://github.com/s-hirano-ist/s-private/commit/0440a52f5bb10fcc8a05ae4e34f0c0896ae92177))
* **backend:** Auth0認可付きの参照専用MCPを追加 ([ff9a9fb](https://github.com/s-hirano-ist/s-private/commit/ff9a9fb0ed633b73800764c23ab727be9d913a8c))


### Bug Fixes

* **backend:** allow MCP browser transport headers ([3d660d3](https://github.com/s-hirano-ist/s-private/commit/3d660d3efb1b104c32610d46908649a4d78977a5))
* **ci:** pin Sonar action and restrict analysis scope ([5e01405](https://github.com/s-hirano-ist/s-private/commit/5e01405a3c6f0e22b9db9c767f8f25e25ace468b))


### Documentation

* document GitGuardian rollout for [#2688](https://github.com/s-hirano-ist/s-private/issues/2688) ([a492074](https://github.com/s-hirano-ist/s-private/commit/a492074f770be6283c3ec0843d2add1755cf5743))
* GitGuardian導入結果と運用手順を記録 ([225caac](https://github.com/s-hirano-ist/s-private/commit/225caacd63b53d8fe73b74609bbea70ce6d3ba5a))
* record verified GitGuardian rollout for [#2688](https://github.com/s-hirano-ist/s-private/issues/2688) ([b9df9a5](https://github.com/s-hirano-ist/s-private/commit/b9df9a5963f6cac874050262b87a86d1311bef11))


### Maintenance

* add optional SonarQube Cloud trial analysis ([a7e5be4](https://github.com/s-hirano-ist/s-private/commit/a7e5be41c0f7a8b815435b289eede03c69085688))
* **deps:** update all dependencies ([421ab6e](https://github.com/s-hirano-ist/s-private/commit/421ab6e0740bb08a23235dd6b9aa838401bdd899))
* SonarQube Cloudの無料試用を追加 ([323b422](https://github.com/s-hirano-ist/s-private/commit/323b42225e0c8927adb996e6fc7e10b4aa5915af))

## [4.3.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v4.2.0...s-private-v4.3.0) (2026-11-12)


### Features

* **observability:** enable free Sentry monitoring ([4af0bce](https://github.com/s-hirano-ist/s-private/commit/4af0bce443786a50d3ce9bf08a5f6fa94e7bb4a0))
* **web:** cache private content and invalidate after mutations ([53cd035](https://github.com/s-hirano-ist/s-private/commit/53cd035d27f2159234da0974410c210f2b0eb7ba))


### Bug Fixes

* adapt dependency updates to web-push v4 and stricter lint ([3ff3d7d](https://github.com/s-hirano-ist/s-private/commit/3ff3d7d602726b6b84c7cfb72b7fae66ed6c194b))
* **ci:** format migrated Renovate configuration ([49bd267](https://github.com/s-hirano-ist/s-private/commit/49bd2679756d45ea5f2522718760a1315706b82e))
* **observability:** retain Sentry correlation metadata ([d1e9cbc](https://github.com/s-hirano-ist/s-private/commit/d1e9cbc3a391b4845984eb5c01a0625385b24e5a))
* separate Sentry errors from Pushover operational alerts ([ca7e4f0](https://github.com/s-hirano-ist/s-private/commit/ca7e4f0d895a2d6fb8cb1c6e6884d05fdd5f6209))


### Documentation

* remove resolved Sentry triage report ([aaa0372](https://github.com/s-hirano-ist/s-private/commit/aaa0372e7c2a65c821f72faa8c180e8cdb77ad5f))


### Maintenance

* adopt Actions lockfiles and shared setup ([b01141b](https://github.com/s-hirano-ist/s-private/commit/b01141b5d6fd57b5546af3e1a9d0741f8573f5d7))
* **backend:** consolidate HTTP boundary handling and inventory APIs ([a26cabb](https://github.com/s-hirano-ist/s-private/commit/a26cabb4d921c72d716b2f54c9aff1023da5903c))
* build workspace packages before dependency checks ([0487404](https://github.com/s-hirano-ist/s-private/commit/0487404cdd42fa3f054015367ba791dd6e5d730f))
* **config:** migrate config .github/renovate.json5 ([dfe0aac](https://github.com/s-hirano-ist/s-private/commit/dfe0aac0ac6c1836a47c2fb52573d4524c25f48f))
* **deps:** update all dependencies ([25f422d](https://github.com/s-hirano-ist/s-private/commit/25f422d288b10426adff0463f667344fde71e0d9))
* **deps:** update all dependencies ([9268d13](https://github.com/s-hirano-ist/s-private/commit/9268d138580818cfa7891bcb383820a57525ba4d))
* **deps:** update dependency vite-plus to v1.6.0 ([0895a6c](https://github.com/s-hirano-ist/s-private/commit/0895a6cba2a0dd8f2b7c2c4faf6015a087d5c96e))
* merge latest main for Sentry integration ([3608cb6](https://github.com/s-hirano-ist/s-private/commit/3608cb61b62763d2befc069e68f366b0b307ff6f))
* merge main into dependency updates ([5ad1d96](https://github.com/s-hirano-ist/s-private/commit/5ad1d96524e2a7f94f76d51ccf6d9d79b2c48b99))
* **test:** merge coverage with Vitest blob reports ([3fba2bc](https://github.com/s-hirano-ist/s-private/commit/3fba2bcce5de0786e76d703636bc576a891d6edb))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @s-hirano-ist/s-ui bumped to 3.0.2

## [4.2.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v4.1.0...s-private-v4.2.0) (2026-11-07)


### Features

* **storage:** Backblaze B2対応とメディア機能の再有効化 ([cb440be](https://github.com/s-hirano-ist/s-private/commit/cb440be776fb0d1d6e5ce48782bac0bc54d2307f))


### Bug Fixes

* **ci:** allow Ubuntu 26.04 runner in actionlint ([7a730a0](https://github.com/s-hirano-ist/s-private/commit/7a730a042546000395fa2a37bb5851e1195f0eef))
* **ci:** grant Renovate workflow update permission ([9003941](https://github.com/s-hirano-ist/s-private/commit/900394112af8db8bf95b746eb804400c201f4d1e))
* **ci:** Renovateのworkflow更新権限を追加 ([d7e1432](https://github.com/s-hirano-ist/s-private/commit/d7e1432d7e7bbf7854e3c1ceeaaf862cb7ae3bbd))
* **deps:** keep CockroachDB on trigger-compatible release line ([c804835](https://github.com/s-hirano-ist/s-private/commit/c804835d00b5089e841722651c1880524834d2f5))
* **deps:** restore CI compatibility after dependency updates ([fedc8a2](https://github.com/s-hirano-ist/s-private/commit/fedc8a28d77b661d89a984f886cd149ba2b032ab))
* **storage:** adapt B2 support to extracted infrastructure and import flow ([d03dcba](https://github.com/s-hirano-ist/s-private/commit/d03dcba277c80bd7d33c8174b3787783de0abb8a))


### Maintenance

* **deps:** update all dependencies ([044135c](https://github.com/s-hirano-ist/s-private/commit/044135c8349b42dc3289522dc59009170d5ae16f))
* **deps:** update all dependencies ([240a6c8](https://github.com/s-hirano-ist/s-private/commit/240a6c810c49cb4d599e5e7071987e83e3c21507))
* **deps:** update all dependencies ([2a644f6](https://github.com/s-hirano-ist/s-private/commit/2a644f67864d0effd64f96122cce2e0cbd72ce77))
* **deps:** update all dependencies ([def2bad](https://github.com/s-hirano-ist/s-private/commit/def2bad15dc76e2e29fc0b886d93c8ccb2a18ac3))
* merge latest main and resolve apps layout conflicts ([5a37c72](https://github.com/s-hirano-ist/s-private/commit/5a37c724b7a2809dd46cad6f7b268a4f4cc6eb55))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @s-hirano-ist/s-ui bumped to 3.0.1

## [4.1.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v4.0.1...s-private-v4.1.0) (2026-11-03)


### Features

* **web:** add Sentry RUM within the free plan ([7a04477](https://github.com/s-hirano-ist/s-private/commit/7a04477322da39a6806eba2d0c9b1de3b994f006))


### Bug Fixes

* accept stored OG image URLs and retry transaction acquisition ([3615f20](https://github.com/s-hirano-ist/s-private/commit/3615f20e4bd6e419bad0650afa08f1c7163d805d))
* **ci:** recognize the RUM Playwright configuration in knip ([d7d6645](https://github.com/s-hirano-ist/s-private/commit/d7d66450f402fc4f7d20c8c46f10ad0a144becc4))
* **web:** preserve prerender control flow and OAuth navigation ([bfdadbc](https://github.com/s-hirano-ist/s-private/commit/bfdadbc0bd7d279e27f104a37d7af2f5c6431280))


### Documentation

* record Sentry environment cleanup ([33dc344](https://github.com/s-hirano-ist/s-private/commit/33dc344499074afe1fa06594f0b7cce3f6d85422))
* **web:** verify CSP style origins and preserve enforcement ([3d3790a](https://github.com/s-hirano-ist/s-private/commit/3d3790a7664ea42c57d48d4cc35bc999d6d610d3))

## [4.0.1](https://github.com/s-hirano-ist/s-private/compare/s-private-v4.0.0...s-private-v4.0.1) (2026-11-02)


### Bug Fixes

* commit content and operation success atomically ([93c2de6](https://github.com/s-hirano-ist/s-private/commit/93c2de631cb67fb2cba75c929db008f84f45f62e))
* expire legacy operations and verify atomic backend flows ([ecfdf92](https://github.com/s-hirano-ist/s-private/commit/ecfdf92087c7a8b03196ce4533e453176b4f735d))
* fence operations and serialize upload lifecycle ([2549ba5](https://github.com/s-hirano-ist/s-private/commit/2549ba5fefb150f11ace945e64b9c69602f1dc0b))
* **push:** VAPID鍵不一致の購読を停止し再登録で復旧する ([ef31f93](https://github.com/s-hirano-ist/s-private/commit/ef31f933aa6d2521b03e2b22810df59d1d50c53c))

## [4.0.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v3.16.1...s-private-v4.0.0) (2026-11-01)


### ⚠ BREAKING CHANGES

* workspace versions advance to the next major; CLI follows the root 4.0.0 release.

### Features

* add shared backend API contracts and generated clients ([9e6e5fe](https://github.com/s-hirano-ist/s-private/commit/9e6e5feb309439921f01117a6f86adcaeb971c15))
* **backend:** add shared Hono HTTP host ([eade272](https://github.com/s-hirano-ist/s-private/commit/eade272622aa654a323001ccb894ce9e2902f100))
* **backend:** add standalone Hono service ([127b3f7](https://github.com/s-hirano-ist/s-private/commit/127b3f7a1a67ed21ddc48fc5e7de1b2fd5fb54c8))
* **backend:** Hono の HTTP host と公開 Origin 境界を追加 ([2a54430](https://github.com/s-hirano-ist/s-private/commit/2a544305bb6ba7f1be38dd48681a826c386bbe69))
* **backend:** 独立 Hono サービスと手動配置手順を追加 ([c0e4160](https://github.com/s-hirano-ist/s-private/commit/c0e4160b34e0456a95acd10673f7292acc66b598))
* connect shared API mutations and resumable uploads ([8dc197a](https://github.com/s-hirano-ist/s-private/commit/8dc197a450f6e0e89dafedea00a0faa59fc9ed9d))
* connect shared API web push with owner-safe updates ([b7de458](https://github.com/s-hirano-ist/s-private/commit/b7de4588f725d1a9483d3487abf733320d330794))
* connect shared backend read API ([418eb56](https://github.com/s-hirano-ist/s-private/commit/418eb56c2a7a7db8e8a48cf191daac64f36783c9))
* **ios:** add authenticated generated backend transport ([feb8d2e](https://github.com/s-hirano-ist/s-private/commit/feb8d2eb8660a294f83db058428ae0f9d7c75e53))
* **ios:** Swift 生成 client の認証・HTTP 失敗境界を追加 ([913a09e](https://github.com/s-hirano-ist/s-private/commit/913a09ea9710e15683963162fa6649dc83da5698))
* **web:** add independent backend BFF transport ([c0b2080](https://github.com/s-hirano-ist/s-private/commit/c0b2080e3f559c45d6484fa52792f4f12949df56))
* **web:** upload images and book covers through chunked backend API ([489c8b8](https://github.com/s-hirano-ist/s-private/commit/489c8b8e0ac26d57c374fe6fab80ab0bc57896e2))
* **web:** 独立 backend へ接続する BFF を追加 ([7884070](https://github.com/s-hirano-ist/s-private/commit/7884070eb17dcb260ff0e3d1e925b4c83bf28d57))
* **web:** 画像・書影を共通 API の分割アップロードへ移行 ([f1ba366](https://github.com/s-hirano-ist/s-private/commit/f1ba36688a777f177c9b56958d86312d9a197695))
* 共通backendのOpenAPI契約と型生成基盤を追加 ([334ba8b](https://github.com/s-hirano-ist/s-private/commit/334ba8b423f45d26e511c2b80b44e439aef4815a))
* 共通Hono APIに作成・削除と分割アップロードを接続 ([e14a438](https://github.com/s-hirano-ist/s-private/commit/e14a4389e84e20de14e05ec022c7bd6625c08cbc))
* 共通Hono APIの認証境界と読み取り処理を接続 ([265ae12](https://github.com/s-hirano-ist/s-private/commit/265ae122a2a11b6f5271bbdd4ebffb3c687b7104))
* 共通Hono APIへWeb Pushを接続し購読の所有者を固定 ([1fdfb57](https://github.com/s-hirano-ist/s-private/commit/1fdfb5798bd010f6ac3bb496ad39705d9e0f6842))


### Bug Fixes

* add Zod only when application models require it ([69dcc5f](https://github.com/s-hirano-ist/s-private/commit/69dcc5fd3f7d323cef9f231babe14c5ad42d3b11))
* align layer 03 dependencies with CI analysis ([0a99255](https://github.com/s-hirano-ist/s-private/commit/0a992552e8f75bbc3d62cd59d760ece312e10419))
* align layer 05 dependencies with CI analysis ([45ac297](https://github.com/s-hirano-ist/s-private/commit/45ac2979a5726a7e47bcfbcbd21cd5f615620f9a))
* align layer 06 dependencies with CI analysis ([7e83994](https://github.com/s-hirano-ist/s-private/commit/7e83994e508e225dbe125a221c5cdcdda75f0a56))
* **api:** align Swift media date and chunk contracts ([ee5c3e1](https://github.com/s-hirano-ist/s-private/commit/ee5c3e1701a29bda8c76fe503bec29f3b73ee250))
* **api:** retain numeric query constraints in OpenAPI ([36d92cd](https://github.com/s-hirano-ist/s-private/commit/36d92cd59e401a5b9edbe51f89274ae5cc540c0c))
* **api:** Swift 生成 client の MIME・日時・整数契約を整備 ([11abc01](https://github.com/s-hirano-ist/s-private/commit/11abc013951a655b7f04476ed7e1a28a931e18cf))
* **api:** 数値 query の制約を生成契約に保持 ([6d3f69d](https://github.com/s-hirano-ist/s-private/commit/6d3f69ddbdc6737a1cc97b2f8181210f93fd864f))
* **auth:** 401画面にサインアウトと再ログイン導線を追加 ([8705a91](https://github.com/s-hirano-ist/s-private/commit/8705a915dd4c3a87ae1a1d45e271eaaf267b0123))
* **auth:** add sign-out recovery to unauthorized page ([33e36c0](https://github.com/s-hirano-ist/s-private/commit/33e36c0648a53dab0cc81076b9a4fc86726b010c))
* **auth:** Preview認証originの修正とbackend Cronの有効化 ([fb759de](https://github.com/s-hirano-ist/s-private/commit/fb759de0389aa7e36ef44bcde81da6584c033352))
* **auth:** record backend sign-in failures safely ([294adae](https://github.com/s-hirano-ist/s-private/commit/294adae4b58beee858c6f52d81543000b16a72cb))
* **auth:** recover failed Auth0 initialization and improve diagnostics ([2958a0c](https://github.com/s-hirano-ist/s-private/commit/2958a0cc8c7640efec85fa7cb66320ef727e9ebf))
* **auth:** resolve preview origins and enable backend cron ([b291c62](https://github.com/s-hirano-ist/s-private/commit/b291c624f7e1d48295884106319bb8fbf76bbeb0))
* **auth:** trust renamed Web preview origins ([afda8e8](https://github.com/s-hirano-ist/s-private/commit/afda8e842ef97c60bb4ed4f4a3e8e6aa1c121321))
* **auth:** trust renamed Web preview origins ([b053f38](https://github.com/s-hirano-ist/s-private/commit/b053f387178260e4ec0c89a8e2c9935f3dbf81ce))
* **auth:** サインイン500の診断を復旧しDB接続の運用手順を明記 ([ce7e599](https://github.com/s-hirano-ist/s-private/commit/ce7e599a77100a61e75611e41588a86809873a1b))
* **backend:** expose core types for Vercel resolution ([26139a7](https://github.com/s-hirano-ist/s-private/commit/26139a7d32b56629e564cb0d633520f67fdae39e))
* **backend:** preserve legacy book upload replay metadata ([939aebd](https://github.com/s-hirano-ist/s-private/commit/939aebdcfbb65de67408930d2c80ebc02c613e7c))
* **backend:** preserve TypeScript package exports in Vercel functions ([669ba65](https://github.com/s-hirano-ist/s-private/commit/669ba65fc06d326699ff144165091b01a76bcf44))
* **backend:** use a schema-valid Vercel include glob ([68ed39c](https://github.com/s-hirano-ist/s-private/commit/68ed39ce7e37445e7b27f2031632f3d1c2fdb5da))
* **backend:** Vercelでcoreの型を解決できるよう修正 ([e7235d7](https://github.com/s-hirano-ist/s-private/commit/e7235d72d27a8031926eabb15270f43991f8fdc1))
* **backend:** Vercelの起動エラーとPreview接続先を修正 ([8d6f1b2](https://github.com/s-hirano-ist/s-private/commit/8d6f1b2b294dac4b76198c8de8dcc4eb2ff5c69e))
* **backend:** 旧書籍アップロードの操作照合と再開を維持 ([48da011](https://github.com/s-hirano-ist/s-private/commit/48da011ec4e5401fd8490bdd8342fbfb31c4586e))
* **ci:** avoid shell expansion syntax in version check ([508f00b](https://github.com/s-hirano-ist/s-private/commit/508f00bca3d508b7daf708a09346a01ac64d56e4))
* **ci:** build generated API client before Storybook ([b9c67e8](https://github.com/s-hirano-ist/s-private/commit/b9c67e89b3fe82af3c2478de7ef95719819aa198))
* **ci:** inherit backend type resolution from parent PR ([d72f244](https://github.com/s-hirano-ist/s-private/commit/d72f2445444aff184f86ec4e73547922f82086ca))
* **ci:** inherit backend type resolution from parent PR ([b5b0a22](https://github.com/s-hirano-ist/s-private/commit/b5b0a22b83c0768f3b466b3fa592b17b84fb4c61))
* **ci:** merge main to include backend type resolution ([0520847](https://github.com/s-hirano-ist/s-private/commit/0520847b040438eba49690cdc44f96776f4a30af))
* **ci:** remove unused legacy operation phase export ([d312446](https://github.com/s-hirano-ist/s-private/commit/d3124469a59a784ed64360d98a6066d24873fb6d))
* **ci:** remove unused MinIO host dependency ([f02120e](https://github.com/s-hirano-ist/s-private/commit/f02120e5d6dda68f0fa8315a425e13f9a0e970c1))
* **ci:** remove unused web reexports after moving regression tests ([a8402d3](https://github.com/s-hirano-ist/s-private/commit/a8402d35dfed92d93b82fb6bad29ec57ff062d39))
* **ci:** replace stale Pages deployments with latest run ([8c9b89a](https://github.com/s-hirano-ist/s-private/commit/8c9b89a894be3d525d770eaf0f2bb100db71dedb))
* **ci:** validate the pinned Node.js major ([5e17593](https://github.com/s-hirano-ist/s-private/commit/5e1759374c3a4fd3ce3162b00ebd1897e17d9732))
* declare shared package entries and remove premature dependencies ([e6cf5a8](https://github.com/s-hirano-ist/s-private/commit/e6cf5a80e04f8660e394372e555841ae345c1d24))
* keep new shared layers private from the first PR ([558fc7b](https://github.com/s-hirano-ist/s-private/commit/558fc7b9b940a2892abee12f6b46c4d1148e4806))
* **pages:** exclude generated documentation from search ([b3f603b](https://github.com/s-hirano-ist/s-private/commit/b3f603b5741e841c2d318ec3b6471c74073dc7d1))
* **pages:** GitHub Pagesの全HTMLを検索対象から除外 ([1cd7cf8](https://github.com/s-hirano-ist/s-private/commit/1cd7cf82f95b0ab0a7618ba2eecaaa94f5b43bcd))
* **search:** use Qdrant Cloud inference in deployed backends ([960c5b3](https://github.com/s-hirano-ist/s-private/commit/960c5b36793eac0d7821a95a2c43a4f6bb9961e5))
* **search:** use Qdrant Cloud inference in deployed backends ([123be62](https://github.com/s-hirano-ist/s-private/commit/123be622fee1b2a0b00f83fa7b08b978e23550c5))
* **storage:** MinIOを一時停止し画像・uploadを404にする ([3231a86](https://github.com/s-hirano-ist/s-private/commit/3231a864974351bcfda70882e058a470cb1f1864))
* **storage:** temporarily disable MinIO media and uploads ([7bbae2b](https://github.com/s-hirano-ist/s-private/commit/7bbae2b9feb5edd6c773140386c6779a09aed440))
* type query projections for isolated backend builds ([01d7b8b](https://github.com/s-hirano-ist/s-private/commit/01d7b8bf8a5b868a5f13da2d7d453ed13ce96ba9))
* **vercel:** inherit automatic preview backend connection ([4598019](https://github.com/s-hirano-ist/s-private/commit/4598019c463c9233583eab44adedf172f3d75ca2))
* **vercel:** inherit automatic preview backend connection ([0bb259a](https://github.com/s-hirano-ist/s-private/commit/0bb259aa72363d9d60a8a377bfd6d03604f3b1d3))
* **vercel:** resolve preview backend through related projects ([8fb9425](https://github.com/s-hirano-ist/s-private/commit/8fb9425a51a7e13d00e210203ac5955f353e5f7f))


### Documentation

* align architecture guides with shared backend ([f96f4cf](https://github.com/s-hirano-ist/s-private/commit/f96f4cfb27d954c15d16b60871e84429cf9a9e1d))
* **backend:** own auth tenant storage and observability regressions ([774c357](https://github.com/s-hirano-ist/s-private/commit/774c3577d5a971eb39c744faf06ae65b676fddbd))
* **backend:** 認証・tenant・監視の回帰テストをbackendへ移設 ([7808ab0](https://github.com/s-hirano-ist/s-private/commit/7808ab08ef9200ae6d0dc61535bfa25ef03fab0f))
* **vercel:** document shared backend setup and staged cutover ([ad0611c](https://github.com/s-hirano-ist/s-private/commit/ad0611c8fbefeee4907a267606be14ba74c1213f))
* **vercel:** 共通backendのセットアップと段階切替手順を追加 ([f1b7a7c](https://github.com/s-hirano-ist/s-private/commit/f1b7a7c1a06d75ea72bb1918a089184f01e149b8))
* wait for search interaction after navigation ([fdebcdc](https://github.com/s-hirano-ist/s-private/commit/fdebcdc4c5c0f75977cdb5979d99fd93baf35357))
* **web:** compare forwarded binary chunks efficiently ([6707a34](https://github.com/s-hirano-ist/s-private/commit/6707a34a881164f35c55df7afd4f7266df931121))
* 共通backend分離後の設計資料を整理 ([91df897](https://github.com/s-hirano-ist/s-private/commit/91df89755db9c93cb84d0550cabbcd198f3152cd))


### Maintenance

* **api:** align input contracts and OpenAPI constraints ([9f8a678](https://github.com/s-hirano-ist/s-private/commit/9f8a678516f434565dbdc35c7026635f678d3925))
* **api:** derive HTTP errors from shared contracts ([98baddb](https://github.com/s-hirano-ist/s-private/commit/98baddb79d879c8165d0bb451746ff8c43226b33))
* **api:** share typed route registration and response validation ([f86e048](https://github.com/s-hirano-ist/s-private/commit/f86e04873dcaa1b944ee1e14f7d69a5f71aa284b))
* **api:** エラーコードとHTTP statusを契約で対応付ける（2/4） ([65d6b8c](https://github.com/s-hirano-ist/s-private/commit/65d6b8c6c1328009664c6395cae4b38b0d3d27bf))
* **api:** 入力契約とOpenAPIの制約を整合する（1/4） ([b267c3e](https://github.com/s-hirano-ist/s-private/commit/b267c3e0e0baed66879229fe69e02ffa3e2ab99c))
* **api:** 型付きルート登録とJSON出力検証を共通化する（4/4） ([c63768b](https://github.com/s-hirano-ist/s-private/commit/c63768b6e4ee109de928f929565bb8943be9f5bf))
* **backend:** extract shared authentication HTTP handlers ([1eb92bc](https://github.com/s-hirano-ist/s-private/commit/1eb92bc1fcff0fa34c03d22d009308891e065f0a))
* **backend:** preserve read model types through DTO mapping ([a1d243d](https://github.com/s-hirano-ist/s-private/commit/a1d243d88ad7d83b57ebc59941f21e7d1a123979))
* **backend:** retire legacy mobile HTTP handlers ([7a68125](https://github.com/s-hirano-ist/s-private/commit/7a68125ad575bd09eeaa4076369f07bdbb0b42b9))
* **backend:** share API service composition ([abe8458](https://github.com/s-hirano-ist/s-private/commit/abe8458ccfda1fb653838444d7854b54abeed046))
* **backend:** share local development fixtures ([804d379](https://github.com/s-hirano-ist/s-private/commit/804d379b42df5a0d7334127699e5494b97c3520a))
* **backend:** ローカル開発 fixture を共有化 ([5575829](https://github.com/s-hirano-ist/s-private/commit/5575829c24ee3590adbc767930997ba89422f93e))
* backend共有層の基盤と依存境界を追加 ([8b714ed](https://github.com/s-hirano-ist/s-private/commit/8b714ed9635eace3cffd7c12904943d5134d3f3e))
* **backend:** 共通 API の依存組み立てを独立 ([d686021](https://github.com/s-hirano-ist/s-private/commit/d686021a001977c265b193f713c1ddbc95707dbf))
* **backend:** 旧mobile APIとadapterを撤去 ([64dd8b0](https://github.com/s-hirano-ist/s-private/commit/64dd8b0b0f68049322f1b452afe14b9dd89eea24))
* **backend:** 認証 HTTP handler を共有化 ([31ef250](https://github.com/s-hirano-ist/s-private/commit/31ef2504f1c426937f5b817084d251b280b4b898))
* **backend:** 読み取りモデルとDTO変換の型を維持する（3/4） ([d1e3d85](https://github.com/s-hirano-ist/s-private/commit/d1e3d8533811b66861e636892199b4bc06191f07))
* bump all workspace package major versions ([84c7b0a](https://github.com/s-hirano-ist/s-private/commit/84c7b0a15a35d99112bdeed7c8da9029eb682515))
* **cache:** retire content invalidation API and batch callbacks ([da70446](https://github.com/s-hirano-ist/s-private/commit/da70446339d2d9a7c1d6dda159f6e7cf25dae199))
* **cache:** 不要なキャッシュ無効化APIとバッチ通信を撤去 ([6b7e3f4](https://github.com/s-hirano-ist/s-private/commit/6b7e3f418cc2c790b1dcd3e50913928258ee8e73))
* CLIのApplication共有化とnpm公開対象の限定 ([7984f9d](https://github.com/s-hirano-ist/s-private/commit/7984f9d493066570f0e212bcbd64ae08116ed73d))
* consolidate backend into standalone service ([75af2b6](https://github.com/s-hirano-ist/s-private/commit/75af2b696aa3a056bd731266569dec38b8a6dbb2))
* consolidate executable applications under apps ([defb310](https://github.com/s-hirano-ist/s-private/commit/defb310990781ed2910828995e182ed163e8c0b0))
* **cron:** retire web schedules and own push delivery in backend ([35c39b9](https://github.com/s-hirano-ist/s-private/commit/35c39b90fba3f71171a1ceaa5deca5dd39d2e943))
* **cron:** Webの旧scheduleとPush配送adapterを撤去 ([e0a6099](https://github.com/s-hirano-ist/s-private/commit/e0a6099799f21fce9fa63f0cb2497610421943f8))
* **deps:** unify Node.js 26 and Renovate updates ([0b7c51f](https://github.com/s-hirano-ist/s-private/commit/0b7c51f1b0031aa9030f7f18a03177985d7d6545))
* **deps:** update dependency eslint-plugin-unicorn to v78 ([598530f](https://github.com/s-hirano-ist/s-private/commit/598530fc1f08b6c1c439a53515b2f44b5c081b00))
* **deps:** update dependency eslint-plugin-unicorn to v78 ([cc3f9f3](https://github.com/s-hirano-ist/s-private/commit/cc3f9f35daad7e919f8cc622d585315103fdfed5))
* **deps:** update dependency eslint-plugin-unicorn to v79 ([68a05dd](https://github.com/s-hirano-ist/s-private/commit/68a05dd576f0181262faf2ae7e0c5fcb1b3f0308))
* **deps:** update dependency eslint-plugin-unicorn to v79 ([22322f4](https://github.com/s-hirano-ist/s-private/commit/22322f4e3138714066d78a386610b90e5d5d5d73))
* **deps:** update dependency happy-dom to v21 [security] ([083cc72](https://github.com/s-hirano-ist/s-private/commit/083cc72b723a44f7e7c4363e70486187d2f466a5))
* **deps:** update dependency happy-dom to v21 [security] ([fe83da8](https://github.com/s-hirano-ist/s-private/commit/fe83da8b35d5373884651a81e6517c9007946026))
* **deps:** update mise ([934af03](https://github.com/s-hirano-ist/s-private/commit/934af0301e01cb124e021e1eb3463e2e8d9b211d))
* **deps:** update mise ([8aa7b03](https://github.com/s-hirano-ist/s-private/commit/8aa7b03a30eb905eb04dcba5df8d9d2022fff7b6))
* **deps:** update node and pnpm ([112702b](https://github.com/s-hirano-ist/s-private/commit/112702bc5a24e7604a28cf3ec8af71038db8f709))
* **deps:** update node and pnpm ([667f93e](https://github.com/s-hirano-ist/s-private/commit/667f93ece6d212cae1f67b85775873c3f8fa3ff5))
* **dev:** run Web and shared backend together ([e97686b](https://github.com/s-hirano-ist/s-private/commit/e97686b5b276d4cf535528e85588166156dfb087))
* **dev:** Webと独立Hono backendの起動・E2Eを統合 ([f4f3cfb](https://github.com/s-hirano-ist/s-private/commit/f4f3cfb2b3f4917440e36d19c86e3998d9b5589a))
* establish shared application and infrastructure layers ([30f1f36](https://github.com/s-hirano-ist/s-private/commit/30f1f369f6f0e50c08853b3b5f97ad195ff3bc10))
* exclude local mise lock updates from layer refactor ([2567605](https://github.com/s-hirano-ist/s-private/commit/2567605d9550810269fcdda4fb42ab2b904476fd))
* extract application contracts sync and operations ([c9b5758](https://github.com/s-hirano-ist/s-private/commit/c9b5758ea8b3adaa63b3909132b4c7dd903d0427))
* extract article and note backend use cases ([c20204f](https://github.com/s-hirano-ist/s-private/commit/c20204f2e2a9f496909a2e7b82c05aaae27df052))
* extract sync operations and search backend ([b997717](https://github.com/s-hirano-ist/s-private/commit/b997717f0484389e51693c6abc4b31fe8c835e22))
* fetch web articles and notes through generated API client ([60900c1](https://github.com/s-hirano-ist/s-private/commit/60900c11ec8c787c8604a9c1ba7f454f1c1c92d0))
* format backend composition types ([f36dc02](https://github.com/s-hirano-ist/s-private/commit/f36dc0275b61e07bd3d81320802cf3f2161e0df9))
* host the mobile API through Hono in Next.js ([0c7f3ee](https://github.com/s-hirano-ist/s-private/commit/0c7f3ee72122643b10bc9782b2ae862db0ae76f4))
* inject image processing through application ports ([047b5eb](https://github.com/s-hirano-ist/s-private/commit/047b5eb627851d99a4d849c386117912398aa240))
* **ios:** use generated shared backend client ([aa1cd22](https://github.com/s-hirano-ist/s-private/commit/aa1cd2213365f6f16f5d13062bc94b337f194403))
* **ios:** 全 API 通信を Swift 生成 client へ移行 ([707c49f](https://github.com/s-hirano-ist/s-private/commit/707c49f37688f190e72d8833eade3b33275359c9))
* isolate mutation use cases and persistence errors ([ab01792](https://github.com/s-hirano-ist/s-private/commit/ab01792226a22088f6afd2f9293fe2a686cd78e3))
* mobile APIをNext.js内のHonoへ集約 ([aaf5196](https://github.com/s-hirano-ist/s-private/commit/aaf5196e9cc14a00df401bb6d67f908c154ff34a))
* move image and book processing into backend ([33359e3](https://github.com/s-hirano-ist/s-private/commit/33359e34dd1960861f3195f899fb179ad03b8db1))
* normalize shared API mutation dependency type ([18549bb](https://github.com/s-hirano-ist/s-private/commit/18549bbba19ebe6217392ed9b879a67d389ed15d))
* QueryとPrisma検索adapterを分離 ([2f6f999](https://github.com/s-hirano-ist/s-private/commit/2f6f9991c1e239b897bdb074d1419b7a78bb6818))
* separate content queries from HTTP and persistence ([11abf1a](https://github.com/s-hirano-ist/s-private/commit/11abf1a6188a921bbcbf36003feac41545460b7e))
* separate delivery policies and infrastructure concerns ([ad16655](https://github.com/s-hirano-ist/s-private/commit/ad1665596a0681c663c99f609e7e18d56c393cf9))
* share backend auth tenant and notification services ([bf6d3c5](https://github.com/s-hirano-ist/s-private/commit/bf6d3c5e851ed95f902719cbf4b270f0a5e7bee9))
* share CLI application and limit npm publication ([45ce27a](https://github.com/s-hirano-ist/s-private/commit/45ce27a77a7c1209ac030d9d52674ebfd2799987))
* use owner-scoped existence checks for duplicate rules ([e360ec3](https://github.com/s-hirano-ist/s-private/commit/e360ec32025d2a999058d44610650198bf918737))
* **web:** fetch image and book views through common API ([5ca76a8](https://github.com/s-hirano-ist/s-private/commit/5ca76a887c6b2cd47d4cc7a2b1825b4b90b9f558))
* **web:** remove legacy form and domain error adapters ([a23478b](https://github.com/s-hirano-ist/s-private/commit/a23478b6520bbf935e63d13509cd0eef2c4a9079))
* **web:** remove unused article persistence adapters ([f290728](https://github.com/s-hirano-ist/s-private/commit/f290728f6e99c968186167ed73320d625d8a8b8a))
* **web:** remove unused note persistence adapters ([6e793ab](https://github.com/s-hirano-ist/s-private/commit/6e793ab848de5bafc56383b0ef0994f261ebd8c0))
* **web:** report rendering failures without domain events ([93bd9d9](https://github.com/s-hirano-ist/s-private/commit/93bd9d9b3679d22ecdbde1670cedc91fd99b6855))
* **web:** require standalone backend and remove embedded runtime ([df05105](https://github.com/s-hirano-ist/s-private/commit/df05105e6cfa44521f7068d4e62d4769eab0715e))
* **web:** retire book adapters and retain backend regression coverage ([f523fd8](https://github.com/s-hirano-ist/s-private/commit/f523fd890aeeea5b2b729618c70a479da6064cf4))
* **web:** retire image adapters and retain backend regression coverage ([5e78850](https://github.com/s-hirano-ist/s-private/commit/5e788501854c6203f468ed21bcf395fb299274c6))
* **web:** route content writes through generated common API ([ed65fbc](https://github.com/s-hirano-ist/s-private/commit/ed65fbc9a11f3c6a68d9b739fa7b99af323a1c89))
* **web:** SSR表示エラーをWebの監視へ分離 ([11c13c2](https://github.com/s-hirano-ist/s-private/commit/11c13c2a07fe2cc4ebe358cc76c11ed0c2ab8baa))
* **web:** use generated API for push subscriptions ([9fe1dfe](https://github.com/s-hirano-ist/s-private/commit/9fe1dfe937570094c0a50e69c198ef9ff3496ffd))
* **web:** use generated common API client for search ([efe0d2a](https://github.com/s-hirano-ist/s-private/commit/efe0d2a5805a9becb310f4faf5a8c11356874b26))
* **web:** use generated query validation and API errors ([5628797](https://github.com/s-hirano-ist/s-private/commit/5628797cf0ef0d831a3a0e16eb93bb1069f4c03b))
* **web:** validate sessions through generated backend client ([ee5e4eb](https://github.com/s-hirano-ist/s-private/commit/ee5e4eb9e7043f63303aecb09486494a5f2bed46))
* **web:** Web Push を共通 API の生成クライアントへ移行 ([54c0f8f](https://github.com/s-hirano-ist/s-private/commit/54c0f8fe88f3353589be30ae6108e1277a323627))
* **web:** セッション検証を共通 API へ移行 ([a961a45](https://github.com/s-hirano-ist/s-private/commit/a961a4568db87127a7bf384f7231aeb18fb726f8))
* Webの記事・ノート取得を生成APIクライアントへ切替 ([879b64d](https://github.com/s-hirano-ist/s-private/commit/879b64dcad981cd57ee793198813d64b5eda9f3b))
* **web:** 作成・削除を共通 API に移行して再送 ID を保持 ([9801f11](https://github.com/s-hirano-ist/s-private/commit/9801f113c81456b80ac9d807569c246011b2ff72))
* **web:** 共通backend接続を必須にして組み込みruntimeを撤去 ([cfaacff](https://github.com/s-hirano-ist/s-private/commit/cfaacff8591ddf498978f2b83f08a3d22b09609e))
* **web:** 旧FormData・domain error adapterを撤去 ([5cfbd2b](https://github.com/s-hirano-ist/s-private/commit/5cfbd2b18a55d2ca01de0949329a0c8cb6c387f7))
* **web:** 未使用articles adapterを撤去 ([cf4d200](https://github.com/s-hirano-ist/s-private/commit/cf4d2005e3e779d3dc60a4e819fbfc8e1528836b))
* **web:** 未使用books adapterを撤去 ([5fed0ee](https://github.com/s-hirano-ist/s-private/commit/5fed0ee3b5c983f3e15d6cd9dc9423e2d8984060))
* **web:** 未使用images adapterを撤去 ([408e433](https://github.com/s-hirano-ist/s-private/commit/408e4335a642c2a729d8f1bc2450a1a42df9aad2))
* **web:** 未使用notes adapterを撤去 ([cbf027f](https://github.com/s-hirano-ist/s-private/commit/cbf027feca85917745d46e6c18f57a12a353ffcc))
* **web:** 検索を共通 API の生成クライアントに移行 ([40ea411](https://github.com/s-hirano-ist/s-private/commit/40ea411dd30973250ad1bfe3616d7b64fb9929f3))
* **web:** 画像・書籍の参照を共通 API に移行 ([d814789](https://github.com/s-hirano-ist/s-private/commit/d81478960096646e3dafc522ae5f7c631d9932d8))
* **web:** 追加読み込みと検索を共通API境界へ統一 ([4d6d0f2](https://github.com/s-hirano-ist/s-private/commit/4d6d0f24820a0f9727038f7dbe51b73f0623f4e8))
* 作成削除ユースケースとPrisma例外を分離 ([652f560](https://github.com/s-hirano-ist/s-private/commit/652f560bd5271317ae796cc4857f33ca767f408c))
* 同期とoperationのAPI逆依存を解消 ([47c8597](https://github.com/s-hirano-ist/s-private/commit/47c8597a8d50ee3f230094f4b523cd20becc53e5))
* 実行対象をapps配下へ統一 ([41969e2](https://github.com/s-hirano-ist/s-private/commit/41969e23ee39dfaec49e06721dabdf240b806f02))
* 画像parserとSharpをportで分離 ([871b23d](https://github.com/s-hirano-ist/s-private/commit/871b23dbbccfe2992d4bb46da8d3c4955c13a4f2))
* 配信portとcoreの責務を整理 ([792802f](https://github.com/s-hirano-ist/s-private/commit/792802f6126f8cc10d4329d725f6a9065f8c5999))
* 重複確認から不正な状態復元を撤去 ([61ae2da](https://github.com/s-hirano-ist/s-private/commit/61ae2da6dbae487a85aa6723bd7a24d59747c348))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @s-hirano-ist/s-ui bumped to 3.0.0

## [3.16.1](https://github.com/s-hirano-ist/s-private/compare/s-private-v3.16.0...s-private-v3.16.1) (2026-10-11)


### Bug Fixes

* remove obsolete Sentry logging option ([be9bc3f](https://github.com/s-hirano-ist/s-private/commit/be9bc3f906d3c81e5a84a85a31df6ec7d164dc60))


### Maintenance

* **deps:** update dependency @sentry/nextjs to v11 ([3839520](https://github.com/s-hirano-ist/s-private/commit/38395203efec73c2fbd769a2de63f5a6d141b9f3))

## [3.16.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v3.15.0...s-private-v3.16.0) (2026-10-06)


### Features

* add shared iOS and web app icons ([1a27ef9](https://github.com/s-hirano-ist/s-private/commit/1a27ef9382e2ea71587345fff90ccc7c99421592))
* **ios:** complete Japanese and English localization ([36b65f2](https://github.com/s-hirano-ist/s-private/commit/36b65f28b84cfba35899ab43d2acb8dc450fa84c))
* rename app display name to Memdex ([ea727e8](https://github.com/s-hirano-ist/s-private/commit/ea727e81f170806dd3102dcca9978740097b4b7e))


### Bug Fixes

* build workspace dependencies on Vercel ([0231671](https://github.com/s-hirano-ist/s-private/commit/0231671f9d043784d2412fd18d31d244e62daf46))
* ignore pnpm pipeline in knip ([8d01a45](https://github.com/s-hirano-ist/s-private/commit/8d01a45c034a5e3a34399beda4fe25c7b072d6e6))
* **ios:** align notes empty state and book grid ([013901d](https://github.com/s-hirano-ist/s-private/commit/013901db39e014a8769399312d8d7e709ed8670f))
* **ios:** Articles・Notes 一覧の余白と区切り線を調整 ([35fd058](https://github.com/s-hirano-ist/s-private/commit/35fd058847937b2df548558a90fe427edc4521b3))
* **ios:** display book covers as square thumbnails ([8dca2ab](https://github.com/s-hirano-ist/s-private/commit/8dca2ab92d99af584ca35dcf720df29536176103))
* **ios:** refine article and note list spacing ([dd177a4](https://github.com/s-hirano-ist/s-private/commit/dd177a4e683a7c9676aece997de3c0bb3d159206))
* **ios:** remove duplicate domain titles and align tab order ([c224a27](https://github.com/s-hirano-ist/s-private/commit/c224a27dde2a3363e98a57187cf249abd4ab6706))
* **ios:** simplify list refresh and hide sync cancellation ([8d20f1d](https://github.com/s-hirano-ist/s-private/commit/8d20f1d9a32f2eeff364101fb7da4e71d77cd003))
* **ios:** simplify sync progress indicator ([47c2caf](https://github.com/s-hirano-ist/s-private/commit/47c2caf9d1cabf3ba03adfe9ef0c9e1f49d5fd05))
* **ios:** stabilize interactions and loading states ([15bfd25](https://github.com/s-hirano-ist/s-private/commit/15bfd253003bbbf37cac50097efa922b7427dd6c))
* **ios:** use stable title field identifier in UI test ([0c5d099](https://github.com/s-hirano-ist/s-private/commit/0c5d0992f25532b0c9d04ca7c3a3850debcc6940))
* **ios:** 一覧見出しの重複をなくしタブ順を Web に合わせる ([429d5bf](https://github.com/s-hirano-ist/s-private/commit/429d5bfc32f51b95382884a331a9120fe087538a))


### Documentation

* clarify production API prerequisite for iOS device tests ([526d70b](https://github.com/s-hirano-ist/s-private/commit/526d70b24cdac8923d3eb940f5e71e9f459eab51))
* describe iOS app in root README ([0df9cc5](https://github.com/s-hirano-ist/s-private/commit/0df9cc54b3787a2adeb811ea82205d82cd89939d))
* explain intentional absence of IaC ([a51f575](https://github.com/s-hirano-ist/s-private/commit/a51f575e153255efffe59e5183201935dcd26ca4))
* require local verification for preview migration changes ([d3f005a](https://github.com/s-hirano-ist/s-private/commit/d3f005a8e1e3ec5a6179f95b12143f56bad0193f))


### Maintenance

* adopt Vite+ for tests and code checks ([a4e46ce](https://github.com/s-hirano-ist/s-private/commit/a4e46cebc0dfd60f01735e2231704cf710906879))
* declare permissions in reusable check job ([071c2b3](https://github.com/s-hirano-ist/s-private/commit/071c2b36ee652fda56427af639cce78a76fd074d))
* **deps:** update dependency eslint-plugin-unicorn to v77 ([05764de](https://github.com/s-hirano-ist/s-private/commit/05764deafb3ae3ac189314229e7badb75efea597))
* **deps:** update mise ([c31d0ea](https://github.com/s-hirano-ist/s-private/commit/c31d0ea4125f050e3c919f539376ea1ae7ecb5ae))
* **deps:** update non-major ([1864d30](https://github.com/s-hirano-ist/s-private/commit/1864d30bd274d75e506a8c139f1cc89b3953bfc0))
* **deps:** update non-major ([86569c0](https://github.com/s-hirano-ist/s-private/commit/86569c0b982d5dc35529e00b3b580e5094bed88d))
* **deps:** update pnpm to v12.9.1 ([1977c5d](https://github.com/s-hirano-ist/s-private/commit/1977c5dcde4bd5c3f9796cb3e4795142759ccd73))
* fix timeout mins ([3bddba9](https://github.com/s-hirano-ist/s-private/commit/3bddba9cc2fbbb0ad12efcaee3b33ae4cda14a66))
* fix timeout mins ([88eeeed](https://github.com/s-hirano-ist/s-private/commit/88eeeedca670cdfb8d750c6285c7a10946e0280b))
* isolate mobile and push persistence adapters ([b4cb239](https://github.com/s-hirano-ist/s-private/commit/b4cb239a3b26f28221e9a12fbc601834c84067d4))
* merge main and restore mutation CI compatibility ([4971ae7](https://github.com/s-hirano-ist/s-private/commit/4971ae77044fce1c1aa50be860705f329a9fc3fd))
* mobile・push 通知の永続化依存を分離 ([#2788](https://github.com/s-hirano-ist/s-private/issues/2788)) ([794a14a](https://github.com/s-hirano-ist/s-private/commit/794a14aedbaa1f5e74b89d843a4b1528c506a02f))
* replace turbo tasks with pnpm workspace ([029e82b](https://github.com/s-hirano-ist/s-private/commit/029e82b7901abaa81d96b49d6b2eefa8799f3459))
* reuse GitHub Actions checks workflow ([334a54f](https://github.com/s-hirano-ist/s-private/commit/334a54f98f373886c373b91178e26d5f5e3b4c2e))
* separate reusable checks by token permissions ([5a405b0](https://github.com/s-hirano-ist/s-private/commit/5a405b0dcb92e055854e74a9e5e4f99d4a70e70b))
* split reusable workflows by permission scope ([a874067](https://github.com/s-hirano-ist/s-private/commit/a8740673f136c60b0aade933fadeacfef1d693b8))
* use caller cap for reusable workflow permissions ([7b65b3f](https://github.com/s-hirano-ist/s-private/commit/7b65b3fe276339e0c6512049f154ff4ca537cc01))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @s-hirano-ist/s-ui bumped to 2.2.1

## [3.15.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v3.14.0...s-private-v3.15.0) (2026-09-29)


### Features

* **images:** add infinite scrolling to image lists ([1b3d44b](https://github.com/s-hirano-ist/s-private/commit/1b3d44bb51e871df9ee69b39a88c7e11fd07b6c9))
* **images:** 画像一覧を無限スクロールに変更 ([ccba869](https://github.com/s-hirano-ist/s-private/commit/ccba869ab8af107e8233df9bd89d05293b1ff360))
* iOS のローカル優先同期に切り替える ([97f43fd](https://github.com/s-hirano-ist/s-private/commit/97f43fdfb4337897d6c9c8aaf174f4864cd08922))
* **ios:** align content colors with web palette ([60d2ca7](https://github.com/s-hirano-ist/s-private/commit/60d2ca7b7098790825da58b115e5025042618bdb))
* make iOS content local-first with manifest sync ([f7e3f23](https://github.com/s-hirano-ist/s-private/commit/f7e3f23332dcdb840187e910e500ab43a8bb1675))
* **mobile:** add owner-scoped delta sync and paged offline views ([243082e](https://github.com/s-hirano-ist/s-private/commit/243082e81c4fea4f89888b447c109be1209c6fe2))
* show viewer counts in status navigation ([e00c462](https://github.com/s-hirano-ist/s-private/commit/e00c462b3c8c804edc5cb8e8e720e176b295c191))


### Bug Fixes

* avoid image sync timeout on iOS ([88e193f](https://github.com/s-hirano-ist/s-private/commit/88e193f55f199a502efab5d26a75f36919982e48))
* backbutton delete ([909a4f9](https://github.com/s-hirano-ist/s-private/commit/909a4f902a37efa34f4b6bd8d8b9c954a9526451))
* **ci:** remove unused react-scan dependency ([0afce4a](https://github.com/s-hirano-ist/s-private/commit/0afce4a68c3de7b64b4bf0636d80e2f4f79914a3))
* **ci:** restore lint and e2e after dependency updates ([d91e126](https://github.com/s-hirano-ist/s-private/commit/d91e12636dc898e7f8fc857ab15f1352be5bf0ab))
* close create dialog during submission and restore failed drafts ([45a5dad](https://github.com/s-hirano-ist/s-private/commit/45a5dad298e33b98cc98c75d02f1e07fd63228bf))
* **database:** create mobile sync triggers after migrations ([bfea2f4](https://github.com/s-hirano-ist/s-private/commit/bfea2f457d8ad6da73e25fc802ae3e56156c39a1))
* design ([7850ded](https://github.com/s-hirano-ist/s-private/commit/7850ded8e4792095f93309702d81b4163dc2b704))
* **dev:** retain React Scan with client instrumentation ([58f16d7](https://github.com/s-hirano-ist/s-private/commit/58f16d750a2b037bf672185a69799d4879afbec8))
* images一覧の上部余白を拡大 ([6f04124](https://github.com/s-hirano-ist/s-private/commit/6f04124eb823dafbabd7e0642cb83b8677f5571f))
* increase top spacing in image lists ([9d330d7](https://github.com/s-hirano-ist/s-private/commit/9d330d70dfb1f0f4066d32abe35471c88c03debb))
* **ios:** align content status filter with web ([10d860d](https://github.com/s-hirano-ist/s-private/commit/10d860ddd23edba945781d3330c3d784e9cddb61))
* **ios:** move settings action to domain header ([f46d40f](https://github.com/s-hirano-ist/s-private/commit/f46d40fb0132dbd6ab02e18fb1530333e1404930))
* **ios:** simplify image detail viewer ([892dde8](https://github.com/s-hirano-ist/s-private/commit/892dde810998f412329bd2d268215eda738df5c5))
* iOSの画像同期タイムアウトを解消 ([c63bac3](https://github.com/s-hirano-ist/s-private/commit/c63bac38ee189778e8ef0d2c8b9676c0e9b96e62))
* **ios:** 画像ビューアのタイトルと公開状態を削除 ([670ade6](https://github.com/s-hirano-ist/s-private/commit/670ade6fb2b97b41dbc4200af86d2bbfc6de6114))
* make local sample images visible ([#2822](https://github.com/s-hirano-ist/s-private/issues/2822)) ([620131a](https://github.com/s-hirano-ist/s-private/commit/620131aa8ffe6fcbaea7aff7a4dd2de1e67c574c))
* padding format ([1df03cd](https://github.com/s-hirano-ist/s-private/commit/1df03cd5712b024806de4e40183375e38620be56))
* remove legacy iOS sync fallback ([35ade1a](https://github.com/s-hirano-ist/s-private/commit/35ade1ad702ae903b853328e0de954275b57be07))
* search card bug ([26e3c6c](https://github.com/s-hirano-ist/s-private/commit/26e3c6cd203c9e5f31f7804c06679978b04ee34e))
* seed data to use isbn ([250b9c3](https://github.com/s-hirano-ist/s-private/commit/250b9c34efaa500bf17057b12cad4d6156f2d95f))
* serve nested image paths in local development ([f2ed3bf](https://github.com/s-hirano-ist/s-private/commit/f2ed3bfd9952067768c0e817e6ed8497d2cefcb2))
* show article category options above mobile dialog ([9c6ea7c](https://github.com/s-hirano-ist/s-private/commit/9c6ea7c8e5a492656f884fedfd67c958e9530290))
* sync iOS content with servers lacking manifest API ([59f537e](https://github.com/s-hirano-ist/s-private/commit/59f537e3506d84e06a0a64552c7b984b2d215452))
* **test:** prebundle Storybook browser dependencies ([b7b1c12](https://github.com/s-hirano-ist/s-private/commit/b7b1c12ddcfda3d88835186b46e9df2b9f7ba320))
* viewer padding ([9e616b3](https://github.com/s-hirano-ist/s-private/commit/9e616b3982cfd2739782bc84091c7bc0fcab7224))
* 開発環境のサンプル画像を表示する ([74e241d](https://github.com/s-hirano-ist/s-private/commit/74e241d6cc720f1551c0b8b2f67855620450053e))


### Documentation

* Codexの完了条件に動作確認とPR作成を追加 ([162f0f0](https://github.com/s-hirano-ist/s-private/commit/162f0f083b50e6ea668457539dbbb41af8549884))
* handle issue number prompts through PR creation ([123add6](https://github.com/s-hirano-ist/s-private/commit/123add6c0408eac9d70c7fd3cef59bda501aa2fb))
* Issue番号からPR作成まで進める運用を追加 ([3a9b57a](https://github.com/s-hirano-ist/s-private/commit/3a9b57adfa6adaf5fd85f062007fdd08ec4f1980))
* require explicit request for issue state changes ([f7e97dd](https://github.com/s-hirano-ist/s-private/commit/f7e97ddd4ef9d3d39d247c1ecf5fed9c7e1c6d0f))
* require verification and PR creation for Codex tasks ([6e7a3ec](https://github.com/s-hirano-ist/s-private/commit/6e7a3ec42deea1210ae818b29af1824803e253bc))
* verify latest main before worktree implementation ([b0439b3](https://github.com/s-hirano-ist/s-private/commit/b0439b334f65d725726571bffac2f6c85ba1baf3))


### Maintenance

* **deps:** update dependency rumdl to v0.2.77 ([a58a75f](https://github.com/s-hirano-ist/s-private/commit/a58a75f996a1022a96114b56e97acca09b67c978))
* **deps:** update non-major ([935915d](https://github.com/s-hirano-ist/s-private/commit/935915d9671a5f5145f1345e1a41c6b54fba993d))
* **deps:** update non-major ([817144a](https://github.com/s-hirano-ist/s-private/commit/817144ad934470193257cd78b0427bd6dd1cb46a))
* **deps:** update pnpm to v12.6.0 ([721d3a3](https://github.com/s-hirano-ist/s-private/commit/721d3a33bae3dbaaaf766cc0796041a9c67b8711))
* merge main into mobile sync branch ([d36eefa](https://github.com/s-hirano-ist/s-private/commit/d36eefa7f3a68218e56f5797ab8c7748ce57ccb8))
* sample all Sentry traces ([6c9eb66](https://github.com/s-hirano-ist/s-private/commit/6c9eb66c2571981c39cf33eb4fa5ce28ed6ad494))
* share viewer and dumper page structure ([d34b6bb](https://github.com/s-hirano-ist/s-private/commit/d34b6bb8354aa03bf21cea7b59f5d8f4c724adba))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @s-hirano-ist/s-ui bumped to 2.2.0

## [3.14.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v3.13.2...s-private-v3.14.0) (2026-09-24)


### Features

* add daily Web Push notifications ([f905560](https://github.com/s-hirano-ist/s-private/commit/f9055604bfdfac91995be1d415c385863ce20539))
* add worktree-safe iOS Codex workflow ([a215645](https://github.com/s-hirano-ist/s-private/commit/a21564560fd956125cdf1d82fb0f293cf07ae932))
* align web content navigation with iOS ([29f6e40](https://github.com/s-hirano-ist/s-private/commit/29f6e403d7f2295c2418e4d60354da6ab6b37428))
* **ios:** add authenticated mobile API foundation ([f90f5e5](https://github.com/s-hirano-ist/s-private/commit/f90f5e57a3ba4cf553e1158311daf60e4cd3c152))
* **ios:** add device integration foundation ([7126496](https://github.com/s-hirano-ist/s-private/commit/71264963a185e42d13847a3b7da4b2410c8c3d0b))
* **ios:** add durable offline sync ([502392d](https://github.com/s-hirano-ist/s-private/commit/502392d7273ab051a00357db387857b87c69ad66))
* **ios:** add iOS 27 development environment ([5305598](https://github.com/s-hirano-ist/s-private/commit/53055986d1e6a88db5f806d4a2ebf0d03922854f))
* **ios:** add media grids and thumbnail caching ([b253247](https://github.com/s-hirano-ist/s-private/commit/b25324709a4d668339f55d79a800a79678b243a2))
* **ios:** add native online content screens ([16b76cc](https://github.com/s-hirano-ist/s-private/commit/16b76ccb7d6ec964a73ed14037bd9b3529f1c347))
* **ios:** iOS 27開発環境とサンプルアプリを追加 ([79d0f91](https://github.com/s-hirano-ist/s-private/commit/79d0f917d64bb6ade543863f42bd2d05247971d7))
* **ios:** move search to top toolbar and use four tabs ([f710bfd](https://github.com/s-hirano-ist/s-private/commit/f710bfd0830830ee2b426620b911c79e62f9a85b))
* **ios:** オンライン版のコンテンツ画面を追加 ([6c16adb](https://github.com/s-hirano-ist/s-private/commit/6c16adbcbde431d8e5aea95f7883d18026a220df))
* **ios:** モバイルAPI基盤を追加 ([009c520](https://github.com/s-hirano-ist/s-private/commit/009c5209677d8fbf7f50d54cac9a5cb00317a444))
* **ios:** 実機連携の基盤を追加 ([245237f](https://github.com/s-hirano-ist/s-private/commit/245237ffb0b19a7c479c6477e52826d4c91f1e2e))
* **observability:** route errors to Sentry and limit notifications ([5c6fd5c](https://github.com/s-hirano-ist/s-private/commit/5c6fd5c8b2dd96a6aadad6250dad0d7ddd754d6c))
* restrict Tailwind colors to semantic tokens ([c969750](https://github.com/s-hirano-ist/s-private/commit/c969750257537848b88eb4ecbd90dfb61ff92de5))
* seed local development sample data on first sign-in ([8ea2966](https://github.com/s-hirano-ist/s-private/commit/8ea296619107fd4ccbd0ec391b0b465f36fbf270))
* **storybook:** add missing component stories ([26929f8](https://github.com/s-hirano-ist/s-private/commit/26929f843c758931d63de8b1eb155aad4adc74ca))
* **storybook:** 未収録コンポーネントのストーリーを追加 ([be12b75](https://github.com/s-hirano-ist/s-private/commit/be12b75ca0ca4a43da7b56b31b0def725eb7a503))


### Bug Fixes

* **auth:** repair local sessions and tenant context across reloads ([f448f84](https://github.com/s-hirano-ist/s-private/commit/f448f84bbef859e3682c8768293bf4b8ad053394))
* **build:** skip Sentry transforms without auth token ([74b70c2](https://github.com/s-hirano-ist/s-private/commit/74b70c268f7dcca1b52789ce639cfe53a7e68c6d))
* **ci:** register push service worker with knip ([bc3ba79](https://github.com/s-hirano-ist/s-private/commit/bc3ba7950b42de19594c1401baa866f0bdd0ffeb))
* format ([e42ef63](https://github.com/s-hirano-ist/s-private/commit/e42ef6337968137ccca0ba7b6c1c2dec1c0929c2))
* improve web push error feedback and routing ([8f7f298](https://github.com/s-hirano-ist/s-private/commit/8f7f298d3ce79c47173a4661fae71cfa639012bd))
* **ios:** apply local xcconfig to generated project ([641e424](https://github.com/s-hirano-ist/s-private/commit/641e4242d844d8b274fe4d5b60eebbf89b6ef932))
* **ios:** open Xcode 27 Device Hub ([d09014a](https://github.com/s-hirano-ist/s-private/commit/d09014adbcd7f2f537f90831573afa73c3fdb9d8))
* **ios:** pass mobile API config through turbo ([4ea7e7b](https://github.com/s-hirano-ist/s-private/commit/4ea7e7b8d0ddd6995ae0e2502a6abd0a0800e294))
* **ios:** scope mobile API to each linked user ([4dc1487](https://github.com/s-hirano-ist/s-private/commit/4dc14874088350f3f669477071c506dde5432c09))
* **ios:** sign simulator builds for app capabilities ([bfe0bd2](https://github.com/s-hirano-ist/s-private/commit/bfe0bd26c6e392dd78b0d972181bb91509c07b7a))
* more designs ([8ea517d](https://github.com/s-hirano-ist/s-private/commit/8ea517db81c79dc36ab5100af602568b47745b82))
* move Vercel cron configuration under app root ([bb2dbc4](https://github.com/s-hirano-ist/s-private/commit/bb2dbc4a578ab3d9d54225756781bb7b4f04a476))
* padding of counter badge ([2f3e4c9](https://github.com/s-hirano-ist/s-private/commit/2f3e4c96a6acd9b5c276162982c6d35b548bc9dc))
* small padding issue ([6cd6c4f](https://github.com/s-hirano-ist/s-private/commit/6cd6c4f14b0eb6a2e38c6e8a5f576b786983baed))
* small padding issues ([21ce67e](https://github.com/s-hirano-ist/s-private/commit/21ce67e9a5a8c81c258f364dee3727c4a5471d20))
* small padding issues ([092a139](https://github.com/s-hirano-ist/s-private/commit/092a139902005c570856c594e42b257e9d8dc196))
* **ui:** adjust combobox empty state spacing ([8626019](https://github.com/s-hirano-ist/s-private/commit/8626019e533268a41cd8851bfaf45e38e48b1523))
* unify search result cards ([db66610](https://github.com/s-hirano-ist/s-private/commit/db666102ec8b7f273a6ac2cac1dcddee4c38ef79))
* 検索結果カード表示を統一 ([be4d195](https://github.com/s-hirano-ist/s-private/commit/be4d195f472b09ab4bb1f56ff3a02d52df5fcb7b))


### Documentation

* add iOS native app implementation plan ([2e8d858](https://github.com/s-hirano-ist/s-private/commit/2e8d858ef03ac8107db714772eabb8de465bc00f))
* check export link before opening create dialog ([4cd018a](https://github.com/s-hirano-ist/s-private/commit/4cd018a0ae6dee8ea030500e5660cea6dfca9a09))
* delete issue ([88b1cb3](https://github.com/s-hirano-ist/s-private/commit/88b1cb3e5dd257c9b12337f2eaa379d55112d2c3))
* delete issue ([948ab11](https://github.com/s-hirano-ist/s-private/commit/948ab119c1ef8fec9583a48dc03450881e633ddb))
* **ios:** clarify production mobile API endpoint ([d9e0905](https://github.com/s-hirano-ist/s-private/commit/d9e0905696575ab519a510d887497093e7ef3f0d))
* **ios:** record successful device smoke test ([e0b5d34](https://github.com/s-hirano-ist/s-private/commit/e0b5d3454534eeb856ddefa51f03f3373e0e3003))
* retry create dialog until hydrated ([64920cb](https://github.com/s-hirano-ist/s-private/commit/64920cb197a18d7b7cc2e694ba76762fa467cf44))


### Maintenance

* compact top navigation for mobile ([bedd46b](https://github.com/s-hirano-ist/s-private/commit/bedd46b50f67544810c997356faaefaa0225d20a))
* **deps:** update pnpm to v12.5.1 ([10f97e9](https://github.com/s-hirano-ist/s-private/commit/10f97e9f4447dca180270174e72b72f7761cbe0a))
* **deps:** update pnpm to v12.5.1 ([ab9d822](https://github.com/s-hirano-ist/s-private/commit/ab9d8225f90feeea5f1ba1c0de598e7a7fe3922b))
* **ios:** merge main and resolve grid search conflict ([26e7c41](https://github.com/s-hirano-ist/s-private/commit/26e7c41c9a17d7bdbbc9bbb4c693b2e3027c51ad))
* **ios:** share non-secret config across worktrees ([24c87a8](https://github.com/s-hirano-ist/s-private/commit/24c87a85c55e354c81fd771f761087bc57b92cbd))
* make Storybook agent workflow worktree-safe ([ab1ae39](https://github.com/s-hirano-ist/s-private/commit/ab1ae392a63cda0a0627ea05b9d9763da5cff558))
* make Storybook agent workflow worktree-safe ([45a0435](https://github.com/s-hirano-ist/s-private/commit/45a0435f81576a37e018b7bee9ee0172bb91b9c3))
* migrate local issues to GitHub Issues ([83dd25e](https://github.com/s-hirano-ist/s-private/commit/83dd25ed53b1b70865e6b1ecb99ba1f21262a340))
* remove obsolete issue workflow skill ([8a33446](https://github.com/s-hirano-ist/s-private/commit/8a3344673ebfb453cd03806c796ea4785f385f7f))
* resolve Storybook workflow merge conflict ([9105dee](https://github.com/s-hirano-ist/s-private/commit/9105dee0db92257cb78868a618dcbd4aa7f10c54))
* restore floating glass navigation ([ded1568](https://github.com/s-hirano-ist/s-private/commit/ded156894ddb78101a7985517100619504deb855))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @s-hirano-ist/s-ui bumped to 2.1.0

## [3.13.2](https://github.com/s-hirano-ist/s-private/compare/s-private-v3.13.1...s-private-v3.13.2) (2026-09-20)


### Bug Fixes

* 401 ([fc577e8](https://github.com/s-hirano-ist/s-private/commit/fc577e88990b31bf6bdacd703bb963b1e9240261))
* instant navigation ([cf6c489](https://github.com/s-hirano-ist/s-private/commit/cf6c4895f0232b01dcaf0e29c725c02b05e41475))
* pass request URL to sign-in route ([6b1db7f](https://github.com/s-hirano-ist/s-private/commit/6b1db7ffe44ae4efab64c742990435006112ced7))
* tailwind css error ([b89c754](https://github.com/s-hirano-ist/s-private/commit/b89c754c69d3ea5f3122f99430b563f69a1f67d4))


### Maintenance

* Move React Scan to the local CLI ([e7dfdae](https://github.com/s-hirano-ist/s-private/commit/e7dfdae4737e714cfe6add9ed74e3fb7fde08163))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @s-hirano-ist/s-ui bumped to 2.0.6

## [3.13.1](https://github.com/s-hirano-ist/s-private/compare/s-private-v3.13.0...s-private-v3.13.1) (2026-09-20)


### Bug Fixes

* build workspace packages before e2e app startup ([13dbe3d](https://github.com/s-hirano-ist/s-private/commit/13dbe3d3372a340f237fd9ca4455042f1d8f8763))
* establish local e2e session ([fc1e348](https://github.com/s-hirano-ist/s-private/commit/fc1e3484504a6bafcc8a92e3688dc5e229308cda))
* reuse running app in e2e ([f7a0325](https://github.com/s-hirano-ist/s-private/commit/f7a0325986ccd85e70d150b799d676bc9389e46e))
* satisfy workflow shell lint ([1331faa](https://github.com/s-hirano-ist/s-private/commit/1331faa7acc5381e4a146143310fc7542e06668c))
* seed valid domain identifiers ([501796a](https://github.com/s-hirano-ist/s-private/commit/501796acfbed5397c6a437bcde1e8feed61c1132))
* skip local auth navigation in e2e ([9de5e32](https://github.com/s-hirano-ist/s-private/commit/9de5e32165f97bd409596757f67734c38893316c))
* skip Playwright web server in e2e CI ([36387a0](https://github.com/s-hirano-ist/s-private/commit/36387a0c3fea506461b8cf459f45c1e183a7d503))


### Documentation

* add hermetic main-flow e2e workflow ([21333d3](https://github.com/s-hirano-ist/s-private/commit/21333d3e240dbc9f4a67c2af9efc68b774738307))
* add hermetic main-flow E2E workflow ([5217816](https://github.com/s-hirano-ist/s-private/commit/5217816363fcc219cf1573f6933f2e212fbe4e5a))
* remove stale Doppler instructions ([8edd26c](https://github.com/s-hirano-ist/s-private/commit/8edd26c731da4e85ab9ccc0f6890d4ba236a65a2))
* remove stale Doppler instructions ([767bc7b](https://github.com/s-hirano-ist/s-private/commit/767bc7b0d70f3dcb4bcc37e213b56f81c0e8cc02))


### Maintenance

* bound e2e test diagnostics ([f55c77c](https://github.com/s-hirano-ist/s-private/commit/f55c77c3b0c2c43e5ed80de86cdd649f99eba280))
* fix ([7999913](https://github.com/s-hirano-ist/s-private/commit/7999913d0ffb414120acaec19bc95f581784eb56))
* surface e2e failures without retries ([5f7d308](https://github.com/s-hirano-ist/s-private/commit/5f7d308f524deeffabbfccedd26e00471daeef93))

## [3.13.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v3.12.4...s-private-v3.13.0) (2026-09-19)


### Features

* make local development self-contained ([ce3b88a](https://github.com/s-hirano-ist/s-private/commit/ce3b88aee2e3e6ab77fcf03947b7cedb0f6fa984))
* make local development self-contained ([d91b687](https://github.com/s-hirano-ist/s-private/commit/d91b687a325a4660b54f095bd1d22bee2db6da77))


### Bug Fixes

* allow freshly updated development tools ([0540adf](https://github.com/s-hirano-ist/s-private/commit/0540adff4881d997aefbd8c761d3ee37b5c54c2b))
* register local search initializer ([27629c9](https://github.com/s-hirano-ist/s-private/commit/27629c9b8bc41e49110b51300212649e96027004))
* revert premature tool upgrades ([2c9deb2](https://github.com/s-hirano-ist/s-private/commit/2c9deb27016ad23d5f15064d549889848fe1d3b9))


### Documentation

* verify categories load on first open ([d0f4aba](https://github.com/s-hirano-ist/s-private/commit/d0f4aba2a3fb747aafa2bdf3807e86e4eff52ff2))


### Maintenance

* **deps:** update dependency @googleapis/books to v13 ([55862c6](https://github.com/s-hirano-ist/s-private/commit/55862c6109d45912299b73942e031952189a96e0))
* **deps:** update dependency @googleapis/books to v13 ([674497d](https://github.com/s-hirano-ist/s-private/commit/674497d2e3ee111d486826909b1dd9e91ba3d1cf))
* **deps:** update dependency eslint-plugin-unicorn to v75 ([9705dcf](https://github.com/s-hirano-ist/s-private/commit/9705dcfa15228262ce182415b48f351f1ce1537f))
* **deps:** update dependency eslint-plugin-unicorn to v75 ([1bc8c33](https://github.com/s-hirano-ist/s-private/commit/1bc8c33a74c35309ba1c2b7dc692f89d7a5f3f12))
* **deps:** update dependency happy-dom to v20.14.5 ([ccbbd7f](https://github.com/s-hirano-ist/s-private/commit/ccbbd7f627eaeae64926fa1f700fa945f6cd17af))
* **deps:** update dependency rumdl to v0.2.73 ([348318d](https://github.com/s-hirano-ist/s-private/commit/348318d0a5db142079ba0d812f791f2db9c754ef))
* **deps:** update dependency rumdl to v0.2.73 ([3d7f403](https://github.com/s-hirano-ist/s-private/commit/3d7f403432e4179ef4d7b0ede6b5ebdb70558d29))
* **deps:** update dependency rumdl to v0.2.73 ([#2621](https://github.com/s-hirano-ist/s-private/issues/2621)) ([348318d](https://github.com/s-hirano-ist/s-private/commit/348318d0a5db142079ba0d812f791f2db9c754ef))
* **deps:** update mise ([c86602a](https://github.com/s-hirano-ist/s-private/commit/c86602a22496edc5c089fb475837061de8d2a256))
* **deps:** update mise ([4c89ec2](https://github.com/s-hirano-ist/s-private/commit/4c89ec25b3556cb73d37b0f40901ca4f94256205))
* **deps:** update mise ([#2632](https://github.com/s-hirano-ist/s-private/issues/2632)) ([c86602a](https://github.com/s-hirano-ist/s-private/commit/c86602a22496edc5c089fb475837061de8d2a256))
* **deps:** update node and pnpm ([770e22a](https://github.com/s-hirano-ist/s-private/commit/770e22a86aa3be52364ef7f11809c87ae042e3ef))
* **deps:** update node and pnpm ([cf2de4a](https://github.com/s-hirano-ist/s-private/commit/cf2de4a8ae2cf6de3ae4d70f64e41dcb39fc2ff7))
* **deps:** update non-major ([7d2fc86](https://github.com/s-hirano-ist/s-private/commit/7d2fc863cb1dd46a05130bbf6decfffbde39249c))
* **deps:** update non-major ([5209860](https://github.com/s-hirano-ist/s-private/commit/52098600eabe8e693d0a48b97f272a9155566fa0))
* **deps:** update non-major ([183f4ae](https://github.com/s-hirano-ist/s-private/commit/183f4ae4edec68c867261613c1e5046a981aaa73))
* **deps:** update non-major (devdependencies) ([6129e88](https://github.com/s-hirano-ist/s-private/commit/6129e88bf05ec9b29a211ab624006e5790f98dce))
* **deps:** update non-major (devdependencies) ([146e113](https://github.com/s-hirano-ist/s-private/commit/146e1132b150c683ff14d5b07e9c1367ca91a423))
* **deps:** update non-major (devdependencies) ([b69a7b2](https://github.com/s-hirano-ist/s-private/commit/b69a7b241ac23ad6b47999903a80b9804e046c69))
* **deps:** update non-major (devdependencies) ([c4c06dd](https://github.com/s-hirano-ist/s-private/commit/c4c06dde8f911b3c8e81d06366655cb6e79572b1))
* **deps:** update non-major (devdependencies) ([#2634](https://github.com/s-hirano-ist/s-private/issues/2634)) ([b69a7b2](https://github.com/s-hirano-ist/s-private/commit/b69a7b241ac23ad6b47999903a80b9804e046c69))
* **deps:** update non-major (devdependencies) ([#2643](https://github.com/s-hirano-ist/s-private/issues/2643)) ([6129e88](https://github.com/s-hirano-ist/s-private/commit/6129e88bf05ec9b29a211ab624006e5790f98dce))
* **deps:** update pnpm catalog ([3e7ede6](https://github.com/s-hirano-ist/s-private/commit/3e7ede653ab00b1a7abe90f139ab61a9ef97c6b2))
* **deps:** update pnpm catalog ([3f07475](https://github.com/s-hirano-ist/s-private/commit/3f074751a2d414c0519c1c86d531857dd8655f01))
* finalize conflict resolution ([e9a4522](https://github.com/s-hirano-ist/s-private/commit/e9a4522496045de6e261f4d78cec633bb03b08e3))
* finalize conflict resolution ([9ce58c8](https://github.com/s-hirano-ist/s-private/commit/9ce58c87c0bef7c258a7d07d2c1de35d9bf9903f))
* finalize conflict resolution ([87ac1fe](https://github.com/s-hirano-ist/s-private/commit/87ac1fe4e88c04c6920926c84626dc737514300c))
* load article categories on demand ([42f2436](https://github.com/s-hirano-ist/s-private/commit/42f2436a34124e8354f89e74339f7acc192139c2))
* release main ([8355ed0](https://github.com/s-hirano-ist/s-private/commit/8355ed0e86e7766535886a8ae5fd10ed1e72c84d))
* **renovate:** restore commit status permission ([9d86eed](https://github.com/s-hirano-ist/s-private/commit/9d86eede237de9629bc365c5f29c8c8bd67ec468))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @s-hirano-ist/s-ui bumped to 2.0.5

## [3.12.4](https://github.com/s-hirano-ist/s-private/compare/s-private-v3.12.3...s-private-v3.12.4) (2026-09-13)


### Bug Fixes

* preserve typed not-found routes ([6f1e838](https://github.com/s-hirano-ist/s-private/commit/6f1e838e8cfd5502a0186d4a0079554eb27131cf))
* unblock instant navigation prerender ([fccde1f](https://github.com/s-hirano-ist/s-private/commit/fccde1f7680a66fa92b1686a15867c0894c87cd4))


### Documentation

* audit dependencies and propose migrations ([c7f326f](https://github.com/s-hirano-ist/s-private/commit/c7f326fea3a1724efd4ad71013d9997faf674694))
* exclude Google Books migration ([a9375f3](https://github.com/s-hirano-ist/s-private/commit/a9375f317b0e72d514ef3f300d34cba5020c44f4))
* exclude Google Books migration ([ad7d838](https://github.com/s-hirano-ist/s-private/commit/ad7d83845f72b2a7fe76e5141505cbecfcfa87d9))


### Maintenance

* add Vercel CLI ([5c2c30d](https://github.com/s-hirano-ist/s-private/commit/5c2c30d825fce2f0ba78d8ca6f8ab323a4c44053))
* add Vercel CLI ([61cade5](https://github.com/s-hirano-ist/s-private/commit/61cade578b3b22e6cc46f239bce4021db04dfa8f))
* align Renovate with pnpm policies ([bf53d48](https://github.com/s-hirano-ist/s-private/commit/bf53d48e94ac0813026b559de78094b279e6240f))
* consolidate dependency follow-ups ([68935a6](https://github.com/s-hirano-ist/s-private/commit/68935a60b36596c1d06ce9b8cb35afac69b3906e))
* consolidate dependency follow-ups ([b6eb990](https://github.com/s-hirano-ist/s-private/commit/b6eb990b3a12c392cfc24833971fce9b9213a7b7))
* Git hooksをLefthookへ移行 ([acc097c](https://github.com/s-hirano-ist/s-private/commit/acc097cecee46650d711c6a6110a1ece1d9175dc))
* harden pnpm dependency management ([d9d33a4](https://github.com/s-hirano-ist/s-private/commit/d9d33a4b6d88bfffb9441347686c62050047f4dc))
* harden pnpm dependency management ([7bcaf77](https://github.com/s-hirano-ist/s-private/commit/7bcaf77df84eb63e202640601fef750ff5ddfc2b))
* migrate git hooks to lefthook ([6550a5e](https://github.com/s-hirano-ist/s-private/commit/6550a5ea565c3d644219ea119eddf3dba8f24d22))
* migrate UI build to tsdown ([b226bbe](https://github.com/s-hirano-ist/s-private/commit/b226bbe0d38b7cd52aa0660c6d41d498c09b22ac))
* migrate UI build to tsdown ([99ddac9](https://github.com/s-hirano-ist/s-private/commit/99ddac9a1c915e72cfb5359a74a5731017a3951c))
* remove dependency release age delays ([1138cb9](https://github.com/s-hirano-ist/s-private/commit/1138cb9edb7616040ff2674c82bbbd2f03427fd2))
* replace remark markdown renderer ([a10eba0](https://github.com/s-hirano-ist/s-private/commit/a10eba04f8a5582ecfbb792ecfc804b9d30bec1f))
* update dependencies ([5abb59b](https://github.com/s-hirano-ist/s-private/commit/5abb59bb505bdb8eaa12b1a7a2fd49b25f96c3bc))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @s-hirano-ist/s-ui bumped to 2.0.4

## [3.12.3](https://github.com/s-hirano-ist/s-private/compare/s-private-v3.12.2...s-private-v3.12.3) (2026-08-25)


### Bug Fixes

* **auth:** resolve conflicts and migrate Better Auth 1.7 ([3c9db85](https://github.com/s-hirano-ist/s-private/commit/3c9db85960a45bd36963965523534e1fe1fa98c9))


### Maintenance

* **deps:** defer eslint 10.9.1 update ([7df1259](https://github.com/s-hirano-ist/s-private/commit/7df1259b1965343e91c7d3c6e8e55b2d6ef8d18b))

## [3.12.2](https://github.com/s-hirano-ist/s-private/compare/s-private-v3.12.1...s-private-v3.12.2) (2026-08-22)


### Bug Fixes

* exclude harness links from mutation sandbox ([43d11d5](https://github.com/s-hirano-ist/s-private/commit/43d11d51d8e3e22cf93d71d76f5d96301a396f6a))
* exclude harness symlinks from mutation sandbox ([6e684a4](https://github.com/s-hirano-ist/s-private/commit/6e684a45ea52e07dd45b81cc552ab9a133356fa1))
* exclude shared harness from markdown lint ([8676219](https://github.com/s-hirano-ist/s-private/commit/8676219dadb106ce29f041f3780e9145f5154895))
* resolve oxlint CI failures ([d535909](https://github.com/s-hirano-ist/s-private/commit/d53590996d766bdb2aaddb39fb93ad6341cc86c3))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @s-hirano-ist/s-ui bumped to 2.0.3

## [3.12.1](https://github.com/s-hirano-ist/s-private/compare/s-private-v3.12.0...s-private-v3.12.1) (2026-08-17)


### Bug Fixes

* pnpm workspace library overrides ([ffb252d](https://github.com/s-hirano-ist/s-private/commit/ffb252d8e591f02c2e784ad7bc76f5acbbbc43ee))
* small issues ([7d25516](https://github.com/s-hirano-ist/s-private/commit/7d255169f08a3a5823baf71808e895e0a69744c5))
* style issue ([994863f](https://github.com/s-hirano-ist/s-private/commit/994863f303edcbad830c1f2b612419222feaf163))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @s-hirano-ist/s-ui bumped to 2.0.2

## [3.12.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v3.11.6...s-private-v3.12.0) (2026-08-17)


### Features

* **scripts:** replace dprint with oxfmt content formatter ([ba328cf](https://github.com/s-hirano-ist/s-private/commit/ba328cf134a9a143ffde0a25cf3c54b8b84848cf))
* **scripts:** replace dprint with oxfmt content formatter ([524a490](https://github.com/s-hirano-ist/s-private/commit/524a490debf6a93aa021fa967700d578fb83a808))

## [3.11.6](https://github.com/s-hirano-ist/s-private/compare/s-private-v3.11.5...s-private-v3.11.6) (2026-08-17)


### Bug Fixes

* knip ([030d997](https://github.com/s-hirano-ist/s-private/commit/030d997e1ceaaca74ecba88a59fdde90dce80a55))

## [3.11.5](https://github.com/s-hirano-ist/s-private/compare/s-private-v3.11.4...s-private-v3.11.5) (2026-08-17)


### Bug Fixes

* audit ([e1faf3e](https://github.com/s-hirano-ist/s-private/commit/e1faf3e2cb756a14c9a8de888319d818ab8f3df6))
* knip ([d690d44](https://github.com/s-hirano-ist/s-private/commit/d690d44f68686b5b7ed77ab420c0d3a98285721a))
* request locale ([d640a5d](https://github.com/s-hirano-ist/s-private/commit/d640a5d2e949c597eedd5a89549a7aae43b2dc67))
* unicorn ([e73e5b5](https://github.com/s-hirano-ist/s-private/commit/e73e5b56a8a4ec1d1f37c325b21dedd1f1d8f1c5))


### Maintenance

* delete vercel ([2a8d680](https://github.com/s-hirano-ist/s-private/commit/2a8d680647542520b0c0b07593b93eb3b2ad241e))
* delete vite deps ([0051944](https://github.com/s-hirano-ist/s-private/commit/0051944e4571d1a6454d7728ca4b115c1c76c459))
* delete vite deps ([fed08bd](https://github.com/s-hirano-ist/s-private/commit/fed08bda222595b253bba3d9921eacabff99ca62))
* **deps:** update stryker-js monorepo to v10 ([e64fbd4](https://github.com/s-hirano-ist/s-private/commit/e64fbd401d6323ca2422e48cc49e83314e30a6b9))
* **deps:** update stryker-js monorepo to v10 ([a889beb](https://github.com/s-hirano-ist/s-private/commit/a889beb0b3aef600c7507d44c5e9c14889bd0ce4))
* update vercel lib ([3a228df](https://github.com/s-hirano-ist/s-private/commit/3a228df3cff46ae2d2bd6acd54107396c472b21e))


### Dependencies

* The following workspace dependencies were updated
  * devDependencies
    * @s-hirano-ist/s-ui bumped to 2.0.1

## [3.11.4](https://github.com/s-hirano-ist/s-private/compare/s-private-v3.11.3...s-private-v3.11.4) (2026-08-17)


### Bug Fixes

* lint ([01d681c](https://github.com/s-hirano-ist/s-private/commit/01d681cf2b825d828ea2c0f25b1ae9beb080adcc))
* nextjs deps ([715df9e](https://github.com/s-hirano-ist/s-private/commit/715df9ed15ee014a98b74629df43d13288032ca9))
* theme generator ([147e27e](https://github.com/s-hirano-ist/s-private/commit/147e27e1223271aa1596f5530dc8df2b25555165))


### Maintenance

* delete nextjs deps ([3c5b547](https://github.com/s-hirano-ist/s-private/commit/3c5b547438f0fec7804cb99879894f2324469093))
* nextjs deps for UI ([fcbaa12](https://github.com/s-hirano-ist/s-private/commit/fcbaa12017aec26050120594803a1e6e6d86058e))

## [3.11.3](https://github.com/s-hirano-ist/s-private/compare/s-private-v3.11.2...s-private-v3.11.3) (2026-08-13)


### Maintenance

* group Renovate security updates ([08b21f0](https://github.com/s-hirano-ist/s-private/commit/08b21f0bcd2bc231b1853eeb6239d0ebfd38baaa))
* group security renovate updates ([4969b39](https://github.com/s-hirano-ist/s-private/commit/4969b39074e1402e5b6c533cadf5da49d44dbb68))
* remove obsolete pnpm overrides ([37fc556](https://github.com/s-hirano-ist/s-private/commit/37fc556a3bef941183653ac0a1ed357631051271))
* **renovate:** group pnpm overrides into one PR ([f647c0a](https://github.com/s-hirano-ist/s-private/commit/f647c0a69f1d7262886099e3894f7362ef5e0a22))
* **renovate:** group pnpm overrides into one PR ([9f15fc2](https://github.com/s-hirano-ist/s-private/commit/9f15fc2bacf2cd41002d858c0874e4d63ea0aa4b))

## [3.11.2](https://github.com/s-hirano-ist/s-private/compare/s-private-v3.11.1...s-private-v3.11.2) (2026-07-05)


### Bug Fixes

* defer sharp loading for image pages ([414ed2a](https://github.com/s-hirano-ist/s-private/commit/414ed2a6d5721309229425b816cc3d9d9eadf4e4))
* include photon package in server bundle ([c3cfc42](https://github.com/s-hirano-ist/s-private/commit/c3cfc42a3e0c35005226420e7de2a037462515b6))
* include photon package in server bundle ([d9a6926](https://github.com/s-hirano-ist/s-private/commit/d9a6926e804017fd15853f1363f33e6fb2ddefff))
* patch vulnerable transitive dependencies ([29d9bfb](https://github.com/s-hirano-ist/s-private/commit/29d9bfb615848106f60ab9c6dfab4778044c2fde))
* restore typed routes for build ([18562f1](https://github.com/s-hirano-ist/s-private/commit/18562f19f90ef64b3c3d4d1e578c369cb6aad42a))


### Maintenance

* delete storybook mcp ([4fd04eb](https://github.com/s-hirano-ist/s-private/commit/4fd04eb5e72b72e631e8efd3a96f88f736707e6d))
* disable lockfile maintenance ([681a992](https://github.com/s-hirano-ist/s-private/commit/681a99219f0871a321d64cfd851bdd87edc1d1ef))
* disable lockfile maintenance ([4a5f563](https://github.com/s-hirano-ist/s-private/commit/4a5f563daab8e9cef4f3db663f3b134a00430241))
* **renovate:** group pnpm overrides updates ([a97d225](https://github.com/s-hirano-ist/s-private/commit/a97d225c9c283d393032efa4eb21b1a9a34c95f9))
* update eslint-plugin-unicorn to v69 ([8361676](https://github.com/s-hirano-ist/s-private/commit/8361676b5430a061b3e71c98887bd866bef6d221))
* update eslint-plugin-unicorn to v69 and fix lint regressions ([90cd4d2](https://github.com/s-hirano-ist/s-private/commit/90cd4d262b326b126456487d583781cdf61ba4a4))
* update eslint-plugin-unicorn to v70 ([15e4ab3](https://github.com/s-hirano-ist/s-private/commit/15e4ab36b7e851eeda13de919bf902ad145331b7))
* update js-yaml to v5 ([f9dd67e](https://github.com/s-hirano-ist/s-private/commit/f9dd67ec70477ccc911f24e1229d11a41f4b63cc))
* update js-yaml to v5 ([a61d09f](https://github.com/s-hirano-ist/s-private/commit/a61d09f3bf8bdd725d0ae34ec2f93cada721b10f))

## [3.11.1](https://github.com/s-hirano-ist/s-private/compare/s-private-v3.11.0...s-private-v3.11.1) (2026-06-15)


### Bug Fixes

* allow image dumper bootstrap script in CSP ([ec43cab](https://github.com/s-hirano-ist/s-private/commit/ec43cabb4b4032954d8ecebeabdd314cfe0ff94d))
* allow image dumper bootstrap script in CSP ([b639d48](https://github.com/s-hirano-ist/s-private/commit/b639d4832c083f7e3a5a52331cc966b9b2cb6bf5))
* use revalidateTag in cache invalidation route ([fa0698c](https://github.com/s-hirano-ist/s-private/commit/fa0698c1423f21426350073e1ad857978913f215))
* use revalidateTag in cache invalidation route ([cbda52b](https://github.com/s-hirano-ist/s-private/commit/cbda52b19c2cc4b9ddb6e41057128cfc92c199e2))
* use strict dynamic for CSP scripts ([2af147a](https://github.com/s-hirano-ist/s-private/commit/2af147afa598444c00428776764df533064d6971))


### Maintenance

* **deps:** update dependency eslint-plugin-unicorn to v65 ([84bb9eb](https://github.com/s-hirano-ist/s-private/commit/84bb9ebcdd07495220f4f9f8a5bcc36348cc4a99))
* **deps:** update dependency eslint-plugin-unicorn to v65 ([ee98dc1](https://github.com/s-hirano-ist/s-private/commit/ee98dc1df803dff85c32be8f46b3b021ced0986a))
* **deps:** update dependency jscpd to v5 ([d60b800](https://github.com/s-hirano-ist/s-private/commit/d60b8003064e93954dfb386f3398ce3f4fdf9b88))
* **deps:** update dependency jscpd to v5 ([d8f9e96](https://github.com/s-hirano-ist/s-private/commit/d8f9e96cfee47695f95a376938e7d9bedfad4fa5))
* **deps:** update dependency undici@&lt;6.24.0 to ^8.4.1 ([e1e2de8](https://github.com/s-hirano-ist/s-private/commit/e1e2de87f297795ac532b283656962f12e9ead81))
* **deps:** update dependency undici@&lt;6.24.0 to ^8.4.1 ([8f97bc9](https://github.com/s-hirano-ist/s-private/commit/8f97bc924ba11a2a75c088d9f538dec0e1ada3b0))
* **deps:** update node and pnpm to v11.6.0 ([d7c768d](https://github.com/s-hirano-ist/s-private/commit/d7c768dd4ecd09b6f7091d0a5707ebb511bfda8b))
* **deps:** update node and pnpm to v11.6.0 ([254e8c6](https://github.com/s-hirano-ist/s-private/commit/254e8c670dafb82e249d7fb4272260393f505b46))
* **deps:** update non-major (devdependencies) ([5986e47](https://github.com/s-hirano-ist/s-private/commit/5986e478db2bacb571a440346659b342509cf633))
* **deps:** update non-major (devdependencies) ([ee419ad](https://github.com/s-hirano-ist/s-private/commit/ee419ad2b10d0567e2fd908caa1a3982c5e4c8aa))

## [3.11.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v3.10.0...s-private-v3.11.0) (2026-06-15)


### Features

* invalidate content caches after batch status updates ([c18b57a](https://github.com/s-hirano-ist/s-private/commit/c18b57a3c999ea9efa35a8b8db916ef1713f553c))
* invalidate content caches after batch status updates ([81c80e0](https://github.com/s-hirano-ist/s-private/commit/81c80e077623c51a6202d9c15176250bf4c72e2b))


### Bug Fixes

* allow Radix dialog scroll lock style ([1f4640f](https://github.com/s-hirano-ist/s-private/commit/1f4640fc9d10d3e459288da19bee29596039eb11))
* allow Radix dialog scroll lock style in CSP ([c6c04bc](https://github.com/s-hirano-ist/s-private/commit/c6c04bcd1893989df930c1269697ea7d57a90222))
* avoid sonner inline style CSP violation ([edb5b81](https://github.com/s-hirano-ist/s-private/commit/edb5b8166b9fd8f89f874bcb99fc8b807e9a55b2))
* avoid Sonner inline style CSP violation ([2eb2866](https://github.com/s-hirano-ist/s-private/commit/2eb286657c14681f1bc8d6ecb2b2c160c5859c22))
* enforce content security policy ([9fd8d8d](https://github.com/s-hirano-ist/s-private/commit/9fd8d8d50696eed3721f18ebb55a6dc31f4bfa01))
* enforce Content Security Policy (use enforced header) ([95e8476](https://github.com/s-hirano-ist/s-private/commit/95e8476ff6d0e2ec05998d73f03b3251a00ada94))
* update Storybook toast import ([e936738](https://github.com/s-hirano-ist/s-private/commit/e9367382bff238a2c86cabb6d362a7078e6089d2))


### Maintenance

* **deps:** update mise to v0.27.2 ([29efa94](https://github.com/s-hirano-ist/s-private/commit/29efa9422e8f851d3188f141fc30112ca249f424))
* **deps:** update mise to v0.27.2 ([2d84d28](https://github.com/s-hirano-ist/s-private/commit/2d84d283f72e61cc4a871458c81eac7e2a247018))
* **deps:** update non-major ([97dcf5d](https://github.com/s-hirano-ist/s-private/commit/97dcf5d3c321e642cfe60101332652c46b8728d5))
* **deps:** update non-major ([809f566](https://github.com/s-hirano-ist/s-private/commit/809f566800e6332470dee8ebc8c45410a4a4c2c0))
* replace sonner with CSP-safe toast ([e54c1b8](https://github.com/s-hirano-ist/s-private/commit/e54c1b8c78b29209c1ec79310dfddca27aba4824))

## [3.10.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v3.9.0...s-private-v3.10.0) (2026-06-13)


### Features

* add nonce-based content security policy ([ffc99d6](https://github.com/s-hirano-ist/s-private/commit/ffc99d659acc1a0367399954017bd54e3d714634))
* add skills for codex ([e63a932](https://github.com/s-hirano-ist/s-private/commit/e63a9324a027eeaa6e8ab6af94284f9751e4d348))
* add skills for codex ([105f86c](https://github.com/s-hirano-ist/s-private/commit/105f86ca02b10b58bb4c14fc7a8806ed169f5016))
* introduce nonce-based Content Security Policy ([b1732be](https://github.com/s-hirano-ist/s-private/commit/b1732bef3888c293b0854c7b108eb8be09515c8c))


### Bug Fixes

* format ([eaf7a58](https://github.com/s-hirano-ist/s-private/commit/eaf7a58ceb9fd78043447c726bcada8310045414))
* **security:** autofix NoSQL injection attack possible ([425c51a](https://github.com/s-hirano-ist/s-private/commit/425c51a42772fea0a8c6b73d11d8b9283e96fdcb))


### Documentation

* restore theme after nonce story ([55f73a7](https://github.com/s-hirano-ist/s-private/commit/55f73a7bcc104fd55fd0f729ae16d4aec2deefe6))
* update ([2070a7f](https://github.com/s-hirano-ist/s-private/commit/2070a7f8cf6a1f53f533114f92d99f5ec84d3a64))
* update ([c467689](https://github.com/s-hirano-ist/s-private/commit/c467689eb53177895e324ff2c64e5081f899f502))


### Maintenance

* **deps:** update node and pnpm to v11.5.2 ([6a0d549](https://github.com/s-hirano-ist/s-private/commit/6a0d54976fb7f371f351c3b43735bbd6d8229cda))
* **deps:** update non-major (devdependencies) ([3086687](https://github.com/s-hirano-ist/s-private/commit/3086687bac415921001fe19087649604467b6ec8))
* **deps:** update non-major (devdependencies) ([4124946](https://github.com/s-hirano-ist/s-private/commit/4124946c8173965866d88aa1079446d7d2ff16aa))
* **deps:** update non-major (devdependencies) ([#2385](https://github.com/s-hirano-ist/s-private/issues/2385)) ([3086687](https://github.com/s-hirano-ist/s-private/commit/3086687bac415921001fe19087649604467b6ec8))

## [3.9.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v3.8.1...s-private-v3.9.0) (2026-06-05)


### Features

* add more security ([cd3c128](https://github.com/s-hirano-ist/s-private/commit/cd3c1289c2b1fe39c6a2e04c95659f97496a76aa))
* add more security ([ca4295d](https://github.com/s-hirano-ist/s-private/commit/ca4295d4100132dc5d2fb8e2e5f46cb2109bc75b))
* add role to db ([5201d26](https://github.com/s-hirano-ist/s-private/commit/5201d26c5ab35c0c0e9a12010ccb279ead57abe5))
* add role to db ([4d43e94](https://github.com/s-hirano-ist/s-private/commit/4d43e94a1ce01415cfab883978a7a4d1875c4f06))
* **auth:** dynamic baseURL for Vercel preview deployments ([5c25fd7](https://github.com/s-hirano-ist/s-private/commit/5c25fd79bda8d624e9b14cc747598f8bc494fff5))
* **auth:** dynamic baseURL for Vercel preview deployments ([5939df3](https://github.com/s-hirano-ist/s-private/commit/5939df393f71a191cac01ad3c18930acbbefd243))
* **auth:** migrate from NextAuth (Auth0) to Better Auth ([71de4dd](https://github.com/s-hirano-ist/s-private/commit/71de4dddce64332a2b38490e5575d4e5658e2c9e))
* **auth:** migrate from NextAuth (Auth0) to Better Auth ([288e618](https://github.com/s-hirano-ist/s-private/commit/288e618d6ec5d8c0dc2ae1857cc9bd8cfdda042b))
* **database:** migrate from Supabase PostgreSQL to CockroachDB ([dfd1243](https://github.com/s-hirano-ist/s-private/commit/dfd12433ce6973d3d8849eff1a2ad95042a55b77))
* **database:** Supabase PostgreSQL から CockroachDB へ移行 ([a24c07e](https://github.com/s-hirano-ist/s-private/commit/a24c07e7b1da8d1c1e5cca43b5c4cb227b410af6))
* **security:** enforce userId tenant isolation at the Prisma layer ([3a6200a](https://github.com/s-hirano-ist/s-private/commit/3a6200ac65c0776ab456e8217490ad869050e1da))
* **security:** enforce userId tenant isolation at the Prisma layer ([a134e5d](https://github.com/s-hirano-ist/s-private/commit/a134e5d3b82dc2d78963f9c2d4a176153cb05527))


### Bug Fixes

* **app:** move TLS fail-close into nodejs runtime guard ([5b17c76](https://github.com/s-hirano-ist/s-private/commit/5b17c760ad93961a541466a99ad72e479863a3f7))
* **auth:** forward Better Auth state cookie on server-initiated sign-in ([a6a1857](https://github.com/s-hirano-ist/s-private/commit/a6a1857463ab46ac17ae3ed6ef43c705b1266d95))
* **auth:** use better-auth/minimal and lock new tables for CockroachDB ([f4e86ab](https://github.com/s-hirano-ist/s-private/commit/f4e86abefb3abfffb6f37fd5d7ae4ffe9ed2fc00))
* code base analysis ([9ce1770](https://github.com/s-hirano-ist/s-private/commit/9ce17708b8763e7bc25529c0ded31668b5b2eb07))
* **database:** guard migrate dev against cloud, add diff-based migration flow ([a5d4668](https://github.com/s-hirano-ist/s-private/commit/a5d4668a35d8f5c2f3070ff616707cbd09e67d40))
* dependabot ([9316cda](https://github.com/s-hirano-ist/s-private/commit/9316cda38479905391994486e480a92be9c99b66))
* dependabot ([49e0105](https://github.com/s-hirano-ist/s-private/commit/49e0105b6cde6a79a6b3d7b9c5f214686a167fb8))
* deps graph ([0255fa4](https://github.com/s-hirano-ist/s-private/commit/0255fa456e0ca3a251b3f9473c7c388ef23c3170))
* **deps:** move npm back to Renovate (Dependabot lacks pnpm 11 support) ([24e4061](https://github.com/s-hirano-ist/s-private/commit/24e40619561faa05edee601b43cc2f75d706277c))
* migration drop db ([a3a0f3d](https://github.com/s-hirano-ist/s-private/commit/a3a0f3d4a1e1999b7529d9f8aaa22073f32e1d3c))
* remap sql ([b816d47](https://github.com/s-hirano-ist/s-private/commit/b816d47ff8143df611eef43853e1769ffe01e388))
* search card bug on scroll ([288842a](https://github.com/s-hirano-ist/s-private/commit/288842a7ec9f82819ef7b22bc15cce9df1d81507))
* search card bug on scroll ([96b3d49](https://github.com/s-hirano-ist/s-private/commit/96b3d495c8f46d2c7977dd45e1eb289ad94aba57))


### Documentation

* Aikido Security 導入（GitHub App / 無料枠） ([ac7447a](https://github.com/s-hirano-ist/s-private/commit/ac7447aa605bafd827a80a16361f6a6aa0fcbb78))
* **database:** add CockroachDB hardening issues and setup runbook ([03534ae](https://github.com/s-hirano-ist/s-private/commit/03534ae8ba68fbcecc910df0cc38e93eb7011352))
* **database:** fix prisma.config JSDoc to reference diff-based migration scripts ([894eaf0](https://github.com/s-hirano-ist/s-private/commit/894eaf0224736e9bb31f74379459c25ef5ac8423))
* **db:** make userId remap SQL CockroachDB Cloud Console friendly ([348c4e8](https://github.com/s-hirano-ist/s-private/commit/348c4e863af90739c3777f2901eeca3f4225f424))
* delete issue ([1d1f0c2](https://github.com/s-hirano-ist/s-private/commit/1d1f0c2a0180802911b1575b013e763681885989))
* delete runbook ([0c5651a](https://github.com/s-hirano-ist/s-private/commit/0c5651a9c18ecdf591aeeea63c966ca9dab7e8c3))
* delete runbook ([104d4fb](https://github.com/s-hirano-ist/s-private/commit/104d4fb31f31329488b9030abd1408bc19516785))
* delete runbook ([58f9815](https://github.com/s-hirano-ist/s-private/commit/58f9815bb713dee6e0bd0473431bd2ec92d82b93))
* delete runbook ([75eca2e](https://github.com/s-hirano-ist/s-private/commit/75eca2e1b2b2fc759c86b6087454dc75f5b44b1e))
* document Aikido Security adoption via GitHub App ([76e616c](https://github.com/s-hirano-ist/s-private/commit/76e616c9bd757d0206bd1ba20896b2df7b2418e4))
* fix stale documentation across docs/, skills, README, and issues ([a61f5fd](https://github.com/s-hirano-ist/s-private/commit/a61f5fdcc36e46c2c4f4c9a2dd6ed42968985012))
* fix stale documentation across docs/, skills, README, and issues ([02df534](https://github.com/s-hirano-ist/s-private/commit/02df534cfdd5149282f11326e71df5372f6349c7))
* **issues:** record prisma migrate dev limitation on CockroachDB Cloud ([abd2d30](https://github.com/s-hirano-ist/s-private/commit/abd2d30f591f2725e1e43f683403fd86083e8a97))
* **issues:** remove resolved Supabase references and fix broken link ([4227aac](https://github.com/s-hirano-ist/s-private/commit/4227aac2320599541d46b89a478dd328966f5a51))
* update issues ([c6edfbf](https://github.com/s-hirano-ist/s-private/commit/c6edfbf0004825ead0320042735407f1ad104c4d))


### Maintenance

* add code deps analysis ([3f05075](https://github.com/s-hirano-ist/s-private/commit/3f05075e4381f195150a5b1ff49612785e116b7b))
* add deps cruiser ([79c1a42](https://github.com/s-hirano-ist/s-private/commit/79c1a42d5b68eee3b7ae8f13b66b31886cb5d9c8))
* add renovate settings ([477bb31](https://github.com/s-hirano-ist/s-private/commit/477bb3136e851644006908435b07b9d621a63360))
* **database:** drop Supabase-specific DIRECT_URL and resolve-db-env ([b5383ef](https://github.com/s-hirano-ist/s-private/commit/b5383efe2d76d2957634c1889c385340c220bc9c))
* **database:** remove local Docker CockroachDB, drop migrate dev flow ([a491e00](https://github.com/s-hirano-ist/s-private/commit/a491e00f4cf840648bc8d67a8b3158f26fa61296))
* delete database prisma ([fa4553a](https://github.com/s-hirano-ist/s-private/commit/fa4553a4944a2e47a3c0af82012fb9020ec8804d))
* delete memlab ([e443946](https://github.com/s-hirano-ist/s-private/commit/e44394603371416b8457334dfa339022361bf7f9))
* delete memlab 2 ([07ccb78](https://github.com/s-hirano-ist/s-private/commit/07ccb78a493021a98a4a561512b02cdb1db29029))
* delete vscode settings ([b753b1a](https://github.com/s-hirano-ist/s-private/commit/b753b1a17dfa3a4d14ee0c9d44901697388f8eef))
* **deps:** update cloudflare/cloudflared:latest docker digest to 59bab8d ([0b944a1](https://github.com/s-hirano-ist/s-private/commit/0b944a1d6009d08cd21148ad8a19cb70adcd4921))
* **deps:** update dependency @hono/node-server@&lt;1.19.13 to v2 ([663d05d](https://github.com/s-hirano-ist/s-private/commit/663d05dd80209157ec7eda5c02f97def3a5814f3))
* **deps:** update dependency @vitest/browser to v4.1.6 [security] ([f3a04b7](https://github.com/s-hirano-ist/s-private/commit/f3a04b787111634fd96be72f39bf50bd4f8d16b5))
* **deps:** update dependency path-to-regexp@&lt;6.3.0 to v8 ([e16e359](https://github.com/s-hirano-ist/s-private/commit/e16e359bee049f053295a51f44fcbf1fbc0fecf7))
* **deps:** update dependency postcss@&lt;8.5.10 to ^8.5.15 ([233cf28](https://github.com/s-hirano-ist/s-private/commit/233cf28eeac85354f79c5523f877553ddffd1bea))
* **deps:** update dependency srvx@&lt;0.11.13 to ^0.11.16 ([134b2f2](https://github.com/s-hirano-ist/s-private/commit/134b2f23639365e05056914b920020667ea258c0))
* **deps:** update dependency tar@&lt;7.5.8 to ^7.5.16 ([d5bc9b7](https://github.com/s-hirano-ist/s-private/commit/d5bc9b7cbf677e86c00f875110b78344619ee977))
* **deps:** update dependency undici@&lt;6.24.0 to ^6.26.0 ([b45ad60](https://github.com/s-hirano-ist/s-private/commit/b45ad609e4d5f3429fc9c190ceda005bf76751dc))
* **deps:** update dependency undici@&lt;6.24.0 to v8 ([4032a7f](https://github.com/s-hirano-ist/s-private/commit/4032a7f3eb41e1e37ae7b1d11ce47bebd958c3b0))
* **deps:** update dependency vercel to v54 ([f21f877](https://github.com/s-hirano-ist/s-private/commit/f21f877492f74e509397c062825b6b2807d13161))
* **deps:** update dependency ws@&gt;=8.0.0 &lt;8.20.1 to ^8.21.0 ([721ad29](https://github.com/s-hirano-ist/s-private/commit/721ad298c75865d99558180ee6b710dd091ac6b2))
* **deps:** update mise to v0.27.1 ([b6fe241](https://github.com/s-hirano-ist/s-private/commit/b6fe241bd027d946088cf736922b7d2c72cc4c0e))
* **deps:** update node and pnpm ([4bcc78e](https://github.com/s-hirano-ist/s-private/commit/4bcc78ed520fad3aafd2b6f5c0bfe40906bc866a))
* **deps:** update non-major ([9afd68c](https://github.com/s-hirano-ist/s-private/commit/9afd68ce5d7a08a16efe93a632654745a4d71946))
* **deps:** update non-major (devdependencies) ([e157ccc](https://github.com/s-hirano-ist/s-private/commit/e157cccffd8f113777063041ef93ce4739511520))
* **deps:** update non-major (devdependencies) ([0935f50](https://github.com/s-hirano-ist/s-private/commit/0935f5033c4fde96546d251f4b676bc86eb27a5c))
* **deps:** update non-major (devdependencies) ([#2372](https://github.com/s-hirano-ist/s-private/issues/2372)) ([e157ccc](https://github.com/s-hirano-ist/s-private/commit/e157cccffd8f113777063041ef93ce4739511520))
* fix depcruiser ([222e420](https://github.com/s-hirano-ist/s-private/commit/222e42024c516589e6df623bb4801c3a379c9606))
* increase Renovate concurrency limits ([6ea5fc7](https://github.com/s-hirano-ist/s-private/commit/6ea5fc7df6d7d318eaedefdab5af39ee5c471b0f))
* **lint:** maximize oxlint strictness with sonarjs + unicorn plugins ([7dd255d](https://github.com/s-hirano-ist/s-private/commit/7dd255d68dd82447002657f1deba272f20767d3c))
* **lint:** maximize oxlint strictness with sonarjs + unicorn plugins ([bc04668](https://github.com/s-hirano-ist/s-private/commit/bc04668dbc75a5f6c657a6ed855bf1791aae77e6))
* **lint:** promote all oxlint warn rules to error + enable 3 off rules ([ada340a](https://github.com/s-hirano-ist/s-private/commit/ada340ab8d5784ba6c145f9a8dfaf24b6706bc30))
* **lint:** resolve all oxlint warnings (0 errors / 0 warnings) ([ce1d4bd](https://github.com/s-hirano-ist/s-private/commit/ce1d4bd019a23ddff4678caf22c974fedb6ce3ba))
* migrate Biome to oxfmt + fold base lint into oxlint ([1fea812](https://github.com/s-hirano-ist/s-private/commit/1fea812900fa4d7ab3361b30247ed738270e2a83))
* migrate npm/github-actions/docker-compose from Renovate to Dependabot ([aa3bd90](https://github.com/s-hirano-ist/s-private/commit/aa3bd90bc4f3d10d83cbd06c3ca6a39647c9a903))
* migration of role ([791e604](https://github.com/s-hirano-ist/s-private/commit/791e604ac6130bafc0c8438a6e7a66080180b747))
* override pnpm lock ([7c1ec16](https://github.com/s-hirano-ist/s-private/commit/7c1ec16e02996121511ed8aa0b43a10c429838e3))
* oxlint migration ([6424846](https://github.com/s-hirano-ist/s-private/commit/6424846e87b780fb93fe9292ed2d50acce6c0031))
* oxlint migration ([5f01f30](https://github.com/s-hirano-ist/s-private/commit/5f01f30071f1bdd3f71704451098178e727338b6))
* oxlint settings ([cd69292](https://github.com/s-hirano-ist/s-private/commit/cd692922f3417e36de210326e56ef5467821e1e0))
* remove role/permission, authn-only authorization ([0429feb](https://github.com/s-hirano-ist/s-private/commit/0429feb58e6d2bc045d25ffc374594b1afc59541))
* **renovate:** grant App token statuses:write to stop repository-changed aborts ([8f67a9e](https://github.com/s-hirano-ist/s-private/commit/8f67a9e6e1f5d7da8687d6ce5b8ac9b6735c96e1))
* **renovate:** grant App token vulnerability_alerts:read for security PRs ([c7b7a27](https://github.com/s-hirano-ist/s-private/commit/c7b7a27a6647b44f9cda6cdac76d22b33f069bea))
* **renovate:** grant App token vulnerability_alerts:read for security PRs ([d187c7d](https://github.com/s-hirano-ist/s-private/commit/d187c7d91355cbcda0e9d5edff0e880771f345be))
* **renovate:** raise concurrency limits (branch 3→10, pr 5→15) ([591bfe7](https://github.com/s-hirano-ist/s-private/commit/591bfe7476d6ee2a7598946729396e469b79d900))
* **renovate:** remove renovate-todo.md handoff checklist ([eeedf6c](https://github.com/s-hirano-ist/s-private/commit/eeedf6cd21153eb72d5454d132c7ef18ed096fc9))
* **renovate:** revert diagnostic debug logging for issues runs ([b267dc5](https://github.com/s-hirano-ist/s-private/commit/b267dc5a985b59c292e6644367e60a8352cdb446))
* **renovate:** scope App token to least privilege (ghalint policy 010) ([9d4fd00](https://github.com/s-hirano-ist/s-private/commit/9d4fd0008cc98b27cdfdab476d12845ac7938d9c))
* **renovate:** self-host Renovate via GitHub App to escape Mend Cloud OOM ([4c1d3a1](https://github.com/s-hirano-ist/s-private/commit/4c1d3a128e8981bfeced1b510b5ad7100747e9e0))
* **renovate:** self-host Renovate via GitHub App to escape Mend Cloud OOM ([41e8b6c](https://github.com/s-hirano-ist/s-private/commit/41e8b6c4790d31fbcd7cddae0227f000f49386e3))
* **renovate:** surface checkbox handling for issues-triggered runs ([6e7a60f](https://github.com/s-hirano-ist/s-private/commit/6e7a60ffb436ba5051faf15ecb39f776b960729b))
* **renovate:** trigger on Dependency Dashboard checkbox edits ([a6c487b](https://github.com/s-hirano-ist/s-private/commit/a6c487be72d371335baaeaf18b60d342553b199e))
* **renovate:** trigger on Dependency Dashboard checkbox edits ([ecb6393](https://github.com/s-hirano-ist/s-private/commit/ecb6393bbc2eb6ad4ae13b5f6a8c118ebccc3f15))
* **renovate:** use client-id for App token (app-id deprecated in v3) ([354f029](https://github.com/s-hirano-ist/s-private/commit/354f029e8ce1e96e4d29dc4b5b813ff60f8fdbd6))
* **renovate:** use client-id for App token (app-id deprecated in v3) ([e970cf3](https://github.com/s-hirano-ist/s-private/commit/e970cf33e88e54a485912ac94be0ca806ae54852))
* **scripts:** remove Supabase-&gt;CockroachDB ETL script ([904a833](https://github.com/s-hirano-ist/s-private/commit/904a833deb14606e6c68c4daa7a76b1f93173a8c))
* update cockroach db settings ([f6c9fed](https://github.com/s-hirano-ist/s-private/commit/f6c9fed11cbb5bbf61ca0e32bc92d95e4800c170))
* update github actions lint ([b3547a5](https://github.com/s-hirano-ist/s-private/commit/b3547a58bcf9a16c232f35752cb892c440c4f434))

## [3.8.1](https://github.com/s-hirano-ist/s-private/compare/s-private-v3.8.0...s-private-v3.8.1) (2026-05-13)


### Documentation

* **books:** preserve real Zod schemas in form-data-parser mocks ([39452cc](https://github.com/s-hirano-ist/s-private/commit/39452ccff596ac76b27266415dc270538d13a1eb))


### Maintenance

* **deps:** override transitive deps to fix all dependabot alerts ([3117e3b](https://github.com/s-hirano-ist/s-private/commit/3117e3b46c37db4db8c3950296b6beecac4282ab))
* **deps:** update dependency @hono/node-server@&lt;1.19.13 to ^1.19.14 ([bf7a9dc](https://github.com/s-hirano-ist/s-private/commit/bf7a9dc0a6428cccc7197d787584b04d271db609))
* **deps:** update dependency next-intl to v4.11.1 ([f9c153a](https://github.com/s-hirano-ist/s-private/commit/f9c153ac747d0263991347349e7650879c0c723f))

## [3.8.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v3.7.6...s-private-v3.8.0) (2026-05-10)


### Features

* **database:** bridge Vercel Supabase POSTGRES_* env vars to DATABASE_URL/DIRECT_URL ([dbcd427](https://github.com/s-hirano-ist/s-private/commit/dbcd4270730f6a7f5effbc7eb61fd4bd30624b2c))
* **database:** bridge Vercel Supabase POSTGRES_* to DATABASE_URL/DIRECT_URL ([5acd76e](https://github.com/s-hirano-ist/s-private/commit/5acd76efa9e6a3dd76d9192deef719202f1320f1))


### Bug Fixes

* **build:** run prisma generate before next build on Vercel ([1977c52](https://github.com/s-hirano-ist/s-private/commit/1977c5242f2dd160856507741eb829b12f6716c3))
* **build:** run prisma generate before next build on Vercel ([4b22b8b](https://github.com/s-hirano-ist/s-private/commit/4b22b8b05b12ca1b1bbdf1d3c49eef06b0fe2bdb))
* **ci:** add explicit checkout to ci/memlab/update-reports workflows ([271da92](https://github.com/s-hirano-ist/s-private/commit/271da92790de5203eb846e598829bdc1adf3373d))
* **ci:** pin depcruise action to Node 24 ([e368087](https://github.com/s-hirano-ist/s-private/commit/e368087f2e3ebb7c5848b56bca2b421d806e2650))
* **ci:** pin depcruise action to Node 24 ([8097560](https://github.com/s-hirano-ist/s-private/commit/809756014ceb9b42375926b7a17a0e1588e98a8c))
* **ci:** require caller checkout before setup-pnpm ([2c5b926](https://github.com/s-hirano-ist/s-private/commit/2c5b9260d13227095f2563f0dfb79d12d0454bbc))
* **database:** append sslmode=no-verify to bridged Vercel-Supabase URLs ([c4c9511](https://github.com/s-hirano-ist/s-private/commit/c4c951151128c2fb25c770f38a3b149e92c5b798))
* **database:** bridged Vercel-Supabase URLs failing TLS verification ([ba79a4c](https://github.com/s-hirano-ist/s-private/commit/ba79a4c3a4baa8d91963dd8f86eedd8c90158df8))
* **database:** ensure erd output dir exists before prisma generate ([62f615a](https://github.com/s-hirano-ist/s-private/commit/62f615a64dd57290cd93985ab6ca1320106983e9))
* **database:** normalize existing sslmode to no-verify on Marketplace URLs ([a9c3b78](https://github.com/s-hirano-ist/s-private/commit/a9c3b782294e83cab1e8e2194112e1d64b016087))
* **database:** normalize sslmode to no-verify on Marketplace URLs ([a8606dd](https://github.com/s-hirano-ist/s-private/commit/a8606dd8a4c2b8584c3ca6bf8964b51bce4e6e51))
* **deps:** suspend pnpm trustPolicy to unblock Renovate lockfile ([6e8255b](https://github.com/s-hirano-ist/s-private/commit/6e8255b58f2c34fce5b630b6a4e61a641ef92569))
* **deps:** suspend pnpm trustPolicy to unblock Renovate lockfile ([7126227](https://github.com/s-hirano-ist/s-private/commit/7126227bedcb418e02aa91d6c9f1a7d968af245a))
* pnpm/Renovate OOM 緩和策 ([#2296](https://github.com/s-hirano-ist/s-private/issues/2296) の 51cee7fe) ([7b3a054](https://github.com/s-hirano-ist/s-private/commit/7b3a0545a4e4aee1609a0736e29113a38029f177))
* **renovate:** reduce concurrency to avoid OOM on Mend Cloud ([51cee7f](https://github.com/s-hirano-ist/s-private/commit/51cee7fe3da9fa1b0a1ab6656e3316bdfc3f0031))


### Maintenance

* **ci:** add setup-pnpm composite action ([a4312f9](https://github.com/s-hirano-ist/s-private/commit/a4312f92a6da8a2fd806e1878b3efc7a8d08c87f))
* **ci:** consolidate ci.yaml with setup-pnpm and shared env anchor ([ced512f](https://github.com/s-hirano-ist/s-private/commit/ced512ff49c2164d3077a32e70f546b706efb8e9))
* **ci:** consolidate ci/memlab env via YAML anchor and unify cache ([a24c2e5](https://github.com/s-hirano-ist/s-private/commit/a24c2e5ce8ac93ce70b15be0659938b355d85c49))
* **ci:** introduce setup-pnpm composite action ([0935261](https://github.com/s-hirano-ist/s-private/commit/0935261098acfb776e418b51a6d2e87a41cbaf23))
* **ci:** migrate small workflows to setup-pnpm composite ([b9b8030](https://github.com/s-hirano-ist/s-private/commit/b9b8030278171a634ba664e34bbd5531e6619acf))
* **ci:** unify cache strategy in update-reports.yaml ([15d45b3](https://github.com/s-hirano-ist/s-private/commit/15d45b3167046a87c1ff9367117cd8aadb427eeb))
* **ci:** use setup-pnpm and env anchor in memlab.yaml ([b8eb127](https://github.com/s-hirano-ist/s-private/commit/b8eb1278535f66d8f703a51d702c05a29ee5e2d3))
* cleanup eslint-plugin-import dep & mitigate Renovate OOM ([93b7315](https://github.com/s-hirano-ist/s-private/commit/93b731562a44d28d7b77198fe18809990f40f267))
* **database:** replace prisma-dbml-generator with prisma-erd-generator ([eaad73f](https://github.com/s-hirano-ist/s-private/commit/eaad73ff35b6ec9fe3a63da7bd5847da3200f72c))
* **database:** replace prisma-dbml-generator with prisma-erd-generator ([1dc8395](https://github.com/s-hirano-ist/s-private/commit/1dc8395d8fddce2320728f48a735f4c80ac3c0ca))
* **deps:** remove redundant eslint-plugin-import explicit entry ([c342fe8](https://github.com/s-hirano-ist/s-private/commit/c342fe8b7b1f9241234737c483fdf787e09658d6))
* **deps:** update dependency npm:agent-browser to v0.27.0 ([f1b3b11](https://github.com/s-hirano-ist/s-private/commit/f1b3b118151fb85e3233898729e9fa4320c5024b))
* **deps:** update non-major (devdependencies) ([3c37617](https://github.com/s-hirano-ist/s-private/commit/3c376178bc4a2ff4cef56514048d11b10e0d3cdf))
* **deps:** update non-major (devdependencies) ([f8f89ed](https://github.com/s-hirano-ist/s-private/commit/f8f89edda6b2ea04233581fa2c7b8e25d667f0c9))
* **deps:** update non-major (devdependencies) ([f457360](https://github.com/s-hirano-ist/s-private/commit/f4573603be4764585fc06f9d5a49b87429f2c702))
* **license:** replace license-checker-rseidelsohn with pnpm licenses list ([4daf06c](https://github.com/s-hirano-ist/s-private/commit/4daf06ce0702322a06f9821ea463153993375716))
* **license:** replace license-checker-rseidelsohn with pnpm licenses list ([0c08165](https://github.com/s-hirano-ist/s-private/commit/0c081654284e91b557e5e092a6b81c3f1f2f36c4))
* **lint:** adopt strictTypeChecked ESLint config and fix violations ([0855808](https://github.com/s-hirano-ist/s-private/commit/08558082ff09f7fec5be897400233adefdbecd72))
* **lint:** adopt strictTypeChecked ESLint config and fix violations ([3741fff](https://github.com/s-hirano-ist/s-private/commit/3741fff05bd88a40d69c459006fb24bd4a6b222e))
* **lint:** migrate from eslint-plugin-react to [@eslint-react](https://github.com/eslint-react) ([7aa51da](https://github.com/s-hirano-ist/s-private/commit/7aa51da6eea4872b09baf7add456f10eb0ffff9d))
* **lint:** migrate from eslint-plugin-react to [@eslint-react](https://github.com/eslint-react) ([90b4557](https://github.com/s-hirano-ist/s-private/commit/90b45572c0ee203354babcffca94af4c744afb40))
* **renovate:** add bypassSchedule input for ad-hoc force runs ([d878008](https://github.com/s-hirano-ist/s-private/commit/d878008dd501b9b2de999a50086e4f743f27ae73))
* **renovate:** add bypassSchedule input for ad-hoc force runs ([3068c71](https://github.com/s-hirano-ist/s-private/commit/3068c7103aab3bee61e60bfa5d69524a1d922f3f))
* **renovate:** auto-bypass schedule for non-scheduled triggers ([f79ed18](https://github.com/s-hirano-ist/s-private/commit/f79ed18efa7b5958379569c5f1bab742f1a35ac7))
* **renovate:** drop issues/PR edit triggers to break feedback loop ([c35c458](https://github.com/s-hirano-ist/s-private/commit/c35c45893112ca858368687ffcf9e36696a59c75))
* **renovate:** drop issues/pull_request triggers to break feedback loop ([4838ace](https://github.com/s-hirano-ist/s-private/commit/4838ace7c79d9ea02615da41be06f2b2a1a7ac27))
* **renovate:** pin gitAuthor to PAT owner identity ([5b6af58](https://github.com/s-hirano-ist/s-private/commit/5b6af58a5b7ee2d80fcae03e6eec44805cd7b3ef))
* **renovate:** pin gitAuthor to PAT owner identity ([9d32366](https://github.com/s-hirano-ist/s-private/commit/9d32366233722c9de60db17d642a5e9b87475a88))
* **renovate:** self-host Renovate on GitHub Actions to escape Mend Cloud OOM ([0e65851](https://github.com/s-hirano-ist/s-private/commit/0e65851102bfcd5f2567c8e5333d822976862ccf))
* **renovate:** self-host Renovate on GitHub Actions to escape Mend Cloud OOM ([81d1da8](https://github.com/s-hirano-ist/s-private/commit/81d1da860f2d9f701e8a5c11fbb8a3d5d1de8762))
* **renovate:** skip lifecycle scripts to avoid Mend Cloud OOM ([6073881](https://github.com/s-hirano-ist/s-private/commit/60738818adaff15a9eb6a2ea77fe082185cae7ad))
* **renovate:** skip lifecycle scripts to avoid Mend Cloud OOM ([ddc5520](https://github.com/s-hirano-ist/s-private/commit/ddc5520a1669c9fea0615f5e308d2ac8d02e0433))
* **renovate:** trigger on Dependency Dashboard checkbox edits ([741eac7](https://github.com/s-hirano-ist/s-private/commit/741eac7562aa4aed1742fc369f0870d315fccf98))
* run next typegen before lint to populate typedRoutes ([521cfdd](https://github.com/s-hirano-ist/s-private/commit/521cfddcedf0620f91cc94d0312251b99955725c))
* **ui:** migrate class-variance-authority to tailwind-variants ([3bb82b5](https://github.com/s-hirano-ist/s-private/commit/3bb82b5a92ce065db88dced05f510e8e118fd9c0))
* **ui:** migrate class-variance-authority to tailwind-variants ([39bd9d6](https://github.com/s-hirano-ist/s-private/commit/39bd9d6da7c19c7ca13b96353129e9de85fad921))
* **workspace:** remove overrides for package versions ([5686e4c](https://github.com/s-hirano-ist/s-private/commit/5686e4c1cfe71cb7f03ec7717429ca93d888bad5))
* **workspace:** remove overrides for package versions ([577c135](https://github.com/s-hirano-ist/s-private/commit/577c135affc4a3a5c6a8803265cc42fcf3add7a4))

## [3.7.6](https://github.com/s-hirano-ist/s-private/compare/s-private-v3.7.5...s-private-v3.7.6) (2026-05-09)


### Bug Fixes

* a11y ([86adf7c](https://github.com/s-hirano-ist/s-private/commit/86adf7c969ea42dde66679e14a67c150558b4358))
* build of vercel ([f8120c0](https://github.com/s-hirano-ist/s-private/commit/f8120c038781df22de6615938100b6535d1cafc2))
* color of muted foreground ([38e774a](https://github.com/s-hirano-ist/s-private/commit/38e774ae7d3e5f578717b95d3fd555bf7472be62))
* **deps:** pin vite to ^7 to keep storybook nextjs-vite working ([b058f2c](https://github.com/s-hirano-ist/s-private/commit/b058f2c49a3bebd946550a93a62512e01e214df1))
* **deps:** sync pnpm-lock.yaml with overrides ([a367727](https://github.com/s-hirano-ist/s-private/commit/a36772733bf4a9e3b66538df41947289fed4d348))
* **deps:** sync pnpm-lock.yaml with overrides ([1d05046](https://github.com/s-hirano-ist/s-private/commit/1d0504643e996a33d77b00e37b3698d965658d43))
* drawer viewport ([14272c6](https://github.com/s-hirano-ist/s-private/commit/14272c60a7e235d95dce22599cbe3b7d0e99204f))
* form image required ([69d439f](https://github.com/s-hirano-ist/s-private/commit/69d439f2ba277925c5986cdb363113bf904912bc))
* test ([9f7b1a2](https://github.com/s-hirano-ist/s-private/commit/9f7b1a27a051bb98166df314a3a6b9be2f85835a))


### Documentation

* fix form ([6e2bb6b](https://github.com/s-hirano-ist/s-private/commit/6e2bb6bd7e1fa97e5f9af32578db82ab355f250f))
* fix tests ([535e816](https://github.com/s-hirano-ist/s-private/commit/535e8163f7e5ffda52043cc3f9449045a45aba6b))


### Maintenance

* add workflow_dispatch trigger and generate Prisma client in de… ([60ed1df](https://github.com/s-hirano-ist/s-private/commit/60ed1df7cb59d5be223cb8d5a525f4edd0e638ff))
* add workflow_dispatch trigger and generate Prisma client in deployment ([5048315](https://github.com/s-hirano-ist/s-private/commit/50483157e5269300768711ae9cbf5a109b2408ef))
* biome versions ([d0773a5](https://github.com/s-hirano-ist/s-private/commit/d0773a54cee3e8b8c74d77840035b144cd2a23d7))
* **ci:** normalize MH4GF action version comment for renovate ([df541db](https://github.com/s-hirano-ist/s-private/commit/df541dbc1e875db3e4c6c84e188e37768c3a2bdf))
* **deps:** update dependency @eslint/config-inspector to v2 ([a7b12db](https://github.com/s-hirano-ist/s-private/commit/a7b12db77d85c1834bd3d3f916bdc244b1866898))
* **deps:** update dependency @hono/node-server@&lt;1.19.10 to v2 ([2cbe12a](https://github.com/s-hirano-ist/s-private/commit/2cbe12ae9ca14dcf7c31f05c9f5d02f82b73bd5b))
* **deps:** update dependency @hono/node-server@&lt;1.19.10 to v2.0.1 ([785068a](https://github.com/s-hirano-ist/s-private/commit/785068a2a86e628f00e887d429cbb8cae28504c3))
* **deps:** update dependency doppler to v3.76.0 ([3a6fba9](https://github.com/s-hirano-ist/s-private/commit/3a6fba9691f49a6039f9445998ea916a55f49621))
* **deps:** update dependency doppler to v3.76.0 ([1531759](https://github.com/s-hirano-ist/s-private/commit/1531759fc632a56ae33279fb076e6bf7143db787))
* **deps:** update dependency effect@&gt;=3.0.0 &lt;3.20.0 to v3.21.2 ([131f45d](https://github.com/s-hirano-ist/s-private/commit/131f45daee3d7aa72974095616ad37ac09dd3d48))
* **deps:** update dependency hono@&lt;4.12.4 to v4.12.15 ([eaaf890](https://github.com/s-hirano-ist/s-private/commit/eaaf890ccb18f048e7387cd1fcd93b6ddb74f9cb))
* **deps:** update dependency hono@&lt;4.12.4 to v4.12.16 ([a785095](https://github.com/s-hirano-ist/s-private/commit/a785095a7f9a4c90992015210cb090d1c03baec8))
* **deps:** update dependency hono@&lt;4.12.4 to v4.12.17 ([217e16e](https://github.com/s-hirano-ist/s-private/commit/217e16e8ccaedda6f44f8ca3d81a68fa8f5be653))
* **deps:** update dependency next-intl to v4.9.2 [security] ([5a97bef](https://github.com/s-hirano-ist/s-private/commit/5a97beffc087a66f980058821e890af64ade1280))
* **deps:** update dependency next-intl to v4.9.2 [security] ([7d44f2a](https://github.com/s-hirano-ist/s-private/commit/7d44f2a87065097fd4a9a2fbbe31fd8c66de8315))
* **deps:** update dependency vercel to v52 ([39af168](https://github.com/s-hirano-ist/s-private/commit/39af16800fad08311833a26d34bf908132566e9f))
* **deps:** update dependency vercel to v52.2.0 [security] ([aca9836](https://github.com/s-hirano-ist/s-private/commit/aca98365bc4ebcc94b8b9dbf0cf5263c40a57422))
* **deps:** update googleapis/release-please-action action to v5 ([b6ba60a](https://github.com/s-hirano-ist/s-private/commit/b6ba60a9173a682282c494ba949a9bd6ecd6ee9a))
* **deps:** update non-major ([396152f](https://github.com/s-hirano-ist/s-private/commit/396152f1b8cc7cf441165e1af9e8264ca4a6df73))
* **deps:** update pnpm to v10.33.2 ([5559ac4](https://github.com/s-hirano-ist/s-private/commit/5559ac405e9cfa7ef06b2bbd96ec57c56658682d))
* **deps:** update pnpm to v11.0.9 ([c8d85c7](https://github.com/s-hirano-ist/s-private/commit/c8d85c7281b4b0fdaa28f55140bb3ad864130d77))
* **deps:** update pnpm/action-setup digest to 26f6d4f ([a9de387](https://github.com/s-hirano-ist/s-private/commit/a9de3875b9d678795798ca7aa4bd2ebc1ac82ba7))
* **deps:** update pnpm/action-setup digest to 91ab88e ([45d8811](https://github.com/s-hirano-ist/s-private/commit/45d8811c91790e60dbfc424f9e3edf1bbf572733))
* **deps:** update vercel to version 53.2.0 ([515e431](https://github.com/s-hirano-ist/s-private/commit/515e4317a9d7abee6e6ea82c4dde188a7d50c279))
* **deps:** update vercel to version 53.2.0 ([c26700f](https://github.com/s-hirano-ist/s-private/commit/c26700fe7d85eef415f57c0adcfe46a9ac66117e))
* migrate database configuration to use Supabase Direct URL ([32ab615](https://github.com/s-hirano-ist/s-private/commit/32ab61553ba13ef11fcff42301c26db0ee156f78))
* migrate database configuration to use Supabase Direct URL ([c616119](https://github.com/s-hirano-ist/s-private/commit/c616119b3521fff874aa1a336ae7d44b55334f4e))
* mise ssot on node version ([cc2b7ef](https://github.com/s-hirano-ist/s-private/commit/cc2b7ef30400738ab4e5204af3c93c281ae636fc))
* **security:** enable pnpm 11 supply-chain hardening ([34bed16](https://github.com/s-hirano-ist/s-private/commit/34bed16c414b6c552138dff2859c5f53ee4dc4ec))
* **security:** enable pnpm 11 supply-chain hardening ([c878067](https://github.com/s-hirano-ist/s-private/commit/c87806782d7b9087590e42b9a7e6500f0d204cb5))
* upgrade ESLint to v10 ([687cf09](https://github.com/s-hirano-ist/s-private/commit/687cf09580c4221d2f6a6c05ae7a2eecb2c7db77))
* upgrade pnpm to v11.0.8 ([007030c](https://github.com/s-hirano-ist/s-private/commit/007030c4a4dca3d34f7dfb4daeff84941f753558))
* use automerge on packages ([fd9b79e](https://github.com/s-hirano-ist/s-private/commit/fd9b79e8d24c9458f71712ed24023b6cb3f42bb0))

## [3.7.5](https://github.com/s-hirano-ist/s-private/compare/s-private-v3.7.4...s-private-v3.7.5) (2026-04-27)


### Maintenance

* **deps:** update dependency uuid to v14 [security] ([4a17f96](https://github.com/s-hirano-ist/s-private/commit/4a17f96a52d1e548bee945d3c56c81c92dcc2cea))
* **deps:** update github actions ([06abedd](https://github.com/s-hirano-ist/s-private/commit/06abedd6f17e02d69edf44d6cde5e8dfec7ce752))
* **deps:** update github actions ([7b4d8c6](https://github.com/s-hirano-ist/s-private/commit/7b4d8c62e26491dffed821f76e146c3eacb1bd7d))

## [3.7.4](https://github.com/s-hirano-ist/s-private/compare/s-private-v3.7.3...s-private-v3.7.4) (2026-04-26)


### Bug Fixes

* update ingest to vdb ([eeb5fdf](https://github.com/s-hirano-ist/s-private/commit/eeb5fdfcc1e3b4a7d0d27ef1188d67b73b553357))


### Documentation

* delete issues ([43cc5fb](https://github.com/s-hirano-ist/s-private/commit/43cc5fbafc220e6a2c6c8601218cad86ab65a747))

## [3.7.3](https://github.com/s-hirano-ist/s-private/compare/s-private-v3.7.2...s-private-v3.7.3) (2026-04-20)


### Bug Fixes

* **ci:** add CF Access credentials to memlab workflow ([606f5c4](https://github.com/s-hirano-ist/s-private/commit/606f5c453f929d08d5940d2c7e7e873d1e800bef))
* **ci:** add CF Access credentials to memlab workflow ([b98d590](https://github.com/s-hirano-ist/s-private/commit/b98d59031ca3be229b3fa1d5191fd8cb8fc2bd6d))
* **ci:** bypass doppler in CI for app start script ([71d9ed4](https://github.com/s-hirano-ist/s-private/commit/71d9ed493aedb16d9be400be5a2be44db7385352))
* **ci:** install Chrome for Puppeteer before running memlab ([4d31502](https://github.com/s-hirano-ist/s-private/commit/4d3150221db23050c0c01453201754bdba5706f9))
* **ci:** install Chrome for Puppeteer before running memlab ([b4914bf](https://github.com/s-hirano-ist/s-private/commit/b4914bfd55284f171cdd58372b67cd695173c563))
* **ci:** pin puppeteer version when installing Chrome for memlab ([c37bccf](https://github.com/s-hirano-ist/s-private/commit/c37bccfc99c6c9f92b70ae21297a0c7e1d1a9649))
* **ci:** pin puppeteer version when installing Chrome for memlab ([78d316f](https://github.com/s-hirano-ist/s-private/commit/78d316fed3f0dba3e4fb6717aed5328117240490))
* eslint settings ([6f92824](https://github.com/s-hirano-ist/s-private/commit/6f92824e9cfb3654943d9248fc4e3f3e9c8c78f3))
* **memlab:** convert scenarios to CJS so memlab can load them ([6a2f790](https://github.com/s-hirano-ist/s-private/commit/6a2f7903b821147c8dad7e010222cd2bef203235))


### Maintenance

* add eslint boundaries ([691fb27](https://github.com/s-hirano-ist/s-private/commit/691fb273e781a2f0b7b6c9d160595560c933a0af))
* **deps:** update node.js to v24.15.0 ([1b80bd1](https://github.com/s-hirano-ist/s-private/commit/1b80bd10be3a99e8cdb65f0bb44933f613466e11))

## [3.7.2](https://github.com/s-hirano-ist/s-private/compare/s-private-v3.7.1...s-private-v3.7.2) (2026-04-19)


### Bug Fixes

* **books:** clean up viewer body metadata alignment ([ebc847a](https://github.com/s-hirano-ist/s-private/commit/ebc847a6225a5b116630245c6efdde3aa96a0991))
* **books:** remove EXPORTED badge and fix ISBN row alignment on viewer detail page ([1a729b8](https://github.com/s-hirano-ist/s-private/commit/1a729b89280a8f9175cf32ebbc1a5b2dd61ecae5))


### Maintenance

* **deps:** update dependency undici@&lt;6.21.1 to v8.1.0 ([ac02be6](https://github.com/s-hirano-ist/s-private/commit/ac02be6dea2ef4e657b1ffe200ed015a5bcd3562))
* **deps:** update dependency vercel to v51.6.1 ([ffb36c9](https://github.com/s-hirano-ist/s-private/commit/ffb36c96f26b4976db4582e1fdb5113a132605ff))
* **deps:** update mise ([640d817](https://github.com/s-hirano-ist/s-private/commit/640d81764bb145ea40bb55a7a79cf93615eef830))
* **deps:** update pnpm/action-setup digest to 71c9247 ([519f159](https://github.com/s-hirano-ist/s-private/commit/519f1596fd6d24bbd22630d7aa14bdaaabfc0f23))
* switch node source to .nvmrc for cloudflare compat ([8c40f66](https://github.com/s-hirano-ist/s-private/commit/8c40f668adcea1045f993adbca801ca4988385c6))
* sync node/pnpm versions across mise, package.json, and workflows ([0d38cb5](https://github.com/s-hirano-ist/s-private/commit/0d38cb55731d5d38d01d38bae83f8ce26e64610c))
* use .tool-versions for node/pnpm instead of .mise.toml ([046b869](https://github.com/s-hirano-ist/s-private/commit/046b8693624d852d6e7eec9c0c2cf0527460391b))

## [3.7.1](https://github.com/s-hirano-ist/s-private/compare/s-private-v3.7.0...s-private-v3.7.1) (2026-04-19)


### Bug Fixes

* always re-fetch book metadata from Google Books API ([6e9a3c6](https://github.com/s-hirano-ist/s-private/commit/6e9a3c68049e3ac3055a279bbad366ccbbfbc202))

## [3.7.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v3.6.1...s-private-v3.7.0) (2026-04-19)


### Features

* add rating to required ([f22b7c1](https://github.com/s-hirano-ist/s-private/commit/f22b7c1e0f3095dbda87cb325e0bab0c1c0cb61c))
* add viewer body ([70aa171](https://github.com/s-hirano-ist/s-private/commit/70aa171eeddebd5c946b71e353406aacb00300a2))
* delete google books ([edee864](https://github.com/s-hirano-ist/s-private/commit/edee8642ae4431738f2988cc7dd317360b7a2e42))


### Bug Fixes

* books legacy ([4b5c5b6](https://github.com/s-hirano-ist/s-private/commit/4b5c5b6e8f535b7db433d13d42839c293e979127))
* delete exported at and created at ([a5c793c](https://github.com/s-hirano-ist/s-private/commit/a5c793ce80282c350a6b3257c06a9826e791cd24))
* drawer ([a1b8579](https://github.com/s-hirano-ist/s-private/commit/a1b857911c02c8432a3866fe4799389e941fd147))
* enrich books ([eb7aeef](https://github.com/s-hirano-ist/s-private/commit/eb7aeef9c118a6d02d9ff538a88617eea64c55f5))
* update rating to required ([188e47e](https://github.com/s-hirano-ist/s-private/commit/188e47eda44744392fb30513cead06b037465edd))
* update rating to required ([0b91738](https://github.com/s-hirano-ist/s-private/commit/0b9173832179953d50179337560ff5e73086d41c))


### Maintenance

* **deps:** update non-major ([daa8a5a](https://github.com/s-hirano-ist/s-private/commit/daa8a5a7e305982379d7ba02fccdcf35261cc924))
* **deps:** update non-major ([f29957a](https://github.com/s-hirano-ist/s-private/commit/f29957a6cf2a2420a3283ac0d7704e0a6fa213c6))
* fix format of prisma deploy ([09242ef](https://github.com/s-hirano-ist/s-private/commit/09242efe9c16bc2258cc1ddb605d690ed4a5b4a9))
* fix format of prisma deploy ([169e208](https://github.com/s-hirano-ist/s-private/commit/169e20812a8a83438c8b3be629b629b1c2a0610b))

## [3.6.1](https://github.com/s-hirano-ist/s-private/compare/s-private-v3.6.0...s-private-v3.6.1) (2026-04-18)


### Bug Fixes

* do not use gen books ([63cf0ff](https://github.com/s-hirano-ist/s-private/commit/63cf0ff63e9ae1e5a2eab67159933177cae5f9ae))

## [3.6.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v3.5.0...s-private-v3.6.0) (2026-04-18)


### Features

* add book dumper for s-public ([2c920ce](https://github.com/s-hirano-ist/s-private/commit/2c920ce940cd5b490b2e4e1295f923fe52466e59))
* add book dumper for s-public ([f8cf4f4](https://github.com/s-hirano-ist/s-private/commit/f8cf4f44ae0bcbd9ca49c937ff07eec4654d1b32))


### Bug Fixes

* isbn to only allow 13 digits without hyphens ([85486de](https://github.com/s-hirano-ist/s-private/commit/85486dec6271d218ae2ee577a7b53743589dc964))
* not found img not showing ([3cb0e42](https://github.com/s-hirano-ist/s-private/commit/3cb0e4229d0d6d566aa078fbb0397e0c35ba62a3))

## [3.5.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v3.4.1...s-private-v3.5.0) (2026-04-18)


### Features

* **scripts:** add s-content-format bin backed by dprint ([3e06ccf](https://github.com/s-hirano-ist/s-private/commit/3e06ccf7f112e4c8a692f81624e12393f40e25cf))
* **scripts:** add s-content-format bin backed by dprint ([3e22bc2](https://github.com/s-hirano-ist/s-private/commit/3e22bc26fec7c27564eb51b6602450668c9d10ac))


### Documentation

* fix test warning ([1f053b5](https://github.com/s-hirano-ist/s-private/commit/1f053b520e554902eb3642ba8b27da4cae259dd8))
* fix test warning ([4bfa057](https://github.com/s-hirano-ist/s-private/commit/4bfa0571e1d92d1fd68d9c2ef956995c1d248ffd))

## [3.4.1](https://github.com/s-hirano-ist/s-private/compare/s-private-v3.4.0...s-private-v3.4.1) (2026-04-18)


### Bug Fixes

* update images ([c9ac23c](https://github.com/s-hirano-ist/s-private/commit/c9ac23c2461e2e0610aae02572bddec5c2c3fc3c))
* update images ([c7bd433](https://github.com/s-hirano-ist/s-private/commit/c7bd433b18b0d62625ca74b734fce1b570acf2b4))

## [3.4.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v3.3.0...s-private-v3.4.0) (2026-04-18)


### Features

* upload images on ingest books ([0c3b2a5](https://github.com/s-hirano-ist/s-private/commit/0c3b2a565f241f59981e0172b7235663887ed1e6))
* upload images on ingest books ([43c547b](https://github.com/s-hirano-ist/s-private/commit/43c547b3b49515413044ede5748c210b8606ba02))


### Bug Fixes

* image script ([4422038](https://github.com/s-hirano-ist/s-private/commit/4422038edb5d0f2bd6e5eb71775fcae675b2c734))
* image script ([299d348](https://github.com/s-hirano-ist/s-private/commit/299d348b17e880b36faafe7e3000a24c99e6c132))


### Maintenance

* **deps:** update dependency @hono/node-server@&lt;1.19.10 to v1.19.14 ([38ca2c1](https://github.com/s-hirano-ist/s-private/commit/38ca2c18c1ea2afb752225d2628185eecdfb45ba))
* **deps:** update dependency @hono/node-server@&lt;1.19.10 to v1.19.14 ([a716a32](https://github.com/s-hirano-ist/s-private/commit/a716a3286e2699996774fb603931f9ba86b89fcd))

## [3.3.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v3.2.3...s-private-v3.3.0) (2026-04-16)


### Features

* add image format script ([89abbf3](https://github.com/s-hirano-ist/s-private/commit/89abbf3aee3b39911f70bec85f18ce593d7a3937))
* add image format script ([4df264b](https://github.com/s-hirano-ist/s-private/commit/4df264b0c6140f940c6491453db96a7e03b60dc1))


### Maintenance

* **deps:** update dependency hono@&lt;4.12.4 to v4.12.14 [security] ([93dfc9a](https://github.com/s-hirano-ist/s-private/commit/93dfc9a2a930eef99f4890c87e258c9188127082))
* **deps:** update dependency hono@&lt;4.12.4 to v4.12.14 [security] ([31b6031](https://github.com/s-hirano-ist/s-private/commit/31b6031384e334f8b750225f12ff5b4ce1f00008))

## [3.2.3](https://github.com/s-hirano-ist/s-private/compare/s-private-v3.2.2...s-private-v3.2.3) (2026-04-15)


### Bug Fixes

* biome ([d451e07](https://github.com/s-hirano-ist/s-private/commit/d451e07c9ea2b24648139d338fd2092edfa24085))
* docs ([61419aa](https://github.com/s-hirano-ist/s-private/commit/61419aabc534a0d12aa31b3a413ac4c1ca75c128))
* file type to add webp ([4cd7ecc](https://github.com/s-hirano-ist/s-private/commit/4cd7eccc997f76be1147f241ff55019c08b982a4))
* file type to add webp ([58d536a](https://github.com/s-hirano-ist/s-private/commit/58d536a9559aa5da68bab72386ba1029724723b3))
* knowledge v1 ([1616219](https://github.com/s-hirano-ist/s-private/commit/1616219cdd1ac61e651505d705dc0879a0d7624d))
* prisma ([52af816](https://github.com/s-hirano-ist/s-private/commit/52af816f0b937899eb5a824d9b3ce4a68711dbdf))


### Documentation

* update deploy script ([26b54e5](https://github.com/s-hirano-ist/s-private/commit/26b54e502e74c9e7884353b6e69654a981faa17a))


### Maintenance

* delete terraform ([9da075c](https://github.com/s-hirano-ist/s-private/commit/9da075cb0346e6523b3fc82ae2af5a4e40c167b1))
* **deps:** update mise ([3e3cff7](https://github.com/s-hirano-ist/s-private/commit/3e3cff718b0869b045639585459c8692be0581c1))
* **deps:** update mise ([8a2fde1](https://github.com/s-hirano-ist/s-private/commit/8a2fde17850ed48f742172461f93db09a3029e5e))
* docs and refactor ([9b45758](https://github.com/s-hirano-ist/s-private/commit/9b45758e5363cde8bc54d8d5dfac9ca7c342e57c))
* docs of embedding model ([eaa02b4](https://github.com/s-hirano-ist/s-private/commit/eaa02b4713ddaa2e0b646ab8dae2b1bd998e9a37))
* update renovate bug ([63490be](https://github.com/s-hirano-ist/s-private/commit/63490bec55392fce6bfd5a762c4ed2c4e3bdd752))
* update renovate bug ([ec4f27d](https://github.com/s-hirano-ist/s-private/commit/ec4f27dc8e8bdcc4d08c2abffbd63fb190f55e37))

## [3.2.2](https://github.com/s-hirano-ist/s-private/compare/s-private-v3.2.1...s-private-v3.2.2) (2026-04-14)


### Bug Fixes

* env ([17bd59c](https://github.com/s-hirano-ist/s-private/commit/17bd59ce6d28a96794806848855e34f60af78d64))
* env on dev run ([5b78d25](https://github.com/s-hirano-ist/s-private/commit/5b78d258e49ca6e450864a67312ae28675a20d42))
* env on dev run ([2d75d75](https://github.com/s-hirano-ist/s-private/commit/2d75d7589b425aef8497533468766a73a433f823))


### Maintenance

* add default env ([76d4d2a](https://github.com/s-hirano-ist/s-private/commit/76d4d2a66a279684e61a0da5e8df17d08d0d8034))
* add dev environment settings ([1f25a0a](https://github.com/s-hirano-ist/s-private/commit/1f25a0a316dcaf061ecb955145917ac653b2cf3f))
* add prisma dev settings ([70d9d94](https://github.com/s-hirano-ist/s-private/commit/70d9d94c5b02ab88c3df34180dd97cc8abd70ef6))
* add req envs ([e121e18](https://github.com/s-hirano-ist/s-private/commit/e121e18307d29d62028d1a8e8708236053583c50))
* **deps:** update dependency @hono/node-server@&lt;1.19.10 to v1.19.13 [security] ([98512ce](https://github.com/s-hirano-ist/s-private/commit/98512ce830c5935385b6f4816de34ecb387514ee))
* **deps:** update dependency hono@&lt;4.12.4 to v4.12.12 [security] ([8b4ebd2](https://github.com/s-hirano-ist/s-private/commit/8b4ebd246e9e38f49c52120ecfc8b7c25af69366))
* **deps:** update dependency hono@&lt;4.12.4 to v4.12.12 [security] ([9d4ce74](https://github.com/s-hirano-ist/s-private/commit/9d4ce74de37f45b785458f1750fd3a2482d479c3))
* **deps:** update dependency minimatch@&gt;=10.0.0 &lt;10.2.1 to v10.2.5 ([deaa370](https://github.com/s-hirano-ist/s-private/commit/deaa3701cad71aacb264c7df121070964fd374e9))
* **deps:** update dependency next to v16.2.3 [security] ([303f8e7](https://github.com/s-hirano-ist/s-private/commit/303f8e7910ee256bda7f42fc1980ce84c984ecd4))
* **deps:** update dependency next to v16.2.3 [security] ([ff507ec](https://github.com/s-hirano-ist/s-private/commit/ff507ec79f619c34f0e51e7bbbb8ac68f35a42c1))
* **deps:** update dependency undici@&lt;6.21.1 to v8 ([da6a886](https://github.com/s-hirano-ist/s-private/commit/da6a886cbda88757d252adef4314a4e9d473d25f))
* **deps:** update github actions ([0e98c8c](https://github.com/s-hirano-ist/s-private/commit/0e98c8cac5aaccf12d3f44ba5147f38f9601d6e4))
* **deps:** update github actions ([33fe191](https://github.com/s-hirano-ist/s-private/commit/33fe191e022066938405c3e57997415a6fe58e29))
* **deps:** update patch ([5c53fe2](https://github.com/s-hirano-ist/s-private/commit/5c53fe2c6c45171b83d6367f3bf34e3d10cad419))
* fix ([1a10ed7](https://github.com/s-hirano-ist/s-private/commit/1a10ed7aa68060a00ae402693dac558aec4b65f1))
* fix ([4763e2e](https://github.com/s-hirano-ist/s-private/commit/4763e2e1c0180e8bb5a454db13b86d89b222aaf3))
* fix ci ([c4c64c0](https://github.com/s-hirano-ist/s-private/commit/c4c64c0955002d66a1320244495e145a6b4f2182))
* fix ci ([2d587bb](https://github.com/s-hirano-ist/s-private/commit/2d587bbca8d8bd62df8a8e1918e3e675134140db))
* fix knip ([6681cf5](https://github.com/s-hirano-ist/s-private/commit/6681cf564da02e7188e677c2f5c867093d79e435))
* update doppler ([daedf53](https://github.com/s-hirano-ist/s-private/commit/daedf531011e7bf49b6f6d95db310ab0100c27e6))
* update renovate ([55c796e](https://github.com/s-hirano-ist/s-private/commit/55c796eff64102dfd12021e64a8bc9f956e5f9a3))

## [3.2.1](https://github.com/s-hirano-ist/s-private/compare/s-private-v3.2.0...s-private-v3.2.1) (2026-04-05)


### Documentation

* add issues of auth0 ([ae1c219](https://github.com/s-hirano-ist/s-private/commit/ae1c2190b8959831af6967b3d0bf73c0fb8f95cd))


### Maintenance

* add deployment for prisma ([9cf993a](https://github.com/s-hirano-ist/s-private/commit/9cf993ac7fad227696a09c38d2e3cd214095b7ad))
* add deployment for prisma ([2b731b4](https://github.com/s-hirano-ist/s-private/commit/2b731b4883c612b19106d9ac1e604a4e502e60c6))
* add more issues ([fab52d1](https://github.com/s-hirano-ist/s-private/commit/fab52d17f2ba47790d26c1009a52972279934af9))
* add more issues ([379fddb](https://github.com/s-hirano-ist/s-private/commit/379fddb07a35825c46a665805ea25b3ba00ba97b))
* change license of s-ui ([ba89fa9](https://github.com/s-hirano-ist/s-private/commit/ba89fa981e0bbb3fddf5ccba1dec08d7b824b25a))
* change license of s-ui ([9872827](https://github.com/s-hirano-ist/s-private/commit/98728273403d135bf66f9be5e19a577dd3052981))
* **deps:** lock file maintenance ([7218926](https://github.com/s-hirano-ist/s-private/commit/7218926e7ca72ca95dfa47d7100dd6e88b480bfe))

## [3.2.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v3.1.0...s-private-v3.2.0) (2026-03-29)


### Features

* **error:** add ZodError handling in wrapServerSideErrorForClient ([ffbd7f6](https://github.com/s-hirano-ist/s-private/commit/ffbd7f670b318aa3f53af9067c97713f2665f9f9))
* **error:** add ZodError handling in wrapServerSideErrorForClient ([8dc74ef](https://github.com/s-hirano-ist/s-private/commit/8dc74efe162a7d91411507d7d8cd4a50575e98b5))


### Bug Fixes

* biome ([d42b540](https://github.com/s-hirano-ist/s-private/commit/d42b54019ab71034fb92e295a8ffbf22e147f194))
* biome version ([49838c1](https://github.com/s-hirano-ist/s-private/commit/49838c109119243f321a8e015b077cbc50837d29))
* renovate ([7e4c457](https://github.com/s-hirano-ist/s-private/commit/7e4c457ef54c053b0b65ababa49c538cd85eec4a))
* typescript migrations ([9882642](https://github.com/s-hirano-ist/s-private/commit/9882642cf8c57575ad09f19f9e3a84c79210bca0))


### Documentation

* delete issue ([8a54bec](https://github.com/s-hirano-ist/s-private/commit/8a54bec07df2227373b3de1d0a326ec8ce6e0f53))
* update readme and setup ([5c9aee3](https://github.com/s-hirano-ist/s-private/commit/5c9aee36ec582d8e86d8f7bd47f8521e77eaa04a))


### Maintenance

* add vercel env ([71c6889](https://github.com/s-hirano-ist/s-private/commit/71c6889b0bfe66b8825a1e27745d06912683a145))
* add vercel env ([e531f14](https://github.com/s-hirano-ist/s-private/commit/e531f145912c61ed861dce3702e9e12d405e1480))
* delete dockerfile ([99f4707](https://github.com/s-hirano-ist/s-private/commit/99f470707eb8a8af03b69a315cdfeb0e83f7c6e2))
* delete storybook docker ([66fc499](https://github.com/s-hirano-ist/s-private/commit/66fc499df99e2a262f1fedcfab7d18ba50c1c1de))
* **deps:** downgrade @base-ui/react from 1.3.0 to 1.2.0 ([37fa2ae](https://github.com/s-hirano-ist/s-private/commit/37fa2ae941b39de7c856de1d4fa991f07fc693d1))
* **deps:** lock file maintenance ([7cb2775](https://github.com/s-hirano-ist/s-private/commit/7cb277519bf75a9d2ec1a8cdfb2e2860e1741afc))
* **deps:** lock file maintenance ([f93811d](https://github.com/s-hirano-ist/s-private/commit/f93811d706ecaa528afa80802bbd53965cc8214a))
* **deps:** update dependency happy-dom to v20.8.8 [security] ([0d535b2](https://github.com/s-hirano-ist/s-private/commit/0d535b2ab421e2a6be8ddff1223984577c77e40d))
* **deps:** update dependency happy-dom to v20.8.8 [security] ([18ff7eb](https://github.com/s-hirano-ist/s-private/commit/18ff7eb770f83fa37edb1df6636db39db864c33d))
* **deps:** update dependency knip to v6 ([5e51f05](https://github.com/s-hirano-ist/s-private/commit/5e51f059d7d0adf4c4ca5d82c9e3ad2a656328a0))
* **deps:** update dependency knip to v6 ([be708db](https://github.com/s-hirano-ist/s-private/commit/be708dbf5e5fec32c29cc1f93b7e9c482662a91a))
* **deps:** update dependency lucide-react to v1 ([c3e78c1](https://github.com/s-hirano-ist/s-private/commit/c3e78c1de857ddef097f577ae81f1282980ae4e3))
* **deps:** update dependency lucide-react to v1 ([b5a46d4](https://github.com/s-hirano-ist/s-private/commit/b5a46d433c4950e92c34909a9f4d38abf24b3f25))
* **deps:** update dependency typescript to v6 ([b171237](https://github.com/s-hirano-ist/s-private/commit/b171237d3f940bf7aabb02a03879cfa8d7ce03b2))
* **deps:** update dependency typescript to v6 ([69b2268](https://github.com/s-hirano-ist/s-private/commit/69b2268c39fa70c7219e34930f07884b6b8f3313))
* **deps:** update ghcr.io/huggingface/text-embeddings-inference:cpu-1.9 docker digest to ad950d3 ([f651092](https://github.com/s-hirano-ist/s-private/commit/f65109206baa32c9b4c8dec84ca346ce104ee854))
* **deps:** update ghcr.io/huggingface/text-embeddings-inference:cpu-1.9 docker digest to ad950d3 ([6ec35e5](https://github.com/s-hirano-ist/s-private/commit/6ec35e5bb3e96d7f101d1175cdc9546c01cd689e))
* **deps:** update github actions ([fb5ea1f](https://github.com/s-hirano-ist/s-private/commit/fb5ea1fe1149300d4c9fc79704a85ac4c25c1384))
* **deps:** update github actions ([20821ff](https://github.com/s-hirano-ist/s-private/commit/20821ff656ca49c303b0286421f97f1b8b960309))
* **deps:** update github actions to v5 ([f49d168](https://github.com/s-hirano-ist/s-private/commit/f49d168e0e9df22126a34fa6e70e4015088ff545))
* **deps:** update httpd:2.4.66 docker digest to 331548c ([14e214e](https://github.com/s-hirano-ist/s-private/commit/14e214e714cf3bc245df104289d69ca387cf0d25))
* **deps:** update minor ([21d521e](https://github.com/s-hirano-ist/s-private/commit/21d521e5c76bed45cacdfb0730614ba7a69d30f4))
* **deps:** update minor ([4d62f94](https://github.com/s-hirano-ist/s-private/commit/4d62f94a63c9aeaf31042ec9cca549deb2c54854))
* **deps:** update node.js to d8e448a ([77ddf8c](https://github.com/s-hirano-ist/s-private/commit/77ddf8ccd1a86ac87802e6aff89c1cf268dba35e))
* **deps:** update node.js to d8e448a ([4dbc622](https://github.com/s-hirano-ist/s-private/commit/4dbc6226e4a80df8b12ff75f071d12c510234d34))
* **deps:** update patch ([024cda9](https://github.com/s-hirano-ist/s-private/commit/024cda9c524a994a4387cf7ed62c82d03dd75de1))
* **deps:** update patch ([3232db6](https://github.com/s-hirano-ist/s-private/commit/3232db6525f29bd509ae2ad610f8ba199782611a))
* **deps:** update patch ([fc2a45d](https://github.com/s-hirano-ist/s-private/commit/fc2a45dcba5e118e2d1a3abcfdb5289c7f444859))
* **deps:** update patch ([f660874](https://github.com/s-hirano-ist/s-private/commit/f66087490fe65e9dd172834fac88d80ea394c67a))
* **deps:** update pnpm to v10.33.0 ([5bba8b5](https://github.com/s-hirano-ist/s-private/commit/5bba8b57138be7feed04f923baca9219c2cb52dc))
* **deps:** update pnpm to v10.33.0 ([8920746](https://github.com/s-hirano-ist/s-private/commit/89207466bc1996c84757c53415eca46b2fccf1c0))
* do not use dotenv ([743be7b](https://github.com/s-hirano-ist/s-private/commit/743be7b51b93085532734b58c6260a193e43dd47))
* fix to use dev env ([9f73f0a](https://github.com/s-hirano-ist/s-private/commit/9f73f0a4fde36fbe4bad6470afe17c4b6be0d389))
* pnpm settings ([8f8aa62](https://github.com/s-hirano-ist/s-private/commit/8f8aa6219306a27dfbb283231ebce53e7cdcc7ad))
* remove unused claude tool from configuration ([6b6d317](https://github.com/s-hirano-ist/s-private/commit/6b6d3170a45ffca68598f74f4ead7e92fe31cac1))
* update audit ([5d105d3](https://github.com/s-hirano-ist/s-private/commit/5d105d39eb4f1a3563ef8104d01e0d881e2da693))
* update audit ([58550c3](https://github.com/s-hirano-ist/s-private/commit/58550c3b0ed7f80e0530d68e63591fc2dc545541))
* update tsonfig ([f739b2d](https://github.com/s-hirano-ist/s-private/commit/f739b2d5fa69a1b66922acaeeafb5041af532e1d))

## [3.1.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v3.0.1...s-private-v3.1.0) (2026-03-18)


### Features

* migrate Node.js and pnpm version management from Volta to Mise. ([57a3d64](https://github.com/s-hirano-ist/s-private/commit/57a3d64fa4ac1424e87dd5bd591cc0b87b7c33dc))
* migrate Node.js and pnpm version management from Volta to Mise. ([db5c8fc](https://github.com/s-hirano-ist/s-private/commit/db5c8fcc6cdf7dcd85458c78cbf873457c055685))


### Bug Fixes

* biome ([8d9c585](https://github.com/s-hirano-ist/s-private/commit/8d9c585bd58b00a90596943519e2b5e3bde0f99a))


### Maintenance

* change minio ([e2e3958](https://github.com/s-hirano-ist/s-private/commit/e2e39583f54fae02951052ba623c6414d54f8edb))
* **deps:** update cloudflare/cloudflared:latest docker digest to 6b599ca ([56488f5](https://github.com/s-hirano-ist/s-private/commit/56488f5b700fa95f2a8f0fec0007d6073dc26fdf))
* **deps:** update dependency @vercel/analytics to v2 ([46d7697](https://github.com/s-hirano-ist/s-private/commit/46d76970834f81d8ba4a478767e8d8617e812a4b))
* **deps:** update dependency @vercel/speed-insights to v2 ([397629b](https://github.com/s-hirano-ist/s-private/commit/397629bb69a7d1b9d3637363f4e5f8b8791c3e99))
* **deps:** update dependency happy-dom to v20 [security] ([a3e3440](https://github.com/s-hirano-ist/s-private/commit/a3e3440381eb37b1d80e2ed5d96210b42524815c))
* **deps:** update dependency happy-dom to v20.0.2 [security] ([3b5e80b](https://github.com/s-hirano-ist/s-private/commit/3b5e80b6c952028206d9fda59e943adfce8df16d))
* **deps:** update dependency memlab to v2 ([07c7094](https://github.com/s-hirano-ist/s-private/commit/07c7094d97a15ab211da64d97af967244a8fe8f2))
* **deps:** update dependency next to v16.1.7 [security] ([889fe5e](https://github.com/s-hirano-ist/s-private/commit/889fe5e590a6ec552648854c3fb7bdbff1cef3c5))
* **deps:** update dependency next to v16.1.7 [security] ([8d15f74](https://github.com/s-hirano-ist/s-private/commit/8d15f74275f223bc7246cecc00ec7c31e531725c))
* **deps:** update github actions ([95c7cd5](https://github.com/s-hirano-ist/s-private/commit/95c7cd50d9f7b4989093b516a14429dcc7f12be2))
* **deps:** update github actions ([373a128](https://github.com/s-hirano-ist/s-private/commit/373a12844f8ae41c3e24a2b68d53ce3192f1904f))
* **deps:** update github actions (major) ([9b59ac7](https://github.com/s-hirano-ist/s-private/commit/9b59ac75ea5a106dd4c7bebd2886f182f1147bd3))
* **deps:** update node.js to v24.14.0 ([9e7fd92](https://github.com/s-hirano-ist/s-private/commit/9e7fd923c3dedd6ee3446d5b45e77153b4baacf5))
* **deps:** update patch ([3a8e027](https://github.com/s-hirano-ist/s-private/commit/3a8e0270f05ad8e85b0e90a58199ff79bf7e04db))
* **deps:** update patch ([e7b1006](https://github.com/s-hirano-ist/s-private/commit/e7b1006c5e5914bbc43c2b1ad3d286be0527f3ea))
* **deps:** update patch ([6c9458c](https://github.com/s-hirano-ist/s-private/commit/6c9458c638fa7c41418b5d7e4a8c24841a3d41f3))
* **deps:** update pnpm to v10.30.3 ([4e6376a](https://github.com/s-hirano-ist/s-private/commit/4e6376a37da41ac094d4bebee4c93709d2a1caa5))
* **deps:** update pnpm to v10.32.1 ([9cee411](https://github.com/s-hirano-ist/s-private/commit/9cee41164975ddb388c664c95fb157c91600a00c))

## [3.0.1](https://github.com/s-hirano-ist/s-private/compare/s-private-v3.0.0...s-private-v3.0.1) (2026-02-28)


### Bug Fixes

* biome warning ([51d16c3](https://github.com/s-hirano-ist/s-private/commit/51d16c397bc8fe0246537ab6dffddb16581e2378))
* knip ([ed89815](https://github.com/s-hirano-ist/s-private/commit/ed89815555977139f3ebc9b18df489e9e7a8929a))
* stryker ([aaa5dd1](https://github.com/s-hirano-ist/s-private/commit/aaa5dd11a88a3af664091365a2bcad2290e2c924))
* vitest mutation test bug ([0bd1b67](https://github.com/s-hirano-ist/s-private/commit/0bd1b67f72613d91a3ccd8d696dbd2d9be454e11))


### Documentation

* add a11y ([ed5f918](https://github.com/s-hirano-ist/s-private/commit/ed5f9188f7a9c16c95d7365a1d2ee9299a271ad2))
* add chaos toolkit ([afa6945](https://github.com/s-hirano-ist/s-private/commit/afa6945f720b5b897afa79e3bab75638e262ed7d))
* add memory leak check ([20ab1f6](https://github.com/s-hirano-ist/s-private/commit/20ab1f61b6b827a9d6207d6895350e609045658f))
* add more tests ([6bf5fcf](https://github.com/s-hirano-ist/s-private/commit/6bf5fcf26534504f199ef23d301d28066fbedc38))
* add mutation test ([a81824a](https://github.com/s-hirano-ist/s-private/commit/a81824a6a790dab998f841f50c82ead03a8a1497))
* add perf wrapper ([ae61037](https://github.com/s-hirano-ist/s-private/commit/ae610376ce1a02a6cb359d602d7e67f43831d856))
* delete release please independent issue ([596c10c](https://github.com/s-hirano-ist/s-private/commit/596c10c34dfe4173139117a2647d62ad0cb626ea))


### Maintenance

* add more to gh ignore ([fb94620](https://github.com/s-hirano-ist/s-private/commit/fb946209a388a4c2cfb7f33e5839ec2f8435a7b7))
* **deps:** update actions/upload-artifact action to v7 ([4d42e99](https://github.com/s-hirano-ist/s-private/commit/4d42e999bd24574dc538667a82bc7eae154e3a45))
* **deps:** update dependency @sentry/nextjs to v10.40.0 ([6bb5b25](https://github.com/s-hirano-ist/s-private/commit/6bb5b250ded6a607987bc103059b8a5ceb13a209))
* **deps:** update dependency @types/jsdom to v28 ([d544109](https://github.com/s-hirano-ist/s-private/commit/d5441091ddd0a64426d13aca72cadebaf7cf324a))
* **deps:** update github actions ([85e5778](https://github.com/s-hirano-ist/s-private/commit/85e5778f07f3ab90d1083fbacba368e4fb018467))
* **deps:** update httpd:2.4.66 docker digest to 96b1e8f ([1cf8092](https://github.com/s-hirano-ist/s-private/commit/1cf809201952432d46f4373f15958bc3a281a805))
* **deps:** update node.js to v24.14.0 ([f3efe77](https://github.com/s-hirano-ist/s-private/commit/f3efe7758d935841df152efd204cf119b45e3538))
* **deps:** update patch ([54b8be6](https://github.com/s-hirano-ist/s-private/commit/54b8be6c9023c3d0aa28dac1591aa5b34b790e6b))
* **deps:** update pnpm to v10.30.2 ([78c1cf5](https://github.com/s-hirano-ist/s-private/commit/78c1cf5fd4d2ccc7ce73c088a9cbf28a792b6751))
* fix biome and knip ([6ed957c](https://github.com/s-hirano-ist/s-private/commit/6ed957cba9b9a896054e646a8d242eb188867c23))

## [3.0.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v2.0.0...s-private-v3.0.0) (2026-02-26)


### ⚠ BREAKING CHANGES

* release please bug fix

### Features

* add allowed origins ([7e52e72](https://github.com/s-hirano-ist/s-private/commit/7e52e724305378b87cbc25ed291bbda45f588dc8))
* add back buttonj ([8792278](https://github.com/s-hirano-ist/s-private/commit/8792278ab3d078c6f7ccccc14d7c7a9489a2cb70))
* add c ompose.yaml ([934e0b4](https://github.com/s-hirano-ist/s-private/commit/934e0b42ed4dfd77714516937fd4f7ce2aaf3260))
* add db migration ([5069509](https://github.com/s-hirano-ist/s-private/commit/5069509624442f812c320b7ab011c34bb0a8fc1c))
* add ingest scripts ([d072827](https://github.com/s-hirano-ist/s-private/commit/d0728270d78d7ba18855e1409fa4c3601ccc1350))
* add ingestion api ([4b5f27f](https://github.com/s-hirano-ist/s-private/commit/4b5f27f1fd3ac2a981a1e9c15fbbece422e090e0))
* add more cool design ([5e6b5ab](https://github.com/s-hirano-ist/s-private/commit/5e6b5ab38909e43ab91678bfe74e03cee421a5d5))
* add more ddd stuff ([e1f9d44](https://github.com/s-hirano-ist/s-private/commit/e1f9d44b23bae103d40d275ca781b5c9492f1a25))
* add more designs to s-ui ([4129520](https://github.com/s-hirano-ist/s-private/commit/41295207103f935d08d3ac4373022d59f3de19b0))
* add more designs to s-ui ([9ea89f9](https://github.com/s-hirano-ist/s-private/commit/9ea89f9b10b29e8033bd91df620d94463b94085a))
* add page divide ([6a579b8](https://github.com/s-hirano-ist/s-private/commit/6a579b800170a8e8fc7837a88b447226b14aa52c))
* add purge option to ingest ([0cff06b](https://github.com/s-hirano-ist/s-private/commit/0cff06b23242c4c545f540a4d95412df4210c305))
* add qdrant search api ([3a4d402](https://github.com/s-hirano-ist/s-private/commit/3a4d4022b6c13a1b1b7e383deaa78e3cb90d8bb6))
* add rag search ([7c9fe7f](https://github.com/s-hirano-ist/s-private/commit/7c9fe7f9c931b4e783b88aff956b2e5475b09fe8))
* add search minio ([1a2046e](https://github.com/s-hirano-ist/s-private/commit/1a2046e1adbac877690e9f4856eb1ad77ed75708))
* add skills ([d44828b](https://github.com/s-hirano-ist/s-private/commit/d44828b761220ffbc6a1d541bda9fe3a04b98ad4))
* add terraform ([2f9dd15](https://github.com/s-hirano-ist/s-private/commit/2f9dd15319f7b08fa85af484b1378e198fd7060b))
* add terraform init ([845d5fe](https://github.com/s-hirano-ist/s-private/commit/845d5fe43070d771f257b4f95e00011a44041912))
* add vps settings for terraform ([a919625](https://github.com/s-hirano-ist/s-private/commit/a919625c8ea4410916998e233a96fd99b8f14ee4))
* change bundler from nodenext to esnext ([9883cdc](https://github.com/s-hirano-ist/s-private/commit/9883cdc3e981b96977b9d11952844d7849fcebb9))
* change bundler from nodenext to esnext ([a7704ce](https://github.com/s-hirano-ist/s-private/commit/a7704ce96f8e8229b5320c5c05a3209dd3b7f08b))
* change embedding model from js to hg ([99bd6a3](https://github.com/s-hirano-ist/s-private/commit/99bd6a3c339f2ab532d061604bf79c3ad0fa80b0))
* change embedding model to e5 large ([7c53129](https://github.com/s-hirano-ist/s-private/commit/7c531299ecafcc7986ca20fb29e7ba7d34ea6673))
* disable prisma accelerate ([1a50e9f](https://github.com/s-hirano-ist/s-private/commit/1a50e9ffd7c668e750231c8a2e00d1662c3110a5))
* disable prisma accelerate ([65802dd](https://github.com/s-hirano-ist/s-private/commit/65802dd4d01e4b4a935336cb02619072462bea6d))
* divide parallel to direct route ([5771177](https://github.com/s-hirano-ist/s-private/commit/57711772a9eb0922ea5993715e0ea6cdae2e7509))
* divide parallel to direct route ([d3aa05d](https://github.com/s-hirano-ist/s-private/commit/d3aa05dad306232d6aeeae8a857f640df535668e))
* enable React Compiler 1.0 ([321e8d1](https://github.com/s-hirano-ist/s-private/commit/321e8d1a24668e8ca612f479b303b16a8d763b45))
* enhance repositories with DTOs for books, images, and notes ([7cc3bb4](https://github.com/s-hirano-ist/s-private/commit/7cc3bb415f0802bea6613025fb9c594c5109843d))
* release please bug fix ([68b6d2b](https://github.com/s-hirano-ist/s-private/commit/68b6d2b1fc280aede1b4815dd9a2e8b1526e79b0))
* **ui:** add Storybook stories for Pagination, Popover, Drawer, Command ([fb291d7](https://github.com/s-hirano-ist/s-private/commit/fb291d7946b964c2e5e985975524349325a495af))
* upgrade nextjs to v16 ([4b79536](https://github.com/s-hirano-ist/s-private/commit/4b79536cc1e79f76c443892222cf0eb68b46d133))
* upgrade nextjs v16 ([46947ef](https://github.com/s-hirano-ist/s-private/commit/46947ef0f4418028a54844da3e87075e044e115f))
* use cf token ([9518108](https://github.com/s-hirano-ist/s-private/commit/9518108fda1a72e9eb46ad62a5d47ee38ec9e895))


### Bug Fixes

* add babel-plugin-react-compiler to knip ignoreDependencies ([f6479d9](https://github.com/s-hirano-ist/s-private/commit/f6479d94971ad8d185f3bb251dd42b995f4703e1))
* add js ([0f323e0](https://github.com/s-hirano-ist/s-private/commit/0f323e060079bc998c5ba8c2e5b487110757e320))
* add more dockerfile settings ([6e8749d](https://github.com/s-hirano-ist/s-private/commit/6e8749d646bfb5a22c8fa16b5b3534ede072b3fa))
* add release please compose.yaml update trigger ([2d9e132](https://github.com/s-hirano-ist/s-private/commit/2d9e13247bae5774dcae7974555a1916bd0a0bc4))
* add unoptimized attribute to NextImage in ImageCard component ([adffc97](https://github.com/s-hirano-ist/s-private/commit/adffc978190dd0e658311709c2f4a0471d260a31))
* add unoptimized attribute to NextImage in ImageCard component ([e6949d3](https://github.com/s-hirano-ist/s-private/commit/e6949d3ed862c2bcfe59d09026f8065094bba0bc))
* articles ([490a013](https://github.com/s-hirano-ist/s-private/commit/490a013bf0d32e3d1ab6649a569250eaa0d749a6))
* bentchmark ci ([a4e9f93](https://github.com/s-hirano-ist/s-private/commit/a4e9f9323ee2d9b817360fa7889b7ef306d99c3e))
* bentchmark ci ([e40f9f7](https://github.com/s-hirano-ist/s-private/commit/e40f9f73799e50dc8aedf19cb80155dea2644a13))
* biome ([79300e0](https://github.com/s-hirano-ist/s-private/commit/79300e07449fb7f90f70206c4e974752d4b3000d))
* biome ([e03f93a](https://github.com/s-hirano-ist/s-private/commit/e03f93aa80a8b2ec01bdc4939d4ef123d3d03908))
* biome ([c6a1d98](https://github.com/s-hirano-ist/s-private/commit/c6a1d982e37524e0a7457c7af811fa8136b03bf3))
* biome ([0726c69](https://github.com/s-hirano-ist/s-private/commit/0726c69568625325073e80882afc0ac880b966df))
* biome ([4d1f56e](https://github.com/s-hirano-ist/s-private/commit/4d1f56e87e2c6c736e24e916a4080870354aa5ae))
* bug of drawer ([b64ec36](https://github.com/s-hirano-ist/s-private/commit/b64ec36026283b53a3d065aeb500697fb3ea66e6))
* build and test ([5edaf82](https://github.com/s-hirano-ist/s-private/commit/5edaf822d53fdf87f899ea94f92ceed6fed9272d))
* button design ([773d4bd](https://github.com/s-hirano-ist/s-private/commit/773d4bdb502f9b77f64727f28201ae55471237a7))
* cache error ([1bf63df](https://github.com/s-hirano-ist/s-private/commit/1bf63dfe266ca9afafa0e00682ba88d2fcdb9532))
* category layer violation ([9bbe31d](https://github.com/s-hirano-ist/s-private/commit/9bbe31d6ddc003fddb513fd9120325a71b4e5665))
* cd and ci of workflows ([3038bcf](https://github.com/s-hirano-ist/s-private/commit/3038bcf778725f386f1bcc1bda5cf2e7ef888cd2))
* cf bug on fetch* use retry ([91a1378](https://github.com/s-hirano-ist/s-private/commit/91a1378f59d7b8ac966e3801d7891cdbfbb3ad00))
* ci and docs ([82ac4e5](https://github.com/s-hirano-ist/s-private/commit/82ac4e523275bd388eaa743ced51def430d2b0b2))
* ci for docker deploy ([3c5a764](https://github.com/s-hirano-ist/s-private/commit/3c5a764ba3813fd2799b0275945057430be2397a))
* ci to run docs build ([d7e0f59](https://github.com/s-hirano-ist/s-private/commit/d7e0f595e96b446c006ea1c95f244ccacc25a3a5))
* compose ([fbc33da](https://github.com/s-hirano-ist/s-private/commit/fbc33da771b27c5c47bc3f59838f0d8b03664844))
* compose.yaml ([680c487](https://github.com/s-hirano-ist/s-private/commit/680c487323c0cc05e59d858eab34c88f2db02a3b))
* correct output directory and improve image download logic ([ed0c19e](https://github.com/s-hirano-ist/s-private/commit/ed0c19ebeca63c41717423aaed52489569b9b6d1))
* correct output directory and improve image download logic ([639b1e3](https://github.com/s-hirano-ist/s-private/commit/639b1e3c39d820572e631f16c73ca298665dd60c))
* ddd event simple implementation ([3766bce](https://github.com/s-hirano-ist/s-private/commit/3766bce08380626088db051482262152755738df))
* ddd issues ([c5b2fd4](https://github.com/s-hirano-ist/s-private/commit/c5b2fd498448de90051cb9dd1a3fb9eb600f8f3d))
* ddd issues and small fixes ([3dd6f3c](https://github.com/s-hirano-ist/s-private/commit/3dd6f3c89424391db13e3a30d8b57c10ac437cd6))
* delete button test ([d084bfc](https://github.com/s-hirano-ist/s-private/commit/d084bfce2081c5f79395dac97bf8c984aa9b85d3))
* delete tags and descriptions on image ([7f9d770](https://github.com/s-hirano-ist/s-private/commit/7f9d770a08a56cbffc977432e996d1fcb9180f4a))
* designs of notes and books ([d4a74d7](https://github.com/s-hirano-ist/s-private/commit/d4a74d77a1d2b944a47671eaeb943b0896c6a2ea))
* designs of notes and books ([5c8aa79](https://github.com/s-hirano-ist/s-private/commit/5c8aa7996ae8e34539b1e603fcb666b49933e5ea))
* docker builds ([865b0c3](https://github.com/s-hirano-ist/s-private/commit/865b0c3e79141df17a3acfd9711488fa4609bf27))
* docker file and ci build ([3329790](https://github.com/s-hirano-ist/s-private/commit/332979074a5ecd2645c1cc29cfa11dd3f6070737))
* docker file build ([2c0c59f](https://github.com/s-hirano-ist/s-private/commit/2c0c59f21fc0cf925b2ea533411a9767fcaebb7d))
* dockerfile ([9b6b3dc](https://github.com/s-hirano-ist/s-private/commit/9b6b3dc13ee6fcc8845f901384077f09676a6a48))
* docs build ([9ec284c](https://github.com/s-hirano-ist/s-private/commit/9ec284c92d3cf7f3a1bb185c25dcaa67dd940bd0))
* docs build ([2e35cfd](https://github.com/s-hirano-ist/s-private/commit/2e35cfda128f2d1c77a75a594ff9faebc1930fe5))
* domain fileds ([9e69874](https://github.com/s-hirano-ist/s-private/commit/9e69874b3449afd83b50bbef11eb90014a54d5a6))
* embedding model ([c6c8ae8](https://github.com/s-hirano-ist/s-private/commit/c6c8ae85e759e40cd4a62206900e0dbdc29d257f))
* embedding model bug ([2a7d2da](https://github.com/s-hirano-ist/s-private/commit/2a7d2dabd67bc4f1405977357ed95eb5903c6834))
* embedding model bug ([8da2a6d](https://github.com/s-hirano-ist/s-private/commit/8da2a6d985b2b97d1dba20d6957d5b0d397e0b23))
* embedding model error ([2c6e6f5](https://github.com/s-hirano-ist/s-private/commit/2c6e6f59f1fa18b4ae20ed5feb61e1f31d98510c))
* entity ([cea549a](https://github.com/s-hirano-ist/s-private/commit/cea549a8c0db621f162fcc8a138f7a47152f8a4e))
* env checks ([55ea69e](https://github.com/s-hirano-ist/s-private/commit/55ea69e5ab4c9c2ef02b429f08fc87080c69711c))
* env checks ([c2e3df5](https://github.com/s-hirano-ist/s-private/commit/c2e3df5ccbc95d63ebc4cddd49b52e5d97601a52))
* fetch books ([c31908c](https://github.com/s-hirano-ist/s-private/commit/c31908c353f290f5357993f755355bb62432d2c7))
* fetch books ([4f91178](https://github.com/s-hirano-ist/s-private/commit/4f911780c1854e13840dc520637d12d21b8fe7fb))
* image create event ([11fdc76](https://github.com/s-hirano-ist/s-private/commit/11fdc7604748e9a33b146d6ce76e8ea3f9224df8))
* image ddd issue and tag issue ([8d16478](https://github.com/s-hirano-ist/s-private/commit/8d1647880bc2a7b25121f01668cddb6776c60ca1))
* import of css ([ea18088](https://github.com/s-hirano-ist/s-private/commit/ea18088a4d340012676b0b99885a8aff3f0ca3ab))
* issues ([54e20a4](https://github.com/s-hirano-ist/s-private/commit/54e20a4b5dce82981cf5ef6c739a3a4fb7c3d31c))
* knip ([607f6e3](https://github.com/s-hirano-ist/s-private/commit/607f6e345dfd943bb65252b6e7071c6bfe80aff2))
* knip ([69fd056](https://github.com/s-hirano-ist/s-private/commit/69fd0560b9e04a64ab13229f1f236564f54e6fa9))
* knip ([e95615a](https://github.com/s-hirano-ist/s-private/commit/e95615ab557f7ba96c22615b0a5eee2a4b307529))
* loading error ([38d3795](https://github.com/s-hirano-ist/s-private/commit/38d37951c4c7ffc75d8521ac346e9926efbd2fa0))
* middleware to proxy ([bd1ba23](https://github.com/s-hirano-ist/s-private/commit/bd1ba23c07b7588fc7203fc6daa07d5ec1c9316c))
* minio storage ([c596aac](https://github.com/s-hirano-ist/s-private/commit/c596aac94ccc5bcddfa8c5932245c24e7d7c2151))
* move delete ID validation from core to server action layer ([1392e04](https://github.com/s-hirano-ist/s-private/commit/1392e040de4b3db65ff9b881f75098fe22364b55))
* next analyze ([dca1f7d](https://github.com/s-hirano-ist/s-private/commit/dca1f7da7f8e52d2603214a8b39179f63625f8f6))
* next.config for search ([6d22d4e](https://github.com/s-hirano-ist/s-private/commit/6d22d4e3c5384081ea977bc104b2f2e5f5f7c719))
* next.config for search ([912bca9](https://github.com/s-hirano-ist/s-private/commit/912bca9833d15aaa9c61ee3ec661cb19979c771f))
* nextconfig ([4821cc7](https://github.com/s-hirano-ist/s-private/commit/4821cc793f8b8d9c886e8af597545d8d13b64318))
* nextjs build ([e19c962](https://github.com/s-hirano-ist/s-private/commit/e19c96222a7de53f2817770f38afcd98803c96f9))
* nextjs build ([e0be9d7](https://github.com/s-hirano-ist/s-private/commit/e0be9d748728d1d6da47e47af7fe703ec008ee1b))
* no need helper ([598c0b0](https://github.com/s-hirano-ist/s-private/commit/598c0b0577e977145e84a39540f43ee1744d40cc))
* og url validation ([31d4d63](https://github.com/s-hirano-ist/s-private/commit/31d4d638e7999166455c92e6af2257dd0e8b98cc))
* **parallel-routes:** return null instead of notFound in default.tsx ([6e38757](https://github.com/s-hirano-ist/s-private/commit/6e38757c20a6ef748ba3346a822757ab8fa01334))
* qdrant search features ([ef7ba19](https://github.com/s-hirano-ist/s-private/commit/ef7ba190d8073f1ce8cdbbf84c2c4017da65df60))
* qdrant search features ([4440627](https://github.com/s-hirano-ist/s-private/commit/444062709e99fbe7f6489ebd74fbcee4de68707c))
* query return coding pattern ([58c85c9](https://github.com/s-hirano-ist/s-private/commit/58c85c97cd98c88865a4c081e8822ff75a04b66e))
* rag style ([47303bd](https://github.com/s-hirano-ist/s-private/commit/47303bdf6a19e69731e94115cdba8685bf231d4d))
* READMEのビルドステータスバッジを修正（cd.yaml→ci.yaml） ([1781a2c](https://github.com/s-hirano-ist/s-private/commit/1781a2ca169867c09441a94e797ae31f88d765bb))
* release please and search api ([16e11fa](https://github.com/s-hirano-ist/s-private/commit/16e11fa1db911a6e8a29d6317b01cc00c7de8efb))
* remove tsc-esm-fix and use .js extension imports directly ([b25dd35](https://github.com/s-hirano-ist/s-private/commit/b25dd3515a7110a24a93f7d05402abd89808c828))
* remove tsc-esm-fix and use .ts imports with rewriteRelativeImportExtensions ([619f159](https://github.com/s-hirano-ist/s-private/commit/619f1591e731f5cd2d578b3a9d99a85e7a91858b))
* search bug ([0478ece](https://github.com/s-hirano-ist/s-private/commit/0478ece9303141988ee2c129fb9f69e0b33167a5))
* search bugs ([151995e](https://github.com/s-hirano-ist/s-private/commit/151995e876ceefba6218b14a9e836e258c5266c4))
* search card reredner ([6c8f12b](https://github.com/s-hirano-ist/s-private/commit/6c8f12b19891b4246f43163b43814d20a462d835))
* select multi lingual ([b833bde](https://github.com/s-hirano-ist/s-private/commit/b833bde5d58a87008aabe9ddb2d3f803c9f4c671))
* skip existing Markdown files during export and improve logging ([6d67e69](https://github.com/s-hirano-ist/s-private/commit/6d67e6972934e0f48d233617986c5c3f9d0d65bd))
* skip existing Markdown files during export and improve logging ([db69ef0](https://github.com/s-hirano-ist/s-private/commit/db69ef05a0dfc23c4cedb8a94237e3ceff3dd82e))
* small settings ([89c00c8](https://github.com/s-hirano-ist/s-private/commit/89c00c89441a656b888352a11dd500cff38f6b38))
* small settings on ingest ([7284ba2](https://github.com/s-hirano-ist/s-private/commit/7284ba247937c78c46a59a9c0e97903bdf928864))
* storage books ([0663738](https://github.com/s-hirano-ist/s-private/commit/0663738a3bedebf191659740404c3b0858a231e4))
* storybook ([1e23636](https://github.com/s-hirano-ist/s-private/commit/1e2363696936ade72342c0ad4b71d7231306bc81))
* storybook run test ([aa66810](https://github.com/s-hirano-ist/s-private/commit/aa66810dcb615996d3904fe4f9e4c62c4b35ea2b))
* tab change ([a896fc0](https://github.com/s-hirano-ist/s-private/commit/a896fc0cc7a957855b93a9917d16449bec93074b))
* tests ([8b71afa](https://github.com/s-hirano-ist/s-private/commit/8b71afa4afae41d20e3596a173b935eabd4bcaaf))
* tests ([da0d1d2](https://github.com/s-hirano-ist/s-private/commit/da0d1d20594a34f9b020f80a7816cfb5c8df4301))
* tests ([1b3d004](https://github.com/s-hirano-ist/s-private/commit/1b3d0043c4eed32687e857a2256723c576676761))
* tests ([4841022](https://github.com/s-hirano-ist/s-private/commit/48410229e89b7c62e374ac3e605258b859a73a43))
* tests ([5e99ead](https://github.com/s-hirano-ist/s-private/commit/5e99ead72b69d83d00030e2cb1fc4198783e4a95))
* tests ([b60e042](https://github.com/s-hirano-ist/s-private/commit/b60e04275ac2efc24d02acd3dbbe669cd0643886))
* tests ([9ffeeea](https://github.com/s-hirano-ist/s-private/commit/9ffeeea1defffc8d1668c2d1d8bb5d3c2cea62c4))
* token ([f70ce76](https://github.com/s-hirano-ist/s-private/commit/f70ce760fb510138dda80963465f3e2776357d70))
* transaction error ([5ea7c6e](https://github.com/s-hirano-ist/s-private/commit/5ea7c6e2d7f5efca605c88d57797c4824f37b2b4))
* tsconfig of scripts ([ee1da0c](https://github.com/s-hirano-ist/s-private/commit/ee1da0c68a8884555220cfe94432a3a2ab920c9f))
* update raw article bug on shift-jis ([514a82b](https://github.com/s-hirano-ist/s-private/commit/514a82b164027f34caffbfc8765fe07e9c14f94f))
* vaul to baseui ([1efaef4](https://github.com/s-hirano-ist/s-private/commit/1efaef4a6dd88cd2855880ea29ffa13a1c6cb98a))


### Documentation

* add cache documents ([e3c6616](https://github.com/s-hirano-ist/s-private/commit/e3c66162b0e028ff87596f6c455a76f756a327ef))
* add ddd and review skills and issues ([e9af323](https://github.com/s-hirano-ist/s-private/commit/e9af3234eb57b9c5e900c49dca09428e7b1cbc04))
* add dev style words to readme ([28fb4e4](https://github.com/s-hirano-ist/s-private/commit/28fb4e452663996ffe451387c7de3cea045c94af))
* add env.sample for embedding models ([4a64525](https://github.com/s-hirano-ist/s-private/commit/4a645250cfab7a3352b95584465ad9f1e45dc5a9))
* add issue description ([bfb1de0](https://github.com/s-hirano-ist/s-private/commit/bfb1de0b2aff331ecabbfa54e91f4d709af39539))
* add issues ([d91a7e9](https://github.com/s-hirano-ist/s-private/commit/d91a7e9f8abfaf4994d133b18a9740887e71883b))
* add issues ([37fd4cf](https://github.com/s-hirano-ist/s-private/commit/37fd4cfed5287c7511113dd4644ec19bb72c8438))
* add issues ([3227f75](https://github.com/s-hirano-ist/s-private/commit/3227f75be4bb46bedcfd245075650912d067cfea))
* add issues ([debc07d](https://github.com/s-hirano-ist/s-private/commit/debc07d881a392655526e90125e9ffcd3c2c98f0))
* add issues ([6245278](https://github.com/s-hirano-ist/s-private/commit/62452786d19432de73a61bb770b5f138daddaf82))
* add issues ([7d8bfe2](https://github.com/s-hirano-ist/s-private/commit/7d8bfe2579d6b23206e91aacf74b3b69f5789754))
* add issues ([936b8c4](https://github.com/s-hirano-ist/s-private/commit/936b8c4be394588eb20e6756973339c37c712366))
* add more docs ([ba091cc](https://github.com/s-hirano-ist/s-private/commit/ba091cc1c183aa2d5885fc9ccfe536985b3af5f7))
* add more issues ([75c8180](https://github.com/s-hirano-ist/s-private/commit/75c818066b0a72178255774a684fe27a155963f1))
* add more tests ([0e30551](https://github.com/s-hirano-ist/s-private/commit/0e30551b59a3dbc42f395bf069d90fd1d5e333e8))
* add more tests ([10ff0de](https://github.com/s-hirano-ist/s-private/commit/10ff0dee2bd101e30247da3580909c4c1f929721))
* add more tests ([47f9df4](https://github.com/s-hirano-ist/s-private/commit/47f9df4615c2a3846be34ae9726e7eb6ad489720))
* add more tests ([e5167b2](https://github.com/s-hirano-ist/s-private/commit/e5167b20de6e31db29416560754e078a5fec714c))
* add more tests ([818643c](https://github.com/s-hirano-ist/s-private/commit/818643c85d5425a930d5c2754610f2cdd4bef2b0))
* add release please issue ([bc32e91](https://github.com/s-hirano-ist/s-private/commit/bc32e91c2e1675c03a9bd8e7883251f5e554088e))
* add review issues ([2b8b7d8](https://github.com/s-hirano-ist/s-private/commit/2b8b7d8476f388ed77c7b4cd0ac50b67dc38fdc5))
* add review skill ([260a008](https://github.com/s-hirano-ist/s-private/commit/260a0089e2e83fc4fa9fc9c0d5142c2ef59d5b4d))
* add sample prompts ([fcbbb7b](https://github.com/s-hirano-ist/s-private/commit/fcbbb7bee5b0ee821fa2e8044b80edeee16ba5ca))
* **articles:** add unit tests for CategoryService ([f210411](https://github.com/s-hirano-ist/s-private/commit/f210411fd5b6dd5709bbbc0eddf3370173d87e03))
* **articles:** add unit tests for CategoryService ([7792e78](https://github.com/s-hirano-ist/s-private/commit/7792e7800bcdb0d1f8be1f30ffa2e916ae6d8858))
* delete issue ([c2a494c](https://github.com/s-hirano-ist/s-private/commit/c2a494cd4b8bc5b547998d2381a41f046b1dc944))
* delete issues ([bcfac8b](https://github.com/s-hirano-ist/s-private/commit/bcfac8b8959289149357e872b787fa6c03d5a336))
* delete perf docs ([de792c5](https://github.com/s-hirano-ist/s-private/commit/de792c550f440c53f138cf96d90a06636d1b802f))
* fix ddd description ([34ed7cc](https://github.com/s-hirano-ist/s-private/commit/34ed7ccf623dc83785ca85429b27bc17c8461ae4))
* fix ddd description ([db25ee0](https://github.com/s-hirano-ist/s-private/commit/db25ee08cc08dd289dbdd0b12d08365598a44959))
* fix issue ([3b9f0d7](https://github.com/s-hirano-ist/s-private/commit/3b9f0d7dd161f414fc21c9ab4a05df923cf93596))
* fix issue workflow to run pnpm check:fix ([e5e58f3](https://github.com/s-hirano-ist/s-private/commit/e5e58f367a8e2365b5c53bb1690d4c7dfdd721d7))
* fix issues ([70c0100](https://github.com/s-hirano-ist/s-private/commit/70c0100424da9a424d7fdac14cfc2e84c80b7dc2))
* fix skills ([f9f1fce](https://github.com/s-hirano-ist/s-private/commit/f9f1fce279a67c65868e549a1c1ca876973a6f14))
* fix tests ([3163697](https://github.com/s-hirano-ist/s-private/commit/316369701050974480bf5702ac57f787e1aa4cde))
* fix tests ([a58a470](https://github.com/s-hirano-ist/s-private/commit/a58a4703f208d2703f8bb574b598a322ab1f4a19))
* **FormDropdownInput:** document state management pattern rationale ([d6de419](https://github.com/s-hirano-ist/s-private/commit/d6de4191f9226861d0ea43e69b80aaa3e9a42cc2))
* more issues ([4baf0b9](https://github.com/s-hirano-ist/s-private/commit/4baf0b9e14dca86fd8b894a7ef226f0317661e2d))
* refactor ([6e19a7a](https://github.com/s-hirano-ist/s-private/commit/6e19a7aeeb8ba5d53bae3b530c3881366dde91b4))
* refactor use play functions ([efccfb4](https://github.com/s-hirano-ist/s-private/commit/efccfb4f45362a4fca3b5b19ab29c29b28f44d42))
* refactor use play functions ([a89214b](https://github.com/s-hirano-ist/s-private/commit/a89214b739e85dde794f164d816b3ab2f12bbcc0))
* remove docs build warning ([52efac2](https://github.com/s-hirano-ist/s-private/commit/52efac27c1547df02ac8c976cd98cc5e3b0ae069))
* update ([51dccba](https://github.com/s-hirano-ist/s-private/commit/51dccbae814130d155d13732528deab29b3c8d40))
* update ([b0bd6d1](https://github.com/s-hirano-ist/s-private/commit/b0bd6d1f5bfe0b8b66ad0f8c8e6715da4cc76a02))
* update arch docs ([e3b9d95](https://github.com/s-hirano-ist/s-private/commit/e3b9d9566621feb327e84840bdbd00b5e978d184))
* update architecture ([38f407d](https://github.com/s-hirano-ist/s-private/commit/38f407dcec91591c798f4c8b8152eae98e3f48e8))
* update batch query to use transactions ([c28c2fa](https://github.com/s-hirano-ist/s-private/commit/c28c2fa04f7c31a0ae8782e86c8c3e43767e050d))
* update entity docs ([1a51994](https://github.com/s-hirano-ist/s-private/commit/1a51994f72c947d1946c0577ac7aa4ff2e1e10e2))
* update envs ([35688f3](https://github.com/s-hirano-ist/s-private/commit/35688f3bd32dd5b9eed73168ca03f2a739a84317))
* update issues ([c114c12](https://github.com/s-hirano-ist/s-private/commit/c114c12dedc02a5b6d3cfb9ad11382ae5d4000a3))


### Maintenance

* a11y ([9981599](https://github.com/s-hirano-ist/s-private/commit/9981599f0d96792fd92fb1e4dab2604a38be5018))
* add analyze skill ([825731c](https://github.com/s-hirano-ist/s-private/commit/825731cc8672b6762a6a768a5b1e5550ddd173b9))
* add analyze skill ([6656614](https://github.com/s-hirano-ist/s-private/commit/6656614154590b25ad9bc48b3422c304c6f50c8d))
* add browser settings ([a11d20f](https://github.com/s-hirano-ist/s-private/commit/a11d20f7c988aa3a4c2ab9a1344a095fad178777))
* add compose for qdrant ([0117bc5](https://github.com/s-hirano-ist/s-private/commit/0117bc567eccb1baead94ab43c777cd10540e159))
* add compose for qdrant ([71b6087](https://github.com/s-hirano-ist/s-private/commit/71b6087441eaa85b9f4605df82f9cf344f62125b))
* add content-visibility CSS optimization for lists ([7574915](https://github.com/s-hirano-ist/s-private/commit/7574915ebdca882cf08995925f7a01fa9f3fab3d))
* add dbdocs ([f5522e7](https://github.com/s-hirano-ist/s-private/commit/f5522e701a58c5bc9f4f0c7428f9a478629cea3e))
* add dbdocs ([68aebc2](https://github.com/s-hirano-ist/s-private/commit/68aebc24adede1c6496efccd0bc92c25fac5ec18))
* add docs ([1611c08](https://github.com/s-hirano-ist/s-private/commit/1611c08db989a8a0f06d3d3ad04bf75b9d569e7b))
* add docs ([f8d8580](https://github.com/s-hirano-ist/s-private/commit/f8d85802ca1ddd8d2e989e15b407023a4659e61b))
* add embedding api issue ([30affbb](https://github.com/s-hirano-ist/s-private/commit/30affbb5b79c9ad6a756f7f0065b3fe14f39bebf))
* add files ([02b2de6](https://github.com/s-hirano-ist/s-private/commit/02b2de6affffbe7e669f70364cd03a516a59fe30))
* add font opt and .... ([c4983f3](https://github.com/s-hirano-ist/s-private/commit/c4983f305445bd1a85681438086fe35c25d0c735))
* add issues ([f46e6f9](https://github.com/s-hirano-ist/s-private/commit/f46e6f9d2db8e2c1ed12d92cfbb5db5f1fd56055))
* add issues ([f669224](https://github.com/s-hirano-ist/s-private/commit/f6692247aa2e9e367c1e63b02dbf7a6aba5a508c))
* add issues ([86a3b7a](https://github.com/s-hirano-ist/s-private/commit/86a3b7a39f6bd336a624c644abe535c5d06f909c))
* add issues ([0a8f3c5](https://github.com/s-hirano-ist/s-private/commit/0a8f3c5d5648dfb58cc9d15947ab8b09fd562368))
* add more issues ([7e57d4d](https://github.com/s-hirano-ist/s-private/commit/7e57d4d7d0d73b1b9238aab813a867a7d9e867bf))
* add more perf ([74a59cf](https://github.com/s-hirano-ist/s-private/commit/74a59cfd423eb422c64b15bbf20717ecb4dd32a4))
* add more perf settings ([a91ddfd](https://github.com/s-hirano-ist/s-private/commit/a91ddfdd98594c68da11bbac3130396c277c4126))
* add more tests ([a5e4185](https://github.com/s-hirano-ist/s-private/commit/a5e4185395f71e249e50ad14395fa715bcc17b5a))
* add reviewer to update reports pull request ([48fc68e](https://github.com/s-hirano-ist/s-private/commit/48fc68e6269a392aa6c01f2139e02edebbe00a20))
* add skills ([af9df12](https://github.com/s-hirano-ist/s-private/commit/af9df1251a6b77c30006ee0cd5be42b235243eb8))
* add statusline on claude code ([b1bce8e](https://github.com/s-hirano-ist/s-private/commit/b1bce8e5c536a623b483b0def5dde2e0d40f00eb))
* add stotybook a11y settings ([1450ca7](https://github.com/s-hirano-ist/s-private/commit/1450ca707fd4c0d49629f275dc770aa4e0cbd00f))
* add terraform for vps ([71a7e0a](https://github.com/s-hirano-ist/s-private/commit/71a7e0acb7360de64aa3a3e3f9c2b4285df40a26))
* add tsc-esm-fix ([8cc1707](https://github.com/s-hirano-ist/s-private/commit/8cc17078543bb70f19785d55063932d78659be49))
* add vitest bentch ([e06efa2](https://github.com/s-hirano-ist/s-private/commit/e06efa2a4f5b20b6f2a117812660690999ba11fe))
* add vitest bentch and autodeploy ([7ba4138](https://github.com/s-hirano-ist/s-private/commit/7ba413841a0af46945fa1833d71fd223270cda13))
* apply biome formatting ([ab28377](https://github.com/s-hirano-ist/s-private/commit/ab28377af7da04bde15b81987eff4d2df22dd017))
* architecture ([3c84a25](https://github.com/s-hirano-ist/s-private/commit/3c84a254d63e1324ece0502ec2c775510789e36a))
* **BaseCardStack:** improve render props with typed object parameter ([271e00a](https://github.com/s-hirano-ist/s-private/commit/271e00aaae97cb839e14a46a547753d2e4a13460))
* **BaseCardStackWrapper:** use children-as-function pattern ([bc898cd](https://github.com/s-hirano-ist/s-private/commit/bc898cde8bce3fcb849d60e7c248c9922609e482))
* books entity ([8a2d61a](https://github.com/s-hirano-ist/s-private/commit/8a2d61a673b350727f542d9a77db68cc4065b99e))
* books repository ([735b68e](https://github.com/s-hirano-ist/s-private/commit/735b68e4e7e1924fdfc3f85669b99014b76ba7ab))
* books service ([a1906ef](https://github.com/s-hirano-ist/s-private/commit/a1906ef05635741652e495c3536f3643ab8ee4fc))
* **books:** parallelize image upload operations ([52e4220](https://github.com/s-hirano-ist/s-private/commit/52e4220a6406402c96462a388c5cb21d126f0092))
* branded types ([ea23301](https://github.com/s-hirano-ist/s-private/commit/ea23301a1156e3f732f99f9f4fdd977aa3454b06))
* **Button:** migrate from forwardRef to React 19 ref prop ([5ec03ee](https://github.com/s-hirano-ist/s-private/commit/5ec03eec0c8ba442bf6711f0f7a7260b3d21b97a))
* cache tag ([62178e0](https://github.com/s-hirano-ist/s-private/commit/62178e06f925907885862d21cae2ae4f22a4c07d))
* **Card:** migrate all Card components from forwardRef to React 19 pattern ([f97f0c9](https://github.com/s-hirano-ist/s-private/commit/f97f0c9c1c328936dd346a9fcd578423aa46f67b))
* cast ([9391cc6](https://github.com/s-hirano-ist/s-private/commit/9391cc6b1f67dfb8200462109456918bdddfa569))
* category name ([d5527d2](https://github.com/s-hirano-ist/s-private/commit/d5527d2e35e8bcc05dc9912f6f7b4f16c60adc77))
* change Biome noExplicitAny rule from off to warn ([6f51b7d](https://github.com/s-hirano-ist/s-private/commit/6f51b7d27513d7b0eea9aab081bdcc50e339a988))
* cleanup import types and delete resolved issue files ([15f8b07](https://github.com/s-hirano-ist/s-private/commit/15f8b0766ac5b4f7b56721bf16225c55ea602f53))
* common to kernel ([2e17e05](https://github.com/s-hirano-ist/s-private/commit/2e17e053f4eda3d30d0cab886dceeab649793ca4))
* ddd coding pattern ([050da5c](https://github.com/s-hirano-ist/s-private/commit/050da5cd6c820964f7127cd6d6f20fe8225f00bc))
* ddd on revalidate paths ([b328dde](https://github.com/s-hirano-ist/s-private/commit/b328dde48310a8a653a13f63980865c561d43b05))
* DDD原則からの逸脱に関するドキュメントを作成し、状態遷移ルールの分散を削除 ([d834c43](https://github.com/s-hirano-ist/s-private/commit/d834c4374888af6d0347399edfdb7b58b98ba709))
* DDD原則からの逸脱に関するドキュメントを追加し、設計判断と理由を明確化 ([fc2992d](https://github.com/s-hirano-ist/s-private/commit/fc2992d04be387cf2fa7623ca3856a8ae8cf1f07))
* delete ingest db ([08e08f9](https://github.com/s-hirano-ist/s-private/commit/08e08f96282e07490899d30c029ee7ce99098e33))
* delete reviewers ([c58e32c](https://github.com/s-hirano-ist/s-private/commit/c58e32c025285ae146707cf6b55d52511934fddc))
* delete sentry heavy settings ([513f967](https://github.com/s-hirano-ist/s-private/commit/513f967dc996d1a0ca0f728d7f0d2bb82f143ee2))
* **DeleteButtonWithModal:** use reducer for explicit state machine ([d1fcd6e](https://github.com/s-hirano-ist/s-private/commit/d1fcd6e761e765434c66085d6de9781769541062))
* **deps:** lock file maintenance ([a915f42](https://github.com/s-hirano-ist/s-private/commit/a915f42a460cca7afe0ea11c5bf9c5b9ae7c0b6d))
* **deps:** lock file maintenance ([5111f35](https://github.com/s-hirano-ist/s-private/commit/5111f351875834b8ac6ff004df2dc6cb562c9a10))
* **deps:** lock file maintenance ([8d01f20](https://github.com/s-hirano-ist/s-private/commit/8d01f20ff74b237cbca17b2c4f9d615a03e664c1))
* **deps:** lock file maintenance ([cc09437](https://github.com/s-hirano-ist/s-private/commit/cc094376c19b7705951fc34947de218eea4a3910))
* **deps:** lock file maintenance ([f0e7a41](https://github.com/s-hirano-ist/s-private/commit/f0e7a41c779f7848672d26e318694041ffef5f46))
* **deps:** lock file maintenance ([e9f47b7](https://github.com/s-hirano-ist/s-private/commit/e9f47b79a0446bdf4f5d384140296bb7bcb2204b))
* **deps:** pin dependencies ([76c5bc8](https://github.com/s-hirano-ist/s-private/commit/76c5bc802e63335149a4441daad2692cc78bbbf2))
* **deps:** pin ghcr.io/huggingface/text-embeddings-inference docker tag to 16230cd ([e7b35d3](https://github.com/s-hirano-ist/s-private/commit/e7b35d36b25d1221cae191e842fd3306a1d80881))
* **deps:** pin ghcr.io/huggingface/text-embeddings-inference docker tag to 16230cd ([def52f4](https://github.com/s-hirano-ist/s-private/commit/def52f47d7348ed5ac18b7c51c8f6bf840408406))
* **deps:** update actions/checkout digest to de0fac2 ([f8c8404](https://github.com/s-hirano-ist/s-private/commit/f8c8404b8adaf79af05785f6fe74e3c34fa60370))
* **deps:** update dependency @chromatic-com/storybook to v5 ([4ef05c7](https://github.com/s-hirano-ist/s-private/commit/4ef05c7d9725baa922d4692451c0a6381ca1a024))
* **deps:** update dependency @chromatic-com/storybook to v5 ([96fb172](https://github.com/s-hirano-ist/s-private/commit/96fb172f906f1e241b896af2a46a154150b32021))
* **deps:** update dependency @next/bundle-analyzer to v16 ([b583c5d](https://github.com/s-hirano-ist/s-private/commit/b583c5deeff26621675d67bef52993a2c33916ea))
* **deps:** update dependency @next/bundle-analyzer to v16 ([8fae205](https://github.com/s-hirano-ist/s-private/commit/8fae205a9e101a36ac0e7191550588ee21ba1efb))
* **deps:** update dependency @sentry/nextjs to v10.38.0 ([6120ba1](https://github.com/s-hirano-ist/s-private/commit/6120ba1179075d484899519db3d77764516b574d))
* **deps:** update dependency dotenv to v17 ([589f893](https://github.com/s-hirano-ist/s-private/commit/589f893b98b5074f09431936ab62d8064de0d102))
* **deps:** update dependency hono to v4.11.10 [security] ([8d6fb64](https://github.com/s-hirano-ist/s-private/commit/8d6fb64aca401aed8be5539890cc658032a2c6b4))
* **deps:** update dependency hono to v4.11.10 [security] ([9778bf4](https://github.com/s-hirano-ist/s-private/commit/9778bf49a59febbf8973548be7b10c302264f695))
* **deps:** update dependency hono to v4.11.7 [security] ([29bd180](https://github.com/s-hirano-ist/s-private/commit/29bd18037b921734e9819d387625e07a0ff18499))
* **deps:** update dependency jsdom to v28 ([923c74f](https://github.com/s-hirano-ist/s-private/commit/923c74f9546a85ee79b0efa6e95757fc74bd8085))
* **deps:** update dependency knip to v5.79.0 ([d8577ae](https://github.com/s-hirano-ist/s-private/commit/d8577ae0a4eb00bdf92fe818d85db25a2bb21b0d))
* **deps:** update dependency knip to v5.83.1 ([87abe22](https://github.com/s-hirano-ist/s-private/commit/87abe22f1f21af3f7629d87fea80c5ae1bcc7d2d))
* **deps:** update dependency next to v15.5.10 [security] ([bd5ef59](https://github.com/s-hirano-ist/s-private/commit/bd5ef5986a59937ec22de0f38b941897b28c7bcf))
* **deps:** update dependency next to v15.5.10 [security] ([2472a6a](https://github.com/s-hirano-ist/s-private/commit/2472a6a5eabd8f4695eb01fb3ce5c216c0fd2118))
* **deps:** update dependency next-intl to v4.8.0 ([f213849](https://github.com/s-hirano-ist/s-private/commit/f2138494d443a537d9fe530ca914de4eccad8bac))
* **deps:** update dependency next-intl to v4.8.0 ([4097b47](https://github.com/s-hirano-ist/s-private/commit/4097b47aa02e4975a5a8dfdf6367e74248c884b2))
* **deps:** update github actions ([40b846a](https://github.com/s-hirano-ist/s-private/commit/40b846a42fafd00d9f35b24c9c52043b1b38aa29))
* **deps:** update github actions ([0392f35](https://github.com/s-hirano-ist/s-private/commit/0392f35f6bdd9f4cd056f177ecd16461aa40429e))
* **deps:** update github actions ([75de3dd](https://github.com/s-hirano-ist/s-private/commit/75de3dd423cf12a8990a2d5f2ceb3ef808e1061b))
* **deps:** update github actions ([a5561a5](https://github.com/s-hirano-ist/s-private/commit/a5561a5be8a3ebff1343e91f1b0c52d8b18009cd))
* **deps:** update httpd:2.4.66 docker digest to b89c19a ([7107076](https://github.com/s-hirano-ist/s-private/commit/7107076ec0b9f2baa7bb841e5268081661839bfe))
* **deps:** update httpd:2.4.66 docker digest to dd17859 ([e099155](https://github.com/s-hirano-ist/s-private/commit/e099155e40b005e57c1027660e58dac43a13a1b5))
* **deps:** update httpd:2.4.66 docker digest to e19cdd6 ([f297183](https://github.com/s-hirano-ist/s-private/commit/f29718384fa8dc3e52dfb30928988c78904af7bd))
* **deps:** update minor ([2c92730](https://github.com/s-hirano-ist/s-private/commit/2c92730f624c67f76e038c5bbc633ce9ac6b1960))
* **deps:** update minor ([71ecdd7](https://github.com/s-hirano-ist/s-private/commit/71ecdd773c778fbcd2e78e5c433a0182095ae9a7))
* **deps:** update minor ([5de01e5](https://github.com/s-hirano-ist/s-private/commit/5de01e581bc6d0fd3faebf79c608c389d1a93ce5))
* **deps:** update minor ([9bb46de](https://github.com/s-hirano-ist/s-private/commit/9bb46debb94d97101d054698ceb421183e6275c9))
* **deps:** update minor ([0e78a8a](https://github.com/s-hirano-ist/s-private/commit/0e78a8a4944cc371a25cfe8f0b3be2ef93f5232b))
* **deps:** update minor ([13d3547](https://github.com/s-hirano-ist/s-private/commit/13d35473c047d5c1f46f03d065670aa9f8ff6ef4))
* **deps:** update node.js to 4660b1c ([033c393](https://github.com/s-hirano-ist/s-private/commit/033c3936aaaf4b8cb6513ae05afbe362671f8547))
* **deps:** update node.js to 7326fb2 ([fe07757](https://github.com/s-hirano-ist/s-private/commit/fe07757fe6bdea7e877bec32784e485ff2795905))
* **deps:** update node.js to b83af04 ([e595a75](https://github.com/s-hirano-ist/s-private/commit/e595a75eea2ae7eeccf0c9a67c3b84956e61e995))
* **deps:** update node.js to v24.13.0 ([0de9443](https://github.com/s-hirano-ist/s-private/commit/0de9443758f74a4ccc0e77ba998983d08b939276))
* **deps:** update node.js to v24.13.0 ([bd21320](https://github.com/s-hirano-ist/s-private/commit/bd213207e7d241e9b5c6dcf1333fbe27632a4bf1))
* **deps:** update node.js to v24.13.1 ([3157cce](https://github.com/s-hirano-ist/s-private/commit/3157cce8ceb1e1fd77791263dd90ed26368a9145))
* **deps:** update patch ([f4e9e6a](https://github.com/s-hirano-ist/s-private/commit/f4e9e6a3b7d6fc6e098f8df80da9c819f11eb686))
* **deps:** update patch ([140fb32](https://github.com/s-hirano-ist/s-private/commit/140fb324ef97ad3d3fa5c0f8318f220e1578ad00))
* **deps:** update patch ([64c35f4](https://github.com/s-hirano-ist/s-private/commit/64c35f425880f5b56afe45b9522af4f5055188e0))
* **deps:** update patch ([230a388](https://github.com/s-hirano-ist/s-private/commit/230a3885b92b61f23b2a9aeaf9f184dad44d340c))
* **deps:** update patch ([53c521e](https://github.com/s-hirano-ist/s-private/commit/53c521e74d0a19db7368c2d5d76e64be9492ff3b))
* **deps:** update pnpm to v10.27.0 ([43c7e36](https://github.com/s-hirano-ist/s-private/commit/43c7e36b969cd02a0b61ac16d83a2f1f9a3ac9b0))
* **deps:** update pnpm to v10.28.1 ([8c229c0](https://github.com/s-hirano-ist/s-private/commit/8c229c0cbd48a33989347f61e423e6d8f4e4751e))
* **deps:** update pnpm to v10.28.1 ([13ea8a8](https://github.com/s-hirano-ist/s-private/commit/13ea8a8f0bf77f384ad7f3d9069b0b11aa997030))
* **deps:** update pnpm to v10.28.2 ([4cf4943](https://github.com/s-hirano-ist/s-private/commit/4cf4943d91d4148099a9aab99a10f3e63cb237b6))
* **deps:** update pnpm to v10.28.2 ([2f782ed](https://github.com/s-hirano-ist/s-private/commit/2f782eded8533408580fcd07213cbd2405e35397))
* **deps:** update pnpm to v10.29.3 ([744cdef](https://github.com/s-hirano-ist/s-private/commit/744cdef0a6180ef0d1070d853ae71a707d1537ad))
* **deps:** update pnpm to v10.29.3 ([df0952c](https://github.com/s-hirano-ist/s-private/commit/df0952c807c3b844834dc23a66a25c05e489c19e))
* **deps:** update pnpm to v10.30.1 ([f8cde8f](https://github.com/s-hirano-ist/s-private/commit/f8cde8fad3e2f22aa1ba83699125d81591e9562b))
* **deps:** update pnpm to v10.30.1 ([d11f022](https://github.com/s-hirano-ist/s-private/commit/d11f022e88a22f7c3b19de3e3a1dcf1d28a9fd4d))
* **deps:** update s0hirano/embedding-api docker tag to v1.14.1 ([041427f](https://github.com/s-hirano-ist/s-private/commit/041427f8b6f1122cce4ff3e4924417c7d6a2cbd8))
* **deps:** update s0hirano/embedding-api docker tag to v1.14.1 ([6e7a10d](https://github.com/s-hirano-ist/s-private/commit/6e7a10db4574644575ff926eb5de4b565eee117a))
* design ([45aa858](https://github.com/s-hirano-ist/s-private/commit/45aa858eaad2fa25479d1d8aa81cdde62dc81235))
* **DialogContent:** replace boolean prop with size variant ([d7cb56b](https://github.com/s-hirano-ist/s-private/commit/d7cb56bc5132a426225102199c125b244d4a7246))
* dir names ([0c7eb7d](https://github.com/s-hirano-ist/s-private/commit/0c7eb7dc33b751bb62205386e072fa18e5d25c15))
* directory ([28c829a](https://github.com/s-hirano-ist/s-private/commit/28c829a00f741fb86db9a6de6cbdfaac4a651aa1))
* dirs ([4b45b58](https://github.com/s-hirano-ist/s-private/commit/4b45b5877b69b3450b0c989f21dbdcce2cb98d4e))
* dirs ([fcca9cb](https://github.com/s-hirano-ist/s-private/commit/fcca9cb105b3f1b42e261e35859908c4aee0770e))
* dirs and issues ([69b3c0b](https://github.com/s-hirano-ist/s-private/commit/69b3c0bc3a883474ee3f2979632932e37628f199))
* do not use any ([6d56a95](https://github.com/s-hirano-ist/s-private/commit/6d56a95987df2fe542380e00cf8dc631a5d44b98))
* do not use any and claude code ([dd46559](https://github.com/s-hirano-ist/s-private/commit/dd46559b07339354d1d600139756dfeccca9e689))
* downgrade prisma acc ([1f37992](https://github.com/s-hirano-ist/s-private/commit/1f37992542311db5d710282ad63bed78c78ffd66))
* downgrade prisma acc ([046ce11](https://github.com/s-hirano-ist/s-private/commit/046ce11f042a6b2bb8a0b8f4f64c39f5cffcd34b))
* **DropdownMenu:** migrate 5 components to React 19 ref-as-prop pattern ([e3004fa](https://github.com/s-hirano-ist/s-private/commit/e3004fa00c8aa1ef6848571fcf9033eb018340a6))
* embedding ([3b59540](https://github.com/s-hirano-ist/s-private/commit/3b5954024b2814f14edc5bdcbaa1dbb2184ba9f3))
* embedding model ([cca5147](https://github.com/s-hirano-ist/s-private/commit/cca514729c7b4c7cfc732cbbd0dd6518cb40e9ce))
* enable automerge for lockfile maintenance ([6572776](https://github.com/s-hirano-ist/s-private/commit/6572776b3d95eb7dee2a4986641ca86da98d159c))
* enable automerge for lockfile maintenance ([adabb45](https://github.com/s-hirano-ist/s-private/commit/adabb45dd8d63a61e78fe3a40d4689f9464336f6))
* entities ([96e8bc3](https://github.com/s-hirano-ist/s-private/commit/96e8bc322aff1482b083db3559a1e45d22d78f1f))
* file entry location ([bdaaba7](https://github.com/s-hirano-ist/s-private/commit/bdaaba7e8fe2045b83c593c6eca3606dd3821fb4))
* fix knip issues ([1d4aeb8](https://github.com/s-hirano-ist/s-private/commit/1d4aeb8b1b0e6277c91d5171781b133b75b61872))
* fix minio client ([bc33aac](https://github.com/s-hirano-ist/s-private/commit/bc33aac0680ef66ea2c1d3369b7d3c5dc745061f))
* fix tests ([43abc2a](https://github.com/s-hirano-ist/s-private/commit/43abc2ae9eeea65be96950b404ef5edc97ae9fea))
* **Footer:** use URL as single source of truth for layout state ([92c6ed4](https://github.com/s-hirano-ist/s-private/commit/92c6ed4d239fee5c21f49d0ae55c348c9cad2e16))
* **FormInputWithButton:** use key-based re-mount instead of useEffect ([673ba1b](https://github.com/s-hirano-ist/s-private/commit/673ba1bb10317fd8b49750cc71a74dfaddb1b9dc))
* **GenericFormWrapper:** derive form values with useMemo ([1c5a86b](https://github.com/s-hirano-ist/s-private/commit/1c5a86b086bbadb9afdceb39c05e88d5ab5b8915))
* **GenericFormWrapper:** migrate useContext to React 19 use() API ([8a01382](https://github.com/s-hirano-ist/s-private/commit/8a01382b763448a9500d4fe253d8b7873d0ed714))
* **GenericFormWrapper:** sync props during render instead of useEffect ([cf6b62e](https://github.com/s-hirano-ist/s-private/commit/cf6b62e1635d831f89f0a4a463d0980b9d3344b2))
* get articles export ([5f81e03](https://github.com/s-hirano-ist/s-private/commit/5f81e03f5ee224e7857c20d2d5f132ab7b775a92))
* hoist RegExp patterns to module scope ([f438aa5](https://github.com/s-hirano-ist/s-private/commit/f438aa525f1432e5679ae32aae1f146e43e1b884))
* image parser ([5a49fa9](https://github.com/s-hirano-ist/s-private/commit/5a49fa945e424a53d868bc175115f224be72500f))
* image parser ([4f3dfd0](https://github.com/s-hirano-ist/s-private/commit/4f3dfd0598c3bdc0992449c40de065d1e4ab41b8))
* **ImageCard:** replace boolean props with composition pattern ([d292ae5](https://github.com/s-hirano-ist/s-private/commit/d292ae54ae20f6fd31423d9903371f045f8481eb)), closes [#001](https://github.com/s-hirano-ist/s-private/issues/001)
* **images:** parallelize image upload operations ([00cd4a4](https://github.com/s-hirano-ist/s-private/commit/00cd4a4d5f7dcf796d22b397fceb1bc9dacb2739))
* **images:** replace any types with proper branded types in test ([792f377](https://github.com/s-hirano-ist/s-private/commit/792f377fc64ab0dfa8a3dfb34cda3fdf3d640ff5))
* **ImageStack:** replace boolean prop with composition pattern ([9274def](https://github.com/s-hirano-ist/s-private/commit/9274deff7901aaaabd442b1c83fbfcacd125d025))
* implement domain service factory for dependency injection and update service instantiation in article, book, and note actions ([bc4685f](https://github.com/s-hirano-ist/s-private/commit/bc4685fb11696c3e3dcfa42adad8f3ed038453a6))
* improve biome-ignore comments with specific rule names ([698efe8](https://github.com/s-hirano-ist/s-private/commit/698efe8f3f6b70aaaacfa623a09d228d3cb8435d))
* ingest packages ([08edf72](https://github.com/s-hirano-ist/s-private/commit/08edf7225934af5ce65cd587bfd61c188a9f6740))
* isbn ([d8f9953](https://github.com/s-hirano-ist/s-private/commit/d8f99535ee555751ed57c72aa2aa26abf4365967))
* issues ([b57968a](https://github.com/s-hirano-ist/s-private/commit/b57968a20f729bb09a5a042eb16a2eea5c255d91))
* **LazyTabContent:** replace boolean prop with loading strategy ([f92521f](https://github.com/s-hirano-ist/s-private/commit/f92521f59f44df0cee560c0ea3cbf090667e771f))
* **LinkCard:** replace boolean props with composition pattern ([ea13117](https://github.com/s-hirano-ist/s-private/commit/ea13117b156c78fa2412efedf76c58cd25549dfa)), closes [#002](https://github.com/s-hirano-ist/s-private/issues/002)
* makeStatusをmakeExportedStatusおよびmakeUnexportedStatusに置き換え、コードの一貫性を向上 ([265d317](https://github.com/s-hirano-ist/s-private/commit/265d3173a73db0c7aaaac91a58c90c4087a61f97))
* migrate Dialog forwardRef and use Set for locale lookup ([befdeda](https://github.com/s-hirano-ist/s-private/commit/befdedaeeda7661f83659df65ac8ed6462e8cdfb))
* migrate Input forwardRef and fix FormDropdownInput rerender ([3c335b8](https://github.com/s-hirano-ist/s-private/commit/3c335b84c0ee042b956486f5af8c0102de2a4535))
* migrate Label forwardRef and fix FormDropdownInput defaults ([8ea179d](https://github.com/s-hirano-ist/s-private/commit/8ea179d40ad413ebd1f5c3c17c39c0337fe4f4c7))
* migrate Textarea forwardRef and fix LazyTabContent memo defaults ([66d8136](https://github.com/s-hirano-ist/s-private/commit/66d8136507e5a0349b30a08de9514f91351fcd37))
* more issues on tests ([8b14f43](https://github.com/s-hirano-ist/s-private/commit/8b14f43de848779e05d6083f61fe358f8e556900))
* move r2 to local minio ([849de81](https://github.com/s-hirano-ist/s-private/commit/849de814a4a2529f10203e4525b670564c8cce63))
* move revalidateTag to updateTag ([fac64ef](https://github.com/s-hirano-ist/s-private/commit/fac64efe08c33d832191d615e1d510c23d721f2b))
* **nav:** use Set for O(1) key lookups in Footer and RootTab ([0aa2cd1](https://github.com/s-hirano-ist/s-private/commit/0aa2cd1c388a868ef552c6991fb5edb88b8bbf69))
* pacakges of s-search ([fba4b15](https://github.com/s-hirano-ist/s-private/commit/fba4b15c91ce503097cdf2cf081e9c9cbaca7af1))
* package.json of search ([7a018e3](https://github.com/s-hirano-ist/s-private/commit/7a018e3ad3544cee6876aaf3600c5b77ddf9cd8d))
* **Pagination:** migrate 2 components to React 19 ref-as-prop pattern ([969a52c](https://github.com/s-hirano-ist/s-private/commit/969a52cd7be381c0642581246aad245426909cbc))
* parallel issue ([843faf7](https://github.com/s-hirano-ist/s-private/commit/843faf791dae5a6c82fb9429734694dd06006605))
* pass layout parameter to image pagination links ([0a1cc50](https://github.com/s-hirano-ist/s-private/commit/0a1cc508f1d6e9aa8a943a88438923ecbde06a9e))
* **Popover:** migrate PopoverContent to React 19 ref-as-prop pattern ([cbeeeec](https://github.com/s-hirano-ist/s-private/commit/cbeeeec2c2c1237cf9d067a9a6a203b9d050b188))
* refactor cache strategy ([30b2010](https://github.com/s-hirano-ist/s-private/commit/30b20101e341a8f0e88f7c0eaf510e3245610282))
* refactor coding pattern names ([4713693](https://github.com/s-hirano-ist/s-private/commit/4713693d26d11ff16c931fa81728d2eb6a2b5533))
* refactor compose.yaml ([ddd9335](https://github.com/s-hirano-ist/s-private/commit/ddd93351e7a3f7b7b2ea887d99ebb518ff863f52))
* refactor format fixes and docs ([279b4fd](https://github.com/s-hirano-ist/s-private/commit/279b4fdf9deee48b170cf5911a32f9ccaf12693e))
* release main ([c120bc4](https://github.com/s-hirano-ist/s-private/commit/c120bc40d0f1a269e39992b54617020a5e9d1669))
* release main ([3601cef](https://github.com/s-hirano-ist/s-private/commit/3601cef62522263a6067256f32203ac761726be4))
* release main ([fc61c05](https://github.com/s-hirano-ist/s-private/commit/fc61c05dfccd9d72ffd4fff3ac60dc7743271012))
* release main ([ca20727](https://github.com/s-hirano-ist/s-private/commit/ca207271d969d8cd865d012ab44138e48cf13f8a))
* release main ([b69c9c2](https://github.com/s-hirano-ist/s-private/commit/b69c9c29e47877302af5f501917ae934595a9cba))
* release main ([100cb48](https://github.com/s-hirano-ist/s-private/commit/100cb483972ff077437a4e51dabca3e4fc8ec57d))
* release main ([2859f8d](https://github.com/s-hirano-ist/s-private/commit/2859f8d3168ddb0486bef9dfe17b3e9c657b44c0))
* release main ([3b6e3f9](https://github.com/s-hirano-ist/s-private/commit/3b6e3f9fda577a402176fc1739fe613facfa4ae9))
* release main ([b95add6](https://github.com/s-hirano-ist/s-private/commit/b95add6a25f346d5ba2a94710d3336af5fab7e30))
* release main ([bc109ae](https://github.com/s-hirano-ist/s-private/commit/bc109aebae636917925f0525154fa3c0fc70a6b9))
* release main ([53d4ed4](https://github.com/s-hirano-ist/s-private/commit/53d4ed425d2f97db843ad0b239a8647918a1c068))
* release main ([18db191](https://github.com/s-hirano-ist/s-private/commit/18db191c787284e42d3462ba0ea1676f3b020d28))
* release main ([0ba47c5](https://github.com/s-hirano-ist/s-private/commit/0ba47c55fc50ed9f353c99481753c2ed1dc5d300))
* release main ([4c8effd](https://github.com/s-hirano-ist/s-private/commit/4c8effdbc2dd7bf240dcb5f5638e4dc7aa131ff3))
* release main ([35f6b27](https://github.com/s-hirano-ist/s-private/commit/35f6b27be56f2f797ab79a6f6b28ea5f6bf73b54))
* release main ([cbbaed7](https://github.com/s-hirano-ist/s-private/commit/cbbaed7494be622fc04fa37608529edc4294cb8f))
* release main ([59afb85](https://github.com/s-hirano-ist/s-private/commit/59afb85a44f46613a0d4bb7aa24c66707ccd11e0))
* release main ([68e6595](https://github.com/s-hirano-ist/s-private/commit/68e65956273e2e3134bc2c67d3d5be170ec3c05e))
* release main ([4099412](https://github.com/s-hirano-ist/s-private/commit/40994121f7ec80e962c61393acaf579663237e54))
* release main ([3053c2c](https://github.com/s-hirano-ist/s-private/commit/3053c2c3d243614c55d202c53aba427b4a1a2fa2))
* release main ([0bcf766](https://github.com/s-hirano-ist/s-private/commit/0bcf766f48104b232b21b0a81535ae9090964e4b))
* release main ([0c27ac0](https://github.com/s-hirano-ist/s-private/commit/0c27ac01e3f6e32814ea40d47ae7108a91e23194))
* release main ([f1fcb58](https://github.com/s-hirano-ist/s-private/commit/f1fcb587b2a09df1af0697599757465efb8ec98e))
* release main ([ee2bf31](https://github.com/s-hirano-ist/s-private/commit/ee2bf3181397a565b8623c5489482ef47cd3c6dc))
* release main ([6c8e048](https://github.com/s-hirano-ist/s-private/commit/6c8e04859ee4a287b561b3e5754d40712e713bad))
* release main ([753f2c1](https://github.com/s-hirano-ist/s-private/commit/753f2c16293cf3e4c185dd61fe25c0a0b46322fd))
* release main ([2763532](https://github.com/s-hirano-ist/s-private/commit/276353286a3709b2196748c906876aea9d4b1e52))
* release main ([f9f6822](https://github.com/s-hirano-ist/s-private/commit/f9f682218045bf294f157e777c3b79e0014c1d47))
* release main ([51f1586](https://github.com/s-hirano-ist/s-private/commit/51f15867e04f57cbe83ca9c0e03c8b3e9eed35bb))
* release main ([9ddd5a3](https://github.com/s-hirano-ist/s-private/commit/9ddd5a33e7064b590a3ca71a195713ab004f3e1d))
* release main ([a0b754d](https://github.com/s-hirano-ist/s-private/commit/a0b754d2984bb5dae6032d0d42f64ad62d9cb885))
* release main ([ede6c02](https://github.com/s-hirano-ist/s-private/commit/ede6c02157acd49f1a94bf409aac3a3653d9c34a))
* release main ([2f0785b](https://github.com/s-hirano-ist/s-private/commit/2f0785bb259179d16bf0ae48c0212f81ac3ae82c))
* release main ([f860489](https://github.com/s-hirano-ist/s-private/commit/f860489098b71655ec9aaac71cd96e2a7a3bbee8))
* release main ([ce31eaf](https://github.com/s-hirano-ist/s-private/commit/ce31eafafb1bdcd2cc5d1755f83a9c9649c62177))
* release main ([fb21514](https://github.com/s-hirano-ist/s-private/commit/fb21514b033396e1cfbac161b68fd9496908c16e))
* release main ([90f6fd7](https://github.com/s-hirano-ist/s-private/commit/90f6fd7611053e3f27d8d5c90aa5fb36f01c80f6))
* release main ([c66017b](https://github.com/s-hirano-ist/s-private/commit/c66017bcdb963b9ed4a7571b25cb545e8aaa4c82))
* release main ([035ac77](https://github.com/s-hirano-ist/s-private/commit/035ac7764f8a35d67588b0bd9a2791a6985f377e))
* remove categoryId from article creation and related tests to streamline ID generation ([295751c](https://github.com/s-hirano-ist/s-private/commit/295751c8e7006eeab359ebe267a102d239a425b5))
* remove security audit file for deprecated vulnerability information ([92bdef5](https://github.com/s-hirano-ist/s-private/commit/92bdef540f4cf399b0e0b67634f3f7ca23943c45))
* remove unnecessary try-catch blocks that only re-throw errors ([003db18](https://github.com/s-hirano-ist/s-private/commit/003db1885fb18a8b4db45db0d53d05969872e9d6))
* remove unnecessary try-catch blocks that only re-throw errors ([1ca50fd](https://github.com/s-hirano-ist/s-private/commit/1ca50fd403be98a83b21f682b9ee584f9bfa85c5))
* remove unused export functions from entity files ([b449342](https://github.com/s-hirano-ist/s-private/commit/b4493425bfde38b0a358d114c83b04f40b6ee54d))
* remove useMemo from simple boolean expression ([617b688](https://github.com/s-hirano-ist/s-private/commit/617b688bd50c8d1a3f59acf8d2a1320e42635bee))
* remove useMemo from simple boolean expression ([aa83475](https://github.com/s-hirano-ist/s-private/commit/aa834756b7a511a13214e839fdddd4c6f70e5b04))
* replace biome commands with check commands for consistency and clarity ([53e039a](https://github.com/s-hirano-ist/s-private/commit/53e039a07949557f1736b00486f1c73587a39170))
* replace useMemo with useCallback for function memoization ([731a189](https://github.com/s-hirano-ist/s-private/commit/731a1898dbf619bc0e346b1664c06fa6769c18c4))
* restructure documentation for clarity and organization ([7359c6b](https://github.com/s-hirano-ist/s-private/commit/7359c6b5e21c291e04db9e8d5b3addf656b43e63))
* **RootTab:** use URL as single source of truth for tab state ([18a9b5e](https://github.com/s-hirano-ist/s-private/commit/18a9b5e178134c6c236218fe359eca26dd604798))
* **search:** cache query.toLowerCase() outside sort loop ([02cb4d7](https://github.com/s-hirano-ist/s-private/commit/02cb4d78612489a895a0bfa8540523c6bcb82510))
* **search:** use Set for O(1) content type lookups ([22c8b94](https://github.com/s-hirano-ist/s-private/commit/22c8b94a4e55ce2ff63c3267759f4c95c6897227))
* set embedding env to ci.yaml ([fd0b5d5](https://github.com/s-hirano-ist/s-private/commit/fd0b5d53cb6246998ed8c434db21ded6b7c32bdb))
* small code base issues ([04b632b](https://github.com/s-hirano-ist/s-private/commit/04b632bf99b9c73b8ed1d891a45b6e8032fe44d3))
* small issues ([f673de3](https://github.com/s-hirano-ist/s-private/commit/f673de3b42649238b3f627285e8b76a4bf4a9b24))
* small issues ([dea2a66](https://github.com/s-hirano-ist/s-private/commit/dea2a660b7d100713839a981124678069cc88113))
* storybook ([f30e8e2](https://github.com/s-hirano-ist/s-private/commit/f30e8e24e871acd4c7ab96535aaf202a79777856))
* **Tabs:** migrate 3 components to React 19 ref-as-prop pattern ([0e9a4b9](https://github.com/s-hirano-ist/s-private/commit/0e9a4b92028ff66bfeeb30aa452d98923ce9be03))
* update compose ([0630bb9](https://github.com/s-hirano-ist/s-private/commit/0630bb95094a28ebfe98512de55e4d8d37bd9e10))
* update dockerfile ([4de741a](https://github.com/s-hirano-ist/s-private/commit/4de741abcb0e7c6e24afc3e4974c86bd07692aa7))
* update e5 large ([4c274e4](https://github.com/s-hirano-ist/s-private/commit/4c274e40959bd5d3c28ca3d4a3123a7e7ceb4622))
* update embedding mdoel ([e7c4e77](https://github.com/s-hirano-ist/s-private/commit/e7c4e774fe2e1e61a9565261d9635907a4ac34c8))
* update embedding mdoel ([6ea8eff](https://github.com/s-hirano-ist/s-private/commit/6ea8effea887a17c8caee0f769c10d184a9c8eb1))
* update ingest and update raw articles ([3f69f31](https://github.com/s-hirano-ist/s-private/commit/3f69f31dd43b50885986286a622e4eda06a7d1b1))
* update knowledge ([5546865](https://github.com/s-hirano-ist/s-private/commit/554686519756955003f9405675bf68f632117e33))
* update qdrant ([24c403d](https://github.com/s-hirano-ist/s-private/commit/24c403d95a6b6dfdd7c9dfee89eadabfbbc65ce3))
* use absolute import ([acbe142](https://github.com/s-hirano-ist/s-private/commit/acbe14290c667d31dc59e4517d551b83c9e1ea86))
* use plan dir ([84cc59a](https://github.com/s-hirano-ist/s-private/commit/84cc59a8a2d45f9ab69e9acc0620dc3738bd3996))
* use radix-ui indivi packages ([b7e5e1a](https://github.com/s-hirano-ist/s-private/commit/b7e5e1a9f8feae08f36d8e72cc32e3ac71676253))
* use toSorted() instead of sort() for immutable array sorting ([2177868](https://github.com/s-hirano-ist/s-private/commit/21778686e0f0399ed04a4cb7baad176bae5c0c8f))
* ドキュメントのファイルパスを修正し、整合性を向上 ([ce64c9c](https://github.com/s-hirano-ist/s-private/commit/ce64c9cc11e660e64bd67e5788477a1eea9b28e9))
* 各種ドメインルールと改善案を文書化し、状態遷移やリポジトリの戻り値型を統一 ([5f01b7f](https://github.com/s-hirano-ist/s-private/commit/5f01b7f3f119e2e9459b1057eae721962deb518f))
* 画像、記事、書籍エンティティの制約を強化し、ファイルサイズを修正 ([a18bd82](https://github.com/s-hirano-ist/s-private/commit/a18bd82130d6edbd3006d1b5b1ce1abaa2eea871))

## [10.18.1](https://github.com/s-hirano-ist/s-private/compare/s-private-v10.18.0...s-private-v10.18.1) (2026-02-21)


### Bug Fixes

* fetch books ([c31908c](https://github.com/s-hirano-ist/s-private/commit/c31908c353f290f5357993f755355bb62432d2c7))
* fetch books ([4f91178](https://github.com/s-hirano-ist/s-private/commit/4f911780c1854e13840dc520637d12d21b8fe7fb))
* READMEのビルドステータスバッジを修正（cd.yaml→ci.yaml） ([1781a2c](https://github.com/s-hirano-ist/s-private/commit/1781a2ca169867c09441a94e797ae31f88d765bb))
* remove tsc-esm-fix and use .js extension imports directly ([b25dd35](https://github.com/s-hirano-ist/s-private/commit/b25dd3515a7110a24a93f7d05402abd89808c828))
* remove tsc-esm-fix and use .ts imports with rewriteRelativeImportExtensions ([619f159](https://github.com/s-hirano-ist/s-private/commit/619f1591e731f5cd2d578b3a9d99a85e7a91858b))

## [10.18.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v10.17.0...s-private-v10.18.0) (2026-02-21)


### Features

* add more designs to s-ui ([4129520](https://github.com/s-hirano-ist/s-private/commit/41295207103f935d08d3ac4373022d59f3de19b0))
* add more designs to s-ui ([9ea89f9](https://github.com/s-hirano-ist/s-private/commit/9ea89f9b10b29e8033bd91df620d94463b94085a))


### Bug Fixes

* tab change ([a896fc0](https://github.com/s-hirano-ist/s-private/commit/a896fc0cc7a957855b93a9917d16449bec93074b))

## [10.17.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v10.16.1...s-private-v10.17.0) (2026-02-21)


### Features

* add back buttonj ([8792278](https://github.com/s-hirano-ist/s-private/commit/8792278ab3d078c6f7ccccc14d7c7a9489a2cb70))
* add more cool design ([5e6b5ab](https://github.com/s-hirano-ist/s-private/commit/5e6b5ab38909e43ab91678bfe74e03cee421a5d5))
* change embedding model from js to hg ([99bd6a3](https://github.com/s-hirano-ist/s-private/commit/99bd6a3c339f2ab532d061604bf79c3ad0fa80b0))


### Bug Fixes

* biome ([79300e0](https://github.com/s-hirano-ist/s-private/commit/79300e07449fb7f90f70206c4e974752d4b3000d))
* button design ([773d4bd](https://github.com/s-hirano-ist/s-private/commit/773d4bdb502f9b77f64727f28201ae55471237a7))
* cache error ([1bf63df](https://github.com/s-hirano-ist/s-private/commit/1bf63dfe266ca9afafa0e00682ba88d2fcdb9532))
* import of css ([ea18088](https://github.com/s-hirano-ist/s-private/commit/ea18088a4d340012676b0b99885a8aff3f0ca3ab))
* search bug ([0478ece](https://github.com/s-hirano-ist/s-private/commit/0478ece9303141988ee2c129fb9f69e0b33167a5))
* select multi lingual ([b833bde](https://github.com/s-hirano-ist/s-private/commit/b833bde5d58a87008aabe9ddb2d3f803c9f4c671))
* tests ([da0d1d2](https://github.com/s-hirano-ist/s-private/commit/da0d1d20594a34f9b020f80a7816cfb5c8df4301))
* tests ([1b3d004](https://github.com/s-hirano-ist/s-private/commit/1b3d0043c4eed32687e857a2256723c576676761))


### Documentation

* add dev style words to readme ([28fb4e4](https://github.com/s-hirano-ist/s-private/commit/28fb4e452663996ffe451387c7de3cea045c94af))
* add env.sample for embedding models ([4a64525](https://github.com/s-hirano-ist/s-private/commit/4a645250cfab7a3352b95584465ad9f1e45dc5a9))
* add more tests ([0e30551](https://github.com/s-hirano-ist/s-private/commit/0e30551b59a3dbc42f395bf069d90fd1d5e333e8))
* add more tests ([10ff0de](https://github.com/s-hirano-ist/s-private/commit/10ff0dee2bd101e30247da3580909c4c1f929721))
* add more tests ([47f9df4](https://github.com/s-hirano-ist/s-private/commit/47f9df4615c2a3846be34ae9726e7eb6ad489720))
* add more tests ([e5167b2](https://github.com/s-hirano-ist/s-private/commit/e5167b20de6e31db29416560754e078a5fec714c))
* add more tests ([818643c](https://github.com/s-hirano-ist/s-private/commit/818643c85d5425a930d5c2754610f2cdd4bef2b0))
* update envs ([35688f3](https://github.com/s-hirano-ist/s-private/commit/35688f3bd32dd5b9eed73168ca03f2a739a84317))


### Maintenance

* add more tests ([a5e4185](https://github.com/s-hirano-ist/s-private/commit/a5e4185395f71e249e50ad14395fa715bcc17b5a))
* design ([45aa858](https://github.com/s-hirano-ist/s-private/commit/45aa858eaad2fa25479d1d8aa81cdde62dc81235))
* fix tests ([43abc2a](https://github.com/s-hirano-ist/s-private/commit/43abc2ae9eeea65be96950b404ef5edc97ae9fea))
* more issues on tests ([8b14f43](https://github.com/s-hirano-ist/s-private/commit/8b14f43de848779e05d6083f61fe358f8e556900))
* move revalidateTag to updateTag ([fac64ef](https://github.com/s-hirano-ist/s-private/commit/fac64efe08c33d832191d615e1d510c23d721f2b))
* set embedding env to ci.yaml ([fd0b5d5](https://github.com/s-hirano-ist/s-private/commit/fd0b5d53cb6246998ed8c434db21ded6b7c32bdb))
* update knowledge ([5546865](https://github.com/s-hirano-ist/s-private/commit/554686519756955003f9405675bf68f632117e33))

## [10.16.1](https://github.com/s-hirano-ist/s-private/compare/s-private-v10.16.0...s-private-v10.16.1) (2026-02-20)


### Bug Fixes

* add release please compose.yaml update trigger ([2d9e132](https://github.com/s-hirano-ist/s-private/commit/2d9e13247bae5774dcae7974555a1916bd0a0bc4))
* bentchmark ci ([a4e9f93](https://github.com/s-hirano-ist/s-private/commit/a4e9f9323ee2d9b817360fa7889b7ef306d99c3e))
* bentchmark ci ([e40f9f7](https://github.com/s-hirano-ist/s-private/commit/e40f9f73799e50dc8aedf19cb80155dea2644a13))
* biome ([e03f93a](https://github.com/s-hirano-ist/s-private/commit/e03f93aa80a8b2ec01bdc4939d4ef123d3d03908))
* token ([f70ce76](https://github.com/s-hirano-ist/s-private/commit/f70ce760fb510138dda80963465f3e2776357d70))


### Maintenance

* add vitest bentch ([e06efa2](https://github.com/s-hirano-ist/s-private/commit/e06efa2a4f5b20b6f2a117812660690999ba11fe))
* add vitest bentch and autodeploy ([7ba4138](https://github.com/s-hirano-ist/s-private/commit/7ba413841a0af46945fa1833d71fd223270cda13))
* **deps:** update dependency hono to v4.11.10 [security] ([8d6fb64](https://github.com/s-hirano-ist/s-private/commit/8d6fb64aca401aed8be5539890cc658032a2c6b4))
* **deps:** update dependency hono to v4.11.10 [security] ([9778bf4](https://github.com/s-hirano-ist/s-private/commit/9778bf49a59febbf8973548be7b10c302264f695))
* **deps:** update s0hirano/embedding-api docker tag to v1.14.1 ([041427f](https://github.com/s-hirano-ist/s-private/commit/041427f8b6f1122cce4ff3e4924417c7d6a2cbd8))
* **deps:** update s0hirano/embedding-api docker tag to v1.14.1 ([6e7a10d](https://github.com/s-hirano-ist/s-private/commit/6e7a10db4574644575ff926eb5de4b565eee117a))
* update embedding mdoel ([e7c4e77](https://github.com/s-hirano-ist/s-private/commit/e7c4e774fe2e1e61a9565261d9635907a4ac34c8))
* update embedding mdoel ([6ea8eff](https://github.com/s-hirano-ist/s-private/commit/6ea8effea887a17c8caee0f769c10d184a9c8eb1))

## [10.16.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v10.15.1...s-private-v10.16.0) (2026-02-19)


### Features

* add allowed origins ([7e52e72](https://github.com/s-hirano-ist/s-private/commit/7e52e724305378b87cbc25ed291bbda45f588dc8))


### Bug Fixes

* biome ([c6a1d98](https://github.com/s-hirano-ist/s-private/commit/c6a1d982e37524e0a7457c7af811fa8136b03bf3))
* embedding model ([c6c8ae8](https://github.com/s-hirano-ist/s-private/commit/c6c8ae85e759e40cd4a62206900e0dbdc29d257f))
* embedding model bug ([2a7d2da](https://github.com/s-hirano-ist/s-private/commit/2a7d2dabd67bc4f1405977357ed95eb5903c6834))
* embedding model bug ([8da2a6d](https://github.com/s-hirano-ist/s-private/commit/8da2a6d985b2b97d1dba20d6957d5b0d397e0b23))
* embedding model error ([2c6e6f5](https://github.com/s-hirano-ist/s-private/commit/2c6e6f59f1fa18b4ae20ed5feb61e1f31d98510c))
* knip ([69fd056](https://github.com/s-hirano-ist/s-private/commit/69fd0560b9e04a64ab13229f1f236564f54e6fa9))
* knip ([e95615a](https://github.com/s-hirano-ist/s-private/commit/e95615ab557f7ba96c22615b0a5eee2a4b307529))
* loading error ([38d3795](https://github.com/s-hirano-ist/s-private/commit/38d37951c4c7ffc75d8521ac346e9926efbd2fa0))


### Documentation

* fix issue ([3b9f0d7](https://github.com/s-hirano-ist/s-private/commit/3b9f0d7dd161f414fc21c9ab4a05df923cf93596))


### Maintenance

* issues ([b57968a](https://github.com/s-hirano-ist/s-private/commit/b57968a20f729bb09a5a042eb16a2eea5c255d91))

## [10.15.1](https://github.com/s-hirano-ist/s-private/compare/s-private-v10.15.0...s-private-v10.15.1) (2026-02-18)


### Bug Fixes

* compose ([fbc33da](https://github.com/s-hirano-ist/s-private/commit/fbc33da771b27c5c47bc3f59838f0d8b03664844))


### Maintenance

* add embedding api issue ([30affbb](https://github.com/s-hirano-ist/s-private/commit/30affbb5b79c9ad6a756f7f0065b3fe14f39bebf))
* update compose ([0630bb9](https://github.com/s-hirano-ist/s-private/commit/0630bb95094a28ebfe98512de55e4d8d37bd9e10))

## [10.15.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v10.14.1...s-private-v10.15.0) (2026-02-18)


### Features

* add terraform ([2f9dd15](https://github.com/s-hirano-ist/s-private/commit/2f9dd15319f7b08fa85af484b1378e198fd7060b))
* add terraform init ([845d5fe](https://github.com/s-hirano-ist/s-private/commit/845d5fe43070d771f257b4f95e00011a44041912))
* add vps settings for terraform ([a919625](https://github.com/s-hirano-ist/s-private/commit/a919625c8ea4410916998e233a96fd99b8f14ee4))
* change embedding model to e5 large ([7c53129](https://github.com/s-hirano-ist/s-private/commit/7c531299ecafcc7986ca20fb29e7ba7d34ea6673))
* enable React Compiler 1.0 ([321e8d1](https://github.com/s-hirano-ist/s-private/commit/321e8d1a24668e8ca612f479b303b16a8d763b45))


### Bug Fixes

* add babel-plugin-react-compiler to knip ignoreDependencies ([f6479d9](https://github.com/s-hirano-ist/s-private/commit/f6479d94971ad8d185f3bb251dd42b995f4703e1))
* vaul to baseui ([1efaef4](https://github.com/s-hirano-ist/s-private/commit/1efaef4a6dd88cd2855880ea29ffa13a1c6cb98a))


### Maintenance

* add terraform for vps ([71a7e0a](https://github.com/s-hirano-ist/s-private/commit/71a7e0acb7360de64aa3a3e3f9c2b4285df40a26))
* **deps:** pin dependencies ([76c5bc8](https://github.com/s-hirano-ist/s-private/commit/76c5bc802e63335149a4441daad2692cc78bbbf2))
* **deps:** update patch ([64c35f4](https://github.com/s-hirano-ist/s-private/commit/64c35f425880f5b56afe45b9522af4f5055188e0))

## [10.14.1](https://github.com/s-hirano-ist/s-private/compare/s-private-v10.14.0...s-private-v10.14.1) (2026-02-16)


### Bug Fixes

* add more dockerfile settings ([6e8749d](https://github.com/s-hirano-ist/s-private/commit/6e8749d646bfb5a22c8fa16b5b3534ede072b3fa))
* search bugs ([151995e](https://github.com/s-hirano-ist/s-private/commit/151995e876ceefba6218b14a9e836e258c5266c4))
* search card reredner ([6c8f12b](https://github.com/s-hirano-ist/s-private/commit/6c8f12b19891b4246f43163b43814d20a462d835))
* tests ([4841022](https://github.com/s-hirano-ist/s-private/commit/48410229e89b7c62e374ac3e605258b859a73a43))
* tests ([5e99ead](https://github.com/s-hirano-ist/s-private/commit/5e99ead72b69d83d00030e2cb1fc4198783e4a95))


### Maintenance

* **deps:** update dependency dotenv to v17 ([589f893](https://github.com/s-hirano-ist/s-private/commit/589f893b98b5074f09431936ab62d8064de0d102))
* **deps:** update minor ([71ecdd7](https://github.com/s-hirano-ist/s-private/commit/71ecdd773c778fbcd2e78e5c433a0182095ae9a7))
* **deps:** update minor ([5de01e5](https://github.com/s-hirano-ist/s-private/commit/5de01e581bc6d0fd3faebf79c608c389d1a93ce5))
* **deps:** update node.js to v24.13.1 ([3157cce](https://github.com/s-hirano-ist/s-private/commit/3157cce8ceb1e1fd77791263dd90ed26368a9145))
* **deps:** update pnpm to v10.29.3 ([744cdef](https://github.com/s-hirano-ist/s-private/commit/744cdef0a6180ef0d1070d853ae71a707d1537ad))
* refactor compose.yaml ([ddd9335](https://github.com/s-hirano-ist/s-private/commit/ddd93351e7a3f7b7b2ea887d99ebb518ff863f52))

## [10.14.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v10.13.1...s-private-v10.14.0) (2026-02-15)


### Features

* add search minio ([1a2046e](https://github.com/s-hirano-ist/s-private/commit/1a2046e1adbac877690e9f4856eb1ad77ed75708))


### Bug Fixes

* cd and ci of workflows ([3038bcf](https://github.com/s-hirano-ist/s-private/commit/3038bcf778725f386f1bcc1bda5cf2e7ef888cd2))
* ci for docker deploy ([3c5a764](https://github.com/s-hirano-ist/s-private/commit/3c5a764ba3813fd2799b0275945057430be2397a))
* compose.yaml ([680c487](https://github.com/s-hirano-ist/s-private/commit/680c487323c0cc05e59d858eab34c88f2db02a3b))
* env checks ([55ea69e](https://github.com/s-hirano-ist/s-private/commit/55ea69e5ab4c9c2ef02b429f08fc87080c69711c))
* env checks ([c2e3df5](https://github.com/s-hirano-ist/s-private/commit/c2e3df5ccbc95d63ebc4cddd49b52e5d97601a52))
* small settings ([89c00c8](https://github.com/s-hirano-ist/s-private/commit/89c00c89441a656b888352a11dd500cff38f6b38))
* small settings on ingest ([7284ba2](https://github.com/s-hirano-ist/s-private/commit/7284ba247937c78c46a59a9c0e97903bdf928864))
* storybook ([1e23636](https://github.com/s-hirano-ist/s-private/commit/1e2363696936ade72342c0ad4b71d7231306bc81))
* tsconfig of scripts ([ee1da0c](https://github.com/s-hirano-ist/s-private/commit/ee1da0c68a8884555220cfe94432a3a2ab920c9f))


### Maintenance

* add compose for qdrant ([0117bc5](https://github.com/s-hirano-ist/s-private/commit/0117bc567eccb1baead94ab43c777cd10540e159))
* add compose for qdrant ([71b6087](https://github.com/s-hirano-ist/s-private/commit/71b6087441eaa85b9f4605df82f9cf344f62125b))
* **deps:** update dependency hono to v4.11.7 [security] ([29bd180](https://github.com/s-hirano-ist/s-private/commit/29bd18037b921734e9819d387625e07a0ff18499))
* fix minio client ([bc33aac](https://github.com/s-hirano-ist/s-private/commit/bc33aac0680ef66ea2c1d3369b7d3c5dc745061f))
* pacakges of s-search ([fba4b15](https://github.com/s-hirano-ist/s-private/commit/fba4b15c91ce503097cdf2cf081e9c9cbaca7af1))
* update qdrant ([24c403d](https://github.com/s-hirano-ist/s-private/commit/24c403d95a6b6dfdd7c9dfee89eadabfbbc65ce3))

## [10.13.1](https://github.com/s-hirano-ist/s-private/compare/s-private-v10.13.0...s-private-v10.13.1) (2026-02-14)


### Bug Fixes

* build and test ([5edaf82](https://github.com/s-hirano-ist/s-private/commit/5edaf822d53fdf87f899ea94f92ceed6fed9272d))
* next.config for search ([6d22d4e](https://github.com/s-hirano-ist/s-private/commit/6d22d4e3c5384081ea977bc104b2f2e5f5f7c719))
* next.config for search ([912bca9](https://github.com/s-hirano-ist/s-private/commit/912bca9833d15aaa9c61ee3ec661cb19979c771f))
* nextjs build ([e19c962](https://github.com/s-hirano-ist/s-private/commit/e19c96222a7de53f2817770f38afcd98803c96f9))
* nextjs build ([e0be9d7](https://github.com/s-hirano-ist/s-private/commit/e0be9d748728d1d6da47e47af7fe703ec008ee1b))
* qdrant search features ([ef7ba19](https://github.com/s-hirano-ist/s-private/commit/ef7ba190d8073f1ce8cdbbf84c2c4017da65df60))
* qdrant search features ([4440627](https://github.com/s-hirano-ist/s-private/commit/444062709e99fbe7f6489ebd74fbcee4de68707c))
* release please and search api ([16e11fa](https://github.com/s-hirano-ist/s-private/commit/16e11fa1db911a6e8a29d6317b01cc00c7de8efb))


### Maintenance

* embedding ([3b59540](https://github.com/s-hirano-ist/s-private/commit/3b5954024b2814f14edc5bdcbaa1dbb2184ba9f3))
* move r2 to local minio ([849de81](https://github.com/s-hirano-ist/s-private/commit/849de814a4a2529f10203e4525b670564c8cce63))
* package.json of search ([7a018e3](https://github.com/s-hirano-ist/s-private/commit/7a018e3ad3544cee6876aaf3600c5b77ddf9cd8d))

## [10.13.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v10.12.2...s-private-v10.13.0) (2026-02-14)


### Features

* add c ompose.yaml ([934e0b4](https://github.com/s-hirano-ist/s-private/commit/934e0b42ed4dfd77714516937fd4f7ce2aaf3260))
* add db migration ([5069509](https://github.com/s-hirano-ist/s-private/commit/5069509624442f812c320b7ab011c34bb0a8fc1c))
* add ingest scripts ([d072827](https://github.com/s-hirano-ist/s-private/commit/d0728270d78d7ba18855e1409fa4c3601ccc1350))
* add ingestion api ([4b5f27f](https://github.com/s-hirano-ist/s-private/commit/4b5f27f1fd3ac2a981a1e9c15fbbece422e090e0))
* add purge option to ingest ([0cff06b](https://github.com/s-hirano-ist/s-private/commit/0cff06b23242c4c545f540a4d95412df4210c305))
* add qdrant search api ([3a4d402](https://github.com/s-hirano-ist/s-private/commit/3a4d4022b6c13a1b1b7e383deaa78e3cb90d8bb6))
* add rag search ([7c9fe7f](https://github.com/s-hirano-ist/s-private/commit/7c9fe7f9c931b4e783b88aff956b2e5475b09fe8))
* disable prisma accelerate ([1a50e9f](https://github.com/s-hirano-ist/s-private/commit/1a50e9ffd7c668e750231c8a2e00d1662c3110a5))
* disable prisma accelerate ([65802dd](https://github.com/s-hirano-ist/s-private/commit/65802dd4d01e4b4a935336cb02619072462bea6d))
* use cf token ([9518108](https://github.com/s-hirano-ist/s-private/commit/9518108fda1a72e9eb46ad62a5d47ee38ec9e895))


### Bug Fixes

* add js ([0f323e0](https://github.com/s-hirano-ist/s-private/commit/0f323e060079bc998c5ba8c2e5b487110757e320))
* articles ([490a013](https://github.com/s-hirano-ist/s-private/commit/490a013bf0d32e3d1ab6649a569250eaa0d749a6))
* biome ([0726c69](https://github.com/s-hirano-ist/s-private/commit/0726c69568625325073e80882afc0ac880b966df))
* docker builds ([865b0c3](https://github.com/s-hirano-ist/s-private/commit/865b0c3e79141df17a3acfd9711488fa4609bf27))
* docker file and ci build ([3329790](https://github.com/s-hirano-ist/s-private/commit/332979074a5ecd2645c1cc29cfa11dd3f6070737))
* docker file build ([2c0c59f](https://github.com/s-hirano-ist/s-private/commit/2c0c59f21fc0cf925b2ea533411a9767fcaebb7d))
* dockerfile ([9b6b3dc](https://github.com/s-hirano-ist/s-private/commit/9b6b3dc13ee6fcc8845f901384077f09676a6a48))
* nextconfig ([4821cc7](https://github.com/s-hirano-ist/s-private/commit/4821cc793f8b8d9c886e8af597545d8d13b64318))
* rag style ([47303bd](https://github.com/s-hirano-ist/s-private/commit/47303bdf6a19e69731e94115cdba8685bf231d4d))
* storybook run test ([aa66810](https://github.com/s-hirano-ist/s-private/commit/aa66810dcb615996d3904fe4f9e4c62c4b35ea2b))
* tests ([b60e042](https://github.com/s-hirano-ist/s-private/commit/b60e04275ac2efc24d02acd3dbbe669cd0643886))
* update raw article bug on shift-jis ([514a82b](https://github.com/s-hirano-ist/s-private/commit/514a82b164027f34caffbfc8765fe07e9c14f94f))


### Documentation

* fix tests ([3163697](https://github.com/s-hirano-ist/s-private/commit/316369701050974480bf5702ac57f787e1aa4cde))
* fix tests ([a58a470](https://github.com/s-hirano-ist/s-private/commit/a58a4703f208d2703f8bb574b598a322ab1f4a19))
* refactor use play functions ([efccfb4](https://github.com/s-hirano-ist/s-private/commit/efccfb4f45362a4fca3b5b19ab29c29b28f44d42))
* refactor use play functions ([a89214b](https://github.com/s-hirano-ist/s-private/commit/a89214b739e85dde794f164d816b3ab2f12bbcc0))


### Maintenance

* a11y ([9981599](https://github.com/s-hirano-ist/s-private/commit/9981599f0d96792fd92fb1e4dab2604a38be5018))
* add dbdocs ([f5522e7](https://github.com/s-hirano-ist/s-private/commit/f5522e701a58c5bc9f4f0c7428f9a478629cea3e))
* add dbdocs ([68aebc2](https://github.com/s-hirano-ist/s-private/commit/68aebc24adede1c6496efccd0bc92c25fac5ec18))
* add statusline on claude code ([b1bce8e](https://github.com/s-hirano-ist/s-private/commit/b1bce8e5c536a623b483b0def5dde2e0d40f00eb))
* add stotybook a11y settings ([1450ca7](https://github.com/s-hirano-ist/s-private/commit/1450ca707fd4c0d49629f275dc770aa4e0cbd00f))
* add tsc-esm-fix ([8cc1707](https://github.com/s-hirano-ist/s-private/commit/8cc17078543bb70f19785d55063932d78659be49))
* delete ingest db ([08e08f9](https://github.com/s-hirano-ist/s-private/commit/08e08f96282e07490899d30c029ee7ce99098e33))
* do not use any ([6d56a95](https://github.com/s-hirano-ist/s-private/commit/6d56a95987df2fe542380e00cf8dc631a5d44b98))
* do not use any and claude code ([dd46559](https://github.com/s-hirano-ist/s-private/commit/dd46559b07339354d1d600139756dfeccca9e689))
* embedding model ([cca5147](https://github.com/s-hirano-ist/s-private/commit/cca514729c7b4c7cfc732cbbd0dd6518cb40e9ce))
* ingest packages ([08edf72](https://github.com/s-hirano-ist/s-private/commit/08edf7225934af5ce65cd587bfd61c188a9f6740))
* storybook ([f30e8e2](https://github.com/s-hirano-ist/s-private/commit/f30e8e24e871acd4c7ab96535aaf202a79777856))
* update dockerfile ([4de741a](https://github.com/s-hirano-ist/s-private/commit/4de741abcb0e7c6e24afc3e4974c86bd07692aa7))
* update e5 large ([4c274e4](https://github.com/s-hirano-ist/s-private/commit/4c274e40959bd5d3c28ca3d4a3123a7e7ceb4622))
* update ingest and update raw articles ([3f69f31](https://github.com/s-hirano-ist/s-private/commit/3f69f31dd43b50885986286a622e4eda06a7d1b1))
* use radix-ui indivi packages ([b7e5e1a](https://github.com/s-hirano-ist/s-private/commit/b7e5e1a9f8feae08f36d8e72cc32e3ac71676253))

## [10.12.2](https://github.com/s-hirano-ist/s-private/compare/s-private-v10.12.1...s-private-v10.12.2) (2026-02-10)


### Documentation

* add issues ([3227f75](https://github.com/s-hirano-ist/s-private/commit/3227f75be4bb46bedcfd245075650912d067cfea))
* add issues ([debc07d](https://github.com/s-hirano-ist/s-private/commit/debc07d881a392655526e90125e9ffcd3c2c98f0))
* add review skill ([260a008](https://github.com/s-hirano-ist/s-private/commit/260a0089e2e83fc4fa9fc9c0d5142c2ef59d5b4d))
* fix ddd description ([34ed7cc](https://github.com/s-hirano-ist/s-private/commit/34ed7ccf623dc83785ca85429b27bc17c8461ae4))
* fix ddd description ([db25ee0](https://github.com/s-hirano-ist/s-private/commit/db25ee08cc08dd289dbdd0b12d08365598a44959))


### Maintenance

* **deps:** lock file maintenance ([a915f42](https://github.com/s-hirano-ist/s-private/commit/a915f42a460cca7afe0ea11c5bf9c5b9ae7c0b6d))
* **deps:** lock file maintenance ([5111f35](https://github.com/s-hirano-ist/s-private/commit/5111f351875834b8ac6ff004df2dc6cb562c9a10))
* **deps:** update actions/checkout digest to de0fac2 ([f8c8404](https://github.com/s-hirano-ist/s-private/commit/f8c8404b8adaf79af05785f6fe74e3c34fa60370))
* **deps:** update dependency knip to v5.83.1 ([87abe22](https://github.com/s-hirano-ist/s-private/commit/87abe22f1f21af3f7629d87fea80c5ae1bcc7d2d))
* **deps:** update httpd:2.4.66 docker digest to b89c19a ([7107076](https://github.com/s-hirano-ist/s-private/commit/7107076ec0b9f2baa7bb841e5268081661839bfe))
* **deps:** update node.js to 4660b1c ([033c393](https://github.com/s-hirano-ist/s-private/commit/033c3936aaaf4b8cb6513ae05afbe362671f8547))
* hoist RegExp patterns to module scope ([f438aa5](https://github.com/s-hirano-ist/s-private/commit/f438aa525f1432e5679ae32aae1f146e43e1b884))
* use toSorted() instead of sort() for immutable array sorting ([2177868](https://github.com/s-hirano-ist/s-private/commit/21778686e0f0399ed04a4cb7baad176bae5c0c8f))

## [10.12.1](https://github.com/s-hirano-ist/s-private/compare/s-private-v10.12.0...s-private-v10.12.1) (2026-02-01)


### Bug Fixes

* biome ([4d1f56e](https://github.com/s-hirano-ist/s-private/commit/4d1f56e87e2c6c736e24e916a4080870354aa5ae))
* delete button test ([d084bfc](https://github.com/s-hirano-ist/s-private/commit/d084bfce2081c5f79395dac97bf8c984aa9b85d3))
* issues ([54e20a4](https://github.com/s-hirano-ist/s-private/commit/54e20a4b5dce82981cf5ef6c739a3a4fb7c3d31c))
* next analyze ([dca1f7d](https://github.com/s-hirano-ist/s-private/commit/dca1f7da7f8e52d2603214a8b39179f63625f8f6))
* **parallel-routes:** return null instead of notFound in default.tsx ([6e38757](https://github.com/s-hirano-ist/s-private/commit/6e38757c20a6ef748ba3346a822757ab8fa01334))
* transaction error ([5ea7c6e](https://github.com/s-hirano-ist/s-private/commit/5ea7c6e2d7f5efca605c88d57797c4824f37b2b4))


### Documentation

* add ddd and review skills and issues ([e9af323](https://github.com/s-hirano-ist/s-private/commit/e9af3234eb57b9c5e900c49dca09428e7b1cbc04))
* add issue description ([bfb1de0](https://github.com/s-hirano-ist/s-private/commit/bfb1de0b2aff331ecabbfa54e91f4d709af39539))
* add issues ([6245278](https://github.com/s-hirano-ist/s-private/commit/62452786d19432de73a61bb770b5f138daddaf82))
* add review issues ([2b8b7d8](https://github.com/s-hirano-ist/s-private/commit/2b8b7d8476f388ed77c7b4cd0ac50b67dc38fdc5))
* add sample prompts ([fcbbb7b](https://github.com/s-hirano-ist/s-private/commit/fcbbb7bee5b0ee821fa2e8044b80edeee16ba5ca))
* fix issue workflow to run pnpm check:fix ([e5e58f3](https://github.com/s-hirano-ist/s-private/commit/e5e58f367a8e2365b5c53bb1690d4c7dfdd721d7))
* fix skills ([f9f1fce](https://github.com/s-hirano-ist/s-private/commit/f9f1fce279a67c65868e549a1c1ca876973a6f14))
* **FormDropdownInput:** document state management pattern rationale ([d6de419](https://github.com/s-hirano-ist/s-private/commit/d6de4191f9226861d0ea43e69b80aaa3e9a42cc2))


### Maintenance

* add issues ([f46e6f9](https://github.com/s-hirano-ist/s-private/commit/f46e6f9d2db8e2c1ed12d92cfbb5db5f1fd56055))
* add issues ([f669224](https://github.com/s-hirano-ist/s-private/commit/f6692247aa2e9e367c1e63b02dbf7a6aba5a508c))
* add issues ([86a3b7a](https://github.com/s-hirano-ist/s-private/commit/86a3b7a39f6bd336a624c644abe535c5d06f909c))
* add issues ([0a8f3c5](https://github.com/s-hirano-ist/s-private/commit/0a8f3c5d5648dfb58cc9d15947ab8b09fd562368))
* add skills ([af9df12](https://github.com/s-hirano-ist/s-private/commit/af9df1251a6b77c30006ee0cd5be42b235243eb8))
* **BaseCardStack:** improve render props with typed object parameter ([271e00a](https://github.com/s-hirano-ist/s-private/commit/271e00aaae97cb839e14a46a547753d2e4a13460))
* **BaseCardStackWrapper:** use children-as-function pattern ([bc898cd](https://github.com/s-hirano-ist/s-private/commit/bc898cde8bce3fcb849d60e7c248c9922609e482))
* **books:** parallelize image upload operations ([52e4220](https://github.com/s-hirano-ist/s-private/commit/52e4220a6406402c96462a388c5cb21d126f0092))
* **Button:** migrate from forwardRef to React 19 ref prop ([5ec03ee](https://github.com/s-hirano-ist/s-private/commit/5ec03eec0c8ba442bf6711f0f7a7260b3d21b97a))
* **Card:** migrate all Card components from forwardRef to React 19 pattern ([f97f0c9](https://github.com/s-hirano-ist/s-private/commit/f97f0c9c1c328936dd346a9fcd578423aa46f67b))
* cleanup import types and delete resolved issue files ([15f8b07](https://github.com/s-hirano-ist/s-private/commit/15f8b0766ac5b4f7b56721bf16225c55ea602f53))
* **DeleteButtonWithModal:** use reducer for explicit state machine ([d1fcd6e](https://github.com/s-hirano-ist/s-private/commit/d1fcd6e761e765434c66085d6de9781769541062))
* **DialogContent:** replace boolean prop with size variant ([d7cb56b](https://github.com/s-hirano-ist/s-private/commit/d7cb56bc5132a426225102199c125b244d4a7246))
* **DropdownMenu:** migrate 5 components to React 19 ref-as-prop pattern ([e3004fa](https://github.com/s-hirano-ist/s-private/commit/e3004fa00c8aa1ef6848571fcf9033eb018340a6))
* **Footer:** use URL as single source of truth for layout state ([92c6ed4](https://github.com/s-hirano-ist/s-private/commit/92c6ed4d239fee5c21f49d0ae55c348c9cad2e16))
* **FormInputWithButton:** use key-based re-mount instead of useEffect ([673ba1b](https://github.com/s-hirano-ist/s-private/commit/673ba1bb10317fd8b49750cc71a74dfaddb1b9dc))
* **GenericFormWrapper:** derive form values with useMemo ([1c5a86b](https://github.com/s-hirano-ist/s-private/commit/1c5a86b086bbadb9afdceb39c05e88d5ab5b8915))
* **GenericFormWrapper:** migrate useContext to React 19 use() API ([8a01382](https://github.com/s-hirano-ist/s-private/commit/8a01382b763448a9500d4fe253d8b7873d0ed714))
* **GenericFormWrapper:** sync props during render instead of useEffect ([cf6b62e](https://github.com/s-hirano-ist/s-private/commit/cf6b62e1635d831f89f0a4a463d0980b9d3344b2))
* get articles export ([5f81e03](https://github.com/s-hirano-ist/s-private/commit/5f81e03f5ee224e7857c20d2d5f132ab7b775a92))
* **ImageCard:** replace boolean props with composition pattern ([d292ae5](https://github.com/s-hirano-ist/s-private/commit/d292ae54ae20f6fd31423d9903371f045f8481eb)), closes [#001](https://github.com/s-hirano-ist/s-private/issues/001)
* **images:** parallelize image upload operations ([00cd4a4](https://github.com/s-hirano-ist/s-private/commit/00cd4a4d5f7dcf796d22b397fceb1bc9dacb2739))
* **ImageStack:** replace boolean prop with composition pattern ([9274def](https://github.com/s-hirano-ist/s-private/commit/9274deff7901aaaabd442b1c83fbfcacd125d025))
* **LazyTabContent:** replace boolean prop with loading strategy ([f92521f](https://github.com/s-hirano-ist/s-private/commit/f92521f59f44df0cee560c0ea3cbf090667e771f))
* **LinkCard:** replace boolean props with composition pattern ([ea13117](https://github.com/s-hirano-ist/s-private/commit/ea13117b156c78fa2412efedf76c58cd25549dfa)), closes [#002](https://github.com/s-hirano-ist/s-private/issues/002)
* migrate Dialog forwardRef and use Set for locale lookup ([befdeda](https://github.com/s-hirano-ist/s-private/commit/befdedaeeda7661f83659df65ac8ed6462e8cdfb))
* migrate Input forwardRef and fix FormDropdownInput rerender ([3c335b8](https://github.com/s-hirano-ist/s-private/commit/3c335b84c0ee042b956486f5af8c0102de2a4535))
* migrate Label forwardRef and fix FormDropdownInput defaults ([8ea179d](https://github.com/s-hirano-ist/s-private/commit/8ea179d40ad413ebd1f5c3c17c39c0337fe4f4c7))
* migrate Textarea forwardRef and fix LazyTabContent memo defaults ([66d8136](https://github.com/s-hirano-ist/s-private/commit/66d8136507e5a0349b30a08de9514f91351fcd37))
* **nav:** use Set for O(1) key lookups in Footer and RootTab ([0aa2cd1](https://github.com/s-hirano-ist/s-private/commit/0aa2cd1c388a868ef552c6991fb5edb88b8bbf69))
* **Pagination:** migrate 2 components to React 19 ref-as-prop pattern ([969a52c](https://github.com/s-hirano-ist/s-private/commit/969a52cd7be381c0642581246aad245426909cbc))
* parallel issue ([843faf7](https://github.com/s-hirano-ist/s-private/commit/843faf791dae5a6c82fb9429734694dd06006605))
* **Popover:** migrate PopoverContent to React 19 ref-as-prop pattern ([cbeeeec](https://github.com/s-hirano-ist/s-private/commit/cbeeeec2c2c1237cf9d067a9a6a203b9d050b188))
* remove unnecessary try-catch blocks that only re-throw errors ([003db18](https://github.com/s-hirano-ist/s-private/commit/003db1885fb18a8b4db45db0d53d05969872e9d6))
* remove unnecessary try-catch blocks that only re-throw errors ([1ca50fd](https://github.com/s-hirano-ist/s-private/commit/1ca50fd403be98a83b21f682b9ee584f9bfa85c5))
* remove useMemo from simple boolean expression ([617b688](https://github.com/s-hirano-ist/s-private/commit/617b688bd50c8d1a3f59acf8d2a1320e42635bee))
* remove useMemo from simple boolean expression ([aa83475](https://github.com/s-hirano-ist/s-private/commit/aa834756b7a511a13214e839fdddd4c6f70e5b04))
* replace useMemo with useCallback for function memoization ([731a189](https://github.com/s-hirano-ist/s-private/commit/731a1898dbf619bc0e346b1664c06fa6769c18c4))
* **RootTab:** use URL as single source of truth for tab state ([18a9b5e](https://github.com/s-hirano-ist/s-private/commit/18a9b5e178134c6c236218fe359eca26dd604798))
* **search:** cache query.toLowerCase() outside sort loop ([02cb4d7](https://github.com/s-hirano-ist/s-private/commit/02cb4d78612489a895a0bfa8540523c6bcb82510))
* **search:** use Set for O(1) content type lookups ([22c8b94](https://github.com/s-hirano-ist/s-private/commit/22c8b94a4e55ce2ff63c3267759f4c95c6897227))
* small code base issues ([04b632b](https://github.com/s-hirano-ist/s-private/commit/04b632bf99b9c73b8ed1d891a45b6e8032fe44d3))
* **Tabs:** migrate 3 components to React 19 ref-as-prop pattern ([0e9a4b9](https://github.com/s-hirano-ist/s-private/commit/0e9a4b92028ff66bfeeb30aa452d98923ce9be03))

## [10.12.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v10.11.0...s-private-v10.12.0) (2026-01-31)


### Features

* change bundler from nodenext to esnext ([9883cdc](https://github.com/s-hirano-ist/s-private/commit/9883cdc3e981b96977b9d11952844d7849fcebb9))


### Maintenance

* **deps:** lock file maintenance ([8d01f20](https://github.com/s-hirano-ist/s-private/commit/8d01f20ff74b237cbca17b2c4f9d615a03e664c1))

## [10.11.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v10.10.0...s-private-v10.11.0) (2026-01-31)


### Features

* add skills ([d44828b](https://github.com/s-hirano-ist/s-private/commit/d44828b761220ffbc6a1d541bda9fe3a04b98ad4))
* upgrade nextjs to v16 ([4b79536](https://github.com/s-hirano-ist/s-private/commit/4b79536cc1e79f76c443892222cf0eb68b46d133))
* upgrade nextjs v16 ([46947ef](https://github.com/s-hirano-ist/s-private/commit/46947ef0f4418028a54844da3e87075e044e115f))


### Bug Fixes

* middleware to proxy ([bd1ba23](https://github.com/s-hirano-ist/s-private/commit/bd1ba23c07b7588fc7203fc6daa07d5ec1c9316c))


### Documentation

* add issues ([7d8bfe2](https://github.com/s-hirano-ist/s-private/commit/7d8bfe2579d6b23206e91aacf74b3b69f5789754))
* add issues ([936b8c4](https://github.com/s-hirano-ist/s-private/commit/936b8c4be394588eb20e6756973339c37c712366))


### Maintenance

* **deps:** update dependency @next/bundle-analyzer to v16 ([b583c5d](https://github.com/s-hirano-ist/s-private/commit/b583c5deeff26621675d67bef52993a2c33916ea))
* **deps:** update dependency @next/bundle-analyzer to v16 ([8fae205](https://github.com/s-hirano-ist/s-private/commit/8fae205a9e101a36ac0e7191550588ee21ba1efb))
* **deps:** update dependency next-intl to v4.8.0 ([f213849](https://github.com/s-hirano-ist/s-private/commit/f2138494d443a537d9fe530ca914de4eccad8bac))
* **deps:** update dependency next-intl to v4.8.0 ([4097b47](https://github.com/s-hirano-ist/s-private/commit/4097b47aa02e4975a5a8dfdf6367e74248c884b2))
* **deps:** update github actions ([0392f35](https://github.com/s-hirano-ist/s-private/commit/0392f35f6bdd9f4cd056f177ecd16461aa40429e))
* **deps:** update github actions ([75de3dd](https://github.com/s-hirano-ist/s-private/commit/75de3dd423cf12a8990a2d5f2ceb3ef808e1061b))
* **deps:** update minor ([9bb46de](https://github.com/s-hirano-ist/s-private/commit/9bb46debb94d97101d054698ceb421183e6275c9))
* **deps:** update pnpm to v10.28.2 ([4cf4943](https://github.com/s-hirano-ist/s-private/commit/4cf4943d91d4148099a9aab99a10f3e63cb237b6))
* **deps:** update pnpm to v10.28.2 ([2f782ed](https://github.com/s-hirano-ist/s-private/commit/2f782eded8533408580fcd07213cbd2405e35397))

## [10.10.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v10.9.2...s-private-v10.10.0) (2026-01-28)


### Features

* **ui:** add Storybook stories for Pagination, Popover, Drawer, Command ([fb291d7](https://github.com/s-hirano-ist/s-private/commit/fb291d7946b964c2e5e985975524349325a495af))


### Bug Fixes

* minio storage ([c596aac](https://github.com/s-hirano-ist/s-private/commit/c596aac94ccc5bcddfa8c5932245c24e7d7c2151))


### Documentation

* **articles:** add unit tests for CategoryService ([f210411](https://github.com/s-hirano-ist/s-private/commit/f210411fd5b6dd5709bbbc0eddf3370173d87e03))
* **articles:** add unit tests for CategoryService ([7792e78](https://github.com/s-hirano-ist/s-private/commit/7792e7800bcdb0d1f8be1f30ffa2e916ae6d8858))


### Maintenance

* change Biome noExplicitAny rule from off to warn ([6f51b7d](https://github.com/s-hirano-ist/s-private/commit/6f51b7d27513d7b0eea9aab081bdcc50e339a988))
* **deps:** update dependency next to v15.5.10 [security] ([bd5ef59](https://github.com/s-hirano-ist/s-private/commit/bd5ef5986a59937ec22de0f38b941897b28c7bcf))
* **deps:** update dependency next to v15.5.10 [security] ([2472a6a](https://github.com/s-hirano-ist/s-private/commit/2472a6a5eabd8f4695eb01fb3ce5c216c0fd2118))
* **images:** replace any types with proper branded types in test ([792f377](https://github.com/s-hirano-ist/s-private/commit/792f377fc64ab0dfa8a3dfb34cda3fdf3d640ff5))
* improve biome-ignore comments with specific rule names ([698efe8](https://github.com/s-hirano-ist/s-private/commit/698efe8f3f6b70aaaacfa623a09d228d3cb8435d))

## [10.9.2](https://github.com/s-hirano-ist/s-private/compare/s-private-v10.9.1...s-private-v10.9.2) (2026-01-28)


### Documentation

* delete issue ([c2a494c](https://github.com/s-hirano-ist/s-private/commit/c2a494cd4b8bc5b547998d2381a41f046b1dc944))


### Maintenance

* add files ([02b2de6](https://github.com/s-hirano-ist/s-private/commit/02b2de6affffbe7e669f70364cd03a516a59fe30))
* **deps:** update dependency @chromatic-com/storybook to v5 ([4ef05c7](https://github.com/s-hirano-ist/s-private/commit/4ef05c7d9725baa922d4692451c0a6381ca1a024))
* **deps:** update dependency @chromatic-com/storybook to v5 ([96fb172](https://github.com/s-hirano-ist/s-private/commit/96fb172f906f1e241b896af2a46a154150b32021))
* **deps:** update node.js to v24.13.0 ([0de9443](https://github.com/s-hirano-ist/s-private/commit/0de9443758f74a4ccc0e77ba998983d08b939276))
* **deps:** update node.js to v24.13.0 ([bd21320](https://github.com/s-hirano-ist/s-private/commit/bd213207e7d241e9b5c6dcf1333fbe27632a4bf1))
* **deps:** update pnpm to v10.28.1 ([8c229c0](https://github.com/s-hirano-ist/s-private/commit/8c229c0cbd48a33989347f61e423e6d8f4e4751e))
* **deps:** update pnpm to v10.28.1 ([13ea8a8](https://github.com/s-hirano-ist/s-private/commit/13ea8a8f0bf77f384ad7f3d9069b0b11aa997030))
* small issues ([f673de3](https://github.com/s-hirano-ist/s-private/commit/f673de3b42649238b3f627285e8b76a4bf4a9b24))
* use plan dir ([84cc59a](https://github.com/s-hirano-ist/s-private/commit/84cc59a8a2d45f9ab69e9acc0620dc3738bd3996))

## [10.9.1](https://github.com/s-hirano-ist/s-private/compare/s-private-v10.9.0...s-private-v10.9.1) (2026-01-25)


### Bug Fixes

* docs build ([9ec284c](https://github.com/s-hirano-ist/s-private/commit/9ec284c92d3cf7f3a1bb185c25dcaa67dd940bd0))


### Maintenance

* **deps:** update patch ([230a388](https://github.com/s-hirano-ist/s-private/commit/230a3885b92b61f23b2a9aeaf9f184dad44d340c))
* **deps:** update patch ([53c521e](https://github.com/s-hirano-ist/s-private/commit/53c521e74d0a19db7368c2d5d76e64be9492ff3b))
* downgrade prisma acc ([1f37992](https://github.com/s-hirano-ist/s-private/commit/1f37992542311db5d710282ad63bed78c78ffd66))
* downgrade prisma acc ([046ce11](https://github.com/s-hirano-ist/s-private/commit/046ce11f042a6b2bb8a0b8f4f64c39f5cffcd34b))
* small issues ([dea2a66](https://github.com/s-hirano-ist/s-private/commit/dea2a660b7d100713839a981124678069cc88113))

## [10.9.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v10.8.4...s-private-v10.9.0) (2026-01-20)


### Features

* enhance repositories with DTOs for books, images, and notes ([7cc3bb4](https://github.com/s-hirano-ist/s-private/commit/7cc3bb415f0802bea6613025fb9c594c5109843d))


### Bug Fixes

* ddd issues and small fixes ([3dd6f3c](https://github.com/s-hirano-ist/s-private/commit/3dd6f3c89424391db13e3a30d8b57c10ac437cd6))
* tests ([9ffeeea](https://github.com/s-hirano-ist/s-private/commit/9ffeeea1defffc8d1668c2d1d8bb5d3c2cea62c4))


### Maintenance

* add reviewer to update reports pull request ([48fc68e](https://github.com/s-hirano-ist/s-private/commit/48fc68e6269a392aa6c01f2139e02edebbe00a20))
* DDD原則からの逸脱に関するドキュメントを作成し、状態遷移ルールの分散を削除 ([d834c43](https://github.com/s-hirano-ist/s-private/commit/d834c4374888af6d0347399edfdb7b58b98ba709))
* DDD原則からの逸脱に関するドキュメントを追加し、設計判断と理由を明確化 ([fc2992d](https://github.com/s-hirano-ist/s-private/commit/fc2992d04be387cf2fa7623ca3856a8ae8cf1f07))
* **deps:** lock file maintenance ([f0e7a41](https://github.com/s-hirano-ist/s-private/commit/f0e7a41c779f7848672d26e318694041ffef5f46))
* **deps:** lock file maintenance ([e9f47b7](https://github.com/s-hirano-ist/s-private/commit/e9f47b79a0446bdf4f5d384140296bb7bcb2204b))
* **deps:** update github actions ([a5561a5](https://github.com/s-hirano-ist/s-private/commit/a5561a5be8a3ebff1343e91f1b0c52d8b18009cd))
* **deps:** update httpd:2.4.66 docker digest to dd17859 ([e099155](https://github.com/s-hirano-ist/s-private/commit/e099155e40b005e57c1027660e58dac43a13a1b5))
* **deps:** update minor ([0e78a8a](https://github.com/s-hirano-ist/s-private/commit/0e78a8a4944cc371a25cfe8f0b3be2ef93f5232b))
* **deps:** update minor ([13d3547](https://github.com/s-hirano-ist/s-private/commit/13d35473c047d5c1f46f03d065670aa9f8ff6ef4))
* **deps:** update node.js to 7326fb2 ([fe07757](https://github.com/s-hirano-ist/s-private/commit/fe07757fe6bdea7e877bec32784e485ff2795905))
* dir names ([0c7eb7d](https://github.com/s-hirano-ist/s-private/commit/0c7eb7dc33b751bb62205386e072fa18e5d25c15))
* dirs ([fcca9cb](https://github.com/s-hirano-ist/s-private/commit/fcca9cb105b3f1b42e261e35859908c4aee0770e))
* enable automerge for lockfile maintenance ([6572776](https://github.com/s-hirano-ist/s-private/commit/6572776b3d95eb7dee2a4986641ca86da98d159c))
* enable automerge for lockfile maintenance ([adabb45](https://github.com/s-hirano-ist/s-private/commit/adabb45dd8d63a61e78fe3a40d4689f9464336f6))
* entities ([96e8bc3](https://github.com/s-hirano-ist/s-private/commit/96e8bc322aff1482b083db3559a1e45d22d78f1f))
* fix knip issues ([1d4aeb8](https://github.com/s-hirano-ist/s-private/commit/1d4aeb8b1b0e6277c91d5171781b133b75b61872))
* image parser ([5a49fa9](https://github.com/s-hirano-ist/s-private/commit/5a49fa945e424a53d868bc175115f224be72500f))
* image parser ([4f3dfd0](https://github.com/s-hirano-ist/s-private/commit/4f3dfd0598c3bdc0992449c40de065d1e4ab41b8))
* implement domain service factory for dependency injection and update service instantiation in article, book, and note actions ([bc4685f](https://github.com/s-hirano-ist/s-private/commit/bc4685fb11696c3e3dcfa42adad8f3ed038453a6))
* makeStatusをmakeExportedStatusおよびmakeUnexportedStatusに置き換え、コードの一貫性を向上 ([265d317](https://github.com/s-hirano-ist/s-private/commit/265d3173a73db0c7aaaac91a58c90c4087a61f97))
* pass layout parameter to image pagination links ([0a1cc50](https://github.com/s-hirano-ist/s-private/commit/0a1cc508f1d6e9aa8a943a88438923ecbde06a9e))
* refactor coding pattern names ([4713693](https://github.com/s-hirano-ist/s-private/commit/4713693d26d11ff16c931fa81728d2eb6a2b5533))
* refactor format fixes and docs ([279b4fd](https://github.com/s-hirano-ist/s-private/commit/279b4fdf9deee48b170cf5911a32f9ccaf12693e))
* remove categoryId from article creation and related tests to streamline ID generation ([295751c](https://github.com/s-hirano-ist/s-private/commit/295751c8e7006eeab359ebe267a102d239a425b5))
* remove security audit file for deprecated vulnerability information ([92bdef5](https://github.com/s-hirano-ist/s-private/commit/92bdef540f4cf399b0e0b67634f3f7ca23943c45))
* remove unused export functions from entity files ([b449342](https://github.com/s-hirano-ist/s-private/commit/b4493425bfde38b0a358d114c83b04f40b6ee54d))
* replace biome commands with check commands for consistency and clarity ([53e039a](https://github.com/s-hirano-ist/s-private/commit/53e039a07949557f1736b00486f1c73587a39170))
* restructure documentation for clarity and organization ([7359c6b](https://github.com/s-hirano-ist/s-private/commit/7359c6b5e21c291e04db9e8d5b3addf656b43e63))
* ドキュメントのファイルパスを修正し、整合性を向上 ([ce64c9c](https://github.com/s-hirano-ist/s-private/commit/ce64c9cc11e660e64bd67e5788477a1eea9b28e9))
* 各種ドメインルールと改善案を文書化し、状態遷移やリポジトリの戻り値型を統一 ([5f01b7f](https://github.com/s-hirano-ist/s-private/commit/5f01b7f3f119e2e9459b1057eae721962deb518f))
* 画像、記事、書籍エンティティの制約を強化し、ファイルサイズを修正 ([a18bd82](https://github.com/s-hirano-ist/s-private/commit/a18bd82130d6edbd3006d1b5b1ce1abaa2eea871))

## [10.8.4](https://github.com/s-hirano-ist/s-private/compare/s-private-v10.8.3...s-private-v10.8.4) (2026-01-05)


### Bug Fixes

* add unoptimized attribute to NextImage in ImageCard component ([adffc97](https://github.com/s-hirano-ist/s-private/commit/adffc978190dd0e658311709c2f4a0471d260a31))
* add unoptimized attribute to NextImage in ImageCard component ([e6949d3](https://github.com/s-hirano-ist/s-private/commit/e6949d3ed862c2bcfe59d09026f8065094bba0bc))


### Maintenance

* **deps:** update dependency knip to v5.79.0 ([d8577ae](https://github.com/s-hirano-ist/s-private/commit/d8577ae0a4eb00bdf92fe818d85db25a2bb21b0d))
* **deps:** update httpd:2.4.66 docker digest to e19cdd6 ([f297183](https://github.com/s-hirano-ist/s-private/commit/f29718384fa8dc3e52dfb30928988c78904af7bd))
* **deps:** update node.js to b83af04 ([e595a75](https://github.com/s-hirano-ist/s-private/commit/e595a75eea2ae7eeccf0c9a67c3b84956e61e995))
* **deps:** update pnpm to v10.27.0 ([43c7e36](https://github.com/s-hirano-ist/s-private/commit/43c7e36b969cd02a0b61ac16d83a2f1f9a3ac9b0))

## [10.8.3](https://github.com/s-hirano-ist/s-private/compare/s-private-v10.8.2...s-private-v10.8.3) (2026-01-04)


### Bug Fixes

* skip existing Markdown files during export and improve logging ([6d67e69](https://github.com/s-hirano-ist/s-private/commit/6d67e6972934e0f48d233617986c5c3f9d0d65bd))
* skip existing Markdown files during export and improve logging ([db69ef0](https://github.com/s-hirano-ist/s-private/commit/db69ef05a0dfc23c4cedb8a94237e3ceff3dd82e))

## [10.8.2](https://github.com/s-hirano-ist/s-private/compare/s-private-v10.8.1...s-private-v10.8.2) (2026-01-04)


### Bug Fixes

* correct output directory and improve image download logic ([ed0c19e](https://github.com/s-hirano-ist/s-private/commit/ed0c19ebeca63c41717423aaed52489569b9b6d1))
* correct output directory and improve image download logic ([639b1e3](https://github.com/s-hirano-ist/s-private/commit/639b1e3c39d820572e631f16c73ca298665dd60c))

## [10.8.1](https://github.com/s-hirano-ist/s-private/compare/s-private-v10.8.0...s-private-v10.8.1) (2026-01-04)


### Bug Fixes

* skip existing book images during download ([46ceb0a](https://github.com/s-hirano-ist/s-private/commit/46ceb0adf148add46e33e069d2a7828c0b09c449))
* skip existing book images during download ([cc103e2](https://github.com/s-hirano-ist/s-private/commit/cc103e28d76cad52f1fb76b2b37a6cb7d9fa1894))

## [10.8.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v10.7.1...s-private-v10.8.0) (2026-01-04)


### Features

* add books add ([c1c0a57](https://github.com/s-hirano-ist/s-private/commit/c1c0a5751bc976233db29c329e8d826b7d57534a))
* add books image dumper ([09f10c3](https://github.com/s-hirano-ist/s-private/commit/09f10c395cb8fdd01bfb1363421a22b844d0b457))
* add image pagination ([77bc68e](https://github.com/s-hirano-ist/s-private/commit/77bc68eae8af761c59e03f993adb662d242e865c))
* add image pagination ([f9dff68](https://github.com/s-hirano-ist/s-private/commit/f9dff684186e4775333a41ea6be41c36f3d0086b))


### Bug Fixes

* compose.yaml image error ([5c24ad7](https://github.com/s-hirano-ist/s-private/commit/5c24ad7c041b6d64b629f92e6813c19ca55aebce))
* fetch books ([bae058a](https://github.com/s-hirano-ist/s-private/commit/bae058a8b3c1685e9c4236a890ecc2814c002c57))
* fetch books ([5f27f7e](https://github.com/s-hirano-ist/s-private/commit/5f27f7e21fa0cbf244ff7a036010c0c54c8eba72))
* page size ([f38cfb7](https://github.com/s-hirano-ist/s-private/commit/f38cfb78997170e107afafc510cbc31716bd30af))


### Documentation

* fix tests for image-stack paging ([aab5f67](https://github.com/s-hirano-ist/s-private/commit/aab5f6789551958e886eb0d712766d9a8f1172b9))


### Maintenance

* add mcp for nextjs ([f3856e6](https://github.com/s-hirano-ist/s-private/commit/f3856e613e618221f919ba06dc30bbf84b64fb6d))
* refactor dockerfile ([b9b3dfb](https://github.com/s-hirano-ist/s-private/commit/b9b3dfb7a138abe167b3055d26ba4f6ded51447e))
* remove caching logic from getBooksImageFromStorage and getImagesFromStorage ([52b759f](https://github.com/s-hirano-ist/s-private/commit/52b759f76055af09dcb4b4b9ad558366b8af5633))
* small issues ([f76356b](https://github.com/s-hirano-ist/s-private/commit/f76356b854f14ed2c453511e1b9ba936999d69fd))

## [10.7.1](https://github.com/s-hirano-ist/s-private/compare/s-private-v10.7.0...s-private-v10.7.1) (2026-01-04)


### Bug Fixes

* update image fetch script to use process.cwd() for output directory ([d528822](https://github.com/s-hirano-ist/s-private/commit/d528822d6387e439b38dbd5604112952188f24f1))
* update image fetch script to use process.cwd() for output directory ([729daee](https://github.com/s-hirano-ist/s-private/commit/729daee3dafc4314ee088b47feef88e70f40c870))


### Maintenance

* **deps:** update dependency @types/node to v24 ([e9ba99d](https://github.com/s-hirano-ist/s-private/commit/e9ba99d8b386ef47c46c9ba061b805c31fdd0c32))
* **deps:** update dependency glob to v13 ([bedb4ca](https://github.com/s-hirano-ist/s-private/commit/bedb4cae7c5ba9ef601021782c6c74529fa3a2ed))
* **deps:** update dependency jsdom to v27 ([05868e1](https://github.com/s-hirano-ist/s-private/commit/05868e16f8983f75ac4b8629da06432e5d664f84))
* **deps:** update minor ([6de2691](https://github.com/s-hirano-ist/s-private/commit/6de2691b0fe34c2ed5e38ebca0d87dcf40f16121))
* **deps:** update minor ([82e23b1](https://github.com/s-hirano-ist/s-private/commit/82e23b143246cdb9a83e6a878d6b636919218203))
* **deps:** update pnpm to v10.26.2 ([444e177](https://github.com/s-hirano-ist/s-private/commit/444e1772195be3f4892d4ec995525850c4a8f1cf))

## [10.7.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v10.6.0...s-private-v10.7.0) (2025-12-27)


### Features

* add ddd for scripts ([6ebf1e5](https://github.com/s-hirano-ist/s-private/commit/6ebf1e54aa6aef4b96b3dc59a17266a863bdd072))
* add ddd for scripts ([0480f69](https://github.com/s-hirano-ist/s-private/commit/0480f692f6fc4813569225727ff7276db47b18d8))


### Maintenance

* add ESLint configuration and update lint inspector script ([9f05c93](https://github.com/s-hirano-ist/s-private/commit/9f05c939b7e9150a9c30f3664590f5e2ba2d6048))
* add Japanese translations for UI messages in article form client ([b2faf65](https://github.com/s-hirano-ist/s-private/commit/b2faf65f101a3caabf83e053c59a6798a108e928))
* add prisma studio script to package.json ([fd4bbcd](https://github.com/s-hirano-ist/s-private/commit/fd4bbcd4e2248fc27c7eb0dcce8c59be3397230d))
* delete no used entities ([b66e072](https://github.com/s-hirano-ist/s-private/commit/b66e07271ad57d522284732197d735679946a67c))
* delete todo ([6068d32](https://github.com/s-hirano-ist/s-private/commit/6068d32dc8e762bbe914a0767846ac0b71cbed7e))
* **deps:** update dependency glob to v11.1.0 [security] ([9b31bbc](https://github.com/s-hirano-ist/s-private/commit/9b31bbc5e91836d2e9a48b0d34a665a52b9200d6))
* **deps:** update dependency glob to v11.1.0 [security] ([0f43a9b](https://github.com/s-hirano-ist/s-private/commit/0f43a9bae49a7e8d3fa520d3b4e9238310abf34d))
* small fixes ([0a48dd1](https://github.com/s-hirano-ist/s-private/commit/0a48dd19a53098bfedc1caeaf6eb925e0645a322))
* update test scripts and configuration for Vitest and Playwright integration ([fed459c](https://github.com/s-hirano-ist/s-private/commit/fed459ce4ca3a26b01efff92b25f718441a3640e))

## [10.6.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v10.5.2...s-private-v10.6.0) (2025-12-27)


### Features

* add rag ([b41c0bd](https://github.com/s-hirano-ist/s-private/commit/b41c0bdd7964f9fd3f32d2a5678869b20e327536))
* add rag scripts ([460dd43](https://github.com/s-hirano-ist/s-private/commit/460dd438c487794c3624700eca9d7c2685145778))


### Bug Fixes

* correct embedding pipeline initialization ([3379ae1](https://github.com/s-hirano-ist/s-private/commit/3379ae19b382a04b62b71ff5f592d0f42969b230))
* correct path for fetched URLs file ([d5b3d76](https://github.com/s-hirano-ist/s-private/commit/d5b3d761043b60c9ba86340c31f20d0ae1f3551b))


### Maintenance

* remove test functions for chunking and embedding ([0fbd5ca](https://github.com/s-hirano-ist/s-private/commit/0fbd5ca5910df38ef5e264d9d49eccdef9d9089e))

## [10.5.2](https://github.com/s-hirano-ist/s-private/compare/s-private-v10.5.1...s-private-v10.5.2) (2025-12-27)


### Bug Fixes

* test errors ([d905ecc](https://github.com/s-hirano-ist/s-private/commit/d905ecc9e4ef8fc17d025273a4af786b08f3be4d))
* update Prisma client configuration and exports ([b146716](https://github.com/s-hirano-ist/s-private/commit/b1467167c15cd2420649c7707d52b910a9cfadc6))
* update Prisma client configuration and exports ([3c44639](https://github.com/s-hirano-ist/s-private/commit/3c44639611ca2ad3ee2ca7b5412895f5611d6a60))

## [10.5.1](https://github.com/s-hirano-ist/s-private/compare/s-private-v10.5.0...s-private-v10.5.1) (2025-12-27)


### Bug Fixes

* biome ([963a7ab](https://github.com/s-hirano-ist/s-private/commit/963a7ab4b814bafc0832a212ff0d65eec084a018))
* bundle ([16aab07](https://github.com/s-hirano-ist/s-private/commit/16aab07ffd7db3e7e34a1860a0a48db725c2fa7d))
* ci ([594d0f8](https://github.com/s-hirano-ist/s-private/commit/594d0f8ee4efc76f5e066642f72f57274df810e8))
* errors on s-scripts ([e58a46e](https://github.com/s-hirano-ist/s-private/commit/e58a46e9d1b8bcaad6052ac317a40776c61fa5ec))
* errors on s-scripts ([59ca7d7](https://github.com/s-hirano-ist/s-private/commit/59ca7d7473c6340485ed7c0e7263f13128a3356a))

## [10.5.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v10.4.0...s-private-v10.5.0) (2025-12-27)


### Features

* fix scripts ([1db8ed7](https://github.com/s-hirano-ist/s-private/commit/1db8ed77de1b969ad39f6a4c6cf43e574111beaf))


### Bug Fixes

* dockerfile ([493687a](https://github.com/s-hirano-ist/s-private/commit/493687a46f85a33f7f22855a65b3144b5548e944))


### Maintenance

* update CI workflows and release configuration for scripts package ([e78b18e](https://github.com/s-hirano-ist/s-private/commit/e78b18e37547e925afa05f6014e178e33cc9b772))
* update CI workflows and release configuration for scripts package ([8a81097](https://github.com/s-hirano-ist/s-private/commit/8a81097938b1b2c9a122abf4dd4e6d8abf286d57))

## [10.4.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v10.3.1...s-private-v10.4.0) (2025-12-27)


### Features

* add fetch  scripts ([b523e9f](https://github.com/s-hirano-ist/s-private/commit/b523e9f34c0c6395d505b658c44f4227f386a73e))


### Bug Fixes

* biome ([747e3f3](https://github.com/s-hirano-ist/s-private/commit/747e3f38222bd77fd8a53986e1db9062c9f5d651))
* fetch**s ([8605b17](https://github.com/s-hirano-ist/s-private/commit/8605b175e8324b3804f739eaba1d3fe5f4f8f3a4))


### Maintenance

* --parallel ([5268d99](https://github.com/s-hirano-ist/s-private/commit/5268d99be29ce5379a70fc38d02345559415fda2))
* add mcp ([f4a5834](https://github.com/s-hirano-ist/s-private/commit/f4a58341970c65f84b7e9249d53ec7ca33f51c7b))
* add mcp ([bdc2741](https://github.com/s-hirano-ist/s-private/commit/bdc27417fe0f785d225b0da9d7f1b3df0bb51b5f))
* **deps:** update github actions ([367081b](https://github.com/s-hirano-ist/s-private/commit/367081b917be8192d1dce9fdac908cbe0928b583))
* **deps:** update github actions (major) ([d40518e](https://github.com/s-hirano-ist/s-private/commit/d40518ed228c20997953af829ecaa9b7275a828b))
* **deps:** update minor ([e4e08f8](https://github.com/s-hirano-ist/s-private/commit/e4e08f8ebf435dbeed528491de702a49c14560d9))
* **deps:** update minor ([1c6e1ba](https://github.com/s-hirano-ist/s-private/commit/1c6e1ba6ecd7ad3b8f77e9f929df8d1c76c3eae2))
* **deps:** update pnpm to v10.26.1 ([bbd773e](https://github.com/s-hirano-ist/s-private/commit/bbd773e881bbd6bde0c6457ba709b2cb8b393a60))
* **deps:** update pnpm to v10.26.1 ([a127ff3](https://github.com/s-hirano-ist/s-private/commit/a127ff3000b109b684d5c4067026fa19718e5a60))
* version up ([0179eff](https://github.com/s-hirano-ist/s-private/commit/0179eff7a20c7e6b24370abe16ee121169d834a0))

## [10.3.1](https://github.com/s-hirano-ist/s-private/compare/s-private-v10.3.0...s-private-v10.3.1) (2025-12-21)


### Documentation

* Enhance documentation for notification service and search types ([9ae2a32](https://github.com/s-hirano-ist/s-private/commit/9ae2a3209242791fd72fd0dc5c903eb43756672e))
* Enhance documentation for notification service and search types ([bc7cfda](https://github.com/s-hirano-ist/s-private/commit/bc7cfda6e4caf2d2780c645f9ab1c4c9cf1ff812))

## [10.3.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v10.2.0...s-private-v10.3.0) (2025-12-21)


### Features

* add more docs and refactors on ddd ([ccaccd8](https://github.com/s-hirano-ist/s-private/commit/ccaccd821d45e6f356a5317f93e332bcdb1f3235))
* Enhance documentation and add prop types for UI components ([e1b938f](https://github.com/s-hirano-ist/s-private/commit/e1b938f67621db325f5cdf750feee1b8a423c5bc))


### Documentation

* Add LastUpdated status handling and related tests for articles, books, images, and notes ([ba99665](https://github.com/s-hirano-ist/s-private/commit/ba99665c6788ccb8d7e1f46625ba564cab846016))
* add more docs ([e8b8e1e](https://github.com/s-hirano-ist/s-private/commit/e8b8e1e427a66554d2433652ae2b40553947ca7f))
* add more docs ([1ecc695](https://github.com/s-hirano-ist/s-private/commit/1ecc6950b429ff8fbd8f442ecf527fb8237571b0))
* Add notification package configuration and publishing steps ([f06a1e6](https://github.com/s-hirano-ist/s-private/commit/f06a1e6a046698d03ddef78030f7dce92c521969))
* Add notification package configuration and publishing steps ([c750355](https://github.com/s-hirano-ist/s-private/commit/c75035582052a54f3e099aee4aadb79915e3a081))
* add UpdatedAt schema and factory function with tests ([e751d01](https://github.com/s-hirano-ist/s-private/commit/e751d013be053eb09794342f6093c765a91a6708))
* Enhance Prisma configuration and index documentation with detailed remarks and examples ([98ba04d](https://github.com/s-hirano-ist/s-private/commit/98ba04d9b1d59b75d33f6e05bdc66e7ef3410b66))
* Update required documentation fields in typedoc configuration ([d2d6cd3](https://github.com/s-hirano-ist/s-private/commit/d2d6cd3f03adae089dfc7e5bb9d3d83d1c68a998))


### Maintenance

* add custom value handling and search placeholders to dropdown input components ([3ff08be](https://github.com/s-hirano-ist/s-private/commit/3ff08be04bc4d73cfa21cabb72713f502efac04a))
* add live services section to README with links ([d96ece4](https://github.com/s-hirano-ist/s-private/commit/d96ece4f42e44383134812993b68b5615df0a276))
* add more docs and refactors ([0b0b26f](https://github.com/s-hirano-ist/s-private/commit/0b0b26f8681dec16bf4c224143119e99ca332c6c))
* refactor Popover component usage and improve CommandInput props ([4365de1](https://github.com/s-hirano-ist/s-private/commit/4365de12a086221178597a18b5653b92adaa542c))
* update eslint config to ignore TypeDoc generated files ([deb8299](https://github.com/s-hirano-ist/s-private/commit/deb8299cc18c190f7f031873b45b6e34793936c1))

## [10.2.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v10.1.6...s-private-v10.2.0) (2025-12-20)


### Features

* add s-notification ([4344f0c](https://github.com/s-hirano-ist/s-private/commit/4344f0c0dc3730d16e916c6b4f262f5221303de9))
* add small changes on ux of app ([c5bed5e](https://github.com/s-hirano-ist/s-private/commit/c5bed5eef4d510ca8df2337000807c82ca752e5a))
* update package exports and add transpilePackages for improved module handling ([dbe0a48](https://github.com/s-hirano-ist/s-private/commit/dbe0a483327b865639207a1505ca89b4e802d573))


### Bug Fixes

* sentry warnings ([c4c61b1](https://github.com/s-hirano-ist/s-private/commit/c4c61b1606a257a4078af741209c8666371619a9))
* types of s-ui ([bd77def](https://github.com/s-hirano-ist/s-private/commit/bd77def16e8bc80062a0d3ec4c909037fc292973))


### Documentation

* add documents ([2010d9d](https://github.com/s-hirano-ist/s-private/commit/2010d9dc1e993cb52d899f2aa3279ecacc376dde))
* fix deploy hash ([3b244b8](https://github.com/s-hirano-ist/s-private/commit/3b244b80b02c8e30a74d1e62eafa76dc73f85620))


### Maintenance

* add typecheck ([83d07d4](https://github.com/s-hirano-ist/s-private/commit/83d07d492a64c66fe32c1c16485840acfdde441a))
* **deps:** update patch ([d0a26d0](https://github.com/s-hirano-ist/s-private/commit/d0a26d042a20ace2f89b67f25df92efdd5d74951))
* **deps:** update patch ([612cfa5](https://github.com/s-hirano-ist/s-private/commit/612cfa5cace670a668f9dc3e93473bb139745847))
* downgrade prisma extension ([8d1f7c3](https://github.com/s-hirano-ist/s-private/commit/8d1f7c30c6f4e480ea29b5ccf8c0f852f1212baf))
* fix build of ci ([eee3181](https://github.com/s-hirano-ist/s-private/commit/eee3181f21cecbcfdb03188f2fbcc6ee710d46aa))
* fix knip ([b0a8c36](https://github.com/s-hirano-ist/s-private/commit/b0a8c36dc3b7c0ba3046aa434b1827d59e16b971))

## [10.1.6](https://github.com/s-hirano-ist/s-private/compare/s-private-v10.1.5...s-private-v10.1.6) (2025-12-15)


### Maintenance

* delete article no used codes ([995acec](https://github.com/s-hirano-ist/s-private/commit/995aceca498f739501713524cf5afba2f26b8a6a))
* delete article no used codes ([d914e1a](https://github.com/s-hirano-ist/s-private/commit/d914e1a6c406ab3afce2cf90809f0d89e2c34da7))
* delete books no used codes ([276c2be](https://github.com/s-hirano-ist/s-private/commit/276c2be1d82e383fe49d96e58359fb914d48f862))
* delete images no used codes ([e1494be](https://github.com/s-hirano-ist/s-private/commit/e1494bec6091b8d87d92c358697241b238d05287))
* **deps:** update minor ([aea5033](https://github.com/s-hirano-ist/s-private/commit/aea503303e2c4ef38c69037849f3e0bf6298de5a))
* **deps:** update node.js to v24.12.0 ([992a9b3](https://github.com/s-hirano-ist/s-private/commit/992a9b39ea35648e37a358af133f8c7efd1da256))
* **deps:** update node.js to v24.12.0 ([8ffe9a8](https://github.com/s-hirano-ist/s-private/commit/8ffe9a8db33613e1f1607d53e60b3911a0b68a0a))
* **deps:** update pnpm to v10.25.0 ([99331dc](https://github.com/s-hirano-ist/s-private/commit/99331dce3592ec37a996ad1e5a753cccba37a8fa))
* update notes ([3da40f1](https://github.com/s-hirano-ist/s-private/commit/3da40f1b625a672012ea4c43fe46afb73d5a9ede))

## [10.1.5](https://github.com/s-hirano-ist/s-private/compare/s-private-v10.1.4...s-private-v10.1.5) (2025-12-14)


### Bug Fixes

* add LAST_UPDATED value to Status enum and create migration script ([13b8a00](https://github.com/s-hirano-ist/s-private/commit/13b8a0078ca151ac7304c338aef8f5fdd59b0aa2))
* prisma migrate ([6884f48](https://github.com/s-hirano-ist/s-private/commit/6884f48476cc98b3bd2e76d58c64b367e27fdcf2))
* prisma migrate settings ([289369e](https://github.com/s-hirano-ist/s-private/commit/289369e10d4ade14890464b1564ab8e9ac05505f))
* update prisma config to properly define datasource ([2282d6c](https://github.com/s-hirano-ist/s-private/commit/2282d6c9c692fb0b7889539aa485e541fdf397b9))


### Maintenance

* add dotenv and dev dep ([3273f4e](https://github.com/s-hirano-ist/s-private/commit/3273f4e10f03d57df2751c8205798e2796c92b61))

## [10.1.4](https://github.com/s-hirano-ist/s-private/compare/s-private-v10.1.3...s-private-v10.1.4) (2025-12-14)


### Maintenance

* **deps:** update github actions ([d53e65f](https://github.com/s-hirano-ist/s-private/commit/d53e65feececb6799e869896390f61f3a865c4e0))
* **deps:** update github actions ([fb652d2](https://github.com/s-hirano-ist/s-private/commit/fb652d2b17bdbb6e5c800c72b2a8ca9b00bcaebd))
* **deps:** update node.js to 682368d ([fdaf139](https://github.com/s-hirano-ist/s-private/commit/fdaf139cf7b6244ff6ed69be4d34e790de521e72))
* **deps:** update patch ([99d5ba9](https://github.com/s-hirano-ist/s-private/commit/99d5ba99f33404821624d04db651d8db4d61aaa7))
* **deps:** update patch ([e021e06](https://github.com/s-hirano-ist/s-private/commit/e021e069b5b42978159621c83dc5af0e7954580b))
* downgrad e prisma accelerate ([0120c84](https://github.com/s-hirano-ist/s-private/commit/0120c84f6dd62e46c473bede77ad74a34b236adf))

## [10.1.3](https://github.com/s-hirano-ist/s-private/compare/s-private-v10.1.2...s-private-v10.1.3) (2025-12-12)


### Maintenance

* **deps:** update dependency next to v15.5.8 [security] ([101e3c1](https://github.com/s-hirano-ist/s-private/commit/101e3c147248becdf9c1465ef69ee77dc337b527))
* **deps:** update httpd docker tag to v2.4.66 ([abd1c08](https://github.com/s-hirano-ist/s-private/commit/abd1c080c45ac47fb9842dcf2b6a4ef0a666b787))
* **deps:** update minor ([5fe96c6](https://github.com/s-hirano-ist/s-private/commit/5fe96c6b624dc634d2564e6a2a63ec41466dc4a9))

## [10.1.2](https://github.com/s-hirano-ist/s-private/compare/s-private-v10.1.1...s-private-v10.1.2) (2025-12-07)


### Bug Fixes

* downgrade prisma extension ([fafaee3](https://github.com/s-hirano-ist/s-private/commit/fafaee3c09920476c15db58c00364949ee4554fe))
* knip ([3607890](https://github.com/s-hirano-ist/s-private/commit/36078900b2a9aa6bb62ebe0466bf6892d2d5cab6))


### Documentation

* fix test codes ([1bbc184](https://github.com/s-hirano-ist/s-private/commit/1bbc1842c8ae8abf1cc0771fa9c667201b3bf08c))


### Maintenance

* **deps:** update patch ([e7459f8](https://github.com/s-hirano-ist/s-private/commit/e7459f8af3d316fb1857181836e1c463fe277c8a))
* **deps:** update patch ([8584e1f](https://github.com/s-hirano-ist/s-private/commit/8584e1fe4ebf4c7dc5b360b5592a416c17918803))
* update package.json and pnpm ([b01ccfd](https://github.com/s-hirano-ist/s-private/commit/b01ccfdf2ed33345697aabdb24f442ee0c14e585))
* update package.json and pnpm ([074f7be](https://github.com/s-hirano-ist/s-private/commit/074f7be063029a65282d428dcc1ddd6a29e8b08e))

## [10.1.1](https://github.com/s-hirano-ist/s-private/compare/s-private-v10.1.0...s-private-v10.1.1) (2025-12-05)


### Bug Fixes

* eslint ([35e802c](https://github.com/s-hirano-ist/s-private/commit/35e802ca9f0c0608243b86c645211267e67caa15))
* vitest ([0556792](https://github.com/s-hirano-ist/s-private/commit/055679216a0d657602e79e19030719ce173ac2a9))


### Maintenance

* **deps:** lock file maintenance ([62ab0df](https://github.com/s-hirano-ist/s-private/commit/62ab0df07a091fe1d474d4bcadf2a47e6700dcd0))
* **deps:** update minor ([e409208](https://github.com/s-hirano-ist/s-private/commit/e409208d1d15931cc37a76b58d1344874a16204a))
* **deps:** update minor ([e6b2a67](https://github.com/s-hirano-ist/s-private/commit/e6b2a674f4302229bb1b0ff20fef7b740fd30630))

## [10.1.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v10.0.2...s-private-v10.1.0) (2025-12-05)


### Features

* update release please ([2a943df](https://github.com/s-hirano-ist/s-private/commit/2a943df18e40dee21704820631f06d9f3ce4c92b))


### Bug Fixes

* biome ([5daabe8](https://github.com/s-hirano-ist/s-private/commit/5daabe8bde44a2f215b90afa4446422dbc7577c5))
* biome ([fe211f8](https://github.com/s-hirano-ist/s-private/commit/fe211f8d6d9e3204dcecdb7614731450218807de))
* pnpm lock ([b240bf2](https://github.com/s-hirano-ist/s-private/commit/b240bf26d18aad99e2ccabad09b5e84af789357c))
* test s ([4fe15a0](https://github.com/s-hirano-ist/s-private/commit/4fe15a0e0b7831a073770f8965958ebaea21f876))
* update biome ([06b8b5f](https://github.com/s-hirano-ist/s-private/commit/06b8b5f9884da5e31ebd973914c900e2bb39b747))


### Maintenance

* **deps:** update minor ([0a8e867](https://github.com/s-hirano-ist/s-private/commit/0a8e867cfa9960ac4fef0d92a9a9f8f99bcfd396))
* **deps:** update minor ([be94ee4](https://github.com/s-hirano-ist/s-private/commit/be94ee42302ad60ac51296c209c3da6dd592dc5b))
* **deps:** update patch ([a7018f8](https://github.com/s-hirano-ist/s-private/commit/a7018f8432836b3926154016ee7b8ceb164223ab))
* **deps:** update vitest monorepo to v4 ([95a4400](https://github.com/s-hirano-ist/s-private/commit/95a44006c226458d962873bc0c5de4bfe3936632))
* **deps:** update vitest monorepo to v4 (major) ([d5f3347](https://github.com/s-hirano-ist/s-private/commit/d5f33470bb34c5aae98fd8842b29440d234f1403))
* downgrade eslint vitest ([028aa86](https://github.com/s-hirano-ist/s-private/commit/028aa86c2fbbad71ae193bad5b9a27ea5c498a4a))
* update vitest ([f9b10ca](https://github.com/s-hirano-ist/s-private/commit/f9b10ca7520ec7d84077195ba8c1a9552fae686a))

## [10.0.2](https://github.com/s-hirano-ist/s-private/compare/s-private-v10.0.1...s-private-v10.0.2) (2025-12-04)


### Bug Fixes

* knip ([07ed66c](https://github.com/s-hirano-ist/s-private/commit/07ed66c29ea4ddfa2f41bc022fb65cd4317a1215))
* migrate v7 ([b44272a](https://github.com/s-hirano-ist/s-private/commit/b44272a3e978252d2f31ed04bcea054206d5cfee))


### Maintenance

* change min release age ([d0da148](https://github.com/s-hirano-ist/s-private/commit/d0da1483a402534232b9f22268f498b2c6f5369d))
* change min release age ([44e6c40](https://github.com/s-hirano-ist/s-private/commit/44e6c400fc1d9da880394a675b25c5185189599f))
* **deps:** update dependency next to v15.5.7 [security] ([bb29219](https://github.com/s-hirano-ist/s-private/commit/bb29219a8ddfa2710e2dcbff023cfc0fe5b49584))
* **deps:** update dependency next to v15.5.7 [security] ([ca8908a](https://github.com/s-hirano-ist/s-private/commit/ca8908a196fd137dabd58ce21792975aa826298d))
* **deps:** update github actions ([9dea232](https://github.com/s-hirano-ist/s-private/commit/9dea232715c49c8125c2d0508cd4208fb703f02f))
* **deps:** update github actions ([609054e](https://github.com/s-hirano-ist/s-private/commit/609054e64d3dad4ab8912aaac432494fb1949703))
* **deps:** update pnpm to v10.24.0 ([fa2226b](https://github.com/s-hirano-ist/s-private/commit/fa2226bcca74a0c7f525e0d2e3b0e0cee2b8994d))
* **deps:** update pnpm to v10.24.0 ([176e889](https://github.com/s-hirano-ist/s-private/commit/176e889893946a435ffe6acbf1cec0b69d8a18e0))
* **deps:** update prisma monorepo to v7 ([6f286f1](https://github.com/s-hirano-ist/s-private/commit/6f286f16037776b4b316de7ba3ea60b1cad574f3))
* **deps:** update prisma monorepo to v7 (major) ([b969de5](https://github.com/s-hirano-ist/s-private/commit/b969de524ce1c12665977b099d3069c955b6d1d1))
* more fixes ([9628bfc](https://github.com/s-hirano-ist/s-private/commit/9628bfcfe6e9542e44f84d7b713aeaed52d4439e))
* update nextjs ([6e63a11](https://github.com/s-hirano-ist/s-private/commit/6e63a11a948131b106eb4416cffc1305b21a0dea))

## [10.0.1](https://github.com/s-hirano-ist/s-private/compare/s-private-v10.0.0...s-private-v10.0.1) (2025-11-29)


### Bug Fixes

* biome ([787cb12](https://github.com/s-hirano-ist/s-private/commit/787cb1209934ddb775f28e8bad6141cc17864bbb))
* npm package name ([e8e6b44](https://github.com/s-hirano-ist/s-private/commit/e8e6b4411e9c7d5d0f03ce69c778a2bfcac255b3))
* npm package name ([d4aadbd](https://github.com/s-hirano-ist/s-private/commit/d4aadbd5d0eceb014d580b3abb0a247b3e39dd95))
* pnpm lock yaml ([50fdfd6](https://github.com/s-hirano-ist/s-private/commit/50fdfd6167c7112b9cca48642a9f8523b82965f1))


### Maintenance

* fix branch names ([c029685](https://github.com/s-hirano-ist/s-private/commit/c0296850e70ec877613c52f773f95dbe355c4e04))
* fix branch names ([8158e13](https://github.com/s-hirano-ist/s-private/commit/8158e138a430f79ec203c1ecd1ad53bf1c9f1a76))
* fix release please ([170adc8](https://github.com/s-hirano-ist/s-private/commit/170adc83bdc5a6b3b34d3d1359cf6b5714506a42))
* fix release please ([3bedc66](https://github.com/s-hirano-ist/s-private/commit/3bedc66b28a0b38f87d5ca33119e4d48e78a79b0))

## [10.0.0](https://github.com/s-hirano-ist/s-private/compare/s-private-v9.8.1...s-private-v10.0.0) (2025-11-29)


### ⚠ BREAKING CHANGES

* v9

### Features

* add ci of npm and add npm package ([2aba09c](https://github.com/s-hirano-ist/s-private/commit/2aba09c5749c00b97837c6476aa001d958ed7194))
* add command for search ([82c6720](https://github.com/s-hirano-ist/s-private/commit/82c67202e9a38e34d8ca8e586b810a6404eda768))
* add created at and exported at at domain ([be60340](https://github.com/s-hirano-ist/s-private/commit/be60340091b5385fbf1e492be7a59a208e3627a5))
* add created at and exported at at domain ([a323875](https://github.com/s-hirano-ist/s-private/commit/a3238758b12b1e98e5d1e546146bf2d89e63877c))
* add delete contents ([d28882a](https://github.com/s-hirano-ist/s-private/commit/d28882a4c01ca1b2df7a656ae8ad4c3b7ab4c8e2))
* add delete functioon ([daa7648](https://github.com/s-hirano-ist/s-private/commit/daa7648364edd68acbcfb89a11a3e4f68d2c1649))
* add delete images ([136404d](https://github.com/s-hirano-ist/s-private/commit/136404d3da86d8899ea3c617689f461bfb74029d))
* add domain layer package ([9c676af](https://github.com/s-hirano-ist/s-private/commit/9c676af69940b2b2e47e5c781b50016122e3f1e7))
* add domain layer structure with entities, services, and repositories for articles, books, images, notes, and common utilities ([4be07eb](https://github.com/s-hirano-ist/s-private/commit/4be07eba9c57402c835d84834f1707c6c6160210))
* add domain modeling ([0d3e784](https://github.com/s-hirano-ist/s-private/commit/0d3e784e51dcd10ea3d804c1ca9bdcf5e49279c7))
* add domain modeling for contents and images ([bf5f719](https://github.com/s-hirano-ist/s-private/commit/bf5f719be931cf2465beb36f10a57fbc5e7a7486))
* add domain modeling for news ([d887dfd](https://github.com/s-hirano-ist/s-private/commit/d887dfd36d8a121b5806e09bd3585c87970acbbe))
* add domain modeling to all ([471252b](https://github.com/s-hirano-ist/s-private/commit/471252bb7345f81de2b1f1e65d5228cc6710c35c))
* add duplicate entry ([b4016c4](https://github.com/s-hirano-ist/s-private/commit/b4016c46180775911271473cbf2aa10268c7dd57))
* add duplicate revert function ([3bab684](https://github.com/s-hirano-ist/s-private/commit/3bab684ffad08ece4491dd44b7a6c3bcc695ffa2))
* add duplicate revert function ([423d8b5](https://github.com/s-hirano-ist/s-private/commit/423d8b52fe44cb34af91461bda22dfe0500032ad))
* add error boundary ([a2885c8](https://github.com/s-hirano-ist/s-private/commit/a2885c80bcc4df3adebd3f72ceb837bb03940117))
* add error boundary ([60e833a](https://github.com/s-hirano-ist/s-private/commit/60e833adf072b85aed9397b0470e58447b0e0a2a))
* add export service ([b70d621](https://github.com/s-hirano-ist/s-private/commit/b70d621dafda045641cb8344830c2c7179b55611))
* add infinity scroll ([c292552](https://github.com/s-hirano-ist/s-private/commit/c2925523866f6a87c212abe8267c203fe1864832))
* add infinity scroll ([06b0aa5](https://github.com/s-hirano-ist/s-private/commit/06b0aa5366472ff555b1d0362c254e0e42be907d))
* add Input and Textarea components with styling and utility functions ([7f01608](https://github.com/s-hirano-ist/s-private/commit/7f01608f81f28cf53af86e189fb70ca83f73b1a2))
* add jscpd workflow and update package.json for jscpd reporting ([16227c4](https://github.com/s-hirano-ist/s-private/commit/16227c42e4097f31e5ba065b4364e406eabfd3e9))
* add license check workflow and update related scripts and documentation ([36fc005](https://github.com/s-hirano-ist/s-private/commit/36fc005b55b6a50832a610ba3e9c5f207d886d67))
* add more cache ([8199b68](https://github.com/s-hirano-ist/s-private/commit/8199b68ce086fb86a30ae361e169ea79f792af8c))
* add more cache ([b97b147](https://github.com/s-hirano-ist/s-private/commit/b97b1470e2382a8b21e96cf1b4807be589f59822))
* add more performance ([700041e](https://github.com/s-hirano-ist/s-private/commit/700041e031cf8c413aa8fcb9d18034a3fbad6ed7))
* add prisma generate command for s-private-app during dependency installation ([9d0b2d7](https://github.com/s-hirano-ist/s-private/commit/9d0b2d7ac2e5a0fdfe3dadca377319caf3cc49f0))
* add reports ([95dad9a](https://github.com/s-hirano-ist/s-private/commit/95dad9a0d582c9274b2a060a84a754f7040c8563))
* add reports ([d75b7ce](https://github.com/s-hirano-ist/s-private/commit/d75b7ce05ab79e78bd956a72e54e61f148846984))
* add rich search ([4c6ec5a](https://github.com/s-hirano-ist/s-private/commit/4c6ec5a9435c04e7f792b240b5ac1f3394aece0f))
* add s-private database ([8e1d7e5](https://github.com/s-hirano-ist/s-private/commit/8e1d7e5c0e078f85fd7eb0099e2e605a709c6dbb))
* add s-private database ([d69817b](https://github.com/s-hirano-ist/s-private/commit/d69817be8ff6e6a399ca01fc63c158716a4f2669))
* add update db ([80b7423](https://github.com/s-hirano-ist/s-private/commit/80b74237be18bb5a83809623d989413438191b68))
* add use cache ([55bc835](https://github.com/s-hirano-ist/s-private/commit/55bc8351ccf656a6fdd608d3401632fc73f75d6b))
* add user cache ([65b2351](https://github.com/s-hirano-ist/s-private/commit/65b2351f6b8980d5ac91ef2e1441b482f21f7a32))
* add volta ([f05c8ee](https://github.com/s-hirano-ist/s-private/commit/f05c8eecf6f2c3fa73ef4a54cfce8f0731bcbdad))
* better performance on tabs ([f9bf124](https://github.com/s-hirano-ist/s-private/commit/f9bf1245075abd7233a1ce38c0e3aec473271fcc))
* better performance on tabs ([1bf0f82](https://github.com/s-hirano-ist/s-private/commit/1bf0f8219cc2009d32a321032174a6011afe7d7d))
* change search function temp ([3e65921](https://github.com/s-hirano-ist/s-private/commit/3e65921dfb8078237d54680bac3d6698b755a362))
* delete viewer page ([65d1e5b](https://github.com/s-hirano-ist/s-private/commit/65d1e5bd8e468a1c9c60e220979f40cfe4a7c869))
* refactor simple search ([f660350](https://github.com/s-hirano-ist/s-private/commit/f660350fc2735891c70c4662696ada4a65bfa80e))
* update license summary and add license checker script ([3ec9cde](https://github.com/s-hirano-ist/s-private/commit/3ec9cde2575098ec40c6bc215ca9caeb1505c3f4))
* update license summary and add license checker script ([9bef43f](https://github.com/s-hirano-ist/s-private/commit/9bef43fa93187a6a713a0d3719e020257a57b9df))
* use pnpm workspace ([240665b](https://github.com/s-hirano-ist/s-private/commit/240665b3b8abb9ac09559bb938348afdc7fabcfb))
* version up ([7c33bdc](https://github.com/s-hirano-ist/s-private/commit/7c33bdc255ef23d49b551661ff407cea8bf368a1))


### Bug Fixes

* add check for duplicate ([f9483e7](https://github.com/s-hirano-ist/s-private/commit/f9483e74607eb3e0e78061e05c22d3650cf5ebc1))
* autofix lint errors ([b17970f](https://github.com/s-hirano-ist/s-private/commit/b17970f7349145b7f648f4819c026e55e11ae130))
* badge design ([6f9ccb6](https://github.com/s-hirano-ist/s-private/commit/6f9ccb6ae1a2ac3d5972f7a7abc323f59bcb75d2))
* biome ([a662470](https://github.com/s-hirano-ist/s-private/commit/a662470ae51845b962d224a3c911fe77b7900ba8))
* biome ([9623018](https://github.com/s-hirano-ist/s-private/commit/96230183fb2c608675eee7675b194ccc8f26e0b2))
* biome ([80f9ddc](https://github.com/s-hirano-ist/s-private/commit/80f9ddcd5de76e76cf64672b4ad29a56e69698c0))
* biome ([84b212d](https://github.com/s-hirano-ist/s-private/commit/84b212dee73a25f7e5eae7541b781d9f452c00a1))
* biome ([d7f0c63](https://github.com/s-hirano-ist/s-private/commit/d7f0c635ad9c376e25a1c81c73c971f22d015b92))
* biome ([a3921f4](https://github.com/s-hirano-ist/s-private/commit/a3921f4f75afd1fadcebde3521d1d73013380c5f))
* biome and lint ([bd9bb69](https://github.com/s-hirano-ist/s-private/commit/bd9bb69036b3a1a718c67076fc87c447effb60b6))
* build ([5fa4d21](https://github.com/s-hirano-ist/s-private/commit/5fa4d212ac57e096e1a8384128679b50b425ed20))
* builds ([467a301](https://github.com/s-hirano-ist/s-private/commit/467a3010cf26fc2175f87e5a9bde6cf811578790))
* cache tag on prisma ([382d66d](https://github.com/s-hirano-ist/s-private/commit/382d66dc673fc429b0568769928e552c9e39f4ca))
* ci build ([997cd0c](https://github.com/s-hirano-ist/s-private/commit/997cd0cc7cc327ee67b6dde736f1981cdfa864b4))
* ci of pnpm ([8886acb](https://github.com/s-hirano-ist/s-private/commit/8886acbc73fc12026aa312b8aff14f7ef6943ff8))
* command to dialog ([098d06b](https://github.com/s-hirano-ist/s-private/commit/098d06bb888c10bae1be7ac36f66d334e669b869))
* command to dialog ([dfb42c0](https://github.com/s-hirano-ist/s-private/commit/dfb42c0387d00a9f83f7b54c78cf0ee33e8effa4))
* coverage ([7107199](https://github.com/s-hirano-ist/s-private/commit/7107199837e0d6a9112086f7eaada2ddfde96ab6))
* delete close button on modal ([6de7f10](https://github.com/s-hirano-ist/s-private/commit/6de7f10fc49dc8bd178c223a7c2b0edc1a76b9d2))
* dependency cruiser ([d67f699](https://github.com/s-hirano-ist/s-private/commit/d67f699035a9abb572b341a1121139c774f8a12b))
* deps ([882e676](https://github.com/s-hirano-ist/s-private/commit/882e6767b49e115ba46796b89722ad65c072b6d1))
* deps ([4fed944](https://github.com/s-hirano-ist/s-private/commit/4fed944c980e045925d335338f1b384d2b5a89ef))
* deps ([2e67a35](https://github.com/s-hirano-ist/s-private/commit/2e67a3526a912849404b650371d394abf21fdc91))
* design fixes on badge and root-tab ([cc72766](https://github.com/s-hirano-ist/s-private/commit/cc72766c1a086a6b948bf317d40e0d27f02f2737))
* design layouts ([45b77c5](https://github.com/s-hirano-ist/s-private/commit/45b77c5f2dcd4ebe8d246abba4e4f3397edd4d43))
* design of image-card ([be71815](https://github.com/s-hirano-ist/s-private/commit/be71815deab0bca767b2cf40ea3301018e5549f8))
* design of modal ([11feb2b](https://github.com/s-hirano-ist/s-private/commit/11feb2bc8642a0dc7679adcdbe8109e5f8fceac5))
* design of modal ([a43eb84](https://github.com/s-hirano-ist/s-private/commit/a43eb84748a22c56521944e7408f0bce6f8f11c5))
* design small fixes ([4256d99](https://github.com/s-hirano-ist/s-private/commit/4256d99e806e6c38ece90685f671277023329020))
* design small fixes ([25c9dc8](https://github.com/s-hirano-ist/s-private/commit/25c9dc8c98e0015c95482538bb7a262ab76047a2))
* designs of books ([c866b69](https://github.com/s-hirano-ist/s-private/commit/c866b69e8b474e7443a2c58af4fc0ee0355f7a69))
* designs of command search ([92c4a71](https://github.com/s-hirano-ist/s-private/commit/92c4a71196deceedb58c436fc23ae5965e87cb92))
* dockerfile ([1c11755](https://github.com/s-hirano-ist/s-private/commit/1c117551c6b99e1a19b883a02233818408075350))
* dockerfile ([dadd7ce](https://github.com/s-hirano-ist/s-private/commit/dadd7ce502d98aac20d45d6a597c34ba934d95a6))
* dockerfile ([d803cbe](https://github.com/s-hirano-ist/s-private/commit/d803cbeeedc7b006f5daf55e1927234fe2f59da3))
* dockerfile settings ([739b718](https://github.com/s-hirano-ist/s-private/commit/739b718b6fcf0c282b64e1c2de6f0acb4d28d4a0))
* downgrade @biomejs/biome dependency from 2.3.4 to 2.2.6 ([b72e048](https://github.com/s-hirano-ist/s-private/commit/b72e048fec089dfdfd9fe22be0f2bcbcb5e77714))
* downgrade eslint ([b23612f](https://github.com/s-hirano-ist/s-private/commit/b23612f8ddf4048cea0f3212fc479e84eff453b8))
* dropdown menu scroll bug ([22645ce](https://github.com/s-hirano-ist/s-private/commit/22645ce57dbd4165e20b47a8ffe40c5de0a713c9))
* duplicate error on keys ([f5f2962](https://github.com/s-hirano-ist/s-private/commit/f5f296221f1f880c31c77f0f04f15e23bf7453ed))
* enhance security documentation and add automated dependency management details ([a1d607b](https://github.com/s-hirano-ist/s-private/commit/a1d607b8a9ce6d64baf17df5f4d9e61688e18f5f))
* error not handling ([98e2738](https://github.com/s-hirano-ist/s-private/commit/98e27381253b8c23cbcfd54377f228628d3c5e3e))
* error not handling ([f5d098e](https://github.com/s-hirano-ist/s-private/commit/f5d098ed2f8d0c8b9c73876e0e1899fa2a590dd0))
* error on prisma cache ([d93c2dc](https://github.com/s-hirano-ist/s-private/commit/d93c2dc2243906dcf6e667c90776312bacfebaf8))
* error on prisma cache ([d1efe9f](https://github.com/s-hirano-ist/s-private/commit/d1efe9fb32c092f730ff62dcdb0d1a7847f07d87))
* eslint ([758922b](https://github.com/s-hirano-ist/s-private/commit/758922be68aa5b7aa1f841765466c5dca0aa2abc))
* eslint and knip and dockerfile ([8ce4be2](https://github.com/s-hirano-ist/s-private/commit/8ce4be24f44d0db03977646846cad68e030d4b88))
* fmt ([ffd20cd](https://github.com/s-hirano-ist/s-private/commit/ffd20cdfb2f2a54620e27340b6a8e37c6ba0fe61))
* footer design ([e8d2997](https://github.com/s-hirano-ist/s-private/commit/e8d29971a4e9e8a0ff7053e0719100cc3f3aa8e7))
* footer design ([7672363](https://github.com/s-hirano-ist/s-private/commit/76723635a66b9b0c2e2e5fa3367e0f8256a59791))
* footer design of highlight ([86cd8d8](https://github.com/s-hirano-ist/s-private/commit/86cd8d848cf7e8e20dfe6784807008d73993d860))
* footer design of highlight ([64fd795](https://github.com/s-hirano-ist/s-private/commit/64fd795d6ed45d2a2b6cbc05bf29c93016f2cf04))
* image show ([23253b2](https://github.com/s-hirano-ist/s-private/commit/23253b2fad63a63ecdd581ccffc30f12c8b4c4a0))
* jscpd ([8583a4c](https://github.com/s-hirano-ist/s-private/commit/8583a4cb6c96817c18f1c35dda453bbf870f423d))
* knip ([250c10a](https://github.com/s-hirano-ist/s-private/commit/250c10a55a8f656f51ef7448ec44bfa2e3b40ec0))
* knip ([e9edb82](https://github.com/s-hirano-ist/s-private/commit/e9edb826318fda652e4f322d06cc2329c71729f5))
* knip ([f1c7261](https://github.com/s-hirano-ist/s-private/commit/f1c72613f59fe5b056ee85438ae285b19162f386))
* knip ([432ccf3](https://github.com/s-hirano-ist/s-private/commit/432ccf39884d8cb118b424d82c5333c4a69bb603))
* knip ([5466348](https://github.com/s-hirano-ist/s-private/commit/546634829add753386ceac517d16b49e8506fe6e))
* knip and ci ([c4ac43f](https://github.com/s-hirano-ist/s-private/commit/c4ac43f5cc256c757d55e515553a51110ab7a252))
* knip biome and lint ([d723c86](https://github.com/s-hirano-ist/s-private/commit/d723c86f0f9ab43b0503d6a4231e67fc8ffd6d05))
* link in footer ([be40f21](https://github.com/s-hirano-ist/s-private/commit/be40f21e8e726a19a907b31b7c38b348453f388d))
* link-card design ([c7fd6d3](https://github.com/s-hirano-ist/s-private/commit/c7fd6d3bf9a79db74c9b352068604e8352f33d73))
* link-card design ([a0de8fa](https://github.com/s-hirano-ist/s-private/commit/a0de8fab97cf54fa7c546616e4a7c48ce1e2d94a))
* move prisma generate command to the end of Dockerfile for proper execution ([eaf14f9](https://github.com/s-hirano-ist/s-private/commit/eaf14f9ccdf875bc4aceef92538c6ea3efd522a0))
* news not updating ([ef321d5](https://github.com/s-hirano-ist/s-private/commit/ef321d53622a979226e4dece4b765fc0de115bf4))
* news not updating ([7a4e8f5](https://github.com/s-hirano-ist/s-private/commit/7a4e8f5a9af12d530ae7c1a8aa838205886d0209))
* no error catches ([b0e85a1](https://github.com/s-hirano-ist/s-private/commit/b0e85a1f8568fdedf7dc28d29ecd055edba96693))
* no zoom ([cc2c980](https://github.com/s-hirano-ist/s-private/commit/cc2c980dd413c4267cee99bf5c160ac7b7a3877d))
* null show on link-card ([6f955f2](https://github.com/s-hirano-ist/s-private/commit/6f955f27051fa7b63bac05f492a5375181ef9801))
* performance of footer ([de24cdc](https://github.com/s-hirano-ist/s-private/commit/de24cdc16acf283abe455c0696bb3312f1b07d6b))
* performance of footer ([3ce6c62](https://github.com/s-hirano-ist/s-private/commit/3ce6c62ab75119525ecb8130dec165e2bb1a282d))
* refactor pino and pushover ([e5f75d9](https://github.com/s-hirano-ist/s-private/commit/e5f75d9b88129d74fb610ca037e90285545c6ded))
* route error on footer ([bd9e35b](https://github.com/s-hirano-ist/s-private/commit/bd9e35bfb02581e92379bf636a66548890792500))
* search card bug execute trigger ([0a51f0c](https://github.com/s-hirano-ist/s-private/commit/0a51f0c854b9cabc56dc5f4099db28398fac1aac))
* search card bug execute trigger ([094d08f](https://github.com/s-hirano-ist/s-private/commit/094d08f819fdfe98eadaca991fd813c3edbda544))
* search flick bug ([792ff14](https://github.com/s-hirano-ist/s-private/commit/792ff1499dd9111556ef6643858e3f6db9de87ec))
* search flick bug ([26bf954](https://github.com/s-hirano-ist/s-private/commit/26bf954f3a86f65322583230b5a152a7e969c803))
* search links ([7715b38](https://github.com/s-hirano-ist/s-private/commit/7715b386ad7d09fa0715a9c0825fcc9480a384d3))
* small fixes ([1127595](https://github.com/s-hirano-ist/s-private/commit/1127595f6d7fa2adc4aa11c90dbe52dfba55b7c0))
* small fixes ([6b7d98f](https://github.com/s-hirano-ist/s-private/commit/6b7d98f57429a5710e04fe022412da62a44e7e9b))
* small fixes ([653578b](https://github.com/s-hirano-ist/s-private/commit/653578bae6090f1ef1e95c3bf539d45d178e9318))
* storybook ([dbbf616](https://github.com/s-hirano-ist/s-private/commit/dbbf61655cf0b79f042621aba7278139a76671b8))
* tests ([1e1459a](https://github.com/s-hirano-ist/s-private/commit/1e1459a21851f64a15b4d50d739353f85a38b014))
* tests ([b4edda4](https://github.com/s-hirano-ist/s-private/commit/b4edda4204f9b2efe47d119a8f44f78394e78da0))
* tests ([20515d9](https://github.com/s-hirano-ist/s-private/commit/20515d9ebbc6202225757cade44f7787cdd1849e))
* tests ([4de9555](https://github.com/s-hirano-ist/s-private/commit/4de9555d920414742593d81c84356a47a2c3bbe6))
* tests ([a11cda3](https://github.com/s-hirano-ist/s-private/commit/a11cda3595d263d81a0d6dfdb0b423dd08c9781e))
* tests ([52e314e](https://github.com/s-hirano-ist/s-private/commit/52e314e135e751906d20cc77339dcb4e28983e85))
* tests ([534aefe](https://github.com/s-hirano-ist/s-private/commit/534aefeabdf29cf5c76d337e511997fb131316e5))
* tests ([a841aa6](https://github.com/s-hirano-ist/s-private/commit/a841aa69ee3375e0c1d868b0bdaffc3262c9c38e))
* update dependency-cruiser configuration to exclude additional files ([df4503b](https://github.com/s-hirano-ist/s-private/commit/df4503b4c02af4a94497a16b2564060273c73dc5))
* update dependency-cruiser configuration to exclude additional files ([22c82d1](https://github.com/s-hirano-ist/s-private/commit/22c82d1651c2bb27d96d2a2ae69ff592918941c1))
* update Dockerfile to ensure correct copying of node_modules ([da5bc01](https://github.com/s-hirano-ist/s-private/commit/da5bc014f2a1d5e798c4adb62a48a37baa1816d0))
* update Dockerfile to ensure correct copying of node_modules ([043832c](https://github.com/s-hirano-ist/s-private/commit/043832c3b8f270753343524fe3ba5992e1d7948c))
* update SENTRY_REPORT_URL path in Dockerfile ([a57b4bc](https://github.com/s-hirano-ist/s-private/commit/a57b4bc9a72c9aa46a394002b7ef7c12038337ef))
* update SENTRY_REPORT_URL path in Dockerfile ([754612a](https://github.com/s-hirano-ist/s-private/commit/754612a88af1433eab07a4e974c5d301ee93fcba))
* validate url and list links ([5f4876f](https://github.com/s-hirano-ist/s-private/commit/5f4876f68a5c9efa29e435f351d8a5151a1aca35))
* vitest ([e1fcf8f](https://github.com/s-hirano-ist/s-private/commit/e1fcf8f61b32edb83a92997a27a743472accd627))
* zod compat ([8f4e9a1](https://github.com/s-hirano-ist/s-private/commit/8f4e9a1fba401734c38ca6aef86b7614a3334785))


### Documentation

* add more tests ([a779c4d](https://github.com/s-hirano-ist/s-private/commit/a779c4d6211ddb1b3b2986aed8335bead8acfd2e))
* add more tests ([5a48f37](https://github.com/s-hirano-ist/s-private/commit/5a48f37722a8872a24213ece321e1b7783008e67))
* add more tests ([d56c602](https://github.com/s-hirano-ist/s-private/commit/d56c60232a1ba0b0c8a1823e2d990e5b96300792))
* add more tests ([29d78fc](https://github.com/s-hirano-ist/s-private/commit/29d78fc8b9a5e827642b30711308163bcaf5b796))
* delte versions on readme ([06b7244](https://github.com/s-hirano-ist/s-private/commit/06b7244ccc13b6178c07a64f326fc8282a2102f0))
* delte versions on readme ([ed39c9e](https://github.com/s-hirano-ist/s-private/commit/ed39c9e19d9aba4bc5bb8327e02e61125622b8f3))
* fix image paths on tests ([e1e8fc3](https://github.com/s-hirano-ist/s-private/commit/e1e8fc302fde569bb817b93a0da9e623386e6752))
* fix tests ([47817e9](https://github.com/s-hirano-ist/s-private/commit/47817e98b8d09320716a59c50dce1b7fd394305c))
* fix tests ([93fdc5c](https://github.com/s-hirano-ist/s-private/commit/93fdc5c3109db2713b92e2f7470d5a3c13def429))
* fix tests ([a8aab48](https://github.com/s-hirano-ist/s-private/commit/a8aab48a67e4f418d2f9078d9145b16f5898b9c8))
* fix tests ([43aae81](https://github.com/s-hirano-ist/s-private/commit/43aae81fc7bd681923e7f9c05b240f79d6f0130a))
* fix tests ([8a8229f](https://github.com/s-hirano-ist/s-private/commit/8a8229faf6351d40f8055f6dd6488e33e5e8893d))
* fix tests ([4e0dcfc](https://github.com/s-hirano-ist/s-private/commit/4e0dcfc7a3ab1dfd721de903c23e628d182ce4a1))
* fix tests ([14c8785](https://github.com/s-hirano-ist/s-private/commit/14c8785c2b9d9e467b0e58b43df8ad75d54a378b))
* fix tests ([96766d8](https://github.com/s-hirano-ist/s-private/commit/96766d8dd4d66d9ace60e5ee2031286d4921e2b3))
* fix tests ([662216f](https://github.com/s-hirano-ist/s-private/commit/662216fe88ea8ee28761dc27ff55aec12515e224))
* fix tests on generate id ([4a7dbbb](https://github.com/s-hirano-ist/s-private/commit/4a7dbbb94164ccfc68211975bba33c88a4547119))
* fix tests on get-articles ([b40e05c](https://github.com/s-hirano-ist/s-private/commit/b40e05cb31efe89ef654d06a66ffc56525ff4341))
* fix types tests ([405a3b2](https://github.com/s-hirano-ist/s-private/commit/405a3b20cd8b49304ad60285113a211217491c45))
* refactor tests ([695ac5b](https://github.com/s-hirano-ist/s-private/commit/695ac5bca828d7765e773914bbc6eb218f8def1f))
* update claude.md ([5ac34e2](https://github.com/s-hirano-ist/s-private/commit/5ac34e2fa836f7cc0b0ee0abc170559edbdde81e))
* update ddd docs ([c9c3b49](https://github.com/s-hirano-ist/s-private/commit/c9c3b49dea224144f28c3dc3ab460868fbda680a))
* update ddd docs ([e3ed180](https://github.com/s-hirano-ist/s-private/commit/e3ed180414dd5daa965a7bb98886a4976ad9258e))
* update ddd todo ([5c5805f](https://github.com/s-hirano-ist/s-private/commit/5c5805fe4cb1edff217191404e784ffb374bf658))
* update ddd todo ([c3b6569](https://github.com/s-hirano-ist/s-private/commit/c3b656908473d9c168875152a17c2d60882f5f34))
* update docs ([8b10d17](https://github.com/s-hirano-ist/s-private/commit/8b10d175aab4a36cbc45df14883b1199611b8999))
* update documents ([2bed78d](https://github.com/s-hirano-ist/s-private/commit/2bed78d35d85e58bfcf629a7195a310e71537746))
* update storybook test settings ([eeba135](https://github.com/s-hirano-ist/s-private/commit/eeba1358963fe0b0af2a1ff466632e8d630ecd11))
* update storybook test settings ([1b8d9cf](https://github.com/s-hirano-ist/s-private/commit/1b8d9cf21eb55c9afc881dd91933beec0a4ec1b1))


### Maintenance

* add biome as linter ([179ecb0](https://github.com/s-hirano-ist/s-private/commit/179ecb0772bf20a07532d891355a8c9811902c65))
* add checkout for ci ([29b6ad8](https://github.com/s-hirano-ist/s-private/commit/29b6ad86155ffc384fec641cdcdfdc79ac9de7d2))
* add debug.log to gitignore ([eff2eea](https://github.com/s-hirano-ist/s-private/commit/eff2eea1c088e6b46e3a9ed616d1cf54892b28b3))
* add dep checker ([1378006](https://github.com/s-hirano-ist/s-private/commit/1378006d4b0d4e2163473d5f3f68601e85f2f70d))
* add depcruise gh action ([6f62294](https://github.com/s-hirano-ist/s-private/commit/6f6229437ff018ef112a6651425abe9b459a11a4))
* add domain events ([1034ac2](https://github.com/s-hirano-ist/s-private/commit/1034ac2e82259c6d7ede88073bebca4875edf27f))
* add jscpd ([fdcf8a1](https://github.com/s-hirano-ist/s-private/commit/fdcf8a190cbdfaab36856b395c871532d5f0dd24))
* add knip ci ([cb1522b](https://github.com/s-hirano-ist/s-private/commit/cb1522bf7a861425d0cfce9bfa56f000e2a125db))
* add minimum release age ([b6dba42](https://github.com/s-hirano-ist/s-private/commit/b6dba4297d490ec4d31b3a1cf329e020e58c4c93))
* add npm package settings ([a055891](https://github.com/s-hirano-ist/s-private/commit/a0558910c44ac944534c8c51c9443a191e10dd44))
* add storybook darkmode ([bd553e3](https://github.com/s-hirano-ist/s-private/commit/bd553e3f4201542480403a05dcbe9f1fe5327383))
* add storybook darkmode ([164baaf](https://github.com/s-hirano-ist/s-private/commit/164baaf051f15e429205722853b0842847de90fc))
* add tag to gh action ([d2fd9d7](https://github.com/s-hirano-ist/s-private/commit/d2fd9d7743e5af4ed1e4920647304c41d1d5b7d3))
* add tag utils ([ae1d79a](https://github.com/s-hirano-ist/s-private/commit/ae1d79a845c314f7971e8a96c0835adeea9f86df))
* add update-db command from s-contents ([b78c231](https://github.com/s-hirano-ist/s-private/commit/b78c231dda04da014315671911aaac1e69f512d5))
* app services ([5ee2f9b](https://github.com/s-hirano-ist/s-private/commit/5ee2f9b723acc4ed2e52ee9006fbcfc83a8a9836))
* app services ([bc769b6](https://github.com/s-hirano-ist/s-private/commit/bc769b6c96a9c85a4be2673cc41de7737ef23fd5))
* application dirs ([bced4cb](https://github.com/s-hirano-ist/s-private/commit/bced4cbd38a367e9e2bfaa1bac357c643f3330fc))
* auth components ([d2fd2ff](https://github.com/s-hirano-ist/s-private/commit/d2fd2ffc99849435994ab5248ff0e07d0bde69a7))
* biome autofix ([165d2c5](https://github.com/s-hirano-ist/s-private/commit/165d2c543b25b11bfb42141a41690f085b7bcc3b))
* books and apps ([6c411c6](https://github.com/s-hirano-ist/s-private/commit/6c411c66d966a2ba82a332fe5f1db0cc4d93f3ff))
* books and apps ([6a95d4c](https://github.com/s-hirano-ist/s-private/commit/6a95d4cdb63f5816dc0293feac86af47a84b4b53))
* cache on get-xx ([b637f51](https://github.com/s-hirano-ist/s-private/commit/b637f517a96608e63d4df30d7ce99f3d3896087b))
* change dir name of infrastructure to o11y ([4f60030](https://github.com/s-hirano-ist/s-private/commit/4f60030aa71a4a1a0f54a4056c0122aed3ea19be))
* change name of update service ([ae28474](https://github.com/s-hirano-ist/s-private/commit/ae284744a167b9f491678eed5b4e9f94ab526b67))
* change news to ddd ([54b40c4](https://github.com/s-hirano-ist/s-private/commit/54b40c4cf4d0bdc12d9e6025efb8cc3fb8c9cba9))
* change s-schema to prisma ([16489cd](https://github.com/s-hirano-ist/s-private/commit/16489cd1e508b537292731665e681881fb07e36a))
* change s-schema to prisma ([8ec7bd4](https://github.com/s-hirano-ist/s-private/commit/8ec7bd42b8a25375a59fadb8d061535067d37f73))
* class to functions ([0f59169](https://github.com/s-hirano-ist/s-private/commit/0f591690e764e4ff522b0d8ae9d951746feae767))
* common base card stack ([19ac23d](https://github.com/s-hirano-ist/s-private/commit/19ac23d3dad7f0f7e79fb9c3a0671f844cdf93d1))
* common components ([9868b74](https://github.com/s-hirano-ist/s-private/commit/9868b740819c99b92a867e67c880e50e9294ee2a))
* common to utils on error ([2a63518](https://github.com/s-hirano-ist/s-private/commit/2a63518cdac4a1c42dfafcc89497202155ceb606))
* componenents ([9b888dd](https://github.com/s-hirano-ist/s-private/commit/9b888dd7481abf47f057c58602800b2cf36245b0))
* components ([e662d05](https://github.com/s-hirano-ist/s-private/commit/e662d05e81901e1b567859d93da5de803ba21740))
* contents ([7f06d4a](https://github.com/s-hirano-ist/s-private/commit/7f06d4a0154112ed7998426509b17be4fb13b16e))
* ddd ([e15573b](https://github.com/s-hirano-ist/s-private/commit/e15573b305d24e1e7d27ed75d8d85e12c28d645c))
* ddd and tests ([362b013](https://github.com/s-hirano-ist/s-private/commit/362b013e98a8bbc8bb48463f2f6dc7f407633f04))
* delete and load more action types ([bcea7e3](https://github.com/s-hirano-ist/s-private/commit/bcea7e31bdc62c91f32ee3d8e3d11ee5a9511066))
* delete eslint plugin boundaries ([d5d0bdf](https://github.com/s-hirano-ist/s-private/commit/d5d0bdf72d1bf6bbd112439874ae46dfaf3c7f6f))
* delete image card props ([c4e7e50](https://github.com/s-hirano-ist/s-private/commit/c4e7e50f44c27db018ea096185fd55adf5759524))
* delete image card props ([4fc687d](https://github.com/s-hirano-ist/s-private/commit/4fc687dd391f061e1b80feae1992c6d80f7c6d07))
* delete knowledge for now ([c851230](https://github.com/s-hirano-ist/s-private/commit/c851230944f0f7447fad562ce7b4b9082c82e292))
* delete no used deps ([b710158](https://github.com/s-hirano-ist/s-private/commit/b7101581c9365ad1f96d997f2a336f86dd2be235))
* delete package manager ([8ccd5fb](https://github.com/s-hirano-ist/s-private/commit/8ccd5fbef32987cff58b6cc07fa9b5808a50e8a7))
* delete playwright ([258a32e](https://github.com/s-hirano-ist/s-private/commit/258a32e5fc8e6d0775e926b0d9a2ee112321f394))
* delete playwright ([534d807](https://github.com/s-hirano-ist/s-private/commit/534d80788a3304dc3cbb4f66ee7126e098eeba0b))
* delete server only from domain services ([1a9ac5a](https://github.com/s-hirano-ist/s-private/commit/1a9ac5af0c774db6e39605036071f6bca29beb9b))
* delete server only from domain services ([8883d4e](https://github.com/s-hirano-ist/s-private/commit/8883d4e4859d2fb09488ad4bcb6b386835ba44f6))
* delete skeleton ([7aaf948](https://github.com/s-hirano-ist/s-private/commit/7aaf9480a5b5ca8045764fd27b81e53b2d18061f))
* delete tailwind animate ([e1db7cb](https://github.com/s-hirano-ist/s-private/commit/e1db7cb09f75410456a17d822b68106decb0e17f))
* delete tailwind animate ([919d4f6](https://github.com/s-hirano-ist/s-private/commit/919d4f63c80276ed9f0260fbf6e5efffcff7e907))
* delete uuid types ([0f67fb4](https://github.com/s-hirano-ist/s-private/commit/0f67fb4567a7dafffe2a5e0722b7be5d2e9b858d))
* **deps:** lock file maintenance ([b495054](https://github.com/s-hirano-ist/s-private/commit/b49505457a69e48e24eca962631d64a7206766c1))
* **deps:** lock file maintenance ([bd28632](https://github.com/s-hirano-ist/s-private/commit/bd2863282ef8f6c0ddddfa3cc02384f9ea69676b))
* **deps:** lock file maintenance ([eb39b90](https://github.com/s-hirano-ist/s-private/commit/eb39b90cbe87891ce89c6a4bd8385094042ddec8))
* **deps:** lock file maintenance ([ce3b227](https://github.com/s-hirano-ist/s-private/commit/ce3b227c6dbbfe6c2b88f8d0cc1d38f3f266d74b))
* **deps:** update actions/checkout action to v5 ([d30f6bc](https://github.com/s-hirano-ist/s-private/commit/d30f6bc9a2670f2668359d836a36ff0e2394b240))
* **deps:** update actions/checkout action to v5 ([91351db](https://github.com/s-hirano-ist/s-private/commit/91351db3f46e5a7bf3a379aed4fb077f7ee391cf))
* **deps:** update actions/checkout action to v6 ([1a61cfd](https://github.com/s-hirano-ist/s-private/commit/1a61cfd1cfa7e7998082abd4f39357136b750742))
* **deps:** update actions/checkout digest to 08eba0b ([c93df58](https://github.com/s-hirano-ist/s-private/commit/c93df5874c147af8c3ef6e363d12df31f7931194))
* **deps:** update actions/checkout digest to 08eba0b ([2fdc02e](https://github.com/s-hirano-ist/s-private/commit/2fdc02e50c5e0255a438f461e8f43ecdf4b3e4b1))
* **deps:** update actions/setup-node action to v5 ([863447b](https://github.com/s-hirano-ist/s-private/commit/863447ba3aef063d3f8644bb8e8884a2d15b6ba1))
* **deps:** update actions/setup-node action to v5 ([36f4bfb](https://github.com/s-hirano-ist/s-private/commit/36f4bfb4c8e8cae33aea4825b43c295c5bef2afb))
* **deps:** update dependency @biomejs/biome to v2.2.2 ([27f7af7](https://github.com/s-hirano-ist/s-private/commit/27f7af7a32b523f4a0842f6fdeb3b2b4cf8baf0e))
* **deps:** update dependency @prisma/extension-accelerate to v3 ([8c7de50](https://github.com/s-hirano-ist/s-private/commit/8c7de5064b39f0868a9872447a93714d824e82f6))
* **deps:** update dependency @sentry/nextjs to v10.19.0 ([2194659](https://github.com/s-hirano-ist/s-private/commit/2194659c4cdb3ca03b286e5b7fa722cc555ae9f4))
* **deps:** update dependency @sentry/nextjs to v10.27.0 [security] ([a30f11d](https://github.com/s-hirano-ist/s-private/commit/a30f11d4a40f4085948f70f575cd717d584b8f64))
* **deps:** update dependency @sentry/nextjs to v10.27.0 [security] ([c7a2d2f](https://github.com/s-hirano-ist/s-private/commit/c7a2d2fdde1322e1b00e44dccfddac479fbd7c92))
* **deps:** update dependency @sentry/nextjs to v10.8.0 ([4670d43](https://github.com/s-hirano-ist/s-private/commit/4670d4337b0ffbb5a30c7172fb770144ed3cf4cf))
* **deps:** update dependency jsdom to v27 ([8f81bc1](https://github.com/s-hirano-ist/s-private/commit/8f81bc19e416c7ebd73187b6a5477d4393dde00b))
* **deps:** update dependency next-auth to v5.0.0-beta.30 [security] ([ee988f9](https://github.com/s-hirano-ist/s-private/commit/ee988f9e8424b7b579074641ede116ca259ea411))
* **deps:** update dependency next-auth to v5.0.0-beta.30 [security] ([7e2e834](https://github.com/s-hirano-ist/s-private/commit/7e2e834c93a11c29b926a2af574c54ca57faf244))
* **deps:** update dependency node to v22.20.0 ([48d571c](https://github.com/s-hirano-ist/s-private/commit/48d571cb79d83bd2870cf56958c77e3f9addfab8))
* **deps:** update dependency node to v22.20.0 ([025b2bb](https://github.com/s-hirano-ist/s-private/commit/025b2bbe17f731568bd49bdec645746356a764a2))
* **deps:** update dependency pino to v10 ([e1314ea](https://github.com/s-hirano-ist/s-private/commit/e1314ea50c36a313e2ca8931a687fbe91425932d))
* **deps:** update dependency pino to v10 ([1323ed9](https://github.com/s-hirano-ist/s-private/commit/1323ed9601138407aaf3c46ba18ef7ddf396c852))
* **deps:** update dependency react-syntax-highlighter to v16 ([e7003f8](https://github.com/s-hirano-ist/s-private/commit/e7003f82e093da27548d1544f7936610439cb9c0))
* **deps:** update dependency uuid to v12 ([27150ba](https://github.com/s-hirano-ist/s-private/commit/27150ba799e1471c0b78b7658fb3a98f7bc6e4bb))
* **deps:** update dependency uuid to v12 ([3ba184d](https://github.com/s-hirano-ist/s-private/commit/3ba184d21eef3886ce54ee5f53dc00f7ab32b5b2))
* **deps:** update dependency uuid to v13 ([a3a485b](https://github.com/s-hirano-ist/s-private/commit/a3a485b43f833527f9253803cc54abda4723ed6e))
* **deps:** update dependency zod to v4 ([021cd02](https://github.com/s-hirano-ist/s-private/commit/021cd02ce365557e440bae1a461033536f00de93))
* **deps:** update dependency zod to v4 ([ee71f7c](https://github.com/s-hirano-ist/s-private/commit/ee71f7c3be1f26ad11163cddb4b1a6ee851f36f1))
* **deps:** update github actions ([88f9861](https://github.com/s-hirano-ist/s-private/commit/88f986195aa717ce9aa8ff498668b0e72be26400))
* **deps:** update github actions ([bc2dfe4](https://github.com/s-hirano-ist/s-private/commit/bc2dfe41d37f0e06af8f63deee23d1888a71cb04))
* **deps:** update github actions ([87aba8e](https://github.com/s-hirano-ist/s-private/commit/87aba8eba8829fc3f77d87f05aa71e07f4242cab))
* **deps:** update github actions ([50ebdea](https://github.com/s-hirano-ist/s-private/commit/50ebdeafe5e1ea6acc6f306e500d6dfde0c3e2a9))
* **deps:** update github actions ([6ae8b26](https://github.com/s-hirano-ist/s-private/commit/6ae8b26a9093e1636459d8712ff498c1ce122761))
* **deps:** update github actions ([1eb4e91](https://github.com/s-hirano-ist/s-private/commit/1eb4e91b4de81d152afe01240c49b68bf8e303f4))
* **deps:** update github actions ([f9680a2](https://github.com/s-hirano-ist/s-private/commit/f9680a2b9e3987497b845291ad4b1aea58d2d2c9))
* **deps:** update github actions (major) ([79740b3](https://github.com/s-hirano-ist/s-private/commit/79740b36b36cc8d60b4abe269ca454bd8d203b70))
* **deps:** update googleapis/release-please-action digest to 4cd397a ([f4f1aa6](https://github.com/s-hirano-ist/s-private/commit/f4f1aa64e98d57b39c7ed46954e71d86d5895f7c))
* **deps:** update httpd:2.4.65 docker digest to 027c678 ([aff1c96](https://github.com/s-hirano-ist/s-private/commit/aff1c96fb91ada9ba458255902a7e48cc042edab))
* **deps:** update httpd:2.4.65 docker digest to 3198c18 ([3afd01c](https://github.com/s-hirano-ist/s-private/commit/3afd01c05b97af9f0272633671063a16e54f5765))
* **deps:** update httpd:2.4.65 docker digest to ca375ab ([21dd9d2](https://github.com/s-hirano-ist/s-private/commit/21dd9d2a2e17e277c31179de39599a53c9c94bc5))
* **deps:** update httpd:2.4.65 docker digest to ecfd5ca ([136ac62](https://github.com/s-hirano-ist/s-private/commit/136ac62d690a43ae94526f039118dd551d636857))
* **deps:** update httpd:2.4.65 docker digest to ecfd5ca ([571941c](https://github.com/s-hirano-ist/s-private/commit/571941c1b34db1fabd499e2ef542d6eccff5e6f7))
* **deps:** update httpd:2.4.65 docker digest to f9b88f3 ([ae71a0c](https://github.com/s-hirano-ist/s-private/commit/ae71a0cf0241963c5a2d5a5939e97d7d97729079))
* **deps:** update minor ([16397e9](https://github.com/s-hirano-ist/s-private/commit/16397e9b180b09f64250a93ba0c0913b8f6f76b4))
* **deps:** update minor ([02f654f](https://github.com/s-hirano-ist/s-private/commit/02f654f8aa483ca72f534254f2a74459916d32a8))
* **deps:** update minor ([6cfa2b6](https://github.com/s-hirano-ist/s-private/commit/6cfa2b6d961c0e5bfd6b9c2bcad1cf55ee134378))
* **deps:** update minor ([80fae8e](https://github.com/s-hirano-ist/s-private/commit/80fae8ec02805a2b617525ac05ab4fff602dfeab))
* **deps:** update minor ([1fc5377](https://github.com/s-hirano-ist/s-private/commit/1fc5377255bccc988f749e9a3cf4480909ab0bdc))
* **deps:** update minor ([0a98969](https://github.com/s-hirano-ist/s-private/commit/0a989692df456f4beb186b20ea6346c294aebc7d))
* **deps:** update minor ([831a6c3](https://github.com/s-hirano-ist/s-private/commit/831a6c3cc237a39eea05dfed54833b88854581b6))
* **deps:** update minor ([7b9c149](https://github.com/s-hirano-ist/s-private/commit/7b9c1491b7c3ba27c24ce8976e0d2ce16f7ea172))
* **deps:** update minor ([ac6b564](https://github.com/s-hirano-ist/s-private/commit/ac6b564eeef6c7e3f63d9cb7634586c3b62697f6))
* **deps:** update minor ([b1eeb3d](https://github.com/s-hirano-ist/s-private/commit/b1eeb3d955ccf2242260e54d2f7ce80f7ee34d59))
* **deps:** update minor ([8c4d32f](https://github.com/s-hirano-ist/s-private/commit/8c4d32fd1e40c70c0478059b109859f1bf986e97))
* **deps:** update minor ([d33f444](https://github.com/s-hirano-ist/s-private/commit/d33f444b1594fd60254aa6ee88875ff6e683edc8))
* **deps:** update minor ([a930502](https://github.com/s-hirano-ist/s-private/commit/a930502850dadfbabee7fbfcdc96bcf604d7416d))
* **deps:** update node.js to v22.20.0 ([8788a3a](https://github.com/s-hirano-ist/s-private/commit/8788a3a41d0e31b429fd0b2024bcc4c8340ee233))
* **deps:** update node.js to v22.21.1 ([5ce9ce1](https://github.com/s-hirano-ist/s-private/commit/5ce9ce1b62bdf29a166a3627bf0523a8b37d420c))
* **deps:** update node.js to v22.21.1 ([6a1bcdc](https://github.com/s-hirano-ist/s-private/commit/6a1bcdc37bd9eddec4aedcb6be3b087eaa153db0))
* **deps:** update node.js to v24 ([d6b4afd](https://github.com/s-hirano-ist/s-private/commit/d6b4afdb61ae515a9b771401a7f7957ea0aac9e8))
* **deps:** update patch ([50e341a](https://github.com/s-hirano-ist/s-private/commit/50e341aba93a3ef8fb9e92e3aae7fce961ef6461))
* **deps:** update patch ([5e3abe4](https://github.com/s-hirano-ist/s-private/commit/5e3abe474a576e5ad92793b24b6f6dd12357b778))
* **deps:** update patch ([151e0f9](https://github.com/s-hirano-ist/s-private/commit/151e0f96835c6c26d6a657c58400b635d906650c))
* **deps:** update patch ([7e6e7ab](https://github.com/s-hirano-ist/s-private/commit/7e6e7abc5f79ef36913a23547800c0f359e8d6ea))
* **deps:** update patch ([428650d](https://github.com/s-hirano-ist/s-private/commit/428650dde6d9a93804ea825a0f61745be358820b))
* **deps:** update patch ([4e1f11d](https://github.com/s-hirano-ist/s-private/commit/4e1f11d00ed596b5955ff9df0de15a78098b1a57))
* **deps:** update patch ([98cdc9b](https://github.com/s-hirano-ist/s-private/commit/98cdc9b4a66d8f1582d4ba31d69466ab2ec9e069))
* **deps:** update patch ([9670b7b](https://github.com/s-hirano-ist/s-private/commit/9670b7bf4ed4010e250eef1fae89987a392c71ae))
* **deps:** update patch ([d2342ab](https://github.com/s-hirano-ist/s-private/commit/d2342ab8b2a6dcea8f46b6d514a4d81357986c51))
* **deps:** update patch ([d558ce9](https://github.com/s-hirano-ist/s-private/commit/d558ce9167a8aa6a93ad4f6e2e52f6209f2848e3))
* **deps:** update patch ([228f253](https://github.com/s-hirano-ist/s-private/commit/228f2532d3189489cfb8f8e679002daef4f26bd0))
* **deps:** update patch ([a191cb9](https://github.com/s-hirano-ist/s-private/commit/a191cb98f8bc9e7d5bbb8a4ad4fe9417c4a1e74f))
* **deps:** update patch ([4721e6d](https://github.com/s-hirano-ist/s-private/commit/4721e6d6bc274658a344156dc6e8ff38d865ce3f))
* **deps:** update patch ([5362bf1](https://github.com/s-hirano-ist/s-private/commit/5362bf13703560daf0a875fbe280daa9e301d07a))
* **deps:** update patch ([f59ee0d](https://github.com/s-hirano-ist/s-private/commit/f59ee0daf2bdec80f3c4554e25b8bea22e888470))
* **deps:** update patch ([77b6c65](https://github.com/s-hirano-ist/s-private/commit/77b6c6597a10765b748f05f7a60d90c54aa55bfa))
* **deps:** update patch ([51018fd](https://github.com/s-hirano-ist/s-private/commit/51018fdb5e67903ef53363f0acbb10d05bfea6f1))
* **deps:** update peter-evans/create-pull-request digest to 84ae59a ([e1a5a55](https://github.com/s-hirano-ist/s-private/commit/e1a5a555160f94229fb93ff406137ec7d3de62fe))
* **deps:** update pnpm to v10.15.0 ([224c705](https://github.com/s-hirano-ist/s-private/commit/224c705f8287681e2d97f803f9becbe035103510))
* **deps:** update pnpm to v10.15.1 ([b718937](https://github.com/s-hirano-ist/s-private/commit/b71893706626081e92c6b14e495f17fcd0ef2c60))
* **deps:** update pnpm to v10.16.1 ([52c8851](https://github.com/s-hirano-ist/s-private/commit/52c885122370236f8d82bd938fa91feb01dd25b3))
* **deps:** update pnpm to v10.17.0 ([71dd738](https://github.com/s-hirano-ist/s-private/commit/71dd7382cae00cda6d105532e0bb3d305928c79d))
* **deps:** update pnpm to v10.18.1 ([fdb05bc](https://github.com/s-hirano-ist/s-private/commit/fdb05bc19d5222e993a079d4a657425184c391a8))
* **deps:** update pnpm to v10.18.2 ([2eb2ae7](https://github.com/s-hirano-ist/s-private/commit/2eb2ae71328be2591d6e0def378dc9560ab4628e))
* **deps:** update pnpm to v10.18.2 ([6d2ab68](https://github.com/s-hirano-ist/s-private/commit/6d2ab68a9c2e6bbab75251b1ed86c0b460e587c0))
* **deps:** update pnpm to v10.21.0 ([3878e3b](https://github.com/s-hirano-ist/s-private/commit/3878e3b71cddafb7cb0edcb613ac3b48f2855d3e))
* **deps:** update pnpm to v10.21.0 ([3272cbf](https://github.com/s-hirano-ist/s-private/commit/3272cbf2b6446953d8ac4eac3439a93c0dea183e))
* **deps:** update pnpm to v10.23.0 ([d9063a8](https://github.com/s-hirano-ist/s-private/commit/d9063a8a1ee939bed81e14b57754a5e0e677866f))
* **deps:** update s-hirano-ist/s-templates digest to ee962fc ([f83e0f7](https://github.com/s-hirano-ist/s-private/commit/f83e0f75ad69c669d883c81600c4ac60f7eb01df))
* **deps:** update s-hirano-ist/s-templates digest to ee962fc ([32aab11](https://github.com/s-hirano-ist/s-private/commit/32aab11f513ea0b3cca48ad79b3dbc40e58da798))
* **deps:** update storybook monorepo to v10 ([f439db6](https://github.com/s-hirano-ist/s-private/commit/f439db6ee364c175ef36c25b0e1654e64e1b6e72))
* dir names of contents to notes ([57f2f5b](https://github.com/s-hirano-ist/s-private/commit/57f2f5b20961da6b6d016babe056b5da344f42ba))
* dirs ([e4f26ff](https://github.com/s-hirano-ist/s-private/commit/e4f26ffcdaeccc6666d0b75857dc2927c6cee011))
* dirs and ddd ([f705174](https://github.com/s-hirano-ist/s-private/commit/f7051743a593d757581599dd890554cbd5df58e2))
* dirs of common ([d59e20c](https://github.com/s-hirano-ist/s-private/commit/d59e20c8225e924c905d61e6d2db1774b12de3a4))
* dirs of imags ([a2d1833](https://github.com/s-hirano-ist/s-private/commit/a2d1833bcb0be1f1571f73e528273cedf723c513))
* domain modeling on update-db ([e1e1db0](https://github.com/s-hirano-ist/s-private/commit/e1e1db07c38f28f70856630fbbe98c5d1e743f5c))
* domains ([7fdc699](https://github.com/s-hirano-ist/s-private/commit/7fdc69907babadb6fecb23960d76c40319825c03))
* domains ([5938454](https://github.com/s-hirano-ist/s-private/commit/593845471b3217490d03f3d8518beec30284f96e))
* downgrade biome ([c5e90a1](https://github.com/s-hirano-ist/s-private/commit/c5e90a1cfd2ed48968892a18e1a10b708efc603e))
* downgrade vitest eslint ([e76cada](https://github.com/s-hirano-ist/s-private/commit/e76cada7d7e6af216a40a2555c8809f5af0b7c3d))
* entiry factroy refactor ([9bf84ef](https://github.com/s-hirano-ist/s-private/commit/9bf84ef3b0d4e02292f3319a29f4df93bc9f444b))
* eslint to biome ([f1a8c08](https://github.com/s-hirano-ist/s-private/commit/f1a8c08cb8ff9289c31db81bf53e5de20f27a0e8))
* fix biome option ([a64abfc](https://github.com/s-hirano-ist/s-private/commit/a64abfc20dddcc13143c17491159e3bb9922fef3))
* fix biome settings not working with root false ([b0ea573](https://github.com/s-hirano-ist/s-private/commit/b0ea573c1abc2f465e8a9bceea7eb0cc08bcc175))
* fix builds ([28c33d8](https://github.com/s-hirano-ist/s-private/commit/28c33d87dd1637a16153804d34f54fca7ac48001))
* fix ci cocurrent ([e9e923c](https://github.com/s-hirano-ist/s-private/commit/e9e923cf917f611fa57e2955be164c03166d1f7b))
* fix data no update logic on images ([410360c](https://github.com/s-hirano-ist/s-private/commit/410360cc7cdc0dba49b57c11409e4fb6007279c6))
* fix github action lint ([e1d5812](https://github.com/s-hirano-ist/s-private/commit/e1d58124835c8c3864120894a3aac090a0b36172))
* fix knip and config ([10cde39](https://github.com/s-hirano-ist/s-private/commit/10cde39d45c0fafc09efb55a65b72fea00a1f50b))
* fix package.json and dockerfile for release ([75c5b62](https://github.com/s-hirano-ist/s-private/commit/75c5b62670622a31f09c03ec3ccc6b5082051238))
* fix package.json and dockerfile for release ([0e9b591](https://github.com/s-hirano-ist/s-private/commit/0e9b5912163e853b659631ee6270c0eee99fd2c3))
* fix sharp issue ([f2081a5](https://github.com/s-hirano-ist/s-private/commit/f2081a5370f93322ae07c4ac2ae012b5bfb37874))
* fix tests ([17c80a6](https://github.com/s-hirano-ist/s-private/commit/17c80a65153ec84f3dd7fbd6b4d1d0ec106aa130))
* fix tests ([a7879bd](https://github.com/s-hirano-ist/s-private/commit/a7879bd62bc1b921ca64e4f16b8c636258dd9847))
* fix tests and refactor ([0f714d0](https://github.com/s-hirano-ist/s-private/commit/0f714d046644bedab0e16d502c979b6a1f4ae584))
* fix util boxes ([2c1b824](https://github.com/s-hirano-ist/s-private/commit/2c1b8248c87cb554525ee46c6c059d86a7d1518a))
* form ([2423fb9](https://github.com/s-hirano-ist/s-private/commit/2423fb917f2e35d5a6c09175237613d698a27db4))
* format contents ([9d9e390](https://github.com/s-hirano-ist/s-private/commit/9d9e390ff07d751cdb828d8e96b7f0ed2010cfe0))
* forms ([a95fbf8](https://github.com/s-hirano-ist/s-private/commit/a95fbf84529e698a8f4d9637773ab1d46973e8b0))
* i18n ([4e833eb](https://github.com/s-hirano-ist/s-private/commit/4e833eb44d30305ed364f724e99add34c9ce161b))
* infrastructure and domains ([53ae622](https://github.com/s-hirano-ist/s-private/commit/53ae6229cd0712c19b5f1b63ccb01d96f1c96a01))
* introduce events ([199577e](https://github.com/s-hirano-ist/s-private/commit/199577e27137c097409fac385b88364581832486))
* knip ([a04fa6f](https://github.com/s-hirano-ist/s-private/commit/a04fa6ff189d79e7cffe4c2873eead39b6a044d3))
* loading components ([9e80836](https://github.com/s-hirano-ist/s-private/commit/9e808369ee4338187cae9cc9aa0d64f53a8a1f6a))
* **main:** release 8.26.0 ([3e09967](https://github.com/s-hirano-ist/s-private/commit/3e09967931167febf68f4c5526715255c2685d06))
* **main:** release 8.26.0 ([c8b174a](https://github.com/s-hirano-ist/s-private/commit/c8b174a3f823a2a5a23bb0a1b488a4e257a2268c))
* **main:** release 8.26.1 ([01fd392](https://github.com/s-hirano-ist/s-private/commit/01fd392664fa5fb406a73f5d45a1655e5729ccae))
* **main:** release 8.26.1 ([57337be](https://github.com/s-hirano-ist/s-private/commit/57337be75823a6f186d85dbee3a211e01281456b))
* **main:** release 8.26.2 ([46e360e](https://github.com/s-hirano-ist/s-private/commit/46e360ecc7db7d0032d7ffb4ba2e8e4738cb2c5b))
* **main:** release 8.26.2 ([652de61](https://github.com/s-hirano-ist/s-private/commit/652de614369baad46093cc6f1812cb0098474501))
* **main:** release 8.26.3 ([ac2f85a](https://github.com/s-hirano-ist/s-private/commit/ac2f85a51affdd9289745c207e9891609d427bbd))
* **main:** release 8.26.3 ([4f75b28](https://github.com/s-hirano-ist/s-private/commit/4f75b287b818ce2ee30ebd91d4a12b923bc3514f))
* **main:** release 8.26.4 ([c37bb68](https://github.com/s-hirano-ist/s-private/commit/c37bb685b23c1998759f5269b3dda4a6e54db639))
* **main:** release 8.26.4 ([6b11162](https://github.com/s-hirano-ist/s-private/commit/6b11162eb9701d15895193df96300f3815e4e9e0))
* **main:** release 8.27.0 ([e6a99a2](https://github.com/s-hirano-ist/s-private/commit/e6a99a2d4549f34970085807d0c4626387c2a5a7))
* **main:** release 8.28.0 ([4295e77](https://github.com/s-hirano-ist/s-private/commit/4295e77d3e4b16c5ce2d40a25c8d29b98f257afe))
* **main:** release 8.28.0 ([df325f7](https://github.com/s-hirano-ist/s-private/commit/df325f7576c790c211dd46ff3a522ed245d292f4))
* **main:** release 8.29.0 ([2c95a3d](https://github.com/s-hirano-ist/s-private/commit/2c95a3d5a9c6faa03f900aede30798e5043366c6))
* **main:** release 8.29.0 ([178aec2](https://github.com/s-hirano-ist/s-private/commit/178aec21790d17d1045f61639d12b69ca4147eb1))
* **main:** release 9.0.0 ([29e3b97](https://github.com/s-hirano-ist/s-private/commit/29e3b97e87871af19d96fbf698ee97ac0928fc12))
* **main:** release 9.0.0 ([bda0ba5](https://github.com/s-hirano-ist/s-private/commit/bda0ba528cb20ed56bcb4ba1d230983185820176))
* **main:** release 9.0.1 ([ef120be](https://github.com/s-hirano-ist/s-private/commit/ef120beae1d6f723a168a3ae1af43d061f67afa0))
* **main:** release 9.1.0 ([5ad02b2](https://github.com/s-hirano-ist/s-private/commit/5ad02b2ea93cd3061c6219926010fe1c74164da7))
* **main:** release 9.2.0 ([06cca84](https://github.com/s-hirano-ist/s-private/commit/06cca847a225b1aa6a8dc2f084ff88f5b33e4ad9))
* **main:** release 9.3.0 ([d52fb74](https://github.com/s-hirano-ist/s-private/commit/d52fb748045d55ffbac69b8fc4b0646bfaa04013))
* **main:** release 9.3.1 ([447ffdb](https://github.com/s-hirano-ist/s-private/commit/447ffdb1875fec8e245e37563209a4bbf8125d07))
* **main:** release 9.3.1 ([f1d439b](https://github.com/s-hirano-ist/s-private/commit/f1d439bdd793afc601e8cd5577e90a7a1aad6839))
* **main:** release 9.4.0 ([1a5a300](https://github.com/s-hirano-ist/s-private/commit/1a5a30022d6db505ec1a766e29c97ea5b76b8a4e))
* **main:** release 9.4.0 ([878c3ee](https://github.com/s-hirano-ist/s-private/commit/878c3eedfbbd349931e29aa767155ba68ffeaaec))
* **main:** release 9.5.0 ([5a3dc08](https://github.com/s-hirano-ist/s-private/commit/5a3dc08e3c888b4f3d083be9f9cf8deb55617cae))
* **main:** release 9.5.1 ([4d7c862](https://github.com/s-hirano-ist/s-private/commit/4d7c8626f65c3dc54ffaf2ee554e0e05481e3229))
* **main:** release 9.5.2 ([968939d](https://github.com/s-hirano-ist/s-private/commit/968939d76fc54d3b5172e0a15d7edaf0c7fe2e91))
* **main:** release 9.5.2 ([8d6238a](https://github.com/s-hirano-ist/s-private/commit/8d6238a78aa641101b3dd19d345a536f53d46b63))
* **main:** release 9.6.0 ([6ab07ae](https://github.com/s-hirano-ist/s-private/commit/6ab07ae4fc4ea538f2f3de2c104344cb877b1663))
* **main:** release 9.6.0 ([823b21e](https://github.com/s-hirano-ist/s-private/commit/823b21ead3e8062f67627ac73615655a423a3544))
* **main:** release 9.7.0 ([7f439d6](https://github.com/s-hirano-ist/s-private/commit/7f439d6d1409520aca1e9defe9361deae5676f1f))
* **main:** release 9.7.0 ([717015e](https://github.com/s-hirano-ist/s-private/commit/717015ecb99f636bf302b323558e52fe7b45544b))
* **main:** release 9.8.0 ([6897b94](https://github.com/s-hirano-ist/s-private/commit/6897b946b259a3f2ef2732c21346d1ed62e687b4))
* **main:** release 9.8.0 ([8659622](https://github.com/s-hirano-ist/s-private/commit/8659622e5ecdd977c67682710c8d7f59190f968f))
* **main:** release 9.8.1 ([c9fdd36](https://github.com/s-hirano-ist/s-private/commit/c9fdd36b48142d5a225934f6aef24087afdac539))
* makeUserId ([6b2d114](https://github.com/s-hirano-ist/s-private/commit/6b2d114cf23dcfc6f13185a55d15dd05e4a57006))
* migrate @storybook/test to storybook/test ([84bfc57](https://github.com/s-hirano-ist/s-private/commit/84bfc5738b6398a41984105c130873da4717f686))
* more fixes on ddd ([0161502](https://github.com/s-hirano-ist/s-private/commit/01615025723ac3ef3fe1a270401875671a3970e5))
* move app ([a9b8c45](https://github.com/s-hirano-ist/s-private/commit/a9b8c457148d5f72b75a03ce54dc81e9fb1b8e89))
* move infrastructures ([91a74cd](https://github.com/s-hirano-ist/s-private/commit/91a74cd33276b1a56e8f9d972750fa40919d6149))
* move o11y ([e70c0dd](https://github.com/s-hirano-ist/s-private/commit/e70c0dd62fa677f0e2af482b7120e20d3437fa5c))
* move s-components to @s-hirano-ist/s-ui ([8997da9](https://github.com/s-hirano-ist/s-private/commit/8997da948099646bdb45215d06b213a80b60ea38))
* move s-domains to @s-hirano-ist/s-core ([cd7a27e](https://github.com/s-hirano-ist/s-private/commit/cd7a27e6d3dbd7f4753beaf2eaba49bd8b59611b))
* news category ([a4cf1ac](https://github.com/s-hirano-ist/s-private/commit/a4cf1ac59bb0eda15ad888b2917b4900cddc0d34))
* news to articles ([812ac5f](https://github.com/s-hirano-ist/s-private/commit/812ac5fcefc7ae3a79b54ce2eaa7938cd4c9066e))
* no deps to prisma on domain modeling ([60de1ab](https://github.com/s-hirano-ist/s-private/commit/60de1abade1248097420c06d0fcdef23c032efba))
* refactor CI/CD workflows and remove unused submodule update wo… ([5509edc](https://github.com/s-hirano-ist/s-private/commit/5509edcf31f1a5ce38228ca670842c32121030ce))
* refactor CI/CD workflows and remove unused submodule update workflow ([28c844e](https://github.com/s-hirano-ist/s-private/commit/28c844e163965590551804c6fdf9beefb45c2b96))
* refactor pino ([81b4c4b](https://github.com/s-hirano-ist/s-private/commit/81b4c4bf18634e1fadd9024537670f5a2ab77e04))
* refactor pino and pushover ([fbe2e4b](https://github.com/s-hirano-ist/s-private/commit/fbe2e4b314f230866a865eb597f070b8ca343021))
* refactor search and ai pages ([3c22aa3](https://github.com/s-hirano-ist/s-private/commit/3c22aa3e195545c5b6d602a3a978212b6e6bc070))
* revert suspense ([44a2798](https://github.com/s-hirano-ist/s-private/commit/44a2798576db09b5076f3775b01e2d69cd0b99a9))
* search component paths ([560d466](https://github.com/s-hirano-ist/s-private/commit/560d46654e33455adca67c04e2c7b3b0c0e1157b))
* search components ([35d7464](https://github.com/s-hirano-ist/s-private/commit/35d7464bcb5e11d1531199af5a8ddba9d2ff4823))
* small changes on dirs ([ed20e50](https://github.com/s-hirano-ist/s-private/commit/ed20e505873f462fece6310b8b11b14ad273123d))
* small file moves ([7b755b6](https://github.com/s-hirano-ist/s-private/commit/7b755b64dd790101848be8d780e2ae6dd645ddeb))
* tailwind classes ([9d030ca](https://github.com/s-hirano-ist/s-private/commit/9d030ca56d3828ef9beb9274b97d0f65242fd88e))
* tailwind css colors ([b2ec845](https://github.com/s-hirano-ist/s-private/commit/b2ec8454c580a653e3ee1b752bd4f6d02c07db12))
* tests ([3e7b4dd](https://github.com/s-hirano-ist/s-private/commit/3e7b4dde4c32900de2a4ee8a389382b13ad1c1d7))
* tests ([90051d8](https://github.com/s-hirano-ist/s-private/commit/90051d83c955bf88665fa74ba3d23d9be6a81e61))
* type defs in link and image card data ([88a3828](https://github.com/s-hirano-ist/s-private/commit/88a38283c0b66d6aa2cb318ecc7c1146a3a46ccc))
* types ([e4be7d1](https://github.com/s-hirano-ist/s-private/commit/e4be7d182c143626f86c1589bc8bdc00b17af20e))
* types on get news ([8146a3d](https://github.com/s-hirano-ist/s-private/commit/8146a3dafc5e3ac01697f9d0c174373fff940d4a))
* update and create db ([9b3f0b2](https://github.com/s-hirano-ist/s-private/commit/9b3f0b2a9b2c99435b7c976fa5846e5b86649f65))
* update deps ([47e2c4e](https://github.com/s-hirano-ist/s-private/commit/47e2c4e535b7f4df1ba834cedd7d4cc7433bbb49))
* update license checker ([a3d1a52](https://github.com/s-hirano-ist/s-private/commit/a3d1a522b3cc8bf7260f98f4b0717c2210f2af38))
* update license checker ([6c3ef3b](https://github.com/s-hirano-ist/s-private/commit/6c3ef3b9af54f182a2efd63b0512fa0cf4adba23))
* update renovate configuration and fix formatting in depcruise … ([23fb2e7](https://github.com/s-hirano-ist/s-private/commit/23fb2e763229c9bebba98c3fc66eafa5d7957b61))
* update renovate configuration and fix formatting in depcruise workflow ([8c18bf4](https://github.com/s-hirano-ist/s-private/commit/8c18bf4afd689e549b738788c2390e5df792fce0))
* use hooks ([ad41aa6](https://github.com/s-hirano-ist/s-private/commit/ad41aa6cf156d3968d4936ca13055ed55a8f61dd))
* use relative paths ([b302576](https://github.com/s-hirano-ist/s-private/commit/b3025761275d9b316f627db6c3808e83483154e2))

## [9.8.1](https://github.com/s-hirano-ist/s-private/compare/v9.8.0...v9.8.1) (2025-11-18)


### Bug Fixes

* downgrade @biomejs/biome dependency from 2.3.4 to 2.2.6 ([b72e048](https://github.com/s-hirano-ist/s-private/commit/b72e048fec089dfdfd9fe22be0f2bcbcb5e77714))
* update dependency-cruiser configuration to exclude additional files ([df4503b](https://github.com/s-hirano-ist/s-private/commit/df4503b4c02af4a94497a16b2564060273c73dc5))
* update dependency-cruiser configuration to exclude additional files ([22c82d1](https://github.com/s-hirano-ist/s-private/commit/22c82d1651c2bb27d96d2a2ae69ff592918941c1))

## [9.8.0](https://github.com/s-hirano-ist/s-private/compare/v9.7.0...v9.8.0) (2025-10-18)


### Features

* add reports ([95dad9a](https://github.com/s-hirano-ist/s-private/commit/95dad9a0d582c9274b2a060a84a754f7040c8563))


### Bug Fixes

* biome ([80f9ddc](https://github.com/s-hirano-ist/s-private/commit/80f9ddcd5de76e76cf64672b4ad29a56e69698c0))
* biome ([84b212d](https://github.com/s-hirano-ist/s-private/commit/84b212dee73a25f7e5eae7541b781d9f452c00a1))
* update SENTRY_REPORT_URL path in Dockerfile ([a57b4bc](https://github.com/s-hirano-ist/s-private/commit/a57b4bc9a72c9aa46a394002b7ef7c12038337ef))
* update SENTRY_REPORT_URL path in Dockerfile ([754612a](https://github.com/s-hirano-ist/s-private/commit/754612a88af1433eab07a4e974c5d301ee93fcba))

## [9.7.0](https://github.com/s-hirano-ist/s-private/compare/v9.6.0...v9.7.0) (2025-10-13)


### Features

* add jscpd workflow and update package.json for jscpd reporting ([16227c4](https://github.com/s-hirano-ist/s-private/commit/16227c42e4097f31e5ba065b4364e406eabfd3e9))
* add license check workflow and update related scripts and documentation ([36fc005](https://github.com/s-hirano-ist/s-private/commit/36fc005b55b6a50832a610ba3e9c5f207d886d67))
* add prisma generate command for s-private-app during dependency installation ([9d0b2d7](https://github.com/s-hirano-ist/s-private/commit/9d0b2d7ac2e5a0fdfe3dadca377319caf3cc49f0))
* add volta ([f05c8ee](https://github.com/s-hirano-ist/s-private/commit/f05c8eecf6f2c3fa73ef4a54cfce8f0731bcbdad))
* update license summary and add license checker script ([3ec9cde](https://github.com/s-hirano-ist/s-private/commit/3ec9cde2575098ec40c6bc215ca9caeb1505c3f4))
* update license summary and add license checker script ([9bef43f](https://github.com/s-hirano-ist/s-private/commit/9bef43fa93187a6a713a0d3719e020257a57b9df))


### Bug Fixes

* dockerfile ([1c11755](https://github.com/s-hirano-ist/s-private/commit/1c117551c6b99e1a19b883a02233818408075350))
* dockerfile ([dadd7ce](https://github.com/s-hirano-ist/s-private/commit/dadd7ce502d98aac20d45d6a597c34ba934d95a6))
* dockerfile ([d803cbe](https://github.com/s-hirano-ist/s-private/commit/d803cbeeedc7b006f5daf55e1927234fe2f59da3))
* dockerfile settings ([739b718](https://github.com/s-hirano-ist/s-private/commit/739b718b6fcf0c282b64e1c2de6f0acb4d28d4a0))
* downgrade eslint ([b23612f](https://github.com/s-hirano-ist/s-private/commit/b23612f8ddf4048cea0f3212fc479e84eff453b8))
* enhance security documentation and add automated dependency management details ([a1d607b](https://github.com/s-hirano-ist/s-private/commit/a1d607b8a9ce6d64baf17df5f4d9e61688e18f5f))
* move prisma generate command to the end of Dockerfile for proper execution ([eaf14f9](https://github.com/s-hirano-ist/s-private/commit/eaf14f9ccdf875bc4aceef92538c6ea3efd522a0))
* update Dockerfile to ensure correct copying of node_modules ([da5bc01](https://github.com/s-hirano-ist/s-private/commit/da5bc014f2a1d5e798c4adb62a48a37baa1816d0))
* update Dockerfile to ensure correct copying of node_modules ([043832c](https://github.com/s-hirano-ist/s-private/commit/043832c3b8f270753343524fe3ba5992e1d7948c))

## [9.6.0](https://github.com/s-hirano-ist/s-private/compare/v9.5.2...v9.6.0) (2025-10-12)


### Features

* add Input and Textarea components with styling and utility functions ([7f01608](https://github.com/s-hirano-ist/s-private/commit/7f01608f81f28cf53af86e189fb70ca83f73b1a2))
* use pnpm workspace ([240665b](https://github.com/s-hirano-ist/s-private/commit/240665b3b8abb9ac09559bb938348afdc7fabcfb))


### Bug Fixes

* build ([5fa4d21](https://github.com/s-hirano-ist/s-private/commit/5fa4d212ac57e096e1a8384128679b50b425ed20))
* coverage ([7107199](https://github.com/s-hirano-ist/s-private/commit/7107199837e0d6a9112086f7eaada2ddfde96ab6))
* dependency cruiser ([d67f699](https://github.com/s-hirano-ist/s-private/commit/d67f699035a9abb572b341a1121139c774f8a12b))
* deps ([882e676](https://github.com/s-hirano-ist/s-private/commit/882e6767b49e115ba46796b89722ad65c072b6d1))
* deps ([4fed944](https://github.com/s-hirano-ist/s-private/commit/4fed944c980e045925d335338f1b384d2b5a89ef))
* deps ([2e67a35](https://github.com/s-hirano-ist/s-private/commit/2e67a3526a912849404b650371d394abf21fdc91))
* eslint ([758922b](https://github.com/s-hirano-ist/s-private/commit/758922be68aa5b7aa1f841765466c5dca0aa2abc))
* jscpd ([8583a4c](https://github.com/s-hirano-ist/s-private/commit/8583a4cb6c96817c18f1c35dda453bbf870f423d))
* knip ([e9edb82](https://github.com/s-hirano-ist/s-private/commit/e9edb826318fda652e4f322d06cc2329c71729f5))
* knip ([f1c7261](https://github.com/s-hirano-ist/s-private/commit/f1c72613f59fe5b056ee85438ae285b19162f386))
* knip ([432ccf3](https://github.com/s-hirano-ist/s-private/commit/432ccf39884d8cb118b424d82c5333c4a69bb603))
* knip and ci ([c4ac43f](https://github.com/s-hirano-ist/s-private/commit/c4ac43f5cc256c757d55e515553a51110ab7a252))
* tests ([b4edda4](https://github.com/s-hirano-ist/s-private/commit/b4edda4204f9b2efe47d119a8f44f78394e78da0))
* tests ([20515d9](https://github.com/s-hirano-ist/s-private/commit/20515d9ebbc6202225757cade44f7787cdd1849e))
* vitest ([e1fcf8f](https://github.com/s-hirano-ist/s-private/commit/e1fcf8f61b32edb83a92997a27a743472accd627))

## [9.5.2](https://github.com/s-hirano-ist/s-private/compare/v9.5.1...v9.5.2) (2025-09-10)


### Bug Fixes

* ci of pnpm ([8886acb](https://github.com/s-hirano-ist/s-private/commit/8886acbc73fc12026aa312b8aff14f7ef6943ff8))

## [9.5.1](https://github.com/s-hirano-ist/s-private/compare/v9.5.0...v9.5.1) (2025-09-08)


### Bug Fixes

* tests ([4de9555](https://github.com/s-hirano-ist/s-private/commit/4de9555d920414742593d81c84356a47a2c3bbe6))

## [9.5.0](https://github.com/s-hirano-ist/s-private/compare/v9.4.0...v9.5.0) (2025-09-02)


### Features

* add export service ([b70d621](https://github.com/s-hirano-ist/s-private/commit/b70d621dafda045641cb8344830c2c7179b55611))

## [9.4.0](https://github.com/s-hirano-ist/s-private/compare/v9.3.1...v9.4.0) (2025-08-27)


### Features

* add update db ([80b7423](https://github.com/s-hirano-ist/s-private/commit/80b74237be18bb5a83809623d989413438191b68))


### Bug Fixes

* knip ([5466348](https://github.com/s-hirano-ist/s-private/commit/546634829add753386ceac517d16b49e8506fe6e))

## [9.3.1](https://github.com/s-hirano-ist/s-private/compare/v9.3.0...v9.3.1) (2025-08-22)


### Bug Fixes

* design small fixes ([4256d99](https://github.com/s-hirano-ist/s-private/commit/4256d99e806e6c38ece90685f671277023329020))
* designs of books ([c866b69](https://github.com/s-hirano-ist/s-private/commit/c866b69e8b474e7443a2c58af4fc0ee0355f7a69))
* no zoom ([cc2c980](https://github.com/s-hirano-ist/s-private/commit/cc2c980dd413c4267cee99bf5c160ac7b7a3877d))

## [9.3.0](https://github.com/s-hirano-ist/s-private/compare/v9.2.0...v9.3.0) (2025-08-21)


### Features

* add command for search ([82c6720](https://github.com/s-hirano-ist/s-private/commit/82c67202e9a38e34d8ca8e586b810a6404eda768))
* add rich search ([4c6ec5a](https://github.com/s-hirano-ist/s-private/commit/4c6ec5a9435c04e7f792b240b5ac1f3394aece0f))
* change search function temp ([3e65921](https://github.com/s-hirano-ist/s-private/commit/3e65921dfb8078237d54680bac3d6698b755a362))


### Bug Fixes

* autofix lint errors ([b17970f](https://github.com/s-hirano-ist/s-private/commit/b17970f7349145b7f648f4819c026e55e11ae130))
* biome ([a3921f4](https://github.com/s-hirano-ist/s-private/commit/a3921f4f75afd1fadcebde3521d1d73013380c5f))
* command to dialog ([098d06b](https://github.com/s-hirano-ist/s-private/commit/098d06bb888c10bae1be7ac36f66d334e669b869))
* command to dialog ([dfb42c0](https://github.com/s-hirano-ist/s-private/commit/dfb42c0387d00a9f83f7b54c78cf0ee33e8effa4))
* delete close button on modal ([6de7f10](https://github.com/s-hirano-ist/s-private/commit/6de7f10fc49dc8bd178c223a7c2b0edc1a76b9d2))
* design of image-card ([be71815](https://github.com/s-hirano-ist/s-private/commit/be71815deab0bca767b2cf40ea3301018e5549f8))
* designs of command search ([92c4a71](https://github.com/s-hirano-ist/s-private/commit/92c4a71196deceedb58c436fc23ae5965e87cb92))
* error not handling ([98e2738](https://github.com/s-hirano-ist/s-private/commit/98e27381253b8c23cbcfd54377f228628d3c5e3e))
* error not handling ([f5d098e](https://github.com/s-hirano-ist/s-private/commit/f5d098ed2f8d0c8b9c73876e0e1899fa2a590dd0))
* link in footer ([be40f21](https://github.com/s-hirano-ist/s-private/commit/be40f21e8e726a19a907b31b7c38b348453f388d))
* null show on link-card ([6f955f2](https://github.com/s-hirano-ist/s-private/commit/6f955f27051fa7b63bac05f492a5375181ef9801))
* route error on footer ([bd9e35b](https://github.com/s-hirano-ist/s-private/commit/bd9e35bfb02581e92379bf636a66548890792500))
* search card bug execute trigger ([0a51f0c](https://github.com/s-hirano-ist/s-private/commit/0a51f0c854b9cabc56dc5f4099db28398fac1aac))
* search card bug execute trigger ([094d08f](https://github.com/s-hirano-ist/s-private/commit/094d08f819fdfe98eadaca991fd813c3edbda544))
* search flick bug ([792ff14](https://github.com/s-hirano-ist/s-private/commit/792ff1499dd9111556ef6643858e3f6db9de87ec))
* search flick bug ([26bf954](https://github.com/s-hirano-ist/s-private/commit/26bf954f3a86f65322583230b5a152a7e969c803))
* search links ([7715b38](https://github.com/s-hirano-ist/s-private/commit/7715b386ad7d09fa0715a9c0825fcc9480a384d3))

## [9.2.0](https://github.com/s-hirano-ist/s-private/compare/v9.1.0...v9.2.0) (2025-08-19)


### Features

* add created at and exported at at domain ([be60340](https://github.com/s-hirano-ist/s-private/commit/be60340091b5385fbf1e492be7a59a208e3627a5))
* add created at and exported at at domain ([a323875](https://github.com/s-hirano-ist/s-private/commit/a3238758b12b1e98e5d1e546146bf2d89e63877c))
* add domain modeling ([0d3e784](https://github.com/s-hirano-ist/s-private/commit/0d3e784e51dcd10ea3d804c1ca9bdcf5e49279c7))
* add domain modeling for contents and images ([bf5f719](https://github.com/s-hirano-ist/s-private/commit/bf5f719be931cf2465beb36f10a57fbc5e7a7486))
* add domain modeling for news ([d887dfd](https://github.com/s-hirano-ist/s-private/commit/d887dfd36d8a121b5806e09bd3585c87970acbbe))
* add domain modeling to all ([471252b](https://github.com/s-hirano-ist/s-private/commit/471252bb7345f81de2b1f1e65d5228cc6710c35c))


### Bug Fixes

* biome and lint ([bd9bb69](https://github.com/s-hirano-ist/s-private/commit/bd9bb69036b3a1a718c67076fc87c447effb60b6))
* builds ([467a301](https://github.com/s-hirano-ist/s-private/commit/467a3010cf26fc2175f87e5a9bde6cf811578790))

## [9.1.0](https://github.com/s-hirano-ist/s-private/compare/v9.0.1...v9.1.0) (2025-08-17)


### Features

* add infinity scroll ([c292552](https://github.com/s-hirano-ist/s-private/commit/c2925523866f6a87c212abe8267c203fe1864832))
* add infinity scroll ([06b0aa5](https://github.com/s-hirano-ist/s-private/commit/06b0aa5366472ff555b1d0362c254e0e42be907d))
* add more cache ([8199b68](https://github.com/s-hirano-ist/s-private/commit/8199b68ce086fb86a30ae361e169ea79f792af8c))
* add more cache ([b97b147](https://github.com/s-hirano-ist/s-private/commit/b97b1470e2382a8b21e96cf1b4807be589f59822))
* add more performance ([700041e](https://github.com/s-hirano-ist/s-private/commit/700041e031cf8c413aa8fcb9d18034a3fbad6ed7))
* add use cache ([55bc835](https://github.com/s-hirano-ist/s-private/commit/55bc8351ccf656a6fdd608d3401632fc73f75d6b))
* add user cache ([65b2351](https://github.com/s-hirano-ist/s-private/commit/65b2351f6b8980d5ac91ef2e1441b482f21f7a32))


### Bug Fixes

* design layouts ([45b77c5](https://github.com/s-hirano-ist/s-private/commit/45b77c5f2dcd4ebe8d246abba4e4f3397edd4d43))
* duplicate error on keys ([f5f2962](https://github.com/s-hirano-ist/s-private/commit/f5f296221f1f880c31c77f0f04f15e23bf7453ed))
* error on prisma cache ([d93c2dc](https://github.com/s-hirano-ist/s-private/commit/d93c2dc2243906dcf6e667c90776312bacfebaf8))
* error on prisma cache ([d1efe9f](https://github.com/s-hirano-ist/s-private/commit/d1efe9fb32c092f730ff62dcdb0d1a7847f07d87))
* fmt ([ffd20cd](https://github.com/s-hirano-ist/s-private/commit/ffd20cdfb2f2a54620e27340b6a8e37c6ba0fe61))

## [9.0.1](https://github.com/s-hirano-ist/s-private/compare/v9.0.0...v9.0.1) (2025-08-17)


### Bug Fixes

* cache tag on prisma ([382d66d](https://github.com/s-hirano-ist/s-private/commit/382d66dc673fc429b0568769928e552c9e39f4ca))
* design of modal ([11feb2b](https://github.com/s-hirano-ist/s-private/commit/11feb2bc8642a0dc7679adcdbe8109e5f8fceac5))
* footer design ([e8d2997](https://github.com/s-hirano-ist/s-private/commit/e8d29971a4e9e8a0ff7053e0719100cc3f3aa8e7))
* footer design ([7672363](https://github.com/s-hirano-ist/s-private/commit/76723635a66b9b0c2e2e5fa3367e0f8256a59791))
* footer design of highlight ([86cd8d8](https://github.com/s-hirano-ist/s-private/commit/86cd8d848cf7e8e20dfe6784807008d73993d860))
* footer design of highlight ([64fd795](https://github.com/s-hirano-ist/s-private/commit/64fd795d6ed45d2a2b6cbc05bf29c93016f2cf04))
* link-card design ([c7fd6d3](https://github.com/s-hirano-ist/s-private/commit/c7fd6d3bf9a79db74c9b352068604e8352f33d73))
* link-card design ([a0de8fa](https://github.com/s-hirano-ist/s-private/commit/a0de8fab97cf54fa7c546616e4a7c48ce1e2d94a))
* performance of footer ([de24cdc](https://github.com/s-hirano-ist/s-private/commit/de24cdc16acf283abe455c0696bb3312f1b07d6b))
* performance of footer ([3ce6c62](https://github.com/s-hirano-ist/s-private/commit/3ce6c62ab75119525ecb8130dec165e2bb1a282d))
* zod compat ([8f4e9a1](https://github.com/s-hirano-ist/s-private/commit/8f4e9a1fba401734c38ca6aef86b7614a3334785))

## [9.0.0](https://github.com/s-hirano-ist/s-private/compare/v8.29.0...v9.0.0) (2025-08-16)


### ⚠ BREAKING CHANGES

* v9

### Features

* version up ([7c33bdc](https://github.com/s-hirano-ist/s-private/commit/7c33bdc255ef23d49b551661ff407cea8bf368a1))

## [8.29.0](https://github.com/s-hirano-ist/s-private/compare/v8.28.0...v8.29.0) (2025-08-16)


### Features

* better performance on tabs ([f9bf124](https://github.com/s-hirano-ist/s-private/commit/f9bf1245075abd7233a1ce38c0e3aec473271fcc))
* better performance on tabs ([1bf0f82](https://github.com/s-hirano-ist/s-private/commit/1bf0f8219cc2009d32a321032174a6011afe7d7d))

## [8.28.0](https://github.com/s-hirano-ist/s-private/compare/v8.27.0...v8.28.0) (2025-08-16)


### Features

* add error boundary ([a2885c8](https://github.com/s-hirano-ist/s-private/commit/a2885c80bcc4df3adebd3f72ceb837bb03940117))
* add error boundary ([60e833a](https://github.com/s-hirano-ist/s-private/commit/60e833adf072b85aed9397b0470e58447b0e0a2a))


### Bug Fixes

* no error catches ([b0e85a1](https://github.com/s-hirano-ist/s-private/commit/b0e85a1f8568fdedf7dc28d29ecd055edba96693))
* tests ([a11cda3](https://github.com/s-hirano-ist/s-private/commit/a11cda3595d263d81a0d6dfdb0b423dd08c9781e))

## [8.27.0](https://github.com/s-hirano-ist/s-private/compare/v8.26.4...v8.27.0) (2025-08-16)


### Features

* add delete functioon ([daa7648](https://github.com/s-hirano-ist/s-private/commit/daa7648364edd68acbcfb89a11a3e4f68d2c1649))
* add delete images ([136404d](https://github.com/s-hirano-ist/s-private/commit/136404d3da86d8899ea3c617689f461bfb74029d))
* add duplicate entry ([b4016c4](https://github.com/s-hirano-ist/s-private/commit/b4016c46180775911271473cbf2aa10268c7dd57))
* add duplicate revert function ([3bab684](https://github.com/s-hirano-ist/s-private/commit/3bab684ffad08ece4491dd44b7a6c3bcc695ffa2))
* add duplicate revert function ([423d8b5](https://github.com/s-hirano-ist/s-private/commit/423d8b52fe44cb34af91461bda22dfe0500032ad))
* delete viewer page ([65d1e5b](https://github.com/s-hirano-ist/s-private/commit/65d1e5bd8e468a1c9c60e220979f40cfe4a7c869))

## [8.26.4](https://github.com/s-hirano-ist/s-private/compare/v8.26.3...v8.26.4) (2025-08-15)


### Bug Fixes

* add check for duplicate ([f9483e7](https://github.com/s-hirano-ist/s-private/commit/f9483e74607eb3e0e78061e05c22d3650cf5ebc1))
* small fixes ([1127595](https://github.com/s-hirano-ist/s-private/commit/1127595f6d7fa2adc4aa11c90dbe52dfba55b7c0))
* small fixes ([6b7d98f](https://github.com/s-hirano-ist/s-private/commit/6b7d98f57429a5710e04fe022412da62a44e7e9b))
* tests ([52e314e](https://github.com/s-hirano-ist/s-private/commit/52e314e135e751906d20cc77339dcb4e28983e85))

## [8.26.3](https://github.com/s-hirano-ist/s-private/compare/v8.26.2...v8.26.3) (2025-08-15)


### Bug Fixes

* tests ([534aefe](https://github.com/s-hirano-ist/s-private/commit/534aefeabdf29cf5c76d337e511997fb131316e5))

## [8.26.2](https://github.com/s-hirano-ist/s-private/compare/v8.26.1...v8.26.2) (2025-08-14)


### Bug Fixes

* image show ([23253b2](https://github.com/s-hirano-ist/s-private/commit/23253b2fad63a63ecdd581ccffc30f12c8b4c4a0))

## [8.26.1](https://github.com/s-hirano-ist/s-private/compare/v8.26.0...v8.26.1) (2025-08-13)


### Bug Fixes

* refactor pino and pushover ([e5f75d9](https://github.com/s-hirano-ist/s-private/commit/e5f75d9b88129d74fb610ca037e90285545c6ded))

## [8.26.0](https://github.com/s-hirano-ist/s-private/compare/v8.25.0...v8.26.0) (2025-08-13)


### Features

* refactor simple search ([f660350](https://github.com/s-hirano-ist/s-private/commit/f660350fc2735891c70c4662696ada4a65bfa80e))

## [8.25.0](https://github.com/s-hirano-ist/s-private/compare/v8.24.2...v8.25.0) (2025-08-13)


### Features

* ddd pattern to match cqrs ([61dbff6](https://github.com/s-hirano-ist/s-private/commit/61dbff62a6c933607950e7de4893795f37b58d01))
* merge dumper and viewer ([dbe1ae7](https://github.com/s-hirano-ist/s-private/commit/dbe1ae717a13daa8d081f2f5fd4786ae22557932))
* merge dumper and viewer ([eb3ef43](https://github.com/s-hirano-ist/s-private/commit/eb3ef435f32936d4f9b5890e53e3b38405bca83a))


### Bug Fixes

* add more min h to contents descriptions ([293f8d8](https://github.com/s-hirano-ist/s-private/commit/293f8d8f7512e56c145b9f0045b7f4d8aebe9fd4))
* autofix biome ([fd3a47c](https://github.com/s-hirano-ist/s-private/commit/fd3a47c349ce7eeae4003feae5a94b00b8686482))
* contents repository ([100d77b](https://github.com/s-hirano-ist/s-private/commit/100d77b927f057afec8db115da5f9580df0ad6a1))
* fix lang options ([edcf702](https://github.com/s-hirano-ist/s-private/commit/edcf702b50f535f57a7d6021512bc9e1df8f1ef2))

## [8.24.2](https://github.com/s-hirano-ist/s-private/compare/v8.24.1...v8.24.2) (2025-08-03)


### Bug Fixes

* simple search ([8655e6f](https://github.com/s-hirano-ist/s-private/commit/8655e6f821b6b18657b2e3d9796f054545a87041))
* simple search ([c8320c7](https://github.com/s-hirano-ist/s-private/commit/c8320c71657aca922a029ba96652f6e099114a15))

## [8.24.1](https://github.com/s-hirano-ist/s-private/compare/v8.24.0...v8.24.1) (2025-08-03)


### Bug Fixes

* add margin x on static news ([8abc66a](https://github.com/s-hirano-ist/s-private/commit/8abc66ac679380373e4bb88bf8c79355e2ea1302))
* break words on static news ([46f742b](https://github.com/s-hirano-ist/s-private/commit/46f742bfae5ce3208829390bda339108ee375bd0))
* formatter ([e86c32f](https://github.com/s-hirano-ist/s-private/commit/e86c32fe0ae722a7e1a7ccab44dd43c7edabfc92))

## [8.24.0](https://github.com/s-hirano-ist/s-private/compare/v8.23.0...v8.24.0) (2025-08-02)


### Features

* add error handling ([6ab5c03](https://github.com/s-hirano-ist/s-private/commit/6ab5c03ae079a2deb1aac14f0e94c7654798285b))
* add error handling ([36e8697](https://github.com/s-hirano-ist/s-private/commit/36e86973cef31b20e91117a39e85c0ee23c5e6ce))
* change colors ([6642a35](https://github.com/s-hirano-ist/s-private/commit/6642a350f87a2fac67cd3a8a0054f66dcd9b86d4))


### Bug Fixes

* layout of news ([beaf323](https://github.com/s-hirano-ist/s-private/commit/beaf3236615f9c7bbdc03d62a45848a556f8adcd))
* test on tailwind ([8882edd](https://github.com/s-hirano-ist/s-private/commit/8882eddaf481107ee9b03af97b162fd9944f27f5))

## [8.23.0](https://github.com/s-hirano-ist/s-private/compare/v8.22.0...v8.23.0) (2025-08-02)


### Features

* add forbidden page ([79887f7](https://github.com/s-hirano-ist/s-private/commit/79887f789241a51b24dfe70887988f46eb6b97fe))
* add forbidden page ([dd65b9a](https://github.com/s-hirano-ist/s-private/commit/dd65b9a66281fd65e86f2b2c38215fe0485bad9b))
* add router cache ([a50856b](https://github.com/s-hirano-ist/s-private/commit/a50856bd2f0e6848cdd06f5a5f7b1faad16912ce))
* add router cache ([69bac23](https://github.com/s-hirano-ist/s-private/commit/69bac234b420f459f31809d86934e7753874bb0b))

## [8.22.0](https://github.com/s-hirano-ist/s-private/compare/v8.21.3...v8.22.0) (2025-08-01)


### Features

* update performance ([e5c94c1](https://github.com/s-hirano-ist/s-private/commit/e5c94c11df5bfa325ae801ee7a21842a570abd3d))


### Bug Fixes

* container presentational pattern to dumper ([0b48cb9](https://github.com/s-hirano-ist/s-private/commit/0b48cb9a2b2fff9d26a92d484004a00b4a79b8c3))
* refactor composition pattern ([3dfc6c6](https://github.com/s-hirano-ist/s-private/commit/3dfc6c60c5e04f1cf35c21c5bbbdb3033ced3f5b))

## [8.21.3](https://github.com/s-hirano-ist/s-private/compare/v8.21.2...v8.21.3) (2025-08-01)


### Bug Fixes

* 依存関係から @tanstack/react-query と @tanstack/react-query-devtools を削除し、ViewerBody コンポーネントを非同期関数に変更してキャッシュされたマークダウンを取得するように修正。QueryClientProvider を削除し、関連するストーリーを削除。 ([d6fc484](https://github.com/s-hirano-ist/s-private/commit/d6fc4848866bee8b55ceb45dd705d5e9afe23e32))

## [8.21.2](https://github.com/s-hirano-ist/s-private/compare/v8.21.1...v8.21.2) (2025-07-30)


### Bug Fixes

* update image property in preview card and static content mappings ([03eaa8a](https://github.com/s-hirano-ist/s-private/commit/03eaa8ac09ce9b183851ed4d4e0b022ff1f32402))

## [8.21.1](https://github.com/s-hirano-ist/s-private/compare/v8.21.0...v8.21.1) (2025-07-30)


### Bug Fixes

* correct path in pull request trigger for renovate-config-validator ([0af58ed](https://github.com/s-hirano-ist/s-private/commit/0af58edd48adb661780a16b3d06dc581d67835a3))
* remove unnecessary whitespace in StaticNewsStack component ([32819a0](https://github.com/s-hirano-ist/s-private/commit/32819a07673754b96c206465ed22d1d27ec56c81))

## [8.21.0](https://github.com/s-hirano-ist/s-private/compare/v8.20.3...v8.21.0) (2025-07-30)


### Features

* add news and summary ([39cd5e2](https://github.com/s-hirano-ist/s-private/commit/39cd5e2b811796cf7cea16b2432363df9df85786))
* add news and summary ([47b0fb8](https://github.com/s-hirano-ist/s-private/commit/47b0fb8468338ff8895dc0ae25e1409a5bbedcad))


### Bug Fixes

* ci ([deb5f37](https://github.com/s-hirano-ist/s-private/commit/deb5f373f2a2ff0a845a7681e29f476bda868aae))
* code reviews ([eb524a0](https://github.com/s-hirano-ist/s-private/commit/eb524a0211d39ac529bc26ec6a958b4838152237))
* fix ci ([f0f52b7](https://github.com/s-hirano-ist/s-private/commit/f0f52b7cec122228ce4ba1cb72233fe162df6d56))
* tests ([ab1c476](https://github.com/s-hirano-ist/s-private/commit/ab1c47679f652f8617283a2309df1120a39cebb5))

## [8.20.3](https://github.com/s-hirano-ist/s-private/compare/v8.20.2...v8.20.3) (2025-07-05)


### Bug Fixes

* button fmt autofix ([a2c1eb6](https://github.com/s-hirano-ist/s-private/commit/a2c1eb65cd769fdfa8ce88b5c52a7a277771a4c0))
* update storybook settings ([51f4c01](https://github.com/s-hirano-ist/s-private/commit/51f4c016095714c8a0d6d12089255fc9d7f6d0aa))
* update storybook settings ([692b0a7](https://github.com/s-hirano-ist/s-private/commit/692b0a768738b3fc1ccee5a4b3823b9444c4765a)), closes [#1339](https://github.com/s-hirano-ist/s-private/issues/1339)

## [8.20.2](https://github.com/s-hirano-ist/s-private/compare/v8.20.1...v8.20.2) (2025-06-30)


### Bug Fixes

* delete vercel.json ([0884377](https://github.com/s-hirano-ist/s-private/commit/088437734cf73306a2a541f50242128b6bb9fb89))
* disable storybook lint ([189b64c](https://github.com/s-hirano-ist/s-private/commit/189b64c6852f43fbc5e4938950a88891b0c987ec))
* migrate storybook to v9 ([55011a0](https://github.com/s-hirano-ist/s-private/commit/55011a0d0e7d5aa78b5fd2b0711d7ba972ef63a4))

## [8.20.1](https://github.com/s-hirano-ist/s-private/compare/v8.20.0...v8.20.1) (2025-06-28)


### Bug Fixes

* await in search params ([acdc8ad](https://github.com/s-hirano-ist/s-private/commit/acdc8ada786578459e10f555cd043334b7150d22))
* eslint inspector bug ([61eef20](https://github.com/s-hirano-ist/s-private/commit/61eef20ce637382129cbf4e838aefa87c61d7a44))
* eslint settings ([a283728](https://github.com/s-hirano-ist/s-private/commit/a283728ea45dc32c1ca1cbd55a4c1887d7021980))


### Performance Improvements

* add analyzer ([033f45a](https://github.com/s-hirano-ist/s-private/commit/033f45ace9a88c47baedbb12840d414942b977e8))
* add edge to healthcheck ([ec84ab2](https://github.com/s-hirano-ist/s-private/commit/ec84ab2261bd06986b03bc12179475ac6f29b48e))
* add more performance ([4b8131c](https://github.com/s-hirano-ist/s-private/commit/4b8131c648a25884801d1d9783c645ef4a4572ad))
* footer performance updates ([eb93945](https://github.com/s-hirano-ist/s-private/commit/eb93945fd0427351a0bd2403861b7d5da3cc2287))
* instantly change tabs ([54e8083](https://github.com/s-hirano-ist/s-private/commit/54e8083a3c03f5214b70f653a05725d177c8c412))
* use vercel.json ([e2a4c4e](https://github.com/s-hirano-ist/s-private/commit/e2a4c4e178df90b2dd6ff595f37781b8f6b64b92))

## [8.20.0](https://github.com/s-hirano-ist/s-private/compare/v8.19.1...v8.20.0) (2025-06-28)


### Features

* add claude code related ([ff6e348](https://github.com/s-hirano-ist/s-private/commit/ff6e34817d517629c5126984fb220be86d7a17f2))


### Performance Improvements

* update performance of tabs ([1fc00b7](https://github.com/s-hirano-ist/s-private/commit/1fc00b75f955ad0ed12d56e6dc024ed8b33976fc))

## [8.19.1](https://github.com/s-hirano-ist/s-private/compare/v8.19.0...v8.19.1) (2025-06-24)


### Bug Fixes

* 🐛 biome autofix ([fb41cd9](https://github.com/s-hirano-ist/s-private/commit/fb41cd946e39b48ef61a80ebdd4103bbd9514185))

## [8.19.0](https://github.com/s-hirano-ist/s-private/compare/v8.18.2...v8.19.0) (2025-06-14)


### Features

* 🎸 add google api descriptions on book page ([c2e6231](https://github.com/s-hirano-ist/s-private/commit/c2e6231235e8b1e7fb6f36de548f61a317cedd09))
* 🎸 change link of static books to isbn ([4d2ec90](https://github.com/s-hirano-ist/s-private/commit/4d2ec90bdd8937b8501fe7305c10ca56c3c5bb9d))
* change link of static books to isbn ([3efbc1b](https://github.com/s-hirano-ist/s-private/commit/3efbc1b37e85d36da7dd8f969bb56fb6fc286da1))


### Bug Fixes

* 🐛 fix imageType prop position in PreviewStack component ([d5733f9](https://github.com/s-hirano-ist/s-private/commit/d5733f91fa26a5ce670756715d6b482fd79988ff))

## [8.18.2](https://github.com/s-hirano-ist/s-private/compare/v8.18.1...v8.18.2) (2025-05-12)


### Bug Fixes

* no unique on categories ([773a942](https://github.com/s-hirano-ist/s-private/commit/773a942df091a14a5624ede8111d371fca5df9bb))

## [8.18.1](https://github.com/s-hirano-ist/s-private/compare/v8.18.0...v8.18.1) (2025-05-04)


### Bug Fixes

* 🐛 tailwind config settings for layout error ([c3aa049](https://github.com/s-hirano-ist/s-private/commit/c3aa0492fb3c3625771b72257b7c7a9e2eddc798))

## [8.18.0](https://github.com/s-hirano-ist/s-private/compare/v8.17.0...v8.18.0) (2025-05-04)


### Features

* 🎸 add news tab ([927fc3e](https://github.com/s-hirano-ist/s-private/commit/927fc3e97b2b658d35ff0226967cc50359e72331))

## [8.17.0](https://github.com/s-hirano-ist/s-private/compare/v8.16.0...v8.17.0) (2025-05-04)


### Features

* 🎸 add optimization to image components ([41621af](https://github.com/s-hirano-ist/s-private/commit/41621afa3c245946307f9e56c520e1f31cb226ee))
* 🎸 replace photoswipe with yet another react lightbox ([d20a4de](https://github.com/s-hirano-ist/s-private/commit/d20a4de1f4a1c00f6fb88aae429527f9b49016a5))
* add optimization to image components ([fc42981](https://github.com/s-hirano-ist/s-private/commit/fc429818c964b7bca91217ac8cbd25c35e27690b))


### Bug Fixes

* 🐛 add csp option for vercel live ([ad0b061](https://github.com/s-hirano-ist/s-private/commit/ad0b0611bd3a64ef1d179ede8ea85a8eff82725a))
* 🐛 add trusted hosts to true for prod on localhost ([70b2906](https://github.com/s-hirano-ist/s-private/commit/70b290641035e4462be49cbb8c4ca4503d5f9d6e))
* 🐛 add vercel.live to csp ([6fe13af](https://github.com/s-hirano-ist/s-private/commit/6fe13af23b5529cb264f7382e2ec011b4cd9666a))
* 🐛 image unoptimized ([0e7f0ce](https://github.com/s-hirano-ist/s-private/commit/0e7f0cef5a8eb19379b832fa1aa5bbcf78d2b6c2))
* 🐛 route handler auth not working ([25a57be](https://github.com/s-hirano-ist/s-private/commit/25a57be1265bf3755202c052928706e7360b8b71))

## [8.16.0](https://github.com/s-hirano-ist/s-private/compare/v8.15.0...v8.16.0) (2025-05-03)


### Features

* change names of envs ([0907962](https://github.com/s-hirano-ist/s-private/commit/09079629245776c464ca6941e30246efe3e49434))


### Bug Fixes

* 🐛 spelling of auth url ([82baee7](https://github.com/s-hirano-ist/s-private/commit/82baee7c1520053406f94f15fd495269b8870f1b))

## [8.15.0](https://github.com/s-hirano-ist/s-private/compare/v8.14.0...v8.15.0) (2025-05-03)


### Features

* 🎸 delete google analytics ([e9487f4](https://github.com/s-hirano-ist/s-private/commit/e9487f4ea9b7b601ff74c067c1192b3394f9b168))
* 🎸 delete google analytics ([22f43af](https://github.com/s-hirano-ist/s-private/commit/22f43af42d445033e457ac804f13e9e60abb81d8))

## [8.14.0](https://github.com/s-hirano-ist/s-private/compare/v8.13.0...v8.14.0) (2025-04-29)


### Features

* 🎸 add eslint inspector ([e7916d9](https://github.com/s-hirano-ist/s-private/commit/e7916d98c97c04d106ba2bbfe160325868011324))

## [8.13.0](https://github.com/s-hirano-ist/s-private/compare/v8.12.2...v8.13.0) (2025-04-29)


### Features

* 🎸 refactor documents README ([dd4319a](https://github.com/s-hirano-ist/s-private/commit/dd4319a3d79b44ab891f8eb78e8447135721536c))
* 🎸 refactor documents README ([3e1588c](https://github.com/s-hirano-ist/s-private/commit/3e1588cfa0da0f9c6d255c063a39182c253641d4))


### Bug Fixes

* 🐛 prisma generate ([fdce095](https://github.com/s-hirano-ist/s-private/commit/fdce09517fe73f393c46cfd0f3ab6bc6a3faa0ed))

## [8.12.2](https://github.com/s-hirano-ist/s-private/compare/v8.12.1...v8.12.2) (2025-04-29)


### Bug Fixes

* 🐛 dockerfile ([bf2296e](https://github.com/s-hirano-ist/s-private/commit/bf2296eba35a08479e82f9af1d16d4340e7c26ab))
* 🐛 dockerfile ([cf78384](https://github.com/s-hirano-ist/s-private/commit/cf783842eaf187d01133c3b284be9bb0e4d7df71))

## [8.12.1](https://github.com/s-hirano-ist/s-private/compare/v8.12.0...v8.12.1) (2025-04-29)


### Bug Fixes

* 🐛 biome lint ([b34ec2f](https://github.com/s-hirano-ist/s-private/commit/b34ec2fab89211bfa4afd592d2148599f84f3336))
* 🐛 prisma client type place ([998a1b3](https://github.com/s-hirano-ist/s-private/commit/998a1b3158558eea1ca8d16cada53adc715d996a))
* 🐛 prisma settings ([e47a299](https://github.com/s-hirano-ist/s-private/commit/e47a2990a4c0db8935020bc428edac915f7b2246))
* 🐛 schema generate output ([645890e](https://github.com/s-hirano-ist/s-private/commit/645890edde52d8b29b5173e94079726596c7faf5))
* 🐛 schema generate output ([77e1860](https://github.com/s-hirano-ist/s-private/commit/77e186005ea823eb3765debead71e3090869f32a))
* 🐛 sentry config ([a2a85d2](https://github.com/s-hirano-ist/s-private/commit/a2a85d2f0066b6d9a5022ba8349cc8a6d3fdb6d5))
* 🐛 storybook vitest settings ([890dfd9](https://github.com/s-hirano-ist/s-private/commit/890dfd9dd26ba178c370129ed2ea7f5bbfa8fa40))
* darkmode ([de73692](https://github.com/s-hirano-ist/s-private/commit/de736929662bfb6d26271744bc1407cf9728685c))

## [8.12.0](https://github.com/s-hirano-ist/s-private/compare/v8.11.1...v8.12.0) (2025-04-29)


### Features

* 🎸 add ai serach page ([71f736c](https://github.com/s-hirano-ist/s-private/commit/71f736cdf6b6c06362e7b6d7c930c5efe3d628a5))
* 🎸 add more cis ([574f983](https://github.com/s-hirano-ist/s-private/commit/574f983e56ea5760478f5c7b3f4446788264801c))

## [8.11.1](https://github.com/s-hirano-ist/s-private/compare/v8.11.0...v8.11.1) (2025-03-29)


### Bug Fixes

* 🐛 change paths for prisma ([0d49415](https://github.com/s-hirano-ist/s-private/commit/0d4941559b5bb05943e434bddac46071c67349a7))
* prisma paths for dockerfile ([17b79df](https://github.com/s-hirano-ist/s-private/commit/17b79df51137625591a88e1d25c43725ca96d6c7))

## [8.11.0](https://github.com/s-hirano-ist/s-private/compare/v8.10.0...v8.11.0) (2025-03-29)


### Features

* 🎸 add s-schema as submodule ([7750948](https://github.com/s-hirano-ist/s-private/commit/7750948371b75ddb624f1692b2bf984f79e95019))
* 🎸 add s-schema as submodule ([8be4d39](https://github.com/s-hirano-ist/s-private/commit/8be4d390975d35c174181f6363a5723363aab429))


### Bug Fixes

* 🐛 add more settings to eslint ([48821dc](https://github.com/s-hirano-ist/s-private/commit/48821dc2a4e5bd8159e65df86c75d869d32f8cd3))
* 🐛 add sub modules ([3ddc691](https://github.com/s-hirano-ist/s-private/commit/3ddc691aebe65d4621246b21205be06322eabe6b))

## [8.10.0](https://github.com/s-hirano-ist/s-private/compare/v8.9.0...v8.10.0) (2025-03-15)


### Features

* 🎸 add pushover as notification ([859caec](https://github.com/s-hirano-ist/s-private/commit/859caecb47073cf6ca57d11ed8e523ceec299339))
* 🎸 add pushover as notification ([415d80b](https://github.com/s-hirano-ist/s-private/commit/415d80b5d6ddf84a855a08f841cd1b6c0e51cfef))


### Bug Fixes

* 🐛 test envs ([b24f085](https://github.com/s-hirano-ist/s-private/commit/b24f085ddf32624be2fd71e9d11e32191566216e))

## [8.9.0](https://github.com/s-hirano-ist/s-private/compare/v8.8.0...v8.9.0) (2025-03-10)


### Features

* 🎸 add robots.txt ([2573d05](https://github.com/s-hirano-ist/s-private/commit/2573d0574e81cc49f1179e32f960897d1658cfd2))

## [8.8.0](https://github.com/s-hirano-ist/s-private/compare/v8.7.1...v8.8.0) (2025-02-24)


### Features

* 🎸 add tanstack query gc time and stale time ([2efece6](https://github.com/s-hirano-ist/s-private/commit/2efece6cf94d9ab60e5b62bfd5ac3f0c74083b3a))
* 🎸 move contents to api dirs ([f83ad37](https://github.com/s-hirano-ist/s-private/commit/f83ad37f678560bb77af753348db9193f7f7b67f))
* add better performance ([c366395](https://github.com/s-hirano-ist/s-private/commit/c3663950eb1d3b42d1261c6b4af72f3656526ff0))


### Bug Fixes

* 🐛 apis to action dirs ([27b7343](https://github.com/s-hirano-ist/s-private/commit/27b7343ab17f1c4d4ec2642e134dc53e173c44e4))
* 🐛 bug on dump ([b8f6b22](https://github.com/s-hirano-ist/s-private/commit/b8f6b22482987e375eb511f4315ce6f12fddc721))
* 🐛 delete auth url ([4f3296b](https://github.com/s-hirano-ist/s-private/commit/4f3296b52ff90f5a7e4b053dd7b6194d65336eeb))
* 🐛 delete force dynamic ([b0938aa](https://github.com/s-hirano-ist/s-private/commit/b0938aa74f3f40de6d4fc57ec18d6e9ab8ed0d81))

## [8.7.1](https://github.com/s-hirano-ist/s-private/compare/v8.7.0...v8.7.1) (2025-02-15)


### Bug Fixes

* 🐛 footer highlight but ([e636eb5](https://github.com/s-hirano-ist/s-private/commit/e636eb5024ca4002898c212367e033dcb3952ff1))
* 🐛 footer util tool links ([c373107](https://github.com/s-hirano-ist/s-private/commit/c3731074a5deac179a6c42106bbd51cc2cdfed1c))
* 🐛 message of contents ([c4f1154](https://github.com/s-hirano-ist/s-private/commit/c4f11543d5376d11e3f6c4cde69ad130bdeebd7b))
* 🐛 revert middleware redirect to normal redirect ([1e3d018](https://github.com/s-hirano-ist/s-private/commit/1e3d018e077ac78de6c6f48760c2a8c63fa5217c))
* small bugs ([aedccae](https://github.com/s-hirano-ist/s-private/commit/aedccaec9f7ea5f8eeeed6331d7763e55cfb74ef))

## [8.7.0](https://github.com/s-hirano-ist/s-private/compare/v8.6.5...v8.7.0) (2025-02-15)


### Features

* 🎸 add logging of prisma ([56be69d](https://github.com/s-hirano-ist/s-private/commit/56be69d23538713db19e8daa965c8782ca14f0ff))
* 🎸 add logging of prisma ([a9c9361](https://github.com/s-hirano-ist/s-private/commit/a9c93611a54830564d60172289eb11789417ace8))


### Bug Fixes

* 🐛 optimized route test ([16426ae](https://github.com/s-hirano-ist/s-private/commit/16426aef743d052dcfd71ac22c85e0a6bb715d7a))
* 🐛 perfromance of markdown render ([ef52a19](https://github.com/s-hirano-ist/s-private/commit/ef52a190668bd173fdb07dc7115036db8ce0461d))
* 🐛 perfromance of markdown render ([a197980](https://github.com/s-hirano-ist/s-private/commit/a197980d396bd4f48a5a33bfc547f5df16ee4766))
* 🐛 use component ([ea6664b](https://github.com/s-hirano-ist/s-private/commit/ea6664b2fc9798aee6620fe4ca909d5fd3d77bfe))

## [8.6.5](https://github.com/s-hirano-ist/s-private/compare/v8.6.4...v8.6.5) (2025-02-15)


### Bug Fixes

* 🐛 change prisma to serverless ([e1c2f07](https://github.com/s-hirano-ist/s-private/commit/e1c2f07e69df955eb432ac144140e6217c2caa39))
* 🐛 change prisma to serverless ([fede6d5](https://github.com/s-hirano-ist/s-private/commit/fede6d56eae73d29a26a17c5916b4e5d1a4e2f6c))

## [8.6.4](https://github.com/s-hirano-ist/s-private/compare/v8.6.3...v8.6.4) (2025-02-15)


### Bug Fixes

* 🐛 viewer max duration ([ff63151](https://github.com/s-hirano-ist/s-private/commit/ff63151a7beed227ef3ebfad29356ed7dc6aff1c))
* 🐛 viewer max duration ([7412ecb](https://github.com/s-hirano-ist/s-private/commit/7412ecb67bae4335818a1603f570261cbb299b66))

## [8.6.3](https://github.com/s-hirano-ist/s-private/compare/v8.6.2...v8.6.3) (2025-02-15)


### Bug Fixes

* 🐛 update words to english ([07bbe4f](https://github.com/s-hirano-ist/s-private/commit/07bbe4f677fd918a46afc5e1d23dd17115349967))

## [8.6.2](https://github.com/s-hirano-ist/s-private/compare/v8.6.1...v8.6.2) (2025-02-15)


### Bug Fixes

* 🐛 add vercel to csp ([68f412a](https://github.com/s-hirano-ist/s-private/commit/68f412a798a6d6598e284372345d85836b767170))
* 🐛 lint ([d4f642f](https://github.com/s-hirano-ist/s-private/commit/d4f642f86de6625274933b289b0e02109f2c5ecd))

## [8.6.1](https://github.com/s-hirano-ist/s-private/compare/v8.6.0...v8.6.1) (2025-02-15)


### Bug Fixes

* 🐛 global errors do not catch correctly ([1502f6b](https://github.com/s-hirano-ist/s-private/commit/1502f6b3bc9b224f36507269a83089a4e43b32cd))

## [8.6.0](https://github.com/s-hirano-ist/s-private/compare/v8.5.5...v8.6.0) (2025-02-15)


### Features

* add vercel analytics and speed insights ([c1d8788](https://github.com/s-hirano-ist/s-private/commit/c1d87883076de286fc8628e973e0944d3179ee1c))

## [8.5.5](https://github.com/s-hirano-ist/s-private/compare/v8.5.4...v8.5.5) (2025-02-15)


### Bug Fixes

* 🐛 csp for r2 storage use ([2c6741b](https://github.com/s-hirano-ist/s-private/commit/2c6741b2de2e8a77e7af71524544fa182ff2f952))
* 🐛 csp for r2 storage use ([b7a1338](https://github.com/s-hirano-ist/s-private/commit/b7a1338d30a6a21882847dbe64a74d9f968c289b))

## [8.5.4](https://github.com/s-hirano-ist/s-private/compare/v8.5.3...v8.5.4) (2025-02-13)


### Bug Fixes

* 🐛 env.ts not working on node v22 ([8a6e039](https://github.com/s-hirano-ist/s-private/commit/8a6e03970ef58f33ac96c200f35403748079a97d))

## [8.5.3](https://github.com/s-hirano-ist/s-private/compare/v8.5.2...v8.5.3) (2025-02-11)


### Bug Fixes

* 🐛 auth.js config ([2697b4e](https://github.com/s-hirano-ist/s-private/commit/2697b4e5227ae83da869e226a694feb22ec49ec8))

## [8.5.2](https://github.com/s-hirano-ist/s-private/compare/v8.5.1...v8.5.2) (2025-02-11)


### Bug Fixes

* 🐛 session and jwt token exp ([aceb62f](https://github.com/s-hirano-ist/s-private/commit/aceb62f3d80464dd7dd5fc2e9ed9a85f94a846c4))
* 🐛 session and jwt token exp ([88505d5](https://github.com/s-hirano-ist/s-private/commit/88505d5c13c2512d15d07d542f72727eaf81267e))

## [8.5.1](https://github.com/s-hirano-ist/s-private/compare/v8.5.0...v8.5.1) (2025-02-03)


### Bug Fixes

* 🐛 design of image skeleteleton ([572f56f](https://github.com/s-hirano-ist/s-private/commit/572f56f0116bd2a0c01712a311acf8ff17559979))
* 🐛 image page size ([7c155d3](https://github.com/s-hirano-ist/s-private/commit/7c155d3e195dac11060e5cc13d5a14dde9e83e70))
* small design fixes ([258e9e5](https://github.com/s-hirano-ist/s-private/commit/258e9e5ca9fc5ba5b6b7beaddb34d2fda9a086e3))

## [8.5.0](https://github.com/s-hirano-ist/s-private/compare/v8.4.1...v8.5.0) (2025-02-02)


### Features

* 🎸 add lang for server components ([d4444c0](https://github.com/s-hirano-ist/s-private/commit/d4444c09e36b3959c2c24b201b46ceb0da5d4878))
* 🎸 add search for books and contents ([085a92f](https://github.com/s-hirano-ist/s-private/commit/085a92fa30ac8ef925c467e447b1ab5b36f73e0a))
* add search for books and contents ([178f7f2](https://github.com/s-hirano-ist/s-private/commit/178f7f25e7c7aff9f37692e90abe512e9976ee88))

## [8.4.1](https://github.com/s-hirano-ist/s-private/compare/v8.4.0...v8.4.1) (2025-02-01)


### Bug Fixes

* 🐛 update Dockerfile ([7f0422e](https://github.com/s-hirano-ist/s-private/commit/7f0422edc9d05b7a55f8627d63b37d78ae629fac))

## [8.4.0](https://github.com/s-hirano-ist/s-private/compare/v8.3.2...v8.4.0) (2025-02-01)


### Features

* 🎸 add layout options for react ([fc9621e](https://github.com/s-hirano-ist/s-private/commit/fc9621ed9818dbb7a92effb37b60a139e2097a25))

## [8.3.2](https://github.com/s-hirano-ist/s-private/compare/v8.3.1...v8.3.2) (2025-02-01)


### Bug Fixes

* 🐛 tunnel route not found ([f781650](https://github.com/s-hirano-ist/s-private/commit/f7816509fb15121268daa001df944ee0d8288869))
* 🐛 tunnel route not found ([7d7e93f](https://github.com/s-hirano-ist/s-private/commit/7d7e93f0fbb5e67ecea95ccace82536f8788b7ac))

## [8.3.1](https://github.com/s-hirano-ist/s-private/compare/v8.3.0...v8.3.1) (2025-02-01)


### Bug Fixes

* 🐛 revert routing ([02c720a](https://github.com/s-hirano-ist/s-private/commit/02c720a615fb11634a17c850763fb72d298b36e6))
* 🐛 revert routing ([c137636](https://github.com/s-hirano-ist/s-private/commit/c1376361e99393a11995bfef4cb95483cb56ba7f))

## [8.3.0](https://github.com/s-hirano-ist/s-private/compare/v8.2.7...v8.3.0) (2025-02-01)


### Features

* 🎸 add locale prefix ([4d03ce9](https://github.com/s-hirano-ist/s-private/commit/4d03ce99d92be44b75a5742204c922b3825aa28a))

## [8.2.7](https://github.com/s-hirano-ist/s-private/compare/v8.2.6...v8.2.7) (2025-02-01)


### Bug Fixes

* 🐛 comments ([daa64dc](https://github.com/s-hirano-ist/s-private/commit/daa64dcd23195e2cb59662fb67814ea78c5b2b3e))
* 🐛 comments ([5e8d2d1](https://github.com/s-hirano-ist/s-private/commit/5e8d2d19b8f4950b63e01cf83613718ffb5b4be4))

## [8.2.6](https://github.com/s-hirano-ist/s-private/compare/v8.2.5...v8.2.6) (2025-02-01)


### Bug Fixes

* 🐛 delete public routes on middleware ([e775ab8](https://github.com/s-hirano-ist/s-private/commit/e775ab85e16a9b243db4bfb0f9275fb995fe4f7d))

## [8.2.5](https://github.com/s-hirano-ist/s-private/compare/v8.2.4...v8.2.5) (2025-02-01)


### Bug Fixes

* 🐛 middleware auth error ([8c07f1f](https://github.com/s-hirano-ist/s-private/commit/8c07f1f029816c203cfbcbde4a64108e60f05007))
* 🐛 middleware auth error ([96c5074](https://github.com/s-hirano-ist/s-private/commit/96c507487096fb0d2cf761eeab4103d95ae9e857))

## [8.2.4](https://github.com/s-hirano-ist/s-private/compare/v8.2.3...v8.2.4) (2025-02-01)


### Bug Fixes

* 🐛 middleware routes ([300bc38](https://github.com/s-hirano-ist/s-private/commit/300bc38020b5cc2230211c09ea1ecee72f268278))

## [8.2.3](https://github.com/s-hirano-ist/s-private/compare/v8.2.2...v8.2.3) (2025-02-01)


### Bug Fixes

* 🐛 disable middleware routes for debug ([866489d](https://github.com/s-hirano-ist/s-private/commit/866489d9c47a3b422e9b3061c1156e4c0fd17871))

## [8.2.2](https://github.com/s-hirano-ist/s-private/compare/v8.2.1...v8.2.2) (2025-02-01)


### Bug Fixes

* 🐛 default locale ([edaa5e7](https://github.com/s-hirano-ist/s-private/commit/edaa5e77db0c51c0f2f450e1414d175658943538))

## [8.2.1](https://github.com/s-hirano-ist/s-private/compare/v8.2.0...v8.2.1) (2025-02-01)


### Bug Fixes

* 🐛 middleware to routes ([b5835a7](https://github.com/s-hirano-ist/s-private/commit/b5835a7181cfc212705433f77c68e535a686055b))
* 🐛 middleware to routes ([5472a97](https://github.com/s-hirano-ist/s-private/commit/5472a97f1fcf28408246aada97686fa69f28abc0))

## [8.2.0](https://github.com/s-hirano-ist/s-private/compare/v8.1.0...v8.2.0) (2025-02-01)


### Features

* 🎸 settings for i11n ([e224621](https://github.com/s-hirano-ist/s-private/commit/e224621a6c1f8f83d22d1671e6fb8441c8521b36))


### Bug Fixes

* 🐛 add lang settings to all pages ([fdc1553](https://github.com/s-hirano-ist/s-private/commit/fdc1553752a7e4f61f7e94124909146edd4b7266))
* 🐛 more fixes on tests ([4c82c62](https://github.com/s-hirano-ist/s-private/commit/4c82c62d4f9a75cc10130af34749288312c8ec0a))
* 🐛 render miss on storybook ([4757846](https://github.com/s-hirano-ist/s-private/commit/4757846c1abd9a5925ffb929dc97fe275b31aa80))

## [8.1.0](https://github.com/s-hirano-ist/s-private/compare/v8.0.1...v8.1.0) (2025-02-01)


### Features

* 🎸 add dark mode ([761e31b](https://github.com/s-hirano-ist/s-private/commit/761e31ba4058f15ee194fedb2feddc84daf236ad))

## [8.0.1](https://github.com/s-hirano-ist/s-private/compare/v8.0.0...v8.0.1) (2025-02-01)


### Bug Fixes

* 🐛 manifest file cors ([b065799](https://github.com/s-hirano-ist/s-private/commit/b065799ea4d10823143b5a1589b37dbdfbc03787))
* 🐛 manifest file cors ([d63f90b](https://github.com/s-hirano-ist/s-private/commit/d63f90b075e1c455cea62c58439d3b944c142db3))

## [8.0.0](https://github.com/s-hirano-ist/s-private/compare/v7.3.5...v8.0.0) (2025-02-01)


### ⚠ BREAKING CHANGES

* 🧨 update major
* 🧨 update to v7
* 🧨 major update
* 🧨 delete pages
* 🧨 !

### Features

* 🎸 add animata ([091e6e8](https://github.com/s-hirano-ist/s-private/commit/091e6e8089ce1ad4056ed77745a73c5475d5883b))
* 🎸 add animata ([56cb99c](https://github.com/s-hirano-ist/s-private/commit/56cb99c4c0413d898db39e1472df306f195e488d))
* 🎸 add auth0 ([34c0a08](https://github.com/s-hirano-ist/s-private/commit/34c0a084ac7dd104d9530df30a67c4c99f1fc391))
* 🎸 add auth0 settings ([6ac43e3](https://github.com/s-hirano-ist/s-private/commit/6ac43e38e5848284844e64158429e466fcc3c3dc))
* 🎸 add books and contents table ([ba27426](https://github.com/s-hirano-ist/s-private/commit/ba274264057397b0e9a2e88c866a3bdf53f28a6a))
* 🎸 add books and contents table ([290c588](https://github.com/s-hirano-ist/s-private/commit/290c588d0d1f406c7ace6057b5d55e0c916b3743))
* 🎸 add change status buttons ([5435fb9](https://github.com/s-hirano-ist/s-private/commit/5435fb9eacb0e9724630b327e3f6d026aae2b42b))
* 🎸 add csp without nonce ([ddbd346](https://github.com/s-hirano-ist/s-private/commit/ddbd3461feeb77828e6f668f35707e2f1705dcf2))
* 🎸 add csp without nonce ([5d361f8](https://github.com/s-hirano-ist/s-private/commit/5d361f8f59707e2511b8fd8fbfdc55d90105cf08))
* 🎸 add db fetch for contents and books ([fc67247](https://github.com/s-hirano-ist/s-private/commit/fc6724707ba962e1c1a025209d3dd5ee53299558))
* 🎸 add edge runtime options ([43232a1](https://github.com/s-hirano-ist/s-private/commit/43232a1bafbc6c5dc46803abf73918090a91e454))
* 🎸 add error page for auth0 ([020cc68](https://github.com/s-hirano-ist/s-private/commit/020cc68a02fc2e1a8e612d3d7d3407ba973773f8))
* 🎸 add images ([451df5e](https://github.com/s-hirano-ist/s-private/commit/451df5eaab664fa3515a52c2f4dc2607e8eecafd))
* 🎸 add images ([b0dbd3a](https://github.com/s-hirano-ist/s-private/commit/b0dbd3a8f5b449e27af4521da8e1a1b0abe38819))
* 🎸 add loading component for dump ([d24ed56](https://github.com/s-hirano-ist/s-private/commit/d24ed568af0694d0d806c58350332d1898d2d18e))
* 🎸 add loading for all pages ([af3c07e](https://github.com/s-hirano-ist/s-private/commit/af3c07eab1cbd1070cfecec31741660a4b80582c))
* 🎸 add modern colors for manifest ([0e3e40a](https://github.com/s-hirano-ist/s-private/commit/0e3e40a48b88cde3c019f07040ce1db74e55aabb))
* 🎸 add modern grad colors ([3085d08](https://github.com/s-hirano-ist/s-private/commit/3085d08db87ce849dce15e097f207c4e50558f3f))
* 🎸 add multiple image add ([42c0272](https://github.com/s-hirano-ist/s-private/commit/42c0272075cb4a73c7f0a3a9512ed94e4dbfc561))
* 🎸 add multiple image add ([120e711](https://github.com/s-hirano-ist/s-private/commit/120e711e7110e6eed32925cdddd2387b8100c434))
* 🎸 add prisma accelerate ([b6bc732](https://github.com/s-hirano-ist/s-private/commit/b6bc732194f17c2de31eebf30e6b461e5c58f6bd))
* 🎸 add sentry console log capture ([a0bfd83](https://github.com/s-hirano-ist/s-private/commit/a0bfd834ec3e844899149caf7543f3ffce1b6603))
* 🎸 add sentry console log capture ([043bbe6](https://github.com/s-hirano-ist/s-private/commit/043bbe6ebb9fd0f526725e0fcc4617e22606b5b0))
* 🎸 add sentry rsc error handle ([2b45c2f](https://github.com/s-hirano-ist/s-private/commit/2b45c2f2c2f7733717aabfe6a8c9282a4c8fc424))
* 🎸 add sentry rsc error handle ([3a9a041](https://github.com/s-hirano-ist/s-private/commit/3a9a041c8f320e86f220df43f4f070ea955cabe9))
* 🎸 add thumbnail image ([fc1cfda](https://github.com/s-hirano-ist/s-private/commit/fc1cfdaca6ad66240c0cc6a4dd0d397d65f5ac96))
* 🎸 add use action state ([d2fd5bc](https://github.com/s-hirano-ist/s-private/commit/d2fd5bc3eeb914baa580c728c764ea4b126b29b6))
* 🎸 add use action state ([4badb32](https://github.com/s-hirano-ist/s-private/commit/4badb32e705a6650fc8dd6e18413c81b73f899be))
* 🎸 change favicon ([bb7a82c](https://github.com/s-hirano-ist/s-private/commit/bb7a82c08a22698cb4e25039014420e28beb97f4))
* 🎸 change markdown parser to mdx ([7acd7ac](https://github.com/s-hirano-ist/s-private/commit/7acd7ac4743263172bedea4596b1eb32f6865fdc))
* 🎸 delete admin and profile pages ([1301825](https://github.com/s-hirano-ist/s-private/commit/13018256b11f6b28d2dc9b803bb321c280111db1))
* 🎸 delete admin and profile pages ([2c80a14](https://github.com/s-hirano-ist/s-private/commit/2c80a14c105c4740537a8aa9ea5555f292c7e593))
* 🎸 delete card component from image form ([93d2596](https://github.com/s-hirano-ist/s-private/commit/93d2596ca37f31f6045a871298f095677cba05d4))
* 🎸 delete header ([e182a77](https://github.com/s-hirano-ist/s-private/commit/e182a771e90512c4814da0b06d88da414558c9ae))
* 🎸 delete header ([288a0a4](https://github.com/s-hirano-ist/s-private/commit/288a0a4c5585a6c76826c55a2d26b13554478afa))
* 🎸 delete unused components ([6fc2567](https://github.com/s-hirano-ist/s-private/commit/6fc25674c5d31a01e6a8e2226fae16982812e9b2))
* 🎸 fix ci tag ([426e88e](https://github.com/s-hirano-ist/s-private/commit/426e88e7eb466015f9f64a5dae719721ad63686f))
* 🎸 optimize image for books ([a7351a5](https://github.com/s-hirano-ist/s-private/commit/a7351a5952c86e69c44f41b244881c61d3e78970))
* 🎸 optimize image for books ([a500d9d](https://github.com/s-hirano-ist/s-private/commit/a500d9d71018a4be88620e7121c6e794b4689be3))
* 🎸 update image button ([d74ad62](https://github.com/s-hirano-ist/s-private/commit/d74ad62e03e6652d5dedf6d0cd61310fe41a7147))
* 🎸 update major ([90f17cf](https://github.com/s-hirano-ist/s-private/commit/90f17cf3c3eb02a7cdab314e7b17ba045a16d0f6))
* 🎸 update major ([f7d2b26](https://github.com/s-hirano-ist/s-private/commit/f7d2b262b4f29b2801f5d1afe0c88462fb12ce8d))
* 🎸 update to v7 ([3e54eab](https://github.com/s-hirano-ist/s-private/commit/3e54eaba18ca2dc0755c679891e4a16ce2a1ef49))
* 🎸 update to v7 ([6d04181](https://github.com/s-hirano-ist/s-private/commit/6d04181e893b8c6a2fb594d10db45fb73495003e))
* add contents table ([cfd19f1](https://github.com/s-hirano-ist/s-private/commit/cfd19f1e9517014a222f67c9ef4c63b551d6a0e0))
* add loading for all pages ([95a200f](https://github.com/s-hirano-ist/s-private/commit/95a200fbfd89042aa0094b6cdf6639784e704ab1))
* add prisma accelerate ([adcfbba](https://github.com/s-hirano-ist/s-private/commit/adcfbba59e2e68b042980a2b7b32eb4c667c0bb7))
* add thumbnail image ([dbee699](https://github.com/s-hirano-ist/s-private/commit/dbee6997c9a1ea7795d48d18cd6b317ee5a2f027))
* change markdown parser to mdx ([0d66749](https://github.com/s-hirano-ist/s-private/commit/0d66749dbe8b7810c7739743b272e282df7dbaa9))
* design modern fixes ([5743c3d](https://github.com/s-hirano-ist/s-private/commit/5743c3d7e3f6963ad222e1fede4ae719fa366a0d))
* use auth0 as auth ([db17b89](https://github.com/s-hirano-ist/s-private/commit/db17b891b96ca4d1e258673d9514f1bbf63da36d))


### Bug Fixes

* 🐛 add cache strategy for prisma accelerate ([674af45](https://github.com/s-hirano-ist/s-private/commit/674af456cc42886d186e10edec87989018eb2959))
* 🐛 add cache strategy for prisma accelerate ([b8dd708](https://github.com/s-hirano-ist/s-private/commit/b8dd708a69209461b37d078e17595f81cc4ae728))
* 🐛 add compose envs for dev build ([2cb7b6f](https://github.com/s-hirano-ist/s-private/commit/2cb7b6f3619b5d78f2e8eeea3797f9af5ab68692))
* 🐛 add no index for auth page ([f51b1c4](https://github.com/s-hirano-ist/s-private/commit/f51b1c4b99e45ecb766be4f530b5af6cd06fbaaa))
* 🐛 add no index for auth page ([531f542](https://github.com/s-hirano-ist/s-private/commit/531f542fc55ad52e57726511d3ee619d6c925be9))
* 🐛 add satisfies never to switch component ([f497a83](https://github.com/s-hirano-ist/s-private/commit/f497a83eeba6dede073ed83ca6823a1558d52b8a))
* 🐛 allow icon.png ([47816da](https://github.com/s-hirano-ist/s-private/commit/47816da478a8b4a783179d1bb6adcacc7db6f13b))
* 🐛 autorelease tag name ([12399b9](https://github.com/s-hirano-ist/s-private/commit/12399b9fef7752bcb6135a7de94632b52404f5f3))
* 🐛 autorelease tag name ([4f01c1f](https://github.com/s-hirano-ist/s-private/commit/4f01c1f096a323cbc6de975d62ed08e22884d70f))
* 🐛 bug of 500 error on invalid urls ([4770033](https://github.com/s-hirano-ist/s-private/commit/4770033d21cd897bec0ed240635ad3a08afec914))
* 🐛 bugs on static images ([93531a0](https://github.com/s-hirano-ist/s-private/commit/93531a0469ebd4669b20d2620b279433beabc252))
* 🐛 bugs on static images ([3342104](https://github.com/s-hirano-ist/s-private/commit/33421046969a20f6e5999ea133b9b8873a7e9cbe))
* 🐛 build ([160b0ec](https://github.com/s-hirano-ist/s-private/commit/160b0ec2975a12f3afe15ec6d674eca067f368db))
* 🐛 build ([6cba4d2](https://github.com/s-hirano-ist/s-private/commit/6cba4d2c9db45e19ead751d6e2995c3f8a574ea8))
* 🐛 build of storybook ([8f7b78c](https://github.com/s-hirano-ist/s-private/commit/8f7b78c96a6ccf57ded06fb05fd487cade3e7e6a))
* 🐛 build of storybook ([a8f4805](https://github.com/s-hirano-ist/s-private/commit/a8f48059ea2b44649d64448ddcfda36addd06c67))
* 🐛 build of storybook build push ([d1b2bbe](https://github.com/s-hirano-ist/s-private/commit/d1b2bbea98dfc2bc906b258c700ec459b185ad8a))
* 🐛 build of storybook build push ([f29bf2b](https://github.com/s-hirano-ist/s-private/commit/f29bf2ba59a6fdbad1a5aae7e497891ab6eb83ea))
* 🐛 build on tsconfig ([f7a84ac](https://github.com/s-hirano-ist/s-private/commit/f7a84ac6f5254cfb257e76bc1e066abdf7545a0b))
* 🐛 button link to asChild ([c04e4cf](https://github.com/s-hirano-ist/s-private/commit/c04e4cf2e20cb3c832372e6edf87968ae24f07a9))
* 🐛 cd of github actions ([ff5946d](https://github.com/s-hirano-ist/s-private/commit/ff5946dc399aa306fc47a4fd0f3a97a4b014cc6e))
* 🐛 cd of github actions ([e0b6bdc](https://github.com/s-hirano-ist/s-private/commit/e0b6bdc45cfc5e37b7b1bd160ad448ab21b72cdc))
* 🐛 change node alpine image to node slim ([88af70a](https://github.com/s-hirano-ist/s-private/commit/88af70a78c23f64dfdefd418e178fb65096542ec))
* 🐛 ci for tags ([6c747ff](https://github.com/s-hirano-ist/s-private/commit/6c747ff9f6995a6c5fbb965a0244f1334346e7eb))
* 🐛 ci for tags ([3d0432c](https://github.com/s-hirano-ist/s-private/commit/3d0432c7270ac029003a5d26c4b1de455f3478c9))
* 🐛 cors warning on manifest ([f6775d1](https://github.com/s-hirano-ist/s-private/commit/f6775d1107754a826337ee16df4a663c1ad82025))
* 🐛 cors warning on manifest ([76d8e98](https://github.com/s-hirano-ist/s-private/commit/76d8e98508a023515a29a14b6521ef0ed67aa567))
* 🐛 csp error on google analytics ([bf05056](https://github.com/s-hirano-ist/s-private/commit/bf05056e7bd90f7ad98d9882ca0221a799f0d832))
* 🐛 csp error on google analytics ([cd4d72d](https://github.com/s-hirano-ist/s-private/commit/cd4d72dbeb9e2c9e89c1a02d08828869b7ca6e37))
* 🐛 delete scroll false and change next link  to view trans ([9c9613d](https://github.com/s-hirano-ist/s-private/commit/9c9613d37b034b7fcb847e4d4770bdc345c4425b))
* 🐛 delete unused function on role ([89b66a5](https://github.com/s-hirano-ist/s-private/commit/89b66a51ea43c492060656c49f671bedb47c964a))
* 🐛 design of add-form-skeleton ([d7f5344](https://github.com/s-hirano-ist/s-private/commit/d7f5344218b47e6fd3682ad7f8088d37fb92bc30))
* 🐛 design of footer and header ([fdac653](https://github.com/s-hirano-ist/s-private/commit/fdac653fcbecd452465acce79aa62884c59d27d4))
* 🐛 disable rewferrer policy for temp ([76740e7](https://github.com/s-hirano-ist/s-private/commit/76740e70cdd16a27c6b1477686729f2092b6de38))
* 🐛 docker build for github action ([6426971](https://github.com/s-hirano-ist/s-private/commit/64269715ec2fd8e0710dae4b2eef704fea3678cb))
* 🐛 docker build for github action ([deb7288](https://github.com/s-hirano-ist/s-private/commit/deb7288ceadba45579c5fb3ab17e85cddf8a10cd))
* 🐛 docker file path ([acd0da0](https://github.com/s-hirano-ist/s-private/commit/acd0da087107ce7c771817032b12c814b272ca13))
* 🐛 drawer do not close ([1b5020c](https://github.com/s-hirano-ist/s-private/commit/1b5020ce33a5a5a49d786ef40dc687dc8c96b7f8))
* 🐛 force dynamic for pages ([ccd2937](https://github.com/s-hirano-ist/s-private/commit/ccd293792ae7c844f9862c56ca196e62bbb8ace6))
* 🐛 generate url data ([e8c47d3](https://github.com/s-hirano-ist/s-private/commit/e8c47d309aa4720d3014fc2c454af64e2e526d48))
* 🐛 icon.png to logo.png ([0713a5f](https://github.com/s-hirano-ist/s-private/commit/0713a5f1e43cdd99837c616ffeb7bc74efe8f02b))
* 🐛 lint ([7b5bc2d](https://github.com/s-hirano-ist/s-private/commit/7b5bc2d7150aca4b4b97a046fe03299ca729e08d))
* 🐛 lint order ([79c2cbe](https://github.com/s-hirano-ist/s-private/commit/79c2cbe051b45e5c153f4b63136ac9d86fd97b4f))
* 🐛 loading of add form ([8143951](https://github.com/s-hirano-ist/s-private/commit/8143951ae3fcc86a8ff2c89a72d9e3a551ff325b))
* 🐛 more revert to release please ([3dc8a64](https://github.com/s-hirano-ist/s-private/commit/3dc8a642a0696055a7d1adf44013449c61aec9be))
* 🐛 more revert to release please ([821bb31](https://github.com/s-hirano-ist/s-private/commit/821bb311154bcbf0b4863356ce78919d7033b247))
* 🐛 next config for csp ([50f5d4d](https://github.com/s-hirano-ist/s-private/commit/50f5d4da6a9129047bdcee7408293378b73717e1))
* 🐛 redirect to throw error ([a8d9581](https://github.com/s-hirano-ist/s-private/commit/a8d9581a26811c6e4ca66720985309275149bc1d))
* 🐛 refactor release please yaml ([6c647e1](https://github.com/s-hirano-ist/s-private/commit/6c647e1dbf38fed96074765f810e92f1320eca9c))
* 🐛 refactor release please yaml ([13e220f](https://github.com/s-hirano-ist/s-private/commit/13e220f85057cbe26ca8ba55f708f19df25ce488))
* 🐛 release please code ([f566e7c](https://github.com/s-hirano-ist/s-private/commit/f566e7cd30eda249116cdda2a8c73e371b1a9eff))
* 🐛 release please code ([c9e0cec](https://github.com/s-hirano-ist/s-private/commit/c9e0cecd99bcd6c193c85982ea3f2fe051b8f6ce))
* 🐛 release please trigger ([565802d](https://github.com/s-hirano-ist/s-private/commit/565802d3529d7e4040b15560acd1ae04a4651053))
* 🐛 release please trigger ([0a040ce](https://github.com/s-hirano-ist/s-private/commit/0a040ce036231b1898eecd43356d56b21297ad61))
* 🐛 release tag option ([7afda13](https://github.com/s-hirano-ist/s-private/commit/7afda13a792b25749e58050cab4075b50d3f007f))
* 🐛 release tag option ([1970e2e](https://github.com/s-hirano-ist/s-private/commit/1970e2ecc8cb87bcad5554a8f2cdc9952378232b))
* 🐛 revert release please ([5ea1d63](https://github.com/s-hirano-ist/s-private/commit/5ea1d6333c5ed8f1d0ba44b1dc1136c876523dcf))
* 🐛 revert release please ([d82c324](https://github.com/s-hirano-ist/s-private/commit/d82c324ed55d082782cb649298adf9f7489b5553))
* 🐛 revert release please to v3.7.6 ([2ef0684](https://github.com/s-hirano-ist/s-private/commit/2ef0684c147f4a5995ef4658fecaa1fbc063aa6b))
* 🐛 revert release please to v3.7.6 ([37a82a2](https://github.com/s-hirano-ist/s-private/commit/37a82a2bed52e10f96ad0c5a2603504f76544e2c))
* 🐛 schema type of static images ([690adc2](https://github.com/s-hirano-ist/s-private/commit/690adc29ebc7b0996c4dca0565cf88cfec1e5441))
* 🐛 schema type of static images ([632a52a](https://github.com/s-hirano-ist/s-private/commit/632a52a57eb5bed0374d12246aa9ec00494fce45))
* 🐛 search params ([0a2133c](https://github.com/s-hirano-ist/s-private/commit/0a2133cbb6e3190b80cacbe7fd064bca48db3291))
* 🐛 search params ([3c03fc0](https://github.com/s-hirano-ist/s-private/commit/3c03fc05f1844e305f662d9bc9785503830f4f24))
* 🐛 select bug on double submit ([859c0a1](https://github.com/s-hirano-ist/s-private/commit/859c0a1032d1ac74950cb23bee750345c4596c94))
* 🐛 server actions body size limit ([8e01341](https://github.com/s-hirano-ist/s-private/commit/8e01341b1c65f9427ecf3ccf9099071ffa1c9e84))
* 🐛 server actions body size limit ([759ea47](https://github.com/s-hirano-ist/s-private/commit/759ea470a6e347e4d603ccc5571309024f229bf2))
* 🐛 skeleton size to 10 ([10d8c4f](https://github.com/s-hirano-ist/s-private/commit/10d8c4f45cc2c5d10f600ab11334fad14c60a916))
* 🐛 skip vaul tests ([d79d781](https://github.com/s-hirano-ist/s-private/commit/d79d7811a0528a66ce2fd636fc40554534337e7a))
* 🐛 spelling of uint ([41afca5](https://github.com/s-hirano-ist/s-private/commit/41afca5e74034e2e6709b2b529115124d41b8076))
* 🐛 ssl option on minio ([7b98bc0](https://github.com/s-hirano-ist/s-private/commit/7b98bc0bae41c587e7fc915ef1346c5fc0ba147a))
* 🐛 storybook build ([f90c524](https://github.com/s-hirano-ist/s-private/commit/f90c524a188bdd992125b1c4ef38ad808ec54018))
* 🐛 storybook build ([c6cd790](https://github.com/s-hirano-ist/s-private/commit/c6cd7903f3f1132eaccc8d5b4170e1c66817f2f8))
* 🐛 test ([0b81cec](https://github.com/s-hirano-ist/s-private/commit/0b81cecdfc95f05d1abc6c3087a0851ba9d997e4))
* 🐛 tests ([743c4b9](https://github.com/s-hirano-ist/s-private/commit/743c4b93c0bb695e0b3369ef060337fbe50e4590))
* 🐛 tests ([ca1e84a](https://github.com/s-hirano-ist/s-private/commit/ca1e84ab4527e21ba03248d200c98725c5c2c8a9))
* 🐛 title max length from 32 to 64 ([2596584](https://github.com/s-hirano-ist/s-private/commit/25965849c172f6792e3ec7d418ec4d09c3415402))
* 🐛 update docs ([1620faa](https://github.com/s-hirano-ist/s-private/commit/1620faa4cd0683d5480a7f42f89cb73df61d1276))
* 🐛 update docs ([635977a](https://github.com/s-hirano-ist/s-private/commit/635977a5c64bdc2e523b1ca0fbef5be39ba8fede))
* 🐛 update initial setup docs ([efb5865](https://github.com/s-hirano-ist/s-private/commit/efb586535c0ea19244658e709ed3eda2804cabbc))
* 🐛 update initial setup docs ([86330cb](https://github.com/s-hirano-ist/s-private/commit/86330cbbf9be2be85a1aec4ebfebc9fa7f2e5703))
* 🐛 update release please ([2d3bca7](https://github.com/s-hirano-ist/s-private/commit/2d3bca7d936c6f3c3c33b7c2c963ad22e0a6066a))
* 🐛 update release please ([61f68b5](https://github.com/s-hirano-ist/s-private/commit/61f68b5eb7474d53ff33b572eadbdc1c37e3ab33))
* 🐛 userid changes on every login ([986561d](https://github.com/s-hirano-ist/s-private/commit/986561da7a1e9a31bf01ace5cb6e70bdc9d88f66))
* 🐛 userid changes on every login ([0ef1dd2](https://github.com/s-hirano-ist/s-private/commit/0ef1dd2619382b9206f18be2bb8943a3acb2a2c7))
* 🐛 warning of sentry ([b37d91f](https://github.com/s-hirano-ist/s-private/commit/b37d91fe4066f95694e656660de19603313779ed))
* bugs and refactors ([755c898](https://github.com/s-hirano-ist/s-private/commit/755c898ba33c02622b6fbdd1dcfa5020b697fc1c))
* contents page to viewer page ([ebc0622](https://github.com/s-hirano-ist/s-private/commit/ebc0622590f6d4536e4e0c7403e3638d18552f08))
* disable referrer policy for temp ([9d14c4d](https://github.com/s-hirano-ist/s-private/commit/9d14c4d9643178c6d706d3917c512bbe46508e2c))
* form actions for tests ([20fc168](https://github.com/s-hirano-ist/s-private/commit/20fc1681900814e05777de4922d1b16b7fc6bb40))
* performance and design ([8ef0dce](https://github.com/s-hirano-ist/s-private/commit/8ef0dce1171ccb534014350fd9626d2aa6ceb133))
* small fixes of ci and refactors ([a3699bd](https://github.com/s-hirano-ist/s-private/commit/a3699bd162e29da413541e1f717b80aadcaebadd))

## [7.3.2](https://github.com/s-hirano-ist/s-private/compare/v7.3.1...v7.3.2) (2025-01-31)


### Bug Fixes

* 🐛 cors warning on manifest ([f6775d1](https://github.com/s-hirano-ist/s-private/commit/f6775d1107754a826337ee16df4a663c1ad82025))
* 🐛 cors warning on manifest ([76d8e98](https://github.com/s-hirano-ist/s-private/commit/76d8e98508a023515a29a14b6521ef0ed67aa567))

## [7.3.1](https://github.com/s-hirano-ist/s-private/compare/v7.3.0...v7.3.1) (2025-01-30)


### Bug Fixes

* 🐛 next config for csp ([50f5d4d](https://github.com/s-hirano-ist/s-private/commit/50f5d4da6a9129047bdcee7408293378b73717e1))

## [7.3.0](https://github.com/s-hirano-ist/s-private/compare/v7.2.0...v7.3.0) (2025-01-30)


### Features

* 🎸 add sentry rsc error handle ([2b45c2f](https://github.com/s-hirano-ist/s-private/commit/2b45c2f2c2f7733717aabfe6a8c9282a4c8fc424))

## [7.2.0](https://github.com/s-hirano-ist/s-private/compare/v7.1.2...v7.2.0) (2025-01-30)


### Features

* 🎸 add sentry console log capture ([a0bfd83](https://github.com/s-hirano-ist/s-private/commit/a0bfd834ec3e844899149caf7543f3ffce1b6603))
* 🎸 add sentry console log capture ([043bbe6](https://github.com/s-hirano-ist/s-private/commit/043bbe6ebb9fd0f526725e0fcc4617e22606b5b0))

## [7.1.2](https://github.com/s-hirano-ist/s-private/compare/v7.1.1...v7.1.2) (2025-01-30)


### Bug Fixes

* 🐛 search params ([0a2133c](https://github.com/s-hirano-ist/s-private/commit/0a2133cbb6e3190b80cacbe7fd064bca48db3291))
* 🐛 search params ([3c03fc0](https://github.com/s-hirano-ist/s-private/commit/3c03fc05f1844e305f662d9bc9785503830f4f24))

## [7.1.1](https://github.com/s-hirano-ist/s-private/compare/v7.1.0...v7.1.1) (2025-01-30)


### Bug Fixes

* 🐛 bugs on static images ([93531a0](https://github.com/s-hirano-ist/s-private/commit/93531a0469ebd4669b20d2620b279433beabc252))

## [7.1.0](https://github.com/s-hirano-ist/s-private/compare/v7.0.4...v7.1.0) (2025-01-29)


### Features

* 🎸 add images ([451df5e](https://github.com/s-hirano-ist/s-private/commit/451df5eaab664fa3515a52c2f4dc2607e8eecafd))
* 🎸 add images ([b0dbd3a](https://github.com/s-hirano-ist/s-private/commit/b0dbd3a8f5b449e27af4521da8e1a1b0abe38819))


### Bug Fixes

* 🐛 schema type of static images ([690adc2](https://github.com/s-hirano-ist/s-private/commit/690adc29ebc7b0996c4dca0565cf88cfec1e5441))
* 🐛 schema type of static images ([632a52a](https://github.com/s-hirano-ist/s-private/commit/632a52a57eb5bed0374d12246aa9ec00494fce45))

## [7.0.4](https://github.com/s-hirano-ist/s-private/compare/v7.0.3...v7.0.4) (2025-01-29)


### Bug Fixes

* 🐛 release please code ([f566e7c](https://github.com/s-hirano-ist/s-private/commit/f566e7cd30eda249116cdda2a8c73e371b1a9eff))
* 🐛 release please code ([c9e0cec](https://github.com/s-hirano-ist/s-private/commit/c9e0cecd99bcd6c193c85982ea3f2fe051b8f6ce))

## [7.0.3](https://github.com/s-hirano-ist/s-private/compare/v7.0.2...v7.0.3) (2025-01-26)


### Bug Fixes

* 🐛 storybook build ([f90c524](https://github.com/s-hirano-ist/s-private/commit/f90c524a188bdd992125b1c4ef38ad808ec54018))
* 🐛 storybook build ([c6cd790](https://github.com/s-hirano-ist/s-private/commit/c6cd7903f3f1132eaccc8d5b4170e1c66817f2f8))
* 🐛 update docs ([1620faa](https://github.com/s-hirano-ist/s-private/commit/1620faa4cd0683d5480a7f42f89cb73df61d1276))
* 🐛 update docs ([635977a](https://github.com/s-hirano-ist/s-private/commit/635977a5c64bdc2e523b1ca0fbef5be39ba8fede))

## [7.0.2](https://github.com/s-hirano-ist/s-private/compare/v7.0.1...v7.0.2) (2025-01-26)


### Bug Fixes

* 🐛 build of storybook build push ([d1b2bbe](https://github.com/s-hirano-ist/s-private/commit/d1b2bbea98dfc2bc906b258c700ec459b185ad8a))
* 🐛 build of storybook build push ([f29bf2b](https://github.com/s-hirano-ist/s-private/commit/f29bf2ba59a6fdbad1a5aae7e497891ab6eb83ea))

## [7.0.1](https://github.com/s-hirano-ist/s-private/compare/v7.0.0...v7.0.1) (2025-01-26)


### Bug Fixes

* 🐛 disable rewferrer policy for temp ([76740e7](https://github.com/s-hirano-ist/s-private/commit/76740e70cdd16a27c6b1477686729f2092b6de38))
* disable referrer policy for temp ([9d14c4d](https://github.com/s-hirano-ist/s-private/commit/9d14c4d9643178c6d706d3917c512bbe46508e2c))

## [7.0.0](https://github.com/s-hirano-ist/s-private/compare/v6.0.1...v7.0.0) (2025-01-26)


### ⚠ BREAKING CHANGES

* 🧨 update to v7

### Features

* 🎸 update to v7 ([3e54eab](https://github.com/s-hirano-ist/s-private/commit/3e54eaba18ca2dc0755c679891e4a16ce2a1ef49))
* 🎸 update to v7 ([6d04181](https://github.com/s-hirano-ist/s-private/commit/6d04181e893b8c6a2fb594d10db45fb73495003e))

## [6.0.1](https://github.com/s-hirano-ist/s-private/compare/v6.0.0...v6.0.1) (2025-01-26)


### Bug Fixes

* 🐛 ci for tags ([6c747ff](https://github.com/s-hirano-ist/s-private/commit/6c747ff9f6995a6c5fbb965a0244f1334346e7eb))
* 🐛 ci for tags ([3d0432c](https://github.com/s-hirano-ist/s-private/commit/3d0432c7270ac029003a5d26c4b1de455f3478c9))

## [6.0.0](https://github.com/s-hirano-ist/s-private/compare/v5.12.1...v6.0.0) (2025-01-26)


### ⚠ BREAKING CHANGES

* 🧨 major update

### Features

* 🎸 fix ci tag ([426e88e](https://github.com/s-hirano-ist/s-private/commit/426e88e7eb466015f9f64a5dae719721ad63686f))

## [5.12.1](https://github.com/s-hirano-ist/s-private/compare/v5.12.0...v5.12.1) (2025-01-26)


### Bug Fixes

* 🐛 docker build for github action ([6426971](https://github.com/s-hirano-ist/s-private/commit/64269715ec2fd8e0710dae4b2eef704fea3678cb))
* 🐛 docker build for github action ([deb7288](https://github.com/s-hirano-ist/s-private/commit/deb7288ceadba45579c5fb3ab17e85cddf8a10cd))

## [5.12.0](https://github.com/s-hirano-ist/s-private/compare/v5.11.0...v5.12.0) (2025-01-26)


### Features

* 🎸 add auth0 settings ([6ac43e3](https://github.com/s-hirano-ist/s-private/commit/6ac43e38e5848284844e64158429e466fcc3c3dc))
* 🎸 add error page for auth0 ([020cc68](https://github.com/s-hirano-ist/s-private/commit/020cc68a02fc2e1a8e612d3d7d3407ba973773f8))


### Bug Fixes

* 🐛 allow icon.png ([47816da](https://github.com/s-hirano-ist/s-private/commit/47816da478a8b4a783179d1bb6adcacc7db6f13b))
* 🐛 icon.png to logo.png ([0713a5f](https://github.com/s-hirano-ist/s-private/commit/0713a5f1e43cdd99837c616ffeb7bc74efe8f02b))

## [5.11.0](https://github.com/s-hirano-ist/s-private/compare/v5.10.0...v5.11.0) (2025-01-26)


### Features

* 🎸 add multiple image add ([42c0272](https://github.com/s-hirano-ist/s-private/commit/42c0272075cb4a73c7f0a3a9512ed94e4dbfc561))


### Bug Fixes

* 🐛 tests ([743c4b9](https://github.com/s-hirano-ist/s-private/commit/743c4b93c0bb695e0b3369ef060337fbe50e4590))

## [5.10.0](https://github.com/s-hirano-ist/s-private/compare/v5.9.1...v5.10.0) (2025-01-26)


### Features

* 🎸 add thumbnail image ([fc1cfda](https://github.com/s-hirano-ist/s-private/commit/fc1cfdaca6ad66240c0cc6a4dd0d397d65f5ac96))
* add thumbnail image ([dbee699](https://github.com/s-hirano-ist/s-private/commit/dbee6997c9a1ea7795d48d18cd6b317ee5a2f027))


### Bug Fixes

* 🐛 docker file path ([acd0da0](https://github.com/s-hirano-ist/s-private/commit/acd0da087107ce7c771817032b12c814b272ca13))

## [5.9.1](https://github.com/s-hirano-ist/s-private/compare/v5.9.0...v5.9.1) (2025-01-15)


### Bug Fixes

* 🐛 userid changes on every login ([986561d](https://github.com/s-hirano-ist/s-private/commit/986561da7a1e9a31bf01ace5cb6e70bdc9d88f66))

## [5.9.0](https://github.com/s-hirano-ist/s-private/compare/v5.8.1...v5.9.0) (2025-01-15)


### Features

* 🎸 add loading for all pages ([af3c07e](https://github.com/s-hirano-ist/s-private/commit/af3c07eab1cbd1070cfecec31741660a4b80582c))
* add loading for all pages ([95a200f](https://github.com/s-hirano-ist/s-private/commit/95a200fbfd89042aa0094b6cdf6639784e704ab1))

## [5.8.1](https://github.com/s-hirano-ist/s-private/compare/v5.8.0...v5.8.1) (2025-01-14)


### Bug Fixes

* 🐛 add cache strategy for prisma accelerate ([674af45](https://github.com/s-hirano-ist/s-private/commit/674af456cc42886d186e10edec87989018eb2959))
* 🐛 add cache strategy for prisma accelerate ([b8dd708](https://github.com/s-hirano-ist/s-private/commit/b8dd708a69209461b37d078e17595f81cc4ae728))

## [5.8.0](https://github.com/s-hirano-ist/s-private/compare/v5.7.0...v5.8.0) (2025-01-13)


### Features

* 🎸 add auth0 ([34c0a08](https://github.com/s-hirano-ist/s-private/commit/34c0a084ac7dd104d9530df30a67c4c99f1fc391))
* 🎸 delete unused components ([6fc2567](https://github.com/s-hirano-ist/s-private/commit/6fc25674c5d31a01e6a8e2226fae16982812e9b2))
* use auth0 as auth ([db17b89](https://github.com/s-hirano-ist/s-private/commit/db17b891b96ca4d1e258673d9514f1bbf63da36d))


### Bug Fixes

* 🐛 build ([160b0ec](https://github.com/s-hirano-ist/s-private/commit/160b0ec2975a12f3afe15ec6d674eca067f368db))

## [5.7.0](https://github.com/s-hirano-ist/s-private/compare/v5.6.0...v5.7.0) (2025-01-13)


### Features

* 🎸 add change status buttons ([5435fb9](https://github.com/s-hirano-ist/s-private/commit/5435fb9eacb0e9724630b327e3f6d026aae2b42b))


### Bug Fixes

* 🐛 bug of 500 error on invalid urls ([4770033](https://github.com/s-hirano-ist/s-private/commit/4770033d21cd897bec0ed240635ad3a08afec914))
* 🐛 design of add-form-skeleton ([d7f5344](https://github.com/s-hirano-ist/s-private/commit/d7f5344218b47e6fd3682ad7f8088d37fb92bc30))
* 🐛 loading of add form ([8143951](https://github.com/s-hirano-ist/s-private/commit/8143951ae3fcc86a8ff2c89a72d9e3a551ff325b))
* form actions for tests ([20fc168](https://github.com/s-hirano-ist/s-private/commit/20fc1681900814e05777de4922d1b16b7fc6bb40))

## [5.6.0](https://github.com/s-hirano-ist/s-private/compare/v5.5.0...v5.6.0) (2025-01-06)


### Features

* 🎸 add loading component for dump ([d24ed56](https://github.com/s-hirano-ist/s-private/commit/d24ed568af0694d0d806c58350332d1898d2d18e))

## [5.5.0](https://github.com/s-hirano-ist/s-private/compare/v5.4.0...v5.5.0) (2025-01-05)


### Features

* 🎸 delete card component from image form ([93d2596](https://github.com/s-hirano-ist/s-private/commit/93d2596ca37f31f6045a871298f095677cba05d4))


### Bug Fixes

* 🐛 add satisfies never to switch component ([f497a83](https://github.com/s-hirano-ist/s-private/commit/f497a83eeba6dede073ed83ca6823a1558d52b8a))
* 🐛 button link to asChild ([c04e4cf](https://github.com/s-hirano-ist/s-private/commit/c04e4cf2e20cb3c832372e6edf87968ae24f07a9))
* 🐛 skeleton size to 10 ([10d8c4f](https://github.com/s-hirano-ist/s-private/commit/10d8c4f45cc2c5d10f600ab11334fad14c60a916))
* performance and design ([8ef0dce](https://github.com/s-hirano-ist/s-private/commit/8ef0dce1171ccb534014350fd9626d2aa6ceb133))

## [5.4.0](https://github.com/s-hirano-ist/s-private/compare/v5.3.0...v5.4.0) (2025-01-05)


### Features

* 🎸 add use action state ([d2fd5bc](https://github.com/s-hirano-ist/s-private/commit/d2fd5bc3eeb914baa580c728c764ea4b126b29b6))
* 🎸 add use action state ([4badb32](https://github.com/s-hirano-ist/s-private/commit/4badb32e705a6650fc8dd6e18413c81b73f899be))


### Bug Fixes

* 🐛 server actions body size limit ([8e01341](https://github.com/s-hirano-ist/s-private/commit/8e01341b1c65f9427ecf3ccf9099071ffa1c9e84))
* 🐛 server actions body size limit ([759ea47](https://github.com/s-hirano-ist/s-private/commit/759ea470a6e347e4d603ccc5571309024f229bf2))

## [5.3.0](https://github.com/s-hirano-ist/s-private/compare/v5.2.0...v5.3.0) (2025-01-04)


### Features

* 🎸 add modern colors for manifest ([0e3e40a](https://github.com/s-hirano-ist/s-private/commit/0e3e40a48b88cde3c019f07040ce1db74e55aabb))
* 🎸 add modern grad colors ([3085d08](https://github.com/s-hirano-ist/s-private/commit/3085d08db87ce849dce15e097f207c4e50558f3f))
* 🎸 optimize image for books ([a7351a5](https://github.com/s-hirano-ist/s-private/commit/a7351a5952c86e69c44f41b244881c61d3e78970))
* 🎸 optimize image for books ([a500d9d](https://github.com/s-hirano-ist/s-private/commit/a500d9d71018a4be88620e7121c6e794b4689be3))
* design modern fixes ([5743c3d](https://github.com/s-hirano-ist/s-private/commit/5743c3d7e3f6963ad222e1fede4ae719fa366a0d))


### Bug Fixes

* 🐛 lint order ([79c2cbe](https://github.com/s-hirano-ist/s-private/commit/79c2cbe051b45e5c153f4b63136ac9d86fd97b4f))
* 🐛 test ([0b81cec](https://github.com/s-hirano-ist/s-private/commit/0b81cecdfc95f05d1abc6c3087a0851ba9d997e4))

## [5.2.0](https://github.com/s-hirano-ist/s-private/compare/v5.1.0...v5.2.0) (2025-01-04)


### Features

* 🎸 add books and contents table ([ba27426](https://github.com/s-hirano-ist/s-private/commit/ba274264057397b0e9a2e88c866a3bdf53f28a6a))


### Bug Fixes

* 🐛 spelling of uint ([41afca5](https://github.com/s-hirano-ist/s-private/commit/41afca5e74034e2e6709b2b529115124d41b8076))

## [5.1.0](https://github.com/s-hirano-ist/s-private/compare/v5.0.1...v5.1.0) (2025-01-04)


### Features

* add contents table ([cfd19f1](https://github.com/s-hirano-ist/s-private/commit/cfd19f1e9517014a222f67c9ef4c63b551d6a0e0))


### Bug Fixes

* 🐛 build ([6cba4d2](https://github.com/s-hirano-ist/s-private/commit/6cba4d2c9db45e19ead751d6e2995c3f8a574ea8))
* 🐛 tests ([ca1e84a](https://github.com/s-hirano-ist/s-private/commit/ca1e84ab4527e21ba03248d200c98725c5c2c8a9))
* contents page to viewer page ([ebc0622](https://github.com/s-hirano-ist/s-private/commit/ebc0622590f6d4536e4e0c7403e3638d18552f08))

## [5.0.1](https://github.com/s-hirano-ist/s-private/compare/v5.0.0...v5.0.1) (2025-01-04)


### Bug Fixes

* 🐛 select bug on double submit ([859c0a1](https://github.com/s-hirano-ist/s-private/commit/859c0a1032d1ac74950cb23bee750345c4596c94))
* 🐛 title max length from 32 to 64 ([2596584](https://github.com/s-hirano-ist/s-private/commit/25965849c172f6792e3ec7d418ec4d09c3415402))
* bugs and refactors ([755c898](https://github.com/s-hirano-ist/s-private/commit/755c898ba33c02622b6fbdd1dcfa5020b697fc1c))

## [5.0.0](https://github.com/s-hirano-ist/s-private/compare/v4.4.0...v5.0.0) (2025-01-01)


### ⚠ BREAKING CHANGES

* 🧨 delete pages
* 🧨 !
* change license

### Features

* 🎸 add animata ([091e6e8](https://github.com/s-hirano-ist/s-private/commit/091e6e8089ce1ad4056ed77745a73c5475d5883b))
* 🎸 add animata ([56cb99c](https://github.com/s-hirano-ist/s-private/commit/56cb99c4c0413d898db39e1472df306f195e488d))
* 🎸 add delete news and contents ([7cc722f](https://github.com/s-hirano-ist/s-private/commit/7cc722f41fe71bdfd0036f10abbc6e332d482e24))
* 🎸 add delete news and contents ([a8bf4de](https://github.com/s-hirano-ist/s-private/commit/a8bf4deb6b72c93dcd9ddf9c8ca03ca93aaf90e3))
* 🎸 add docker deploy for storage ([c24aa9a](https://github.com/s-hirano-ist/s-private/commit/c24aa9afe5ea1467657f30d29d26546d6e065d49))
* 🎸 add docker deploy for storage ([17a6f37](https://github.com/s-hirano-ist/s-private/commit/17a6f373c5e70831c178416be3c82ca0b6114d22))
* 🎸 add docker push command for db and storybook ([564b3ef](https://github.com/s-hirano-ist/s-private/commit/564b3ef5bd4f1ae5bb8f8b7453876d18f8695b99))
* 🎸 add dump image ([ae4670d](https://github.com/s-hirano-ist/s-private/commit/ae4670d0d695cb63362a221cf0e0595e499b82d0))
* 🎸 add dump image ([ed275e9](https://github.com/s-hirano-ist/s-private/commit/ed275e9c7decd57861fe8a323c9c505182b50900))
* 🎸 add edge runtime options ([43232a1](https://github.com/s-hirano-ist/s-private/commit/43232a1bafbc6c5dc46803abf73918090a91e454))
* 🎸 add google analytics ([ad82433](https://github.com/s-hirano-ist/s-private/commit/ad824332a2a4b8915c9d612043d289fdeae28e5f))
* 🎸 add google analytics ([c52ffae](https://github.com/s-hirano-ist/s-private/commit/c52ffaee12fed0bdae83bf022afaf27d13cfd286))
* 🎸 add image contents page ([6ad6e2d](https://github.com/s-hirano-ist/s-private/commit/6ad6e2d02715ffde8fdb2937116ed4ecf0d6366e))
* 🎸 add image contents page ([6b2d77c](https://github.com/s-hirano-ist/s-private/commit/6b2d77c8c8b59d98cf2d20380d1ce7a491037aa3))
* 🎸 add image size restrictions on add image ([cd24ef8](https://github.com/s-hirano-ist/s-private/commit/cd24ef8a16d490222751cac6b55d1e1e7b8b2c0b))
* 🎸 add jwt and session exp time ([baf86b1](https://github.com/s-hirano-ist/s-private/commit/baf86b1b770e2a6319e6e76c7e21a9e4dd2805f1))
* 🎸 add login history ([4b82d97](https://github.com/s-hirano-ist/s-private/commit/4b82d97ec0017d8ba6ba4821376fafee15f760b6))
* 🎸 add login history ([d9027bb](https://github.com/s-hirano-ist/s-private/commit/d9027bbc2ed4d0bec9dbbc6e16dce57e007ce95d))
* 🎸 add login locks ([68f862f](https://github.com/s-hirano-ist/s-private/commit/68f862f22a26df08e6955fc85909fb5ab6770bec))
* 🎸 add login locks ([547dfb4](https://github.com/s-hirano-ist/s-private/commit/547dfb42b0488034fffafe9ce38f41874bc32bd4))
* 🎸 add modal for edit dialog ([8cd4a47](https://github.com/s-hirano-ist/s-private/commit/8cd4a4788fd692204bba3d9d7e8e81a9a4ed6f95))
* 🎸 add more util urls ([2c56a5c](https://github.com/s-hirano-ist/s-private/commit/2c56a5ce68fa25cbcdd106d78c516c1170fdd759))
* 🎸 add page preview ([d860681](https://github.com/s-hirano-ist/s-private/commit/d860681829f47ce85b29a75685e910651ce57d60))
* 🎸 add page preview ([fdfb6bc](https://github.com/s-hirano-ist/s-private/commit/fdfb6bc93b70cd2071a113cc33e7ff0e75b3a0ed))
* 🎸 add pino ([644eb0b](https://github.com/s-hirano-ist/s-private/commit/644eb0bbdde9a222a3af24367fed7e507cbfefce))
* 🎸 add prisma accelerate ([b6bc732](https://github.com/s-hirano-ist/s-private/commit/b6bc732194f17c2de31eebf30e6b461e5c58f6bd))
* 🎸 add profile ([5c0a38f](https://github.com/s-hirano-ist/s-private/commit/5c0a38fcc109a8c26e6ea58f1798e5245dba408f))
* 🎸 add profile page ([36ccdf3](https://github.com/s-hirano-ist/s-private/commit/36ccdf3480bc1640bfbfc622881a095eaaa94b9f))
* 🎸 add profile update page ([cf9f1db](https://github.com/s-hirano-ist/s-private/commit/cf9f1db22b46b796e54e33a654d017538039eb7e))
* 🎸 add revalidate path ([237c5eb](https://github.com/s-hirano-ist/s-private/commit/237c5ebd40cfa384713d7824f270a65e7cd51321))
* 🎸 add search bar to profile page ([cbb301c](https://github.com/s-hirano-ist/s-private/commit/cbb301c20ceb2c9fa49e98d8c3480eeb895610b5))
* 🎸 add search bar to profile page ([cf8bb19](https://github.com/s-hirano-ist/s-private/commit/cf8bb1986abe107837f9aa6f26bb2ab3ac20f705))
* 🎸 add tab queries ([bf2c4ca](https://github.com/s-hirano-ist/s-private/commit/bf2c4cac5aec72c10f89002092b0513294c8b760))
* 🎸 add tab queries ([996414e](https://github.com/s-hirano-ist/s-private/commit/996414e62e67151ed867f82af6225bb8563ea1ce))
* 🎸 add user card ([1ac37cf](https://github.com/s-hirano-ist/s-private/commit/1ac37cf4765d8a657b1b23ed6c6c9acc31dbc5bf))
* 🎸 change favicon ([bb7a82c](https://github.com/s-hirano-ist/s-private/commit/bb7a82c08a22698cb4e25039014420e28beb97f4))
* 🎸 change markdown parser to mdx ([7acd7ac](https://github.com/s-hirano-ist/s-private/commit/7acd7ac4743263172bedea4596b1eb32f6865fdc))
* 🎸 delete admin and profile pages ([1301825](https://github.com/s-hirano-ist/s-private/commit/13018256b11f6b28d2dc9b803bb321c280111db1))
* 🎸 delete admin and profile pages ([2c80a14](https://github.com/s-hirano-ist/s-private/commit/2c80a14c105c4740537a8aa9ea5555f292c7e593))
* 🎸 delete corepack as pnpm install ([a8dd219](https://github.com/s-hirano-ist/s-private/commit/a8dd219b534d7cca237e1da9319c1c844ab3e285))
* 🎸 delete header ([e182a77](https://github.com/s-hirano-ist/s-private/commit/e182a771e90512c4814da0b06d88da414558c9ae))
* 🎸 delete header ([288a0a4](https://github.com/s-hirano-ist/s-private/commit/288a0a4c5585a6c76826c55a2d26b13554478afa))
* 🎸 header layout ([d582664](https://github.com/s-hirano-ist/s-private/commit/d58266477579581e54520f83dcdb716ab3345e28))
* 🎸 header word to icon ([1c4a22b](https://github.com/s-hirano-ist/s-private/commit/1c4a22bb5b5f856b8fea8d62c96e818c3e1cef16))
* 🎸 small fixes on pages ([7f47906](https://github.com/s-hirano-ist/s-private/commit/7f47906fe22d3628ceb6f251ab2b0f5809aad7e2))
* 🎸 small fixes on pages ([c5d8570](https://github.com/s-hirano-ist/s-private/commit/c5d8570a235664bf53fcd054e719ecc9db6d9c09))
* 🎸 test release please of major version up ([8bfb854](https://github.com/s-hirano-ist/s-private/commit/8bfb8547ef8248bdfebbe4cf0690df98119993c5))
* 🎸 update image button ([d74ad62](https://github.com/s-hirano-ist/s-private/commit/d74ad62e03e6652d5dedf6d0cd61310fe41a7147))
* add prisma accelerate ([adcfbba](https://github.com/s-hirano-ist/s-private/commit/adcfbba59e2e68b042980a2b7b32eb4c667c0bb7))
* change license ([2d51fe6](https://github.com/s-hirano-ist/s-private/commit/2d51fe61085c8030ae8a7ca63f3bb1bd5419e12b))
* change markdown parser to mdx ([0d66749](https://github.com/s-hirano-ist/s-private/commit/0d66749dbe8b7810c7739743b272e282df7dbaa9))
* profile page and small fixes ([76ca4e9](https://github.com/s-hirano-ist/s-private/commit/76ca4e921a503a68f38695c9c9aeedc6e68429dc))


### Bug Fixes

* 🐛 500 error on generate static params ([f8c8556](https://github.com/s-hirano-ist/s-private/commit/f8c8556f05e354d1d67d5b68e6a4e8efc97c7d85))
* 🐛 add compose envs for dev build ([2cb7b6f](https://github.com/s-hirano-ist/s-private/commit/2cb7b6f3619b5d78f2e8eeea3797f9af5ab68692))
* 🐛 add env to docker compose ([5142060](https://github.com/s-hirano-ist/s-private/commit/5142060e5968c67c27e83944c1e18f0e4c4be55e))
* 🐛 add more envs to compose.yaml ([4d3f503](https://github.com/s-hirano-ist/s-private/commit/4d3f50369816c7c011be022f3a950b65448ecf8b))
* 🐛 add no index for auth page ([f51b1c4](https://github.com/s-hirano-ist/s-private/commit/f51b1c4b99e45ecb766be4f530b5af6cd06fbaaa))
* 🐛 add no index for auth page ([531f542](https://github.com/s-hirano-ist/s-private/commit/531f542fc55ad52e57726511d3ee619d6c925be9))
* 🐛 add sanitize to filename ([0aa04b6](https://github.com/s-hirano-ist/s-private/commit/0aa04b661db9c2968e0b0d2e0ea1102ef3d5106a))
* 🐛 bcryptjs error ([aec7843](https://github.com/s-hirano-ist/s-private/commit/aec7843b451b339ab495535038238153a3216adc))
* 🐛 bug on docker push ([cd25d32](https://github.com/s-hirano-ist/s-private/commit/cd25d320826cf18532c1ffc186df8660dc6749e8))
* 🐛 bug on not clearing cache of sign in data ([1b6c36b](https://github.com/s-hirano-ist/s-private/commit/1b6c36bd594037678ad26ebc09beac518af08129))
* 🐛 bug on parallel routes ([f9496b1](https://github.com/s-hirano-ist/s-private/commit/f9496b1446ebc3b2f11368f8b3a4b07f99f5d3ad))
* 🐛 build ([9e615a0](https://github.com/s-hirano-ist/s-private/commit/9e615a0529c500dafe42ff02ae20347100e50ad4))
* 🐛 build and update license gh actionlint ([912629e](https://github.com/s-hirano-ist/s-private/commit/912629e8e6ba91b9b2a52b8a1854a346d0fb432a))
* 🐛 build on tsconfig ([f7a84ac](https://github.com/s-hirano-ist/s-private/commit/f7a84ac6f5254cfb257e76bc1e066abdf7545a0b))
* 🐛 change 403 to 401 for precise ([eb38c51](https://github.com/s-hirano-ist/s-private/commit/eb38c51c72e4f32dbf7b8b5d57a8bcf2a3d6cf89))
* 🐛 change node alpine image to node slim ([88af70a](https://github.com/s-hirano-ist/s-private/commit/88af70a78c23f64dfdefd418e178fb65096542ec))
* 🐛 change router.replace with window.reload ([c2aa6a1](https://github.com/s-hirano-ist/s-private/commit/c2aa6a1cdb2d83ba95370f5512d0d3ac685f16b4))
* 🐛 color of grad ([28a16d7](https://github.com/s-hirano-ist/s-private/commit/28a16d776c5949685f65010d839a2feadc8df810))
* 🐛 color of grad ([003a0c8](https://github.com/s-hirano-ist/s-private/commit/003a0c8cb2a1da75b0430ab0062eef3c7bee4494))
* 🐛 csp error on google analytics ([bf05056](https://github.com/s-hirano-ist/s-private/commit/bf05056e7bd90f7ad98d9882ca0221a799f0d832))
* 🐛 csp error on google analytics ([cd4d72d](https://github.com/s-hirano-ist/s-private/commit/cd4d72dbeb9e2c9e89c1a02d08828869b7ca6e37))
* 🐛 delete scroll false and change next link  to view trans ([9c9613d](https://github.com/s-hirano-ist/s-private/commit/9c9613d37b034b7fcb847e4d4770bdc345c4425b))
* 🐛 delete unused function on role ([89b66a5](https://github.com/s-hirano-ist/s-private/commit/89b66a51ea43c492060656c49f671bedb47c964a))
* 🐛 design of footer and header ([fdac653](https://github.com/s-hirano-ist/s-private/commit/fdac653fcbecd452465acce79aa62884c59d27d4))
* 🐛 do not throw error to sentry on dev mode ([a5fec39](https://github.com/s-hirano-ist/s-private/commit/a5fec39b1021f03c4b7ed46cd587c057ba66f0c9))
* 🐛 do not throw error to sentry on dev mode ([6af44da](https://github.com/s-hirano-ist/s-private/commit/6af44da92ddede3a09342f595d612ca9ccefdf56))
* 🐛 docker build script for mac pcs ([5d7eb3c](https://github.com/s-hirano-ist/s-private/commit/5d7eb3cf0b6b2bac79993132f15ef13a2bb07df6))
* 🐛 docker build script for mac pcs ([c0cc55d](https://github.com/s-hirano-ist/s-private/commit/c0cc55dad29846b30ad60fa6d2e92eb8d3dcc33b))
* 🐛 docker push command chmod ([a127f93](https://github.com/s-hirano-ist/s-private/commit/a127f93fa2fbf7bd46b09c79424fd45a50a62896))
* 🐛 docker push command chmod ([f37c9ec](https://github.com/s-hirano-ist/s-private/commit/f37c9ec4790db2a2b082b249ad92f92194cd5848))
* 🐛 document (test release please) ([7b44aa4](https://github.com/s-hirano-ist/s-private/commit/7b44aa4ee7a39b346d950997d6271c35a2f2cf16))
* 🐛 document (test release please) ([148fd65](https://github.com/s-hirano-ist/s-private/commit/148fd65c04beb46fed85c86cba517dc401381510))
* 🐛 drawer do not close ([1b5020c](https://github.com/s-hirano-ist/s-private/commit/1b5020ce33a5a5a49d786ef40dc687dc8c96b7f8))
* 🐛 generate url data ([e8c47d3](https://github.com/s-hirano-ist/s-private/commit/e8c47d309aa4720d3014fc2c454af64e2e526d48))
* 🐛 health check of docker container ([7ced750](https://github.com/s-hirano-ist/s-private/commit/7ced7508a16ee7d507cbbb1e7c2e66ce8d3cb02d))
* 🐛 health check of docker container ([057fa09](https://github.com/s-hirano-ist/s-private/commit/057fa0997858ef1ff62f834ac41d4c4a479a5eee))
* 🐛 healthcheck of dockerfile ([ac4f1d6](https://github.com/s-hirano-ist/s-private/commit/ac4f1d6a98ae42a8c8c646198d5e7b3e3c920921))
* 🐛 image size bug ([239fde1](https://github.com/s-hirano-ist/s-private/commit/239fde1384a1155900fa00149275b041c65bbfb7))
* 🐛 jotai reset on tab move ([5e8974b](https://github.com/s-hirano-ist/s-private/commit/5e8974b5b0d50f24418f69db662e535425f57e8f))
* 🐛 layout of public profile page ([c7402b2](https://github.com/s-hirano-ist/s-private/commit/c7402b20162444ff12d5e916eb701fbc40596156))
* 🐛 license script in readme ([62854d3](https://github.com/s-hirano-ist/s-private/commit/62854d3845fa45d9970318e92f1042778d6808d2))
* 🐛 lint ([cc9fbd0](https://github.com/s-hirano-ist/s-private/commit/cc9fbd0d4fbe123724135d39a1b6feb190830086))
* 🐛 logger warning to error ([56c7deb](https://github.com/s-hirano-ist/s-private/commit/56c7deb218ceb9dd4fcb84a3974da389d8bed834))
* 🐛 only unexported to show ([42c6cb5](https://github.com/s-hirano-ist/s-private/commit/42c6cb59e94ba75d1d3d7195250fd57679335bf4))
* 🐛 padding ([6d99d2c](https://github.com/s-hirano-ist/s-private/commit/6d99d2cddae6a7bda4484888eade943cd4c2b89e))
* 🐛 padding and max width of layout ([417824f](https://github.com/s-hirano-ist/s-private/commit/417824f24d885f63df48f074ca40e36b40d012ee))
* 🐛 padding of profile page ([1e04a4d](https://github.com/s-hirano-ist/s-private/commit/1e04a4dcce99aebd6f27c5e75e9ba8e761480831))
* 🐛 permissions ([b0f12ff](https://github.com/s-hirano-ist/s-private/commit/b0f12ff5f558fd02a11ebd736e211870f13a7a14))
* 🐛 profile page with no auth ([5b1308e](https://github.com/s-hirano-ist/s-private/commit/5b1308e68ccbfc1f354712e54355b3b6ebd38e2f))
* 🐛 quote do not show on all ([95a1782](https://github.com/s-hirano-ist/s-private/commit/95a1782428c2a8942d48dd70d581f3d0ea645327))
* 🐛 readme ([b28e5fa](https://github.com/s-hirano-ist/s-private/commit/b28e5fa50e2755cf98eb39eda5d29573ed2e44d2))
* 🐛 redirect to root on non authed ([e6d5b84](https://github.com/s-hirano-ist/s-private/commit/e6d5b848c559b7afd00451b42f9ff1d8279eb278))
* 🐛 redirect to root on non authed ([294b9b2](https://github.com/s-hirano-ist/s-private/commit/294b9b2a169a4bd24af8b4092d20d6b0b5ed6969))
* 🐛 redirect to throw error ([a8d9581](https://github.com/s-hirano-ist/s-private/commit/a8d9581a26811c6e4ca66720985309275149bc1d))
* 🐛 release please confing ([e848621](https://github.com/s-hirano-ist/s-private/commit/e84862137b6d200d12e9c1eb355afbff1dde24de))
* 🐛 reset atoms on signout ([fd9bc81](https://github.com/s-hirano-ist/s-private/commit/fd9bc81cf4b6289f835a7a895552b49c6c012437))
* 🐛 reset atoms on signout ([25fe815](https://github.com/s-hirano-ist/s-private/commit/25fe8152ddb9286ae66a9b57a2c19b83f30271aa))
* 🐛 revert docker compose file for no profile ([4fc5d24](https://github.com/s-hirano-ist/s-private/commit/4fc5d24f65f7022f90b3f44ca1a7501d296f2478))
* 🐛 root tab ([324dd8b](https://github.com/s-hirano-ist/s-private/commit/324dd8b4f0a1ceb2d68206f1d2fc9ac163f54ae6))
* 🐛 router.reload ([4ceb392](https://github.com/s-hirano-ist/s-private/commit/4ceb392abd39decc0d6ca3c557901c7333bdb7b7))
* 🐛 router.reload ([6bbfc0b](https://github.com/s-hirano-ist/s-private/commit/6bbfc0b68e17f81aca1f700996e346858b67b15a))
* 🐛 security issue due to  use server ([1ec7fe4](https://github.com/s-hirano-ist/s-private/commit/1ec7fe49b87a7c038a945b8b3816446cfee1d53d))
* 🐛 security issue due to  use server ([a0aa3ca](https://github.com/s-hirano-ist/s-private/commit/a0aa3ca4a2a00ece5d4debc0c4af0a0349532801))
* 🐛 security issue on root page ([c2a22cb](https://github.com/s-hirano-ist/s-private/commit/c2a22cb2ecaf4914defe8d0590f93b5df6126ccf))
* 🐛 sign out redirect path ([ae97406](https://github.com/s-hirano-ist/s-private/commit/ae974064db69ce2cc5944725657e2a67bd7f7ff3))
* 🐛 signout not deleting cache ([873c0d8](https://github.com/s-hirano-ist/s-private/commit/873c0d80c9cf4f2e535306c08b352acde11548fa))
* 🐛 skip vaul tests ([d79d781](https://github.com/s-hirano-ist/s-private/commit/d79d7811a0528a66ce2fd636fc40554534337e7a))
* 🐛 small bugs on upload ([da28a71](https://github.com/s-hirano-ist/s-private/commit/da28a717c2dea81af496d5fa9646d6fe4fdb8161))
* 🐛 ssl option on minio ([7b98bc0](https://github.com/s-hirano-ist/s-private/commit/7b98bc0bae41c587e7fc915ef1346c5fc0ba147a))
* 🐛 tab radius ([ebe15f3](https://github.com/s-hirano-ist/s-private/commit/ebe15f34d7b2b4861e1cc565c001b2d887055082))
* 🐛 tsconfig to ignore fetch-contents.ts ([2222e77](https://github.com/s-hirano-ist/s-private/commit/2222e77c7141d84bea2e2458b364a38c477cf6de))
* 🐛 type error ([a7e87f5](https://github.com/s-hirano-ist/s-private/commit/a7e87f5e30374cb789431cbfe6dc290847c58cfd))
* 🐛 types ([53ede5e](https://github.com/s-hirano-ist/s-private/commit/53ede5efe373019e214e9343ff2ac6df2d5566ed))
* 🐛 types ([756a565](https://github.com/s-hirano-ist/s-private/commit/756a565f477b68753928d300682da92ff8faa98c))
* 🐛 update submodule bug on submodule update ([f8463c2](https://github.com/s-hirano-ist/s-private/commit/f8463c26d62c76b05e60500b24ef2f30be5eb246))
* 🐛 warning of sentry ([b37d91f](https://github.com/s-hirano-ist/s-private/commit/b37d91fe4066f95694e656660de19603313779ed))
* 500 error on generate static params ([411c29a](https://github.com/s-hirano-ist/s-private/commit/411c29ac434ca7af826b6bcaf0c3a9fe8f9fddd6))
* security issues ([b6e09ff](https://github.com/s-hirano-ist/s-private/commit/b6e09ffe825e7750a2a3a6929de4cea97d4d5580))
* small design and auth fixes ([7d1a670](https://github.com/s-hirano-ist/s-private/commit/7d1a670ebbfc472f4d4b43b75941e29acf25544b))
* small fixes of ci and refactors ([a3699bd](https://github.com/s-hirano-ist/s-private/commit/a3699bd162e29da413541e1f717b80aadcaebadd))
* small issues ([9c945a2](https://github.com/s-hirano-ist/s-private/commit/9c945a28fb614fa17bf95feb46fb83095df961bf))
* small issues ([829843d](https://github.com/s-hirano-ist/s-private/commit/829843d330fa5d27f10c86af9f1364925b1c1bfe))
* small issues ([e9b790e](https://github.com/s-hirano-ist/s-private/commit/e9b790e476a623dfcbf2e239a7d329367d86098d))

## [4.3.0](https://github.com/s-hirano-ist/s-private/compare/v4.2.1...v4.3.0) (2024-12-31)


### Features

* 🎸 change markdown parser to mdx ([7acd7ac](https://github.com/s-hirano-ist/s-private/commit/7acd7ac4743263172bedea4596b1eb32f6865fdc))
* change markdown parser to mdx ([0d66749](https://github.com/s-hirano-ist/s-private/commit/0d66749dbe8b7810c7739743b272e282df7dbaa9))

## [4.2.1](https://github.com/s-hirano-ist/s-private/compare/v4.2.0...v4.2.1) (2024-12-29)


### Bug Fixes

* 🐛 add no index for auth page ([f51b1c4](https://github.com/s-hirano-ist/s-private/commit/f51b1c4b99e45ecb766be4f530b5af6cd06fbaaa))
* 🐛 add no index for auth page ([531f542](https://github.com/s-hirano-ist/s-private/commit/531f542fc55ad52e57726511d3ee619d6c925be9))

## [4.2.0](https://github.com/s-hirano-ist/s-private/compare/v4.1.0...v4.2.0) (2024-12-29)


### Features

* 🎸 delete header ([e182a77](https://github.com/s-hirano-ist/s-private/commit/e182a771e90512c4814da0b06d88da414558c9ae))
* 🎸 delete header ([288a0a4](https://github.com/s-hirano-ist/s-private/commit/288a0a4c5585a6c76826c55a2d26b13554478afa))


### Bug Fixes

* 🐛 drawer do not close ([1b5020c](https://github.com/s-hirano-ist/s-private/commit/1b5020ce33a5a5a49d786ef40dc687dc8c96b7f8))
* 🐛 skip vaul tests ([d79d781](https://github.com/s-hirano-ist/s-private/commit/d79d7811a0528a66ce2fd636fc40554534337e7a))

## [4.1.0](https://github.com/s-hirano-ist/s-private/compare/v4.0.1...v4.1.0) (2024-12-29)


### Features

* 🎸 change favicon ([bb7a82c](https://github.com/s-hirano-ist/s-private/commit/bb7a82c08a22698cb4e25039014420e28beb97f4))


### Bug Fixes

* 🐛 warning of sentry ([b37d91f](https://github.com/s-hirano-ist/s-private/commit/b37d91fe4066f95694e656660de19603313779ed))
* small fixes of ci and refactors ([a3699bd](https://github.com/s-hirano-ist/s-private/commit/a3699bd162e29da413541e1f717b80aadcaebadd))

## [4.0.1](https://github.com/s-hirano-ist/s-private/compare/v4.0.0...v4.0.1) (2024-12-29)


### Bug Fixes

* 🐛 change node alpine image to node slim ([88af70a](https://github.com/s-hirano-ist/s-private/commit/88af70a78c23f64dfdefd418e178fb65096542ec))

## [4.0.0](https://github.com/s-hirano-ist/s-private/compare/v3.0.2...v4.0.0) (2024-12-15)


### ⚠ BREAKING CHANGES

* 🧨 delete pages

### Features

* 🎸 delete admin and profile pages ([1301825](https://github.com/s-hirano-ist/s-private/commit/13018256b11f6b28d2dc9b803bb321c280111db1))
* 🎸 delete admin and profile pages ([2c80a14](https://github.com/s-hirano-ist/s-private/commit/2c80a14c105c4740537a8aa9ea5555f292c7e593))

## [3.0.2](https://github.com/s-hirano-ist/s-private/compare/v3.0.1...v3.0.2) (2024-12-15)


### Bug Fixes

* 🐛 delete scroll false and change next link  to view trans ([9c9613d](https://github.com/s-hirano-ist/s-private/commit/9c9613d37b034b7fcb847e4d4770bdc345c4425b))

## [3.0.1](https://github.com/s-hirano-ist/s-private/compare/v3.0.0...v3.0.1) (2024-11-27)


### Bug Fixes

* 🐛 design of footer and header ([fdac653](https://github.com/s-hirano-ist/s-private/commit/fdac653fcbecd452465acce79aa62884c59d27d4))

## [3.0.0](https://github.com/s-hirano-ist/s-private/compare/v2.7.4...v3.0.0) (2024-11-26)


### ⚠ BREAKING CHANGES

* 🧨 !

### Features

* 🎸 update image button ([d74ad62](https://github.com/s-hirano-ist/s-private/commit/d74ad62e03e6652d5dedf6d0cd61310fe41a7147))


### Bug Fixes

* 🐛 build on tsconfig ([f7a84ac](https://github.com/s-hirano-ist/s-private/commit/f7a84ac6f5254cfb257e76bc1e066abdf7545a0b))

## [2.7.4](https://github.com/s-hirano-ist/s-private/compare/v2.7.3...v2.7.4) (2024-11-24)


### Bug Fixes

* 🐛 csp error on google analytics ([bf05056](https://github.com/s-hirano-ist/s-private/commit/bf05056e7bd90f7ad98d9882ca0221a799f0d832))
* 🐛 generate url data ([e8c47d3](https://github.com/s-hirano-ist/s-private/commit/e8c47d309aa4720d3014fc2c454af64e2e526d48))
* 🐛 redirect to throw error ([a8d9581](https://github.com/s-hirano-ist/s-private/commit/a8d9581a26811c6e4ca66720985309275149bc1d))
* 🐛 ssl option on minio ([7b98bc0](https://github.com/s-hirano-ist/s-private/commit/7b98bc0bae41c587e7fc915ef1346c5fc0ba147a))

## [2.7.3](https://github.com/s-hirano-ist/s-private/compare/v2.7.2...v2.7.3) (2024-11-16)


### Bug Fixes

* 🐛 docker build script for mac pcs ([5d7eb3c](https://github.com/s-hirano-ist/s-private/commit/5d7eb3cf0b6b2bac79993132f15ef13a2bb07df6))

## [2.7.2](https://github.com/s-hirano-ist/s-private/compare/v2.7.1...v2.7.2) (2024-11-16)


### Bug Fixes

* 🐛 add env to docker compose ([5142060](https://github.com/s-hirano-ist/s-private/commit/5142060e5968c67c27e83944c1e18f0e4c4be55e))

## [2.7.1](https://github.com/s-hirano-ist/s-private/compare/v2.7.0...v2.7.1) (2024-11-16)


### Bug Fixes

* 🐛 reset atoms on signout ([fd9bc81](https://github.com/s-hirano-ist/s-private/commit/fd9bc81cf4b6289f835a7a895552b49c6c012437))

## [2.7.0](https://github.com/s-hirano-ist/s-private/compare/v2.6.0...v2.7.0) (2024-11-16)


### Features

* 🎸 add login locks ([68f862f](https://github.com/s-hirano-ist/s-private/commit/68f862f22a26df08e6955fc85909fb5ab6770bec))

## [2.6.0](https://github.com/s-hirano-ist/s-private/compare/v2.5.0...v2.6.0) (2024-11-16)


### Features

* 🎸 add delete news and contents ([7cc722f](https://github.com/s-hirano-ist/s-private/commit/7cc722f41fe71bdfd0036f10abbc6e332d482e24))
* 🎸 add delete news and contents ([a8bf4de](https://github.com/s-hirano-ist/s-private/commit/a8bf4deb6b72c93dcd9ddf9c8ca03ca93aaf90e3))


### Bug Fixes

* 🐛 lint ([cc9fbd0](https://github.com/s-hirano-ist/s-private/commit/cc9fbd0d4fbe123724135d39a1b6feb190830086))

## [2.5.0](https://github.com/s-hirano-ist/s-private/compare/v2.4.0...v2.5.0) (2024-11-16)


### Features

* 🎸 add page preview ([d860681](https://github.com/s-hirano-ist/s-private/commit/d860681829f47ce85b29a75685e910651ce57d60))
* 🎸 add page preview ([fdfb6bc](https://github.com/s-hirano-ist/s-private/commit/fdfb6bc93b70cd2071a113cc33e7ff0e75b3a0ed))

## [2.4.0](https://github.com/s-hirano-ist/s-private/compare/v2.3.0...v2.4.0) (2024-11-16)


### Features

* 🎸 add image contents page ([6ad6e2d](https://github.com/s-hirano-ist/s-private/commit/6ad6e2d02715ffde8fdb2937116ed4ecf0d6366e))

## [2.3.0](https://github.com/s-hirano-ist/s-private/compare/v2.2.0...v2.3.0) (2024-11-15)


### Features

* 🎸 add docker deploy for storage ([c24aa9a](https://github.com/s-hirano-ist/s-private/commit/c24aa9afe5ea1467657f30d29d26546d6e065d49))

## [2.2.0](https://github.com/s-hirano-ist/s-private/compare/v2.1.0...v2.2.0) (2024-11-14)


### Features

* 🎸 header layout ([d582664](https://github.com/s-hirano-ist/s-private/commit/d58266477579581e54520f83dcdb716ab3345e28))


### Bug Fixes

* 🐛 image size bug ([239fde1](https://github.com/s-hirano-ist/s-private/commit/239fde1384a1155900fa00149275b041c65bbfb7))
* 🐛 logger warning to error ([56c7deb](https://github.com/s-hirano-ist/s-private/commit/56c7deb218ceb9dd4fcb84a3974da389d8bed834))
* 🐛 padding of profile page ([1e04a4d](https://github.com/s-hirano-ist/s-private/commit/1e04a4dcce99aebd6f27c5e75e9ba8e761480831))
* 🐛 tab radius ([ebe15f3](https://github.com/s-hirano-ist/s-private/commit/ebe15f34d7b2b4861e1cc565c001b2d887055082))

## [2.1.0](https://github.com/s-hirano-ist/s-private/compare/v2.0.1...v2.1.0) (2024-11-14)


### Features

* 🎸 add dump image ([ae4670d](https://github.com/s-hirano-ist/s-private/commit/ae4670d0d695cb63362a221cf0e0595e499b82d0))
* 🎸 add dump image ([ed275e9](https://github.com/s-hirano-ist/s-private/commit/ed275e9c7decd57861fe8a323c9c505182b50900))
* 🎸 add image size restrictions on add image ([cd24ef8](https://github.com/s-hirano-ist/s-private/commit/cd24ef8a16d490222751cac6b55d1e1e7b8b2c0b))


### Bug Fixes

* 🐛 add sanitize to filename ([0aa04b6](https://github.com/s-hirano-ist/s-private/commit/0aa04b661db9c2968e0b0d2e0ea1102ef3d5106a))
* 🐛 only unexported to show ([42c6cb5](https://github.com/s-hirano-ist/s-private/commit/42c6cb59e94ba75d1d3d7195250fd57679335bf4))
* 🐛 small bugs on upload ([da28a71](https://github.com/s-hirano-ist/s-private/commit/da28a717c2dea81af496d5fa9646d6fe4fdb8161))

## [2.0.1](https://github.com/s-hirano-ist/s-private/compare/v2.0.0...v2.0.1) (2024-11-10)


### Bug Fixes

* 🐛 license script in readme ([62854d3](https://github.com/s-hirano-ist/s-private/commit/62854d3845fa45d9970318e92f1042778d6808d2))

## [2.0.0](https://github.com/s-hirano-ist/s-private/compare/v1.9.1...v2.0.0) (2024-11-10)


### ⚠ BREAKING CHANGES

* change license

### Features

* change license ([2d51fe6](https://github.com/s-hirano-ist/s-private/commit/2d51fe61085c8030ae8a7ca63f3bb1bd5419e12b))

## [1.9.1](https://github.com/s-hirano-ist/s-private/compare/v1.9.0...v1.9.1) (2024-10-31)


### Bug Fixes

* 🐛 padding ([6d99d2c](https://github.com/s-hirano-ist/s-private/commit/6d99d2cddae6a7bda4484888eade943cd4c2b89e))
* 🐛 profile page with no auth ([5b1308e](https://github.com/s-hirano-ist/s-private/commit/5b1308e68ccbfc1f354712e54355b3b6ebd38e2f))
* 🐛 sign out redirect path ([ae97406](https://github.com/s-hirano-ist/s-private/commit/ae974064db69ce2cc5944725657e2a67bd7f7ff3))

## [1.9.0](https://github.com/s-hirano-ist/s-private/compare/v1.8.1...v1.9.0) (2024-10-30)


### Features

* 🎸 add search bar to profile page ([cf8bb19](https://github.com/s-hirano-ist/s-private/commit/cf8bb1986abe107837f9aa6f26bb2ab3ac20f705))

## [1.8.1](https://github.com/s-hirano-ist/s-private/compare/v1.8.0...v1.8.1) (2024-10-30)


### Bug Fixes

* 🐛 document (test release please) ([148fd65](https://github.com/s-hirano-ist/s-private/commit/148fd65c04beb46fed85c86cba517dc401381510))

## [1.8.0](https://github.com/s-hirano-ist/s-private/compare/v1.7.2...v1.8.0) (2024-10-30)


### Features

* 🎸 delete corepack as pnpm install ([a8dd219](https://github.com/s-hirano-ist/s-private/commit/a8dd219b534d7cca237e1da9319c1c844ab3e285))

## [1.7.2](https://github.com/s-hirano-ist/s-private/compare/v1.7.1...v1.7.2) (2024-10-30)


### Bug Fixes

* 🐛 readme ([b28e5fa](https://github.com/s-hirano-ist/s-private/commit/b28e5fa50e2755cf98eb39eda5d29573ed2e44d2))

## [1.7.1](https://github.com/s-hirano-ist/s-private/compare/v1.7.0...v1.7.1) (2024-10-30)


### Bug Fixes

* 🐛 release please confing ([e848621](https://github.com/s-hirano-ist/s-private/commit/e84862137b6d200d12e9c1eb355afbff1dde24de))

## [1.7.0](https://github.com/s-hirano-ist/s-private/compare/v1.6.4...v1.7.0) (2024-10-30)


### Features

* 🎸 test release please of major version up ([8bfb854](https://github.com/s-hirano-ist/s-private/commit/8bfb8547ef8248bdfebbe4cf0690df98119993c5))

## [1.6.4](https://github.com/s-hirano-ist/s-private/compare/v1.6.3...v1.6.4) (2024-10-30)


### Bug Fixes

* 🐛 bug on docker push ([cd25d32](https://github.com/s-hirano-ist/s-private/commit/cd25d320826cf18532c1ffc186df8660dc6749e8))
* 🐛 build and update license gh actionlint ([912629e](https://github.com/s-hirano-ist/s-private/commit/912629e8e6ba91b9b2a52b8a1854a346d0fb432a))
* 🐛 health check of docker container ([057fa09](https://github.com/s-hirano-ist/s-private/commit/057fa0997858ef1ff62f834ac41d4c4a479a5eee))
* 🐛 healthcheck of dockerfile ([ac4f1d6](https://github.com/s-hirano-ist/s-private/commit/ac4f1d6a98ae42a8c8c646198d5e7b3e3c920921))
* 🐛 jotai reset on tab move ([5e8974b](https://github.com/s-hirano-ist/s-private/commit/5e8974b5b0d50f24418f69db662e535425f57e8f))
* 🐛 revert docker compose file for no profile ([4fc5d24](https://github.com/s-hirano-ist/s-private/commit/4fc5d24f65f7022f90b3f44ca1a7501d296f2478))
* 🐛 signout not deleting cache ([873c0d8](https://github.com/s-hirano-ist/s-private/commit/873c0d80c9cf4f2e535306c08b352acde11548fa))
* 🐛 update submodule bug on submodule update ([f8463c2](https://github.com/s-hirano-ist/s-private/commit/f8463c26d62c76b05e60500b24ef2f30be5eb246))

## [1.7.0](https://github.com/s-hirano-ist/s-private/compare/v1.6.3...v1.7.0) (2024-10-28)


### リファクタリング

* 💡 dockerfile ([a0ba2bb](https://github.com/s-hirano-ist/s-private/commit/a0ba2bb7eefbe52e7368dbf023dd7a89e8d279af))


### ビルドプロセスまたは補助ツールの変更

* 🤖 add docker compose port for dev dockerfile ([d2b84af](https://github.com/s-hirano-ist/s-private/commit/d2b84af94e8df7b0f167fd4baabb3f35eaaacfd6))

### [1.6.3](https://github.com/s-hirano-ist/s-private/compare/v1.6.2...v1.6.3) (2024-10-28)


### リファクタリング

* 💡 file name to show it redirects ([393595d](https://github.com/s-hirano-ist/s-private/commit/393595dca4b951806d5766cfb2b1dae324ae2091))


### 新機能

* 🎸 add pino ([644eb0b](https://github.com/s-hirano-ist/s-private/commit/644eb0bbdde9a222a3af24367fed7e507cbfefce))


### バグ修正

* 🐛 change 403 to 401 for precise ([eb38c51](https://github.com/s-hirano-ist/s-private/commit/eb38c51c72e4f32dbf7b8b5d57a8bcf2a3d6cf89))
* 🐛 security issue on root page ([c2a22cb](https://github.com/s-hirano-ist/s-private/commit/c2a22cb2ecaf4914defe8d0590f93b5df6126ccf))


### ビルドプロセスまたは補助ツールの変更

* 🤖 change webmanifest to ts file ([d1c2997](https://github.com/s-hirano-ist/s-private/commit/d1c299704196b3c3acc0f1fcfe6325223a042649))
* 🤖 renovate github actions all in one place ([3504a58](https://github.com/s-hirano-ist/s-private/commit/3504a58ebc3d1798a5fa2342a8023be5448a238a))
* **deps:** update actions/cache digest to 6849a64 ([0ca3c74](https://github.com/s-hirano-ist/s-private/commit/0ca3c748f1f8175eac192019d06beeed47535c82))
* **deps:** update actions/checkout digest to 11bd719 ([60b21a0](https://github.com/s-hirano-ist/s-private/commit/60b21a0484e77346f9a1b9b81e5882fd71ceb964))
* **deps:** update actions/setup-node digest to 39370e3 ([01b5297](https://github.com/s-hirano-ist/s-private/commit/01b529760c2569c1acdc723232a5e44a1c21ca4b))

### [1.6.2](https://github.com/s-hirano-ist/s-private/compare/v1.6.1...v1.6.2) (2024-10-27)

### [1.6.1](https://github.com/s-hirano-ist/s-private/compare/v1.6.0...v1.6.1) (2024-10-27)


### ビルドプロセスまたは補助ツールの変更

* 🤖 add docker hub option ([79d72d6](https://github.com/s-hirano-ist/s-private/commit/79d72d677a2a8511e066477f626cdd120da70c14))
* **deps:** update dependency @chromatic-com/storybook to v3 ([4bfc171](https://github.com/s-hirano-ist/s-private/commit/4bfc17124b25128ace019c17909e9fe7f871938d))
* **deps:** update minor ([2dad6de](https://github.com/s-hirano-ist/s-private/commit/2dad6dece37b5d1d329b532658f70f6ffb5db735))


### 新機能

* 🎸 add docker push command for db and storybook ([564b3ef](https://github.com/s-hirano-ist/s-private/commit/564b3ef5bd4f1ae5bb8f8b7453876d18f8695b99))


### ドキュメント

* ✏️ update description of docker hub ([5c758a7](https://github.com/s-hirano-ist/s-private/commit/5c758a72eeb4f3a824714d75d2e0fd731ce2fc75))
* ✏️ update prod description of README ([4fc19cb](https://github.com/s-hirano-ist/s-private/commit/4fc19cba40441e9d1ab14c987cbe84709a980b24))


### バグ修正

* 🐛 bcryptjs error ([aec7843](https://github.com/s-hirano-ist/s-private/commit/aec7843b451b339ab495535038238153a3216adc)), closes [#508](https://github.com/s-hirano-ist/s-private/issues/508)


### リファクタリング

* 💡 add comments to refactor docker hub push ([10a6022](https://github.com/s-hirano-ist/s-private/commit/10a6022a4d342ec30a8745a95b1318457d5cbdb8))
* 💡 add todo on health check ([e953d3a](https://github.com/s-hirano-ist/s-private/commit/e953d3a0a044f3f804dacc390b0f2b63ef3190da))
* 💡 delete docker compose for s-tools ([ab758e8](https://github.com/s-hirano-ist/s-private/commit/ab758e8443fb87742cd6f9ee9ff8175257a0b7e2))
* 💡 docker network and profile ([2b4864c](https://github.com/s-hirano-ist/s-private/commit/2b4864c196f5442619269a2dde08ee032b773af5))

## [1.6.0](https://github.com/s-hirano-ist/s-private/compare/v1.5.0...v1.6.0) (2024-10-25)


### リファクタリング

* 💡 add comments on window.reload ([9a8a712](https://github.com/s-hirano-ist/s-private/commit/9a8a7127209161353c7ddfa1c1c8787d50a12eb9))
* 💡 smartphone padding ([5c36889](https://github.com/s-hirano-ist/s-private/commit/5c368893d10f6935e6073e0825c10e154ee1c8dc)), closes [#526](https://github.com/s-hirano-ist/s-private/issues/526)

## [1.5.0](https://github.com/s-hirano-ist/s-private/compare/v1.4.0...v1.5.0) (2024-10-23)


### ドキュメント

* ✏️ update license ([0e935e4](https://github.com/s-hirano-ist/s-private/commit/0e935e456ea57c817a1768f4d0a7f8365799ff7d))
* ✏️ update README ([a729a33](https://github.com/s-hirano-ist/s-private/commit/a729a33d5c5f37479884abd8413767f47ff00487))


### ビルドプロセスまたは補助ツールの変更

* 🤖 delete scripts for dump ([b5b3c26](https://github.com/s-hirano-ist/s-private/commit/b5b3c26d066c03de1021b49d676b4b397c71846c))
* 🤖 downgrade vaul ([9a125d5](https://github.com/s-hirano-ist/s-private/commit/9a125d53682c9f89f969413bee04e216c9c206cf))
* 🤖 separate storybook from prod env ([3a1dc2e](https://github.com/s-hirano-ist/s-private/commit/3a1dc2e17c523c8f91beaf950d5129e0bd6cec73))
* **deps:** update patch ([cb8ce8f](https://github.com/s-hirano-ist/s-private/commit/cb8ce8f457b4c4e60b4ec9b1dc21c5ff5bba711b))


### バグ修正

* 🐛 add more envs to compose.yaml ([4d3f503](https://github.com/s-hirano-ist/s-private/commit/4d3f50369816c7c011be022f3a950b65448ecf8b))
* 🐛 change router.replace with window.reload ([c2aa6a1](https://github.com/s-hirano-ist/s-private/commit/c2aa6a1cdb2d83ba95370f5512d0d3ac685f16b4))
* 🐛 router.reload ([6bbfc0b](https://github.com/s-hirano-ist/s-private/commit/6bbfc0b68e17f81aca1f700996e346858b67b15a))
* 🐛 tsconfig to ignore fetch-contents.ts ([2222e77](https://github.com/s-hirano-ist/s-private/commit/2222e77c7141d84bea2e2458b364a38c477cf6de))


### リファクタリング

* 💡 add more to dockerignore ([3ff0a2e](https://github.com/s-hirano-ist/s-private/commit/3ff0a2ea171d778b88d80918a6ac33e9ec5f6044))
* 💡 add security and operation to dockerfile ([454258a](https://github.com/s-hirano-ist/s-private/commit/454258afbd6795ede494abce8ef1b755350775fc))
* 💡 dockerfile ([22ca854](https://github.com/s-hirano-ist/s-private/commit/22ca8541b316f83a03666cf15227cb77a53b5b68))
* 💡 library licenses ([9d34cdb](https://github.com/s-hirano-ist/s-private/commit/9d34cdbc1b5a06984c42f1c99cfa4faa52db372c))

## [1.4.0](https://github.com/s-hirano-ist/s-private/compare/v1.3.0...v1.4.0) (2024-10-22)


### CI関連

* 🎡 update github actions build ([8e1b88d](https://github.com/s-hirano-ist/s-private/commit/8e1b88d879df629ebf1871a4f4e6a9a8c84e3864))


### テストの追加・修正

* 💍 delete test of sleep ([3fa363c](https://github.com/s-hirano-ist/s-private/commit/3fa363c627d8bfd72c4c70b0dc5f983214a8ae95))
* 💍 fix test for sleep function ([113413f](https://github.com/s-hirano-ist/s-private/commit/113413f8a756852aae152d26dce9cce3156d7500))
* 💍 fix tests ([642b980](https://github.com/s-hirano-ist/s-private/commit/642b9804375e02461e1345d11998d978e93cbd5f))


### リファクタリング

* 💡 add auth to server side actions ([61351c1](https://github.com/s-hirano-ist/s-private/commit/61351c1faf2c3745af2152636772313aa7beb84c)), closes [#286](https://github.com/s-hirano-ist/s-private/issues/286)
* 💡 add comments ([dc2ce4a](https://github.com/s-hirano-ist/s-private/commit/dc2ce4aa1b0890c4cbecad7cd8705184894d7b2f))
* 💡 add csp ([3d84086](https://github.com/s-hirano-ist/s-private/commit/3d84086891bc8e7981e4c9fe2b285706ce4065b4))
* 💡 add custom error classes ([f301b7e](https://github.com/s-hirano-ist/s-private/commit/f301b7eca71d4c5e120851d3685ace01ac8e3138))
* 💡 add jsdom to dependencies ([88f183e](https://github.com/s-hirano-ist/s-private/commit/88f183e2744c504a238130dfa3fd6107ba4ca7b9))
* 💡 add more headers for security ([a28966b](https://github.com/s-hirano-ist/s-private/commit/a28966bc142cb7cc3bd09e2ff29f212dc4694285))
* 💡 add no nonce on csp ([afc5d2a](https://github.com/s-hirano-ist/s-private/commit/afc5d2af2e5d67b2da539cf07d365cbe07e5e2db))
* 💡 add props type for component functions ([03da29b](https://github.com/s-hirano-ist/s-private/commit/03da29bf644ac3f80cd94e3551253f7291a65ce0))
* 💡 add trim to schema ([94318d4](https://github.com/s-hirano-ist/s-private/commit/94318d4e939e6d9c9b40ff817544ad5ca12f178f))
* 💡 add use client ([67a686e](https://github.com/s-hirano-ist/s-private/commit/67a686e74664050848e0c4234ded977766cdfb6f))
* 💡 add use server ([e66c4d5](https://github.com/s-hirano-ist/s-private/commit/e66c4d5aa6cc4b2d405a069fce0ba1651dc68ca9))
* 💡 add user table ([dbdf275](https://github.com/s-hirano-ist/s-private/commit/dbdf2757d1822496f8ffbf21f7903f9d183f82c9))
* 💡 change blog and mypage to news and contents ([011471f](https://github.com/s-hirano-ist/s-private/commit/011471fe2104d6240e300ce2820292a014294a2b))
* 💡 change dir for news-columns ([ed3e446](https://github.com/s-hirano-ist/s-private/commit/ed3e4460971d22b7400806aec74c645a2aa0d112))
* 💡 change dirs ([38f691c](https://github.com/s-hirano-ist/s-private/commit/38f691c1cad245840fa7b31e88b43fd12cccb092))
* 💡 change loading to skeleton ([25bb95f](https://github.com/s-hirano-ist/s-private/commit/25bb95f0dac21d9a704b22afa055cd437894f929))
* 💡 change name of error handling ([0310be0](https://github.com/s-hirano-ist/s-private/commit/0310be0713c46381c67f87187ee11c4e05cda75d))
* 💡 change submit to update-status ([8954ebb](https://github.com/s-hirano-ist/s-private/commit/8954ebbcb6374857ab5d76474e078e041da6bf0c))
* 💡 change var name of state to response ([0a498ff](https://github.com/s-hirano-ist/s-private/commit/0a498ff5cabf89c2c52708260e78ec3c951b310f))
* 💡 class name order ([58ce28e](https://github.com/s-hirano-ist/s-private/commit/58ce28e39686c1fdee870faacf51b8c7f9c8bd30))
* 💡 contents pages ([870729e](https://github.com/s-hirano-ist/s-private/commit/870729e6194261e495d1ee4d5512a95286f1e020))
* 💡 delete "*" from line notify ([bd10a36](https://github.com/s-hirano-ist/s-private/commit/bd10a36a7a0573f994594368acf4ba65bd244630))
* 💡 delete dangerously set inner html ([287f83c](https://github.com/s-hirano-ist/s-private/commit/287f83cf12960ead80bbdfe27976fe7874770d16))
* 💡 delete email ([8e0d0ed](https://github.com/s-hirano-ist/s-private/commit/8e0d0edde0cef6f863491fd727ebb3bde2b8947e))
* 💡 delete unused api routes ([19f8f10](https://github.com/s-hirano-ist/s-private/commit/19f8f106bb62b02191768625d5ba1eaf4e626f8c))
* 💡 delete unused codes ([8788a1b](https://github.com/s-hirano-ist/s-private/commit/8788a1bc493bde924ed29f934f397db892c26a42))
* 💡 delete unused functions ([800dffe](https://github.com/s-hirano-ist/s-private/commit/800dffe79b4d2072bfbb8d021bd6fef0bbd4eaf1))
* 💡 delete unused functions ([eb36482](https://github.com/s-hirano-ist/s-private/commit/eb364826feb2e69144f7cc696ff9dd832c69ad2e))
* 💡 delete unused imports ([cf8cc14](https://github.com/s-hirano-ist/s-private/commit/cf8cc14d96e249de8af3b8246239674c9d4290b4))
* 💡 delete userId from props ([28bd7a4](https://github.com/s-hirano-ist/s-private/commit/28bd7a468c11563144cc68cbde5fa5bf3bde823a))
* 💡 dirs ([b4b0a64](https://github.com/s-hirano-ist/s-private/commit/b4b0a64ea764437d71e88ba3230dee972d502066))
* 💡 dirs ([01af8f6](https://github.com/s-hirano-ist/s-private/commit/01af8f60f93fe37c41da4e8679f863ed078d27f1)), closes [#248](https://github.com/s-hirano-ist/s-private/issues/248)
* 💡 dirs and pages ([7eb8f2a](https://github.com/s-hirano-ist/s-private/commit/7eb8f2aa32b30a2384cba97ec15fcf930ff30bcf))
* 💡 do not allow javascript on href ([304a368](https://github.com/s-hirano-ist/s-private/commit/304a368134cb3dd76777ba97448dee331f4df56e))
* 💡 docker settings ([af39a04](https://github.com/s-hirano-ist/s-private/commit/af39a04c32bec87d7a4c19ea673725cb05ac28cb))
* 💡 drawer props ([4ec3801](https://github.com/s-hirano-ist/s-private/commit/4ec3801a9a68feba7eccb71e2c5b01f7bb5e207e))
* 💡 dump and submit pages ([66a0fbf](https://github.com/s-hirano-ist/s-private/commit/66a0fbfd917f5f23a020c6432b57c6d99e28750e))
* 💡 dump components ([c1bc653](https://github.com/s-hirano-ist/s-private/commit/c1bc65358bda9c9133288a9d0c66b1d23bc80993))
* 💡 env for prod and local ([e9c1fc6](https://github.com/s-hirano-ist/s-private/commit/e9c1fc63aeba9bce2895e1ac9d4f82438e7b866f)), closes [#371](https://github.com/s-hirano-ist/s-private/issues/371)
* 💡 error handling ([83f080f](https://github.com/s-hirano-ist/s-private/commit/83f080f4b6b30baffbf673f88c83182107634ea2))
* 💡 fetch apis ([b1e1128](https://github.com/s-hirano-ist/s-private/commit/b1e11286c31506716c7ddfc3f5b66acf5842776d))
* 💡 fetch xxx at prisma ([af529f9](https://github.com/s-hirano-ist/s-private/commit/af529f950836a3cffdba69e7e120a968bd11ca73))
* 💡 fetches ([5bcc533](https://github.com/s-hirano-ist/s-private/commit/5bcc533dd39f09a5885a366e0f78f364f2ca722b))
* 💡 file names ([a700b67](https://github.com/s-hirano-ist/s-private/commit/a700b67d7f88f468261b675ab00dfcbe5f5dd449))
* 💡 fix biome ([9b2f911](https://github.com/s-hirano-ist/s-private/commit/9b2f911341b99fcc87ca5991406be9525b3863a7))
* 💡 fix lint ([f8edb4f](https://github.com/s-hirano-ist/s-private/commit/f8edb4fd8b4e23ec54620f78b13ed080d67492d2))
* 💡 line message api ([a65dcce](https://github.com/s-hirano-ist/s-private/commit/a65dccef0cc064fa2cd014f04475f4e31379dd68))
* 💡 line send message ([5dcd752](https://github.com/s-hirano-ist/s-private/commit/5dcd7520e49762c2244cd6e73b1649a69a5ee330))
* 💡 message for error message on unauthorized ([1d1694e](https://github.com/s-hirano-ist/s-private/commit/1d1694e4e61c16495259cd8e662e47d5448e96db))
* 💡 metadata ([35ae512](https://github.com/s-hirano-ist/s-private/commit/35ae512664dbe581a901a31f00212567daee9b94))
* 💡 move contents to one dir for clean dir structure ([2819033](https://github.com/s-hirano-ist/s-private/commit/281903342bf404496c171e0f938ad39b887331af))
* 💡 move dump to dumper/dump ([300089c](https://github.com/s-hirano-ist/s-private/commit/300089c06dac464922e86fbdffb35cf192e2a437))
* 💡 networks ([df6a812](https://github.com/s-hirano-ist/s-private/commit/df6a812de22a3a38a2a2a5b7841cfb836a30d210))
* 💡 remove auth-core ([51c469f](https://github.com/s-hirano-ist/s-private/commit/51c469f18c691daed72eb4cf6e3af8d11f8f4d05))
* 💡 revert storybook build output ([e54ffcb](https://github.com/s-hirano-ist/s-private/commit/e54ffcba7a960f4035355c04e01ae6669030213a))
* 💡 sanitize href script ([e11c67e](https://github.com/s-hirano-ist/s-private/commit/e11c67e4943400ece1308594277b554498617dc3))
* 💡 script files ([81b533a](https://github.com/s-hirano-ist/s-private/commit/81b533aba5def37cdae9b92ba87350d252f3880f))
* 💡 sentry ([b724dfe](https://github.com/s-hirano-ist/s-private/commit/b724dfe0ad2a687310d8f5b89abb9de4e248ddb1))
* 💡 shadcn ui ([6e36359](https://github.com/s-hirano-ist/s-private/commit/6e3635905329015a091562ca9701bc11bb47605e))
* 💡 small changes ([714af1a](https://github.com/s-hirano-ist/s-private/commit/714af1a7d425c249a76d7342583bb0c7de4616e5))
* 💡 small factors ([931f84f](https://github.com/s-hirano-ist/s-private/commit/931f84fd5b96e9bd96c0962c2faf2265e6b4b63e))
* 💡 tailwind and use server ([37e0207](https://github.com/s-hirano-ist/s-private/commit/37e02078588be796a9b64504821603012621bdeb))
* 💡 throw error instead of returning non url ([1b648f0](https://github.com/s-hirano-ist/s-private/commit/1b648f02b2f1efff30b9b47e44da9662ef1ce7d6))
* 💡 throw errors ([da437dc](https://github.com/s-hirano-ist/s-private/commit/da437dc7599633067a835ef395d0a12bb78b86b4))
* 💡 unify thwow error func ([ea89589](https://github.com/s-hirano-ist/s-private/commit/ea89589aa0ca52f7aaf92ea8eaeef999d4d2dc86))
* 💡 update docker compose file ([6143288](https://github.com/s-hirano-ist/s-private/commit/6143288487e613c983d11962f74807c48bbde88d))


### ビルドプロセスまたは補助ツールの変更

* 🤖 add config for middleware ([0cae83d](https://github.com/s-hirano-ist/s-private/commit/0cae83d6045c5ef0b9c49c362750d5ffbd95ae9f))
* 🤖 add docker compose ([6db5198](https://github.com/s-hirano-ist/s-private/commit/6db5198b4619dee70d6a8482b348bd10ac1406b9))
* 🤖 add docker compose for storybook hosts ([464f5d2](https://github.com/s-hirano-ist/s-private/commit/464f5d2e2be01fc8a0803d9210c3f0833d65ecf8))
* 🤖 add license checker best practice ([dce5d17](https://github.com/s-hirano-ist/s-private/commit/dce5d176e485a436f3af63a75e06b27e89fad23a))
* 🤖 add renovate checker ([06a9c25](https://github.com/s-hirano-ist/s-private/commit/06a9c25fadbc036f32b090e2c8e83240452f41a3))
* 🤖 add scope to db ([0ca685a](https://github.com/s-hirano-ist/s-private/commit/0ca685a6d7b3fa6255994ab4291c5a30c8d21c38))
* 🤖 add sentry ([e256195](https://github.com/s-hirano-ist/s-private/commit/e2561951c51e911521d07e61cbcef680f915f689))
* 🤖 add storybook ci ([1c317a2](https://github.com/s-hirano-ist/s-private/commit/1c317a27ca20f556fc9eff8fc1d726ea40a1596c))
* 🤖 add storybook settings ([1c9ba27](https://github.com/s-hirano-ist/s-private/commit/1c9ba279f533878a6af7d1e699a7d0ac6c1857e8))
* 🤖 add storybook static dirs ([08f042d](https://github.com/s-hirano-ist/s-private/commit/08f042d93e427365d175947268227eeee9ad45eb))
* 🤖 change .env.local to .env ([55fcb62](https://github.com/s-hirano-ist/s-private/commit/55fcb6277bdee1732f075e78835069fc7f91a27a))
* 🤖 changelog config refactor ([869d8a7](https://github.com/s-hirano-ist/s-private/commit/869d8a75c51eeb54d3d78153c664973031aef4ed))
* 🤖 delete prisma from dev dependencies ([7522917](https://github.com/s-hirano-ist/s-private/commit/752291753ab360c6dd51b5b9068daf756971f600))
* 🤖 delete unique on profile name ([74ed802](https://github.com/s-hirano-ist/s-private/commit/74ed802c57534dc27c29b6530f75de13876d840a))
* 🤖 docker compose refactor ([18dfb93](https://github.com/s-hirano-ist/s-private/commit/18dfb93402b3a0daa7672f5d7c0f53d2d3bb9c83))
* 🤖 downgrade vaul for test crash ([6e014ba](https://github.com/s-hirano-ist/s-private/commit/6e014badeab82df354f741059c36aed7e1044b15))
* 🤖 fix scripts for dump to github ([c28146c](https://github.com/s-hirano-ist/s-private/commit/c28146ca3c17eb275a47a97ac395f6592ca83c56))
* 🤖 fixes on build ([251cb75](https://github.com/s-hirano-ist/s-private/commit/251cb751228a9494e3fbf57c8e028f1fb7ae10e6))
* 🤖 format json5 and update ([3e45c67](https://github.com/s-hirano-ist/s-private/commit/3e45c67aadcb4ab4594f3f43c11650e63aab82c6))
* 🤖 introduce audit ([43c9a65](https://github.com/s-hirano-ist/s-private/commit/43c9a65245587151f00c47f51a873d20fad6c79b))
* 🤖 merge user verified to role ([19a140b](https://github.com/s-hirano-ist/s-private/commit/19a140b93016c4af0f36a50f56b651358f0ae1c1))
* 🤖 refactor env names ([59471fb](https://github.com/s-hirano-ist/s-private/commit/59471fbbf1c79aa00e29a828e9eaabc3fc7e0031)), closes [#436](https://github.com/s-hirano-ist/s-private/issues/436)
* 🤖 refactor seed data ([18994f8](https://github.com/s-hirano-ist/s-private/commit/18994f8505f99e8246e82edc834c1eb949f2912e))
* 🤖 revert postgresql from v17 to v15 ([c4a7e9f](https://github.com/s-hirano-ist/s-private/commit/c4a7e9f998b6a86a232ce27680c66cfb52a97b4f))
* 🤖 small settings from mypage ([91f7ccd](https://github.com/s-hirano-ist/s-private/commit/91f7ccde09b56696f04269a15ce2fe7bc80ff4a0))
* 🤖 update docker for scripts ([0c6b5c1](https://github.com/s-hirano-ist/s-private/commit/0c6b5c1522f291eb9f1274a573e9a668676d3197))
* 🤖 update eslint ([75da1c4](https://github.com/s-hirano-ist/s-private/commit/75da1c4b001f40f1968840b428c2ad2607d86729))
* 🤖 update license checker ([534896b](https://github.com/s-hirano-ist/s-private/commit/534896bf0550e80340554082475809c1dfa4c1fc))
* 🤖 update renovate for biome ([deef494](https://github.com/s-hirano-ist/s-private/commit/deef49482d2ec0fa65a57eb8e45989b12f5369ac))
* change webmanifest theme color ([e3d4668](https://github.com/s-hirano-ist/s-private/commit/e3d4668dd71fc81a70a3296cbf29a0c522139617))
* **deps:** lock file maintenance ([d63310a](https://github.com/s-hirano-ist/s-private/commit/d63310a2738d6481a4cc489c0c81e71422093b10))
* **deps:** lock file maintenance ([994e364](https://github.com/s-hirano-ist/s-private/commit/994e364d161f64e449b5392506d163392c8ad711))
* **deps:** lock file maintenance ([624e97a](https://github.com/s-hirano-ist/s-private/commit/624e97ab88faab5b8ccc886ac72ac9aad95d06d9))
* **deps:** pin dependencies ([686fcb0](https://github.com/s-hirano-ist/s-private/commit/686fcb05b8ba31c268245fe5cb8c3b6d7519af13))
* **deps:** update actions/cache digest to 3624ceb ([06f8ae4](https://github.com/s-hirano-ist/s-private/commit/06f8ae496655af1edf3a0260c34545df541181b5))
* **deps:** update actions/checkout digest to eef6144 ([d3f574e](https://github.com/s-hirano-ist/s-private/commit/d3f574e73307bc0c93409e533fdc93d5d7ed17f1))
* **deps:** update davelosert/vitest-coverage-report-action digest to 7727b02 ([444c6ba](https://github.com/s-hirano-ist/s-private/commit/444c6ba5f062aff012c126512c551694c2dda019))
* **deps:** update dependency @chromatic-com/storybook to v2 ([21f8ff2](https://github.com/s-hirano-ist/s-private/commit/21f8ff2312d9aefce52e9e9ae17974a4ac0592a6))
* **deps:** update dependency jsdom to v25 ([2f70b54](https://github.com/s-hirano-ist/s-private/commit/2f70b545c467e70ffb58c557604e295d7c672269))
* **deps:** update dependency ubuntu to v24 ([dc4529c](https://github.com/s-hirano-ist/s-private/commit/dc4529c7695f2ed2c93d24d75bf13b68992053f4))
* **deps:** update httpd:2.4.62 docker digest to 7204bce ([3955673](https://github.com/s-hirano-ist/s-private/commit/3955673c6af61eb38708b80dc1f2b5b29dc120ca))
* **deps:** update httpd:2.4.62 docker digest to bbea290 ([c977452](https://github.com/s-hirano-ist/s-private/commit/c977452e31c411cceb648fccfc17aa3adef41763))
* **deps:** update minor ([1834e97](https://github.com/s-hirano-ist/s-private/commit/1834e97e4920a918f7514fa46bc6032ed8ccb287))
* **deps:** update minor ([16cc42e](https://github.com/s-hirano-ist/s-private/commit/16cc42ea58b739c4d5f8a0d2b55d39f9ff079e21))
* **deps:** update minor ([7652e34](https://github.com/s-hirano-ist/s-private/commit/7652e34bbb59b420523319654dc1d75d0171d878))
* **deps:** update minor ([915d0ac](https://github.com/s-hirano-ist/s-private/commit/915d0ac8645b01a0affe608070184d380078429c))
* **deps:** update minor ([e5f9f65](https://github.com/s-hirano-ist/s-private/commit/e5f9f658f88343e4b57bef445e6d06424a99a28c))
* **deps:** update minor ([31d15df](https://github.com/s-hirano-ist/s-private/commit/31d15dfa9592ce16f9001a787d5f356890a21f15))
* **deps:** update minor ([9d8dfeb](https://github.com/s-hirano-ist/s-private/commit/9d8dfebe8eaf3aaef9300bbf333b3593482209b7))
* **deps:** update minor ([39d2314](https://github.com/s-hirano-ist/s-private/commit/39d23149e545d98a9d3d641b80a6ffc5fdad3173))
* **deps:** update minor ([311650b](https://github.com/s-hirano-ist/s-private/commit/311650b9e2dbda91ef9fd77656e1d721fd68e399))
* **deps:** update node docker tag to v20.17.0 ([161a19b](https://github.com/s-hirano-ist/s-private/commit/161a19b2ba921babbb9f03fa9ad17606a2a5ffb7))
* **deps:** update node.js to v20.18.0 ([a1b691d](https://github.com/s-hirano-ist/s-private/commit/a1b691da92d8bc78c0ee35d5e4c7b751577a5e4e))
* **deps:** update patch ([8a5ade6](https://github.com/s-hirano-ist/s-private/commit/8a5ade6702a0a50f86361b3ab43c379282b36c0d))
* **deps:** update patch ([2788e97](https://github.com/s-hirano-ist/s-private/commit/2788e97a8cd54985ebfd727429854835be7047b3))
* **deps:** update patch ([762fb09](https://github.com/s-hirano-ist/s-private/commit/762fb0915d991ca1c3863cc18740a00a6cc4bf66))
* **deps:** update peter-evans/create-pull-request action to v7 ([0f8625d](https://github.com/s-hirano-ist/s-private/commit/0f8625de3ce652125993226e0dada09090b50742))
* **deps:** update pnpm to v9.10.0 ([a129d62](https://github.com/s-hirano-ist/s-private/commit/a129d626c12ea1073dd720954893019a2e939f52))
* **deps:** update pnpm to v9.11.0 ([380f54d](https://github.com/s-hirano-ist/s-private/commit/380f54dc2e425193c4cf2cc2723e15d0a1767734))
* **deps:** update pnpm to v9.12.0 ([888b81a](https://github.com/s-hirano-ist/s-private/commit/888b81a538a284de48e351b1e48ff30eba89cd01))
* **deps:** update pnpm to v9.12.1 ([1ee24a5](https://github.com/s-hirano-ist/s-private/commit/1ee24a54539b92b649056489582861eefd8dc1c2))
* **deps:** update pnpm to v9.12.2 ([a9f0eb3](https://github.com/s-hirano-ist/s-private/commit/a9f0eb3fdb77ce145d4fad4fcd2d625631a9cd2a))
* **deps:** update pnpm to v9.6.0 ([5c1f677](https://github.com/s-hirano-ist/s-private/commit/5c1f6779644ed157e3ea71e22ebe6ee4aa56b8be))
* **deps:** update pnpm to v9.7.1 ([9b82419](https://github.com/s-hirano-ist/s-private/commit/9b82419698795e607731f6a7efe1d2af4b4c5ba2))
* **deps:** update pnpm to v9.8.0 ([e010a40](https://github.com/s-hirano-ist/s-private/commit/e010a404d451af53b87f0380bde1f414181f2bd4))
* **deps:** update pnpm to v9.9.0 ([c76df33](https://github.com/s-hirano-ist/s-private/commit/c76df3335c550b8e340e792115186d1d5a136120))
* **deps:** update postgres docker tag to v17 ([3e8d842](https://github.com/s-hirano-ist/s-private/commit/3e8d84253cf1741fe65e9a9581d37e110dc6352a))


### 新機能

* 🎸 add auth for books and notes ([e24b3da](https://github.com/s-hirano-ist/s-private/commit/e24b3da672043f467935c8af0159f7280c8aa259))
* 🎸 add auth for dump pages ([bab0b4d](https://github.com/s-hirano-ist/s-private/commit/bab0b4db66992c4f4fff46cb6b21382bb16e2490))
* 🎸 add books and notes ([20de5a0](https://github.com/s-hirano-ist/s-private/commit/20de5a0c51ea68a9a91deb6d2ad511e09e97df7d))
* 🎸 add csp alert which does not work ([0d40702](https://github.com/s-hirano-ist/s-private/commit/0d40702fe4558e641468eae0635eea14af468968))
* 🎸 add jwt and session exp time ([baf86b1](https://github.com/s-hirano-ist/s-private/commit/baf86b1b770e2a6319e6e76c7e21a9e4dd2805f1))
* 🎸 add login history ([d9027bb](https://github.com/s-hirano-ist/s-private/commit/d9027bbc2ed4d0bec9dbbc6e16dce57e007ce95d))
* 🎸 add main page ([8831f1d](https://github.com/s-hirano-ist/s-private/commit/8831f1da199b509132c6e4bf1d6effb28846a66b))
* 🎸 add modal for edit dialog ([8cd4a47](https://github.com/s-hirano-ist/s-private/commit/8cd4a4788fd692204bba3d9d7e8e81a9a4ed6f95))
* 🎸 add more util urls ([2c56a5c](https://github.com/s-hirano-ist/s-private/commit/2c56a5ce68fa25cbcdd106d78c516c1170fdd759))
* 🎸 add normal password auth ([69643f9](https://github.com/s-hirano-ist/s-private/commit/69643f929600f8f6956f219e62210d023e2b52da))
* 🎸 add notes pages ([a58e84f](https://github.com/s-hirano-ist/s-private/commit/a58e84fb110ba0a8f4e50ee8cedefd1facecb72f))
* 🎸 add pages ([cc1213d](https://github.com/s-hirano-ist/s-private/commit/cc1213d26f17760c8a14f3b8c29f15cc81265874))
* 🎸 add password show button ([22be470](https://github.com/s-hirano-ist/s-private/commit/22be470f63b68667dfe2cec117a3561fe01f324c))
* 🎸 add portfolio page on main ([ecc5a37](https://github.com/s-hirano-ist/s-private/commit/ecc5a37ba015a5fe27b2af960c7cac4e412c4f23))
* 🎸 add prisma settings ([76ad1d2](https://github.com/s-hirano-ist/s-private/commit/76ad1d2e4c79a3d24bd55d25a8ae2325854cc2a0))
* 🎸 add profile ([5c0a38f](https://github.com/s-hirano-ist/s-private/commit/5c0a38fcc109a8c26e6ea58f1798e5245dba408f))
* 🎸 add profile page ([36ccdf3](https://github.com/s-hirano-ist/s-private/commit/36ccdf3480bc1640bfbfc622881a095eaaa94b9f))
* 🎸 add profile page ([4d898b0](https://github.com/s-hirano-ist/s-private/commit/4d898b09ff26c9a0f45210b9b3a501f62e31e1ea))
* 🎸 add profile update page ([cf9f1db](https://github.com/s-hirano-ist/s-private/commit/cf9f1db22b46b796e54e33a654d017538039eb7e))
* 🎸 add reload button ([f6a48bc](https://github.com/s-hirano-ist/s-private/commit/f6a48bc421162c6c0e9969bed8d2a16da0bf76b9)), closes [#284](https://github.com/s-hirano-ist/s-private/issues/284)
* 🎸 add revalidate path ([237c5eb](https://github.com/s-hirano-ist/s-private/commit/237c5ebd40cfa384713d7824f270a65e7cd51321))
* 🎸 add storybook dockerfile ([23ba62d](https://github.com/s-hirano-ist/s-private/commit/23ba62d93ef73824e75170075ed6b7a5096352b4))
* 🎸 add submodule ([1846181](https://github.com/s-hirano-ist/s-private/commit/1846181644aa973b70fac0c1221ee77e39f05b7d))
* 🎸 add user card ([1ac37cf](https://github.com/s-hirano-ist/s-private/commit/1ac37cf4765d8a657b1b23ed6c6c9acc31dbc5bf))
* 🎸 add user table and auth table ([5d045f1](https://github.com/s-hirano-ist/s-private/commit/5d045f11c03a13e37f4c8bea732fd9d17040a8a3))
* 🎸 change grad direction ([6658839](https://github.com/s-hirano-ist/s-private/commit/66588390ba3c25a072f3ce1bb2d32edc7d480aa2)), closes [#228](https://github.com/s-hirano-ist/s-private/issues/228)
* 🎸 hash password for more security ([9a19f06](https://github.com/s-hirano-ist/s-private/commit/9a19f06fbf25387c9982f528f520e79daf65c6d2))
* 🎸 small fixes on pages ([c5d8570](https://github.com/s-hirano-ist/s-private/commit/c5d8570a235664bf53fcd054e719ecc9db6d9c09))
* 🎸 update contents ([7e1ba17](https://github.com/s-hirano-ist/s-private/commit/7e1ba17edb00509016fdc72ff44f93f059e565dc))


### ドキュメント

* ✏️ add env.sample description ([8f1efba](https://github.com/s-hirano-ist/s-private/commit/8f1efbaa9c0864d2617102c699915c3e6b4a760b))
* ✏️ update README ([c72bc2c](https://github.com/s-hirano-ist/s-private/commit/c72bc2c766c69ae085c6e7c09873e9a421eb0e35))
* ✏️ update README ([1308d04](https://github.com/s-hirano-ist/s-private/commit/1308d0408b72e6557aee5dbbf576b7641e1993b6))
* ✏️ update README ([272999c](https://github.com/s-hirano-ist/s-private/commit/272999cfec44a7d64310895e8613c0bb0d13435d))
* ✏️ update README of security ([1e2bfa5](https://github.com/s-hirano-ist/s-private/commit/1e2bfa5647335b759ceffab25bc5903ebcdbc8f6))


### バグ修正

* 🐛 404 error on books and notes ([fe0ab2d](https://github.com/s-hirano-ist/s-private/commit/fe0ab2dee3cc84a37caf69abaa088d222edb52e3)), closes [#259](https://github.com/s-hirano-ist/s-private/issues/259)
* 🐛 500 error on generate static params ([f8c8556](https://github.com/s-hirano-ist/s-private/commit/f8c8556f05e354d1d67d5b68e6a4e8efc97c7d85))
* 🐛 add autocomplete attribute ([fed5e18](https://github.com/s-hirano-ist/s-private/commit/fed5e18cd04be2564cdfb388d31d9530aed6bc60))
* 🐛 add href to header icon ([6c6d8af](https://github.com/s-hirano-ist/s-private/commit/6c6d8af7c7d409b6b2e765f5f19297133284b74b)), closes [#298](https://github.com/s-hirano-ist/s-private/issues/298)
* 🐛 add inputMode and type on Input ([d95eee8](https://github.com/s-hirano-ist/s-private/commit/d95eee807db45e60ff958011fbb18ae255875fef))
* 🐛 allow null on quote of mypage ([2abd56d](https://github.com/s-hirano-ist/s-private/commit/2abd56dd0253c11ea80d453df2abc26906d06a31))
* 🐛 biome migration ([8340706](https://github.com/s-hirano-ist/s-private/commit/8340706a55641eaa5b0a495715c52262c3e1dc2e))
* 🐛 bug on not clearing cache of sign in data ([1b6c36b](https://github.com/s-hirano-ist/s-private/commit/1b6c36bd594037678ad26ebc09beac518af08129))
* 🐛 bug on parallel routes ([f9496b1](https://github.com/s-hirano-ist/s-private/commit/f9496b1446ebc3b2f11368f8b3a4b07f99f5d3ad))
* 🐛 build ([9e615a0](https://github.com/s-hirano-ist/s-private/commit/9e615a0529c500dafe42ff02ae20347100e50ad4))
* 🐛 build script skip env validation ([70d125c](https://github.com/s-hirano-ist/s-private/commit/70d125cc02e73f2dcf13de2731fccef32a965fcf))
* 🐛 color of grad ([003a0c8](https://github.com/s-hirano-ist/s-private/commit/003a0c8cb2a1da75b0430ab0062eef3c7bee4494)), closes [#499](https://github.com/s-hirano-ist/s-private/issues/499)
* 🐛 console warnings on links and csss ([4cf7875](https://github.com/s-hirano-ist/s-private/commit/4cf787593fc5c17cd4fdbcefe9b70a9661723ed1))
* 🐛 delete inappropriate audit library ([704df36](https://github.com/s-hirano-ist/s-private/commit/704df364dc4af203e30817d6f06e744746ede71c))
* 🐛 delete storybook ci package json ([0b7f19d](https://github.com/s-hirano-ist/s-private/commit/0b7f19db06e7d1db4acdf31f3b8faff4b8c36c99))
* 🐛 disable dynamic params ([2f40db5](https://github.com/s-hirano-ist/s-private/commit/2f40db5ee88ba9c19159b7bbd6a869e0f942179e))
* 🐛 do not throw error to sentry on dev mode ([6af44da](https://github.com/s-hirano-ist/s-private/commit/6af44da92ddede3a09342f595d612ca9ccefdf56)), closes [#452](https://github.com/s-hirano-ist/s-private/issues/452)
* 🐛 fix renovate settings ([cb43637](https://github.com/s-hirano-ist/s-private/commit/cb43637b3df78ad3fa244426ee80bec30aaff7e4))
* 🐛 footer layout ([eb3227b](https://github.com/s-hirano-ist/s-private/commit/eb3227bac4d336c9f2f2628192e4741dea001d35)), closes [#309](https://github.com/s-hirano-ist/s-private/issues/309)
* 🐛 layout of public profile page ([c7402b2](https://github.com/s-hirano-ist/s-private/commit/c7402b20162444ff12d5e916eb701fbc40596156))
* 🐛 layout of typography classes ([c51b138](https://github.com/s-hirano-ist/s-private/commit/c51b13813849b5637e80744dee974ba3921570ce)), closes [#282](https://github.com/s-hirano-ist/s-private/issues/282)
* 🐛 links ([e9a2bff](https://github.com/s-hirano-ist/s-private/commit/e9a2bffc91a544fd5bc22bbcd5b43838485b7040))
* 🐛 metadata of main page ([eb3733c](https://github.com/s-hirano-ist/s-private/commit/eb3733c838ba61160585c2f5cdb696d79522ba6b))
* 🐛 path on docker script ([51538d3](https://github.com/s-hirano-ist/s-private/commit/51538d385d9de2fc0c95d07b106926e9f34f4cc5))
* 🐛 paths ([89fd092](https://github.com/s-hirano-ist/s-private/commit/89fd092356347882cc726924ceb754f34678f0a5))
* 🐛 permissions ([b0f12ff](https://github.com/s-hirano-ist/s-private/commit/b0f12ff5f558fd02a11ebd736e211870f13a7a14))
* 🐛 quote do not show on all ([95a1782](https://github.com/s-hirano-ist/s-private/commit/95a1782428c2a8942d48dd70d581f3d0ea645327))
* 🐛 revert changes to contents-preview href sanitization ([584a4ee](https://github.com/s-hirano-ist/s-private/commit/584a4eea9990ca0274ec29a02bf72abaa1d97708))
* 🐛 security issue due to  use server ([a0aa3ca](https://github.com/s-hirano-ist/s-private/commit/a0aa3ca4a2a00ece5d4debc0c4af0a0349532801))
* 🐛 sentry build error ([076b822](https://github.com/s-hirano-ist/s-private/commit/076b822d1964c76abe1abef5c9478bcb27b8156a))
* 🐛 sentry csp issues ([f27eebc](https://github.com/s-hirano-ist/s-private/commit/f27eebcfadf74d02c6470029d9e35ac933fd996a))
* 🐛 storybook header ([7cd8b84](https://github.com/s-hirano-ist/s-private/commit/7cd8b84a5ec2ccd9f5189153883b1df95a2cacf3)), closes [#308](https://github.com/s-hirano-ist/s-private/issues/308)
* 🐛 tests and refactor ([cc6552d](https://github.com/s-hirano-ist/s-private/commit/cc6552d0d24c1f73369b0be74d50e73cd6251b18))
* 🐛 type error ([a7e87f5](https://github.com/s-hirano-ist/s-private/commit/a7e87f5e30374cb789431cbfe6dc290847c58cfd))
* 🐛 types ([53ede5e](https://github.com/s-hirano-ist/s-private/commit/53ede5efe373019e214e9343ff2ac6df2d5566ed))
* 🐛 types ([756a565](https://github.com/s-hirano-ist/s-private/commit/756a565f477b68753928d300682da92ff8faa98c))
* 🐛 types ([e3ab0ef](https://github.com/s-hirano-ist/s-private/commit/e3ab0ef6c0d3a7749bee6a680f81eddc9fdb1602))
* 🐛 types ([79e1ff1](https://github.com/s-hirano-ist/s-private/commit/79e1ff15c353b9ca5e5902626ff21134c0f300e2))
* 🐛 types due to prisma migration ([702787f](https://github.com/s-hirano-ist/s-private/commit/702787f05f0dea907d0370362454b7268e3e8ef2))
* 🐛 unauthorized url ([f498374](https://github.com/s-hirano-ist/s-private/commit/f498374c9fea818a27248fd9afcf35dc856ef3a2))

## [1.3.0](https://github.com/s-hirano-ist/s-private/compare/v1.2.0...v1.3.0) (2024-07-21)


### 新機能

* 🎸 add auth ([958e958](https://github.com/s-hirano-ist/s-private/commit/958e958ed143f1b73eeeb0359516d0f29cd34c98))


### バグ修正

* 🐛 padding of header description ([f032c10](https://github.com/s-hirano-ist/s-private/commit/f032c100cb680d7419b602f55e3ddb5995570803))


### テストの追加・修正

* 💍 add more margin on test sleep function ([d09561d](https://github.com/s-hirano-ist/s-private/commit/d09561dbcb228cfdc871feec73808722e9fa12cb))


### ドキュメント

* ✏️ update readme ([941ac51](https://github.com/s-hirano-ist/s-private/commit/941ac5192e7b0393d9bad38732e824c0ae891679))


### リファクタリング

* 💡 add status code component ([e1f3566](https://github.com/s-hirano-ist/s-private/commit/e1f3566b5c602e772a919b111b9dc49d0f299ef1))
* 💡 change dump to s-admin ([54161f9](https://github.com/s-hirano-ist/s-private/commit/54161f9246a2a0f9951508bc380de75a89b54aa6))
* 💡 change name to s-admin ([6d15701](https://github.com/s-hirano-ist/s-private/commit/6d1570147653fc8dd721f0715848f17bee83bde7))
* 💡 padding and margin ([7bfe019](https://github.com/s-hirano-ist/s-private/commit/7bfe01920a716214583aa590c6d553c7e694f50c))
* 💡 status code checker ([e21062f](https://github.com/s-hirano-ist/s-private/commit/e21062fb4b926bee022fb573f261c3e475c21088))


### ビルドプロセスまたは補助ツールの変更

* 🤖 add mainfest ([afc8477](https://github.com/s-hirano-ist/s-private/commit/afc84773c229a1356e576e05e083ecf694056a2b))
* 🤖 change favicon ([37a7a65](https://github.com/s-hirano-ist/s-private/commit/37a7a655cb1b281b5c911730beec19c9a996c3dc))
* 🤖 change s-admin to s-private ([093183e](https://github.com/s-hirano-ist/s-private/commit/093183e11f1637ed46111dec8603658391ee7093))

## [1.2.0](https://github.com/s-hirano-ist/dump-to-github/compare/v1.1.0...v1.2.0) (2024-07-20)


### リファクタリング

* 💡 change snackbar message ([35ae4af](https://github.com/s-hirano-ist/dump-to-github/commit/35ae4af6fcefa18927a855435c84a6706bbb6d07))
* 💡 line message ([7203fae](https://github.com/s-hirano-ist/dump-to-github/commit/7203fae671185717b012ba222028c3b8d5f30b86))
* 💡 small fixes ([f913c57](https://github.com/s-hirano-ist/dump-to-github/commit/f913c57ce5246d95e9b1ee524bd731f89218af4b))
* 💡 table name ([c679d9d](https://github.com/s-hirano-ist/dump-to-github/commit/c679d9d148505822842dbfc32b6821e9d5058301))
* 💡 table names ([1906769](https://github.com/s-hirano-ist/dump-to-github/commit/1906769045b9456119144cd50a949c39b8c2b312))


### バグ修正

* 🐛 204 on loading ([e388391](https://github.com/s-hirano-ist/dump-to-github/commit/e388391079b8171f280a4e1a79414a69f7e125a8))
* 🐛 bug on blog double click chatter ([c6c5517](https://github.com/s-hirano-ist/dump-to-github/commit/c6c5517a61f0d991d8e0cba88df4e9312a34be40))
* 🐛 bug on blog double click chatter ([0c9a719](https://github.com/s-hirano-ist/dump-to-github/commit/0c9a719e892ce481bddd0fb855014b497b07f75b))
* 🐛 disable buttons on submit buttons click ([2017d06](https://github.com/s-hirano-ist/dump-to-github/commit/2017d0632f2d3818886d1a4d001edc4cb9fb9c94))


### ビルドプロセスまたは補助ツールの変更

* 🤖 revert dockerfile version ([2c10a7e](https://github.com/s-hirano-ist/dump-to-github/commit/2c10a7e29434532029e83724842c3794d1b5909b))
* 🤖 update node version on nvmrc ([f471cef](https://github.com/s-hirano-ist/dump-to-github/commit/f471cefcfa7e0121691bbeba99a5bfea35fba0f8))
* 🤖 update pnpm ([74806e6](https://github.com/s-hirano-ist/dump-to-github/commit/74806e6796f5ec7179c03c372b1b6f8b48f4edee))
* **deps:** update minor ([3ff9efb](https://github.com/s-hirano-ist/dump-to-github/commit/3ff9efb8c2b82d15e607806b73d8f045198dd347))
* **deps:** update node.js to v20.15.1 ([9484a74](https://github.com/s-hirano-ist/dump-to-github/commit/9484a74220f6f78c63c1b28283c9a702a032d3f9))
* **deps:** update patch ([461d58d](https://github.com/s-hirano-ist/dump-to-github/commit/461d58d6040fe8bcb4d89be006a919f82b83f002))
* **deps:** update pnpm to v9.5.0 ([2a87f35](https://github.com/s-hirano-ist/dump-to-github/commit/2a87f35a5bd3adf834ae3eae9f74b8fcd6851ba3))
* **deps:** update postgres docker tag to v16 ([b6bbf0b](https://github.com/s-hirano-ist/dump-to-github/commit/b6bbf0b3fcea3c26cf1af54e7fdcb6d79eb8ec55))
* **deps:** update vitest monorepo to v2 ([de0693a](https://github.com/s-hirano-ist/dump-to-github/commit/de0693ac9c43b0ed1051809db4d8f7e0fc104a6a))

## [1.1.0](https://github.com/s-hirano-ist/dump-to-github/compare/v1.0.1...v1.1.0) (2024-07-07)


### バグ修正

* 🐛 format ([00a5dc4](https://github.com/s-hirano-ist/dump-to-github/commit/00a5dc435cba7c4731234f087f1bed7420475646))
* 🐛 header layout ([6c2c374](https://github.com/s-hirano-ist/dump-to-github/commit/6c2c374286882cabeb5b93c04323b833d76fb11a))
* 🐛 loading component error ([419f0b4](https://github.com/s-hirano-ist/dump-to-github/commit/419f0b4f794df2a18ce02e6408dfbc4468c5ee28))
* 🐛 tests ([f6f46af](https://github.com/s-hirano-ist/dump-to-github/commit/f6f46af8ce1b93308a1e8f393d3d122301f89bb9))
* 🐛 toaster position ([88eea07](https://github.com/s-hirano-ist/dump-to-github/commit/88eea07c0f7f47cdffd8cb267d01a104859ed2b3))


### 新機能

* 🎸 add mypage add feature ([1019e9a](https://github.com/s-hirano-ist/dump-to-github/commit/1019e9a99ef613cc7ee7dd6924c61d67d5a0a080))
* 🎸 add mypage show stack ([febbe3b](https://github.com/s-hirano-ist/dump-to-github/commit/febbe3b92cf3610aa0badb83d91138549d345329))
* 🎸 add mypage template ([4eae19b](https://github.com/s-hirano-ist/dump-to-github/commit/4eae19be442735ad7d78699d4d2c5708b3366c3a))
* 🎸 add reset input on submit ([450fe27](https://github.com/s-hirano-ist/dump-to-github/commit/450fe2755019f2b9ac6d1cc1b3c92deb3bce482a)), closes [#187](https://github.com/s-hirano-ist/dump-to-github/issues/187)
* 🎸 add revert and update on mypage ([def9c2e](https://github.com/s-hirano-ist/dump-to-github/commit/def9c2ee97b013d180092c4a5d9b08a92840afbe))
* 🎸 add submit mypage feature ([016af7e](https://github.com/s-hirano-ist/dump-to-github/commit/016af7e9533ca5f975dda18537441e1c878bd1f9))
* 🎸 bottom navigation menu and coloring ([affa679](https://github.com/s-hirano-ist/dump-to-github/commit/affa67993741b2da988ec50006862b344f49bdcb))
* 🎸 change bg color ([5ce70a1](https://github.com/s-hirano-ist/dump-to-github/commit/5ce70a16e5917a8ef73964425e3e6185077945bb)), closes [#172](https://github.com/s-hirano-ist/dump-to-github/issues/172)
* 🎸 change submit button to use useFormStatus ([7da58a7](https://github.com/s-hirano-ist/dump-to-github/commit/7da58a7ebe88a1ba067cd1036c36fc94b803378d))


### ビルドプロセスまたは補助ツールの変更

* 🤖 add shadcn ui command ([f5970ef](https://github.com/s-hirano-ist/dump-to-github/commit/f5970efbefac13f57159a6fbb1d7d1e2fbc3861b))
* 🤖 add storybook (draft) ([f855c78](https://github.com/s-hirano-ist/dump-to-github/commit/f855c78afe4662bc941fa0d57fc8109dc2993da2))
* 🤖 change package.json script ([8564df4](https://github.com/s-hirano-ist/dump-to-github/commit/8564df45c3a4c2c06c72107b779b4a0d9c71976a))
* 🤖 close drawer on submit ([ba8e3d8](https://github.com/s-hirano-ist/dump-to-github/commit/ba8e3d86e876703b274badcc03ba6c9bd95a675e)), closes [#195](https://github.com/s-hirano-ist/dump-to-github/issues/195)
* **deps:** update dependency @tanstack/react-table to v8.19.2 ([902497c](https://github.com/s-hirano-ist/dump-to-github/commit/902497cd4549ede174b5231434fe147d1bc771ae))
* **deps:** update dependency postcss to v8.4.39 ([f646e8e](https://github.com/s-hirano-ist/dump-to-github/commit/f646e8e435a91c8732b18c13891dca47b9a56b63))
* **deps:** update minor ([34946d0](https://github.com/s-hirano-ist/dump-to-github/commit/34946d0d492bfd64d0f0b52d463c8970c85a559e))


### リファクタリング

* 💡 add content component ([2d22ea7](https://github.com/s-hirano-ist/dump-to-github/commit/2d22ea776520af2eca300a42fdc2f1f78b5314a8))
* 💡 add public dir because of storybook fail ([125140a](https://github.com/s-hirano-ist/dump-to-github/commit/125140ab68bf84e2220ffa60649603f5219d651b))
* 💡 add typed routes ([bf60279](https://github.com/s-hirano-ist/dump-to-github/commit/bf60279f10578207d9d3e3d17565d7819979160d))
* 💡 blog and mypage ([195e58c](https://github.com/s-hirano-ist/dump-to-github/commit/195e58c3415c8f67a7e48532d36a842ece29a099))
* 💡 change dir of pages ([cb2cca5](https://github.com/s-hirano-ist/dump-to-github/commit/cb2cca5620acf7d57746baea0435842f40c95af3))
* 💡 change news detail name to blog ([d3f1e44](https://github.com/s-hirano-ist/dump-to-github/commit/d3f1e44b2c29151a05d5a7e93e498db16f9133d4))
* 💡 delete unused envs ([a5cb4bd](https://github.com/s-hirano-ist/dump-to-github/commit/a5cb4bda56c4aaa32105380f44aa0c5f9f089bb9))
* 💡 delete unused files ([2663f50](https://github.com/s-hirano-ist/dump-to-github/commit/2663f505f6bf4810b3dd124256793d9de1186d41))
* 💡 divide mypage and blog feature dir ([450a59a](https://github.com/s-hirano-ist/dump-to-github/commit/450a59a7e9e3bb28c5f0ccb8eb6ef20f61bcc813)), closes [#188](https://github.com/s-hirano-ist/dump-to-github/issues/188)
* 💡 error view ([bcb45af](https://github.com/s-hirano-ist/dump-to-github/commit/bcb45afbc039bd98c9947c8b7b561a7cfd9a4462))
* 💡 loading components ([9405c75](https://github.com/s-hirano-ist/dump-to-github/commit/9405c75138c5b182f8e877b0e8816d25dc9e7bce))
* 💡 move type declaration to types dir ([8ee2e4f](https://github.com/s-hirano-ist/dump-to-github/commit/8ee2e4fc042ef7bc65391daf8c99ee8b8798622b))
* 💡 naming of table news detail to blog ([febb731](https://github.com/s-hirano-ist/dump-to-github/commit/febb731d3e57bf833712c58558c9767930d5368a))
* 💡 no content view ([75598f9](https://github.com/s-hirano-ist/dump-to-github/commit/75598f9005157840e6933628f19caa48af595abf))
* 💡 tables ([44ae9c9](https://github.com/s-hirano-ist/dump-to-github/commit/44ae9c900a271b89e4a1f0e8ead7771a47694a15))


### CI関連

* 🎡 add vitest coverage action ([3d61e05](https://github.com/s-hirano-ist/dump-to-github/commit/3d61e0563f22520311b0494a6b1200815749cbda))
* 🎡 fix ci pull request trigger ([40bfcec](https://github.com/s-hirano-ist/dump-to-github/commit/40bfcec7c7bc457ac9c64a7e7067479ab4d28a65))


### テストの追加・修正

* 💍 add more unit tests ([3b98465](https://github.com/s-hirano-ist/dump-to-github/commit/3b9846546eb2f92ae90d990923af38e80cdda45d))
* 💍 add storybook test ([19ff081](https://github.com/s-hirano-ist/dump-to-github/commit/19ff0814749aa62ad539450473283163cb7e14b3))
* 💍 add storybook tests ([adf5f15](https://github.com/s-hirano-ist/dump-to-github/commit/adf5f154223ebc493dd8dd5e2ff84904a3240897))

### [1.0.1](https://github.com/s-hirano-ist/dump-to-github/compare/v0.0.2...v1.0.1) (2024-06-30)


### ⚠ BREAKING CHANGES

* 🧨 ]

### ドキュメント

* ✏️ update README ([28cf7ab](https://github.com/s-hirano-ist/dump-to-github/commit/28cf7ab93e67eaba24ab3272a24940f9e6c2a257))


### CI関連

* 🎡 add ci for tests ([a39b411](https://github.com/s-hirano-ist/dump-to-github/commit/a39b4114b2e7b95cd71ddf46a0fbc839829cf3dd))
* 🎡 add eslint for ci ([08aea00](https://github.com/s-hirano-ist/dump-to-github/commit/08aea002393dcc87e3cda38f629e22eaaf1971d5))
* 🎡 disable e2e test for now ([a9419d9](https://github.com/s-hirano-ist/dump-to-github/commit/a9419d96eb03a25d22d11c1de99a0ff2135067ae))
* 🎡 update env ([ddc570f](https://github.com/s-hirano-ist/dump-to-github/commit/ddc570ffb12cf15585e2e016a75bd11a7d0db85b))


### リファクタリング

* 💡 add console.log on submit ([13c7248](https://github.com/s-hirano-ist/dump-to-github/commit/13c72487a88c70c26921569e9bc2d00180c0b0a1))
* 💡 add error handling for all pages ([2d987f3](https://github.com/s-hirano-ist/dump-to-github/commit/2d987f3c3bfe7774b5130b34dbfb4a36f6c6be11))
* 💡 add recoil app provider ([6a6466b](https://github.com/s-hirano-ist/dump-to-github/commit/6a6466b958d0c728cb25b5ef2fc01f8685efdbb5))
* 💡 add vscode settings.json ([9c36fdb](https://github.com/s-hirano-ist/dump-to-github/commit/9c36fdb3f4faf50fba52279ec2137b12a4395358))
* 💡 change title of ai.json ([e0cd60a](https://github.com/s-hirano-ist/dump-to-github/commit/e0cd60a41ff32e361ea55edaa775b8104753645e))
* 💡 data args ([00ae9be](https://github.com/s-hirano-ist/dump-to-github/commit/00ae9be929e60ffbe6baa531eebb3350238ad494))
* 💡 delete submit button ([e0e655e](https://github.com/s-hirano-ist/dump-to-github/commit/e0e655e168a8138b2391710fe4790e9ffff2bdd7))
* 💡 delete unused components ([c280090](https://github.com/s-hirano-ist/dump-to-github/commit/c2800903419972a0d5340bc2340227a8fab6e9ae))
* 💡 dirs of apis and actions ([3c82f48](https://github.com/s-hirano-ist/dump-to-github/commit/3c82f48435ad0d1dea7d87d125e9340e8381a93e))
* 💡 error handling ([8d7a5d0](https://github.com/s-hirano-ist/dump-to-github/commit/8d7a5d03c2b6ed2675baf7e00340719d941af87d)), closes [#150](https://github.com/s-hirano-ist/dump-to-github/issues/150)
* 💡 fix paddings ([c30dc9e](https://github.com/s-hirano-ist/dump-to-github/commit/c30dc9ebc229d2508743b0e31cfc906d0ad82969))
* 💡 loading and others ([77fc5c8](https://github.com/s-hirano-ist/dump-to-github/commit/77fc5c8c606b7a7a402c8f04cd471f81ad4aaa32))
* 💡 metadata and types ([b9e516e](https://github.com/s-hirano-ist/dump-to-github/commit/b9e516ea9a8ec7d9e33475965490ec8ff35f9fc1))
* 💡 small refactor ([881c196](https://github.com/s-hirano-ist/dump-to-github/commit/881c1965bcc53c3817d7a45d299313c9556f8ea0))
* 💡 use as const for constants ([55b0e97](https://github.com/s-hirano-ist/dump-to-github/commit/55b0e97e7fd145aaed96c8a3fc0510ff94d343e2))


### 新機能

* 🎸 add auto pr creation ([d9be7d5](https://github.com/s-hirano-ist/dump-to-github/commit/d9be7d5104b8180d1c79b262eea4e74ca999ec5d))
* 🎸 add auto pr make ([afabb00](https://github.com/s-hirano-ist/dump-to-github/commit/afabb00cfaa6ff2f4e3e2a6af6c2fa2c58d90f71))
* 🎸 add clipboard paste button ([238a96c](https://github.com/s-hirano-ist/dump-to-github/commit/238a96cf030ed970a98dc8e1c56a69f9ed416978)), closes [#28](https://github.com/s-hirano-ist/dump-to-github/issues/28)
* 🎸 add columns to table and reset ([deeeb09](https://github.com/s-hirano-ist/dump-to-github/commit/deeeb09893854368b7fb9cb8e8da15c6c1cacb3d))
* 🎸 add database and prisma ([723e7d3](https://github.com/s-hirano-ist/dump-to-github/commit/723e7d3f4faea37e47907c4c52bdb609d886c2cc))
* 🎸 add dumpt to pr node script ([3f965d8](https://github.com/s-hirano-ist/dump-to-github/commit/3f965d86acccc22cdd633a9c1d52f4b9d9b62711))
* 🎸 add error and not found page ([0257f40](https://github.com/s-hirano-ist/dump-to-github/commit/0257f40c37610e4a5503cc91a330c8d721494f1e)), closes [#67](https://github.com/s-hirano-ist/dump-to-github/issues/67)
* 🎸 add favicon and apple-icon assets ([53fb9cc](https://github.com/s-hirano-ist/dump-to-github/commit/53fb9ccf4f2297285602301b91faebc903db50da))
* 🎸 add fonts ([b6b4a24](https://github.com/s-hirano-ist/dump-to-github/commit/b6b4a240d83fdf81eb3d013fbe89ad8fc22aca77)), closes [#55](https://github.com/s-hirano-ist/dump-to-github/issues/55)
* 🎸 add line notify ([9cc2bb8](https://github.com/s-hirano-ist/dump-to-github/commit/9cc2bb85b38c69b0022c2f6db999c2f152a3dbd7)), closes [#134](https://github.com/s-hirano-ist/dump-to-github/issues/134)
* 🎸 add skelton component ([0509b5b](https://github.com/s-hirano-ist/dump-to-github/commit/0509b5bc65c3a1cd77923d6b3649bc8549b905cc))
* 🎸 add submit and revert button ([d0cdfb1](https://github.com/s-hirano-ist/dump-to-github/commit/d0cdfb1996540ecd57e87911940351301d22a3e9))
* 🎸 add submit for toast ([5998fbd](https://github.com/s-hirano-ist/dump-to-github/commit/5998fbd6c977f683a18bc76946d23e4a2143dd34))
* 🎸 add submit page template ([7a43821](https://github.com/s-hirano-ist/dump-to-github/commit/7a43821569e82f64965a5448001681f7e8549e54))
* 🎸 add submit to database ([ee206cf](https://github.com/s-hirano-ist/dump-to-github/commit/ee206cf10024798e6005d9b507bbb06d086867e2))
* 🎸 add suspense component for button and table ([1c65586](https://github.com/s-hirano-ist/dump-to-github/commit/1c65586b90cf41317a72b628d53099bcc27abcc6))
* 🎸 add suspense for footer ([b4f2094](https://github.com/s-hirano-ist/dump-to-github/commit/b4f20943a9bc5d97810244cf6cdfc646cafe400b))
* 🎸 add table for queue ([7d2a2b1](https://github.com/s-hirano-ist/dump-to-github/commit/7d2a2b1e148c111c1b0de5d244097e23b6e1be53))
* 🎸 add table for showing all data ([98dc11b](https://github.com/s-hirano-ist/dump-to-github/commit/98dc11b783381d0e78937453366543a4a6b2f66c)), closes [#112](https://github.com/s-hirano-ist/dump-to-github/issues/112)
* 🎸 add table sort by id feature ([460683f](https://github.com/s-hirano-ist/dump-to-github/commit/460683ff0f561dad1a02a6d04cce2456ea21c44a)), closes [#50](https://github.com/s-hirano-ist/dump-to-github/issues/50)
* 🎸 add view transition api ([b0031d7](https://github.com/s-hirano-ist/dump-to-github/commit/b0031d73edd8128a1e70501a22e80169badc6d9f))
* 🎸 change table to card for main view ([90d798e](https://github.com/s-hirano-ist/dump-to-github/commit/90d798e6ec9b761b2746a8f9841fe6afdcf141c8))
* 🎸 close dialog on submit ([a5bbad0](https://github.com/s-hirano-ist/dump-to-github/commit/a5bbad0a3b556696e24379f9a021fcaeeaf8ab38))
* 🎸 introduce bottom navigation ([c424d09](https://github.com/s-hirano-ist/dump-to-github/commit/c424d0986068b790293c906e7e3e052272c631d6))
* 🎸 update table on add content ([f72d953](https://github.com/s-hirano-ist/dump-to-github/commit/f72d953b6dd6d5171f712dc4c795f4907a20520b)), closes [#68](https://github.com/s-hirano-ist/dump-to-github/issues/68)
* add category button ([731d0aa](https://github.com/s-hirano-ist/dump-to-github/commit/731d0aad5cf3826081f66fe552bf2b96bbca226d))


### バグ修正

* 🐛 bug on footer ([8267567](https://github.com/s-hirano-ist/dump-to-github/commit/8267567092f9cec1b91a0f7887d8fba679d8b115)), closes [#129](https://github.com/s-hirano-ist/dump-to-github/issues/129) [#121](https://github.com/s-hirano-ist/dump-to-github/issues/121)
* 🐛 bug on nav bar overlap with main contents ([10e791f](https://github.com/s-hirano-ist/dump-to-github/commit/10e791f0a8f1dc1bb7ddc958dc52d73894519ece)), closes [#124](https://github.com/s-hirano-ist/dump-to-github/issues/124)
* 🐛 bug on vscode biome settings ([a59aa4f](https://github.com/s-hirano-ist/dump-to-github/commit/a59aa4f9667d0dee5f178f4e7e7121ae3a5bdc84))
* 🐛 change modal direction to top ([a2ee4c0](https://github.com/s-hirano-ist/dump-to-github/commit/a2ee4c09a0290ce5f47fe915d9afc4b51c79dae8))
* 🐛 change words of error ([d298de8](https://github.com/s-hirano-ist/dump-to-github/commit/d298de894ec6bd9f0726eebf1ce0347a2cc96ee7))
* 🐛 close modal before submit done ([14a532d](https://github.com/s-hirano-ist/dump-to-github/commit/14a532d523ef463adcbc15d2fbe018df5939c887)), closes [#85](https://github.com/s-hirano-ist/dump-to-github/issues/85)
* 🐛 delete inappropriate icon ([2beafdd](https://github.com/s-hirano-ist/dump-to-github/commit/2beafdd0f9c8f7576c8d549c2bafee67f3e34a35)), closes [#115](https://github.com/s-hirano-ist/dump-to-github/issues/115)
* 🐛 delete rerender button ([e611f74](https://github.com/s-hirano-ist/dump-to-github/commit/e611f7497ca869250e2ecd77fa90cee0d3f5dd80))
* 🐛 description on env not found error ([9509591](https://github.com/s-hirano-ist/dump-to-github/commit/95095912582b7e9b34ca9c81f414698ccd8b45f9))
* 🐛 env for postgresql ([c10975d](https://github.com/s-hirano-ist/dump-to-github/commit/c10975d75a0da0b65192b03dca49f814cc85e2d8))
* 🐛 input not working on mobile devices ([3fff27d](https://github.com/s-hirano-ist/dump-to-github/commit/3fff27df977025f70c1cc97457e7d092919806c1)), closes [#52](https://github.com/s-hirano-ist/dump-to-github/issues/52)
* 🐛 key error on map ([1841d7e](https://github.com/s-hirano-ist/dump-to-github/commit/1841d7e99c2edf0f7ebe8006411fdd9a6a7a9966))
* 🐛 layout of card design ([5cd298f](https://github.com/s-hirano-ist/dump-to-github/commit/5cd298f2bed91126aac59ddc454a590a633d4c16))
* 🐛 metadata ([e4fd1ce](https://github.com/s-hirano-ist/dump-to-github/commit/e4fd1ce5ddb11f56066bc9d4a312cf3df81bd12d))
* 🐛 padding on mobile devices ([cac2a0a](https://github.com/s-hirano-ist/dump-to-github/commit/cac2a0a18cb5db704271679a775da78e1a1ff3a7)), closes [#53](https://github.com/s-hirano-ist/dump-to-github/issues/53)
* 🐛 padding on mobile devices ([2fcc0c8](https://github.com/s-hirano-ist/dump-to-github/commit/2fcc0c8965a2ebbc4ad0b3b0746b0cba891bf98c))
* 🐛 primary color ([84d2683](https://github.com/s-hirano-ist/dump-to-github/commit/84d2683031fb912ada4be4a778a51c5fc4c2a1af))
* 🐛 ssr not working on prisma fetch ([83486ee](https://github.com/s-hirano-ist/dump-to-github/commit/83486ee21d20990eff6276faaa88994755e497dd))
* 🐛 submit and drawer close order ([3d6cb22](https://github.com/s-hirano-ist/dump-to-github/commit/3d6cb2281e988e9b48cc7e0e468f842369767dd3))
* 🐛 table header index of z ([97c497c](https://github.com/s-hirano-ist/dump-to-github/commit/97c497c0de663290ae0c66af2af6964b39271283)), closes [#123](https://github.com/s-hirano-ist/dump-to-github/issues/123)
* 🐛 table layout on smartphones ([bcdb655](https://github.com/s-hirano-ist/dump-to-github/commit/bcdb655ce79f0457ab22e6d2c9e6941e4d30f491))
* 🐛 toast bug ([40bb308](https://github.com/s-hirano-ist/dump-to-github/commit/40bb3080def01cfc7a97d58ed7583ccc28873c41)), closes [#56](https://github.com/s-hirano-ist/dump-to-github/issues/56)
* 🐛 types of categories ([ee8108b](https://github.com/s-hirano-ist/dump-to-github/commit/ee8108b140da6b3ee91f47b79022c9ed6d45620c))
* 🐛 url for connecting database ([4d94f95](https://github.com/s-hirano-ist/dump-to-github/commit/4d94f95aec7945a5970f587302d1c7bbf3226e04))
* 🐛 validation and error handling ([2249497](https://github.com/s-hirano-ist/dump-to-github/commit/22494979cc60a83fa37b92b8730a64cb573e95f9)), closes [#91](https://github.com/s-hirano-ist/dump-to-github/issues/91)


### ビルドプロセスまたは補助ツールの変更

* 🤖 add analytics ([d2a1310](https://github.com/s-hirano-ist/dump-to-github/commit/d2a13109c52817429f07fadfaca0755539db5cea))
* 🤖 add assignee for renovate.json ([59dbb56](https://github.com/s-hirano-ist/dump-to-github/commit/59dbb5648f1cd147c53332d30857279a8e752226)), closes [#73](https://github.com/s-hirano-ist/dump-to-github/issues/73)
* 🤖 add eslint tailwind settings ([9b5e961](https://github.com/s-hirano-ist/dump-to-github/commit/9b5e96169745c4a8b31402b63cecbd5d1b4aadca))
* 🤖 add t3 env ([5a9e55f](https://github.com/s-hirano-ist/dump-to-github/commit/5a9e55f42721ac82a9108c57e9985d98bcfcdcc0)), closes [#34](https://github.com/s-hirano-ist/dump-to-github/issues/34)
* 🤖 change PR of minor and patch ([f25a7c5](https://github.com/s-hirano-ist/dump-to-github/commit/f25a7c53f79984d098f6ea80d083e08cdd78352b))
* 🤖 disable automerge ([754dc27](https://github.com/s-hirano-ist/dump-to-github/commit/754dc276a0849734a7f7d893b879a82fbd44b26d)), closes [#96](https://github.com/s-hirano-ist/dump-to-github/issues/96)
* 🤖 do not specify node and pnpm version on package.json ([8cf0bfb](https://github.com/s-hirano-ist/dump-to-github/commit/8cf0bfb8c151adbc142929315543d2a31799c10e))
* 🤖 small fixes on deploy ([3e7066c](https://github.com/s-hirano-ist/dump-to-github/commit/3e7066c312960dcde256d2e0afa954041f673ea5))
* 🤖 update database structure ([78d4105](https://github.com/s-hirano-ist/dump-to-github/commit/78d4105f25007fbfd67532d4f187b9b240d214c9))
* **deps:** lock file maintenance ([3ae758c](https://github.com/s-hirano-ist/dump-to-github/commit/3ae758c28f9ef1dd549d102bd2805a67e07518b6))
* **deps:** lock file maintenance ([8c93438](https://github.com/s-hirano-ist/dump-to-github/commit/8c93438fa30311a94cac9f15dbe79b5160f39b97))
* **deps:** lock file maintenance ([b90972b](https://github.com/s-hirano-ist/dump-to-github/commit/b90972b1364397dc6ab56ee590f135df20bb03ea))
* **deps:** lock file maintenance ([6bb7bee](https://github.com/s-hirano-ist/dump-to-github/commit/6bb7beed551c5da4867ffc87866913818bb2a1cd))
* **deps:** update dependency eslint to v8.57.0 ([b90f7e8](https://github.com/s-hirano-ist/dump-to-github/commit/b90f7e8d433307ae73a8a6594fb0cd626dfaf711))
* **deps:** update minor ([95698be](https://github.com/s-hirano-ist/dump-to-github/commit/95698bee4e550f652c74d8457161a8d75034af13))
* **deps:** update node.js to v20.15.0 ([96b5cb2](https://github.com/s-hirano-ist/dump-to-github/commit/96b5cb2eace4db21a6a77c61a96631c52120cdcb))
* **deps:** update patch ([148809f](https://github.com/s-hirano-ist/dump-to-github/commit/148809f9413fcc95cbebc7d585d3f3ba81e22351))
* **deps:** update patch-minor ([5097fa5](https://github.com/s-hirano-ist/dump-to-github/commit/5097fa56b8284b2fcf4ff8cc4e825b69461d6fad))
* **deps:** update patch-minor ([8bff604](https://github.com/s-hirano-ist/dump-to-github/commit/8bff604b2fa80ccb7116343c827ad212c8157bf1))
* **deps:** update patch-minor ([b7fcd6e](https://github.com/s-hirano-ist/dump-to-github/commit/b7fcd6e7713e045a8cd4fadbaddc5c143dba4af9))
* **deps:** update patch-minor ([e07779b](https://github.com/s-hirano-ist/dump-to-github/commit/e07779b915c0bcd1c917302ec323d2c0da0830a9))
* **release:** 🏹1.0.0 ([20cc066](https://github.com/s-hirano-ist/dump-to-github/commit/20cc06609322ff77b29aedba961441da2b5ad1b6))


### テストの追加・修正

* 💍 add unit tests ([eaff7bf](https://github.com/s-hirano-ist/dump-to-github/commit/eaff7bf0b14525b47f31f9788087978891b45ff8)), closes [#9](https://github.com/s-hirano-ist/dump-to-github/issues/9)
* 💍 add vitest ([a34e734](https://github.com/s-hirano-ist/dump-to-github/commit/a34e73444b3811a3be4a8598392afa50ee2f9d34)), closes [#5](https://github.com/s-hirano-ist/dump-to-github/issues/5)
* 💍 introduce playwright test ([3daa55d](https://github.com/s-hirano-ist/dump-to-github/commit/3daa55d6a2e3c4309f1174cbf363d787d8bbbb53)), closes [#6](https://github.com/s-hirano-ist/dump-to-github/issues/6)

## [1.0.0](https://github.com/s-hirano-ist/dump-to-github/compare/v0.0.2...v1.0.0) (2024-06-30)


### ⚠ BREAKING CHANGES

* 🧨 ]

### ドキュメント

* ✏️ update README ([28cf7ab](https://github.com/s-hirano-ist/dump-to-github/commit/28cf7ab93e67eaba24ab3272a24940f9e6c2a257))


### テストの追加・修正

* 💍 add vitest ([a34e734](https://github.com/s-hirano-ist/dump-to-github/commit/a34e73444b3811a3be4a8598392afa50ee2f9d34)), closes [#5](https://github.com/s-hirano-ist/dump-to-github/issues/5)
* 💍 introduce playwright test ([3daa55d](https://github.com/s-hirano-ist/dump-to-github/commit/3daa55d6a2e3c4309f1174cbf363d787d8bbbb53)), closes [#6](https://github.com/s-hirano-ist/dump-to-github/issues/6)


### CI関連

* 🎡 add ci for tests ([a39b411](https://github.com/s-hirano-ist/dump-to-github/commit/a39b4114b2e7b95cd71ddf46a0fbc839829cf3dd))
* 🎡 add eslint for ci ([08aea00](https://github.com/s-hirano-ist/dump-to-github/commit/08aea002393dcc87e3cda38f629e22eaaf1971d5))
* 🎡 disable e2e test for now ([a9419d9](https://github.com/s-hirano-ist/dump-to-github/commit/a9419d96eb03a25d22d11c1de99a0ff2135067ae))
* 🎡 update env ([ddc570f](https://github.com/s-hirano-ist/dump-to-github/commit/ddc570ffb12cf15585e2e016a75bd11a7d0db85b))


### リファクタリング

* 💡 add console.log on submit ([13c7248](https://github.com/s-hirano-ist/dump-to-github/commit/13c72487a88c70c26921569e9bc2d00180c0b0a1))
* 💡 add error handling for all pages ([2d987f3](https://github.com/s-hirano-ist/dump-to-github/commit/2d987f3c3bfe7774b5130b34dbfb4a36f6c6be11))
* 💡 add recoil app provider ([6a6466b](https://github.com/s-hirano-ist/dump-to-github/commit/6a6466b958d0c728cb25b5ef2fc01f8685efdbb5))
* 💡 add vscode settings.json ([9c36fdb](https://github.com/s-hirano-ist/dump-to-github/commit/9c36fdb3f4faf50fba52279ec2137b12a4395358))
* 💡 change title of ai.json ([e0cd60a](https://github.com/s-hirano-ist/dump-to-github/commit/e0cd60a41ff32e361ea55edaa775b8104753645e))
* 💡 data args ([00ae9be](https://github.com/s-hirano-ist/dump-to-github/commit/00ae9be929e60ffbe6baa531eebb3350238ad494))
* 💡 delete submit button ([e0e655e](https://github.com/s-hirano-ist/dump-to-github/commit/e0e655e168a8138b2391710fe4790e9ffff2bdd7))
* 💡 delete unused components ([c280090](https://github.com/s-hirano-ist/dump-to-github/commit/c2800903419972a0d5340bc2340227a8fab6e9ae))
* 💡 dirs of apis and actions ([3c82f48](https://github.com/s-hirano-ist/dump-to-github/commit/3c82f48435ad0d1dea7d87d125e9340e8381a93e))
* 💡 error handling ([8d7a5d0](https://github.com/s-hirano-ist/dump-to-github/commit/8d7a5d03c2b6ed2675baf7e00340719d941af87d)), closes [#150](https://github.com/s-hirano-ist/dump-to-github/issues/150)
* 💡 fix paddings ([c30dc9e](https://github.com/s-hirano-ist/dump-to-github/commit/c30dc9ebc229d2508743b0e31cfc906d0ad82969))
* 💡 loading and others ([77fc5c8](https://github.com/s-hirano-ist/dump-to-github/commit/77fc5c8c606b7a7a402c8f04cd471f81ad4aaa32))
* 💡 metadata and types ([b9e516e](https://github.com/s-hirano-ist/dump-to-github/commit/b9e516ea9a8ec7d9e33475965490ec8ff35f9fc1))
* 💡 small refactor ([881c196](https://github.com/s-hirano-ist/dump-to-github/commit/881c1965bcc53c3817d7a45d299313c9556f8ea0))
* 💡 use as const for constants ([55b0e97](https://github.com/s-hirano-ist/dump-to-github/commit/55b0e97e7fd145aaed96c8a3fc0510ff94d343e2))


### 新機能

* 🎸 add auto pr creation ([d9be7d5](https://github.com/s-hirano-ist/dump-to-github/commit/d9be7d5104b8180d1c79b262eea4e74ca999ec5d))
* 🎸 add auto pr make ([afabb00](https://github.com/s-hirano-ist/dump-to-github/commit/afabb00cfaa6ff2f4e3e2a6af6c2fa2c58d90f71))
* 🎸 add clipboard paste button ([238a96c](https://github.com/s-hirano-ist/dump-to-github/commit/238a96cf030ed970a98dc8e1c56a69f9ed416978)), closes [#28](https://github.com/s-hirano-ist/dump-to-github/issues/28)
* 🎸 add columns to table and reset ([deeeb09](https://github.com/s-hirano-ist/dump-to-github/commit/deeeb09893854368b7fb9cb8e8da15c6c1cacb3d))
* 🎸 add database and prisma ([723e7d3](https://github.com/s-hirano-ist/dump-to-github/commit/723e7d3f4faea37e47907c4c52bdb609d886c2cc))
* 🎸 add dumpt to pr node script ([3f965d8](https://github.com/s-hirano-ist/dump-to-github/commit/3f965d86acccc22cdd633a9c1d52f4b9d9b62711))
* 🎸 add error and not found page ([0257f40](https://github.com/s-hirano-ist/dump-to-github/commit/0257f40c37610e4a5503cc91a330c8d721494f1e)), closes [#67](https://github.com/s-hirano-ist/dump-to-github/issues/67)
* 🎸 add favicon and apple-icon assets ([53fb9cc](https://github.com/s-hirano-ist/dump-to-github/commit/53fb9ccf4f2297285602301b91faebc903db50da))
* 🎸 add fonts ([b6b4a24](https://github.com/s-hirano-ist/dump-to-github/commit/b6b4a240d83fdf81eb3d013fbe89ad8fc22aca77)), closes [#55](https://github.com/s-hirano-ist/dump-to-github/issues/55)
* 🎸 add line notify ([9cc2bb8](https://github.com/s-hirano-ist/dump-to-github/commit/9cc2bb85b38c69b0022c2f6db999c2f152a3dbd7)), closes [#134](https://github.com/s-hirano-ist/dump-to-github/issues/134)
* 🎸 add skelton component ([0509b5b](https://github.com/s-hirano-ist/dump-to-github/commit/0509b5bc65c3a1cd77923d6b3649bc8549b905cc))
* 🎸 add submit and revert button ([d0cdfb1](https://github.com/s-hirano-ist/dump-to-github/commit/d0cdfb1996540ecd57e87911940351301d22a3e9))
* 🎸 add submit for toast ([5998fbd](https://github.com/s-hirano-ist/dump-to-github/commit/5998fbd6c977f683a18bc76946d23e4a2143dd34))
* 🎸 add submit page template ([7a43821](https://github.com/s-hirano-ist/dump-to-github/commit/7a43821569e82f64965a5448001681f7e8549e54))
* 🎸 add submit to database ([ee206cf](https://github.com/s-hirano-ist/dump-to-github/commit/ee206cf10024798e6005d9b507bbb06d086867e2))
* 🎸 add suspense component for button and table ([1c65586](https://github.com/s-hirano-ist/dump-to-github/commit/1c65586b90cf41317a72b628d53099bcc27abcc6))
* 🎸 add suspense for footer ([b4f2094](https://github.com/s-hirano-ist/dump-to-github/commit/b4f20943a9bc5d97810244cf6cdfc646cafe400b))
* 🎸 add table for queue ([7d2a2b1](https://github.com/s-hirano-ist/dump-to-github/commit/7d2a2b1e148c111c1b0de5d244097e23b6e1be53))
* 🎸 add table for showing all data ([98dc11b](https://github.com/s-hirano-ist/dump-to-github/commit/98dc11b783381d0e78937453366543a4a6b2f66c)), closes [#112](https://github.com/s-hirano-ist/dump-to-github/issues/112)
* 🎸 add table sort by id feature ([460683f](https://github.com/s-hirano-ist/dump-to-github/commit/460683ff0f561dad1a02a6d04cce2456ea21c44a)), closes [#50](https://github.com/s-hirano-ist/dump-to-github/issues/50)
* 🎸 add view transition api ([b0031d7](https://github.com/s-hirano-ist/dump-to-github/commit/b0031d73edd8128a1e70501a22e80169badc6d9f))
* 🎸 change table to card for main view ([90d798e](https://github.com/s-hirano-ist/dump-to-github/commit/90d798e6ec9b761b2746a8f9841fe6afdcf141c8))
* 🎸 close dialog on submit ([a5bbad0](https://github.com/s-hirano-ist/dump-to-github/commit/a5bbad0a3b556696e24379f9a021fcaeeaf8ab38))
* 🎸 introduce bottom navigation ([c424d09](https://github.com/s-hirano-ist/dump-to-github/commit/c424d0986068b790293c906e7e3e052272c631d6))
* 🎸 update table on add content ([f72d953](https://github.com/s-hirano-ist/dump-to-github/commit/f72d953b6dd6d5171f712dc4c795f4907a20520b)), closes [#68](https://github.com/s-hirano-ist/dump-to-github/issues/68)
* add category button ([731d0aa](https://github.com/s-hirano-ist/dump-to-github/commit/731d0aad5cf3826081f66fe552bf2b96bbca226d))


### バグ修正

* 🐛 bug on footer ([8267567](https://github.com/s-hirano-ist/dump-to-github/commit/8267567092f9cec1b91a0f7887d8fba679d8b115)), closes [#129](https://github.com/s-hirano-ist/dump-to-github/issues/129) [#121](https://github.com/s-hirano-ist/dump-to-github/issues/121)
* 🐛 bug on nav bar overlap with main contents ([10e791f](https://github.com/s-hirano-ist/dump-to-github/commit/10e791f0a8f1dc1bb7ddc958dc52d73894519ece)), closes [#124](https://github.com/s-hirano-ist/dump-to-github/issues/124)
* 🐛 bug on vscode biome settings ([a59aa4f](https://github.com/s-hirano-ist/dump-to-github/commit/a59aa4f9667d0dee5f178f4e7e7121ae3a5bdc84))
* 🐛 change modal direction to top ([a2ee4c0](https://github.com/s-hirano-ist/dump-to-github/commit/a2ee4c09a0290ce5f47fe915d9afc4b51c79dae8))
* 🐛 change words of error ([d298de8](https://github.com/s-hirano-ist/dump-to-github/commit/d298de894ec6bd9f0726eebf1ce0347a2cc96ee7))
* 🐛 close modal before submit done ([14a532d](https://github.com/s-hirano-ist/dump-to-github/commit/14a532d523ef463adcbc15d2fbe018df5939c887)), closes [#85](https://github.com/s-hirano-ist/dump-to-github/issues/85)
* 🐛 delete inappropriate icon ([2beafdd](https://github.com/s-hirano-ist/dump-to-github/commit/2beafdd0f9c8f7576c8d549c2bafee67f3e34a35)), closes [#115](https://github.com/s-hirano-ist/dump-to-github/issues/115)
* 🐛 delete rerender button ([e611f74](https://github.com/s-hirano-ist/dump-to-github/commit/e611f7497ca869250e2ecd77fa90cee0d3f5dd80))
* 🐛 description on env not found error ([9509591](https://github.com/s-hirano-ist/dump-to-github/commit/95095912582b7e9b34ca9c81f414698ccd8b45f9))
* 🐛 env for postgresql ([c10975d](https://github.com/s-hirano-ist/dump-to-github/commit/c10975d75a0da0b65192b03dca49f814cc85e2d8))
* 🐛 input not working on mobile devices ([3fff27d](https://github.com/s-hirano-ist/dump-to-github/commit/3fff27df977025f70c1cc97457e7d092919806c1)), closes [#52](https://github.com/s-hirano-ist/dump-to-github/issues/52)
* 🐛 key error on map ([1841d7e](https://github.com/s-hirano-ist/dump-to-github/commit/1841d7e99c2edf0f7ebe8006411fdd9a6a7a9966))
* 🐛 layout of card design ([5cd298f](https://github.com/s-hirano-ist/dump-to-github/commit/5cd298f2bed91126aac59ddc454a590a633d4c16))
* 🐛 metadata ([e4fd1ce](https://github.com/s-hirano-ist/dump-to-github/commit/e4fd1ce5ddb11f56066bc9d4a312cf3df81bd12d))
* 🐛 padding on mobile devices ([cac2a0a](https://github.com/s-hirano-ist/dump-to-github/commit/cac2a0a18cb5db704271679a775da78e1a1ff3a7)), closes [#53](https://github.com/s-hirano-ist/dump-to-github/issues/53)
* 🐛 padding on mobile devices ([2fcc0c8](https://github.com/s-hirano-ist/dump-to-github/commit/2fcc0c8965a2ebbc4ad0b3b0746b0cba891bf98c))
* 🐛 primary color ([84d2683](https://github.com/s-hirano-ist/dump-to-github/commit/84d2683031fb912ada4be4a778a51c5fc4c2a1af))
* 🐛 ssr not working on prisma fetch ([83486ee](https://github.com/s-hirano-ist/dump-to-github/commit/83486ee21d20990eff6276faaa88994755e497dd))
* 🐛 submit and drawer close order ([3d6cb22](https://github.com/s-hirano-ist/dump-to-github/commit/3d6cb2281e988e9b48cc7e0e468f842369767dd3))
* 🐛 table header index of z ([97c497c](https://github.com/s-hirano-ist/dump-to-github/commit/97c497c0de663290ae0c66af2af6964b39271283)), closes [#123](https://github.com/s-hirano-ist/dump-to-github/issues/123)
* 🐛 table layout on smartphones ([bcdb655](https://github.com/s-hirano-ist/dump-to-github/commit/bcdb655ce79f0457ab22e6d2c9e6941e4d30f491))
* 🐛 toast bug ([40bb308](https://github.com/s-hirano-ist/dump-to-github/commit/40bb3080def01cfc7a97d58ed7583ccc28873c41)), closes [#56](https://github.com/s-hirano-ist/dump-to-github/issues/56)
* 🐛 types of categories ([ee8108b](https://github.com/s-hirano-ist/dump-to-github/commit/ee8108b140da6b3ee91f47b79022c9ed6d45620c))
* 🐛 url for connecting database ([4d94f95](https://github.com/s-hirano-ist/dump-to-github/commit/4d94f95aec7945a5970f587302d1c7bbf3226e04))
* 🐛 validation and error handling ([2249497](https://github.com/s-hirano-ist/dump-to-github/commit/22494979cc60a83fa37b92b8730a64cb573e95f9)), closes [#91](https://github.com/s-hirano-ist/dump-to-github/issues/91)


### ビルドプロセスまたは補助ツールの変更

* 🤖 add analytics ([d2a1310](https://github.com/s-hirano-ist/dump-to-github/commit/d2a13109c52817429f07fadfaca0755539db5cea))
* 🤖 add assignee for renovate.json ([59dbb56](https://github.com/s-hirano-ist/dump-to-github/commit/59dbb5648f1cd147c53332d30857279a8e752226)), closes [#73](https://github.com/s-hirano-ist/dump-to-github/issues/73)
* 🤖 add eslint tailwind settings ([9b5e961](https://github.com/s-hirano-ist/dump-to-github/commit/9b5e96169745c4a8b31402b63cecbd5d1b4aadca))
* 🤖 add t3 env ([5a9e55f](https://github.com/s-hirano-ist/dump-to-github/commit/5a9e55f42721ac82a9108c57e9985d98bcfcdcc0)), closes [#34](https://github.com/s-hirano-ist/dump-to-github/issues/34)
* 🤖 change PR of minor and patch ([f25a7c5](https://github.com/s-hirano-ist/dump-to-github/commit/f25a7c53f79984d098f6ea80d083e08cdd78352b))
* 🤖 disable automerge ([754dc27](https://github.com/s-hirano-ist/dump-to-github/commit/754dc276a0849734a7f7d893b879a82fbd44b26d)), closes [#96](https://github.com/s-hirano-ist/dump-to-github/issues/96)
* 🤖 do not specify node and pnpm version on package.json ([8cf0bfb](https://github.com/s-hirano-ist/dump-to-github/commit/8cf0bfb8c151adbc142929315543d2a31799c10e))
* 🤖 small fixes on deploy ([3e7066c](https://github.com/s-hirano-ist/dump-to-github/commit/3e7066c312960dcde256d2e0afa954041f673ea5))
* 🤖 update database structure ([78d4105](https://github.com/s-hirano-ist/dump-to-github/commit/78d4105f25007fbfd67532d4f187b9b240d214c9))
* **deps:** lock file maintenance ([3ae758c](https://github.com/s-hirano-ist/dump-to-github/commit/3ae758c28f9ef1dd549d102bd2805a67e07518b6))
* **deps:** lock file maintenance ([8c93438](https://github.com/s-hirano-ist/dump-to-github/commit/8c93438fa30311a94cac9f15dbe79b5160f39b97))
* **deps:** lock file maintenance ([b90972b](https://github.com/s-hirano-ist/dump-to-github/commit/b90972b1364397dc6ab56ee590f135df20bb03ea))
* **deps:** lock file maintenance ([6bb7bee](https://github.com/s-hirano-ist/dump-to-github/commit/6bb7beed551c5da4867ffc87866913818bb2a1cd))
* **deps:** update dependency eslint to v8.57.0 ([b90f7e8](https://github.com/s-hirano-ist/dump-to-github/commit/b90f7e8d433307ae73a8a6594fb0cd626dfaf711))
* **deps:** update minor ([95698be](https://github.com/s-hirano-ist/dump-to-github/commit/95698bee4e550f652c74d8457161a8d75034af13))
* **deps:** update node.js to v20.15.0 ([96b5cb2](https://github.com/s-hirano-ist/dump-to-github/commit/96b5cb2eace4db21a6a77c61a96631c52120cdcb))
* **deps:** update patch ([148809f](https://github.com/s-hirano-ist/dump-to-github/commit/148809f9413fcc95cbebc7d585d3f3ba81e22351))
* **deps:** update patch-minor ([5097fa5](https://github.com/s-hirano-ist/dump-to-github/commit/5097fa56b8284b2fcf4ff8cc4e825b69461d6fad))
* **deps:** update patch-minor ([8bff604](https://github.com/s-hirano-ist/dump-to-github/commit/8bff604b2fa80ccb7116343c827ad212c8157bf1))
* **deps:** update patch-minor ([b7fcd6e](https://github.com/s-hirano-ist/dump-to-github/commit/b7fcd6e7713e045a8cd4fadbaddc5c143dba4af9))
* **deps:** update patch-minor ([e07779b](https://github.com/s-hirano-ist/dump-to-github/commit/e07779b915c0bcd1c917302ec323d2c0da0830a9))

### 0.0.2 (2024-06-08)


### リファクタリング

* page.tsx ([30a97ef](https://github.com/s-hirano-ist/dump-to-github/commit/30a97ef160d83058e36eb3a3a0d60498d38f8a69))


### CI関連

* add ci for biome ([#35](https://github.com/s-hirano-ist/dump-to-github/issues/35)) ([af0a596](https://github.com/s-hirano-ist/dump-to-github/commit/af0a59665700fc9e62cb26c791a597d195be9bae))


### 新機能

* add shadcn ui ([735ec2e](https://github.com/s-hirano-ist/dump-to-github/commit/735ec2ebd58abb7a360e72c3afddc6b6887b0942))
* add table shadcn ui component ([5083c8c](https://github.com/s-hirano-ist/dump-to-github/commit/5083c8c10d7c0c029ed45b3ce4bb6f57940dbacc))
* add toast for submit ([#38](https://github.com/s-hirano-ist/dump-to-github/issues/38)) ([76f0d4d](https://github.com/s-hirano-ist/dump-to-github/commit/76f0d4d41d01b8b8d93b33c202394a1879dbdde0))
* add ui for dialog drawer and input ([#31](https://github.com/s-hirano-ist/dump-to-github/issues/31)) ([4973cd4](https://github.com/s-hirano-ist/dump-to-github/commit/4973cd461e71195802afcb551cb60ca85a521bb8))
* initial commit ([041e197](https://github.com/s-hirano-ist/dump-to-github/commit/041e197cac1d09dc242d44575d3858a6df03ad63))
* introduce tailwindcss ([bd97354](https://github.com/s-hirano-ist/dump-to-github/commit/bd973541094d1920194dba21e9e784ff3bca9348))


### バグ修正

* lockfile ([5dca407](https://github.com/s-hirano-ist/dump-to-github/commit/5dca407e6d24bb81d8f776e12758877bf1fa1575))


### ビルドプロセスまたは補助ツールの変更

* 🤖 refactor changelog.config.js ([0db7e3d](https://github.com/s-hirano-ist/dump-to-github/commit/0db7e3d295018bbaed707eb5698248ffd38b3820))
* add eslint ([534856a](https://github.com/s-hirano-ist/dump-to-github/commit/534856acb569898bc6c655b659ab362c4ac3f435))
* add npm nvm rc ([a8077bb](https://github.com/s-hirano-ist/dump-to-github/commit/a8077bb47aa8e6cbd13ebd3df6c95e01cfa31f3a))
* add renovate ([13879a1](https://github.com/s-hirano-ist/dump-to-github/commit/13879a193028f8b8128a203aaf1646377e998bb2))
* add temporary build script ([e3143b4](https://github.com/s-hirano-ist/dump-to-github/commit/e3143b45c764296b748b541fa612a16e8fae8533))
* add vscode settings ([4197671](https://github.com/s-hirano-ist/dump-to-github/commit/419767191546f9fabfff4d505d44574f0efcc59a))
* **deps:** lock file maintenance ([#20](https://github.com/s-hirano-ist/dump-to-github/issues/20)) ([2622b17](https://github.com/s-hirano-ist/dump-to-github/commit/2622b17fb96d8a79ce835d19c9ae308af2aeb1df))
* **deps:** lock file maintenance ([#37](https://github.com/s-hirano-ist/dump-to-github/issues/37)) ([cd7b014](https://github.com/s-hirano-ist/dump-to-github/commit/cd7b0144e1b533132be49bc59bbae118a82e133f))
* **deps:** update dependency eslint to v9 ([#19](https://github.com/s-hirano-ist/dump-to-github/issues/19)) ([68dbd49](https://github.com/s-hirano-ist/dump-to-github/commit/68dbd493a26a041fb108809dbc7956a8a64c6cc9))
* **deps:** update node.js to v20.14.0 ([#17](https://github.com/s-hirano-ist/dump-to-github/issues/17)) ([7e4a936](https://github.com/s-hirano-ist/dump-to-github/commit/7e4a936d95b06cc8a9a21b5af09a5681f8c3f32d))
* **deps:** update patch-minor ([#18](https://github.com/s-hirano-ist/dump-to-github/issues/18)) ([9abb579](https://github.com/s-hirano-ist/dump-to-github/commit/9abb5790c968b49cd2fe7320a88505a82b7224e6))
* **deps:** update patch-minor ([#36](https://github.com/s-hirano-ist/dump-to-github/issues/36)) ([3223d27](https://github.com/s-hirano-ist/dump-to-github/commit/3223d2704956b1ef6d5e281655370aadc963ff4b))
* introduce biome ([23f1212](https://github.com/s-hirano-ist/dump-to-github/commit/23f1212015aac11d79efa285ddca9fbff6cb3dde))
* refactoring ([#39](https://github.com/s-hirano-ist/dump-to-github/issues/39)) ([e3fe917](https://github.com/s-hirano-ist/dump-to-github/commit/e3fe917f36af156a20d6707ffce9b300e81ebc8e))
* update pnpm ([0693128](https://github.com/s-hirano-ist/dump-to-github/commit/0693128c5a70d864196b3d8a8d12b0e9d0e49d36))
* **無し:** 🤖 add git-cz and standard-version ([3383ee1](https://github.com/s-hirano-ist/dump-to-github/commit/3383ee13a4503ba87c69875c97757b09786ef6de))
* **無し:** 🤖 add words to dict ([7b97fc1](https://github.com/s-hirano-ist/dump-to-github/commit/7b97fc170668e45247179aa5bf30cbda01f9231e))
