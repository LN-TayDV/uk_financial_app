# RULES — canonical rule source của `uk-design`

> **Đây là nguồn luật UI duy nhất.** Không tồn tại `RULES-v2`, `RULES-final`, `RULES-new`.
> Luật trùng ý ở nhiều nơi → chỉ giữ bản ở đây hoặc file section, và section trỏ về đây.
> **Precedence:** [`.claude/LAW.md`](../../LAW.md) > file này > `fn-uk-constitution.md` > archive.

Cấp độ: **M** = MANDATORY (bắt buộc) · **R** = RECOMMENDED · **O** = OPTIONAL.

---

## 1. AUTHORITY & SCOPE

| ID | Rule | Cấp |
|----|------|-----|
| AUTH-01 | `LAW.md` là living UI SoT. Mọi rule ở đây phải **không trái** LAW. | M |
| AUTH-02 | File này là canonical cho UI **ngoài** phạm vi LAW. | M |
| AUTH-03 | `docs/ui-governance/*` · `fn-screen/vue-ui-components/*` · `fn-screen/SCREEN-ROLE-MAP.md` = tra cứu chi tiết + rationale, **không** phải SoT, **không** được override. | M |
| AUTH-04 | Rule mới chỉ thêm sau **Abstraction Test**: đã có rule nào phủ cùng ý chưa? Đã có trong LAW chưa? Áp dụng được >1 màn không? Không → **REJECT**. | M |
| AUTH-05 | Không tạo parallel "design authority". Một rule = một ID = một nơi. | M |
| AUTH-06 | Rule đã có thể dùng `KEEP / UPDATE / REPLACE / REMOVE / MERGE` — bất kỳ hướng nào. Mục tiêu: **ít rule hơn, mạnh hơn**. | R |
| AUTH-07 | Đổi phạm vi rule (Vue ↔ SPA, Lane C ↔ E) → **bắt buộc** ghi vào §7. | M |

---

## 2. CORE DESIGN (nhóm A → `design/`)

| ID | Rule | Cấp |
|----|------|-----|
| SIMP-001 | Một màn = **một** việc chính, mô tả được bằng 1 câu "Để …". Nhiều việc độc lập → **tách** (màn con / tab / modal / drill / panel). | M |
| SIMP-002 | Bắt đầu từ: việc chính + input bắt buộc + output bắt buộc + hành động chính. **KHÔNG** bắt đầu từ "toàn diện"/"bảo tàng". | M |
| SIMP-003 | Trước khi thêm section/KPI/chart/table/filter/tab/card, trả lời **WHY trên màn này?** Phải khớp ≥1: cần cho task · hiểu kết quả · ra quyết định · hành động chính · chặn lỗi nghiêm trọng. Không → chuyển/gộp/drill/bỏ. | M |
| SIMP-004 | **Removal pass**: bỏ hết không-cốt-lõi, kiểm tra task còn hiểu được không → giữ nguyên việc đã bỏ. | M |
| SIMP-005 | Viewport đầu trả lời: đang ở đâu · đang làm gì · cần thông tin gì · bước kế tiếp là gì. | M |
| SIMP-006 | Trên-fold = task chính + context chính + hành động chính. **KHÔNG** ép mọi thứ lên fold; L4/L5 được scroll/tab/drill. | M |
| SIMP-007 | Drill-down thay vì dump: summary → category → txn. | R |
| SIMP-008 | Cân nhắc tách khi: >1 task chính · mental model khác · chuyển context liên tục · nhóm thiểu số chiếm chỗ · supporting > primary · phải scroll mới thấy primary · nhiều bảng/chart không liên quan · tabs che job không liên quan. | M |
| SIMP-009 | Quan trọng-nhưng-không-đồng-thời → tách nav destination. **KHÔNG** gộp domain chỉ để giảm số màn. | R |
| SIMP-010 | Đơn giản ≠ trống. **KHÔNG** bỏ chức năng bắt buộc vì thẩm mỹ. | M |
| COMPLEXITY-001 | Phân loại C1 đơn giản · C2 vừa · C3 phức tạp (phải biện minh) · C4 quá phức tạp → **redesign IA, không polish**. | M |
| FINAL-SIMP-TEST | Gate: 1 câu · 1 việc · primary rõ · next action rõ · không trộn dashboard+report+table+workflow · có cảm giác "công cụ tập trung" không phải PPT. Câu cuối "bớt 20–30% có tốt hơn không?" → YES = **NOT READY**. | M |

| ID | Rule | Cấp |
|----|------|-----|
| REL-001 | Phải phân tích rõ các cặp quan hệ trước khi layout: FILTER↔RESULT · TABLE↔DETAIL/CHART/KPI · LIST↔DETAIL/FORM · MASTER↔DETAIL · SUMMARY↔DETAIL · KPI↔ANALYSIS · ACTION↔RESULT. | M |
| REL-002 | Trả lời trước khi layout: PRIMARY là gì · ai giải thích nó · ai lọc nó · ai tóm tắt nó · ai cho detail · ai cho hành động. | M |
| REL-003 | Gán role cho mỗi khối: **PRIMARY / SUPPORTING / CONTEXTUAL / DETAIL / ACTION**. | M |
| REL-004 | Đúng **một** visual anchor (TABLE xor CHART xor FORM xor DETAIL xor SUMMARY). Tất cả ngang nhau = mọi thứ quan trọng = không có gì quan trọng. | M |
| REL-005 | Filter đặt **trước/trên** result mà nó điều khiển, chung vùng / chung mép. Filter không mồ côi. | M |
| REL-006 | LIST/TABLE↔DETAIL: selection phải thấy rõ · detail cập nhật theo selection · detail rỗng = prompt nhẹ, **không** panel rỗng khổng lồ. | M |
| REL-007 | TABLE↔CHART: một bên PRIMARY, bên kia hỗ trợ; cùng họ đối tượng; **không** chart domain A cạnh table domain B cùng fold nếu không có mode switch. | R |
| REL-008 | KPI/summary nằm trên hoặc cạnh bằng chứng giải thích nó. **KHÔNG** orphan KPI. | R |
| REL-009 | LIST↔FORM: form sửa **đúng** entity đang chọn; tạo mới phải có mode "new" rõ ràng. | R |
| REL-010 | Hành động chính tác động lên result/selection **đang nhìn thấy**, đặt ở vùng dự đoán được. | M |
| REL-011 | SUMMARY trả lời *what* · DETAIL trả lời *which/why*. Không lặp full summary + full detail cùng trọng số. | R |
| REL-TEST | Gate 7 câu: primary đã gọi tên? Quan hệ từng hàng xóm đã gọi tên? Một anchor? selection→detail rõ? filter gắn result? chart/table/KPI cùng đối tượng? action gắn result? | M |

| ID | Rule | Cấp |
|----|------|-----|
| SPACE-001 | Mỗi vùng lớn phải biện minh: trên/dưới · trái/phải · rộng · cao · tức thì hay lũy tiến. **KHÔNG** đặt "chỗ còn trống". Không có câu trả lời → bỏ / chuyển / thu nhỏ. | M |
| SPACE-002 | Chuỗi: `TASK FLOW → RELATIONSHIP → INFO PRIORITY → VISUAL HIERARCHY → SPATIAL HIERARCHY → POSITION → SIZE → STYLE`. **KHÔNG** chọn flex/grid/position trước. | M |
| SPACE-003 | Scan order mặc định: CONTEXT → FILTER → PRIMARY RESULT → ANALYSIS → ACTION → DETAIL. Theo task flow thật khi khác. | R |
| SPACE-004 | Task chính giữ trọng số không gian mạnh nhất. **KHÔNG** dành vùng lớn cho phụ / trang trí / rỗng / trùng lặp. | M |
| SPACE-005 | Size = tín hiệu ưu tiên. Cấm panel/dashboard rỗng khổng lồ chỉ để lấp trang. | M |
| SPACE-006 | Whitespace chỉ hợp lệ khi tách/nhóm/hierarchy/đọc/tập trung/hit-target. Vùng trống lớn → điều tra, **không** tự động nhồi component. | R |
| SPACE-007 | **Cấm leftover stretch.** Không đặt A,B,C rồi kéo C giãn phần còn lại. Định nghĩa vùng trước khi build. | M |
| SPACE-008 | **Cấm** `width:100%` mặc định không lý do. Cấm form 4 field ngắn full-viewport. Cấm bảng 3–5 cột ngắn giãn 1700px ô rỗng. | M |
| SPACE-009 | Form: thứ tự field theo workflow/nghĩa, **không** theo DB/API/DTO/Java (xem SPACE-010). Một chiến lược căn label duy nhất. | M |
| SPACE-010 | **Cấm** dùng thứ tự field DB làm luật layout. | M |
| SPACE-011 | Bảng: trước khi dựng phải trả lời quyết định nào hỗ trợ · thứ tự scan · cột chính · dòng nào hành động được. Chiều cao theo nội dung, **không** fix 500px cho 4 dòng. | M |
| SPACE-012 | Dashboard: primary decision → primary signal → supporting → analysis → detail. Cấm KPI wall / card-to-fill / chart-to-fill. | M |
| SPACE-013 | CONTEXT ZONE (kỳ · tiền tệ · đơn vị · tổ chức · entity) gom lại trước result. **KHÔNG** rải scope control. Hierarchy: SCREEN CONTEXT → SCOPE → CONTENT. | M |
| SPACE-014 | Filter **trước** result. Filter chính ≈3–5, filter nâng cao lũy tiến. Một hành động chính rõ. **Cấm** 10–15 nút ngang hàng. Phân nhóm primary/secondary/destructive/overflow. | M |
| SPACE-015 | Nhịp dọc có chủ đích; các khối lớn dùng chung một lưới/mép. **Cấm** gap 4/30/8/50/6px không hierarchy. | R |
| SPACE-TEST | Gate 8 câu (justify hết vị trí? primary giữ không gian? còn leftover stretch? detail/panel rỗng to? width form/bảng có chủ đích? context zone gom? filter trước result? hành động chính không bị chrome cạnh tranh?). | M |

| ID | Rule | Cấp |
|----|------|-----|
| HIER-001 | Trọng số: L1/T1 > L2/T2 > L3/T3 > L4/T4 > L5/T5. | M |
| HIER-002 | **Cấm** cho L4/T4 cùng trọng số với L1/T1 (card/chart bằng nhau). | M |
| HIER-003 | Test mắt nhe / zero-decoration: chỉ thấy "card card card" → hỏng hierarchy. | R |
| HIER-004 | (= SIMP-004, đã merge — không còn ID riêng.) | — |
| HIER-005 | Overview = *what* · Analysis = *why* · Detail = *which records* · Action = *what to do*. | R |
| GRID-001 | Grid theo hierarchy → nhóm → quan hệ, **không** "12 cột rồi điền". | M |
| GRID-002 | Tỉ lệ `12` · `8/4` · `7/5` · `6/6` · `4/4/4` chỉ khi nó **mã hoá quan hệ thông tin**. | R |
| GRID-003 | **Cấm** cột bằng rộng cho nội dung khác mức quan trọng. | M |
| GRID-004 | Ưu tiên `app-*-layout` / layout đã đăng ký hơn tự dựng CSS grid trong `view/`. | R |
| GRID-005 | **Cấm** kéo giãn khối chỉ để ăn hết flex/grid còn lại. | M |
| GRID-006 | mép chung cho title · filter · primary · secondary. | R |
| DENS-001 | Mỗi màn đúng **một** density class. | M |
| DENS-002 | **Cấm** spacing D1 lên blotter D4, hoặc D4 lên Pulse. | M |
| DENS-003 | D3/D4 → chrome budget `14` + token `11`. | R |
| DENS-004 | Giá trị thông tin / chi phí nhận thức — nhiều metric ≠ tốt hơn. | R |
| DENS-005 | **Cấm** coi "D2 Analytical" là giấy phép KPI×6 + chart×5. Mỗi khối vẫn phải qua SIMP-003. | M |
| FIN-001 | Số / % / lãi suất dùng `fmt*` + grid formatter. **Cấm** `toFixed` thô trong template. | M |
| FIN-002 | Kỳ + tiền tệ/đơn vị hiển thị ở L0 khi có số. | M |
| FIN-003 | Biến động phải có: thực tế · tham chiếu · chênh lệch · hướng · kỳ. Không để trần trụi `+10M`. | M |
| FIN-004 | Số tối ưu cho scan dọc — căn thẳng theo nhóm ngữ nghĩa. | R |
| FIN-005 | Màu chỉ mang nghĩa (pos/neg/warn/critical/selected), **không** 12 màu trang trí. | R |
| CHART-001 | Trước mỗi chart: **QUESTION · INSIGHT · ACTION**. Không trả lời được → không tạo. | M |
| CHART-002 | Một chart chính = một câu hỏi mỗi fold. | M |
| CHART-003 | Chọn theo mục đích: trend→line · compare→bar · rank→sorted bar · composition→cẩn thận · detail→table. | R |
| CHART-SCALE-001 | **Cấm** pie/donut/gauge cho composition N lớn. Dùng Top-N + "Khác", bảng xếp hạng, hoặc chuyển mode. | M |
| CHART-004 | **Cấm** chart trang trí. | M |
| TABLE-FIRST-001 | Job = tìm/so sánh/kiểm chứng/audit/export/correct dòng → **bảng là L1**. | M |
| A11Y-001 | **Cấm** chỉ dựa vào màu để nêu pos/neg/status. | M |
| A11Y-002 | Metric có nhãn; caption chart nêu câu hỏi được trả lời. | R |
| A11Y-003 | Keyboard/focus theo [`implementation/interaction.md`](./implementation/interaction.md). | R |
| A11Y-004 | Bắt buộc có empty / loading / error cho vùng chính. | M |

> Nguồn: `constitution/00,01,02,03,04,05,06,07,11,12,13` (đã merge vào `RULES.md`; bản gốc ở `.claude/archive/`).

---

## 3. SCREEN ARCHITECTURE (nhóm B → `screen/`)

| ID | Rule | Cấp |
|----|------|-----|
| SCR-001 | Mỗi path có **một** primary screen type (S1–S12). Xem [`screen/architecture.md`](./screen/architecture.md). | M |
| SCR-002 | Vai trò bề mặt: `main` · `set-modal` · `tab-of` · `chrome`. SET = set-modal từ Main, **không** phải menu-first. | M |
| SCR-003 | Context prefix chuẩn: HOM PFL SEC ORD TAX ACC ANL SET APA CAS CFN DAT FRM GOV SYS TSX UID. | M |
| SCR-004 | Cấu trúc thư mục màn: `.claude/screens/{CTX}/{NNN}/{a,b,c}/` · `a` = màn chính, `b,c` = tab/modal con. | M |
| SCR-005 | Mỗi màn thiết kế phải có: `SPEC.md` · `{ctx-nnn}.html` (wireframe) · `domain/design.md` · `entity/design.md` · `i18n/vi.json` + `en.json`. | M |
| SCR-006 | I18N key **không** có hậu tố section: `HOM-001` · `HOM-001_1` · `HOM-001_2_1`. | M |
| SCR-007 | Loại màn mới → viết `SPEC.md` (mục đích, user story, điều kiện vào, deep-link, acceptance) **trước** khi dựng wireframe. | M |
| IX-001 | Hành động chính trong `#actions` / function bar / dialog footer. **Cấm** nút mồ côi giữa grid. | M |
| IX-002 | Confirm / explain / error qua **dialog SoT**. **Cấm** `alert()` / `confirm()`. | M |
| IX-003 | Drill: decision → summary → why → evidence → raw. | R |
| IX-004 | Modal = confirm/sửa/chọn **ngắn**. **KHÔNG** phân tích lớn / bảng lớn / mô phỏng nhiều bước trong modal. | M |
| IX-005 | Loading qua `useAjax().loading`. **Cấm** overlay full-screen tự chế. | R |
| IX-006 | **Cấm** 10–15 nút ngang trọng số một hàng. | M |
| BTN-HEIGHT-001 | `nts-button` (primary/default/danger) trong `#actions`, criteria, form actions, dialog footer: `height: var(--uk-app-action-height, 30px)`. Hàng: `display:flex; align-items:center; gap: <token gap>`. Sửa **ở SoT**, cấm per-view 32/36/40. Exception: `.small/.large/.link/.schedule/fit-to-editor`, ADR-only. | M |
| NAV-001 | Nav theo mental model người dùng, **không** theo schema DB. | M |
| NAV-002 | Tab chỉ khi: cùng đối tượng khái niệm · chuyển thường xuyên · các view loại trừ nhau. | R |
| NAV-003 | ≥8 tab → review IA (gom nhóm, tách màn, workflow, disclosure). | M |
| NAV-SCALE-001 | **Cấm** 1 tab/chip cho mỗi entity khi N có thể tăng (ngân hàng, khách hàng, sản phẩm). Dùng list có tìm / master-detail / combo. | M |
| NAV-004 | Phân biệt NAV · TAB · RADIO · segmented · FILTER · ACTION — không phải tất cả đều là "pill xanh". | M |

---

## 4. IMPLEMENTATION UI (nhóm D → `implementation/`)

| ID | Rule | Cấp |
|----|------|-----|
| IMP-01 | Không tự chế chrome trang. Dùng `screen-layout` / `app-*-layout` / `ScreenModal` / `ntsModal()`. | M |
| IMP-02 | **Cấm** tự dựng component đã có trong catalog. Thiếu tag → **dừng, hỏi user**. | M |
| IMP-03 | Bảng nghiệp vụ = `nts-t-grid` + `createTGridOptions`. **Cấm** `<table>` + `v-for` (trừ ADR-FE-07). | M |
| IMP-04 | Số hiển thị = `fmtNum/fmtMoney/fmtPct/fmtRatio`. **Cấm** số thô. | M |
| IMP-05 | Vue: **cấm** orphan `v-else`, help/span chen giữa `v-if`/`v-else` (gây 500). | M |
| IMP-06 | Sửa SoT SCSS/Vue control → `npm run vite:common` trong `uk.vue/.../webapp`. | M |
| IMP-07 | Composite = 1 Tab stop · `:focus-visible` (không `:focus`) · Enter/Space cho button · **cấm** `tabindex>0` trong view. | M |
| IMP-08 | **Cấm** `@keydown` tự chế trong `view/`. Gap → component hoặc ADR. | M |
| IMP-09 | Không đè `.nts-input` / `.proceed` / help / tab / combo trong CSS màn (width cell OK). Vue shim chỉ là glue. | M |
| IMP-10 | Sửa `uk.vue` CSS → rebuild `common.bundle` + hard refresh. | M |
| IMP-11 | Chọn archetype layout trước khi chọn tag; ghi `/** R-fin-L-0x … */` đầu `index.vue`. | M |
| IMP-12 | Không port chrome ngoài (Launchpad, FAB, toolbar-2, logo, Kinjiro header) khi chưa có ADR. | M |
| IMP-13 | Cấm trộn 2 archetype trong 1 màn nếu không có BA. | M |
| IMP-14 | Cấm tạo `.py`/`.cjs`/`.mjs` one-off trong `view/**`, `uk.fn/**`, root. Script mới → `uk.vue/.../build/cli/`. | M |
| IMP-15 | Master list selection dùng `selectionMode:'row'` + `selectedRowId` + `@row-click`. **Cấm** `nts-grid-list` cho business grid. | M |

---

## 5. VIEWPORT / RESPONSIVE (nhóm G → `responsive/`)

| ID | Rule | Cấp |
|----|------|-----|
| RESP-001 | Collapse phải giữ hierarchy và luồng quyết định — **không** xếp dọc mù. | M |
| RESP-002 | Khi collapse, phải nêu: cái gì giữ primary · cái gì xuống dưới · cái gì scroll · cái gì ẩn. | R |
| RESP-003 | `uk.fn` **desktop-first**. Chưa có mobile rule — không bịa touch target phá desk density. | M |
| RESP-004 | Sửa/nâng cấp 1 màn theo UK viewport review: chỉ sửa gap **P0 → P1** trong bảng gap của review. Không lan màn khác. | M |
| RESP-005 | Giữ BA/mock số liệu khi nâng viewport. **Cấm** port branding Kinjiro (logo, header xanh toàn cục). | M |
| RESP-006 | Cấm batch >3 màn trong một turn trừ khi user chỉ định wave. | M |
| RESP-007 | Đổi tag mà bỏ anatomy UK (filter 絞り込み, `(必須)`, `#actions`, nested grid) = FAIL. | M |
| RESP-008 | Cỡ bảng `minRows: 10, maxRows: 15` — cao theo row, không nở theo cha. | R |

---

## 6. QA (nhóm E → `qa/`)

| ID | Rule | Cấp |
|----|------|-----|
| QA-01 | `/fn-audit` mặc định **read-only**. Chỉ sửa khi user nói rõ "fix". | M |
| QA-02 | Trước khi báo DONE phải: visual audit + **second pass tìm ≥3 lỗi layout** + lint sạch (hoặc exception đã ghi). | M |
| QA-03 | Lint fail nào P0 → không DONE. | M |
| QA-04 | Mọi fix phải ở **root cause** (token/SoT/grammar), không phải magic number tại điểm hiển thị. | M |
| QA-05 | **Cấm** "visual patch component" — component sinh ra chỉ để vá 1 lỗi pixel cụ thể. | M |
| QA-06 | Superficial compliance = FAILURE: chỉ đổi màu · CSS không đổi hierarchy · resize không đổi quan hệ · card đẹp · thêm khoảng trắng · sample UK rồi kết luận · báo cáo dài không evidence · giữ layout vì "chạy được". | M |
| QA-07 | Phải kèm evidence: UK Pattern ID → Rule → Screen → Component → Decision. Không có pattern ID = không được claim "đã áp UK". | M |
| QA-08 | Claim "đã phân tích UK" chỉ hợp lệ khi `docs/ui-grammar/UK-VIEW-COVERAGE.md` có `NOT_ANALYZED = 0`. | M |

---

## 7. CONFLICT REGISTER

| ID | Conflict | Bên A | Bên B | Trạng thái | Quyết định + bằng chứng |
|----|----------|-------|-------|-----------|--------------------------|
| C-01 | Page width | `LAW.md`: analysis desk `max-width: 1400`; fill-width 2400 **chỉ** màn grid-list rộng | `fn-screen-shell R-fill-01` + `SPACE-008`: `:max-width="2400"` cho grid-primary, cấm <1800 | **RESOLVED** | **LAW thắng.** Mới hơn (2026-08-31 consolidation) + phạm vi hẹp + rõ ràng hơn. `SPACE-008` sửa thành: *"page fill-width chỉ màn grid-list/fleet; **mọi width trong page vẫn phải có chủ đích**"*. Nguồn cũ ở `fn-screen-shell` đã bỏ (nay ở `.claude/archive/`). |
| C-02 | Criteria row gap | `LAW.md` §Gap: `--uk-app-gap: 15px` giữa sibling B2/criteria; `gap: 4px` **chỉ** trong `.uk-app-field` | `SPACE-015 CRITERIA-GAP-001` + `08-interaction`: `--uk-app-action-gap, 12px`, `align-items: flex-end` | **RESOLVED (một phần)** | **Giá trị: LAW thắng → 15px** (LAW §3 ghi rõ supersede "criteria-gap 12px"). **Baseline: `flex-end` giữ** (không mâu thuẫn với LAW vì LAW chỉ nói gap value). Nếu 12px tái xuất hiện trong code → reopen. |
| C-03 | Button height | `BTN-HEIGHT-001`: `--uk-app-action-height, 30px` (Vue Lane C) | `06_design-cell-gap`: `--btn-h = 25` (SPA Lane E) | **RESOLVED — không phải conflict** | Khác lane, khác token system. Vue dùng `--uk-app-action-height`; SPA dùng `--fd-*`. **Không** so sánh chéo. |
| C-04 | Authority của governance pack | `FINAL-UI-CONSTITUTION.md` + `principles/SKILL.md` tự nhận "SOLE AUTHORITY" | `LAW.md` §PRECEDENCE: LAW là SSOT duy nhất, governance = reference | **RESOLVED** | LAW thắng (đã thống nhất 2026-08-31 — `CONSOLIDATION.md` Round 4, nay ở `.claude/archive/history/`). `uk-design` thay thế vai trò "living UI SoT" mà governance pack từng tự nhận. |
| C-05 | Responsive posture | `09-responsive RESP-003`: desktop-first, chưa có mobile | UK viewport review yêu cầu anatomy desktop sát ảnh UK | **RESOLVED — không phải conflict** | Cả hai cùng hướng: desktop-first. UK viewport = **độ chính màn** (anatomy), không phải breakpoint policy. |
| C-06 | Scope `rules/**` | Task consolidation muốn gộp hết `rules/` vào `uk-design` | `rules/**` là corpus FIRDE/SPA Lane B/E (product research, gate, domain catalog) — **không phải UI design** | **RESOLVED — không migrate** | Không gộp vào `uk-design` (vi phạm "no blind copy" + làm mất ranh giới trách nhiệm). Round 5 relocate ra `skills/`; Round 6 (2026-09-25) **archive** hẳn → `.claude/archive/` (xem `C-13`). Lịch sử: `CONSOLIDATION.md` §5 (nay ở `.claude/archive/history/`). |
| C-07 | Scope `fn-formula` | Task §12 yêu cầu giữ logic `fn-formula` | Nội dung là Python `FormulaCatalog`/`native`/`eval` — **không có UI** | **RESOLVED** | Chuyển `.claude/fn-formula.md` → `.claude/fn-formula.md` (cùng convention `fn-router.md`/`fn-*-ddd.md`). Zero UI content mất. |
| C-08 | Đường dẫn SoT ngoài skill đã bị di dời | Tài liệu này (và skill cũ) trỏ 4 path **đã xoá**: `cũ:.claude/docs/` · `cũ:.claude/fn-screen/` · `cũ:.claude/framework/` · `cũ:.claude/fn-run/` | Repo đã move chúng sang `.claude/archive/…`; `cũ:.claude/projects/` **đã bị xoá** | **RESOLVED** (2026-09-25, cleanup Round 6) | Path drift đã xử lý bằng cách **bỏ reference**, không phải bằng cách restore. `cũ:.claude/projects/financial-app/**` (registry · overview · scan-report · uk-viewport-review · workflow · risk-matrix · test-matrix) đã xoá vĩnh viễn — **không tạo lại**. Workflow `discovery.md` / `review.md` đã bỏ phần phụ thuộc chúng. Nhật ký consolidation → `.claude/archive/history/`. Bản ghi audit → `.claude/archive/history/PHASE_D_FILE_AUDIT.md`. |
| C-09 | Token màu / CSS variable | `.claude/screens/REGISTRY.md` §CSS VARIABLES khai báo hex `--primary: #2563eb` … là "SSOT" | `LAW.md` §MUST: *"`nts-*` SoT = KO sass; Vue shims = glue only"* | **RESOLVED** (2026-09-25) | **LAW thắng.** Bản hex đã bị gỡ khỏi `screens/REGISTRY.md`. `.claude/screens/**` là **REFERENCE**, không phải nguồn token. Token thật = KO sass `nts.uk.com.js.web/.../lib/nittsu/ui/style/sass/`. |
| C-10 | Stack test | `qa/testing.md` trỏ `gradle-test-guide.md` | `AGENTS.md` §Runtime SoT: *"Forbidden: `backend/`, `uk.be/`, Gradle/JDK toolchain"* | **RESOLVED** (2026-09-25) | **`AGENTS.md` thắng.** `qa/testing.md` chuyển sang lệnh thật: `pytest uk.core` (BE) · `npm test` / `npm run build` (FE). Không tham chiếu tài liệu Gradle/JVM. |
| C-11 | Screen taxonomy | `.claude/screens/**` (17 context: HOM, PFL, SEC, ORD, ACC, TAX, ANL, SET, TSX, UID, …) tự nhận "SSOT" | `uk.fn/fn.web/.../view/` (12 context thật: apar, cbm, cf, cfo, data, demo, form, func, gov, home, sbiz, sys) | **RESOLVED** (2026-09-25) | **Code thắng.** Grep 1.541 file FE/BE với pattern `<CTX>-\d{3}`: PFL/SEC/ORD/ACC/TAX/SET/TSX/UID/ANL = **0 hit**; `cbm/sbiz/func/demo` có code nhưng không có spec. → `.claude/screens/**` = **REFERENCE** (wireframe + BA intent), **không phải SoT**. Khi tài liệu và code khác nhau → `uk.fn/**/view/**` thắng. |
| C-12 | Hai entry file cạnh tranh | `CLAUDE.md` root (113 dòng, trỏ `cũ:.claude/framework/` làm "SSOT quy trình", 3 dead link) | `AGENTS.md` root (72 dòng) | **RESOLVED** (2026-09-25) | **`AGENTS.md` là entry canonical duy nhất.** `CLAUDE.md` đã archive (nội dung còn đúng merge vào `AGENTS.md`; phần stale bỏ). Lịch sử → `.claude/archive/history/CLAUDE.md`. |
| C-13 | `.claude/rules/**` từng nằm ngoài `archive/` | 50 file / 422 KB · **342 dead link / 34 file (100% file có dead link)** · trỏ `spa.html`, `build-spa.ps1`, `00-nguyen-tac-chung.md` (đã ở `.claude/archive/`) | `AGENTS.md` + `fn-router.md` không nêu `rules/`; **0 FIRDE reference trong code** (`uk.fn`/`uk.vue`/`uk.core`), **0 command `/firde`**, **0 skill FIRDE** trong `.claude/skills/` | **RESOLVED** (2026-09-25) | **FIRDE / Lane B = KHÔNG ACTIVE** → `rules/**` → `.claude/archive/`. Lịch sử: `.claude/archive/history/`. Reference đã gỡ khỏi `SKILL.md` · `commands.md` · `fn-router.md`. Không restore. |
| C-14 | `cũ:.claude/framework/` bị skill sống trỏ như quy trình bắt buộc | `uk-design/{discovery,review,testing}.md` từng trỏ `cũ:.claude/framework/README.md` + `cũ:…/quality/` + `cũ:…/stack/` | 28/40 file trong đó chứa `gradle\|java\|JVM\|mvn`; `AGENTS.md` §Runtime SoT cấm *"Gradle/JDK toolchain"* | **RESOLVED một phần** (2026-09-25) | `testing.md` đã bỏ pointer Gradle (→ lệnh `pytest` / `npm test` thật). `discovery.md` + `review.md` giữ pointer **có chủ ý** vì chúng là reference-only, không phải authority — xem `.claude/archive/history/DESIGN_CLEANUP_MAP.md`. **không bao giờ override** LAW/uk-design. |

---

## 8. QUY TRÌNH SỬA RULE

```text
1. Viết rule mới vào file section (design/ screen/ responsive/ implementation/ qa/)
2. Nếu là cấp M hoặc thay thế rule cũ → thêm dòng vào bảng tương ứng trong file này
3. Qua Abstraction Test (AUTH-04) — nếu fail thì bỏ, không thêm
4. Có thay đổi phạm vi/giá trị cũ → thêm Conflict Register §7 với bằng chứng
5. Không tạo rules-v2 / rules-final / rules-new
```
