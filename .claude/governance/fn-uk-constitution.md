# FN UK Constitution (glob hard)

> Ported from Cursor's `.cursor/rules/fn-uk-constitution.mdc` (`globs:
> financial-app/**/uk.fn/**/view/**/*.{vue,ts}, **/nts.uk.fn.web/**/view/**/*.{vue,ts}`,
> `alwaysApply: false`). Claude Code has no path-glob auto-attach, so read this explicitly —
> `.claude/governance/AGENTS.md`'s "Catalogue component/layout có sẵn" rule already points here — whenever touching
> `uk.fn/**/view/**/*.{vue,ts}` or `nts.uk.fn.web/**/view/**/*.{vue,ts}`.

Stop if violated. Layout/gap/unit/cards/pair → `.claude/governance/LAW.md`.

1. **R1 Shell** — `screen-layout` + registered `app-*-layout` / `ScreenModal` + `ntsModal()`. No homemade page chrome.
2. **R2 Zones** — Commands in `#actions` → Teleport `#functions-area` (dialog: footer). No orphan action rows under grid (wizard Prev/Next exception).
3. **R3 Actions** — Affirmative = `primary`. Destructive = `danger`. Nav-out = link button.
6. **R6 Feedback** — `screenDialogService` / `ui-notification` / `ntsModal` — no `alert`/`confirm`.
8. **R8 Grid** — Business lists = `nts-grid*` — no raw `<table>` for flat business data (matrix may DEFER).
11. **R11 Legacy** — Do not touch `view/{frp,fov,ffr,siif,hbm}/**`.
