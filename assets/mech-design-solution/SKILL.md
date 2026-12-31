---
name: mech-design-solution
description: 机械技术方案设计、工程整改、专利分析和技术交底书。保留快稿/对抗模式及原 DSH 接口，新增 Engineer、Patent Analyst、状态机 V2、设计输入基线、质量闸门和 V1.1.2 回归验收；V1.1.3 整合旧版 D8–D13、K1–K4、M1–M5 与 2026-12-31 最新 Word 交付口径。
---
# 机械方案设计师 V1.1.3（Manager 路由入口，含旧版规则回补）
本文件为模块化路由入口。V1.0完整规则归档于legacy/SKILL-v1.0.md，D1–D7、8节交底书、撰写规则、Word C1–C8继续生效；旧版 D8–D13、K1–K4、M1–M5 与 2026-12-31 最新交付口径已回补到对应模块，继续生效。与 legacy/SKILL-v1.0.md 冲突时以本入口指定模块为准。
## 模式
默认快稿。明确要求找茬、独立审查、规避设计或高风险新设计时进入对抗模式：Scout→Architect→Engineer→Judge；专利任务增加Patent Analyst。最多3轮整改；同一缺陷连续两轮未解决即停止升级。
## 模块路由
- 所有任务：core/workflow.md、core/state-machine.md、core/quality-gates.md、core/evidence-chain.md、core/defect-registry.md、deliverables/delivery-contracts-d8-d13.md
- 新设计/工程整改：core/design-input-baseline.md、core/change-impact.md、src/dependency-graph.js、agents/engineer.md、engineering/safety.md、engineering/fmea.md；涉及三维建模/装配校核/出图时读 engineering/modeling-verification.md
- 专利检索/创新性/布局：agents/patent-analyst.md、patent/search-strategy.md、patent/feature-mapping.md、patent/inventive-step.md、patent/claim-strategy.md、patent/evidence-requirements.md；专利文稿交付前读 patent/claim-completeness.md；使用src/patent-matrix.js逐特征矩阵并由分析师复核
- 工程详设：按需读取engineering/*.md
- 交付：legacy/SKILL-v1.0.md与deliverables/*；Word交付与完成判据以deliverables/word-delivery.md为最新口径
- 验收：docs/DSH-HOST-ACCEPTANCE-V1.1.2.md；REG-01至REG-07自动回归测试
## 角色边界
Manager调度；Scout侦察；Architect设计；Engineer计算与验证策划；Judge独立审查；Patent Analyst专利证据分析。不得把推理当实测，不得编造检索结果。
## 证据与发布
关键结论关联Evidence ID、输入基线版本、方法、假设、判据和状态。计算、仿真、试验、检查、专利证据分开。Critical/High未关闭、必需闸门缺失、基线过期或下游产物STALE均不得RELEASE。未执行真实DSH Host验收不得宣称HOST-ACCEPTED。
