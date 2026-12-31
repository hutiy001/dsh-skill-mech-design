# 机械方案设计师技能 · dsh-skill-mech-design
DSH全局机械设计Skill。V1.1.1在保持插件兼容入口前提下，加强输入变更传播、缺陷独立关闭、五道闸门、逐特征专利映射和工程专业模块。
## 兼容契约
- `name=skill-mech-design`；`inject=['skills']`
- Provider `dsh-skill-mech-design`；Skill `mech-design-solution`
- 保留`apply(ctx,config)`、`ctx.skills.registerProvider()`、`list()`、`get()`、`resourceBase`、`config.assetRoot`和`cordis.patch.yml`
- 不引入第三方运行依赖。
## V1.1.1新增
- 参数基线深冻结、JSON兼容校验和SHA-256指纹。
- 依赖图传播STALE，必需下游产物缺失/过期时阻断发布。
- 缺陷关闭改为OPEN→FIXED→VERIFIED，必须有独立验证证据和验收判据。
- G1/G2/G3/G5不可N/A；G4仅非专利任务可N/A；检查重复/缺失闸门及未关闭高风险缺陷。
- 专利特征矩阵要求披露结论定位到原文；区分单篇披露与跨文献组合启示。
- 补全运动、传动、强度、公差、热、电气、材料、制造、安全、FMEA和验证计划。
## 测试（Node.js 20+）
```bash
node --check index.js
npm run verify
npm test
npm run verify:architecture
```
自动化测试不替代目标DSH Host实机安装、工程实物验证、官方专利数据库核验和Word/WPS目检。
