/** sdd-hud Client half — the SDD status bar in conversation.input.dock. */
window.__ModuleLoader__.load({
  id: 'sdd-hud',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    const CSS = [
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
      '.sddv-dotAct::after{content:"";position:absolute;inset:-4px;border-radius:50%;border:2px solid var(--dsw-alias-state-business-primary);animation:sddv-pulse 1.8s ease-out infinite}',
      '@keyframes sddv-pulse{0%{transform:scale(.55);opacity:.65}70%{transform:scale(1.25);opacity:0}100%{transform:scale(1.25);opacity:0}}',
      '@media (prefers-reduced-motion:reduce){.sddv-dotAct::after{animation:none;opacity:.35}}',
      '.sddv-seg{width:14px;height:2px;border-radius:1px;background:var(--dsw-alias-border-l2);flex:none}',
      '.sddv-segDone{background:var(--dsw-alias-state-success-primary)}',
      '.sddv-label{min-width:0;flex:1;display:flex;align-items:baseline;gap:6px;overflow:hidden;white-space:nowrap}',
      '.sddv-stageName{color:var(--dsw-alias-label-primary);font-size:13px;font-weight:500;line-height:20px;flex:none;max-width:50%;overflow:hidden;text-overflow:ellipsis}',
      '.sddv-activity{min-width:0;color:var(--dsw-alias-label-primary-dimmed);font-size:12px;line-height:18px;overflow:hidden;text-overflow:ellipsis;flex:1}',
      '.sddv-meta{flex:none;display:flex;align-items:center;gap:8px}',
      '.sddv-runDot{width:7px;height:7px;border-radius:50%;background:var(--dsw-alias-state-business-primary);position:relative;flex:none}',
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
      '.sddv-icAct{color:var(--dsw-alias-state-business-primary)}',
      '.sddv-icBlock{color:var(--dsw-alias-state-error-primary)}',
      '.sddv-icPend{color:var(--dsw-alias-label-caption)}',
      '.sddv-stMain{flex:1;min-width:0}',
      '.sddv-stRow{display:flex;align-items:baseline;gap:8px}',
      '.sddv-stName{color:var(--dsw-alias-label-primary);font-size:13px;font-weight:500;flex:none}',
      '.sddv-stNameAct{color:var(--dsw-alias-state-business-primary)}',
      '.sddv-stNameDone{color:var(--dsw-alias-label-secondary)}',
      '.sddv-stTime{color:var(--dsw-alias-label-caption);font-size:11px;flex:none;margin-left:auto}',
      '.sddv-stNote{color:var(--dsw-alias-label-caption);font-size:12px;line-height:18px;margin-top:1px;overflow-wrap:anywhere}',
      '.sddv-acts{display:flex;flex-wrap:wrap;gap:4px 6px;margin-top:5px}',
      '.sddv-act{font-size:11px;line-height:18px;border:1px solid var(--dsw-alias-border-l2);border-radius:999px;padding:0 8px;color:var(--dsw-alias-label-secondary);display:inline-flex;align-items:center;gap:4px;max-width:100%}',
      '.sddv-actDone{border-color:var(--dsw-alias-state-success-primary);color:var(--dsw-alias-label-secondary)}',
      '.sddv-actAct{border-color:var(--dsw-alias-state-business-primary);color:var(--dsw-alias-label-primary);font-weight:500}',
      '.sddv-actSkip{opacity:.55;text-decoration:line-through}',
      '.sddv-ambRow{display:flex;align-items:baseline;gap:8px;padding:2px 0;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px}',
      '.sddv-ambDot{width:6px;height:6px;border-radius:50%;flex:none;align-self:center}',
      '.sddv-ambDotRun{background:var(--dsw-alias-state-business-primary)}',
      '.sddv-ambDotIdle{background:var(--dsw-alias-border-l2)}',
      '.sddv-ambTodo{color:var(--dsw-alias-label-primary)}',
      '.sddv-ambDim{color:var(--dsw-alias-label-caption)}',
      '.sddv-foot{color:var(--dsw-alias-label-caption);font-size:10.5px;line-height:16px;margin-top:10px;box-shadow:inset 0 1px 0 var(--dsw-alias-border-l1);padding-top:7px}'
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

    function Stepper(flow) {
      if (flow === null) return h('span', { className: 'sddv-steps' });
      var children = [];
      for (var i = 0; i < flow.length; i++) {
        var st = flow[i].status;
        var cls = 'sddv-dot ' + (st === 'completed' ? 'sddv-dotDone' : st === 'active' ? 'sddv-dotAct' : st === 'blocked' ? 'sddv-dotBlock' : 'sddv-dotPend');
        var title = flow[i].name + ' · ' + (STAGE_LABEL[st] !== undefined ? STAGE_LABEL[st] : st);
        var glyph = st === 'completed' ? '\u2713' : st === 'blocked' ? '!' : '';
        children.push(h('span', { key: 'd' + i, className: cls, title: title }, glyph));
        if (i < flow.length - 1) {
          children.push(h('span', { key: 's' + i, className: 'sddv-seg' + (st === 'completed' ? ' sddv-segDone' : '') }));
        }
      }
      return h('span', { className: 'sddv-steps' }, children);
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
        actChips.push(h('span', { key: a.id, className: acls, title: a.name + (ACT_LABEL[a.status] !== undefined ? ACT_LABEL[a.status] : '') },
          aglyph !== '' ? h('span', null, aglyph) : null,
          h('span', null, a.name)
        ));
      }
      var note = typeof stage.note === 'string' && stage.note !== ''
        ? h('div', { className: 'sddv-stNote' }, stage.note) : null;
      var time = timeAgo(stage.updatedAt, now);
      return h('div', { key: stage.id, className: 'sddv-stage' },
        h('span', { className: iconCls }, glyph),
        h('div', { className: 'sddv-stMain' },
          h('div', { className: 'sddv-stRow' },
            h('span', { className: nameCls }, stage.name),
            h('span', { className: 'sddv-stTime' }, STAGE_LABEL[st] !== undefined ? STAGE_LABEL[st] : st, time !== '' ? ' · ' + time : '')
          ),
          note,
          actChips.length > 0 ? h('div', { className: 'sddv-acts' }, actChips) : null
        )
      );
    }

    function AmbientSection(view, now) {
      var rows = [];
      rows.push(h('div', { key: 'run', className: 'sddv-ambRow' },
        h('span', { className: 'sddv-ambDot ' + (view.running ? 'sddv-ambDotRun' : 'sddv-ambDotIdle') }),
        h('span', { className: 'sddv-ambTodo' }, view.running ? 'Agent 正在工作' : 'Agent 空闲')
      ));
      var todos = view.todos;
      var shown = 0;
      for (var i = 0; i < todos.length && shown < 5; i++) {
        var t = todos[i];
        if (t === null || typeof t !== 'object') continue;
        if (t.status !== 'in_progress') continue;
        rows.push(h('div', { key: 'todo' + i, className: 'sddv-ambRow' },
          h('span', { className: 'sddv-ambDot sddv-ambDotRun' }),
          h('span', { className: 'sddv-ambTodo' }, String(t.content))
        ));
        shown++;
      }
      if (view.lastTool !== null && typeof view.lastTool.name === 'string') {
        rows.push(h('div', { key: 'lt', className: 'sddv-ambRow' },
          h('span', { className: 'sddv-ambDim' }, '最近动作'),
          h('span', { className: 'sddv-ambTodo' }, view.lastTool.name),
          h('span', { className: 'sddv-ambDim' }, timeAgo(view.lastTool.time, now))
        ));
      }
      return h('div', { className: 'sddv-section' },
        h('div', { className: 'sddv-secTitle' }, '当前工作'),
        rows
      );
    }

    function SddDock(props) {
      var useProjection = props.useProjection;
      var live = null;
      try {
        if (typeof useProjection === 'function') live = useProjection('sddStatus');
      } catch (e) { live = null; }
      if (live !== null && typeof live !== 'object') live = null;
      var expandedState = React.useState(false);
      var expanded = expandedState[0];
      var setExpanded = expandedState[1];
      var now = Date.now();
      var flow = live !== null && Array.isArray(live.flow) ? live.flow : null;
      var requirement = live !== null && typeof live.requirement === 'string' ? live.requirement : null;
      var running = live !== null && live.running === true;
      var todos = live !== null && Array.isArray(live.todos) ? live.todos : [];
      var lastTool = live !== null && live.lastTool !== null && typeof live.lastTool === 'object' ? live.lastTool : null;
      var updatedAt = live !== null && typeof live.updatedAt === 'number' ? live.updatedAt : 0;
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
        h('span', { key: 'lead', className: 'sddv-lead' }, 'SDD'),
        Stepper(flow),
        h('span', { key: 'label', className: 'sddv-label' },
          h('span', { className: 'sddv-stageName' }, cur !== null ? cur.name : (flow !== null ? '未开始' : '加载中')),
          h('span', { className: 'sddv-activity' },
            curActivity !== null ? ('\u00B7 ' + curActivity)
              : (requirement !== null ? ('\u00B7 ' + requirement) : '\u00B7 主流 SDD 流程'))
        ),
        h('span', { key: 'meta', className: 'sddv-meta' },
          running ? h('span', { className: 'sddv-runDot', title: 'Agent 正在工作' }) : null,
          h('span', { className: 'sddv-count' }, done + '/' + total),
          h('span', { className: 'sddv-chev' + (expanded ? ' sddv-chevOpen' : '') }, '\u25BE')
        )
      ];
      var body = null;
      if (expanded) {
        var stageRows = [];
        if (flow !== null) {
          for (var s = 0; s < flow.length; s++) stageRows.push(StageRow(flow[s], now));
        }
        var view = { running: running, todos: todos, lastTool: lastTool };
        body = h('div', { className: 'sddv-body' },
          h('div', { className: 'sddv-req' },
            h('span', { className: 'sddv-reqLabel' }, '需求'),
            requirement !== null
              ? h('span', { className: 'sddv-reqText', title: requirement }, requirement)
              : h('span', { className: 'sddv-reqNone' }, '未设置（可由 sdd_status_update 工具设置）')
          ),
          h('div', { className: 'sddv-section' },
            h('div', { className: 'sddv-secTitle' }, '流程阶段 (' + done + '/' + total + ')'),
            stageRows
          ),
          AmbientSection(view, now),
          h('div', { className: 'sddv-foot' },
            '数据来源: 本会话实时投影 · 更新: ' + (timeAgo(updatedAt, now) !== '' ? timeAgo(updatedAt, now) : '—')
              + ' · Agent 通过 sdd_status_update 工具汇报阶段推进')
        );
      }
      return h('div', { className: 'sddv-dock' },
        h('div', { className: 'sddv-card' },
          h('button', {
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
      inject: ['slots'],
      apply(ctx) {
        ctx.effect(function () {
          var tag = document.createElement('style');
          tag.dataset.plugin = 'sdd-hud';
          tag.dataset.pluginCss = 'sdd-hud/sdd-hud.css';
          tag.textContent = CSS;
          document.head.appendChild(tag);
          return function () { tag.remove(); };
        });
        ctx.effect(function () {
          return ctx.slots.inject('conversation.input.dock', function () {
            return ctx.slots.register({ name: 'conversation.input.dock', id: 'sddhud', order: 5 }, SddDock);
          });
        });
      },
    };
  },
});
