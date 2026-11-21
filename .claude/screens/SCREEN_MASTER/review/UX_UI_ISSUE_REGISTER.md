# UX/UI ISSUE REGISTER — global, keyed by Screen ID

> **Một register duy nhất cho toàn hệ thống.** Không tạo file issue riêng cho từng màn —
> một defect phải nhìn thấy được từ mọi màn nó xuất hiện.
> Mỗi màn điền review record tại `SCREEN_MASTER/review/screens/{SCREEN_ID}.md` và **tham chiếu**
> finding ID ở đây.
>
> **Severity ladder** (ánh xạ 1–1 với `s12-review-audit` P0/P1/P2 — không tạo vocabulary song song):
>
> | Register | s12 | Chặn |
> |---|---|---|
> | CRITICAL | P0 | `DESIGN_REVIEW_PASS`, `UX_REVIEW_PASS`, `SCREEN_ACCEPTANCE_PASS` |
> | HIGH | P1 | `DESIGN_REVIEW_PASS`, `UX_REVIEW_PASS`, `SCREEN_ACCEPTANCE_PASS` |
> | MEDIUM | P2 | `SCREEN_ACCEPTANCE_PASS` (phải được track, có thể để mở) |
> | LOW | — | chỉ track |
>
> **ID format:** `UX-{SCREEN_ID}-{seq}` — ví dụ `UX-ACC001-01`, `UX-PFL002E-01`.

---

## A. Open findings

| ID | Screen ID | Domain | Component / Area | Description | Severity | Basis for assessment | Proposed improvement | Status | Evidence after fix | Owner |
|---|---|---|---|---|---|---|---|---|---|---|
| UX-AUTH001-01 | AUTH001 | Authentication | i18n key namespace | **SPEC và runtime dùng 2 prefix khác nhau**: SPEC §13 khai `AUTH001_N` (40+ keys) + §36B row 12 tự claim `PASS \| §13: keys AUTH001_N`; nhưng runtime prototype (`views/auth/index.vue`, `auth.vm.ts`) dùng **`AUTH_N`** (`AUTH_1`…`AUTH_10`) — `grep -c AUTH001_ views/auth/*.ts` = 0. §36B đang **tự chứng nhận sai** (cùng lớp lỗi như UX-CFN003-03) | HIGH | `grep -oE "t\('AUTH[0-9]*" views/auth/index.vue` → `AUTH_1`…`AUTH_9`; `SPEC.md §13` + `§11` row 12; validator warn "singleton group AUTH001 → expected prefix 'AUTH001_'" (2026-11-07) | Chọn 1 SoT: (a) đổi runtime → `AUTH001_N` theo SPEC, **hoặc** (b) cập nhật SPEC bundle theo convention runtime. Không sửa 2 nơi cùng lúc | OPEN | — | P9 (+ design owner chốt SoT) |
| UX-AUTH001-02 | AUTH001 | Authentication | View structure (flat) | View duy nhất của ctx AUTH nằm **phẳng** `views/auth/index.vue` + `auth.vm.ts` — không theo convention `{CTX}/{NNN}/{sec}/` (`views/{ctx}/{nnn}/a/`) như 86 màn còn lại. Ngoài ra đây là 1 trong 4 view **bypass `ScreenTemplate.vue`** (cùng `acc/003`, `dat/007`, `pfl/002/b`) | MED | `ls views/auth/` = `index.vue`, `auth.vm.ts`; 87 view khác đều theo `{ctx}/{nnn}/{a}` | Move → `views/auth/001/a/` + dùng ScreenTemplate; cần cập nhật router (`/login`) + SPEC §3 deep-link | OPEN | — | P9 |
| UX-CFN003-01 | CFN003 | CFO Project Appraisal | **Screen identity (structural)** | **3 nguồn trên disk khai 3 màn khác nhau:** SPEC §1/§2 + `domain/design.md` = NPV/IRR/Payback appraisal (design SoT); `domain/service/` = `ALGO-001_get-leverage-ratios` + `ALGO-002_get-solvency-assessment`; prototype + tests = **cash-flow analysis** ("CFN-003 — Phân tích Dòng tiền", inflow/outflow/net KPI) — grep `npv\|irr\|payback\|leverage\|solvency` trong 4 file prototype = **0 hit**. Không có identity chung → màn không review được, không promote được. Đây là instance cụ thể của **M-13** | **CRITICAL** | 4 nguồn disk đọc trực tiếp 2026-11-06; `SPEC.md L17/L57`, `domain/design.md L6/57`, `ls domain/service`, `cfn003.vm.ts L6`, `index.vue` render KPI cash-flow | **P5:** chốt 1 identity (theo SPEC+design = NPV/IRR) → re-derive service (leverage → NPV `EvaluateCommand→EvaluateResult`) **và** rebuild prototype (NPV eval form) **hoặc** tách cash-flow thành màn riêng. Domain/arch sign-off (DECISIONS.md M-06 caveat: authority SPEC-vs-ALGO) | OPEN | — | P5 (+ domain sign-off) |
| UX-CFN003-03 | CFN003 | CFO Project Appraisal | §11 §36B checklist (false PASS) | §36B row 7 "PASS §4.4 Slot Sheet" + row 8 "PASS §4.5 Binding Sheet" nhưng **CFN/003 SPEC chỉ có §4.1/§4.2/§4.3** — 2 mục không tồn tại. Row 11 "PASS §13: 40 keys `CFN003_N`" nhưng runtime prototype dùng **semantic keys, 0 `CFN003_`**. Validator chỉ check row count, không check sự tồn tại → checklist tự chứng nhận sai | HIGH | `SPEC.md` grep `^### 4\.[0-9]` → 4.1/4.2/4.3 only; `grep -c CFN003_ cfn003.vm.ts` = 0 | Thêm §4.4 Slot Sheet + §4.5 Binding Sheet thật; sửa §36B row 11 theo i18n convention thật; cân nhắc validator check target tồn tại | OPEN | — | P9 (sau UX-CFN003-01) |
| UX-APA001-01 | APA001 | Accounts Receivable Analysis | Z-CMD button "Lọc quá hạn" (`filterOverdue`) | **Fake interaction có tác động ngược**: `filterOverdue()` set `bucketFilter = ''` = **hiển thị TẤT CẢ** bucket (bao gồm CURRENT/trong hạn). Nút mang tên "lọc quá hạn" nhưng ra kết quả *ngược lại* — trả về cả phần không quá hạn. Domain **BR-010** yêu cầu "Lọc quá hạn" = multi-select 4 bucket PD* (PD1_30/PD31_60/PD61_90/PD90P), bỏ CURRENT | HIGH | `apa001.vm.ts` (`filterOverdue` → `bucketFilter.value = ''`); domain `design.md §6.1` BR-010; `§6.1.4` chip filter chỉ single-select (mâu thuẫn BR-010 multi-select) | Sửa `filterOverdue` → set filter = 4 PD* buckets; hoặc đổi chip sang multi-select theo BR-010 | OPEN | — | P9 |
| UX-ANL001-01 | ANL001 | Portfolio Analytics | Tab "Cân bằng lại" (rebalance) + CTA `rebalanceCtaBtn` | Tab "Cân bằng lại" là **stub 2 dòng text** (`t('ANL001_40')` + `t('ANL001_53')`), **không** có `rebalanceSummary` (drift summary) và **không** có CTA → ANL-002. SPEC §4.4 khai slot `rebalanceSummary` + `rebalanceCtaBtn` (điều kiện Σ\|drift\|>10%); mock drift = 20.6% (>10%) nên CTA **phải** hiện. VM có `onRebalanceCTA()` nhưng **không element nào bind** (orphan) | HIGH | `index.vue L202-208` (tab stub), `grep onRebalanceCTA` = chỉ ở VM; `SPEC §4.4` slots; `allocations` mock Σ\|drift\| = 5.3+0+5+2.5+2+0.8+5 = 20.6 | Render `RebalanceVM.driftSummary` (ALGO-ANL-004) + CTA "↺ Rebalance → ANL-002" khi Σ\|drift\|>10%; bind `onRebalanceCTA` → navigate ANL-002 | OPEN | — | P9 |
| UX-ANL001-02 | ANL001 | Portfolio Analytics | Period buttons (1W…ALL) | `changePeriod(period)` chỉ set `currentPeriod` + **toast**; **không re-derive data**. `performanceChartOption` (index.vue) tính từ `performanceData` (mock tĩnh, không đọc `currentPeriod`) → **bấm 3M cho ra đúng biểu đồ của 1Y**. SPEC §6 khai `periodChange` → "Reload chart" | HIGH | `cfn...` n/a; `anl001.vm.ts changePeriod` (chỉ set + toast); `index.vue L260` `performanceChartOption` không đọc `currentPeriod`; SPEC §6 row `periodChange` | Re-derive series theo `currentPeriod` (slice MOCK_PERFORMANCE theo kỳ) hoặc gọi API `GET /api/analytics/performance?period=` (P7) | OPEN | — | P9 |
| UX-CFN003-02 | CFN003 | CFO Project Appraisal | §4.3 Wireframe header | Wireframe ghi `FULL SCREEN (SDL-B / T2 …)` trong khi §4.1 Pattern Decision + §36B row 4 ghi **SDL-G / T2** → mâu thuẫn nội bộ SPEC (copy-paste residue). Đã sửa header → `SDL-G` trong WP6; pattern SDL-G là đúng (form nhập giả định → 1 kết luận) | MEDIUM | `SPEC.md` L69 vs L57 vs §36B row 4 | ✅ Đã sửa WP6 2026-11-06 (header → SDL-G); giữ §4.1 làm SoT | FIXED | `SPEC.md L69` = `SDL-G / T2` | P9 (WP6 closed) |
| UX-ANL001-03 | ANL001 | Portfolio Analytics | Z-CMD button "Xuất Excel" (`onExport`) | **Fake**: chỉ `showToastMsg(t('ANL001_5') — t('ANL001_53'))` (placeholder). SPEC §6 khai Success = "File downloaded". Không có file nào được tạo | MEDIUM | `anl001.vm.ts onExport`; SPEC §6 row `export` | Implement export CSV theo view hiện tại (như APA001 `exportExcel` — mẫu tham chiếu trong cùng pilot) | OPEN | — | P9 |
| UX-ANL001-04 | ANL001 | Portfolio Analytics | Allocation table — màu drift | Drift tô theo **sign**: `drift>0` → `text-success` (xanh), `drift<0` → `text-danger` (đỏ). Drift là **độ lệch khỏi target**, không phải good/bad — màu xanh gợi "tốt" cho under-allocation (thiếu vị thế) là **mispresent financial meaning**. SPEC §4.3 yêu cầu 🟡 khi drift > threshold (ANL-002 trigger) — threshold highlight **thiếu** | MEDIUM | `index.vue` allocation row `:class="a.drift > 0 ? 'text-success' : ..."`; SPEC §4.3 wireframe `🟡 = Drift > threshold` | Vàng (amber) khi \|drift\|>threshold; xanh/đỏ chỉ cho **direction** (over/under), kèm icon đọc được không phụ thuộc màu | OPEN | — | P9 |
| UX-CFN003-04 | CFN003 | CFO Project Appraisal | i18n convention | SPEC §13 + `i18n/vi.json|en.json` dùng prefix `CFN003_N` (40 keys, nhãn NPV/IRR); **runtime prototype** dùng semantic keys (`inflow`, `operating`, `screenName`…) — `grep -c CFN003_` = 0. SPEC và runtime không dùng chung key space | MEDIUM | `cfn003.vm.ts L5-46`; `SPEC.md §13`; `i18n/vi.json` | P7: align runtime → `CFN003_N` (SPEC = i18n SoT) hoặc cập nhật SPEC bundle theo convention runtime — chọn 1 SoT, không 2 | OPEN | — | P7/P9 |
| UX-APA001-02 | APA001 | Accounts Receivable Analysis | 3 nav buttons + help | 3 nút chỉ fire **toast** (info/success), không navigate: "Mở nguồn dữ liệu" (→DATA-04), "→ CF-02 thu", "? DSO" (giải thích). SPEC §6 khai 3 action này là điều hướng tới màn khác → hiện tại là **fake affordance**, người dùng tưởng đã sang màn | MEDIUM | `apa001.vm.ts` (showToast cho 3 action); SPEC §6 | Wire deep-link thật (router push) hoặc đổi label thành hành động đúng (popover giải thích DSO) | OPEN | — | P9 |
| UX-APA001-03 | APA001 | Accounts Receivable Analysis | Freshness / STALE state | SPEC §9 + domain §7 khai **`STALE`** là screen state (snapshot > 2 ngày làm việc); runtime `screenState` **không có** `STALE`, freshness là ref riêng `dataFreshness` **hardcoded `'FRESH'`** → người dùng không bao giờ biết dữ liệu cũ. SPEC ↔ runtime divergent | LOW | `apa001.vm.ts` (`screenState` union không có STALE; `dataFreshness` = mock FRESH); SPEC §9; domain `design.md §7` | Reconcile: hoặc đưa STALE vào `screenState`, hoặc bỏ STALE khỏi SPEC §9 + domain §7 và mô tả freshness như dimension (không phải state) | OPEN | — | P9 |
| UX-ANL001-05 | ANL001 | Portfolio Analytics | Holdings table — cột Trend | SPEC §4.3 có cột **Trend** (↗ positive day · ↘ negative day · → flat, \|Δ\|<0.1%) và §7 khai `HoldingRowVM.trend: number[]`; prototype **không render** cột này (bảng chỉ có Mã/Tên/Ngành/%Tỷ trọng/Giá trị/Lãi-Lỗ) | LOW | `index.vue` holdings `<thead>` 6 cột; SPEC §4.3 wireframe holdings 7 cột; SPEC §7 `trend` | Thêm cột trend (arrow hoặc sparkline) — dữ liệu `trend` đã có trong DTO | OPEN | — | P9 |
| UX-ANL001-06 | ANL001 | Portfolio Analytics | KPI Alpha — color tier | SPEC §4.3 quy định **3 tier**: Alpha < 0 = 🔴 · 0–1% = 🟡 · > 1% = 🟢. Runtime `alphaClass` chỉ **2 tier** (`>=0` → positive/green, `<0` → negative/red) → thiếu amber tier, giá trị 0–1% bị tô xanh | LOW | `anl001.vm.ts alphaClass` (2 nhánh); SPEC §4.3 behavior annotations | Thêm tier amber cho 0 < α ≤ 1% | OPEN | — | P9 |
| UX-ANL001-07 | ANL001 | Portfolio Analytics | Provenance / as-of | SPEC §7 DTO có `calculatedAt`; §8.1 yêu cầu Error giữ "last successful data"; prototype **không hiển thị** thời điểm cập nhật / nguồn dữ liệu → không truy vết được số liệu | LOW | `grep calculatedAt` trong prototype = 0; SPEC §7 `calculatedAt`; SPEC §8.1 | Thêm nhãn "Cập nhật lúc HH:MM · nguồn: …" ở KPI strip hoặc tab bar | OPEN | — | P9 |
| UX-ANL001-08 | ANL001 | Portfolio Analytics | Tab a11y — keyboard | Tab strip dùng `role="tablist"/"tab"/"tabpanel"` + `aria-selected` (đúng vai trò) nhưng **không** có xử lý phím mũi tên (←/→) để chuyển tab theo WAI-ARIA Authoring Practices, và không có `tabindex` roving. Bàn phím không dùng được tab bar | LOW | `index.vue` tab buttons (`role="tab"`, `aria-selected`, không có `@keydown`) | Thêm roving tabindex + handler ←/→/Home/End theo WAI-ARIA APG | OPEN | — | P9 |
| UX-APA001-04 | APA001 | Accounts Receivable Analysis | Pagination / data scale | SPEC §4.3 nói grid "scroll ngang nếu >20 cột" nhưng **không** định nghĩa pagination/virtualization; AR thực tế có hàng nghìn invoice → không có quy tắc scale (khác ACC005 có pagination thật) | LOW | SPEC §4.3; `apa001.vm.ts` không có page/pageSize | Thêm pagination (mẫu ACC005) hoặc virtual scroll + quy tắc "giữ context dòng hiện tại khi đổi trang" | OPEN | — | P9 |
| UX-CFN003-05 | CFN003 | CFO Project Appraisal | §9 State Machine vs prototype | SPEC §9 khai **11 state** NPV-specific (INITIAL/LOADING/LOADED/**NO_WACC**/**EVALUATING**/**EVALUATED**/**IRR_ERROR**/**SAVING**/**SAVED**/**COMPARING**/ERROR). Prototype chỉ có `INITIAL→LOADING→LOADED` (3) — thiếu hết state NPV (NO_WACC, IRR_ERROR, COMPARING…) | MEDIUM | `SPEC.md §9` (mermaid, 11 state); `cfn003.vm.ts L52` (`screenState` 3 giá trị); test "INITIAL->LOADING->LOADED" | Implement state machine SPEC §9 khi rebuild prototype theo identity đã chốt (UX-CFN003-01) | OPEN (blocked by UX-CFN003-01) | — | P9 (sau P5) |

**Status vocabulary:** `OPEN` · `IN_PROGRESS` · `FIXED` · `ACCEPTED` (rủi ro được chấp nhận có lý do) · `WONT_FIX` (kèm lý do) · `DEFERRED` (kèm Phase đích).

## B. Closed findings (audit trail — không xoá)

| ID | Screen ID | Severity | Description | Resolution | Closed date | Evidence |
|---|---|---|---|---|---|---|
| | | | | | | |

---

## C. Cross-screen findings

> Vấn đề thuộc về **nhiều màn** hoặc về **Design System** — không nhân bản vào từng màn.

| ID | Scope | Component / Area | Description | Severity | Basis | Proposed improvement | Status | Evidence after fix |
|---|---|---|---|---|---|---|---|---|
| | | | | | | | | | |

---

## D. Unreviewed screens (triage queue)

> Một màn chưa có review record **không phải** là màn có vấn đề — nó là màn **chưa được
> review**. Không màn nào được thừa hưởng verdict mà nó chưa kiếm được.
> Ở đây chỉ liệt kê màn đã đến điểm phải review (bị đụng trong P9, hoặc được đề xuất
> promotion) mà chưa có record.

| Screen ID | Domain | Touched by | Promotion candidate? | Review scheduled in | Notes |
|---|---|---|---|---|---|
| ~~APA001~~ | Accounts Receivable Analysis | WP6 pilot | no (filter defect) | **2026-11-06 DONE** (review/screens/APA001.md) | re-triaged after UX-APA001-01..04 resolved |
| ~~ANL001~~ | Portfolio Analytics | WP6 pilot | no (stub + fake period) | **2026-11-06 DONE** (review/screens/ANL001.md) | re-triaged after UX-ANL001-01..08 resolved |
| ~~ACC005~~ | Cash Flow Description Codes | WP6 pilot | **yes (KEEP, clean)** | **2026-11-06 DONE** (review/screens/ACC005.md) | 0 findings — benchmark "clean CRUD" |
| ~~CFN003~~ | CFO Project Appraisal | WP6 pilot + M-06 re-scope | no (blocked) | **2026-11-06 DONE** (review/screens/CFN003.md) | **blocked on P5** (structural identity, UX-CFN003-01) |

---

## E. Summary

| Metric | Count |
|---|---|
| Screens with a review record | **4 / 87** (WP6 pilot: APA001, ANL001, ACC005, CFN003) |
| Screens reviewed & accepted | **1** (ACC005 — clean, 0 findings) |
| Screens reviewed & rejected | **1** (CFN003 — structural, blocked on P5) |
| Screens reviewed & conditional | **2** (APA001, ANL001 — open HIGH ×3) |
| Open CRITICAL | **1** (UX-CFN003-01) |
| Open HIGH | **5** (UX-CFN003-03, UX-APA001-01, UX-ANL001-01, UX-ANL001-02, **UX-AUTH001-01**) |
| Open MEDIUM | **7** (CFN003-02/04/05, ANL001-03/04, APA001-02, **UX-AUTH001-02**) — *CFN003-02 fixed, net 6 open* |
| Open LOW | **6** (APA001-03/04, ANL001-05/06/07/08) |
| Cross-screen findings open | **1** (M-13 ALGO↔SPEC↔prototype mismatch — instance: UX-CFN003-01; cross-link MISMATCH_REGISTER) |

---

## F. Change log

| Date | Change | By |
|---|---|---|
| | Register created (WP3) | Claude Code |
| 2026-11-06 | WP6 — fix naming: record filename `{CTX}-{NNN}.md` → `{SCREEN_ID}.md` (canonical i18n prefix, `resolve_screen_layout`); bảng mapping `review/screens/SCREEN_ID_MAP.md` (87 unique, 0 collision); finding ID `UX-{SCREEN_ID}-{seq}` | Claude Code |
| 2026-11-06 | WP6 — 4 pilot review records (APA001, ANL001, ACC005, CFN003) + `§4.8 IA Review`/`§4.9 Financial UX Fit` vào 4 SPEC (validator PASS, strict-review PASS); **17 findings** logged (1 CRITICAL · 4 HIGH · 6 MEDIUM [CFN003-02 fixed] · 6 LOW); ACC005 = clean benchmark (0 findings, ACCEPT); CFN003 REJECT (structural, blocked P5); 5 decision gates CLOSED tại `audit/DECISIONS.md` (M-02/M-03/M-06/M-07+D-01+D-04) + new `M-13` (ALGO↔SPEC↔prototype mismatch) | Claude Code |
| 2026-11-07 | **Registry resync** — M-02 DELETE executed (SYS/107 xoá ở MATRIX + LAYOUT + REGISTRY; caveat legacy-numbering resolve qua `git log -p -S "SYS/107"` → commit `63fc4edd` bulk, không phải transcription legacy) · M-03 REGISTER executed (AUTH = context 18; row `AUTH\001` ở MATRIX, row AUTH-001 ở LAYOUT) · registry đồng bộ disk truth: **72 group / 87 SPEC** (thêm AUTH\001 + DAT\007/200/201/202; bỏ SYS\107) · validator chạy thật: **82/87 PASS · 5 FAIL** (= 5 màn vừa đăng ký, khớp baseline WP5) · **+2 findings** (UX-AUTH001-01 HIGH i18n prefix, UX-AUTH001-02 MEDIUM view flat) → tổng **19 findings** | Claude Code |
