---
description: "Reviewer/Auditor SoT cho mọi deliverable uk.fn — §36A Domain Traceability, §36B Canonical Standard (HOM-001), §36D I18N Compliance + P0/P1 lint. Mặc định READ-ONLY (SoT: .claude/skills/uk-review)."
agent: code
---

Load the uk-review skill via the skill tool now and follow its mandatory workflow exactly.

uk-review is the final gate before a deliverable is DONE:
- §36A Domain Traceability
- §36B Canonical Standard = HOM-001 quality
- §36D I18N Compliance
- P0/P1 lint + second pass finding layout errors

READ-ONLY by default — only fix when the user explicitly asks.
Applies to: HTML mocks, SPEC.md, domain docs, Vue code, i18n bundles.

Arguments: $ARGUMENTS
