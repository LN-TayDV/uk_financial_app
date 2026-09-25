# UI Research Standard — research trước khi sửa UI (portable)

> Nguồn: 3 đợt governing rules do user cung cấp 2026-08-03 — (1) rule 00–34 research-driven
> UI re-engineering, (2) rule 45–59 TGrid absolute rule, (3) rule Z-01–Z-25 UI zoning &
> spatial grammar. File này là **bản dịch sang thực tế repo** — không lặp lại nguyên văn,
> chỉ giữ phần còn áp dụng được sau khi đối chiếu luật cứng đã có
> ([`CLAUDE.md`](../../CLAUDE.md) § Luật cứng, [`code-style-rules.md`](code-style-rules.md),
> [`test-case-philosophy.md`](../testing/test-case-philosophy.md) §4).
> Quyết định phạm vi/format do user chốt qua nhiều vòng hỏi — xem §0 và §3.0.

---

## 0. Quyết định đã chốt (không tự diễn giải lại)

| Câu hỏi | Quyết định |
|---|---|
| Áp dụng khi nào? | **Mọi task chạm UI** — kể cả bug 1 dòng CSS. Không có ngưỡng "nhỏ thì bỏ qua". |
| 11 artifact (rule 24) lưu ở đâu? | **Không tạo file rời** — gộp thành **BA §10** (1 section trong BA doc của `screen-ba`), giữ đúng luật "cấm doc rải". |
| GitHub/open-source research (rule 05–08) có bắt buộc? | **Tùy quy mô task** (chốt 2026-08-03, xem §3.0): **UI re-engineering lớn** → bắt buộc research 9 nguồn cố định ở §3.1, không được bỏ qua dù catalog nội bộ "có vẻ" đủ. **Bug/fix nhỏ** → chỉ khi §2 (R2–R6) xác nhận catalog nội bộ có gap mới cần research external — không bắt buộc 9 nguồn cố định. |
| Render 1728×894 / pixel-diff thật (rule 29–30)? | **Không tự chạy dev server** — mâu thuẫn với luật hiện có "không build/run/deploy để tự verify" (user tự verify). Thay bằng: đối chiếu geometry với ảnh/mô tả user cung cấp; nếu cần render thật, hỏi user trước hoặc chờ user tự chạy và gửi ảnh. |

**Trigger** — task được coi là "chạm UI" nếu file trong BA §5 (Files được phép sửa) gồm
bất kỳ: `*.vue`, `*.vm.ts` (phần render/binding UI), `*.style.css`, `*.scss`, component mới
trong `vue-ui/**`, layout trong `screen-runtime/**`, hoặc thay đổi navigation/menu
(`ProgramGroup.java`, `ProgramMaster.java`, `ProgramsManager.java`, …).

---

## 1. Thứ tự ưu tiên nguồn (rule 04) — map vào tài liệu thật

| Priority | Rule gốc | Trong repo này là |
|---|---|---|
| P0 | Project Constitution | [`CLAUDE.md`](../../CLAUDE.md), [`AGENTS.md`](../../AGENTS.md), [`framework/README.md`](../README.md) gate G1–G5 |
| P1 | Existing skills/rules | `.claude/skills/screen-*`, `.claude/framework/**` |
| **P2** | **UI Design Constitution (FN Vue)** | `.claude/LAW.md` (SSOT) + [`09-uk-fn-vue-design-constitution.md`](../../fn-sceen/vue-ui-components/09-uk-fn-vue-design-constitution.md) (Articles I–XII, reference) + [`fn-uk-constitution.md`](../../../fn-uk-constitution.md); evidence JSF: [`UniversalK-UI-Design-Constitution.md`](../../../UniversalK-UI-Design-Constitution.md) — **không** copy xhtml |
| P2b | Design system patterns | [`07-financial-dashboard-visual-patterns.md`](../../fn-sceen/vue-ui-components/07-financial-dashboard-visual-patterns.md), [`08-financial-screen-framework.md`](../../fn-sceen/vue-ui-components/08-financial-screen-framework.md), [`00-uks-fe-layout-interaction-contract.md`](../../fn-sceen/vue-ui-components/00-uks-fe-layout-interaction-contract.md) |
| P3 | TGrid | `NtsGrid`/`NtsTGrid` — [`03-grid-tree-list.md`](../../fn-sceen/vue-ui-components/03-grid-tree-list.md); nguồn code thật `vue-ui/src/vue/components/registry.ts` |
| P4 | Component catalog | [`vue-ui-components/README.md`](../../fn-sceen/vue-ui-components/README.md) (00–14 + 09 Constitution) |
| P5 | Existing screen patterns | Màn `fn-*`/`apar*`/`cfo*` khác cùng layout — `.claude/projects/financial-app/screens/{screenId}/workflow-fe-map.md` |
| P6 | GitHub / open-source | Chỉ khi P1–P5 xác nhận **gap** — xem §3 |
| P7 | Sở thích cá nhân | Thấp nhất — **không được** override P0–P6 |

GitHub research **không được** dùng để phá kiến trúc đã quy định (TGrid, component catalog,
DDD layer, MVVM pattern) — chỉ dùng để validate/so sánh/tìm capability còn thiếu.

---

## 2. BA §10 — UI Research & Decision Traceability (bắt buộc khi trigger §0 đúng)

Thêm vào output BA (sau §9 Rủi ro & matching, trước dòng "⛔ Xác nhận") của
[`screen-ba/SKILL.md`](../../../skills/screen-ba/SKILL.md). Không tạo file `.md` riêng.

### 10.1 Research checklist — mỗi mục ghi 1 dòng, "N/A — lý do" nếu không áp dụng

| # | Nguồn | Đọc gì | Bắt buộc khi |
|---|---|---|---|
| R1 | Repository (BA §1–§5 đã đọc) | `workflow.md`, `risk-matrix.md`, file đang sửa | Luôn |
| R2 | Skill/rule hiện có | `.claude/LAW.md`, `.claude/fn-sceen/vue-ui-components`, `.claude/fn-uk-constitution.md`, `CLAUDE.md` § component/layout | Luôn |
| R2b | UI Constitution P1 | [`09-uk-fn-vue-design-constitution.md`](../../fn-sceen/vue-ui-components/09-uk-fn-vue-design-constitution.md) — Articles I–III tối thiểu | Task chạm `uk.fn/**/view/**` |
| R3 | Design system | 00/07/08 vue-ui-components (shell, tone, spacing, KPI card) | Task chạm dashboard/KPI/chart hoặc shell |
| R4 | TGrid | 03-grid-tree-list.md — API cột/gutter/span/responsive của `NtsGrid`/`NtsTGrid` | Task chạm bảng/grid layout |
| R5 | Component | Catalog 01–05/08 — có component/layout khớp chưa | Task thêm/đổi UI element |
| R6 | Navigation/IA | `ProgramsManager` + [`06-program-manager-registration.md`](../../fn-sceen/vue-ui-components/06-program-manager-registration.md) | Task chạm menu/route/header |
| R7 | GitHub/open-source | Xem §3 | Chỉ khi R2–R6 xác nhận gap |
| R8 | Screenshot/geometry | Ảnh/mockup user cung cấp — x/y/width/height/gap nếu có | Chỉ khi user gửi ảnh tham chiếu |

### 10.2 Decision table (rule 02–03 gộp, tối thiểu 1 dòng cho mỗi finding có ảnh hưởng)

| Decision | Source (R#) | Finding | Applied where | Status |
|---|---|---|---|---|
| … | R4 | `NtsTGrid` đã có prop `span`/`gutter` đáp ứng | Vùng KPI | APPLIED |

`Status` chỉ nhận: `APPLIED` / `NOT APPLIED — lý do` / `DEVIATION` (xem §4).

### 10.3 Khi nào coi §10 là "đủ" cho 1 bug nhỏ

Bug 1 dòng CSS (vd đổi 1 màu, 1 khoảng cách) vẫn phải điền đủ bảng R1–R8 — nhưng phần lớn
dòng sẽ là "N/A — lý do" hoặc 1 câu tra cứu nhanh (vd R4: "Không chạm grid — N/A"). Mục
đích là **buộc agent tự hỏi** trước khi patch bằng magic number, không phải tạo văn bản dài
cho việc nhỏ. Không được bỏ trống bảng.

---

## 3. GitHub / external research (rule 05–08, 09-08b bổ sung 2026-08-03)

### 3.0 Phân loại quy mô task — quyết định §3.1 có bắt buộc không

| Loại | Định nghĩa | External research (9 nguồn §3.1) |
|---|---|---|
| **UI re-engineering lớn** | Đổi navigation/IA cross-screen, đổi cách dùng grid system cross-screen, đổi toàn bộ layout 1 module, dựng dashboard/màn phức tạp mới, hoặc user gọi rõ "redesign"/"re-engineer" | **Bắt buộc** — không được bỏ qua dù catalog nội bộ có vẻ đủ |
| **Bug/fix nhỏ** | Sửa 1 style/spacing/prop, fix lệch pixel, thêm 1 field/control trong màn đã có, không đổi kiến trúc | Chỉ khi §2 (R2–R6) xác nhận catalog nội bộ có gap — không bắt buộc 9 nguồn cố định |

Không rõ task thuộc loại nào → hỏi user, không tự đoán để né research.

### 3.1 9 nguồn cố định (khi bắt buộc theo §3.0)

| # | Nguồn | Dùng để research |
|---|---|---|
| 1 | [IBM Carbon Design System](https://github.com/carbon-design-system/carbon) | Enterprise grid, data-dense layout, IA |
| 2 | [Shopify Polaris](https://github.com/Shopify/polaris) | Component architecture, page-level composition |
| 3 | [Polaris Design Tokens](https://github.com/shopify/polaris-tokens) | Spacing/typography/radius token scale |
| 4 | [GitHub Primer](https://github.com/primer) | Navigation, primitives, composition |
| 5 | [U.S. Web Design System](https://github.com/uswds/uswds) | Accessibility-first IA, responsive geometry |
| 6 | [Microsoft Fluent UI](https://github.com/microsoft/fluentui) | Enterprise navigation, elevation/density |
| 7 | [MUI](https://github.com/mui/material-ui) | Grid/spacing system, component boundary |
| 8 | [Radix Primitives](https://github.com/radix-ui/primitives) | Primitive vs composite component separation |
| 9 | [Airbnb React Style Guide](https://github.com/airbnb/javascript/tree/master/react) | Component/composition convention (không phải visual) |

Không chỉ đọc README — inspect structure/docs/source thật. Research phải map vào 1 trong 7
nhóm: **A** IA, **B** Header/Navigation, **C** Grid, **D** Component architecture, **E**
Spacing, **F** Pixel/Geometry, **G** Design tokens (chỉ nhóm liên quan task, không bắt ép đủ
cả 7 nhóm nếu task không chạm tới).

### 3.2 Output bắt buộc

**External Design System Research Matrix:**

| Source | Rule/Pattern | Evidence | Relevance to project | Adopt/Reject | Why |
|---|---|---|---|---|---|

**Cross-system Pattern Comparison** (khi ≥2 nguồn có finding liên quan cùng 1 quyết định):
Common patterns + Different patterns + Project requirements → Final decision. Không chọn 1
pattern chỉ vì "đẹp" — phải có lý do khớp P0–P5 (§1).

**TGrid Gap Analysis** (bắt buộc nếu research đụng tới Grid/nhóm C):

| Requirement | External pattern | Current TGrid (03-grid-tree-list.md) | Gap? | Action |
|---|---|---|---|---|

`Gap = NO` → dùng TGrid hiện tại, không import grid framework khác (Carbon Grid/MUI Grid/
tạo `CustomGrid`/`DashboardGrid` đều **cấm**). `Gap = YES` → theo Rule 11 gốc: nghiên cứu
extend TGrid, không tạo grid song song.

Mỗi finding phải dẫn tới 1 trong: `ADOPT` / `ADAPT` / `REJECT` / `EXTEND TGRID`. Finding
không dẫn tới quyết định nào → phải giải thích "WHY THIS RESEARCH DID NOT CHANGE THE
DESIGN" (rule tương đương "chưa consumed" — không được để trống).

Kết quả đổ vào Decision table §2.2 — không copy nguyên pattern; qua Pattern Comparison rồi
mới chọn best-fit.

---

## 4. Deviation log (rule 22) — bắt buộc khi không áp dụng 1 finding/rule

```markdown
### DEVIATION
- Rule/finding: …
- Expected: …
- Current: …
- Vì sao cần deviation: …
- Alternative đã cân nhắc: …
- Quyết định cuối: …
```

Không được âm thầm bỏ qua — thiếu block này khi Status = `NOT APPLIED`/`DEVIATION` là lỗi
Review (xem `screen-review/SKILL.md`).

---

## 5. Component/Grid reuse gate (rule 19–20, đã có 1 phần ở `vue-ui-components/README.md`)

1. Tra catalog (§1 P4) trước khi viết `.vue`/`.vm.ts` mới — luật đã có, không đổi.
2. Component gần đúng → **extend qua props/slot**, không fork.
3. Không tồn tại + đã research (§2–§3) xác nhận gap → dừng, hỏi user trước khi tạo mới
   (luật hiện có ở `vue-ui-components/README.md` mục 4).
4. **Cấm tuyệt đối** "visual patch component" (rule 20) — không tạo component chỉ để vá 1
   lỗi pixel cụ thể (vd `DashboardSpacingFix`, `PixelPerfectWrapper`). Nếu cần wrapper, phải
   có trách nhiệm kiến trúc rõ ràng, ghi trong Decision table.

---

## 6. Geometry / pixel-perfect (rule 16–18, 27, 29–31) — điều chỉnh theo §0

- Screenshot/mockup do user cung cấp = geometry reference — extract x/y/width/height/gap
  nếu cần đối chiếu chính xác.
- **Cấm** giải quyết lệch pixel bằng magic number: `margin`/`padding`/`transform` tùy tiện,
  `position: absolute` chữa cháy, width/margin âm không rõ căn cứ.
- Lệch pixel → tìm root cause trong TGrid config / container / spacing token (P2–P3) trước
  khi sửa; nếu route qua token/grid thì sửa ở đó, không patch tại điểm hiển thị.
- **Không tự chạy dev server để render pixel-diff thật** (theo §0) — nếu cần xác nhận
  chính xác từng px, trình bày root cause + fix dự kiến, để **user tự chạy và xác nhận**.
- Validation matrix cuối task (rule 31) — chỉ dùng `PASS` / `FAIL` / `DEVIATION`, không
  dùng "trông khá giống" / "mostly done".

```markdown
| Requirement | Research Evidence (R#) | Implementation | Validation | Status |
|---|---|---|---|---|
```

---

## 7. Navigation / IA (rule 12–15) — chỉ khi task R6 = bắt buộc

- Không đổi thứ tự menu "cho gọn" — phải xác định từng item đang ở level nào:
  Domain / Module / Screen / Tool / Action, đối chiếu `ProgramGroup`/`ProgramSubGroup`.
- Hierarchy quyết định navigation, không phải ngược lại — nhưng **không được** tự vẽ lại
  toàn bộ IA nếu task chỉ là 1 bug cục bộ; ghi nhận xung đột cấu trúc vào Decision table,
  hỏi user nếu cần đổi phạm vi rộng hơn BA đã chốt (không tự mở rộng scope).

---

## 8. Blocking conditions (rule 23) — bản rút gọn cho BA §10

Task **không được sang Phase 2 Coder** nếu:

- [ ] BA §10.1 (R1–R8) chưa điền đủ (kể cả dòng N/A)
- [ ] Có `NOT APPLIED`/gap nhưng thiếu Deviation log (§4)
- [ ] Component/TGrid catalog chưa tra trước khi định tạo UI mới (§5)
- [ ] User chưa OK BA (bao gồm §10) — theo GATE hiện có, không đổi

### 8.1 Final Research Gate — chỉ khi task là "UI re-engineering lớn" (§3.0)

Bổ sung thêm, không thay thế checklist trên:

- [ ] Project skill/rule audit (P1) xong
- [ ] TGrid audit (P3, §1) xong
- [ ] Component audit (P4, §5) xong
- [ ] Navigation/IA audit (R6) xong — nếu task chạm navigation
- [ ] 9 nguồn §3.1 đã research (nhóm A–G liên quan task) — không chỉ đọc README
- [ ] Cross-system Pattern Comparison (§3.2) đã có
- [ ] TGrid Gap Analysis (§3.2) đã có — `Gap = NO/YES` rõ ràng
- [ ] Navigation/Layout/Component/Geometry decision đã chốt trong Decision table §2.2

Thiếu 1 mục → **implementation blocked**, quay lại research, không code trước.

---

## 9. TGrid — chuẩn hóa chi tiết (bổ sung 2026-08-03)

> TGrid = `NtsGrid`/`NtsTGrid` thật trong repo — [03-grid-tree-list.md](../../fn-sceen/vue-ui-components/03-grid-tree-list.md), nguồn code `vue-ui/src/vue/components/registry.ts`. Không phải khái niệm trừu tượng.

### 9.1 TGrid Capability Matrix (điền khi audit — §1 P3)

| Requirement | TGrid hỗ trợ? | API hiện tại | Cần mở rộng? |
|---|---|---|---|
| Columns | | | |
| Rows | | | |
| Gap/Gutter | | | |
| Column span | | | |
| Row span | | | |
| Alignment | | | |
| Responsive/breakpoint | | | |
| Nested grid | | | |
| Container | | | |

Đọc implementation thật (`registry.ts` + component source) trước khi điền — **không đoán API
từ tên component**.

### 9.2 Nguyên tắc — không đổi so với §1/§3.2, nhắc lại để tránh bỏ sót

- **Một project, một grid system.** Cấm `CustomGrid`/`DashboardGrid`/CSS Grid riêng song song
  nếu TGrid đã có abstraction tương ứng. CSS Grid chỉ được dùng **bên trong** implementation
  của TGrid, không phải ở cấp screen.
- Thiếu capability → **extend TGrid** (backward-compatible, cập nhật `03-grid-tree-list.md`),
  không tạo hệ song song. Xem §3.2 TGrid Gap Analysis.
- Lệch pixel → root cause trong TGrid column/row/gap/gutter/container/responsive config
  trước, không hardcode `margin`/`transform`/`position: absolute` (§6 giữ nguyên).
- Responsive: nếu TGrid đã có breakpoint system, không tự định nghĩa breakpoint riêng per
  screen.

### 9.3 Final architectural hierarchy (áp dụng khi task là "UI re-engineering lớn", §3.0)

```
Business architecture → Information architecture → Navigation architecture
→ Page architecture → TGrid → Components → Content → Pixel validation
```

Component architecture nằm **trên** TGrid (TGrid chứa Toolbar/KPI-grid/Analytics-grid,
không phải ngược lại). Bug/fix nhỏ không cần chứng minh lại toàn chuỗi này — chỉ cần không
phá layer đang có.

---

## 10. UI Zoning & Spatial Grammar (Z-01–Z-25, bổ sung 2026-08-03)

> Áp dụng đầy đủ (element classification §10.3) khi task là **"UI re-engineering lớn"**
> (định nghĩa ở §3.0). Bug/fix nhỏ: chỉ cần xác nhận 1 dòng — "element đang sửa vẫn thuộc
> đúng zone cũ, không đổi ownership" — không bắt phân loại lại cả màn.

### 10.1 Zone taxonomy (rút gọn từ Z-01/Z-17, map vào layout thật của repo)

```
SCREEN (screen-layout + 1 content layout, xem 01-screen-layouts.md)
├── CONTEXT / HEADER      → nts-screen-header, breadcrumb
├── NAVIGATION            → ProgramGroup/ProgramSubGroup, HeaderNavigationMenu
├── ACTION ZONE           → toolbar buttons (nts-button/-link/-functional)
│   ├── PRIMARY ACTION    (vd Lưu — nts-button-link theo feedback_button_component_choice)
│   ├── SECONDARY ACTION  (nts-link-button)
│   ├── DESTRUCTIVE ACTION
│   └── CONTEXTUAL ACTION (row action trong grid, chart action)
├── FILTER / INPUT ZONE   → group theo semantic (xem 10.2)
├── PRIMARY DATA ZONE     → dữ liệu user đến màn để xem/sửa (theo Time-Series-First Design
│                            Policy đã có — bảng thô trước, derived stats/chart sau)
├── ANALYTICS ZONE        → chart/derived KPI, xem 07-financial-dashboard-visual-patterns.md
├── DETAIL / INSPECTOR    → app-master-detail-layout, modal
├── STATUS / FEEDBACK     → ui-notification, nts-error-dialog
└── FOOTER / PAGINATION   → nếu grid/list có phân trang
```

Không phải màn nào cũng có đủ 9 zone — nhưng zone nào **tồn tại** phải có vị trí/hierarchy
rõ ràng, không thả rải rác.

### 10.2 Filter/Input Zone — group theo semantic, không group theo "đều là input"

| Semantic group | Ví dụ field | Ghi chú |
|---|---|---|
| TIME CONTEXT | Date, Date Range, Kỳ phân tích | Đối chiếu `fn-sys-105` (Kỳ phân tích & báo cáo), `UI-PERIOD-BAR` topbar — **không đụng** nếu không phải task fn-sys-105 |
| ENTITY CONTEXT | Doanh nghiệp, đơn vị, tài khoản | `fn-sys-101` |
| ANALYSIS CONTEXT | Kịch bản, Actual/Budget/Forecast | `fn-cf-102` |
| DISPLAY CONTEXT | Đơn vị tiền, ngôn ngữ, granularity | `fn-sys-106` |

Thứ tự filter phải theo dependency thật (vd Doanh nghiệp → Đơn vị → Kỳ → Kịch bản), không
xếp theo "vừa 1 hàng". FILTER/ACTION không được trộn chung 1 semantic group dù cùng nằm 1
hàng ngang do geometry — vẫn phải có visual grouping (spacing/border) tách biệt.

### 10.3 Element classification (bắt buộc khi "UI re-engineering lớn")

| Element | Type | Zone | Owner | Scope | Dependency |
|---|---|---|---|---|---|

Mỗi element hiện có trên màn phải điền đủ 6 cột. Element không xác định được zone/owner →
đánh dấu `UNDESIGNED`, ghi vào Decision table §2.2 kèm đề xuất zone.

### 10.4 Zone → TGrid (không trộn 2 khái niệm)

TGrid (geometry: columns/gap/alignment/responsive) và Semantic Zone (ý nghĩa: ownership/
hierarchy/interaction) là **hai lớp khác nhau** — mỗi zone map vào 1 vùng TGrid, nhưng TGrid
không tự có ý nghĩa nghiệp vụ. Đặt tên component theo semantic (`FilterBar`,
`AnalyticsPanel`, `PageActions`), không đặt theo hình thức (`BlueBox`, `TopCard`).

### 10.5 Rule Z-23 — vùng cần re-architect do user chỉ ra

**OPEN — chưa đủ căn cứ áp dụng.** User nhắc "vùng công thức tài chính" nhưng conversation
này **chưa có screenshot** với 2 vùng đánh dấu đỏ. Nghi vấn gần nhất trong repo: nav item
"Công thức tài chính" (skill `fn-financial-screens`, `docs/excel-analysis`) vs màn
`fn-form-001` "Thư viện Công thức" / `fn-form-002` "Soạn thảo Công thức" — **chưa xác nhận**
đây có phải đúng ý user không.

→ Không tự merge/tách 2 vùng này. Khi có task thật (screen key cụ thể hoặc ảnh chụp), chạy
qua BA §10 bình thường — R1 (repository) + R6 (navigation) sẽ trả lời "same domain hay khác
domain" bằng route/component/business purpose thật, đúng tinh thần rule 14 gốc, thay vì đoán
từ mô tả text.

### 10.6 Definition of Done — Zoning (chỉ "UI re-engineering lớn")

- [ ] Mọi element có semantic classification (§10.3)
- [ ] Mọi element thuộc 1 zone, có owner
- [ ] Action Zone / Filter Zone / Primary Data Zone tách bạch rõ
- [ ] Filter → Data relationship đọc được (không đoán)
- [ ] Dynamic data nằm trong stable region — filter đổi, data đổi, nhưng zone/position/
      width/height/alignment giữ ổn định
- [ ] Không còn button/date-picker/KPI "mồ côi" không rõ zone
- [ ] Zone map đúng vào TGrid (§10.4), component đặt tên theo semantic
- [ ] Màn cùng chức năng (vd cùng có Date Range + Kịch bản + Công ty) dùng cùng placement/
      sizing/spacing — trừ lý do rõ ràng ghi trong Decision table

---

## 11. Không đổi

- GATE "user OK BA trước khi code" — không đổi, §10 chỉ là phần mở rộng nội dung BA, không
  phải bước riêng ngoài Phase 1.
- "Hỏng ở đâu sửa ở đó" — nghiên cứu không phải giấy phép refactor. Research xong vẫn chỉ
  sửa đúng vùng BA §5.
- Test Phase 4 (Gradle) không đổi — visual validation (§6) thuộc Phase 3 Review, không phải
  Phase 4.

---

*Sync: [agent-sync-and-delivery.md](agent-sync-and-delivery.md) S1–S13 khi sửa file này.*
