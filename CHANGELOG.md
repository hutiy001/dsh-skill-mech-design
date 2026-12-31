# Changelog

## 1.1.3
- Restore legacy delivery contracts D8–D13 to `deliverables/delivery-contracts-d8-d13.md`.
- Restore claim completeness gates K1–K4 to `patent/claim-completeness.md`.
- Restore 3D modeling and drawing verification M1–M5 to `engineering/modeling-verification.md`.
- Restore the 2026-12-31 Word delivery rules and completion criteria to `deliverables/word-delivery.md`, and wire all restored modules into the main skill route.
- Extend architecture verification to require the four restored modules and their route references; bump the package version to 1.1.3.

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
