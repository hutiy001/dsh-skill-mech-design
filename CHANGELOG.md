# Changelog

## 1.1.2
- Add seven representative mechanical-design workflow regression and fault-injection tests.
- Verify changed inputs invalidate downstream calculations, CAD, FMEA, verification and disclosure artifacts.
- Verify unresolved/reopened high-risk defects, missing/duplicate gates, stale baselines and illegal release transitions block release.
- Add a 12-case DSH Host manual acceptance protocol and evidence-record template.
- Explicitly separate GitHub CI, simulated provider tests and real Host acceptance; no Host pass is claimed without execution evidence.

## 1.1.1
- Harden release gates against missing/duplicate gates, N/A misuse, stale baselines and unresolved high-risk defects.
- Require OPEN → FIXED → VERIFIED defect lifecycle with independent evidence.
- Deep-freeze design baselines and propagate changed inputs through downstream artifact dependency graphs.
- Add auditable per-feature patent disclosure matrix and expanded engineering discipline modules.
- Expand negative-path tests for release, defect closure, stale propagation and patent evidence locators.

## 1.1.0
- Preserve DSH bundle/plugin/skill identity and harden provider parsing, cancellation and error handling.
- Split workflow, state machine, design baseline, evidence, defects, engineering and patent analysis modules.
- Add Engineer and Patent Analyst roles, five quality gates and Node built-in tests/CI.
- Archive the full V1.0 Skill handbook for migration traceability.
