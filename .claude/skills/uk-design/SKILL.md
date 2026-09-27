---

name: uk-design
description: >-
  Domain-Driven Screen Design SoT cho toàn bộ màn hình: Domain→Entity→Use Case→DTO/View Model→Screen→Screen Item→State→Interaction, kết hợp UI/UX, screen architecture, layout, grid/density, component, visual system, responsive, implementation và UI QA. Dùng cho sửa màn, thiết kế màn mới, reconstruct screen/group, /fn-fix, /fn-set, /fn-main, /fn-ui, /fn-audit, /screen. Không tự phát minh business meaning khi domain chưa được xác định; phải lấy domain từ investment-architecture hoặc nguồn SoT tương ứng.

version: 4.0

# uk-design — Domain-Driven Screen Design SoT

---

## 1. PURPOSE

`uk-design` là Source of Truth cho việc **biến domain/use case thành một màn hình có thể sử dụng được**, không chỉ là visual mockup.

Mọi màn hình phải đi theo chuỗi:

```
DOMAIN → BOUNDED CONTEXT → ENTITY/VO/ENUM → RELATIONSHIP → RULE → USE CASE
  → REQUEST DTO → RESULT DTO → SCREEN → SCREEN ITEM → STATE → INTERACTION → UI/VISUAL
```

### Nguyên tắc cốt lõi

> **Không có UI item mồ côi khỏi domain.**

Một UI element chỉ được tồn tại khi xác định được: Domain Meaning + DTO Field + Use Case + State + Interaction.

---

## 2.0 Design Deliverable — MOCK TRƯỚC

Design chưa xong thì **không đụng đến production code** (Vue, TypeScript, API wiring).

```
MOCK DELIVERABLE ORDER:
  1. SPEC.md        ← domain / DTO / screen item / state / interaction / visual spec
  2. {ctx-nnn}.html ← wireframe mock (verified by eye + §36 checklist)
  3. Vue / TS / API  ← CHỈ khi user XÁC NHẬN mock đạt design target
```

| Ai | Quyền |
|---|---|
| **User** | Phê duyệt mock → approve để sang Vue |
| **uk-design** | Tạo HTML mock → §36 checklist → báo cáo → **chờ phản hồi** |

- `view/**/index.vue` chỉ sửa khi user yêu cầu hoặc design đã approve
- HTML mock = bằng chứng design đã được xác minh
- Mọi tương tác với màn hình qua uk-design đều đi qua HTML mock trước

---

## 2. SCOPE

| Thuộc skill này | Nguồn / phối hợp |
|---|---|
| Domain-driven screen design | `investment-architecture` |
| Screen architecture · layout · grid · density | `uk-design` |
| Entity/VO/Enum → Screen mapping | `uk-design` + `investment-architecture` |
| Use Case → Screen mapping | `uk-design` |
| Request/Result DTO / View Model | `uk-design` + backend DDD |
| Table · Form · Filter · Button mapping | `uk-design` |
| Chart · KPI → analytical result mapping | `uk-design` |
| State machine · Interaction | `uk-design` |
| Visual · Responsive · A11y | `uk-design` |
| UI implementation | `uk-design` |
| Business meaning / domain authority | `investment-architecture` |
| Financial formula | `fn-formula` / domain source |
| Persistence / database | backend architecture |

`uk-design` không được tự phát minh domain khi domain chưa rõ. Một khi domain đã xác định, `uk-design` **phải đưa domain đó xuống tận Screen Item**.

---

## 3. PRECEDENCE

```
USER MESSAGE
    ↓
.claude/LAW.md                    ← living UI SoT, thắng mọi thứ
    ↓
investment-architecture            ← domain/entity/rule/calculation
    ↓
uk-design/RULES.md (this file)   ← §A: canonical rule table
    ↓
uk-design/section/*.md            ← §B: detail reference
    ↓
archive
```

### Authority

| `investment-architecture` quyết | `uk-design` quyết |
|---|---|
| Domain · Entity · VO · Enum | Screen · Screen Architecture |
| Business Rule · Invariant | Screen Item · Layout · Presentation |
| Calculation · Analytics | State · Interaction · UX |
| Business relationship | Visual · Responsive · Implementation |

---

## 4. DESIGN PRINCIPLE

### 4.1 Domain trước UI

Không bắt đầu bằng "Dashboard này nên có 5 card." Phải bắt đầu bằng:
`Portfolio → PortfolioSummaryDTO.marketValue → Screen KPI`

### 4.2 UI không phải decoration

Mỗi thành phần UI phải có vai trò: **DISPLAY · INPUT · FILTER · SELECTION · COMMAND · NAVIGATION · ANALYSIS · STATUS · FEEDBACK** và phải có domain meaning.

### 4.3 Không có "fake UI"

Không tạo: card trang trí · KPI không nguồn · table không domain object · button không use case · chart không analytical source · tab chỉ để chia layout · filter không gắn query DTO.

---

## 5. DESIGN PRIORITY

```
1. Domain correctness      5. Domain Rule / Invariant     9. Result DTO / View Model
2. Business correctness   6. Domain Service (nếu cần)     10. Screen mapping
3. Entity / VO / Enum    7. Use Case                    11. Screen Item mapping
4. Relationship          8. Request DTO                  12. State + Interaction
                                           13. Data consistency  17. Visual design
                                           14. UX                  18. Polish
                                           15. Accessibility
                                           16. Layout / Grid / Density
```

---

## 6. CORE RULE

> **A screen is not a collection of UI components.**

```
DOMAIN → USE CASE → DTO/VIEW MODEL → SCREEN → SCREEN ITEM → STATE → INTERACTION
```

| UI Element | ≠ |
|---|---|
| Table | just table |
| Column | just column |
| Chart | just chart |
| KPI | just card |
| Modal | just modal |

**Tất cả phải có domain meaning + mapping + behavior.**

---

## 7. CANONICAL RULES (§A)

> Nguồn gốc: `.claude/skills/uk-design/RULES.md` (bảng canonical). Section files (`design/`, `screen/`, `implementation/`, `responsive/`, `qa/`, `workflow/`) chứa diễn giải chi tiết.

### §A1 — Authority & Governance

| ID | Rule | Lvl |
|---|---|---|
| AUTH-01 | `LAW.md` là living UI SoT. Mọi rule ở đây phải **không trái** LAW. | M |
| AUTH-02 | File này là canonical cho UI **ngoài** phạm vi LAW. | M |
| AUTH-03 | `docs/ui-governance/*` · `fn-screen/vue-ui-components/*` = tra cứu chi tiết, **không phải** SoT. | M |
| AUTH-04 | Rule mới chỉ thêm sau **Abstraction Test**: đã có rule phủ chưa? Áp dụng >1 màn? Không → **REJECT**. | M |
| AUTH-05 | Một rule = một ID = một nơi. Không tạo parallel authority. | M |
| AUTH-07 | Đổi phạm vi rule (Vue ↔ SPA) → ghi vào Conflict Register §A7. | M |

### §A2 — Core Design

#### Simplicity (SIMP)

| ID | Rule | Lvl |
|---|---|---|
| SIMP-001 | Một màn = **một** việc chính, mô tả được 1 câu "Để …". Nhiều việc độc lập → **tách**. | M |
| SIMP-002 | Bắt đầu từ: việc chính + input bắt buộc + output bắt buộc + hành động chính. Không "toàn diện". | M |
| SIMP-003 | Thêm section/KPI/chart/table → trả lời **WHY trên màn này?** Không → chuyển/gộp/drill/bỏ. | M |
| SIMP-004 | **Removal pass**: bỏ hết không-cốt-lõi, kiểm tra task còn hiểu được không. | M |
| SIMP-005 | Viewport đầu trả lời: đang ở đâu · đang làm gì · cần thông tin gì · bước kế tiếp. | M |
| SIMP-006 | Trên-fold = task chính + context + action. **KHÔNG** ép mọi thứ lên fold. L4/L5 được scroll/tab/drill. | M |
| SIMP-007 | Drill-down thay vì dump. | R |
| SIMP-008 | Tách khi: >1 task chính · mental model khác · nhóm thiểu số chiếm chỗ · primary bị đẩy xuống. | M |
| SIMP-009 | Quan trọng-nhưng-không-đồng-thời → tách nav destination. | R |
| SIMP-010 | Đơn giản ≠ trống. **KHÔNG** bỏ chức năng bắt buộc. | M |
| FINAL-SIMP-TEST | Gate: 1 câu · 1 việc · primary rõ · next action rõ · cảm giác "công cụ tập trung". Câu cuối: "bớt 20–30% có tốt hơn không?" → YES = **NOT READY**. | M |

#### Complexity (COMPLEXITY)

| ID | Rule | Lvl |
|---|---|---|
| COMPLEXITY-001 | C1 đơn giản · C2 vừa · C3 phức tạp (biện minh bằng ghi) · **C4 → redesign IA**, không polish. | M |

#### Relational (REL)

| ID | Rule | Lvl |
|---|---|---|
| REL-001 | Phân tích cặp quan hệ trước khi layout: FILTER↔RESULT · TABLE↔DETAIL/CHART/KPI · ACTION↔RESULT. | M |
| REL-002 | Trả lời trước khi layout: PRIMARY là gì · ai giải thích · ai lọc · ai tóm tắt · ai cho detail · ai cho action. | M |
| REL-003 | Gán role cho mỗi khối: **PRIMARY / SUPPORTING / CONTEXTUAL / DETAIL / ACTION**. | M |
| REL-004 | Đúng **một** visual anchor (TABLE xor CHART xor FORM xor DETAIL xor SUMMARY). | M |
| REL-005 | Filter đặt **trước/trên** result mà nó điều khiển, chung vùng/mép. Filter không mồ côi. | M |
| REL-006 | TABLE↔DETAIL: selection thấy rõ · detail cập nhật theo selection · detail rỗng = prompt nhẹ. | M |
| REL-007 | TABLE↔CHART: một bên PRIMARY, bên kia SUPPORTING; cùng họ đối tượng. | R |
| REL-008 | KPI/summary nằm trên hoặc cạnh bằng chứng giải thích nó. **Không** orphan KPI. | R |
| REL-010 | Action tác động lên result/selection **đang nhìn thấy**, ở vùng dự đoán được. | M |
| REL-011 | SUMMARY trả lời *what* · DETAIL trả lời *which/why*. Không lặp full summary + full detail cùng trọng số. | R |

#### Spatial (SPACE)

| ID | Rule | Lvl |
|---|---|---|
| SPACE-001 | Mỗi vùng lớn phải biện minh: trên/dưới · trái/phải · rộng · cao · tức thì hay lũy tiến. Không đặt "chỗ còn trống". | M |
| SPACE-002 | Chuỗi: `TASK FLOW → RELATIONSHIP → INFO PRIORITY → VISUAL HIERARCHY → SPATIAL → POSITION → SIZE → STYLE`. Không chọn flex/grid trước. | M |
| SPACE-003 | Scan order mặc định: CONTEXT → FILTER → PRIMARY RESULT → ANALYSIS → ACTION → DETAIL. | R |
| SPACE-004 | Task chính giữ trọng số không gian mạnh nhất. Không dành vùng lớn cho phụ/trang trí/rỗng. | M |
| SPACE-005 | Size = tín hiệu ưu tiên. Cấm panel/dashboard rỗng khổng lồ chỉ để lấp trang. | M |
| SPACE-006 | Whitespace chỉ hợp lệ khi tách/nhóm/hierarchy/đọc/tập trung/hit-target. | R |
| SPACE-007 | **Cấm leftover stretch.** Định nghĩa vùng trước khi build. | M |
| SPACE-008 | **Cấm `width:100%` không lý do.** Cấm form 4 field ngắn full-viewport. Cấm bảng 3–5 cột giãn 1700px ô rỗng. | M |
| SPACE-009 | Form: thứ tự field theo workflow/nghĩa, **không** theo DB/API/DTO/Java. | M |
| SPACE-010 | **Cấm** dùng thứ tự field DB làm luật layout. | M |
| SPACE-011 | Bảng: trả lời quyết định nào hỗ trợ · thứ tự scan · cột chính · dòng nào action. Chiều cao theo nội dung, không fix 500px cho 4 dòng. | M |
| SPACE-012 | Dashboard: primary decision → primary signal → supporting → analysis → detail. Cấm KPI wall / card-to-fill / chart-to-fill. | M |
| SPACE-013 | CONTEXT ZONE (kỳ · tiền tệ · đơn vị · entity) gom trước result. Cấm rải scope control. | M |
| SPACE-014 | Filter trước result. Filter chính ≈3–5; advanced lũy tiến. Một action rõ. Cấm 10–15 nút ngang hàng. | M |
| SPACE-015 | Nhịp dọc có chủ đích; các khối lớn dùng chung lưới/mép. Cấm gap 4/30/8/50/6px không hierarchy. | R |

#### Hierarchy (HIER)

| ID | Rule | Lvl |
|---|---|---|
| HIER-001 | Trọng số giảm dần: L1/T1 > L2/T2 > L3/T3 > L4/T4 > L5/T5. | M |
| HIER-002 | **Cấm** T4/T5 cùng trọng số với T1/T2. | M |
| HIER-003 | Test mắt nhe: chỉ thấy "card card card" → hỏng hierarchy. | R |
| HIER-005 | Overview = *what* · Analysis = *why* · Detail = *which* | R |

#### Grid / Density / Financial (GRID · DENS · FIN)

| ID | Rule | Lvl |
|---|---|---|
| GRID-001 | Grid theo hierarchy → nhóm → quan hệ, không "12 cột rồi điền". | M |
| GRID-002 | Tỉ lệ `12` · `8/4` · `7/5` · `6/6` · `4/4/4` chỉ khi mã hoá quan hệ thông tin. | R |
| GRID-003 | **Cấm** cột bằng rộng cho nội dung khác mức quan trọng. | M |
| GRID-004 | Ưu tiên `app-*-layout` / layout đã đăng ký. Cấm tự dựng CSS grid trong `view/`. | R |
| GRID-005 | **Cấm** kéo giãn khối chỉ để ăn hết flex/grid còn lại. | M |
| DENS-001 | Mỗi màn đúng **một** density class (D1–D4). | M |
| DENS-002 | **Cấm** spacing D1 lên blotter D4, hoặc D4 lên Pulse. | M |
| DENS-005 | **Cấm** coi D2 Analytical là giấy phép KPI×6 + chart×5. | M |
| FIN-001 | Số dùng `fmtNum/fmtMoney/fmtPct/fmtRatio`. **Cấm** `toFixed` thô trong template. | M |
| FIN-002 | Kỳ + tiền tệ/đơn vị hiển thị ở L0 khi có số. | M |
| FIN-003 | Biến động: thực tế · tham chiếu · chênh lệch · hướng · kỳ. Không `+10M` trần trụi. | M |
| FIN-005 | Màu chỉ mang nghĩa (pos/neg/warn/critical/selected), không 12 màu trang trí. | R |

#### Chart (CHART)

| ID | Rule | Lvl |
|---|---|---|
| CHART-001 | Trước mỗi chart: **QUESTION · INSIGHT · ACTION**. Không trả lời được → không tạo. | M |
| CHART-002 | Một chart chính = một câu hỏi mỗi fold. | M |
| CHART-003 | Chọn theo mục đích: trend→line · compare→bar · rank→sorted bar · composition→cẩn thận. | R |
| CHART-SCALE-001 | **Cấm** pie/donut/gauge cho composition N lớn. Dùng Top-N + "Khác" hoặc bảng xếp hạng. | M |
| CHART-004 | **Cấm** chart trang trí. | M |
| TABLE-FIRST-001 | Job = tìm/so sánh/kiểm chứng/audit/export → **bảng là L1**. | M |

#### Accessibility (A11Y)

| ID | Rule | Lvl |
|---|---|---|
| A11Y-001 | **Cấm** chỉ dựa vào màu để nêu pos/neg/status. | M |
| A11Y-002 | Metric có nhãn; caption chart nêu câu hỏi được trả lời. | R |
| A11Y-003 | Keyboard/focus theo [`implementation/interaction.md`](./implementation/interaction.md). | R |
| A11Y-004 | Bắt buộc có empty / loading / error cho vùng chính. | M |

### §A3 — Screen Architecture (SCR · IX · NAV · BTN)

| ID | Rule | Lvl |
|---|---|---|
| SCR-001 | Mỗi path có **một** primary screen type (S1–S12). | M |
| SCR-002 | Vai trò bề mặt: `main` · `set-modal` · `tab-of` · `chrome`. SET = set-modal từ Main. | M |
| SCR-003 | Context prefix chuẩn: HOM PFL SEC ORD TAX ACC ANL SET APA CAS CFN DAT FRM GOV SYS TSX UID. | M |
| SCR-004 | Cấu trúc thư mục: `.claude/screens/{CTX}/{NNN}/{a,b,c}/`. `a` = màn chính. | M |
| SCR-005 | Mỗi màn phải có: `SPEC.md` · `{ctx-nnn}.html` · `domain/design.md` · `entity/design.md` · `i18n/vi.json` + `en.json`. | M |
| SCR-006 | I18N key **không** có hậu tố section: `APA-001` · `APA-001_1` · `APA-001_2_1`. | M |
| SCR-007 | Loại màn mới → viết `SPEC.md` trước khi dựng wireframe. | M |
| IX-001 | Action chính trong `#actions` / function bar / dialog footer. **Cấm** nút mồ côi giữa grid. | M |
| IX-002 | Confirm / explain / error qua **dialog SoT**. **Cấm** `alert()` / `confirm()`. | M |
| IX-003 | Drill: decision → summary → why → evidence → raw. | R |
| IX-004 | Modal = confirm/sửa/chọn **ngắn**. Không nhét phân tích/bảng lớn/wizard nhiều bước. | M |
| IX-005 | Loading qua `useAjax().loading`. Cấm overlay full-screen tự chế. | R |
| IX-006 | **Cấm** 10–15 nút ngang trọng số một hàng. | M |
| BTN-HEIGHT-001 | `nts-button` (primary/default/danger): `height: var(--uk-app-action-height, 30px)`. Hàng: `display:flex; align-items:center; gap: var(--uk-app-action-gap, 12px)`. **Cấm** per-view 32/36/40. | M |
| NAV-001 | Nav theo mental model người dùng, **không** theo schema DB. | M |
| NAV-002 | Tab chỉ khi: cùng đối tượng · chuyển thường xuyên · view loại trừ nhau. | R |
| NAV-003 | ≥8 tab → review IA. | M |
| NAV-SCALE-001 | **Cấm** 1 tab/chip cho mỗi entity khi N có tăng. Dùng list/search hoặc master-detail. | M |
| NAV-004 | Phân biệt NAV · TAB · RADIO · SEGMENTED · FILTER · ACTION. Không phải tất cả đều là "pill xanh". | M |

### §A4 — Implementation (IMP · R-comp · R-ix)

| ID | Rule | Lvl |
|---|---|---|
| IMP-01 | Không tự chế chrome trang. Dùng `screen-layout` / `app-*-layout` / `ScreenModal` / `ntsModal()`. | M |
| IMP-02 | **Cấm** tự dựng component đã có trong catalog. Thiếu tag → **hỏi user**. | M |
| IMP-03 | Bảng nghiệp vụ = `nts-t-grid` + `createTGridOptions`. **Cấm** `<table>` + `v-for`. | M |
| IMP-04 | Số = `fmtNum/fmtMoney/fmtPct/fmtRatio`. **Cấm** số thô. | M |
| IMP-05 | **Cấm** orphan `v-else`, help/span chen giữa `v-if`/`v-else` (gây 500). | M |
| IMP-06 | Sửa SoT SCSS/Vue control → `npm run vite:common` trong `uk.vue/.../webapp`. | M |
| IMP-07 | Composite = 1 Tab stop · `:focus-visible` (không `:focus`) · Enter/Space cho button. **Cấm** `tabindex>0` trong view. | M |
| IMP-08 | **Cấm** `@keydown` tự chế trong `view/`. Gap → component hoặc ADR. | M |
| IMP-09 | Không đè `.nts-input` / `.proceed` / help / tab / combo trong CSS màn. | M |
| IMP-10 | Sửa `uk.vue` CSS → rebuild `common.bundle` + hard refresh. | M |
| IMP-11 | Chọn archetype layout trước khi chọn tag; ghi `/** R-fin-L-0x … */` đầu `index.vue`. | M |
| IMP-12 | Không port chrome ngoài (Launchpad, FAB, toolbar-2, logo) khi chưa có ADR. | M |
| IMP-13 | Cấm trộn 2 archetype trong 1 màn nếu không có BA. | M |
| IMP-15 | Master list selection dùng `selectionMode:'row'` + `selectedRowId` + `@row-click`. **Cấm** `nts-grid-list` cho business grid. | M |
| R-comp-01/02 | Bảng nghiệp vụ = `nts-grid` / `nts-t-grid`. **Cấm** `<table>`+`v-for`. | M |
| R-comp-03 | `IMP-15` — `selectionMode:'row'` + `selectedRowId` + `@row-click`. **Cấm** `nts-grid-list`. | M |
| R-comp-20/21 | Lưu/Xuất/proceed ∈ `#actions`. **Cấm** `nts-button-link` khổng lồ cho Lưu. | M |
| R-ix-01 | Composite = **1** Tab stop; mũi tên đi bên trong; **cấm** `tabindex>0`. | M |
| R-ix-02 | Dùng `:focus-visible`, **không** chỉ `:focus`. | M |
| R-ix-03 | Button: Enter + Space · Link: Enter · click = handler chính. | M |
| R-ix-04 | States: rest · hover · focus-visible · active · disabled · **loading** · inactive. `loading ≠ disabled`. | M |
| R-ix-05 | Master list selection **replace**; tách selection khỏi action. | M |
| R-ix-06 | Focus: dialog trap/restore · đổi tab không nhảy chrome. | M |
| R-ix-07 | Mọi click-action phải keyboard được. | M |

### §A5 — Responsive (RESP)

| ID | Rule | Lvl |
|---|---|---|
| RESP-001 | Collapse phải giữ hierarchy và luồng quyết định — **không** xếp dọc mù. | M |
| RESP-002 | Khi collapse, phải nêu: cái gì giữ primary · cái gì xuống dưới · cái gì scroll · cái gì ẩn. | R |
| RESP-003 | `uk.fn` **desktop-first**. Chưa có mobile rule — không bịa touch target phá desk density. | M |
| RESP-004 | Sửa/nâng cấp 1 màn theo UK viewport review: chỉ gap **P0 → P1**. Không lan màn khác. | M |
| RESP-005 | Giữ BA/mock số liệu khi nâng viewport. **Cấm** port branding Kinjiro. | M |
| RESP-006 | Cấm batch >3 màn trong một turn trừ khi user chỉ định wave. | M |
| RESP-007 | Đổi tag mà bỏ anatomy UK = FAIL. | M |

### §A6 — QA

| ID | Rule | Lvl |
|---|---|---|
| QA-01 | `/fn-audit` mặc định **read-only**. Chỉ sửa khi user nói rõ "fix". | M |
| QA-02 | Trước khi báo DONE phải: visual audit + **second pass tìm ≥3 lỗi layout** + lint sạch. | M |
| QA-03 | Lint fail P0 → không DONE. | M |
| QA-04 | Mọi fix ở **root cause** (token/SoT/grammar), không magic number tại điểm hiển thị. | M |
| QA-05 | **Cấm** "visual patch component" — component sinh ra chỉ để vá 1 lỗi pixel. | M |
| QA-06 | Superficial compliance = FAIL: chỉ đổi màu · CSS không đổi hierarchy · resize không đổi quan hệ. | M |
| QA-07 | Phải kèm evidence: UK Pattern ID → Rule → Screen → Component → Decision. Không pattern ID = không claim "đã áp UK". | M |
| QA-08 | Claim "đã phân tích UK" chỉ hợp lệ khi `docs/ui-grammar/UK-VIEW-COVERAGE.md` có `NOT_ANALYZED = 0`. | M |

### §A7 — Conflict Register

| ID | Conflict | Resolution |
|---|---|---|
| C-01 | Page width | **LAW thắng.** `max-width: 1400` analysis; `2400` chỉ grid-list rộng. |
| C-02 | Criteria row gap | **LAW thắng → `--uk-app-gap: 15px`**. Baseline `flex-end` giữ. |
| C-04 | Governance pack authority | **LAW thắng** (LAW = SSOT duy nhất). |
| C-05 | Responsive posture | **Không conflict.** Cả hai cùng desktop-first. |
| C-09 | CSS variable authority | **LAW thắng.** Token thật = KO sass. |
| C-11 | Screen taxonomy vs code | **Code thắng.** `.claude/screens/**` = REFERENCE. |

---

## 8. SCREEN ARCHITECTURE

### Screen Type S1–S12

| Code | Tên | Dùng khi |
|---|---|---|
| S1 | Decision | Ra quyết định trên 1 domain |
| S2 | Analytical | Khám phá quan hệ (trend, driver, benchmark) |
| S3 | Operational | Chạy việc vận hành hằng ngày |
| S4 | Exploration | Duyệt / tìm tập dữ liệu |
| S5 | Entry | Nhập liệu hàng loạt |
| S6 | Detail | Một object đào sâu |
| S7 | Comparison | So sánh phương án / kỳ / kịch bản |
| S8 | Scenario | What-if / giả định dự báo |
| S9 | Workflow | Nhiều bước: duyệt / phê duyệt / import |
| S10 | Report | Xuất báo cáo |
| S11 | Config | Cấu hình (SET) |
| S12 | Search/Selection | Chọn 1 trong nhiều |

### Screen Role

| Role | Nghĩa |
|---|---|
| `main` | Màn độc lập trong nav |
| `set-modal` | Modal cấu hình mở từ Main |
| `tab-of` | Tab của một Main |
| `chrome` | Toolbar/shell dùng chung |

### SPEC.md Template

Mỗi màn phải có:

```
## 1. Mục đích (1–2 câu)
## 2. User story
## 3. Điều kiện vào / Deep-link
## 4. Layout — wire / S-type / density / PRIMARY anchor
## 5. Trường & control
## 6. Table · Chart · Đa kỳ
## 7. Hành động
## 8. Quy tắc & validation
## 9. API / dữ liệu
## 10. Empty / Error / Stale
## 11. I18N (keys)
## 12. Visual / Responsive
## 13. UAT tối thiểu
## 14. Review gaps
```

---

## 9. DOMAIN → SCREEN CONTRACT

Mỗi screen phải có mapping: `Domain → Use Case → DTO → Screen`.

---

## 10. SCREEN → SCREEN ITEM CONTRACT

Mỗi screen item phải có: **Type + Domain Meaning + DTO Field + Use Case + State + Interaction**.

Nếu không trả lời được chuỗi này → `ITEM = ORPHAN` → sửa hoặc loại bỏ.

---

## 11. SCREEN PATTERNS

| Pattern | Khi dùng | Anti |
|---|---|---|
| PATTERN-001 Decision Dashboard | S1 · một domain quyết định | KPI wall · mega-dashboard |
| PATTERN-002 Analytical Dashboard | S2 · khám phá quan hệ | Chart wall |
| PATTERN-003 Operational | S3 · việc hằng ngày | KPI không liên quan |
| PATTERN-004 Financial Table | S4/S5/S10 · audit/export dòng | Excel-on-web nested scroll |
| PATTERN-005 Financial Detail | S6 · một object đào sâu | Tab-per-entity · detail rỗng |
| PATTERN-007 Scenario | S8 · what-if | Nhét toàn bộ vào modal |
| PATTERN-008 Drill Down | Progressive disclosure | Nhiều Main cho mỗi tầng |
| PATTERN-010 Search & Selection | S12 · chọn 1/N | Tab ngang mỗi bản ghi |

---

## 12. RELATIONAL PATTERN

### Cặp bắt buộc phân tích trước layout

```
FILTER ↔ RESULT
TABLE ↔ DETAIL        TABLE ↔ CHART        TABLE ↔ KPI
LIST ↔ DETAIL         MASTER ↔ DETAIL
KPI ↔ ANALYSIS        ACTION ↔ RESULT
```

### REL-TEST (gate bắt buộc)

1. Đã gọi tên primary?
2. Đã gọi tên quan hệ từng hàng xóm?
3. Chỉ một anchor?
4. Selection → detail rõ?
5. Filter gắn result?
6. Chart/table/KPI cùng đối tượng?
7. Action gắn result đang thấy?

Fail → **thiết kế lại quan hệ trước khi đụng CSS**.

---

## 13. I18N / DOMAIN VOCABULARY

i18n phải phản ánh domain. Ưu tiên:
`apar.totalOutstanding` · `apar.dso` · `apar.dpo` · `apar.aging` · `apar.bucket`

Vocabulary nhất quán giữa: Domain · DTO · i18n · Screen · Table · Chart · Tooltip · Action.

---

## 14. STATE DESIGN

Mỗi screen phải xác định tối thiểu: **Initial · Loading · Loaded · Empty · Partial · Invalid · Processing · Success · Error**

Command flow: `Idle → Running → Completed → Result`

---

## 15. MOCK DATA CONSISTENCY

Mock không có nghĩa là dữ liệu tùy ý. Tất cả mock screen phải dùng cùng domain universe. IDs nhất quán xuyên màn.

---

## 16. READ POLICY

## READ FIRST

```
.claude/LAW.md
```

## READ WHEN NEEDED (chọn đúng section)

```
RULES.md              ← canonical rules
design/layout-grid-density.md   ← grid/density
design/spatial-relational.md  ← REL + SPACE
design/visual-system.md       ← visual
design/principles.md          ← SIMP + HIER
design/accessibility.md       ← A11Y
screen/architecture.md        ← S-type + folder
screen/table.md             ← table spec
screen/dashboard.md          ← layout desk
screen/form.md               ← SET master-detail
screen/patterns.md           ← PATTERN-001…010
screen/navigation.md         ← NAV + function area
implementation/patterns.md   ← R-fin-L archetype
implementation/ui-stack.md   ← shell + component
implementation/interaction.md ← keyboard/focus
implementation/commands.md   ← /fn router
responsive/viewport.md       ← UK viewport
responsive/responsive-rules.md ← RESP rules
qa/audit.md                 ← lint + anti-pattern
qa/review.md                ← visual checklist
qa/testing.md               ← TM baseline/predict
workflow/discovery.md       ← Phase 1 BA
workflow/design.md           ← /fn-ui group reconstruct
workflow/implementation.md   ← /fn-fix surgical
workflow/review.md          ← Phase 3 review
```

## DO NOT READ unless dependency

```
toàn bộ investment-architecture · toàn bộ screens · toàn bộ skill · archive · backend · database · docs
```

---

## 17. STOP CONDITION

Sau khi:
```
Domain mapping correct
AND Screen mapping correct
AND Screen item mapping complete
AND States defined
AND Interactions defined
AND Data consistent
AND UX verified
AND Visual QA passed
```
→ **STOP**

Không tự: audit thêm · refactor thêm · đọc thêm project · tạo thêm documentation.

---

## 18. WORKFLOW COMMANDS

### `/screen`

```
MOCK DELIVERABLE ORDER:
1. Read SPEC.md
2. Read existing {ctx-nnn}.html ← if exists, audit with §36
3. Design or fix HTML mock ← wireframe + §36 checklist
4. Report findings ← §36 trace map + gap list
5. STOP ← wait for user approval  ← MANDATORY
6. Vue / TypeScript / API ← ONLY after user approves mock
```

### `/fn-audit`

Mặc định: `AUDIT → REPORT → STOP`. Chỉ fix khi user yêu cầu.

### `/fn-fix`

Chỉ sửa lỗi được yêu cầu. Không refactor lan sang màn chưa có bug.

### `/fn-ui`

Thiết kế/reconstruct một group: `Group Domain → Screen Architecture → Individual Screens → Consistency → QA`

### `/fn-set`

SET master-detail: xem [`screen/form.md`](./screen/form.md)

### `/fn-main`

Main analysis: xem [`screen/dashboard.md`](./screen/dashboard.md)

---

## 19. AUDIT SCOPE

Audit phải chốt target trước. `audit APA-002` → chỉ APA-002. Không tự kéo APA-001 · không kéo CF · không kéo backend.

---

## 20. NO EXTRA DOCUMENTATION

Khi làm screen, **KHÔNG** tự tạo: audit report mới · architecture report mới · TODO mới · planning.md · design.md · specification.md · skill mới · rule mới. Chỉ sửa SoT khi phát hiện rule sai · mapping sai · contract thiếu.

---

## 21. RULE CREATION

Không thêm rule chỉ vì gặp một trường hợp. Trước khi thêm: 1. Pattern lặp lại? 2. Áp dụng >1 màn? 3. Cần thành invariant? 4. Rule hiện tại đã bao phủ? Chưa → **DO NOT CREATE RULE**.

---

## 22. DEFINITION OF DONE

Một screen chỉ DONE khi:

```
DOMAIN     → Bounded Context · Entity · VO · Enum · Rules identified
APPLICATION → Use Cases · Request DTO · Result DTO identified
SCREEN     → Purpose · Architecture · Every item mapped · Tables · Columns · Rows · Inputs · Filters · Buttons · Modals · Charts · KPIs
STATE      → Initial · Loading · Loaded · Empty · Processing · Success · Error
DATA       → Mock consistent · IDs consistent · Lineage traceable
UX         → Navigation meaningful · Interaction meaningful · A11y considered
UI         → Layout · Grid · Density · Visual hierarchy · Responsive · Visual QA
FINAL      → No orphan UI · No fake action · No unexplained metric
```

---

## 23. LINT REFERENCE (P0 = phải fix)

### Layout (LINT-L*)

| ID | Signal | Sev |
|---|---|---|
| L1 | Không có câu mục đích "Để …" | P0 |
| L2 | Primary region ≠ task đã tuyên bố | P0 |
| L7 | FINAL-SIMP-TEST #14 YES (bớt 20–30%) | P0 |
| L8 | Complexity C4 không split plan | P0 |
| S1 | Không biện minh vị trí/kích thước khối lớn | P0 |
| S2 | Leftover stretch / panel rỗng khổng lồ | P0 |
| R1 | Không PRIMARY anchor | P0 |
| R2 | Selection ≠ detail object | P0 |
| R3 | Table+chart+KPI ngang visual weight | P0 |

### Financial UX (LINT-F*)

| ID | Signal | Sev |
|---|---|---|
| F1 | Số không kỳ/đơn vị | P0 |
| F2 | Biến động không baseline | P0 |
| F3 | Raw number format trong template | P0 |

### Information Architecture (IA-*)

| ID | Signal | Sev |
|---|---|---|
| IA-1 | Nhiều primary purpose | P0 |
| IA-2 | Mục đích mơ hồ | P0 |
| IA-7 | Bỏ qua split trigger (SIMP-008) | P0 |
| IA-11 | Complexity C4 | P0 |

---

## 24. §36 NO-ORPHAN UI CHECK

Trước khi hoàn thành screen, kiểm tra:

```
[ ] Every KPI has domain meaning
[ ] Every table has domain source
[ ] Every column maps to DTO
[ ] Every row has identity
[ ] Every filter maps to query DTO
[ ] Every input maps to request DTO
[ ] Every button maps to use case
[ ] Every chart has analytical source
[ ] Every badge maps to state/enum
[ ] Every empty state has domain meaning
[ ] Every error state has operation meaning
[ ] Every loading state has source operation
```

---

## 25. 5-LAYER QA

| Layer | Kiểm tra |
|---|---|
| **1 — Domain** | Entity correct? Relationship correct? Invariant respected? |
| **2 — Application** | Use Case correct? Request DTO correct? Result DTO correct? |
| **3 — Screen** | Screen mapping correct? Screen items correct? State correct? |
| **4 — UX** | Interaction correct? Navigation correct? Feedback correct? |
| **5 — Visual** | Layout · Grid · Spacing · Density · Responsive · A11y |

---

## END

**Domain correctness → Screen correctness → UX correctness → Visual polish.**
