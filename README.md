# 机械方案设计师技能 · dsh-skill-mech-design

把「机械方案设计师」的作业流程做成 **DSH 全局技能**：装上之后，任何智能体、任何会话、任何预设都能在技能目录里发现并加载它，不需要切换到某个预设。

技能名：`mech-design-solution`｜技能正文约 18 KB，是一份可执行的操作手册，不是提纲。

## 它提供什么

- **触发**：设计技术方案、改进现有方案、规避设计、专利布局、写技术交底书、现有技术检索、方案自检找茬。
- **两种模式**
  - 快稿（默认）：工作区已有成熟材料就直接整理成 8 节交底书，不把一次交付做成大工程；
  - 对抗：Scout（侦察）→ Architect（出方案）→ Judge（裁决）循环，≤3 轮，停止条件是代码式规则，不由模型自由裁量。
- **交付契约 D1–D7**：分层架构图（讲解用图，黑白线条，标注部件编号/关键参数/数据流方向）、作业流程说明（八节结构，每步按「执行者—输入—动作—输出—判定条件」五要素）、8 节交底书格式。
- **撰写硬规则**：摘要 ≤300 字、全文名词统一、每个部件写全组件清单与装配关系、绝对化表述必须紧跟界定。
- **两道闸门**：定稿前跑 `pat_check` 机器检查（A1 绝对化效果词／B2 连接关系断头／C1 同号异名／C2 同名异号）；Word 交付走固定渲染链并自检 C1–C8。
- **检索经验**：中文网络下哪个站点查摘要原文、哪个查权利要求全文、哪个查 IPC 定义，以及百度验证码的退避策略。

## 安装

DSH 的 bundle 安装指向包目录：

```powershell
# 1) 克隆仓库
git clone https://github.com/hutiy001/dsh-skill-mech-design.git

# 2) 在 DSH 中安装（target 填克隆下来的目录绝对路径）
plugin_manager install_bundle <克隆目录>
```

装完 `plugin_manager list_plugins` 能看到 `skill-mech-design`，技能目录里出现 `mech-design-solution`。

包内没有第三方依赖，只要 DSH 的 Node 能 `import` 本包即可；不挂工具、不改预设、不动 realm。

## 用法

1. 直接说需求，例如「设计一个×××的技术方案，出 8 节交底书，Word 放桌面」。
2. 智能体在技能目录里看到 `mech-design-solution`，用 `skill` 工具加载后按手册执行。
3. 想强制加载：输入 `/mech-design-solution`。

技能正文里的 `<工作区>` 是占位符，指你本机的专利工作区根目录（示例 `~/方案设计/`），`<桌面>` 指当前用户桌面。首次使用前把这些目录建好，或按实际路径改一遍 `SKILL.md` 的路径表。

## 目录结构

```
dsh-skill-mech-design/
├── package.json              # 清单：dsh.bundle.patch 指向 cordis.patch.yml
├── cordis.patch.yml          # 只插一行，把插件注册进 profile
├── index.js                  # Host 入口：apply() 里注册 ctx.skills provider
├── icon.svg                  # 36×36 插件图标
├── locale/{zh,en}.json       # 插件卡片的标题、描述、详情入口
├── docs/
│   ├── DETAIL.md             # 详情页（一行配图）
│   └── preview.svg           # 640×300 配图
├── assets/mech-design-solution/SKILL.md   # 技能本体，每次加载重读
└── scripts/verify-bundle.mjs # 五项自检
```

## 改内容

- **改技能正文**：编辑 `assets/mech-design-solution/SKILL.md`，下一次加载立即生效，不用改版本号、不用重装、不用重启（provider 每次加载都重读文件）。
- **改代码**：动 `index.js`（技能名、资源根、frontmatter 解析）才需要 `remove_bundle` → `install_bundle` 重装。
- **普通目录副本**：如果本机还以 `~/.dsh/skills/<name>` 形式装过同名技能，那是独立副本，不会随包更新，需要手动同步。

## 自检

```bash
node --check index.js     # JS 语法
npm run verify            # 五项：manifest / JSON / SVG / 模拟 ctx 跑 apply() / 负路径
```

`scripts/verify-bundle.mjs` 会模拟一个 ctx 调用 `apply()`，验证 `list()` 返回候选、`get()` 返回正文、`resourceBase` 路径存在、frontmatter 已剥离，并确认正文不含本机绝对路径。

## 许可

MIT。
