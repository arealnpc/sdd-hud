# sdd-hud

> **Know which SDD stage your AI agent is on — without asking.**
>
> （不用开口问，一眼看到 Agent 做到了哪一步。）

🌐 **Homepage / 在线演示**: <https://arealnpc.github.io/sdd-hud/>

A live heads-up display for Spec-Driven Development on [DeepSeek Harness](https://github.com/deepseek-ai) (DSH): one thin bar docked above the composer tracks the mainstream SDD pipeline — **requirements → design → tasks → implementation → verification → delivery** — and stays in sync with what the agent is *actually doing*, in real time.

```
┌──────────────────────────────────────────────────────────────────┐
│ SDD   ●──●──●──◐──○──○   技术设计 · 设计文档输出        ⬤  2/6  ▾ │
└──────────────────────────────────────────────────────────────────┘
        ✓ 需求分析  ✓ 任务规划   ◐ = active stage (pulsing)
                                  ⬤ = agent working indicator
```

Click the bar to expand full details: per-stage activity checklists, the agent's current todos, its last tool call, and any SDD artifacts found in your workspace (`spec.md`, `plan.md`, `tasks.md`, …).

## Why it's different

| | Ordinary progress components | sdd-hud |
|---|---|---|
| Sync | Manual / polling | **DSH-native session projections** — zero polling, event-driven push |
| Truth source | You update it | The **agent itself reports** stage transitions via a registered tool |
| Ambience | Static | Live `todo_write` list, agent running state, last tool activity |
| Continuity | Session-only | Persists to `.dsh-sdd-status.json` in the workspace + scans SDD artifacts |
| Footprint | Panels / overlays | One 36px collapsible strip in the official dock seat (`conversation.input.dock`) |

## How it works

```
┌──────────────┐  tool call    ┌─────────────────────┐  presentationMeta
│  The agent   │ ────────────▶ │  sdd_status_update  │ ──────────────┐
│ (SDD work)   │               │  (dynamic Tool)     │               ▼
└──────┬───────┘               └──────────┬──────────┘      session log event
       │ todo_write / turns / tools        │ write                 │
       ▼                                   ▼                       ▼
┌─────────────────────┐   ┌──────────────────────┐   ┌───────────────────────┐
│  session events     │   │  .dsh-sdd-status.json│   │ sessionProjections    │
│  (the session log)  │   │  (workspace file)    │   │ fold (pure, replayable)│
└─────────┬───────────┘   └──────────┬───────────┘   └───────────┬───────────┘
          │                          │ read (RPC seed)           │ push frame
          └────────────┬─────────────┴──────────────▶────────────┤
                       ▼                                            ▼
              ┌────────────────────────────────────────────────────────┐
              │  conversation.input.dock  ·  SDD status bar (Client)  │
              └────────────────────────────────────────────────────────┘
```

- **Host half** (`src/host.js`) registers a session projection unit (`sddStatus`) that folds the session log — `todo/write`, `turn/start|end`, `tool/call`, and the `sdd_status_update` tool's result metadata — into the displayed state. Any committed event pushes to the page over DSH's native projection channel: **no polling, no custom websockets**.
- **`sdd_status_update` tool** is registered for the model. As the agent works, it calls the tool at stage transitions; the whole post-change state rides the tool result's `meta` into the session log (whole-value rule), so the fold — and the bar — update live. The same state is written to `.dsh-sdd-status.json` for cross-session continuity.
- **Client half** (`src/client.js`) renders the bar in `conversation.input.dock` (the same seat the shipped goal bar and todo strip use) and reads live state through the standard `useProjection('sddStatus')` prop. On mount it seeds from a package-private RPC (`sddStatus/get`) that snapshots the projection, reads the persisted file, and scans the workspace for SDD artifacts.

## Install

Quick install with the `dsh` CLI (then enable the bundle in the **Plugins** page if it is not active yet):

```sh
dsh plugin --profile web add github:arealnpc/sdd-hud
```

Three forms, same data (all read/write `.dsh-sdd-status.json` and the same `sdd_status_update` tool):

### ① dsh plugin CLI / any DSH Plugin Directory entry (root git install)

```sh
dsh plugin --profile web add github:arealnpc/sdd-hud
```

The repository root is the bundle package (`package.json` declares `dsh.bundle.patch`): every session in the profile gets the bar, it survives restarts.

### ② From a plugin market index (Discover tab)

Add this market index URL in **Plugins → Discover** (enable **Custom plugin indexes** under Experimental plugins first), search `sdd`, install:

```
https://arealnpc.github.io/sdd-hud/market/index.json
```

Publishing details in [docs/PUBLISH.md](docs/PUBLISH.md).

### ③ As a dynamic session plugin (no install)

sdd-hud is also a **dynamic Cordis plugin** for a DSH session — no build step, no dependencies. In a DSH conversation, just ask the agent:

> Load the plugin from https://github.com/arealnpc/sdd-hud : read `src/host.js` and `src/client.js`, define a new plugin via `cordis_define` (prefix `sdd`, code.host = host.js content, code.client = client.js content), then `cordis_run` it. I'll approve it in the UI.

The standard flow:

1. **Define & run** — the agent calls `cordis_define` + `cordis_run`; you approve the run in the UI (single check mark authorizes the current version).
2. **The bar appears** above the composer, showing the 6-stage pipeline.
3. **Work as usual** — the agent reports progress through `sdd_status_update` as it completes stages; ambient info (todos, running state, last tool call) syncs automatically.
4. **Come back tomorrow** — a new session picks up the persisted `.dsh-sdd-status.json` plus a scan of your workspace's SDD artifacts (dynamic form only).

> Note: dynamic plugins live for the current DSH process. Re-activate per session (one sentence to the agent); the persisted status file keeps project state across sessions.

## The pipeline (v1: mainstream SDD)

| # | Stage | id | Activities |
|---|-------|----|-----------|
| 1 | 需求分析 Requirements | `requirements` | 需求澄清与调研 `clarify` · 规格文档输出 `spec` |
| 2 | 技术设计 Design | `design` | 技术方案调研 `explore` · 设计文档输出 `doc` · 设计评审 `review` |
| 3 | 任务规划 Tasks | `tasks` | 任务拆解 `breakdown` · 任务清单确认 `confirm` |
| 4 | 实现执行 Implementation | `implementation` | 编码实现 `code` · 代码自查 `selfcheck` |
| 5 | 测试验证 Verification | `verification` | 功能测试 `test` · 缺陷修复 `fix` · 验收确认 `accept` |
| 6 | 交付发布 Delivery | `delivery` | 文档收尾 `wrapup` · 发布交付 `release` |

Stage statuses: `pending` · `active` · `completed` · `blocked`
Activity statuses: `pending` · `in_progress` · `completed` · `skipped`

## Tool reference — `sdd_status_update`

All parameters optional; at least one meaningful field recommended.

| Parameter | Type | Effect |
|---|---|---|
| `requirement` | string | Sets the requirement title shown in the bar/panel |
| `stage` | string | Current stage id. **Stages before it are auto-marked completed** (linear convenience); the stage becomes `active` |
| `activity` | string | Current activity within that stage; earlier activities in the stage auto-complete |
| `note` | string | Free-text note attached to the current stage |
| `stageStatus` | object | Explicit overrides: `{stageId: "pending"\|"active"\|"completed"\|"blocked"}` |
| `activityStatus` | object | Explicit overrides: `{activityId: "pending"\|"in_progress"\|"completed"\|"skipped"}` |

Example (what the agent would emit):

```json
{ "requirement": "用户登录功能", "stage": "design", "activity": "doc",
  "note": "分析已完成，正在输出设计文档" }
```

→ requirements auto-completes, design goes active with 设计文档输出 in progress, the bar updates on screen instantly.

## Persisted format

`.dsh-sdd-status.json` (workspace root, git-ignored; see [`examples/status.example.json`](examples/status.example.json)):

```json
{ "requirement": "…", "updatedAt": 1796873119000, "flow": [ { "id": "design", "name": "技术设计",
  "status": "active", "note": null, "updatedAt": 1796873119000,
  "activities": [ { "id": "explore", "name": "技术方案调研", "status": "completed" }, … ] }, … ] }
```

## Roadmap

- [ ] **Custom flows** — user-defined stages/activities per project (`.dsh-sdd-flow.json`), loaded instead of the built-in mainstream pipeline
- [ ] **Multiple templates** — company-specific presets (需求/测试/发布 variants)
- [ ] **Stage inference** — auto-derive stage from SDD artifacts already present in the workspace
- [ ] **i18n** — EN labels alongside the current 中文 set
- v1 deliberately ships the fixed mainstream pipeline as **structured data** (`flowDefinition()` in `src/host.js`) precisely so these extensions are data changes, not rewrites.

## Requirements

- DeepSeek Harness (DSH) with the Cordis plugin runtime (`cordis_define` / `cordis_run` tools), `sessionProjections` host service, and the `conversation.input.dock` client slot — all part of the standard DSH composition.

## 中文说明

**sdd-hud** 是一个 DeepSeek Harness（DSH）动态插件：在会话输入框上方常驻一条 36px 的 SDD 流程进度条，展示主流 SDD 六阶段（需求分析→技术设计→任务规划→实现执行→测试验证→交付发布）及阶段内活动进展。

**使用**：在 DSH 会话里让 agent 读取本仓库 `src/host.js`、`src/client.js`，作为 `cordis_define` 的 `code.host` / `code.client` 定义插件并 `cordis_run` 运行（页面上批准一次即可）。此后 agent 通过 `sdd_status_update` 工具汇报阶段推进，进度条经 DSH 原生会话投影**实时无轮询**刷新；当前 todo、运行状态、最近动作等环境信息自动上屏；状态持久化到工作区 `.dsh-sdd-status.json`，跨会话延续，另附工作区 SDD 工件（spec.md / plan.md / tasks.md）扫描。

设计哲学是 HUD（平视显示器）：关键信息常驻视野、绝不遮挡主任务——默认折叠一条，点击展开全量详情。
