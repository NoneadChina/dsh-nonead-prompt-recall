# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and this project
adheres to [Semantic Versioning](https://semver.org/).

## [0.8.17] - 2026-12-24

### Changed / 变更

- **Support range widened to DSH 0.4.0-alpha.1**: `engines.dsh` is now `>=0.2.2-0 <0.5.0-0` (the host checks it with `semver.satisfies(..., { includePrerelease: true })`, so the 0.3.0 and 0.4.0 pre-releases — `0.4.0-alpha.1` included — and any future 0.3.x / 0.4.x release satisfy it, while the 0.2.1 line and 0.5.0 pre-releases do not). The claimed version list added `0.3.0-rc.5` and `0.4.0-alpha.1`; the matrix ran on all 18 published versions in the range: 24 contracts × 18 = 432 cells, **407 present, zero required failures**, 25 non-present cells — all of them the two documented optional contracts (`module.meta.stylesheets` absent on the seven 0.2.2 releases, `session.retain.mainView` absent everywhere). `0.3.0-rc.5` and `0.4.0-alpha.1` each pass 23/24 with only `session.retain.mainView` missing. No runtime code changed; `scripts/contract-matrix.mjs`, `test/contract-matrix.test.mjs`, `docs/COMPAT.md`, `docs/RELEASE.md` and both READMEs were updated.
- **支持范围扩至 DSH 0.4.0-alpha.1**：`engines.dsh` 改为 `>=0.2.2-0 <0.5.0-0`（宿主以 `semver.satisfies(..., { includePrerelease: true })` 判定，所以 0.3.0 与 0.4.0 的预发布——含 `0.4.0-alpha.1`——以及未来发布的 0.3.x / 0.4.x 都满足，而 0.2.1 线与 0.5.0 预发布不满足）。声称版本列表加入 `0.3.0-rc.5` 与 `0.4.0-alpha.1`；矩阵对范围内全部 18 个已发布版本实跑：24 条契约 × 18 = 432 格，**407 格命中、0 条 required 失败**，25 格缺失全部是两条已文档化的 optional 契约（7 个 0.2.2 版本缺 `module.meta.stylesheets`，`session.retain.mainView` 全缺）。`0.3.0-rc.5` 与 `0.4.0-alpha.1` 各 23/24 通过，仅缺 `session.retain.mainView`。运行代码未改；`scripts/contract-matrix.mjs`、`test/contract-matrix.test.mjs`、`docs/COMPAT.md`、`docs/RELEASE.md` 与两份 README 同步刷新。

本文件记录所有值得注意的改动，格式参考 Keep a Changelog，版本号遵循语义化版本。

## [0.8.16] - 2026-12-18

### Changed / 变更

- **Support range narrowed to DSH 0.2.2 through 0.3.2, including 0.3.0-rc.4**: `engines.dsh` is now `>=0.2.2-0 <0.3.3-0` (the host checks it with `semver.satisfies(..., { includePrerelease: true })`, so the 0.3.0 pre-releases — `0.3.0-rc.4` included — and any future 0.3.1/0.3.2 release satisfy it, while the 0.2.1 line and 0.3.3 pre-releases do not). The claimed version list dropped `0.2.1-rc.1` … `0.2.1-rc.5` and added `0.3.0-rc.4`; the matrix ran on all 16 published versions in the range: 24 contracts × 16 = 384 cells, **361 present, zero required failures**, 23 non-present cells — all of them the two documented optional contracts (`module.meta.stylesheets` absent on the seven 0.2.2 releases, `session.retain.mainView` absent everywhere). `0.3.0-rc.4` passes 23/24 with only `session.retain.mainView` missing. `0.3.1` and `0.3.2` are not published yet (the registry's latest is `0.3.0-rc.4`), so no matrix column exists for them until they ship. No runtime code changed; `scripts/contract-matrix.mjs`, `test/contract-matrix.test.mjs`, `docs/COMPAT.md`, `docs/RELEASE.md` and both READMEs were updated.
- **支持范围收窄为 DSH 0.2.2 到 0.3.2，含 0.3.0-rc.4**：`engines.dsh` 改为 `>=0.2.2-0 <0.3.3-0`（宿主以 `semver.satisfies(..., { includePrerelease: true })` 判定，所以 0.3.0 的预发布——含 `0.3.0-rc.4`——以及未来发布的 0.3.1/0.3.2 都满足，而 0.2.1 线与 0.3.3 预发布不满足）。声称版本列表移除 `0.2.1-rc.1` … `0.2.1-rc.5` 并加入 `0.3.0-rc.4`；矩阵对范围内全部 16 个已发布版本实跑：24 条契约 × 16 = 384 格，**361 格命中、0 条 required 失败**，23 格缺失全部是两条已文档化的 optional 契约（7 个 0.2.2 版本缺 `module.meta.stylesheets`，`session.retain.mainView` 全缺）。`0.3.0-rc.4` 23/24 通过，仅缺 `session.retain.mainView`。`0.3.1` 与 `0.3.2` 尚未发布（registry 最新为 `0.3.0-rc.4`），发布后才有对应矩阵列。运行代码未改；`scripts/contract-matrix.mjs`、`test/contract-matrix.test.mjs`、`docs/COMPAT.md`、`docs/RELEASE.md` 与两份 README 同步刷新。

## [0.8.15] - 2026-12-17

### Changed / 变更

- **Re-verified against DSH 0.3.0-rc.3**: the host moved to an rc release of 0.3.0 and every contract this plugin relies on was re-read on the publisher's own packages. The 0.3 line keeps the interfaces the plugin calls: the client module shape (`{ id, factory, meta() }`), renderer slot registration (`ctx.slots.inject` + `ctx.slots.register`), locale `register`/`bind`, connection RPC (`call`/`handle`) and the `/api` fetch route, the `conversation.input.right` list slot (`renderSlot('conversation.input.right', {})`, session scope), the conversation shell (`editor.getRootElement()`, `setDraft(DraftInput)`, `draftSnapshot` with `{ text, references, quotes }`), the sessions list snapshot (`byId`/`ids` with `cwd`/`retainedBy`/`updatedAt`), `sessions.scope`, `session/event`'s `user/message`, `session/disposed`, `commands.register` and `settings.describe({ redactSecrets })`. The session package still exposes `agent.session` and `Session.requestContext()`; `llm.stream(...)` still yields `text-delta` chunks and a terminal `finish` chunk. `session.retain.mainView` remains a runtime label, not a published contract in any claimed release. No runtime code changed; only a source comment and the client build's stylesheet newline normalization (CRLF → LF) were adjusted. `engines.dsh` was widened to `>=0.2.1-rc.1 <0.4.0-0`, the four published 0.3.0 releases (`0.3.0-alpha.1`, `0.3.0-rc.1`, `0.3.0-rc.2`, `0.3.0-rc.3`) joined the claimed list, and the matrix now covers 20 versions × 24 contracts = 480 cells: **448 present, zero required failures**, with all 32 non-present cells being the two documented optional contracts. `docs/COMPAT.md`, `docs/RELEASE.md` and both READMEs were refreshed.
- **已按 DSH 0.3.0-rc.3 重新核对**：宿主升到 0.3.0 的 rc 版本，插件依赖的每条契约都在发布者自己的包上重读。0.3 线保留了插件调用的接口：客户端模块形状（`{ id, factory, meta() }`）、renderer 的插槽注册（`ctx.slots.inject` + `ctx.slots.register`）、locale 的 `register`/`bind`、connection 的 RPC（`call`/`handle`）与 `/api` fetch 路由、`conversation.input.right` 列表槽（`renderSlot('conversation.input.right', {})`，session 作用域）、conversation shell（`editor.getRootElement()`、`setDraft(DraftInput)`、`draftSnapshot` 含 `{ text, references, quotes }`）、sessions 列表快照（`byId`/`ids` 带 `cwd`/`retainedBy`/`updatedAt`）、`sessions.scope`、`session/event` 的 `user/message`、`session/disposed`、`commands.register` 与 `settings.describe({ redactSecrets })`。session 包仍暴露 `agent.session` 与 `Session.requestContext()`；`llm.stream(...)` 仍产出 `text-delta` 块和终止 `finish` 块。`session.retain.mainView` 在任何声称版本中仍只是运行时标签、不是发布契约。运行代码未改，仅刷新了一处源码注释，并让客户端构建在提取样式时把 CRLF 归一为 LF。`engines.dsh` 放宽为 `>=0.2.1-rc.1 <0.4.0-0`，已发布的四个 0.3.0 版本（`0.3.0-alpha.1`、`0.3.0-rc.1`、`0.3.0-rc.2`、`0.3.0-rc.3`）加入声称列表，矩阵现覆盖 20 个版本 × 24 条契约 = 480 格：**448 格命中、0 条 required 失败**，32 格缺失全部是两条已文档化的 optional 契约。`docs/COMPAT.md`、`docs/RELEASE.md` 与两份 README 同步刷新。

## [0.8.14] - 2026-12-07

### Changed / 变更

- **Re-verified against DSH 0.2.3-alpha.4**: the host moved to alpha.4 and every contract this plugin relies on was re-read on the publisher's own packages. The delta from alpha.3 is additive or internal — client modules and the module manifest accept an optional `provides` factory map while `__ModuleLoader__.load` keeps its `{ id, chunk, deps, factory, meta }` shape; the session package drops unused model-catalog/workspace-path exports and types `readAttachment` as `Uint8Array<ArrayBuffer>`; conversation adds an optional `inheritedHistoryFolded` field plus `setInheritedHistoryFolded()`; the renderer stabilises slot error callbacks; commands, connection and locale only touch internals. No call the plugin makes was removed or renamed, so no runtime code changed. `0.2.3-alpha.4` joined the claimed version list (16 versions × 24 contracts = 384 cells, **356 present, zero required failures**; the 28 non-present cells are still the two documented optional contracts), and `docs/COMPAT.md`, `docs/RELEASE.md` and both READMEs were refreshed.
- **已按 DSH 0.2.3-alpha.4 重新核对**：宿主升到 alpha.4，插件依赖的每条契约都在发布者自己的包上重读。相对 alpha.3 全部是增量或内部改动——客户端模块与模块 manifest 新增可选的 `provides` 工厂表，`__ModuleLoader__.load` 仍收 `{ id, chunk, deps, factory, meta }`；sessions 包删掉未用的模型目录/工作区路径导出，`readAttachment` 返回类型改为 `Uint8Array<ArrayBuffer>`；conversation 新增可选 `inheritedHistoryFolded` 字段与 `setInheritedHistoryFolded()`；renderer 稳定了插槽错误回调；commands、connection、locale 只动内部实现。没有任何一项删除或改名插件调用的接口，故运行代码未改。`0.2.3-alpha.4` 已加入声称版本列表（16 版本 × 24 契约 = 384 格，**356 格命中、0 条 required 失败**，28 格缺失仍是两条已文档化的 optional 契约），`docs/COMPAT.md`、`docs/RELEASE.md` 与两份 README 同步刷新。

## [0.8.13] - 2026-11-30

### Changed / 变更

- **Version moved to 0.8.13 ahead of the first npm release**: nothing changed in runtime code, contracts or documentation since 0.8.12 — the claimed-version matrix still covers 15 DSH versions × 24 contracts = 360 cells with **333 present and zero required failures**, and `docs/COMPAT.md` describes exactly that. The bump reissues the same tree under a new version so the artifact published to npm matches this tag.
- **首次 npm 发布前把版本推进到 0.8.13**：相对 0.8.12 没有运行代码、契约或文档上的改动——声称版本矩阵仍覆盖 15 个 DSH 版本 × 24 条契约 = 360 格，**333 格命中、0 条 required 失败**，`docs/COMPAT.md` 描述一致。此次只是把同一份代码换版本号重新发布，使 npm 上的产物与本 tag 对应。

## [0.8.12] - 2026-11-30

### Changed / 变更

- **Re-verified against DSH 0.2.3-alpha.3**: the host moved to 0.2.3-alpha.3 and every contract this plugin relies on was re-read there. The delta from alpha.2 is additive — client modules gained package-local chunk `deps` and optional script/style isolation, the session list now hides subagent/side rows, `openView` takes a `ConversationFocus`, and the slots package moved its exports to the `/client` subpath. None of it removes or renames a call the plugin makes, so no runtime code changed. `0.2.3-alpha.3` joined the claimed version list (15 versions × 24 contracts = 360 cells, **333 present, zero required failures**; the 27 non-present cells are still the two documented optional contracts), and `docs/COMPAT.md` plus the README compatibility notes were refreshed.
- **已按 DSH 0.2.3-alpha.3 重新核对**：宿主升到 0.2.3-alpha.3，插件依赖的每条契约都在该版本上重读。相对 alpha.2 全部是增量变动——客户端模块新增包内 chunk `deps` 与可选脚本/样式隔离，会话列表开始隐藏子代理/side 行，`openView` 改收 `ConversationFocus`，slots 包导出迁到 `/client` 子路径；没有任何一项删除或改名插件调用的接口，故运行代码未改。`0.2.3-alpha.3` 已加入声称版本列表（15 版本 × 24 契约 = 360 格，**333 格命中、0 条 required 失败**，27 格缺失仍是两条已文档化的 optional 契约），`docs/COMPAT.md` 与 README 兼容性段落同步刷新。

## [0.8.11] - 2026-11-26

### Added / 新增

- **A contract matrix against every DSH version we claim**: `scripts/contract-matrix.mjs` (and `npm run compat`) downloads the publisher's own packages for each version `engines.dsh` claims and asserts that every host contract this plugin uses is still present, naming the file and line that proves it. The full run over all 14 claimed versions (0.2.1-rc.1 … 0.2.3-alpha.2, 24 contracts) reports **310 present cells and zero required failures**; the 26 non-present cells are the two contracts below, both of which already ship a fallback. Results and maintenance notes live in `docs/COMPAT.md`.
- **对每个声称支持的 DSH 版本做契约矩阵**：`scripts/contract-matrix.mjs`（`npm run compat`）对 `engines.dsh` 声称的每个版本，拉发布者自己的包，逐条断言本插件用到的宿主契约仍然存在，并指出证据文件与行。14 个声称版本（0.2.1-rc.1 … 0.2.3-alpha.2）× 24 条契约的实测为 **310 格命中、0 条 required 失败**；26 格缺失即下述两条，均已有回退。结果与维护说明见 `docs/COMPAT.md`。

### Fixed / 修复

- **Recall went empty when the host relabels `retainedBy`**: the session filter only accepted `retainedBy.mainView > 0`. No claimed DSH version declares that key — `retainedBy` is typed `Partial<Record<SessionReferenceSource, number>>` and the published sources never name it — so a host that renames the source would have left the candidate list empty and ↑ would silently do nothing. The filter now treats a finite positive `mainView` as retained, honours an explicit `0`/negative as "not the main view", and otherwise falls back to "any retained source is non-zero". Three client tests cover those branches.
- **宿主改叫 `retainedBy` 时召回变空**：会话过滤只认 `retainedBy.mainView > 0`。没有任何声称版本声明该键（类型是 `Partial<Record<SessionReferenceSource, number>>`，发布源码从不写它），宿主一旦改名候选列表就为空、按 ↑ 毫无反应。现在有限正值视为保留，显式 `0`/负数尊重宿主判定、排除，其余情况退回"任一 retainedBy 计数非零"。三个客户端测试覆盖这些分支。

### Changed / 变更

- `npm run compat` / `npm run compat:offline` added; both check the 14 claimed versions against the cached tarballs under the git-ignored `.tmp/compat/`.

## [0.8.10] - 2026-11-26

### Fixed / 修复

- **The host endpoint never mounted on DSH 0.2.3-alpha.2**: `registerChannel` read the connection service as `scope?.root?.connection` first. Alpha.2's cordis rejects `root` on a context that never injected it — `Error: cannot get property "root" without inject` — so the callback threw before `connection.fetch.register` ran, no route was ever mounted, and the client fell back to the legacy channel that 0.2.2 removed. The settings page and history then failed with `transport failure for /dsh-nonead-prompt-recall/settings.get: HTTP 405`. The connection now resolves through `scope.get('connection')` on the main path, with the `root` hop kept only as a `try`-guarded fallback; the `/prompt-recall` command's `commands` lookup got the same treatment.
- **DSH 0.2.3-alpha.2 上宿主端点从未挂载**：`registerChannel` 先用 `scope?.root?.connection` 取 connection。alpha.2 的 cordis 对未 inject `root` 的 context 直接抛 `Error: cannot get property "root" without inject`，回调在 `connection.fetch.register` 之前就中断，路由一个都没挂上，客户端只好回退到 0.2.2 已移除的旧通道，设置页与历史于是报 `transport failure for /dsh-nonead-prompt-recall/settings.get: HTTP 405`。连接改用 `scope.get('connection')` 作主路径，`root` 一跳降级为 `try` 兜底；`/prompt-recall` 命令取 `commands` 同样处理。

## [0.8.9] - 2026-11-26

### Changed / 变更

- **Stylesheets move into the client module's `meta()`**: DSH 0.2.2 gave client modules a `meta()` factory whose `stylesheets` map the renderer installs itself, tagging each node with `data-plugin` and `data-path`. The bundle now declares its three sheets there (`src/optimize-button.css`, `src/settings.css`, `src/settings-polish.css`), so the host owns injection and disposal instead of each factory appending a `<style>` by hand. The manual path stays for older hosts, and both helpers now return early when they find a `style[data-plugin="dsh-nonead-prompt-recall"]` node — without that check a 0.2.2+ host would get every selector twice.
- **样式改由客户端模块的 `meta()` 提供**：DSH 0.2.2 给客户端模块加了 `meta()` 工厂，其中的 `stylesheets` 由 renderer 自行安装，并给每个节点打上 `data-plugin` 与 `data-path`。bundle 现在在这里声明三段样式（`src/optimize-button.css`、`src/settings.css`、`src/settings-polish.css`），注入与销毁交给宿主，不再由各 factory 手写 `<style>`。旧宿主仍走手动注入；两个 helper 在发现 `style[data-plugin="dsh-nonead-prompt-recall"]` 节点时直接返回——没有这一步，0.2.2+ 宿主上每条选择器都会被装两遍。
- **Verified against DSH 0.2.3-alpha.2**: the host contracts this plugin touches were re-read on alpha.2 source — `connection.fetch.register` unchanged (`ConnectionFetchRoute` still `{ path, methods, requestBody, fetch }`, and `rpc.handle` still throws for third-party callers), `session/event` still delivers `(session, event)` with `user/message`'s `event.data` being the message itself, `commands.register`/`CommandResult` unchanged, and `ctx.slots.inject(name, () => ctx.slots.register(...))` still the documented registration path. No behavioural change was needed on any of them.
- **已对照 DSH 0.2.3-alpha.2 核查**：逐条重读了本插件涉及的宿主契约——`connection.fetch.register` 未变（`ConnectionFetchRoute` 仍是 `{ path, methods, requestBody, fetch }`，`rpc.handle` 对第三方调用方仍抛错），`session/event` 仍以 `(session, event)` 回调且 `user/message` 的 `event.data` 就是 message 本身，`commands.register`/`CommandResult` 未变，`ctx.slots.inject(name, () => ctx.slots.register(...))` 仍是文档化的注册方式。以上均无需改动。

## [0.8.8] - 2026-11-19

### Changed / 变更

- **Fetch carrier first, legacy channel second**: 0.8.7 tried `connection.rpc.handle` first and only fell back to `connection.fetch.register` after catching the webServer error. On DSH 0.2.2-alpha.3 and later that first call can never succeed — `connection`'s inject list is only `['credentials']`, and `dsh-base/cordis.patch.yml` adds no `webServer` row to it, so `owner.webServer` never resolves on that fiber — which meant every single startup paid one guaranteed throw before mounting the working route. Registration now tries the Fetch registry first and reaches for `rpc.handle` only when the host exposes no `connection.fetch` (0.2.1-rc.x / early 0.2.2). Behaviour is unchanged on both ends; only the startup path is quieter and one call shorter.
- **先试 Fetch 载具，再试旧通道**：0.8.7 先调 `connection.rpc.handle`，捕获 webServer 错误后才回落到 `connection.fetch.register`。在 DSH 0.2.2-alpha.3 及以后，第一次调用不可能成功——`connection` 的 inject 列表只有 `['credentials']`，而 `dsh-base/cordis.patch.yml` 也没有给它补 `webServer` row，所以 `owner.webServer` 在那条 fiber 上永远解析不到——等于每次启动都要先白抛一次异常才挂上真正可用的路由。现在改为优先 Fetch 注册表，只有宿主没有 `connection.fetch` 时（0.2.1-rc.x / 早期 0.2.2）才走 `rpc.handle`。两端行为不变，只是启动路径更安静、少一次调用。
- **Draft reads use documented facades**: reading the composer draft preferred `shell.draftSnapshot` and fell back to `shell.projection`, which is a `private get` in the host's type declarations. The fallback chain is now `draftSnapshot` → `state.getSnapshot().draft` → `projection`, so the private getter is only the last resort. The plain-text helper used by history capture follows the same order.
- **草稿读取改用官方 facade**：读取输入框草稿原本优先 `shell.draftSnapshot`、回落到 `shell.projection`，而后者在宿主类型声明里是 `private get`。现在回落链为 `draftSnapshot` → `state.getSnapshot().draft` → `projection`，私有 getter 只作最后兜底；历史捕获用的纯文本读取也按同一顺序。

## [0.8.7] - 2026-11-04

### Fixed / 修复

- **Settings page 404 on current DSH — the actual fix**: `connection.rpc.handle` cannot work on DSH 0.2.2-alpha.3 at all. The route it mounts uses `owner.webServer`, where the owner is the connection service's own fiber, so it throws `cannot get property "webServer" without inject` no matter which fiber the plugin calls from — the 0.8.6 retry attempt proved this with a log line. The host now mounts one exact `/api/dsh-nonead-prompt-recall` route through `connection.fetch.register` (that API only needs `owner.effect`), and the browser half posts to it, falling back to the legacy channel whenever the host exposes no fetch route. Older DSH keeps the channel; current DSH finally gets a working settings page, history recall and prompt optimization.
- **当前 DSH 上设置页 404 —— 真正的修复**：在 DSH 0.2.2-alpha.3 上，`connection.rpc.handle` 根本不可能成功。它挂路由时用的是 `owner.webServer`，而这个 owner 是 connection 服务自身的 fiber，所以无论插件从哪个 fiber 调用都会抛 `cannot get property "webServer" without inject`——0.8.6 的重试尝试已在日志里证实了这一点。宿主改为通过 `connection.fetch.register` 在 `/api/dsh-nonead-prompt-recall` 挂一条精确路由（该 API 只用 `owner.effect`，不需要 webServer），浏览器端向它 POST，宿主没有 fetch 路由时回退到旧通道。旧版 DSH 继续走通道，当前版本改走 fetch，设置页、历史召回与提示词优化都能用。

## [0.8.6] - 2026-11-04

### Fixed / 修复

- **Startup stall → safe mode (critical)**: the webServer fallback added in 0.8.5 retried unconditionally inside its `catch`, and `ctx.inject` invokes the callback synchronously once the dependency resolves. On a host whose `connection.rpc.handle` keeps rejecting, that recursed forever during `apply()`, kept the desktop starter busy past its 60-second watchdog, and dropped DSH into safe mode with this plugin disabled. The retry is now bounded to one extra attempt (`rpcRetried`); a second failure logs a single line and leaves the channel unregistered instead of looping. Covered by a regression test that activates the plugin against a host rejecting every `rpc.handle` call.
- **启动卡死 → 安全模式（严重）**：0.8.5 加的 webServer 兜底在 `catch` 里**无条件重试**，而 `ctx.inject` 在依赖就绪时是同步回调。当宿主的 `connection.rpc.handle` 一直拒绝时，`apply()` 会无限递归，桌面启动进程被占满直到 60 秒看门狗超时，DSH 进入安全模式并禁用本插件。现在重试上限为一次（`rpcRetried`），第二次失败只记一行日志并放弃注册，不再递归。已补回归测试：面对「每次 rpc.handle 都拒绝」的宿主，插件激活必须正常返回。

## [0.8.5] - 2026-11-04

### Fixed / 修复

- **Settings page stuck on "Loading…"**: the host registered the RPC channel inside `ctx.inject(['connection'], …)`, but DSH's `connection.rpc.handle` mounts its HTTP route through `owner.webServer` — with only `connection` declared, the registration threw `cannot get property "webServer" without inject`, the channel never existed, every `settings.get` failed, and the page rendered its `view === null` branch as "读取中…" forever. The channel is now registered under `['connection', 'webServer']`.
- **设置页永远停在「读取中…」**：宿主在 `ctx.inject(['connection'], …)` 里注册 RPC 通道，而 DSH 的 `connection.rpc.handle` 要通过 `owner.webServer` 挂载 HTTP 路由；只声明 `connection` 时注册会抛 `cannot get property "webServer" without inject`，通道根本不存在，`settings.get` 全部失败，页面的 `view === null` 分支就一直显示「读取中…」。现在改为在 `['connection', 'webServer']` 下注册。
- **A failed first load now says so**: the section kept rendering "Loading…" even after the fetch rejected, because the error only went into a note that the loading branch never rendered. A failed load now shows the real message plus a Retry button, instead of an endless spinner that looks like a slow host.
- **首次加载失败现在会明说**：取数被拒后页面仍一直显示「读取中…」，因为错误只写进了加载分支根本不渲染的 note。现在加载失败会显示真实错误信息与「重试」按钮，不再伪装成宿主很慢。

### Changed / 变更

- **Settings nav row**: the section registers at `order: 99`, so it sits directly above the desktop-only 桌面设置 row (the desktop plugin owns order 100; built-in sections use 0/10/15) instead of below it. The row's leading child is now hidden as a whole rather than only its `svg`: an empty wrapper stayed in the flex row and kept one extra `gap`, pushing our label ~8px further right than every native row.
- **设置项导航行**：section 改为 `order: 99`，直接排在「桌面设置」（桌面插件占用 100，内置分区为 0/10/15）之上，不再落到最后；行首子元素改为整体隐藏而非只隐藏 `svg`——空壳元素仍留在 flex 行里占一个 `gap`，导致文字比其它行多缩进约 8px。
- **Host compatibility (current and previous DSH)**: the channel is now registered through `connection` first — the contract every 0.2.1-rc.x / early-0.2.2 host understands — and re-registered from a `['connection', 'webServer']` fibre only when the host rejects that call with the webServer error (0.2.2-alpha.3 and later). Older hosts never take the retry path, so history recall and the settings page keep working on both.
- **宿主兼容（当前版本与之前版本）**：通道先按 `connection` 注册（0.2.1-rc.x / 早期 0.2.2 的契约都能满足），只有当宿主以 webServer 错误拒绝时，才改从 `['connection', 'webServer']` 的 fiber 重新注册（0.2.2-alpha.3 及以后）。旧宿主不会走重试分支，因此新旧两个版本的 DSH 都能正常使用历史召回与设置页。

## [0.8.4] - 2026-11-02

### Fixed / 修复

- **Every RPC failure collapsed into "invalid server-response failure"**: the host answered with `{ ok: false, error: { code, message } }`, but DSH's client requires `error.details` to be an object and otherwise throws `connection: invalid server-response failure` before the real message can reach the UI. A call to an endpoint the host did not serve therefore surfaced as an opaque connection error instead of "unknown endpoint". Both failure builders — the shared RPC channel (`lib/index.js`) and the optimize endpoint (`lib/optimize-host.js`) — now always carry `details`.
- **每次 RPC 失败都被折叠成「invalid server-response failure」**：宿主返回 `{ ok: false, error: { code, message } }`，而 DSH 客户端要求 `error.details` 必须是对象，否则会在真实消息到达界面前就抛 `connection: invalid server-response failure`。因此调用宿主未提供的端点时，界面显示的是不知所云的连接错误，而不是「unknown endpoint」。现在通道（`lib/index.js`）与优化端点（`lib/optimize-host.js`）两处失败构造都会带上 `details`。

## [0.8.3] - 2026-11-02

### Fixed / 修复

- **Settings page was boxed in twice**: the section root carried its own `max-width:800px`, `max-height:56vh` and `overflow-y:auto` on top of the host's `.options` column — which already supplies the 24px side gutters and the scroll container. The page therefore rendered inside a second, smaller scroll box instead of filling the settings panel. The root now lays out directly against the host column and owns no width, height or scrollbar.
- **设置页被套了两层容器**：section 根节点除了宿主的 `.options`（已自带 24px 左右内边距与滚动）之外，又自己加了 `max-width:800px`、`max-height:56vh`、`overflow-y:auto`，页面因此被塞进一个更小的内层滚动盒、没有铺满设置面板。现在根节点直接按宿主列布局，不再自带宽高与滚动条。

### Changed / 变更

- **Settings page layout**: the page fills the settings column as a **single full-width column** — header → status strip → capture settings → history management → prompt optimization (the last card at the bottom). The header gained a bottom divider, every card title a divider, rows a 13px rhythm with 32px-tall controls, cards a hover outline, and the empty list state an inset dashed panel instead of a bare line of text.
- **设置页布局**：页面铺满设置内容列，采用**单列全宽**——页头 → 运行状态 → 捕获设置 → 历史管理 → 提示词优化（最底部的一张卡）。页头加底部分隔线，每张卡片标题下加分隔线，行距 13px、控件高 32px，卡片加悬停描边，列表空状态由一行灰字改为内嵌虚线框。

## [0.8.2] - 2026-11-01

### Fixed / 修复

- **Boot failure after install**: the optimize button registered into `conversation.input.activity`, which DSH declares as a **single-occupant** slot and already mounts its voice-input button in. Registering a second occupant evicted it, left its client entry stuck in `loading`, and made the whole starter fail with `web boot: 1 entry did not activate` — DSH then dropped into recovery mode. The button now registers into the list slot `conversation.input.right` (compact controls before the submit action), which accepts a second cell safely.
- **安装后无法启动**：优化按钮原先注册进 `conversation.input.activity`，而该 slot 在 DSH 中是**单占用者**、并已被自带语音输入按钮占用；注册第二个占用者会顶掉它，使其客户端 entry 停在 `loading`，整个启动因此报 `web boot: 1 entry did not activate` 并进入恢复模式。现在改注册到列表型 slot `conversation.input.right`（提交按钮前的紧凑控件），可安全容纳第二个占用者。
- The style tag is now injected on the button's first render instead of during `apply()`, so plugin activation no longer writes to the document head while DSH is still settling the client roster.
- 样式表改在按钮首次渲染时注入，不再于 `apply()` 期间写 document head，插件激活不再打扰 DSH 结算客户端 roster。
- **Settings switch did nothing until Save**: flipping "Prompt optimization" only edited the page's local form, so leaving the page discarded it — the star stayed visible and reopening Settings showed the switch back on. The switch now writes `settings.set` on click (only the `optimize` block, so an unfinished edit elsewhere survives) and notifies the composer button immediately.
- **设置开关要按保存才生效**：「提示词优化」开关原先只改页面本地表单，离开页面即丢弃——四角星照旧显示、重进设置页开关又变回开。现在点击开关立即写入 `settings.set`（只提交 `optimize` 块，不覆盖其它未保存的编辑），并即时通知输入框按钮刷新。

### Changed / 变更

- The sparkle button now sits to the right of the model selector in the composer tool row. DSH renders that slot's outlet before the selector and gives every outlet anchor an inline `display:contents`, so the reorder is applied to the button itself (`order:1`) rather than to the anchor; it also no longer competes with DSH's voice-input button.
- 四角星按钮现在位于输入框工具行里、模型选择器**右侧**。DSH 会把该 slot 的锚渲染在选择器之前、且给每个锚内联 `display:contents`，因此重排发生在按钮自身（`order:1`）而不是锚上；它也不再与 DSH 自带的语音输入按钮争用同一插槽。
- While an optimization runs the button now shows a spinning arc, so a click has visible feedback for the whole request; the undo arrow still appears only after a successful rewrite. The rotation is a CSS animation pinned with `transform-box:view-box` + `transform-origin:50% 50%`: Chromium ignores the pivot inside an SMIL `<animateTransform type="rotate">` and orbits the arc about the origin (measured: the arc's bounding-box centre travelled 21 px per cycle), whereas the CSS form rotates in place at the viewBox centre (measured drift 0 px). A click that cannot start (no composer shell or RPC) reports a failure toast instead of doing nothing.
- 优化进行中按钮显示**旋转圆弧**，整段请求期间都有可见反馈；撤销箭头仍在改写成功后才会出现。旋转是 CSS 动画，用 `transform-box:view-box` + `transform-origin:50% 50%` 把圆心钉在 viewBox 中心：Chromium 会忽略 SMIL `<animateTransform type="rotate">` 里的圆心、退化成绕原点公转（实测圆弧包围盒中心每周期漂移 21px），而 CSS 形式是原地自转（实测漂移 0px）。点击无法开始（取不到输入框或 RPC）时改为弹出失败提示，不再静默无反应。

## [0.8.0] - 2026-11-01

### Added / 新增

- **Prompt optimization**: a sparkle button sits between the model selector and Send (`conversation.input.activity`). Clicking it rewrites the composer draft with the session model; the original stays visible while the request runs, a successful rewrite replaces it exactly once, and nothing is sent for you — the result waits in the composer.
- **提示词优化**：模型选择器与发送键之间新增四角星按钮（`conversation.input.activity` 插槽）。点击后用当前会话模型改写输入框草稿；请求期间原文保持可见，成功才替换一次，绝不代你发送，结果停在输入框等你自己按发送。
- `@` reference chips are masked as `⟦C1⟧` sentinels so their content never reaches the model; the response is validated (count and order) and the chips are re-inserted at their new offsets, or the whole result is discarded with a toast.
- `@` 引用以 `⟦C1⟧` 哨兵遮罩后不进入模型输入；响应按数量与顺序校验，通过才把 chip 写回新位置，否则整次结果作废并提示。
- Attachments and images neither block the action nor participate in the rewrite; the button is disabled only when the text segment is empty or longer than 8000 characters.
- 附件与图片既不禁用也不参与改写；只有文本段为空或超过 8000 字符时才禁用按钮。
- Undo: after a successful rewrite the icon becomes an undo arrow and restores the original draft (references included) once; editing or sending discards the snapshot.
- 撤销：改写成功后图标变为返回箭头，可一次性还原原文（含引用）；编辑或发送即作废快照。
- New read-only RPC `optimize.prompt` serves the built-in model prompt with its version and character count.
- 新增只读 RPC `optimize.prompt`，返回内置模型提示词、版本号与字符数。

### Changed / 变更

- Settings → 提示词历史 gains a **Prompt optimization** card: an enable switch (default on) and a read-only prompt viewer (version badge, character count, copy). Saving re-reads the setting in the composer without a page refresh.
- 设置 → 提示词历史新增「提示词优化」卡片：启用开关（默认开）与只读提示词查看器（版本、字符数、复制）；保存后输入框无需刷新即生效。
- The optimization runs as an independent auxiliary model call: it does not join the conversation turn queue, so it stays available while an answer is streaming, and cancelling one never stops the other.
- 优化是一次独立的辅助模型调用，不进会话回合队列：助手正在输出时照常可用，取消优化不会停止回答。
- Optimization copy ships in all eight languages (`src/i18n-optimize.js`, 24 keys) and is merged into the settings dictionary.
- 优化相关文案覆盖八语言（`src/i18n-optimize.js`，24 个键），合并进设置页字典。

### Tests / 测试

- 122 tests (0.7.0 had 75): host RPC branches with a fake LLM, sentinel masking/unmasking, client disable rules and outcome mapping, dictionary key-set merge, and optimize settings persistence.
- 测试 122 项（0.7.0 为 75）：假 LLM 的宿主 RPC 分支、哨兵遮罩/还原、客户端禁用与结果映射、字典键集合并、优化设置持久化。

## [0.7.1] - 2026-11-01

### Changed / 变更

- README header refresh: the language switch line sits directly under the title, followed by two badge rows — npm version / downloads / CI / tag / stars / license, then node / dsh / tests / languages / platform — in the same style as the project's other DSH plugins.
- README 头部改版：语言切换行紧贴标题，其下两行徽章（npm 版本/下载量、CI、tag、stars、license；node、dsh、tests、languages、platform），与本项目其他 DSH 插件保持一致。
- `docs/RELEASE.md` now records the real publish state (0.7.0 released, 0.7.1 prepared).
- `docs/RELEASE.md` 的发布状态改为记录真实状态（0.7.0 已发布、0.7.1 待发布）。

### Notes / 说明

- Docs-only patch: no runtime, storage or behaviour change.
- 仅文档改动，不涉及运行时、存储或行为变化。

## [0.7.0] - 2026-10-29

### Added / 新增

- Full UI localization for the eight languages DSH ships — Simplified Chinese, English, Japanese, Spanish, French, German, Russian and Brazilian Portuguese. The settings page, the `/prompt-recall` output and the plugin title/description follow the desktop app language (Settings → General → Language, persisted as `locale.preference`).
- 界面完整支持 DSH 内置的八种语言（简体中文、英文、日语、西班牙语、法语、德语、俄语、巴西葡萄牙语）：设置页、`/prompt-recall` 输出与插件标题/描述都跟随桌面程序语言（设置 → 通用 → 语言，持久化为 `locale.preference`）。
- `src/i18n.js` registers the settings dictionaries through `ctx.locale.register`; `lib/i18n.js` renders command text, normalizing `zh-CN` / `pt-BR` / `en_US` to `zh` / `pt` / `en` and falling back to `en`.
- 新增 `src/i18n.js`（经 `ctx.locale.register` 注册设置页字典）与 `lib/i18n.js`（归一 `zh-CN` / `pt-BR` / `en_US`，缺翻译回退 `en`）。
- New `locale/{ja,es,fr,de,ru,pt}.json` metadata files complete the eight-language Plugins-page set.
- 新增 `locale/{ja,es,fr,de,ru,pt}.json` 元数据，凑齐插件页的八种语言。

### Changed / 变更

- `/prompt-recall` messages are table-driven instead of hard-coded zh/en string pairs, so every message follows the active language.
- `/prompt-recall` 的消息改为查表渲染，不再写死 zh/en 双语字符串，所有消息都随当前语言。

### Tests / 测试

- New `test/i18n.test.mjs` checks key parity, placeholder parity and zero-width characters across all eight languages; the host test asserts the command follows the language preference (75 tests total).
- 新增 `test/i18n.test.mjs` 校验八种语言的键集、占位符一致性与零宽字符；宿主测试断言命令随语言偏好切换（共 75 项）。

## [0.6.3] - 2026-10-28

### Added / 新增

- `repository`, `homepage` and `bugs` metadata, so the npm page links back to GitHub and accepts issue reports.
- 补充 `repository`、`homepage`、`bugs` 元数据，npm 页面可跳回 GitHub 仓库并接受 Issue。

### Changed / 变更

- Install docs now lead with the npm registry (`dsh plugin add dsh-nonead-prompt-recall`), keep the plugin-page local-directory path for the `desktop` profile, and use the current checkout path (`D:/MyProgram/GitHub/...`).
- 安装文档改为优先 npm registry 安装，保留 `desktop` profile 的插件页本地目录方式，并把示例路径改为当前仓库位置（`D:/MyProgram/GitHub/...`）。
- `docs/RELEASE.md` documents the real publish state, the proof-of-presence / `0.0.0-stage` placeholder behaviour and the registry-readback checks.

## [0.6.2] - 2026-10-28

### Fixed / 修复

- Dark-theme parity for the settings page: it referenced theme variables DSH never defines (`--dsw-alias-bg-l1`, `--dsw-alias-bg-l2`, `--dsw-alias-brand-primary-hover`), so every surface fell back to hard-coded light colors and rendered as a white card on a dark dialog.
- 设置页深色模式适配：原样式引用了 DSH 未定义的变量（`--dsw-alias-bg-l1`、`--dsw-alias-bg-l2`、`--dsw-alias-brand-primary-hover`），深色下全部回退到写死的浅色值，卡片在深色对话框中呈白底。
- Surfaces now use real design tokens (`--dsw-alias-bg-layer-1/2`, `--dsw-alias-border-l2`, `--dsw-alias-button-info-fill/-hover`, `--dsw-alias-label-primary-foreground`, `--dsw-alias-state-*`, `--dsw-alias-switch-thumb`, `--dsw-alias-scrollbar-bg-l2`, `--dsw-shadow-lv1`), and brand tints are derived with `color-mix()` so one rule set serves both themes.
- 表面改用真实设计 token（`--dsw-alias-bg-layer-1/2`、`--dsw-alias-border-l2`、`--dsw-alias-button-info-fill/-hover`、`--dsw-alias-label-primary-foreground`、`--dsw-alias-state-*`、`--dsw-alias-switch-thumb`、`--dsw-alias-scrollbar-bg-l2`、`--dsw-shadow-lv1`），品牌色浅底由 `color-mix()` 派生，一套规则同时服务明暗两色。
- Hard-coded colors removed from the status dot, switch, danger button, success/error notes, badge, logo gradient, card shadow and focus ring; light fallbacks on token references were dropped so a missing variable can no longer silently revert to a light value.
- 移除状态点、开关、危险按钮、成功/错误提示、徽章、logo 渐变、卡片阴影与焦点环中的硬编码颜色，并去掉 token 的浅色回退值，避免变量缺失时静默退回浅色。

## [0.6.1] - 2026-10-27

### Added / 新增

- A dedicated history glyph for the settings nav row (replaces DSH's generic gear): the row is marked by its localized label and the gear is swapped with a CSS-masked history icon.
- 设置左侧「提示词历史」改用历史图标（时钟+回溯箭头），替换 DSH 默认齿轮：按本地化标签标记该行，再用 CSS mask 换图标。
- `engines.dsh` compatibility range and a `docs/RELEASE.md` pre-release checklist.
- 增加 `engines.dsh` 兼容范围与 `docs/RELEASE.md` 发布前检查清单。

### Changed / 变更

- Settings page visual refresh: identity header with logo/version, four stat tiles, unit-suffixed inputs, primary import action, toolbar above the list, focus rings and hover states, and an internal 56vh scroll area.
- 设置页视觉重构：带图标与版本的页头、四块状态卡、带单位的数字输入、导入主按钮、操作栏前置到列表之前、焦点环与悬停态、内部 56vh 滚动。

### Fixed / 修复

- `history.importPayload` rejects a payload larger than 8MB and caps imported `sessionId` metadata at 200 characters.
- `history.importPayload` 拒绝超过 8MB 的载荷，导入的 `sessionId` 元数据截断到 200 字符。
- Removed the unused `history.import` RPC (arbitrary host file read) now that the settings page imports via payload; the command keeps host-side file import.
- 移除已无用的 `history.import` RPC（任意宿主文件读取）；命令面仍保留宿主侧文件导入。

## [0.6.0] - 2026-10-27

### Changed / 变更

- Settings-page export/import now use the same browser primitives as the marketplace backup page: export returns an in-memory payload and downloads it via a Blob + `<a download>`; import uses a hidden `<input type="file">`, parses the file client-side and shows a preview before merging.
- 设置页导出/导入改用插件市场备份页同款浏览器机制：导出返回内存载荷并经 Blob + `<a download>` 下载；导入用隐藏 `<input type="file">`，客户端解析后先预览再合并。
- Import preview shows the file name, entry count and source workspace, with explicit 确认导入 / 取消 actions.
- 导入预览显示文件名、条数、来源工作区，并提供「确认导入 / 取消」。
- `/prompt-recall export [dir]` and `import <file>` keep working for the command surface (host-side files).
- 命令面 `/prompt-recall export [dir]` 与 `import <file>` 仍保留（宿主侧文件）。

### Removed / 移除

- The old settings export/import row (path input + browse + import) and its `dialog.pick` RPC / `exportDir` setting.
- 移除旧的设置页导出/导入行（路径输入 + 浏览 + 导入）及其 `dialog.pick` RPC / `exportDir` 设置。

## [0.5.0] - 2026-10-27

### Added / 新增

- User-selectable export directory and import file in the settings page: native Electron directory/file picker when available, plus a paste-an-absolute-path fallback.
- 设置页支持自选导出目录与导入文件：可用系统选择器（Electron）或直接粘贴绝对路径。
- `dialog.pick` RPC with a structured `unsupported` result, so non-Electron hosts degrade to the text field instead of failing.
- `dialog.pick` RPC：非 Electron 宿主返回 `unsupported`，界面自动退化为路径输入框。
- `exportDir` is persisted in `settings.json` and remembered after a successful export.
- `exportDir` 持久化到 `settings.json`，导出成功后自动记住。

### Changed / 变更

- `/prompt-recall export [dir]` and `/prompt-recall import <file|absolute path>` accept custom locations too.
- `/prompt-recall export [dir]` 与 `import <file|绝对路径>` 同步支持自定义位置。

## [0.4.1] - 2026-10-27

### Fixed / 修复

- Trimming (max entries / retention) is now written back to disk and expired entries are pruned on read, so limits survive a restart and exports match the UI.
- 上限/保留天数的裁剪现在会回写磁盘，并在读取时清理过期条目：重启后不会「复活」旧条目，导出内容与界面一致。
- Settings write failures are reported to the caller and the host log instead of being swallowed as a successful save.
- 设置写盘失败不再被吞成「已保存」，调用方与宿主日志都能看到错误。
- `/prompt-recall` command registration handles hosts whose `register()` returns a promise of a disposer.
- `/prompt-recall` 命令注册兼容 `register()` 返回 disposer Promise 的宿主。
- `settings.get` rejects a non-absolute `cwd` instead of silently returning an empty workspace.
- `settings.get` 对非绝对路径 `cwd` 返回错误，不再静默当作空工作区。

### Changed / 变更

- The settings page validates the numeric ranges, disables Save while invalid, adds a Refresh button and aria labels.
- 设置页增加数值校验（非法时禁用保存）、刷新按钮与无障碍标签。

## [0.4.0] - 2026-10-27

### Added / 新增

- A dedicated settings page in the DSH settings dialog (`settings.section` slot), named **提示词历史 / Prompt History**, with a designed single-page layout.
- 设置对话框左侧新增独立页面「提示词历史」，单页完成全部管理与配置。
- Page contents: capture status, workspace entry count, storage path, capture switch, per-workspace cap, retention days, recent prompts, export / import / clear.
- 页面包含：捕获状态、工作区条数、存储位置、捕获开关、条数上限、保留天数、最近提示词、导出/导入/清空。
- Settings-page RPC endpoints (`settings.get`, `settings.set`, `history.clear`, `history.export`, `history.import`) shared with the command surface.
- 设置页 RPC 端点与命令面共用同一套动作。

## [0.3.0] - 2026-10-27

### Added / 新增

- `/prompt-recall` command: `status`, `on`/`off`, `max <n>`, `keep <days>`, `clear confirm`, `export`, `import <file>`, `reset`.
- `/prompt-recall` 命令：状态、开关、上限、保留天数、清空确认、导出、导入、恢复默认。
- Persistent settings (`plugin-data/<plugin>/settings.json`): capture toggle, per-workspace entry cap, retention days.
- 持久化设置：捕获开关、每工作区条数上限、保留天数。
- Workspace clear and JSON export/import under `plugin-data/<plugin>/exports/`.
- 工作区清空与 JSON 导出/导入（`plugin-data/<plugin>/exports/`）。
- Import dedupes exact entries (timestamp + text) and rejects path traversal.
- 导入按「时间戳 + 文本」精确去重，并拒绝路径穿越。

## [0.2.0] - 2026-10-27

### Added / 新增

- English + Simplified Chinese plugin metadata (`locale/en.json`, `locale/zh.json`) and bilingual docs (`README.md`, `README.zh.md`).
- 中英双语插件元数据与文档。
- `node scripts/build-client.mjs --check` verifies the generated bundle is in sync with `src/`.
- 构建脚本新增 `--check`，校验产物与源码同步。
- Plugin-boundary end-to-end test: capture a prompt in the host, then recall it through the client keyboard bridge.
- 插件边界端到端测试：宿主捕获提示词，客户端按键召回。

### Fixed / 修复

- Recalling a prompt that the composer normalizes (e.g. strips `@reference` placeholders) no longer stops the walk; comparisons use the effective text.
- 引用类提示词被 composer 规范化后，继续按 ↑ 不再中断。
- Two quick ↑ presses before the first history fetch resolves now advance two entries instead of one.
- 首次拉取历史期间连按 ↑ 不再丢步。
- An in-flight fetch can no longer overwrite text the user typed and cleared.
- 在途历史请求不再覆盖用户新输入。
- Host rejects non-absolute `cwd` values from the browser.
- 宿主拒绝非绝对路径的 `cwd`。
- History write/quarantine failures are reported through `onError` instead of being swallowed.
- 历史写入/损坏隔离失败不再静默，经 `onError` 上报。

### Changed / 变更

- `PLUGIN_VERSION` is derived from `package.json` (single source of truth).
- `PLUGIN_VERSION` 改为从 `package.json` 读取，消除手抄漂移。
- RPC channel is the absolute path `/dsh-nonead-prompt-recall` (bare names are rejected by the host).
- RPC 通道改为绝对路径 `/dsh-nonead-prompt-recall`。
- License is now MIT.
- 许可证改为 MIT。

## [0.1.0] - 2026-10-27

### Added / 新增

- Initial release: ↑/↓ prompt history recall in the composer, per-workspace persistence, atomic JSON storage.
- 首个版本：输入框 ↑/↓ 提示词历史召回，按工作区持久化，原子写入。
