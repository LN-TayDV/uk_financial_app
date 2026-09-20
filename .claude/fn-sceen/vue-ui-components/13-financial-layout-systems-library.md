# 13 — Financial Layout Systems Library (world → UK)

> **PHASE:** Knowledge library — đúc **logic chia layout** + **thao tác người dùng** từ hệ thống tài chính lớn & OSS, map 1:1 vào **layout/component UK đã có**.  
> **Không** port chrome Bloomberg/FactSet. **Không** tạo component mới trong `view/` — gap → ADR + hỏi BA.  
> **Conflict:** `00`/`01-playbook` thắng shell-dialog · `12` thắng keyboard/selection · `11` thắng spacing/L0 · `14` thắng chrome budget/KPI pack · `10` thắng fill-width · `09` thắng chọn tag · **file này** thắng *chọn archetype nghiệp vụ → layout stack* khi 01-guide còn mơ hồ.  
> **FIRDE order:** Knowledge → Reasoning → Decision → Workflow → Interaction → Visualization → Implementation (UI cuối).  
> **Skill / rule:** `Skill(fn-ui-stack)` · `.claude/rules/fn-financial-layout.mdc`.

---

## 0. Meta

| Field | Value |
|-------|-------|
| Ngày seal | 2026-08-01 |
| Phạm vi | Mọi màn `uk.fn/**/view/**` + quyết định layout mới |
| Code SSOT | `financial-layout-guide.ts` · `register-screen-layouts.ts` · `vue/components/registry.ts` |
| Skill | `fn-screen-shell` · `fn-financial-layout` · `fn-component-selection` · `fn-component-interaction` |
| Sửa file | OK — CHANGELOG cuối file; không phá 00/12 |

**Cách dùng (Coder):**

1. Xác định **archetype** (§2) từ quyết định nghiệp vụ (không từ “muốn đẹp”).  
2. Lấy **layout stack** §3 + **IX** §4.  
3. Chọn tag theo **09** · spacing **11** · fill **10**.  
4. Reference ngoài chỉ qua §1 + [08](./08-external-refs-gap-map.md) — không map được → ADR.  
5. Ghi comment đầu `index.vue`: `/** R-fin-L-0x … */`.

---

## 1. Evidence ngoài (chỉ lấy phương pháp)

### 1.1 Terminal / workstation tài chính

| Hệ | Logic chia layout (cốt lõi) | Thao tác user | Lấy cho UK | **Cấm** port |
|----|----------------------------|---------------|------------|--------------|
| **Bloomberg Launchpad** | Multi-monitor · View = tập panel · **link** ticker giữa panel · Component Browser · density cao | Command/mnemonic · drag panel · group sync · save View | Density KPI · blotter-like master list · “một context → nhiều pane” | Chrome đen · FAB · toolbar-2 · free-float panel phá `#actions` |
| **FactSet Workstation** | Workspace · tab + **sub-tab** (≤3 tầng) · widget lock/move · cloud save View · FactSearch | Insert app · context menu grid · drawer Options/Filters/Columns | Tabbed detail · grid settings drawer pattern (ADR nếu thiếu) · job search | 3 tầng tab nested vô hạn trong 1 màn FN |
| **Refinitiv / Eikon** | App ribbon + workspace · quote → chart → news linked | Deep-link instrument · alert strip | Metric + chart + list cùng ngữ cảnh | Ribbon Microsoft-style thay Area UK |
| **OpenBB Workspace** ([docs](https://docs.openbb.co/workspace) · GitHub Platform) | **widgets.json** = atom viz · **apps.json** = tab + grid `x,y,w,h` · param **groups** sync | Customize layout · agent-driven layout | Tách *widget type* vs *app layout* (= UK: `nts-*` vs `app-*-layout`) · linking params | Port grid 40-col OpenBB vào shell UK |
| **TradingView** | Chart-first · watchlist side · multi-layout · legend | Crosshair · compare symbols | Chart + side list · legend dual-axis qua `nts-chart` | Full trading chrome |

### 1.2 SaaS / doanh nghiệp tài chính

| Hệ | Logic layout | Thao tác | Lấy | Cấm |
|----|--------------|----------|-----|-----|
| **Stripe Dashboard** | Job-based nav · **metric strip** 4–6 · progressive disclosure · Overview 2-cột | Soft nav · row → detail route · date compare trên KPI | `app-metric-strip` · strip trên chart · job labels | Configurable widget home phá opinionated Pulse |
| **SAP Fiori (Finance)** | Object Page · List Report · Overview Page · Analytical List | Smart Filter · draft · footer actions | Inquiry = filter+grid · form = Object-ish · approval footer | Fiori shell thay `screen-layout` |
| **Salesforce Lightning (Finance Cloud)** | Record page · related lists · path | Inline edit · highlight panel | Master-detail + related tabs | Path component copy CSS |

### 1.3 Design system & grid OSS (GitHub)

| Repo / hệ | Vai trò | Map UK |
|-----------|---------|--------|
| [WAI-ARIA APG](https://www.w3.org/WAI/ARIA/apg/patterns/) | Keyboard/roles | [12](./12-component-interaction-behavior.md) — Tabs/Listbox/Grid/Dialog |
| [adobe/react-spectrum](https://github.com/adobe/react-spectrum) (React Aria) | Selection replace/toggle · focus overlay | R-ix-05 — **không** port runtime |
| [primer/primitives](https://github.com/primer/primitives) | Rest/hover/focus-visible/disabled/loading | R-ix-02/04 |
| [carbon-design-system/carbon](https://github.com/carbon-design-system/carbon) (`@carbon/grid` · layout) | 16-col · spacing scale · density | Align token **11** — không import Carbon CSS |
| [ag-grid/ag-grid](https://github.com/ag-grid/ag-grid) (+ [finance demo](https://github.com/ag-grid/ag-grid-demos)) | Enterprise grid · sparkline · filter | Hành vi → `nts-t-grid`/`fmt*` — không nhúng AG Grid |
| [stripe/stripe-apps patterns](https://docs.stripe.com/stripe-apps/patterns/chart-layout) | Chart height lock · metric+chart pair | `07` + fixed chart host |
| GitLab / GitHub product UI | Project → list → detail · sticky actions | Master-detail · `#actions` sticky Area |

### 1.4 Nguyên lý chung (synthesis — không copy UI)

| ID | Nguyên lý | Hệ minh họa | Hệ quả UK |
|----|-----------|-------------|-----------|
| P-fin-01 | **Context trước canvas** — chọn đối tượng (DN/kỳ/pack) rồi mới pane | Bloomberg link · FactSet FactSearch | Filter/criteria trên; grid/chart dưới (`app-inquiry` / page filters) |
| P-fin-02 | **Một quyết định = một tiêu điểm** — không 5 chart ngang hàng cùng weight | Stripe home · FIRDE | Metric strip → 1 chart chính → bảng đào sâu (`07`) |
| P-fin-03 | **Widget ≠ App layout** — atom data viz tách khỏi khung màn | OpenBB widgets vs apps | `nts-*` / `app-metric-card` trong `app-*-layout` |
| P-fin-04 | **Linking** — đổi selection → refresh pane liên quan | Launchpad group | `v-model` master → detail; cấm sync bằng DOM hack |
| P-fin-05 | **Density theo vai trò** — desk dense; approval/form thoáng hơn | Bloomberg vs Stripe | **11** density; blotter = GridList/TGrid fill |
| P-fin-06 | **Actions cố định chỗ** — footer/Area; không CTA nổi | Fiori · UK Area | `#actions` / `#footer` dialog — AP-02 |
| P-fin-07 | **Progressive disclosure** — overview → drill | Stripe · FactSet tabs | Tab / master-detail / report preview |
| P-fin-08 | **Keyboard = APG** — 1 Tab stop composite | React Aria · APG | **12** · ADR-FE-08 DONE |
| P-fin-09 | **Tone sức khỏe DN** — xanh tốt / đỏ xấu (không đỏ=tăng CK VN) | Desk health | `07` §3 |
| P-fin-10 | **Saved view = optional P2** — không block SoT | Launchpad View · OpenBB apps.json | ADR nếu cần persist layout user |

---

## 2. Archetype nghiệp vụ → layout stack (R-fin-L-*)

> Mỗi màn chọn **đúng 1** archetype. Lai 2 archetype → hỏi BA hoặc ADR family mới — không “dashboard + form” tự do phá shell.

| ID | Archetype | Khi nào (VN / FN) | Shell + content | Body primitive | Ví dụ màn |
|----|-----------|-------------------|-----------------|----------------|-----------|
| **R-fin-L-01** | **Pulse / Overview** | Quét sức khỏe · KPI · ưu tiên | `screen-layout` → `app-page-layout` (+ nested dashboard tile nếu Pulse) | `app-metric-strip` · `app-metric-card` · `nts-chart` · list ưu tiên | HOME001 |
| **R-fin-L-02** | **Blotter / Work queue** | Hàng đợi duyệt · danh sách thao tác | `app-page-layout` `layout=table` hoặc `app-toolbar-layout` | `nts-grid-list` / `nts-t-grid` · `#actions` | CF queue · approval list |
| **R-fin-L-03** | **Master–Detail** | Chọn 1 · xem/sửa nhiều mặt | `app-master-detail-layout` hoặc page `master-detail` | List replace (R-ix-05) · detail form/grid | DATA-001 pack · 101/102 |

**Inventory L-03 table–detail (fleet FN — không định nghĩa pattern mới):**

| Màn / panel | Master | Detail | Tab bọc? |
|-------------|--------|--------|----------|
| `DAT/101/a` | Nguồn đã kết nối | Chi tiết kênh nạp | Không |
| `DAT/102/a` | Danh sách mapping | Chi tiết mapping | Có (facet Pack rules) |
| `DAT/001/a` | Pack matrix | Chi tiết pack / todo | Có (Kỳ hiện tại) |
| `APA/101/a` | Đối tác | Form đối tác | Có |
| `CAS/101/a` | Tài khoản NH | Form sửa | Không |
| `CAS/102/a` | Kịch bản CF | Form hệ số | Không |
| *(OUT)* | TCTD | Chi tiết | Không |
| `CFN/102/a` | Covenant | Form covenant | Không |
| `FRM/001/a` | Thư viện CT | Preview | Không |
| `FRM/101/a` | Biến số | Form biến | Không |
| `TSX/001/a` FullCatalog / PhaseCalculator | List catalog | Preview prose | Trong hub |

**Không phải L-03:** `form/002` (`uk-app-split--table-detail` = editor ‖ chip lib); mọi `--table-chart` (L-06).  
**Cấm:** thêm tab chỉ để tách list/detail khi đã L-03. `#actions` theo R-area-08 (Lưu đầu · danger cuối nhóm phụ).
| **R-fin-L-04** | **Inquiry** | Tiêu chí → kết quả | `app-inquiry-layout` | Criteria collapsible · `nts-t-grid` | Lịch sử GD · audit |
| **R-fin-L-05** | **Tabbed entity** | 1 bản ghi · nhiều facet | `app-tabbed-detail` **hoặc** `nts-tab-panel` trong page | Tabs APG · panel fill | DATA-002 dọc · DATA-003… |
| **R-fin-L-06** | **Analytical matrix** | Kỳ × chỉ tiêu · Z-score | `app-page-layout` `table-chart` | `nts-t-grid`+`fmt*` · chart phụ | CFO-002 · DATA-006 |
| **R-fin-L-07** | **Compare / Reconcile** | 2 nguồn đối chiếu | `app-compare-layout` | 2 pane · optional diff tone | Bank vs GL |
| **R-fin-L-08** | **Report / Statement** | Xem·in·export | `app-report-layout` | Toolbar gọn · preview full | Sao kê · TB |
| **R-fin-L-09** | **Approval object** | Duyệt 1 chứng từ | `app-approval-layout` | Badge · meta · doc · history | Thanh toán |
| **R-fin-L-10** | **Param / Settings** | Form tham số | `app-page-layout` + `app-form-layout` | Field groups · Lưu Area | SET · DATA-103 |
| **R-fin-L-11** | **Workspace hub** | Nhiều mục con | `app-workspace-layout` | Sidebar + main | Catalog · FUNC hub |
| **R-fin-L-12** | **Wizard / Path** | Nhiều bước tuần tự | page `wizard` + `nts-wizard` | Steps · không copy StepProgress CSS | Onboarding / multi-step |

**Cặp bảng ‖ chart đặt ở đâu (L-06 · R-compose-04):**

| Thân màn | Dùng | Vì sao |
|----------|------|--------|
| Body page **chính là** cặp bảng ‖ chart | `app-page-layout layout="table-chart"` | Body thành grid 1fr:1fr — con trực tiếp là 2 pane |
| Cặp nằm **trong** inquiry / tab / master pane | `.uk-app-split.uk-app-split--table-chart` | Body page còn filter · metric · tab; ép `layout` sẽ xé các dải đó thành 2 cột |

Hai lối đều chia **1fr:1fr** và bảng bên trong phải `fillParent` (R-table-07) — không nửa nào chừa vùng chết.

**Anti-pattern archetype (AP-fin-L):**

| ID | Sai | Đúng |
|----|-----|------|
| AP-fin-L-01 | Pulse = lưới card KPI thay master list | Strip + tile; list vẫn list |
| AP-fin-L-02 | Inquiry nhét filter vào `#actions` | Criteria slot inquiry |
| AP-fin-L-03 | Compare = 2 tab thay vì 2 pane | `app-compare-layout` |
| AP-fin-L-04 | Matrix = HTML `<table>` | `nts-t-grid` (ADR-FE-07) |
| AP-fin-L-05 | Workspace = menu trong body scroll | `app-workspace-layout` sidebar |

### 2.1 Density mặc định theo archetype → [14](./14-chrome-density-budget.md)

| Archetype | `app-page-layout` / inquiry | Metric strip |
|-----------|----------------------------|--------------|
| L-01 Pulse | `default` | `default` |
| L-02 / L-04 / L-05 DATA | `compact` | `compact` (KPI trong criteria nếu ≤7) |
| L-06 Analytical | `compact` | `compact` trong tab |
| L-09 / L-10 | `default` | — |

Chi tiết pixel: R-chrome-01…08 · AP-chrome-*.

---

## 3. Layout anatomy (chuẩn hóa vùng)

```
┌─────────────────────────────────────────────────────────┐
│ chrome: program title (registration) — không slot #title│
├─────────────────────────────────────────────────────────┤
│ Area / #actions  (P-fin-06)                             │
├─────────────────────────────────────────────────────────┤
│ #alert (status) — không banner marketing                │
├─────────────────────────────────────────────────────────┤
│ [optional] filters / criteria / metric-strip            │
├──────────────────────┬──────────────────────────────────┤
│ primary pane         │ secondary / detail / chart       │
│ (list·grid·form)     │ (fill parent · scroll nội pane)  │
├──────────────────────┴──────────────────────────────────┤
│ [optional] deep table / history                         │
└─────────────────────────────────────────────────────────┘
```

| Vùng | Rule | Component UK |
|------|------|--------------|
| Chrome title | 00 R-shell | `screen-layout` / ui-header |
| Actions | 00 Area · playbook | `#actions` → `nts-button` |
| Alert | R-status-01 | `#alert` · error → dialog |
| Metric | P-fin-02 · 07 | `app-metric-strip-layout` · `app-metric-card` |
| Tabs | R-tab-01 · 12 | `nts-tab-panel` |
| Master list | R-ix-05 replace | `nts-grid-list` / master buttons |
| Detail ≥5 cột | 09 | `nts-t-grid` + `fmt*` |
| Chart | 07 · Stripe height lock | `nts-chart` trong host cố định cao |
| Split resize | desk dual pane | `app-split-layout` (khi BA cần) |
| Fill page | 10 · page--fill | scroll **trong** pane |

---

## 4. Thao tác người dùng (R-fin-IX-*) — gắn 12 + desk

| ID | Hành vi | Nguồn | UK |
|----|---------|-------|-----|
| **R-fin-IX-01** | Đổi context (DN/kỳ/pack) → clear selection phụ + reload pane | Bloomberg link | VM: watch criteria → reset detail |
| **R-fin-IX-02** | Click/↑↓ master = **replace** selection; Enter = SoT màn (chọn **hoặc** mở — không cả hai mơ hồ) | React Aria · 12 | `nts-grid-list` |
| **R-fin-IX-03** | Tab facet: 1 Tab stop · ←→/↑↓ · không Tab từng tab | APG Tabs · ADR-FE-08 | `nts-tab-panel` |
| **R-fin-IX-04** | Primary action chỉ ở Area/dialog footer | Fiori · Stripe | Cấm sticky FAB |
| **R-fin-IX-05** | Destroy: Alert Dialog · focus nút chính · Esc = cancel | APG · playbook | `shellConfirm` |
| **R-fin-IX-06** | Loading giữ focus; không `disabled` Area nuốt Tab | Primer · R-ix-04 | playbook I-05 |
| **R-fin-IX-07** | Chart brush/legend không thay filter SoT | TradingView | Filter vẫn là source of truth |
| **R-fin-IX-08** | Export/Print trên report toolbar — không lẫn CRUD Area | Report archetype | `app-report-layout` |
| **R-fin-IX-09** | Drill: overview → row → detail route/panel | Stripe DetailPage | Soft nav / `v-if` tab — giữ focus rules 12 |
| **R-fin-IX-10** | Multi-select blotter: ↑↓ focus · Space toggle | R-ix-05 toggle | `nts-grid-list` multiple |

---

## 5. Component library map (atom → molecule → organism)

### 5.1 Organism = layout (screen-runtime)

Xem [01-screen-layouts.md](./01-screen-layouts.md) + `FINANCIAL_LAYOUT_GUIDE`.  
Archetype §2 chọn organism — **không** viết flex shell trong `index.vue`.

### 5.2 Molecule = pattern ghép (đã có)

| Molecule | Thành phần | Archetype |
|----------|------------|-----------|
| Pulse strip | `app-metric-strip` + N× `app-metric-card` | L-01 |
| Master–detail fill | `uk-app-page--fill` + list + detail pane | L-03 |
| Tab + fill content | `nts-tab-panel` + panel scroll | L-05 |
| Metric over chart | strip + `nts-chart` host | L-01 · CF |
| Inquiry block | criteria + `nts-t-grid` | L-04 |
| Approval head | badge + meta + `#actions` | L-09 |

### 5.3 Atom = vue-ui (registry)

Tra [README](./README.md) bảng nhanh + [02](./02-forms-va-buttons.md)–[04](./04-dialog-feedback-layout.md).  
**Luật:** thiếu atom → báo user; không fork trong `view/`.

### 5.4 Decision tree (30 giây)

```
Có quyết định duyệt 1 object? → L-09 approval
Có 2 nguồn đối chiếu? → L-07 compare
Có in/preview chứng từ? → L-08 report
Có tiêu chí tìm rồi lưới? → L-04 inquiry
Có chọn dòng rồi pane phải? → L-03 master-detail
Có nhiều facet 1 entity? → L-05 tabbed
Có ma trận kỳ×chỉ tiêu? → L-06 analytical
Có KPI quét + ưu tiên? → L-01 pulse
Có hàng đợi thao tác? → L-02 blotter
Có form tham số hẹp? → L-10 settings
Có hub nhiều mục? → L-11 workspace
Có bước tuần tự? → L-12 wizard
Còn lại → app-page-layout (primary)
```

---

## 6. Gap / ADR (không giả vờ đủ)

| Nhu cầu từ thế giới | UK hiện tại | Trạng thái |
|---------------------|-------------|------------|
| User-saved Launchpad View | Không persist layout | **ADR** P2 — P-fin-10 |
| Component Browser / palette | Catalog demo only | Ngoài Decision Pack |
| FactSet 3-level tabs | `nts-tab-panel` 1 tầng (+ nested cẩn thận) | **Cấm** 3 tầng mặc định |
| Grid column drawer (Fusion) | TGrid column API từng phần | ADR khi BA yêu cầu parity |
| OpenBB agent layout | — | Ngoài scope FN |
| EmployeeFilter / dual-list | ADR-FE-01/02 | Giữ |
| HTML matrix | ADR-FE-07 | Migrate TGrid |
| Tabs/Grid keyboard | ADR-FE-08 | **DONE** |
| Cross-panel ticker link bus | VM `v-model` thủ công | Đủ P0; bus global = ADR |
| Hub công thức FUNC-001 (L-11) | Div tự chế + tab ngang, chưa `app-workspace-layout` | **ADR-FE-10** — đổi sidebar = đổi IA, chờ BA |

---

## 7. Checklist đại tu / màn mới (gắn 12 §3)

- [ ] Archetype R-fin-L-* đã chọn + ghi comment đầu `index.vue`
- [ ] Layout stack đúng §3 — không flex shell tay
- [ ] `#actions` / `#alert` / tabs đúng 00
- [ ] Grid/list/chart đúng 09 · 03 · 07
- [ ] Fill/density 10 · 11 · **chrome budget 14**
- [ ] IX 12 + R-fin-IX-* (không `@keydown` trong view)
- [ ] Reference ngoài chỉ token/props — đã đối chiếu [08](./08-external-refs-gap-map.md)
- [ ] Gap → ADR, không component mới lặng lẽ

---

## 8. Liên kết

| Artifact | Path |
|----------|------|
| Shell contract | [00](./00-uks-fe-layout-interaction-contract.md) |
| Layout tags | [01-screen-layouts.md](./01-screen-layouts.md) |
| Viz finance | [07](./07-financial-dashboard-visual-patterns.md) |
| External GAP | [08](./08-external-refs-gap-map.md) |
| Selection matrix | [09](./15-component-selection-matrix.md) |
| Interaction | [12](./12-component-interaction-behavior.md) |
| Chrome density | [14](./14-chrome-density-budget.md) |
| Migration wave | [_tools/migration-financial-layout-report.md](./_tools/migration-financial-layout-report.md) |
| Code guide | `screen-runtime/.../financial-layout-guide.ts` |
| FIRDE memo | [`../ba-prototype/research/financial-layout-systems-firde.md`](../ba-prototype/research/financial-layout-systems-firde.md) |

---

## CHANGELOG

| Ngày | Thay đổi |
|------|----------|
| 2026-08-02 | §2 **cặp bảng ‖ chart đặt ở đâu** — `layout="table-chart"` (body page chính là cặp) vs `.uk-app-split--table-chart` (cặp nằm trong inquiry/tab) · xương fill do L1 giữ → [11](./11-spatial-density-contract.md) R-fill-03 |
| 2026-08-02 | **Density matrix §2.1** + wire [14](./14-chrome-density-budget.md) · page `density` cascade |
| 2026-08-01 | **Seal v1** — evidence Bloomberg/FactSet/OpenBB/Stripe/Fiori/Carbon/AG Grid/APG/React Aria/Primer · P-fin-01…10 · R-fin-L-01…12 · R-fin-IX-01…10 · anatomy · component map · gap ADR · skill/rule wire |
| 2026-08-01 | **G2-LAYOUT-refactor partial** — `financial-layout-guide.ts` + `FINANCIAL_ARCHETYPE_TREE` · pilot `app-inquiry-layout` CF-003/DATA-006 · fill CSS inquiry |
| 2026-08-01 | **G2-LAYOUT-refactor DONE lot** — inquiry DATA-001…004/102 · CF-001…003 · APAR-001/002 |
