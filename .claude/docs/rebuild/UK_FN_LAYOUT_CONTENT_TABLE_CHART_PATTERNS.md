# UK FN — Layout · Content · TABLE · CHART patterns (SSOT)

> **Status:** PHASE 0 audit + chốt pattern — **không invent layout**.  
> **Sources:** `docs/research/UK_AT_LAYOUT_GRAMMAR.md` · `docs/rebuild/UK_UI_DESIGN_RULES.md` ·  
> vue-ui catalog `view/demo/001/**` · exemplars `cf/004`, `cfo/003`, `TgridCatalogPage`.  
> **Bean / route id:** không đổi; chỉ nhãn UI + markup pattern.

---

## 0.1 Layout & actions (chốt)

| ID | Pattern | Markup | Cấm |
|----|---------|--------|-----|
| **L-SHELL** | ScreenLayout + `#actions` 50\|50 | `.fn-actions.fn-actions--halves` | field / date / filter trên `#actions` |
| **L-MD** | Master \| Detail | `app-master-detail-layout` / workspace | card thay list nghiệp vụ |
| **L-SPLIT-SCROLL** | 2 pane độc lập | mỗi pane `overflow-y: auto`; height budget từ shell (`flex` + `min-height: 0`) | **1 scrollbar trang** cho cả 2 cột |
| **C10 FIT-15** | Contents khít viewport | `#contents-area` inset `--uk-app-content-inset: 15px`; desk `max-width: none` | letterbox `:max-width` 960/1200 căn giữa |
| **NAV-LABEL** | Link = tên tiếng Việt | `nts-button-link` / mega-nav `label` | mã `SET-` / `MAIN-` / `DATA-xx` trên UI |
| **HELP** | Giải thích phụ | `nts-help-button` | `p.*-hint` dài thay help |
| **ALERT** | Cảnh báo cần thấy | `ui-notification` | banner HTML tự chế |

### L-SPLIT-SCROLL (FUNC001 / catalog MD)

```text
┌──── desktop workspace (height cố định dưới tabs) ────┐
│ Tabs — flex: 0 0 auto                                 │
│ ┌──── pane TRÁI ─────┬──── pane PHẢI ───────────────┐ │
│ │ filter + list      │ chi tiết / Σ                 │ │
│ │ overflow-y: auto   │ overflow-y: auto             │ │
│ │ scrollbar RIÊNG    │ scrollbar RIÊNG              │ │
│ └────────────────────┴──────────────────────────────┘ │
└───────────────────────────────────────────────────────┘
```

- Hai pane cùng hàng; `display: grid` + `grid-template-rows: minmax(0,1fr)` + `height: 100%`.
- Cuộn trái **không** kéo phải và ngược lại.
- Empty phải: `← Chọn công thức` nằm **trong** pane phải.
- Cấm: `overflow` trên `app-page-layout` / body làm một scrollbar chung hai cột.

---

## 0.2 TABLE (P0)

### Luật

- Nhiều dòng nghiệp vụ → **`nts-t-grid`** (catalog).  
  **CẤM** `<table>` HTML nghiệp vụ / div-grid giả (`*matrix*`, `*sheet*` không ADR).
- Search / criteria **trên** grid; không nhét business block giữa search và table.
- Desk: header + row height token UK; không CSS đè cell lung tung.
- Cột tiền / số: formatter SoT (`fmtMoney` / screen helpers); không invent.
- Engine: **`nts-t-grid`** (TGrid). Không nhầm `nts-grid` passthrough trừ khi catalog demo passthrough.

### Golden

| Role | Path |
|------|------|
| Catalog | `view/demo/001/a/pages/tree-grid/TgridCatalogPage.vue` |
| Product | `view/cf/004/a/index.vue`, `view/cfo/003/a/index.vue` |

### Audit — màn có “bảng” (product `index.vue`, excl. demo)

| path | hiện dùng | target nts-t-grid? | notes |
|------|-----------|--------------------|-------|
| `apar/002/a` | HTML + `nts-t-grid` | partial → drop HTML | dual |
| `apar/003/a` | `nts-t-grid` | OK | chart inline → §0.3 |
| `apar/101/a` | HTML + `nts-t-grid` | drop HTML | |
| `cbm/001/a` | HTML + `nts-t-grid` + chart | drop HTML list; chart §0.3 | |
| `cbm/002/a` … `cbm/006/a` | HTML | **yes** (list) hoặc ADR matrix | desk CBM |
| `cbm/101/a` | HTML | yes / ADR | |
| `cf/003/a` | HTML + chart | yes list; report lines ADR? | |
| `cf/004/a` | `nts-t-grid` + chart | OK table | Pair J / modal? |
| `cf/101`–`103` | `nts-t-grid` | OK | |
| `cfo/001`,`002`,`004`–`006`,`008`,`009` | HTML (± t-grid) | yes where list | |
| `cfo/003`,`007`,`010`,`011`,`102`,`103` | `nts-t-grid` | OK | chart §0.3 |
| `cfo/101` | HTML | yes | |
| `data/002`,`004`,`005` | HTML | **Pattern K / report** → ADR hoặc t-grid | BCTC matrix |
| `data/101`,`102` | `nts-t-grid` | OK | |
| `form/101` | `nts-t-grid` | OK | |
| `gov/001/a` | HTML | yes / ADR | |
| `home/001` | `nts-t-grid` | OK | |
| `sys/102/a` | HTML (năm ngang) | **ADR Pattern K** matrix thuế | không ép row-grid |
| `sys/104/a` | HTML | yes permission matrix → K ADR hoặc t-grid | |

**Allowlist ADR HTML (ghi trong `uk-design.md` màn):** matrix báo cáo / năm ngang / permission khi không map được sang row `nts-t-grid` mà vẫn UK Pattern K.

---

## 0.3 CHART

### Luật (UK RULES §4)

- Pattern **A/B** list: nút **[Biểu đồ]** góc phải vùng table → **Modal** → data = cùng table.
- Exception **Pattern J** pair table‖chart: cần justification trong `uk-design.md`.
- Hub **F**: mini-viz chỉ khi IA hub cho phép.

**Cấm:** chart inline chen giữa list phá reading order; chart data lệch table; chart lib ngoài `nts-chart`.

### Golden

| Role | Path |
|------|------|
| Catalog | `view/demo/001/a/pages/charts/ChartCatalogPage.vue` (dev SoT — Modal + option) |
| Pair J exemplar | `cfo/003` (cashflow / hòa vốn có justification) · `cf/004` exposure |

### Audit — product chart

| path | chart hiện tại | Modal vs Pair J | fix |
|------|----------------|-----------------|-----|
| `apar/001`,`002` | inline aging/DSO/DPO | → Modal A/B | nút Biểu đồ + modal cùng data |
| `apar/003` | inline trend | Modal hoặc J+ADR | |
| `cf/001`,`002` | inline hub-ish | F hub OK nếu IA; else Modal | |
| `cf/003` | inline trend/waterfall | Modal / report ADR | |
| `cf/004` | inline exposure | Pair J + ADR hoặc Modal | |
| `cbm/001` + `cbm-desk-charts` | inline | Modal / desk ADR | |
| `cfo/001`,`002`,`007`,`008`,`010`,`011` | inline | Modal A/B trừ J+ADR | |
| `cfo/003` | pair-ish | **Pair J** keep + `uk-design.md` | |
| `siif/001` | inline hub | Hub F OK nếu IA | |

---

## 0.4 DEMO catalog (dev reference)

### Root cause (PHASE 0.4)

Code còn đủ dưới `view/demo/001/**` (Bean `DEMO001_A`…`O`, loaders generated).  
**Mega-nav Django cố ý bỏ DEMO** (`navigation_tree_builder._PROGRAMS` / `_GROUPS` không có `DEMO001A`; test `test_navigation_tree.py` assert `DEMO001A not in ids`).  
`programs.json` cũng **không** có entry DEMO → soft-nav / program list thiếu.

### Khôi phục (PHASE 1)

1. Thêm `DEMO001A` → label TV **「Thư viện thành phần (Demo)」**, path `/view/demo/001/a` vào `_PROGRAMS` + group Dev trong `_GROUPS`.
2. Thêm cùng entry vào `view/_registry/programs.json`.
3. Đổi test: **expect** `DEMO001A` **in** ids; label không hiện mã `DEMO001` trên UI.
4. Hub sidebar catalog đã có VI groups (`catalog-i18n-vi`); bổ sung mục **Biểu đồ** nếu thiếu Chart catalog page.

### Dev mở Demo thế nào

1. Chạy BE `:8082` + FE gateway `:8085`.
2. Mega-nav → nhóm **Dev / Thư viện** → **Thư viện thành phần (Demo)**  
   hoặc URL trực tiếp: `http://127.0.0.1:8085/nts.uk.fn.web/view/demo/001/a/`.
3. Nav trái catalog: Bắt đầu · Form · Lưới & cây (TGrid) · Biểu đồ · Thông báo · Help · Layout…
4. Smoke: `tgrid` · `chart` · `helpbutton` · `notification`.

---

## 0.5 FUNC001 split-scroll (spec)

- Màn: `view/func/001/a/` + `FinanceFormulaCalculatorCatalogPage.vue` + `FormulaFullCatalogPanel` / phase panels.
- **BUG gốc:** tab Danh mục thiếu `fin-calc__workspace-pair` height lock;  
  `.fin-calc__panel-detail-scroll` / `.fin-calc__detail--catalog-preview` = `overflow: hidden`;  
  list dùng `max-height` ~3 dòng + scroll riêng trên `<ul>` trong khi detail không cuộn → trang/workspace cuộn chung.
- Target: L-SPLIT-SCROLL như §0.1; checkbox **Có API** / **Cho phép tính** (không English trần).

---

## PHASE map

| Phase | Việc |
|-------|------|
| 0 | File này + audit |
| 1 | Restore DEMO nav + Chart catalog page + VI hub |
| 2 | FUNC001 2 scrollbar + VI |
| 3 | Fleet TABLE → nts-t-grid (allowlist ADR) |
| 4 | Fleet CHART → Modal / Pair J |
| 5 | NAV-LABEL · HELP · ALERT residual |
| 6 | Gate scripts + báo cáo |

---

## PHASE status (cập nhật)

| Phase | Status |
|-------|--------|
| 0 SSOT + audit | **DONE** — file này |
| 1 DEMO nav | **DONE** — `DEMO001A` mega-nav + programs.json; Chart catalog page |
| 2 FUNC001 L-SPLIT-SCROLL | **DONE** — FormulaFullCatalogPanel + SCSS + page overflow lock; VI filters |
| 3 TABLE fleet | **PARTIAL** — apar/002 DPO → t-grid; ADR allowlist matrices; residual list HTML below |
| 4 CHART fleet | **PENDING** — Chart catalog OK; product inline charts residual |
| 5 NAV-LABEL | **PARTIAL** — button/link labels scrubbed; gate `assert:no-screen-codes` |
| 6 Gate | **WIRED** — `npm run assert:uk-ui` (table gate FAIL until residual=0) |

### Residual TABLE → nts-t-grid (gate FAIL)

`apar/101` · `cfo/001` · `cfo/002` · `cfo/004` · `cfo/005` · `cfo/006` · `cfo/008` · `cfo/009` · `cfo/103` · `gov/001`

## Gate (PHASE 6)

```bash
cd uk.vue/src/main/webapp
npm run assert:no-html-table   # residual list HTML → FAIL
npm run assert:no-screen-codes # PASS (NAV-LABEL attrs)
npm run assert:uk-ui
```

Allowlist: `docs/rebuild/html-table-adr-allowlist.json` + `uk-design.md` per path.

Smoke DEMO: mega-nav **Dev → Thư viện thành phần (Demo)** hoặc  
`http://127.0.0.1:8085/nts.uk.fn.web/view/demo/001/a/`


