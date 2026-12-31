# 机械方案设计师技能 · dsh-skill-mech-design

DSH 全局机械设计 Skill。V1.1.3 在 V1.1.2 基础上整合旧版 D8–D13、K1–K4、M1–M5 与 2026-12-31 最新 Word 交付口径。

## 兼容契约
- `name=skill-mech-design`；`inject=['skills']`
- Provider `dsh-skill-mech-design`；Skill `mech-design-solution`
- 保留 `apply(ctx,config)`、`ctx.skills.registerProvider()`、`list()`、`get()`、`resourceBase`、`config.assetRoot` 和 `cordis.patch.yml`
- 不引入第三方运行依赖。

## V1.1.3 新增（2026-12-31）
在 V1.1.2 模块体系上回补旧版独有规则，未改包名、Provider 和 Skill 名：
- `deliverables/delivery-contracts-d8-d13.md`：D8–D13 交付契约（CAD 闸门、建模先行、权项完整性、修订传播、权项梯度、十项封顶与交付总检）。
- `patent/claim-completeness.md`：K1–K4 权利要求完整性闸门。
- `engineering/modeling-verification.md`：M1–M5 三维建模与出图核验。
- `deliverables/word-delivery.md`：2026-12-31 最新 Word 交付口径与分类完成判据；与 `legacy/SKILL-v1.0.md` 冲突时以该模块为准。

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
