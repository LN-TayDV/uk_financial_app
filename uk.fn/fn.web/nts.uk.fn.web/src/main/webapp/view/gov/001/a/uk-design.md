# UK design ADR — GOV001 Chốt số kỳ

## Pattern (preset)

**Primary: D+H** — tab *Chốt một kỳ* = detail/workbench (D); tab *Wizard chốt dải kỳ* = wizard (H).

**Not whole-screen K.** Ma trận sẵn sàng chỉ là fragment K trong **wizard bước 2**.

## C5 — Ma trận sẵn sàng (wizard bước 2)

**Pattern fragment:** K (MATRIX) — kỳ × nguồn (BCTC / AR-AP / NH / WACC / Pack) + checkbox include.

**HTML `<table>`:** keep — checkbox per-row + status badges không map sạch 1:1 sang list `nts-t-grid` trong wave này.

**SoT:** `docs/rebuild/UK_FN_LAYOUT_CONTENT_TABLE_CHART_PATTERNS.md` §0.2 · matrix allowlist · `html-table-adr-allowlist.json`.

## C1 / L1

Lệnh cấp màn (Chốt / Xuất / Mở lại / Chốt hàng loạt) nằm trên `app-page-layout` `#actions` → `#functions-area`.  
Wizard Tiếp/Quay lại + preset 8Q/12Q giữ trong body (criteria / step nav — SoT ngoại lệ).

## L2 / §4b

`align="start"` · `width: 100%` · `max-width: none` — không letterbox. Matrix table full width.
