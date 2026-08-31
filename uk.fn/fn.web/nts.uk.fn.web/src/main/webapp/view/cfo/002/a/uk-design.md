# UK design ADR — CFO002 Z-Score Pair chart

**Pattern:** J (ANALYTICS PAIR) — table‖chart cùng viewport.

**Justification:** Reading order table + chart paired for same KPI; not Pattern A/B list Modal.

**SoT:** docs/rebuild/UK_UI_DESIGN_RULES.md §4 · UK_FN_LAYOUT_CONTENT_TABLE_CHART_PATTERNS.md §0.3

## C5 — Period / report matrix

**Pattern:** K (MATRIX) — period matrix (X1–Z × quý, header = period picker) — keep HTML.

**HTML `<table>`:** keep — dynamic period columns + interactive header không map sạch 1:1 sang list `nts-t-grid`.

**SoT:** docs/rebuild/UK_FN_LAYOUT_CONTENT_TABLE_CHART_PATTERNS.md §0.2 · matrix allowlist.
