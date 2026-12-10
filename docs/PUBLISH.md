# 发布指南 — 把 sdd-hud 发布到 DSH 插件市场

DSH 的"插件市场"（Web 端 **Plugins → Discover** 页）**不是一个集中式官方仓库**，而是一个**索引制市场**：每个用户在自己 Discover/Settings 里配置若干市场索引 URL，Discover 搜索这些索引列出的插件，安装走 `pluginManager.installBundle`（pnpm spec：npm 版本或 git commit 锁定）。因此"发布"由三件事组成：

```
① 可安装 bundle ──▶ ② 发布源（git / npm） ──▶ ③ 市场索引（静态 JSON，任意 http(s) 托管）
                                              │
                     用户: Discover → 添加索引 URL → 搜索 → 一键安装 ◀┘
```

本仓库已完成全部三件事，对应关系如下：

| 环节 | 位置 | 状态 |
|---|---|---|
| ① bundle 包 | **仓库根目录**（原 `bundle/` 已提升至根）— `package.json`（`dsh.bundle.patch` + `dsh.client`）+ Host `index.js` + Client `client.js` + locale/icon/DETAIL | ✅ 本仓库 |
| ② 发布源 | Git：`https://github.com/arealnpc/sdd-hud`（仓库根即包），版本条目锁定 commit SHA | ✅ 每次发版 pin 一个 commit |
| ③ 市场索引 | [`docs/market/index.json`](market/index.json) — format 1，经官方 `dsh-plugin-market-index` 校验器验证 | ✅ GitHub Pages 托管 |

**索引 URL（告诉你的用户加进 Discover）：**

```
https://arealnpc.github.io/sdd-hud/market/index.json
```

---

## 用户安装流程（写给使用者）

1. DSH Web → 左侧 **Plugins** → **Discover** 标签 → 添加索引 URL（Settings 的 plugin-market `indexes` 亦可）
2. 搜索 `sdd` / `SDD` / `流程` 都能命中（索引检索 name/title/keywords/description，中英均可，支持无空格中文二元组匹配）
3. 点安装 → DSH 执行 `pnpm add git+https://github.com/arealnpc/sdd-hud.git#<commit>` 并启用 bundle
4. 打开任意会话：输入框上方出现进度条；agent 干活时经 `sdd_status_update` 汇报，进度条实时推进

> 注意：Discover 需要 profile 启用了 `plugin-market` 行（标准 web profile 已含）；安装需要 profile（无 profile 的部署 `plugin-manager` 行为禁用）。

## 维护者发版流程（每次更新）

1. 修改根目录的 `index.js` / `client.js`，根 `package.json` 语义化版本 +1
2. 提交并 push（记下 commit SHA）
3. 编辑 `docs/market/index.json`：在 `versions` 数组**头部**插入新版本条目（版本必须降序 SemVer 排列）：

```json
{
  "version": "0.2.0",
  "publishTimestamp": <unix 秒>,
  "source": { "type": "git", "url": "https://github.com/arealnpc/sdd-hud.git", "commit": "<新 SHA>" },
  "engines": {}
}
```

4. push → GitHub Pages 自动更新索引 → 用户 Discover 里就能看到新版本
5. （可选）发 npm：`npm publish`（包名 `sdd-hud`），把版本 source 换成 `{"type": "npm"}`，安装更快

## 本地验证 bundle（发布前自查）

在 DSH 会话里让 agent 执行：

```
plugin_manager action=install_bundle target=/path/to/sdd-hud   # 仓库根即包目录
```

页面 **Plugins** 出现 "SDD status HUD" 行（中文环境下标题来自 `locale/zh.json`），新会话里 dock 出现即通过。详情页显示 `docs/DETAIL.md`，图标为 `icon.svg`。

## Roadmap（进官方目录）

想被**所有 DSH 用户默认搜到**，只能进入官方目录：向 [deepseek-ai/deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) 仓库提 PR（`experimental/` 分组是第三方功能的常规入口），被合入后随 DSH 发布并出现在官方 list_bundles 目录。在那之前，自建索引 + 传播 URL 是唯一分发路径——这也是 DSH 当前的设计（市场权力在用户手里，索引即订阅源）。

## 与动态版（src/）的关系

- [`src/host.js`](../src/host.js) + [`src/client.js`](../src/client.js)：**动态会话插件**（agent 在会话里 `cordis_define` + `cordis_run` 加载，含跨会话文件种子 RPC）——适合体验和开发迭代
- **仓库根目录**（`package.json`/`index.js`/`client.js`/`locale/`/`icon.svg`/`docs/DETAIL.md`）：**持久 bundle**（装机后全 profile 生效、重启存活、可上市场）——分发形态
- 两者数据互通：都读写 `.dsh-sdd-status.json`，`sdd_status_update` 工具语义一致

## 社区目录收录（DSHX — plugin.dshx.dev）

[DSH Plugin Directory](https://plugin.dshx.dev/) 是 DSHX 社区运营的第三方中央目录（收录 2.3 万+ 插件，中英双语，有分类/搜索/星标排序）。**收录无需提交注册**：其爬虫定期扫描公开仓库，满足任一信号即自动收录——

1. 根 `package.json` 声明 `dsh.bundle` / `dsh.plugin` / `dsh.profile` 字段（本仓库根 ✅）
2. README 给出可运行的 `dsh plugin` 安装命令（本 README ✅）
3. monorepo 子包按子路径收录（已提升至根，无需）

收录后条目会自动生成 `dsh plugin --profile web add github:arealnpc/sdd-hud` 安装命令、读取 README/manifest 徽章、定期刷新星标与维护状态。想加速收录或人工修正描述，可邮件 [ai@dshx.dev](mailto:ai@dshx.dev)（站点公示的联系渠道）。

用户侧消费 DSHX 目录的方式：直接逛 plugin.dshx.dev 网站复制安装命令，或安装社区插件 `dshmarket`（"装在 DSH 里的插件市场"）在 DSH 设置页内搜索安装全部社区插件。

## 第三方商店提交速查（2026-12 增补）

| 商店 | 机制 | 前置条件 | 提交方式 |
|---|---|---|---|
| [DSH Plugin Directory](https://plugin.dshx.dev/)（DSHX） | 自动爬取 2.3 万+ | 根 `dsh.bundle` manifest / README 安装命令 | 等爬取，或邮件 ai@dshx.dev |
| [DSH Plugin Store](https://dshpluginstore.com/) | **人工策展**（83 个，带 review） | `dsh.bundle` manifest + **GitHub 仓库打 `dsh-plugin` topic** + README 安装命令 | [提交表单](https://dshpluginstore.com/submit) 或邮件 contact@dshpluginstore.com |
| [DSH插件商店](https://dsh.deepseek404.com/)（deepseek404） | GitHub 自动聚合 3.1 万+（未人工审核） | GitHub topics 可发现性 | 无提交入口，等聚合周期 |

**共同前置动作（仓库 owner 在 GitHub 网页操作，git 推不上去）**：仓库页 About 区 → 齿轮 → Topics 添加：`dsh-plugin` `deepseek-harness` `dsh` `sdd` `spec-driven-development`。这一个动作同时服务三个商店的发现机制。
