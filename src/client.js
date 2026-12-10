var CSS = [
  '.sddv-dock{box-sizing:border-box;width:calc(100% - var(--dsh-composer-side-clearance) - var(--dsh-composer-side-clearance) - var(--dsh-composer-dock-inset) - var(--dsh-composer-dock-inset) - var(--dsh-composer-dock-inset) - var(--dsh-composer-dock-inset));max-width:calc(var(--dsh-composer-card-max-width) - 4 * var(--dsh-composer-dock-inset));margin:0 auto;font-family:Inter,var(--dsw-font-family)}',
  '.sddv-card{box-sizing:border-box;width:100%;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-specific-tip);border-radius:12px;overflow:hidden}',
  '.sddv-head{box-sizing:border-box;width:100%;height:36px;cursor:pointer;background:0 0;border:none;align-items:center;gap:10px;padding:4px 6px 4px 10px;display:flex;color:var(--dsw-alias-label-primary);text-align:left}',
  '.sddv-head:focus-visible{outline:2px solid var(--dsw-alias-label-tertiary);outline-offset:-2px}',
  '.sddv-head:hover{background:var(--dsw-alias-interactive-bg-hover)}',
  '.sddv-lead{color:var(--dsw-alias-label-tertiary);border:1px solid var(--dsw-alias-border-l2);border-radius:999px;flex:none;font-size:10px;font-weight:600;letter-spacing:.5px;line-height:16px;height:18px;padding:0 7px;display:inline-flex;align-items:center}',
  '.sddv-steps{display:flex;align-items:center;flex:none;padding:0 2px}',
  '.sddv-dot{width:12px;height:12px;border-radius:50%;flex:none;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;font-size:9px;font-weight:700;line-height:1;color:#fff}',
  '.sddv-dotPend{border:1.5px solid var(--dsw-alias-border-l2);background:0 0;color:transparent}',
  '.sddv-dotDone{background:var(--dsw-alias-state-success-primary)}',
  '.sddv-dotBlock{background:var(--dsw-alias-state-error-primary);color:#fff}',
  '.sddv-dotAct{background:var(--dsw-alias-state-business-primary);position:relative}',
  '.sddv-dotAct::after{content:"";position:absolute;inset:-4px;border-radius:50%;border:2px solid var(--dsh-alias-state-business-primary);animation:sddv-pulse 1.8s ease-out infinite}',
  '@keyframes sddv-pulse{0%{transform:scale(.55);opacity:.65}70%{transform:scale(1.25);opacity:0}100%{transform:scale(1.25);opacity:0}}',
  '@media (prefers-reduced-motion:reduce){.sddv-dotAct::after{animation:none;opacity:.35}}',
  '.sddv-seg{width:14px;height:2px;border-radius:1px;background:var(--dsw-alias-border-l2);flex:none}',
  '.sddv-segDone{background:var(--dsw-alias-state-success-primary)}',
  '.sddv-label{min-width:0;flex:1;display:flex;align-items:baseline;gap:6px;overflow:hidden;white-space:nowrap}',
  '.sddv-stageName{color:var(--dsw-alias-label-primary);font-size:13px;font-weight:500;line-height:20px;flex:none;max-width:50%;overflow:hidden;text-overflow:ellipsis}',
  '.sddv-activity{min-width:0;color:var(--dsh-alias-label-primary-dimmed);font-size:12px;line-height:18px;overflow:hidden;text-overflow:ellipsis;flex:1}',
  '.sddv-meta{flex:none;display:flex;align-items:center;gap:8px}',
  '.sddv-runDot{width:7px;height:7px;border-radius:50%;background:var(--dsh-alias-state-business-primary);position:relative;flex:none}',
  '.sddv-runDot::after{content:"";position:absolute;inset:-3px;border-radius:50%;border:1.5px solid var(--dsw-alias-state-business-primary);animation:sddv-pulse 1.8s ease-out infinite}',
  '.sddv-count{color:var(--dsw-alias-label-tertiary);font-size:12px;font-variant-numeric:tabular-nums;flex:none}',
  '.sddv-chev{width:22px;height:22px;color:var(--dsw-alias-label-tertiary);flex:none;display:inline-flex;align-items:center;justify-content:center;transition:transform .15s ease;font-size:11px}',
  '.sddv-chevOpen{transform:rotate(180deg)}',
  '.sddv-body{max-height:320px;overflow-y:auto;padding:8px 14px 12px;border-top:1px solid var(--dsw-alias-border-l1);--dsh-scrollbar-thumb:var(--dsw-alias-scrollbar-bg-l2);--dsh-scrollbar-thumb-hover:var(--dsw-alias-scrollbar-hover-l2)}',
  '.sddv-req{display:flex;align-items:baseline;gap:6px;margin-bottom:6px}',
  '.sddv-reqLabel{color:var(--dsw-alias-label-caption);font-size:11px;flex:none}',
  '.sddv-reqText{color:var(--dsw-alias-label-primary);font-size:13px;font-weight:500;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1}',
  '.sddv-reqNone{color:var(--dsw-alias-label-caption);font-size:12px;font-style:italic}',
  '.sddv-section{margin-top:8px}',
  '.sddv-secTitle{color:var(--dsw-alias-label-caption);font-size:11px;font-weight:600;letter-spacing:.4px;margin-bottom:4px}',
  '.sddv-stage{display:flex;gap:10px;padding:6px 0}',
  '.sddv-stage + .sddv-stage{box-shadow:inset 0 1px 0 var(--dsw-alias-border-l1)}',
  '.sddv-stIcon{width:18px;height:20px;flex:none;display:inline-flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;line-height:1}',
  '.sddv-icDone{color:var(--dsw-alias-state-success-primary)}',
  '.sddv-icAct{color:var(--dsh-alias-state-business-primary)}',
  '.sddv-icBlock{color:var(--dsw-alias-state-error-primary)}',
  '.sddv-icPend{color:var(--dsw-alias-label-caption)}',
  '.sddv-stMain{flex:1;min-width:0}',
  '.sddv-stRow{display:flex;align-items:baseline;gap:8px}',
  '.sddv-stName{color:var(--dsw-alias-label-primary);font-size:13px;font-weight:500;flex:none}',
  '.sddv-stNameAct{color:var(--dsh-alias-state-business-primary)}',
  '.sddv-stNameDone{color:var(--dsw-alias-label-secondary)}',
  '.sddv-stTime{color:var(--dsw-alias-label-caption);font-size:11px;flex:none;margin-left:auto}',
  '.sddv-stNote{color:var(--dsw-alias-label-caption);font-size:12px;line-height:18px;margin-top:1px;overflow-wrap:anywhere}',
  '.sddv-acts{display:flex;flex-wrap:wrap;gap:4px 6px;margin-top:5px}',
  '.sddv-act{font-size:11px;line-height:18px;border:1px solid var(--dsw-alias-border-l2);border-radius:999px;padding:0 8px;color:var(--dsw-alias-label-secondary);display:inline-flex;align-items:center;gap:4px;max-width:100%}',
  '.sddv-actDone{border-color:var(--dsh-alias-state-success-primary);color:var(--dsw-alias-label-secondary)}',
  '.sddv-actAct{border-color:var(--dsh-alias-state-business-primary);color:var(--dsh-alias-label-primary);font-weight:500}',
  '.sddv-actSkip{opacity:.55;text-decoration:line-through}',
  '.sddv-ambRow{display:flex;align-items:baseline;gap:8px;padding:2px 0;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px}',
  '.sddv-ambDot{width:6px;height:6px;border-radius:50%;flex:none;align-self:center}',
  '.sddv-ambDotRun{background:var(--dsw-alias-state-business-primary)}',
  '.sddv-ambDotIdle{background:var(--dsw-alias-border-l2)}',
  '.sddv-ambTodo{color:var(--dsh-alias-label-primary)}',
  '.sddv-ambDim{color:var(--dsw-alias-label-caption)}',
  '.sddv-chips{display:flex;flex-wrap:wrap;gap:4px 6px}',
  '.sddv-chip{font-size:11px;line-height:18px;font-family:var(--ds-font-family-code,monospace);border:1px solid var(--dsw-alias-border-l2);border-radius:6px;padding:0 7px;color:var(--dsh-alias-label-primary-bluish);max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:inline-block}',
  '.sddv-foot{color:var(--dsw-alias-label-caption);font-size:10.5px;line-height:16px;margin-top:10px;box-shadow:inset 0 1px 0 var(--dsw-alias-border-l1);padding-top:7px}',
  '.sddv-refresh{margin-left:8px;flex:none;color:var(--dsw-alias-label-tertiary);cursor:pointer;background:0 0;border:none;border-radius:999px;font-size:11px;padding:2px 8px;line-height:16px}',
  '.sddv-refresh:hover{background:var(--dsh-alias-interactive-bg-hover);color:var(--dsh-alias-label-secondary)}'
].join('\n');

function toArray(v) { return Array.isArray(v) ? v : []; }

function countStages(flow, status) {
  var n = 0;
  for (var i = 0; i < flow.length; i++) if (flow[i].status === status) n++;
  return n;
}

function currentStage(flow) {
  for (var i = 0; i < flow.length; i++) if (flow[i].status === 'active') return flow[i];
  return null;
}

function anyTouched(flow) {
  for (var i = 0; i < flow.length; i++) {
    if (flow[i].status !== 'pending' || flow[i].note !== null) return true;
    var acts = toArray(flow[i].activities);
    for (var j = 0; j < acts.length; j++) if (acts[j].status !== 'pending') return true;
  }
  return false;
}

function timeAgo(ts, now) {
  if (typeof ts !== 'number' || ts <= 0 || ts > now + 60000) return '';
  var diff = now - ts;
  if (diff < 60000) return '刚刚';
  if (diff < 3600000) return Math.floor(diff / 60000) + ' 分钟前';
  if (diff < 86400000) return Math.floor(diff / 3600000) + ' 小时前';
  return Math.floor(diff / 86400000) + ' 天前';
}

var STAGE_LABEL = { pending: '待开始', active: '进行中', completed: '已完成', blocked: '受阻' };
var ACT_LABEL = { pending: '', in_progress: ' · 进行中', completed: ' · 完成', skipped: ' · 跳过' };

function buildView(live, seed) {
  var proj = live !== null && typeof live === 'object' ? live : null;
  if (proj === null && seed !== null && typeof seed === 'object'
    && seed.projection !== null && typeof seed.projection === 'object') proj = seed.projection;
  if (proj === null) proj = {};
  var file = seed !== null && typeof seed === 'object'
    && seed.file !== null && typeof seed.file === 'object' && Array.isArray(seed.file.flow) ? seed.file : null;
  var flow = null;
  var requirement = null;
  var source = 'session';
  if (proj.hasUpdates === true && Array.isArray(proj.flow)) {
    flow = proj.flow;
    requirement = typeof proj.requirement === 'string' ? proj.requirement : null;
    source = 'session';
  } else if (file !== null && anyTouched(file.flow)) {
    flow = file.flow;
    requirement = typeof file.requirement === 'string' ? file.requirement : null;
    source = 'file';
  } else if (Array.isArray(proj.flow)) {
    flow = proj.flow;
    requirement = typeof proj.requirement === 'string' ? proj.requirement : null;
    source = 'session';
  }
  var artifacts = seed !== null && typeof seed === 'object' && Array.isArray(seed.artifacts) ? seed.artifacts : [];
  return {
    flow: flow,
    requirement: requirement,
    source: source,
    todos: Array.isArray(proj.todos) ? proj.todos : [],
    running: proj.running === true,
    lastTool: proj.lastTool !== null && typeof proj.lastTool === 'object' ? proj.lastTool : null,
    updatedAt: typeof proj.updatedAt === 'number' ? proj.updatedAt : 0,
    artifacts: artifacts
  };
}

function Stepper(flow) {
  if (flow === null) return React.createElement('span', { className: 'sddv-steps' });
  var children = [];
  for (var i = 0; i < flow.length; i++) {
    var st = flow[i].status;
    var cls = 'sddv-dot ' + (st === 'completed' ? 'sddv-dotDone' : st === 'active' ? 'sddv-dotAct' : st === 'blocked' ? 'sddv-dotBlock' : 'sddv-dotPend');
    var title = flow[i].name + ' · ' + (STAGE_LABEL[st] !== undefined ? STAGE_LABEL[st] : st);
    var glyph = st === 'completed' ? '\u2713' : st === 'blocked' ? '!' : '';
    children.push(React.createElement('span', { key: 'd' + i, className: cls, title: title }, glyph));
    if (i < flow.length - 1) {
      children.push(React.createElement('span', { key: 's' + i, className: 'sddv-seg' + (st === 'completed' ? ' sddv-segDone' : '') }));
    }
  }
  return React.createElement('span', { className: 'sddv-steps' }, children);
}

function StageRow(stage, now) {
  var st = stage.status;
  var iconCls = 'sddv-stIcon ' + (st === 'completed' ? 'sddv-icDone' : st === 'active' ? 'sddv-icAct' : st === 'blocked' ? 'sddv-icBlock' : 'sddv-icPend');
  var glyph = st === 'completed' ? '\u2713' : st === 'active' ? '\u25CF' : st === 'blocked' ? '!' : '\u25CB';
  var nameCls = 'sddv-stName' + (st === 'active' ? ' sddv-stNameAct' : st === 'completed' ? ' sddv-stNameDone' : '');
  var acts = toArray(stage.activities);
  var actChips = [];
  for (var k = 0; k < acts.length; k++) {
    var a = acts[k];
    var acls = 'sddv-act';
    var aglyph = '';
    if (a.status === 'completed') { acls += ' sddv-actDone'; aglyph = '\u2713'; }
    else if (a.status === 'in_progress') { acls += ' sddv-actAct'; aglyph = '\u25CF'; }
    else if (a.status === 'skipped') { acls += ' sddv-actSkip'; aglyph = '\u2013'; }
    actChips.push(React.createElement('span', { key: a.id, className: acls, title: a.name + (ACT_LABEL[a.status] !== undefined ? ACT_LABEL[a.status] : '') },
      aglyph !== '' ? React.createElement('span', null, aglyph) : null,
      React.createElement('span', null, a.name)
    ));
  }
  var note = typeof stage.note === 'string' && stage.note !== ''
    ? React.createElement('div', { className: 'sddv-stNote' }, stage.note) : null;
  var time = timeAgo(stage.updatedAt, now);
  return React.createElement('div', { key: stage.id, className: 'sddv-stage' },
    React.createElement('span', { className: iconCls }, glyph),
    React.createElement('div', { className: 'sddv-stMain' },
      React.createElement('div', { className: 'sddv-stRow' },
        React.createElement('span', { className: nameCls }, stage.name),
        React.createElement('span', { className: 'sddv-stTime' }, STAGE_LABEL[st] !== undefined ? STAGE_LABEL[st] : st, time !== '' ? ' · ' + time : '')
      ),
      note,
      actChips.length > 0 ? React.createElement('div', { className: 'sddv-acts' }, actChips) : null
    )
  );
}

function AmbientSection(view, now) {
  var rows = [];
  rows.push(React.createElement('div', { key: 'run', className: 'sddv-ambRow' },
    React.createElement('span', { className: 'sddv-ambDot ' + (view.running ? 'sddv-ambDotRun' : 'sddv-ambDotIdle') }),
    React.createElement('span', { className: 'sddv-ambTodo' }, view.running ? 'Agent 正在工作' : 'Agent 空闲')
  ));
  var todos = view.todos;
  var shown = 0;
  for (var i = 0; i < todos.length && shown < 5; i++) {
    var t = todos[i];
    if (t === null || typeof t !== 'object') continue;
    if (t.status !== 'in_progress') continue;
    rows.push(React.createElement('div', { key: 'todo' + i, className: 'sddv-ambRow' },
      React.createElement('span', { className: 'sddv-ambDot sddv-ambDotRun' }),
      React.createElement('span', { className: 'sddv-ambTodo' }, String(t.content))
    ));
    shown++;
  }
  if (view.lastTool !== null && typeof view.lastTool.name === 'string') {
    rows.push(React.createElement('div', { key: 'lt', className: 'sddv-ambRow' },
      React.createElement('span', { className: 'sddv-ambDim' }, '最近动作'),
      React.createElement('span', { className: 'sddv-ambTodo' }, view.lastTool.name),
      React.createElement('span', { className: 'sddv-ambDim' }, timeAgo(view.lastTool.time, now))
    ));
  }
  return React.createElement('div', { className: 'sddv-section' },
    React.createElement('div', { className: 'sddv-secTitle' }, '当前工作'),
    rows
  );
}

function ArtifactsSection(view) {
  var chips = [];
  for (var i = 0; i < view.artifacts.length && i < 12; i++) {
    var a = view.artifacts[i];
    if (a === null || typeof a !== 'object' || typeof a.name !== 'string') continue;
    chips.push(React.createElement('span', { key: a.name, className: 'sddv-chip', title: a.name }, a.name));
  }
  if (chips.length === 0) {
    chips.push(React.createElement('span', { key: 'none', className: 'sddv-ambDim' }, '未发现 SDD 工件（spec.md / plan.md / tasks.md …）'));
  }
  return React.createElement('div', { className: 'sddv-section' },
    React.createElement('div', { className: 'sddv-secTitle' }, '工作区 SDD 工件'),
    React.createElement('div', { className: 'sddv-chips' }, chips)
  );
}

function SddDock(props) {
  var useProjection = props.useProjection;
  var sessionId = props.sessionId;
  var live = null;
  try {
    if (typeof useProjection === 'function') live = useProjection('sddStatus');
  } catch (e) { live = null; }
  if (live !== null && typeof live !== 'object') live = null;
  var expandedState = React.useState(false);
  var expanded = expandedState[0];
  var setExpanded = expandedState[1];
  var seedState = React.useState(null);
  var seed = seedState[0];
  var setSeed = seedState[1];
  var busyState = React.useState(false);
  var busy = busyState[0];
  var setBusy = busyState[1];
  React.useEffect(function () {
    if (typeof sessionId !== 'string') return undefined;
    var alive = true;
    host.call('sddStatus/get', { sessionId: sessionId }).then(function (v) {
      if (alive && v !== null && typeof v === 'object') setSeed(v);
    }, function () {});
    return function () { alive = false; };
  }, [sessionId]);
  function refresh() {
    if (typeof sessionId !== 'string' || busy) return;
    setBusy(true);
    host.call('sddStatus/get', { sessionId: sessionId }).then(function (v) {
      setBusy(false);
      if (v !== null && typeof v === 'object') setSeed(v);
    }, function () { setBusy(false); });
  }
  var view = buildView(live, seed);
  var now = Date.now();
  var flow = view.flow;
  var done = flow !== null ? countStages(flow, 'completed') : 0;
  var total = flow !== null ? flow.length : 6;
  var cur = flow !== null ? currentStage(flow) : null;
  var curActivity = null;
  if (cur !== null) {
    var acts = toArray(cur.activities);
    for (var i = 0; i < acts.length; i++) {
      if (acts[i].status === 'in_progress') { curActivity = acts[i].name; break; }
    }
  }
  var headChildren = [
    React.createElement('span', { key: 'lead', className: 'sddv-lead' }, 'SDD'),
    Stepper(flow),
    React.createElement('span', { key: 'label', className: 'sddv-label' },
      React.createElement('span', { className: 'sddv-stageName' }, cur !== null ? cur.name : (flow !== null ? '未开始' : '加载中')),
      React.createElement('span', { className: 'sddv-activity' },
        curActivity !== null ? ('\u00B7 ' + curActivity)
          : (view.requirement !== null ? ('\u00B7 ' + view.requirement) : '\u00B7 主流 SDD 流程'))
    ),
    React.createElement('span', { key: 'meta', className: 'sddv-meta' },
      view.running ? React.createElement('span', { className: 'sddv-runDot', title: 'Agent 正在工作' }) : null,
      React.createElement('span', { className: 'sddv-count' }, done + '/' + total),
      React.createElement('span', { className: 'sddv-chev' + (expanded ? ' sddv-chevOpen' : '') }, '\u25BE')
    )
  ];
  var body = null;
  if (expanded) {
    var stageRows = [];
    if (flow !== null) {
      for (var s = 0; s < flow.length; s++) stageRows.push(StageRow(flow[s], now));
    }
    body = React.createElement('div', { className: 'sddv-body' },
      React.createElement('div', { className: 'sddv-req' },
        React.createElement('span', { className: 'sddv-reqLabel' }, '需求'),
        view.requirement !== null
          ? React.createElement('span', { className: 'sddv-reqText', title: view.requirement }, view.requirement)
          : React.createElement('span', { className: 'sddv-reqNone' }, '未设置（可由 sdd_status_update 工具设置）'),
        React.createElement('button', { type: 'button', className: 'sddv-refresh', onClick: refresh, disabled: busy }, busy ? '刷新中…' : '刷新')
      ),
      React.createElement('div', { className: 'sddv-section' },
        React.createElement('div', { className: 'sddv-secTitle' }, '流程阶段 (' + done + '/' + total + ')'),
        stageRows
      ),
      AmbientSection(view, now),
      ArtifactsSection(view),
      React.createElement('div', { className: 'sddv-foot' },
        '数据来源: ' + (view.source === 'file' ? '工作区 .dsh-sdd-status.json' : '本会话实时投影')
          + ' · 更新: ' + (timeAgo(view.updatedAt, now) !== '' ? timeAgo(view.updatedAt, now) : '—')
          + ' · Agent 通过 sdd_status_update 工具汇报阶段推进')
    );
  }
  return React.createElement('div', { className: 'sddv-dock' },
    React.createElement('div', { className: 'sddv-card' },
      React.createElement('button', {
        type: 'button',
        className: 'sddv-head',
        onClick: function () { setExpanded(!expanded); },
        'aria-expanded': expanded ? 'true' : 'false',
        title: 'SDD 流程状态 — 点击' + (expanded ? '收起' : '展开详情')
      }, headChildren),
      body
    )
  );
}

return {
  apply: function (ctx) {
    var slots = ctx.get('slots');
    if (slots === undefined) return;
    ctx.effect(function () { return styles.insert(CSS); });
    ctx.effect(function () {
      return slots.inject('conversation.input.dock', function () {
        return slots.register({ name: 'conversation.input.dock', id: 'sdd', order: 5 }, SddDock);
      });
    });
  }
};
