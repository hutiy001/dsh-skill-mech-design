# 机械方案设计师技能 · dsh-skill-mech-design
DSH 全局机械设计 Skill。V1.1 保持原插件注册入口、Skill 名称和 Provider 接口，增加模块化工程工作流、状态机、设计输入基线、Engineer、Patent Analyst、五道质量闸门和自动化测试。

## 兼容契约
- `name=skill-mech-design`；`inject=['skills']`
- Provider `dsh-skill-mech-design`；Skill `mech-design-solution`
- 保留 `apply(ctx,config)`、`ctx.skills.registerProvider()`、`list()`、`get()`、`resourceBase` 和 `config.assetRoot`
- cordis.patch.yml 安装注入方式不变；无第三方运行依赖。

## 安装
```bash
git clone https://github.com/hutiy001/dsh-skill-mech-design.git
plugin_manager install_bundle <克隆目录绝对路径>
```

## 测试（Node.js 20+）
```bash
node --check index.js
npm run verify
npm test
npm run verify:architecture
```

快稿仍为默认；对抗模式最多三轮。Engineer 的计算、仿真、实测严格区分；Patent Analyst 不保证授权或FTO。自动化测试不替代目标DSH Host实机安装、工程试验和专利代理师复核。

## 验证状态
CI 中负路径测试采用平台无关的绝对路径，避免把 Windows 路径语义误判为 POSIX 相对路径。
