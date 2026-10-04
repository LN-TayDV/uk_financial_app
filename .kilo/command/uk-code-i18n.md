---
description: "I18N bundle (vi.json + en.json) maintenance cho mọi màn hình uk.fn — đọc UC names, enum values, DTO field labels, validation messages; đảm bảo §36D i18n compliance (SoT: .claude/skills/uk-code-i18n)."
agent: code
---

Load the uk-code-i18n skill via the skill tool now and follow its mandatory workflow exactly.

uk-code-i18n maintains the i18n bundles (vi.json + en.json) for every uk.fn screen.

Reads from uk-business: UC names, enum values, DTO field labels, validation error messages.
Output: i18n key bundle matching the uk-design HTML mock + uk-code-html Vue code.

Enforces §36D i18n compliance:
- no dev shorthand
- vi/en keys aligned
- values are user-facing language

Goal: every user-visible text has a key, and the value is in the end-user's language.

Arguments: $ARGUMENTS
