---
description: "Vue/TS scaffolding từ HTML mock đã approved (uk-design) + domain code (uk-code-domain) — view/{CTX}/.../{screen}.vue + store + controller + service binding. KHÔNG sửa domain layer, HTML mock, i18n bundle (SoT: .claude/skills/uk-code-html)."
agent: code
---

Load the uk-code-html skill via the skill tool now and follow its mandatory workflow exactly.

uk-code-html scaffolds the UI layer (Vue component, store, controller, service binding) from:
- the approved uk-design HTML mock
- uk-code-domain domain code

Creates view/{CTX}/.../{screen}.vue + store + controller + service binding.

NEVER modifies: the domain layer, the HTML mock, the i18n bundle.
Runs AFTER the uk-design HTML mock has PASSED uk-review.

Arguments: $ARGUMENTS
