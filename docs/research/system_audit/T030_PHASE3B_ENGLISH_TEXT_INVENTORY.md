# T030 Phase 3B — English-Text-in-UI Inventory (read-only research)

## 1. Method

Raw material — exactly this command, run from the repo root:

```
grep -rniE "\b(Model|Result|Status|Records|Output|Evaluate|Confidence|Completed|Pending|Failed| Quantification|Regression|Timeseries)\b" uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view --include=*.vue --include=*.vm.ts
```

- **Raw hit count: 1230 lines.**
- After mechanical removal of pure-code noise (`v-model=`, `:model-value`/`@update:model-value`
  bindings, `.status`/`.result` property access, `status:`/`result:` type declarations, the
  already-i18n'd `<template #result>` catalog slot, etc.) **234 lines** remained as candidates.
- Every remaining candidate file was opened and read in context (template render path or actual
  string-literal usage) to confirm it is genuinely painted on screen — not a class/type/variable
  name, CSS class, code comment, or slot name that merely contains one of the keywords.
- **38 rows survived filtering into the real inventory below**: 29 (a), 4 (b, kept only because
  borderline enough to explain), 5 (c). Category (d) terms are not separate table rows — see §4 —
  they are the same lines as certain (a) rows, called out separately per the task's instruction not
  to propose a translation for them.
- The previously-confirmed example (`func/002/a/index.vue:213/239`, "Định lượng (Quantification) —
  Model Run Output → Formula Evaluate") is included below along with the rest of that screen's
  issues (raw `COMPLETED` status and raw `Reliable`/`Low-confidence`/`Unreliable` reliability label,
  both shown un-mapped).

## 2. Inventory (grouped by screen)

### cbm/000/a

| File:Line | English text (as seen) | Category | Suggested Vietnamese translation | Notes |
|---|---|---|---|---|
| `cbm/000/a/index.vue:19` | `<h1 class="cbm000-a-brand">Company Business Model</h1>` | a | "Mô hình Kinh doanh Doanh nghiệp" | Page brand/H1, 100% English. CBM = "Company Business Model" acronym for the whole module — may be a deliberate brand name; user should decide whether to translate or keep as a proper-noun module title. |

### cbm/101/a

| File:Line | English text (as seen) | Category | Suggested Vietnamese translation | Notes |
|---|---|---|---|---|
| `cbm/101/a/index.vue:31-35` (used by column formatter at `:95-98`) | `statusLabel(s)` returns raw `'live'` / `'frozen'` unchanged | c | live → "Đang áp dụng"; frozen → "Đã khoá" | The status column (`headerText: 'Trạng thái'`) already routes through a formatter function — the function exists but is a no-op passthrough, so the raw English enum reaches the grid cell untranslated. Same shape as the `STATUS_LABEL`/`BUCKET_LABEL` convention below — just needs the map filled in. |
| `cbm/101/a/index.vue:85` | `` `${text} · calculated` `` appended to a numeric cell when `note` contains `'RECLASS E'` | a | "· đã tính" | Shown inline in the Inputs t-grid value column for reclassified rows. |

### func/002/a (Econometric Model Workbench — reference screen)

| File:Line | English text (as seen) | Category | Suggested Vietnamese translation | Notes |
|---|---|---|---|---|
| `func/002/a/index.vue:215` | `<h3 class="func002-a-h3">Model Run Records</h3>` | a | "Bản ghi lượt chạy mô hình" | |
| `func/002/a/index.vue:221` | `<th>run_id</th>` | b (low-confidence) | — | Raw backend field name used as a column header. Borderline: could be treated as (a) ("Mã lượt chạy") since it is visually a header, but it reads as a technical identifier column shown to power users; flagging low-confidence rather than silently dropping. |
| `func/002/a/index.vue:222` | `<th>Model</th>` | a | "Mô hình" | |
| `func/002/a/index.vue:234`, backed by `func/002/a/econometrics/utils/econometrics-api.ts:111` (`status: string`) and `uk.fn/fn.ctx/func/ws/econometrics/econometrics_web_service.py:276` (`status="COMPLETED"`) | `<td>{{ r.status }}</td>` renders raw `COMPLETED` | c | COMPLETED → "Hoàn tất" (plus whatever other values the backend emits, e.g. PENDING/FAILED) | This is the exact case called out in the task brief — no display-map exists at all for this column, unlike the `STATUS_LABEL`/`BUCKET_LABEL` examples elsewhere in the codebase (see §3). |
| `func/002/a/index.vue:233,274`, type at `econometrics-api.ts:110` (`'Reliable' \| 'Low-confidence' \| 'Unreliable'`) | `{{ r.reliability_label }}` / `{{ vm.quantifyResult.reliability_label }}` render the raw English label | c | Reliable → "Đáng tin cậy"; Low-confidence → "Độ tin cậy thấp"; Unreliable → "Không đáng tin cậy" | Same "Model Run Records" table and the Quantification result panel. This is the other half of the task's flagged example. |
| `func/002/a/index.vue:239` (confirmed reference example) | `Định lượng (Quantification) — Model Run Output → Formula Evaluate` | a | "Định lượng — Đầu ra lượt chạy mô hình → Tính công thức" (keep "Định lượng" as already-Vietnamese, drop the parenthetical English gloss) | |
| `func/002/a/index.vue:268` | `<nts-button ... text="Tạo Quantification" .../>` | a | "Tạo lượt định lượng" | |

### func/001/a & demo/001/a — shared `finance-formulas` catalog components (byte-identical directory duplicated under both screens)

| File:Line | English text (as seen) | Category | Suggested Vietnamese translation | Notes |
|---|---|---|---|---|
| `.../finance-formulas/components/catalog/FormulaPathFlowchart.vue:175-176` (func/001/a) and `:176` (demo/001/a) | `<span ...>Output cuối dev cần</span>` | a | "Đầu ra cuối dev cần" | Same file exists twice (func/001/a and demo/001/a copies) — fix both. |
| `FormulaPathFlowchart.vue:368-373` (both copies) | `"③ Chi tiết từng bước evaluate (mở rộng)"`, `<h5>Bước evaluate</h5>` | a | "Chi tiết từng bước tính (mở rộng)"; "Bước tính" | |
| `FormulaPathFlowchart.vue:484-485` (both copies) | `<h5>Lưu output</h5>` | a | "Lưu đầu ra" | |
| `FormulaPathMindMapNode.vue:42` (both copies) | `<p ...>OUT</p>` | a (low-confidence) | "RA" or keep as a visual glyph | Short badge/tag on a mind-map node marking an "output" step; may be intentional iconographic shorthand rather than a real label — flagging rather than dropping. |
| `FormulaPathStepModal.vue:76` (demo copy) / `:79` (func copy) | `<h5>Output</h5>` | a | "Đầu ra" | |
| `FormulaPhaseCalculatorPanel.vue:281` (demo) / `:285` (func) | `Công thức này chưa có máy tính evaluate.` | a | `Công thức này chưa có máy tính.` (drop "evaluate", it adds nothing) | |

### data/004/a

| File:Line | English text (as seen) | Category | Suggested Vietnamese translation | Notes |
|---|---|---|---|---|
| `data/004/a/index.vue:53` | `{key: 'bucketId', header: 'Bucket', ...}` | a | "Nhóm tuổi nợ" | The *values* in this column are already correctly mapped through `BUCKET_LABEL` (see §3) — only the column *header* text itself is still the raw English word "Bucket". |

### data/005/a

| File:Line | English text (as seen) | Category | Suggested Vietnamese translation | Notes |
|---|---|---|---|---|
| `data/005/a/index.vue:68`, type at `data005.a.vm.ts:13` (`Data005DriverStatus = 'Due' \| 'Paid'`) | `{key: 'status', header: 'Trạng thái', width: 90}` — no formatter | c | Due → "Đến hạn"; Paid → "Đã thanh toán" | Unlike every sibling column in this same grid, the status column has no `formatter`, so the raw English enum value renders directly in the cell. |

### sbiz/009/a

| File:Line | English text (as seen) | Category | Suggested Vietnamese translation | Notes |
|---|---|---|---|---|
| `sbiz/009/a/index.vue:56` | `aria-label="Chi tiết kết quả (MODEL RESULT)"` | a | `aria-label="Chi tiết kết quả"` (drop the English parenthetical entirely) | Accessible name read by screen readers — genuinely user-facing to assistive-tech users even though not visually rendered as a heading. |
| `sbiz/009/a/index.vue:59` | `Kết quả tính toán (DERIVED — Formula Evaluate #137/#138/#396, không phải số liệu quan sát)` | a | `Kết quả tính toán (đã suy ra — tính theo công thức #137/#138/#396, không phải số liệu quan sát)` | |

### Cross-screen pattern: BE-provenance note mixes the English verb "evaluate" into an otherwise-Vietnamese sentence

Verified by reading both the `.vm.ts` (where the string is assembled) and the paired `index.vue`
(where a `<span v-if="vm.beXxxNote"> — {{ vm.beXxxNote }}</span>` or `<nts-help-button>` actually
renders it) for every row below — all 12 render sites were opened and confirmed, not assumed.

| File:Line | English text (as seen) | Category | Suggested Vietnamese translation | Notes |
|---|---|---|---|---|
| `apar/001/a/apar001.a.vm.ts:450` (renders at `index.vue:143`) | `DSO series ← evaluate #17 từng kỳ` | a | `DSO series ← tính theo công thức #17 từng kỳ` | DSO is a finance term — see §4(d). |
| `apar/002/a/apar002.a.vm.ts:299` (renders at `index.vue:218`) | `DPO series ← evaluate #19 từng kỳ` | a | `DPO series ← tính theo công thức #19 từng kỳ` | DPO — see §4(d). |
| `cfo/001/a/cfo001.a.vm.ts:419,423,427,458,459,464` (renders at `index.vue:129-130,242-243`) | `WACC ← evaluate #88`; `ROE kỳ hiện tại ← evaluate #30`; `evaluate #88=X% ≠ BA Y% — giữ freeze`; `evaluate #88 lỗi — giữ WACC freeze BA` | a | `WACC ← tính theo công thức #88`; `ROE kỳ hiện tại ← tính theo công thức #30`; etc. | WACC, ROE — see §4(d). |
| `cfo/002/a/cfo002.a.vm.ts:267,271` (renders at `index.vue:29`) | `MertonPD ← evaluate #261`; `evaluate #261 lỗi — CDF local` | a | `MertonPD ← tính theo công thức #261` | MertonPD/DD — see §4(d). |
| `cfo/003/a/cfo003.a.vm.ts:394` (renders at `index.vue:217`) | `Tab1 ← evaluate #62 #63 #64 #65 #67` | a | `Mục 1 ← tính theo công thức #62 #63 #64 #65 #67` | "Tab1" itself is also an untranslated English/numeral shorthand. |
| `cfo/005/a/cfo005.a.vm.ts:147,151,155` (renders at `index.vue:104`) | `SGR ← evaluate #146`; `evaluate #146=X% — giữ freeze BA` | a | `SGR ← tính theo công thức #146` | SGR — see §4(d). |
| `cfo/006/a/cfo006.a.vm.ts:168,172,176` (renders at `index.vue:69`) | `WACC ← evaluate #88` | a | `WACC ← tính theo công thức #88` | WACC — see §4(d). |
| `cfo/007/a/cfo007.a.vm.ts:195-218` (renders at `index.vue:90`, via `notes.push(...)` joined into `beMetricsNote`) | `ROE ← evaluate #30`; `DSO ← evaluate #17`; `evaluate #30: ...` | a | `ROE ← tính theo công thức #30`; `DSO ← tính theo công thức #17` | ROE, DSO — see §4(d). |
| `cfo/008/a/cfo008.a.vm.ts:165,169` (renders at `index.vue:64`) | `ROE dự kiến ← evaluate #30` | a | `ROE dự kiến ← tính theo công thức #30` | ROE — see §4(d). |
| `cfo/009/a/cfo009.a.vm.ts:161,165` (renders at `index.vue:14`) | `Gordon P0 ← evaluate #53 (k=Re)` | a | `Gordon P0 ← tính theo công thức #53 (k=Re)` | "Gordon", "P0", "Re" are model-notation shorthand — see §4(d). |
| `cfo/101/a/cfo101.a.vm.ts:167,182,187` (renders at `index.vue:11`) | `Hamada ← evaluate #89 / #90` | a | `Hamada ← tính theo công thức #89 / #90` | Hamada equation name — see §4(d). |
| `home/001/a/home001.a.vm.ts:274,279` (renders at `index.vue:56`) | `ROE ← evaluate #30`; `evaluate #30 lệch/ lỗi — giữ 18.5` | a | `ROE ← tính theo công thức #30` | ROE — see §4(d). |
| `cbm/005/a/cbm005.a.vm.ts:66,155` (renders at `index.vue:19`) | `Tỷ số — tính bằng Formula Evaluate (#11/12/14/16/18/22/25).` | a | `Tỷ số — tính bằng công thức (#11/12/14/16/18/22/25).` | |

### data/103/a

| File:Line | English text (as seen) | Category | Suggested Vietnamese translation | Notes |
|---|---|---|---|---|
| `data/103/a/data103.a.vm.ts:68` | Dialog message: `Đã áp dụng ngưỡng stale — ma trận DATA-01 sẽ re-evaluate.` | a | `Đã áp dụng ngưỡng cũ — ma trận DATA-01 sẽ tính lại.` | Shown via `getDialogService().info({message:...})` — an actual modal the user sees. Both "stale" and "re-evaluate" are English. |

### Low-priority / dev-catalog-only findings (demo/001/a component showcase)

`demo/001/a` is an internal Vue-component style-guide/catalog (Storybook-like), not one of the
financial business screens. Its `<template #result>` heading is already correctly localized
through `catalogI18nVi.layout.result = 'Kết quả'` (`catalog-i18n-vi.ts:27`), which is why the ~250
`<template #result>` hits from the raw grep were false positives, not real English. Two remaining
items are genuinely English but low priority:

| File:Line | English text (as seen) | Category | Suggested Vietnamese translation | Notes |
|---|---|---|---|---|
| `demo/001/a/pages/misc/UtilFileuploadCatalogPage.vue:31` | `` singleLog.value = `upload() failed: ${String(e)}` `` | b | — | Dev-tool demo log line, not user-facing app copy. |
| `demo/001/a/pages/get-start/OverviewCatalogPage.vue:20` | `` `<!-- side menu from component pick, — demo → Code → Result → Options → Usage guide in ordercheck -->` `` | b | — | Displayed inside a "sample code" viewer as a literal code comment being demonstrated, not real UI text. |
| `demo/001/a/pages/tree-grid/TgridCatalogPage.vue:242-251` and similar demo pages | Button labels are literal method calls, e.g. `checkAll(flag)`, `disableNtsControlAt(status)` | b | — | Deliberate developer-reference convention across the whole catalog (button label = the API call it demonstrates). Not enumerated line-by-line; same pattern recurs on most catalog pages and should not be translated. |

## 3. Existing display-map convention (for future edits to copy)

The codebase already has the "store the raw enum, translate only at the display site" convention in
at least three places — new fixes for the (c) rows above should copy this shape exactly rather than
inventing a new one:

- **Cleanest example**: `apar/004/a/apar004.a.vm.ts:45-49` defines
  `const STATUS_LABEL: Record<InvoiceStatus, string> = {OPEN: 'Mở', PAID: 'Đã thanh toán', VOID: 'Huỷ'}`,
  used at `:101-102` as `formatter: (v) => STATUS_LABEL[v as InvoiceStatus] ?? String(v ?? '')` inside
  the grid's column definition. The underlying `invoice.status` value is never changed.
- `data/004/a/data004.a.vm.ts:136-142` defines `BUCKET_LABEL` the same way, exposed as
  `vm.bucketLabel`, and consumed via a local `formatBucket()` helper in `data/004/a/index.vue:18-19,53`.
- `sys/105/a/sys105.a.vm.ts:35-39` defines `BADGE_LABEL: Record<TrangThaiDuLieu, string>`, consumed by
  the `trangThaiLabel` getter at `:65-67` — **but note this map itself has a bug**: `STALE: 'Stale'`
  (line 38) maps the English enum to itself instead of translating it, i.e. this exact convention has
  already been used once and mis-applied once. Recommend fixing this alongside the new (c) rows.

## 4. Category (d) — established finance/econometrics terms (chưa quyết / undecided)

These appear inline inside several of the (a) rows above (the "evaluate #NN" provenance notes) and
are not being proposed for translation — flagged only for the user to decide whether they stay in
Latin-letter form:

- **WACC** — `cfo/001/a/index.vue` (also spelled out in full elsewhere on that screen: ROIC, EVA), `cfo/006/a`
- **ROE** — `cfo/001/a`, `cfo/007/a`, `cfo/008/a`, `home/001/a`
- **DSO** / **DPO** — `apar/001/a`, `apar/002/a`, `cfo/007/a`
- **SGR** (Sustainable Growth Rate) — `cfo/005/a`
- **MertonPD / DD** (Merton Distance-to-Default) — `cfo/002/a`
- **Gordon / P0 / Re** (Gordon Growth Model notation) — `cfo/009/a`
- **Hamada** (Hamada equation) — `cfo/101/a`
- **OLS / NLS** — mentioned in an internal engineering comment in `func/002/a/func002.a.vm.ts:5,66`
  only (not user-facing there), but the same abbreviations are very likely to surface in the
  data-driven `model_name_vi` labels rendered at `func/002/a/index.vue:68,205` — worth a follow-up
  check once real registry data is wired up.

## 5. Summary

- **29 rows** — category (a), hardcoded English UI text needing a Vietnamese label (12 of these are
  the repeated "evaluate #NN" provenance-note pattern spanning apar/001, apar/002, cfo/001, cfo/002,
  cfo/003, cfo/005, cfo/006, cfo/007, cfo/008, cfo/009, cfo/101, home/001; 6 more are the duplicated
  `finance-formulas` catalog component under both func/001/a and demo/001/a).
- **4 rows** — category (b), kept only to document why they are not real findings (dev-catalog code
  samples / a borderline column header).
- **5 rows** — category (c), raw backend enum/status values reaching the screen with no display-map:
  `func/002/a` (status `COMPLETED…`, reliability_label `Reliable/Low-confidence/Unreliable`),
  `cbm/101/a` (`live`/`frozen`), `data/005/a` (`Due`/`Paid`), and `sys/105/a`'s existing map missing
  the `STALE` translation.
- **~10 terms** — category (d), finance/econometrics abbreviations flagged undecided (§4), not
  counted as translation work.
- **Screens with the most work**, for sequencing the follow-up translation pass in small per-screen
  groups: **func/002/a** (2 raw-enum columns + 3 hardcoded headings/labels — the highest-value single
  screen), the **12-screen "evaluate #NN" provenance-note pattern** (same one-line fix repeated,
  could be done as a single sweep since the string shape is identical everywhere), then
  **cbm/101/a**, **sbiz/009/a**, **data/004/a**, **data/005/a**, **cbm/005/a**, **data/103/a**,
  **cbm/000/a**, and the **func/001/a ⇄ demo/001/a duplicated finance-formulas catalog components**
  (fix both copies together, they are byte-identical files).

This is an inventory only — no files were modified. The next step (not part of this task) is a
small per-screen translation pass, starting with func/002/a and the evaluate-note sweep.
