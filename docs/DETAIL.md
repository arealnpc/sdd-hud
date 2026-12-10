# SDD status HUD

A heads-up display for Spec-Driven Development: one thin bar docked above the message composer shows where the current requirement stands in the mainstream SDD pipeline, live-synced with what the agent is actually doing.

## What you see

- **Collapsed strip (default)**: a six-dot stepper — 需求分析 → 技术设计 → 任务规划 → 实现执行 → 测试验证 → 交付发布 — plus the current stage and activity, the completed-stage count (e.g. `3/6`), and a pulsing dot while the agent is working.
- **Expanded panel (click the strip)**: each stage with its activity checklist and status, the requirement title, and a "当前工作" section with the agent's in-progress todos, running state, and last tool call.

## How it syncs (no polling)

1. The Host half registers a session projection (`sddStatus`) that folds the session log — `todo_write`, turn start/end, tool calls — so ambient state updates reach the bar through DSH's native projection push.
2. The `sdd_status_update` model tool lets the agent report stage transitions as it works. Setting `stage` auto-completes the stages before it; `stageStatus` / `activityStatus` override explicitly. The whole post-change state rides the tool result into the session log, and the bar updates instantly.
3. Each update is also persisted to `.dsh-sdd-status.json` in the workspace; on a new session the first `sdd_status_update` call restores the flow from it.

## Usage

After installing, open any session — the bar appears above the composer. Then just work with the agent; it reports SDD stage progress through the tool, and the bar follows. Example tool call the model makes:

```json
{ "requirement": "用户登录功能", "stage": "design", "activity": "doc", "note": "分析已完成，正在输出设计文档" }
```

## v0.1 limitations

- The stage/activity names are Chinese; full locale support is planned.
- Cross-session display restores after the agent's first `sdd_status_update` call in the new session (the persisted file is merged then); workspace SDD artifact scanning (spec.md / plan.md / tasks.md) is planned for a later version together with a Host Remote.
- Tested on DeepSeek Harness with the standard web profile.
