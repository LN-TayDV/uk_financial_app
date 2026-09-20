# Warning CSS Isolation — foundation fix (UI-MSG-002)

## Verdict

Broken Warning was a **component cascade** problem (shared `#operation-info` + legacy absolute layout), not CF screen CSS.

## Root cause

1. `NtsNotification` always rendered `id="operation-info"` → collision + L0/legacy absolute icon/close (`left: 85px`, `padding-left: 140px`, `line-height: 12px`).
2. In-page instance had **no self-contained flex layout**.
3. Demo host re-applied absolute `operation-info-layout` onto preview.
4. Test expected missing `uk-app-components` page rules (wrong layer).

## Fix

| Layer | Change |
|-------|--------|
| Component | `NtsNotification.vue` — scoped flex strip; `masterChrome` for id only |
| Master | `UiMasterNotification` passes `master-chrome` |
| Mixin | `_operation-info.layout.scss` → `ui-notification-strip-layout` (flex) |
| Frame | `frame-shim` uses flex mixin for `#master-wrapper > #operation-info` |
| Demo | `demo-shim-hosts` no longer forces absolute layout |
| Grammar | `MESSAGE-GRAMMAR.md` · **UI-MSG-002** · **P-SHARED** · LAYOUT-020 · `/fn-ui` skill |

## Principle locked

**Shared Component > Page CSS.** Variants only via intentional component grammar.

## Acceptance / multi-context

Must hold for: full-width · MD/detail · panel · beside peers · long message. One-screen-only = FAIL.
