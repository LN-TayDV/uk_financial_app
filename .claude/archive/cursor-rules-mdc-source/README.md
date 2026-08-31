# Cursor `.mdc` rule sources (archived, historical)

Verbatim originals of the 5 Cursor Project Rules that used to live at `.cursor/rules/*.mdc`
before the 2026-08-31 `.cursor` → `.claude` migration (see `.claude/CONSOLIDATION.md` — Round 3).

Kept **untouched** for historical reference (do not edit) — the live, Claude-Code-native
versions are the top-level `.claude/*.md` files:

| Original (archived here) | Live replacement |
|---|---|
| `fn-router.mdc` (`alwaysApply: true`) | `.claude/fn-router.md`, imported via `@.claude/fn-router.md` in root `CLAUDE.md` |
| `fn-uk-constitution.mdc` (glob: `uk.fn/**/view/**/*.{vue,ts}`) | `.claude/fn-uk-constitution.md` |
| `fn-be-python-ddd.mdc` (glob: `uk.core/**`, `uk.fn/fn.ctx/**`) | `.claude/fn-be-python-ddd.md` |
| `spa-de-quy.mdc` (glob: `skills/fn-screen/**`, Lane E only) | folded into `.claude/skills/fn-screen/README.md` § "Đệ quy → SPA" |

`fn-label-component-layout.mdc` was empty/dead and was dropped (not archived — nothing to keep).

Claude Code has no path-glob auto-attach or `alwaysApply` frontmatter, so the router's
always-on rule became a root `CLAUDE.md` `@import`, and the 2 glob-scoped rules became plain
docs that `CLAUDE.md` points to explicitly for the matching paths.
