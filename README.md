# 机械方案设计师技能 · dsh-skill-mech-design

DSH 全局机械设计 Skill。V1.1.2 在 V1.1.1 基础上增加回归场景、故障注入测试和 DSH Host 实机验收规程。

## 兼容契约
- `name=skill-mech-design`；`inject=['skills']`
- Provider `dsh-skill-mech-design`；Skill `mech-design-solution`
- 保留 `apply(ctx,config)`、`ctx.skills.registerProvider()`、`list()`、`get()`、`resourceBase`、`config.assetRoot` 和 `cordis.patch.yml`
- 不引入第三方运行依赖。

## V1.1.2 新增
- REG-01 至 REG-07：参数变更传播、缺陷闭环/重开、闸门绕过、过期基线、非法状态跳转和停止规则回归。
- DSH Host 实机验收规程 HOST-01 至 HOST-12，含安装、Provider、资源路由、真实任务、兼容性、取消和故障注入。
- 明确模拟测试、CI 测试与目标 Host 实测的证据边界；没有真实 Host 记录不得宣称实机验收通过。

## 本地检查（Node.js 20+）
```bash
node --check index.js
npm run verify
npm test
npm run verify:architecture
```

自动化测试不替代目标 DSH Host 实机安装、真实机械试验、官方专利数据库核验及 Word/WPS 目检。Host 验收见 `docs/DSH-HOST-ACCEPTANCE-V1.1.2.md`。
