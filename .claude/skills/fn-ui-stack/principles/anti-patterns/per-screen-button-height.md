# Anti-pattern — Per-screen button height

**Violates:** BTN-HEIGHT-001 (P0) · R-area-04b · `08-interaction.md`

## Smell

`view/**/*.css` (or scoped style) sets `height` / `min-height` / vertical `padding` on `button` / `.proceed` / `.fn-actions button` to values other than `var(--uk-app-action-height, 30px)` — e.g. 32 / 36 / 40 “normalize Carbon”.

## Why wrong

Fleet density is one UK token. Criteria「Ẩn phân tích」and `#actions`「Làm mới」must match without per-ticket CSS.

## Fix

1. Remove the view override.
2. Ensure SoT: `--uk-app-action-height` · `%btn-default` · `buttons-shim` · `uk-app-actions-row`.
3. Do **not** re-add height in the screen stylesheet.

## Exceptions (not this anti-pattern)

- `_button.scss` size classes: `.small` / `.large` / `.x-large`
- `.link` icon tiles, `.schedule`, `fit-to-editor`
- Catalog chrome / specialized calculator widgets (not standard `nts-button` toolbar) — still prefer token when the control is a standard action button
