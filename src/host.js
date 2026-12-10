var STATUS_FILE = '.dsh-sdd-status.json';
var STAGE_IDS = ['requirements', 'design', 'tasks', 'implementation', 'verification', 'delivery'];
var STAGE_STATUS = ['pending', 'active', 'completed', 'blocked'];
var ACT_STATUS = ['pending', 'in_progress', 'completed', 'skipped'];
var ARTIFACT_FILES = [
  { file: 'spec.md', stage: 'requirements' },
  { file: 'requirements.md', stage: 'requirements' },
  { file: 'sdd.md', stage: 'requirements' },
  { file: 'SDD.md', stage: 'requirements' },
  { file: 'design.md', stage: 'design' },
  { file: 'plan.md', stage: 'design' },
  { file: 'tasks.md', stage: 'tasks' },
  { file: 'test-report.md', stage: 'verification' },
  { file: 'tests.md', stage: 'verification' }
];

function flowDefinition() {
  return [
    { id: 'requirements', name: '需求分析', activities: [
      { id: 'clarify', name: '需求澄清与调研' },
      { id: 'spec', name: '规格文档输出' }
    ] },
    { id: 'design', name: '技术设计', activities: [
      { id: 'explore', name: '技术方案调研' },
      { id: 'doc', name: '设计文档输出' },
      { id: 'review', name: '设计评审' }
    ] },
    { id: 'tasks', name: '任务规划', activities: [
      { id: 'breakdown', name: '任务拆解' },
      { id: 'confirm', name: '任务清单确认' }
    ] },
    { id: 'implementation', name: '实现执行', activities: [
      { id: 'code', name: '编码实现' },
      { id: 'selfcheck', name: '代码自查' }
    ] },
    { id: 'verification', name: '测试验证', activities: [
      { id: 'test', name: '功能测试' },
      { id: 'fix', name: '缺陷修复' },
      { id: 'accept', name: '验收确认' }
    ] },
    { id: 'delivery', name: '交付发布', activities: [
      { id: 'wrapup', name: '文档收尾' },
      { id: 'release', name: '发布交付' }
    ] }
  ];
}

function freshFlow() {
  return flowDefinition().map(function (stage) {
    return {
      id: stage.id, name: stage.name, status: 'pending', note: null, updatedAt: null,
      activities: stage.activities.map(function (a) { return { id: a.id, name: a.name, status: 'pending' }; })
    };
  });
}

function sanitizeFlow(input) {
  if (input === null || typeof input !== 'object' || !Array.isArray(input)) return null;
  var defs = flowDefinition();
  var out = [];
  for (var i = 0; i < defs.length; i++) {
    var def = defs[i];
    var src = null;
    for (var j = 0; j < input.length; j++) {
      if (input[j] !== null && typeof input[j] === 'object' && input[j].id === def.id) { src = input[j]; break; }
    }
    var stage = { id: def.id, name: def.name, status: 'pending', note: null, updatedAt: null, activities: [] };
    if (src !== null) {
      if (STAGE_STATUS.indexOf(src.status) !== -1) stage.status = src.status;
      if (typeof src.note === 'string') stage.note = src.note;
      if (typeof src.updatedAt === 'number') stage.updatedAt = src.updatedAt;
    }
    for (var k = 0; k < def.activities.length; k++) {
      var adef = def.activities[k];
      var act = { id: adef.id, name: adef.name, status: 'pending' };
      if (src !== null && Array.isArray(src.activities)) {
        for (var m = 0; m < src.activities.length; m++) {
          var sa = src.activities[m];
          if (sa !== null && typeof sa === 'object' && sa.id === adef.id) {
            if (ACT_STATUS.indexOf(sa.status) !== -1) act.status = sa.status;
            break;
          }
        }
      }
      stage.activities.push(act);
    }
    out.push(stage);
  }
  return out;
}

function sanitizeTodos(input) {
  if (!Array.isArray(input)) return [];
  var out = [];
  for (var i = 0; i < input.length && i < 12; i++) {
    var t = input[i];
    if (t === null || typeof t !== 'object') continue;
    var content = typeof t.content === 'string' ? t.content : '';
    if (content.length > 80) content = content.slice(0, 80);
    var status = t.status === 'in_progress' || t.status === 'completed' ? t.status : 'pending';
    if (content !== '') out.push({ content: content, status: status });
  }
  return out;
}

function defaultState() {
  return {
    flow: freshFlow(), requirement: null, hasUpdates: false,
    todos: [], running: false, lastTool: null, updatedAt: 0
  };
}

function foldState(state, event) {
  var d = event.data;
  if (event.type === 'tool/result') {
    var m = d !== null && typeof d === 'object' ? d.meta : undefined;
    var u = m !== null && typeof m === 'object' ? m.sddStatusUpdate : undefined;
    if (u !== null && typeof u === 'object') {
      var flow = sanitizeFlow(u.flow);
      var requirement = typeof u.requirement === 'string' ? u.requirement : state.requirement;
      if (flow !== null) {
        return {
          flow: flow, requirement: requirement, hasUpdates: true,
          todos: state.todos, running: state.running, lastTool: state.lastTool, updatedAt: event.time
        };
      }
    }
    return state;
  }
  if (event.type === 'todo/write') {
    var todos = sanitizeTodos(d !== null && typeof d === 'object' ? d.todos : undefined);
    return {
      flow: state.flow, requirement: state.requirement, hasUpdates: state.hasUpdates,
      todos: todos, running: state.running, lastTool: state.lastTool, updatedAt: event.time
    };
  }
  if (event.type === 'turn/start') {
    if (state.running) return state;
    return {
      flow: state.flow, requirement: state.requirement, hasUpdates: state.hasUpdates,
      todos: state.todos, running: true, lastTool: state.lastTool, updatedAt: event.time
    };
  }
  if (event.type === 'turn/end') {
    if (!state.running) return state;
    return {
      flow: state.flow, requirement: state.requirement, hasUpdates: state.hasUpdates,
      todos: state.todos, running: false, lastTool: state.lastTool, updatedAt: event.time
    };
  }
  if (event.type === 'tool/call' && d !== null && typeof d === 'object' && typeof d.name === 'string') {
    return {
      flow: state.flow, requirement: state.requirement, hasUpdates: state.hasUpdates,
      todos: state.todos, running: state.running,
      lastTool: { name: d.name, time: event.time }, updatedAt: event.time
    };
  }
  return state;
}

var duckSchema = { parse: function (v) { return v; } };

function applyUpdate(base, args, now) {
  var flow = base.flow;
  var requirement = base.requirement;
  if (typeof args.requirement === 'string' && args.requirement !== '') requirement = args.requirement;
  var idx = -1;
  if (typeof args.stage === 'string' && args.stage !== '') {
    idx = STAGE_IDS.indexOf(args.stage);
    if (idx === -1) {
      throw new Error('unknown stage "' + args.stage + '"; expected one of: ' + STAGE_IDS.join(', '));
    }
  } else {
    for (var i = 0; i < flow.length; i++) { if (flow[i].status === 'active') { idx = i; break; } }
  }
  if (idx >= 0) {
    for (var p = 0; p < idx; p++) {
      if (flow[p].status === 'pending') { flow[p].status = 'completed'; flow[p].updatedAt = now; }
    }
    if (flow[idx].status === 'pending') flow[idx].status = 'active';
    flow[idx].updatedAt = now;
    if (typeof args.activity === 'string' && args.activity !== '') {
      var acts = flow[idx].activities;
      var ai = -1;
      for (var k = 0; k < acts.length; k++) { if (acts[k].id === args.activity) { ai = k; break; } }
      if (ai === -1) {
        throw new Error('unknown activity "' + args.activity + '" in stage "' + flow[idx].id + '"; expected one of: ' + acts.map(function (a) { return a.id; }).join(', '));
      }
      for (var q = 0; q < ai; q++) { if (acts[q].status === 'pending') acts[q].status = 'completed'; }
      if (acts[ai].status === 'pending') acts[ai].status = 'in_progress';
    }
    if (typeof args.note === 'string') flow[idx].note = args.note;
  }
  if (args.stageStatus !== null && typeof args.stageStatus === 'object' && !Array.isArray(args.stageStatus)) {
    for (var skey in args.stageStatus) {
      var si = STAGE_IDS.indexOf(skey);
      if (si !== -1 && STAGE_STATUS.indexOf(args.stageStatus[skey]) !== -1) {
        flow[si].status = args.stageStatus[skey]; flow[si].updatedAt = now;
      }
    }
  }
  if (args.activityStatus !== null && typeof args.activityStatus === 'object' && !Array.isArray(args.activityStatus)) {
    for (var akey in args.activityStatus) {
      var want = ACT_STATUS.indexOf(args.activityStatus[akey]);
      if (want === -1) continue;
      for (var s2 = 0; s2 < flow.length; s2++) {
        for (var a2 = 0; a2 < flow[s2].activities.length; a2++) {
          if (flow[s2].activities[a2].id === akey) {
            flow[s2].activities[a2].status = args.activityStatus[akey];
            flow[s2].updatedAt = now;
          }
        }
      }
    }
  }
  return { flow: flow, requirement: requirement };
}

function renderToolResult(value) {
  if (value === null || typeof value !== 'object' || value.ok !== true) {
    return 'SDD 状态更新失败: ' + (value && typeof value.error === 'string' ? value.error : '未知错误');
  }
  var s = value.state;
  var flow = s.flow;
  var done = 0;
  var cur = null;
  for (var i = 0; i < flow.length; i++) {
    if (flow[i].status === 'completed') done++;
    if (flow[i].status === 'active' && cur === null) cur = flow[i];
  }
  var lines = [];
  lines.push('SDD 状态已更新 — ' + (s.requirement ? s.requirement + ' · ' : '') + (cur !== null ? '当前阶段「' + cur.name + '」' : '无进行中阶段') + '（' + done + '/' + flow.length + ' 阶段完成）');
  lines.push('阶段: ' + flow.map(function (x) { return x.name + ':' + x.status; }).join(' · '));
  lines.push(value.persisted === true ? ('已持久化到工作区 ' + STATUS_FILE + '（跨会话可见）') : '未持久化（仅本会话投影内有效）');
  return lines.join('\n');
}

async function scanArtifacts(fs, cwd) {
  var out = [];
  try {
    var root = await fs.resolve('.', { cwd: cwd });
    var entries = await fs.listDir(root);
    var byName = {};
    for (var i = 0; i < entries.length; i++) byName[entries[i].name] = entries[i];
    for (var j = 0; j < ARTIFACT_FILES.length; j++) {
      var a = ARTIFACT_FILES[j];
      var e = byName[a.file];
      if (e !== undefined && e.type === 'file') out.push({ name: a.file, stage: a.stage });
    }
    var dirNames = ['specs', '.kiro/specs'];
    for (var d = 0; d < dirNames.length && out.length < 24; d++) {
      var de = byName[dirNames[d]];
      if (de === undefined || de.type !== 'directory') continue;
      try {
        var sub = await fs.listDir(await fs.resolve(dirNames[d], { cwd: cwd }));
        for (var m = 0; m < sub.length && out.length < 24; m++) {
          if (sub[m].type !== 'directory') continue;
          var subPath = dirNames[d] + '/' + sub[m].name;
          try {
            var subEntries = await fs.listDir(await fs.resolve(subPath, { cwd: cwd }));
            var sb = {};
            for (var n = 0; n < subEntries.length; n++) sb[subEntries[n].name] = subEntries[n];
            for (var f = 0; f < ARTIFACT_FILES.length; f++) {
              var af = ARTIFACT_FILES[f];
              var fe = sb[af.file];
              if (fe !== undefined && fe.type === 'file' && out.length < 24) {
                out.push({ name: subPath + '/' + af.file, stage: af.stage });
              }
            }
          } catch (e2) { /* unreadable subdirectory — skip */ }
        }
      } catch (e1) { /* unreadable specs dir — skip */ }
    }
  } catch (e0) { /* unreadable workspace — return what we have */ }
  return out;
}

return {
  apply: function (ctx) {
    var projections = ctx.get('sessionProjections');
    if (projections !== undefined) {
      ctx.effect(function () {
        return projections.register({
          key: 'sddStatus',
          stateSchema: duckSchema,
          init: function () { return defaultState(); },
          apply: foldState,
          wire: { viewSchema: duckSchema, view: function (state) { return state; } },
          stateVersion: 1
        });
      });
    }

    var tool = harness.defineTool({
      name: 'sdd_status_update',
      description: '汇报/更新当前需求的 SDD 流程阶段状态（主流流程: 需求分析 requirements → 技术设计 design → 任务规划 tasks → 实现执行 implementation → 测试验证 verification → 交付发布 delivery）。当阶段完成、进入下一阶段、或推进阶段内活动时调用；页面上的 SDD 状态条会实时更新。设置 stage 时其之前的 pending 阶段自动标记 completed；也可用 stageStatus/activityStatus 显式覆盖。状态同时持久化到工作区 .dsh-sdd-status.json。',
      parameters: {
        requirement: { type: 'string', description: '需求标题（可选，设置后覆盖）' },
        stage: { type: 'string', description: '当前阶段 id: requirements|design|tasks|implementation|verification|delivery（可选；省略时作用于当前 active 阶段）' },
        activity: { type: 'string', description: '当前阶段内的活动 id（可选，如 design 阶段的 explore/doc/review；同样自动补全之前的活动）' },
        note: { type: 'string', description: '当前阶段的备注说明（可选）' },
        stageStatus: { type: 'json', description: '显式阶段状态覆盖: {stageId: "pending"|"active"|"completed"|"blocked"}（可选）' },
        activityStatus: { type: 'json', description: '显式活动状态覆盖: {activityId: "pending"|"in_progress"|"completed"|"skipped"}（可选）' }
      },
      output: {
        schema: { type: 'json' },
        render: function (args, value) {
          return [{ type: 'text', text: renderToolResult(value) }];
        },
        presentationMeta: function (args, value) {
          return { sddStatusUpdate: value !== null && typeof value === 'object' && value.state !== null && typeof value.state === 'object' ? value.state : null };
        }
      },
      execute: async function (args, exec) {
        try {
          var now = Date.now();
          var cwd = undefined;
          try {
            cwd = exec !== null && typeof exec === 'object' && exec.agent !== null && typeof exec.agent === 'object'
              && exec.agent.session !== null && typeof exec.agent.session === 'object'
              && exec.agent.session.meta !== null && typeof exec.agent.session.meta === 'object'
              ? exec.agent.session.meta.cwd : undefined;
          } catch (e) { cwd = undefined; }
          var fs = ctx.get('fs');
          var flow = freshFlow();
          var requirement = null;
          if (fs !== undefined && typeof cwd === 'string' && cwd !== '') {
            try {
              var text = await fs.readText(await fs.resolve(STATUS_FILE, { cwd: cwd }));
              var parsed = JSON.parse(text);
              if (parsed !== null && typeof parsed === 'object') {
                var sf = sanitizeFlow(parsed.flow);
                if (sf !== null) flow = sf;
                if (typeof parsed.requirement === 'string') requirement = parsed.requirement;
              }
            } catch (e1) { /* no persisted status yet — start from defaults */ }
          }
          var merged = applyUpdate({ flow: flow, requirement: requirement }, args, now);
          var state = { flow: merged.flow, requirement: merged.requirement, updatedAt: now };
          var persisted = false;
          if (fs !== undefined && typeof cwd === 'string' && cwd !== '') {
            try {
              await fs.writeText(await fs.resolve(STATUS_FILE, { cwd: cwd }), JSON.stringify(state, null, 2));
              persisted = true;
            } catch (e2) { /* write failed (sandbox policy or io) — session projection still updates */ }
          }
          return { ok: true, state: state, persisted: persisted };
        } catch (err) {
          return { ok: false, error: err !== null && typeof err === 'object' && typeof err.message === 'string' ? err.message : String(err) };
        }
      }
    });
    ctx.effect(function () { return harness.registerTool(ctx, tool); });

    ctx.effect(function () {
      return harness.handle('sddStatus/get', async function (args) {
        var sessionId = args !== null && typeof args === 'object' && typeof args.sessionId === 'string' ? args.sessionId : undefined;
        var projection = null;
        var cwd = undefined;
        var sessions = ctx.get('sessions');
        var session = undefined;
        if (sessions !== undefined && sessionId !== undefined) {
          try { session = sessions.get(sessionId); } catch (e) { session = undefined; }
        }
        if (session !== undefined && session !== null) {
          cwd = session.meta !== null && typeof session.meta === 'object' && typeof session.meta.cwd === 'string' ? session.meta.cwd : undefined;
          if (projections !== undefined) {
            try {
              var snap = projections.snapshot(session);
              if (snap !== null && typeof snap === 'object' && snap.values !== null && typeof snap.values === 'object'
                && snap.values.sddStatus !== undefined) projection = snap.values.sddStatus;
            } catch (e2) { /* snapshot failed — serve without projection */ }
          }
        }
        var file = null;
        var artifacts = [];
        var fs = ctx.get('fs');
        if (fs !== undefined && typeof cwd === 'string' && cwd !== '') {
          try {
            var text = await fs.readText(await fs.resolve(STATUS_FILE, { cwd: cwd }));
            var parsed = JSON.parse(text);
            if (parsed !== null && typeof parsed === 'object' && Array.isArray(parsed.flow)) {
              file = {
                flow: sanitizeFlow(parsed.flow),
                requirement: typeof parsed.requirement === 'string' ? parsed.requirement : null
              };
            }
          } catch (e3) { /* no persisted status — fine */ }
          artifacts = await scanArtifacts(fs, cwd);
        }
        return { projection: projection, file: file, artifacts: artifacts };
      });
    });
  }
};
