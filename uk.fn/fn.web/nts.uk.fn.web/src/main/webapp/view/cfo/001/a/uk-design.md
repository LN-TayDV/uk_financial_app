# UK design ADR — CFO001 Dupont / ROIC Pair chart

**Pattern:** J (ANALYTICS PAIR) — table‖chart cùng viewport.

**Justification:** Reading order table + chart paired for same KPI; not Pattern A/B list Modal.

**SoT:** docs/rebuild/UK_UI_DESIGN_RULES.md §4 · UK_FN_LAYOUT_CONTENT_TABLE_CHART_PATTERNS.md §0.3

## C5 — Period / report matrix

**Pattern:** K (MATRIX) — period matrix (nhân tố × quý) + Pair J chart — keep HTML.

**HTML `<table>`:** keep — dynamic period/axis columns không map sạch 1:1 sang list `nts-t-grid`.

**SoT:** docs/rebuild/UK_FN_LAYOUT_CONTENT_TABLE_CHART_PATTERNS.md §0.2 · matrix allowlist.
