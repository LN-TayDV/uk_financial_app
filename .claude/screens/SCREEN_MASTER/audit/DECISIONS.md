# DECISIONS — 5 decision gates (M-06 · D-01/D-04 · M-02 · M-03)

> **SoT cho quyết định 5 gate** chặn P4 (screen re-arch). Lập **2026-11-06** (WP6) theo
> chỉ thị user "chốt 5 gate cùng với pilot". Mỗi quyết định: **rationale từ evidence
> trên disk** (không phải phán đoán) + **owner** + **hành động tiếp**. P4 được phép dựa
> trên file này; gate nào còn caveat thì P4 **không tự xử** phần caveat.
>
> **Trạng thái:** CLOSED-on-evidence (quyết định được ghi, ratification cuối cùng vẫn
> thuộc user ở từng milestone). Không sửa `uk.fn`/production.
>
> **Evidence source:** `MISMATCH_REGISTER.md` · `DUPLICATE_OVERLAP_REGISTER.md` ·
> `SCREEN_DISPOSITION_MATRIX.md` · `DOMAIN_REVALIDATION.md` · + cross-check SPEC/ALGO/
> i18n/`uk.core` do WP6 review agent đọc trực tiếp 2026-11-06.

---

## Tổng quan

| Gate | Quyết định | Rationale (1 dòng) | Owner | Blocker còn lại? |
|---|---|---|---|---|
| **M-02** SYS/107 | **DELETE** (registry resync) | 0 SPEC, 0 view, 0 ALGO, 0 flag-service runtime; 6 màn SYS hiện tại phủ đầy config scope | P4/P9 registry resync task | Có — **legacy-numbering caveat** (xem dưới) |
| **M-03** AUTH/001 | **REGISTER + PROVISION** | runtime `/api/v1/auth` thật (4 route), prototype login view thật, là entry-screen | P4/P9 (register) + P9 (provision domain) | Có — 2 caveat (i18n prefix, §12 exemption) |
| **M-06** CFN 4-in-1 | **RE-SCOPE (không split 4-layout)** | Premise "all SDL-B/T2" đã stale — CFN/003 là SDL-G; deeper defect = ALGO↔SPEC mismatch chưa register | P5 (re-derive ALGO↔SPEC) trước P4 layout | Có — 2 caveat (CFN001 ownership, SPEC-vs-ALGO authority) |
| **D-01** metric SoT (cash) | **CAS/001 = owner cash metrics** | 3 nguồn độc lập converge về CAS (catalog-traceable, domain-named service, 3 audit artifacts) | P4/P5 (dedup change record) | Có — `safetyThreshold` owner là business call |
| **D-04** formula-config SoT | **FRM = owner formula-config; D-04 pair re-scoped** | FRM/101 §1 = variable definitions (registry owner); CFN/102 hiện là Covenant, không phải "valuation assumptions" | P5 (CFN↔FRM WACC surface) | Có — CFN/102 SPEC/ALGO contradiction |

---

## M-02 — SYS/107 (phantom) → **DELETE**

**Decision:** Xoá MATRIX row 59 + LAYOUT_INVENTORY L128 + REGISTRY range `SYS-101~107` → `SYS-101~106`. Không re-provision.

**Rationale (evidence trên disk):**
- `ls .claude/screens/SYS/` = 101–106, **không có** `107/` directory; không có `SYS/107/a/SPEC.md`.
- `ls prototype/src/views/sys/` = 101–106, **không có** 107.
- **0 feature-flag capability trong runtime:** grep `feature.flag|featureFlag|feature_flag` over `uk.fn`/`uk.core` (excl. `.venv`) = 0 hits. `fml.ws.syssettings` = **6 GET/PUT resources / 12 routes** (enterprise, tax, coa-defaults, rbac, period, locale) — không có flag resource.
- 6 màn SYS hiện tại phủ đầy config scope: 101 identity + BCTC mode, 102 tax rate, 103 default liquidity account, 104 RBAC matrix, 105 period, 106 display policy (locale/date/number/currency). "Feature Flags" không fill gap nào.

**Caveat (P4 **không tự xử**):**
- ⚠️ **Legacy-numbering offset.** Cây legacy (`prototype/info/FEATURE_TREE.md` L170) có `SYS107A — Language & Formats` — đúng chủ đề **SYS/106** đang đóng (SPEC §1: "chính sách hiển thị dùng chung: mã địa phương, ngôn ngữ, định dạng ngày…"). Nghĩa là **legacy SYS107 ≈ current SYS106**. Nếu MATRIX row 59 ("Feature Flags") được auth từ cây legacy, thì "Feature Flags" là **mis-transcription** và resync phải **map legacy SYS107 → SYS/106**, không chỉ xoá row.
- → **Origin của MATRIX row 59 chưa verify** (WP6 không mở git history cho row này). P4 trước khi xoá: `git log -p -- .claude/screens/SCREEN_MASTER/MATRIX.md` (region row 59) để confirm row xuất phát từ đâu.

**Owner / next:** P4 registry resync task (small). Ghi decision + caveat vào task.

---

## M-03 — AUTH/001 (unregistered) → **REGISTER + PROVISION**

**Decision:** Thêm AUTH làm **18th context** vào REGISTRY + MATRIX (68→69 group row), và provision `domain/`, `entity/`, `i18n/`, HTML mock + move `views/auth/` → `views/auth/001/a`.

**Rationale (evidence trên disk):**
- **Real auth API:** `uk.core/accounts/api.py` — `@router.post("/login")` (L31), `@router.get("/me")` (L50), `@router.post("/logout")` (L69), `@router.post("/token")` (L75), mounted `/api/v1/auth` (`config/api.py` L76). **4 route**.
- **Real prototype view:** `views/auth/index.vue` (flat naming — vi phạm convention, đã flagged) + router `/login` (`requiresAuth:false`) + `store/auth.ts`. Là **entry-screen** của app (unauthenticated).
- SPEC có đủ 14 section, state machine 4 state thật (INITIAL/LOADING/LOADED/ERROR).
- Register + provision được **hỗ trợ mạnh ở phía API** — registration rẻ và evidence-backed.

**Caveat (P9 provision **không tự xử** — ghi thành findings):**
- ⚠️ **i18n prefix mismatch (defect thật).** SPEC §13 khai `AUTH001_N`; prototype view dùng `AUTH_N` (index.vue L6/8/14/16/21/23). SPEC §36B row 12 claim `PASS | §13: keys AUTH001_N` nhưng view shipped **vi phạm** → một trong hai sai, chỉ design owner chốt được. Ghi finding `UX-AUTH001-01` khi P9 review.
- ⚠️ **§36B row 11 (§12 Damodaran BC Mapping) = PLACEHOLDER**, rationale "auth không có BC". **Có legit không** để một auth screen được exempt §12 là **governance ruling, không phải disk fact** → user/domain team quyết định.
- SPEC tự khai `Placeholder SPEC` (L13) + §36A chỉ 5 rows (<10, `NEEDS_DOMAIN_REVIEW`) → **provision UI (domain model) blocked on domain-team decision**; disk không cho đủ. Registration (rẻ, evidence-backed) đi trước; provisioning (domain) chờ.

**Owner / next:** P4 register; P9 provision domain + i18n fix + §36B caveat.

---

## M-06 — CFN/001–004 "4 analyses in 1 layout" → **RE-SCOPE, không split 4-layout**

**Decision:** **KHÔNG** split 4-layout ngay. Register row cần **re-scope**: (a) premise stale; (b) defect lớn hơn layout là **ALGO↔SPEC mismatch chưa register**. P5 re-derive ALGO↔SPEC trước khi P4 quyết layout.

**Rationale (evidence trên disk — WP6 cross-check):**
- **Premise stale:** register nói "all 4 SDL-B/T2 — same layout". Nhưng SPEC on disk: **CFN/001/002/004 = SDL-B/T2, CFN/003 = SDL-G/T2** (form → verdict). `LAYOUT_INVENTORY.md §6.1-3` "all use SDL-B/T2" cũng **stale** so với CFN/003 SPEC.
  → **Không có "1 layout" nào để split** — 4 màn đã ở **2 pattern** rồi, và CFN/003 là outlier (form-in/verdict-out, khác filter-in/multi-result-out).
- **Deeper defect (chưa register — severity hơn layout):** mỗi màn CFN **ship ALGO services tính phân tích KHÁC với SPEC nó khai**:
  - CFN/001 (DuPont screen) → ALGO `calculate-WACC/FCFF/EVA/terminal-value` (SPEC §4.7 tự defer WACC → CFN-101).
  - CFN/002 (Z-Score screen) → ALGO `get-profitability-analysis` / `get-margin-trend`.
  - CFN/003 (NPV/IRR screen) → ALGO `get-leverage-ratios` / `get-solvency-assessment`.
  - CFN/004 (WC/APV screen) → ALGO `get-growth-metrics` / `get-cagr-calculation`.
  - + CFN/102 (Covenant screen) → ALGO `calculate-fcff-sensitivity` / `calculate-dcf-valuation` (mâu thuẫn nội bộ SPEC/ALGO).
  → Split layout **sẽ chỉ di chuyển 4 data-contract sai** vào 4 layout mới. **Không thể split trước khi P5 re-derive ALGO↔SPEC.**
- **Điều evidence HỖ TRỢ (decision context đúng):** 4 màn phục vụ 4 decision context khác nhau (CFN/001 explain ROE drivers qua dải kỳ; CFN/002 detect solvency deterioration; CFN/003 decide 1 investment project; CFN/004 stress-test strategy). CFN/003 vs các màn khác = case mạnh nhất (form/verdict ≠ filter/multi-result).

**Caveat (P5 **không tự xử**):**
- ⚠️ **Authority SPEC-vs-ALGO:** SPEC title được rename mà ALGO lag, hay ALGO đúng mà SPEC title sai? Quyết định này đổi **D-04 real overlap set** ({CFN/101,102,FRM/101,102} vs {CFN/001,101,102,FRM/101}). Cần domain sign-off.
- ⚠️ **CFN/001 ownership:** SPEC = DuPont, ALGO = WACC/FCFF/EVA — màn này phải own phân tích nào là business decision.
- → **Không block P4 từ CFN** (CFN là M-06, riêng): P4 có thể xử các re-arch khác; CFN layout chờ P5 re-derive ALGO↔SPEC + user rule authority.

**Owner / next:** P5 (re-derive ALGO↔SPEC mapping, ghi change record) → rồi P4 mới layout CFN. **CFN003 pilot (WP6) review màn như đang có (SDL-G NPV/IRR) + ghi ALGO↔SPEC mismatch làm finding, không review 1 layout đã bị re-scope.**

---

## D-01 / D-04 — metric / formula-config source of truth

**Quy tắc canonical (SoT):** `s4-investment-architecture/ARCHITECTURE.md` §13 (L820 "Mỗi business concept chỉ được có một Source of Truth") + §14 (L858 "Một metric phải có một định nghĩa canonical" + L846 "Không được có Screen A tính một kiểu / Screen B tính một kiểu"). **Lưu ý:** `.claude/governance/ARCHITECTURE.md` **không tồn tại** — rule nằm trong skill dir; "s4 §13/§14" trỏ ARCHITECTURE.md, không phải SKILL.md.

### D-01 (cash) → **CAS/001 = owner cash-metric definitions**

**Rationale (3 nguồn độc lập converge về CAS):**
1. **Catalog-traceable:** CAS/001 ALGO cite `fn-formula.md BC-7 / BC-14` (có `**Source:**`); ACC/001 ALGO **không có dòng `**Source:**`** (verify: `ACC/001/a/domain/service/*.md` headers chỉ Service/File/Screen) → ACC/001 không catalog-anchored.
2. **Domain-named service:** CAS/001 = `CashFlowService` / `CashPositionService` vs ACC/001 = generic `CashFlowAnalysisService`.
3. **3 audit artifacts converge:** `DUPLICATE_OVERLAP_REGISTER.md` D-01 ("Merge metric SoT into ONE — CAS = cash, ACC = account-balance view"), `MISMATCH_REGISTER.md` M-07 ("P2 supports CAS as cash-metric SoT owner"), `DOMAIN_REVALIDATION.md` L162 ("CAS owns cash metrics").

**Decision:** CAS/001 own mọi cash-metric definitions (inflow/outflow, net, balances, liquidity ratios, export). ACC/001 giữ **chỉ** movement drill-down + breach view (`safetyThreshold`/`breachDate` = *risk overlay*, không phải cash metric — được phép ở ACC) và **gọi** definitions của CAS. Merge/renumber = **P4/P5 change record**, không silent.

**Caveat:** `safetyThreshold` (120 tỷ, "constant from LOCKED_V2") owner — cash metric (→CAS) hay risk policy (→ACC)? Evidence nghiêng "risk overlay" nhưng **owner của value threshold là business-policy call** → user quyết.

### D-04 (formula-config) → **FRM = owner formula-config; D-04 pair RE-SCOPED**

**Rationale (evidence trên disk):**
- **FRM/101 §1** = "Định nghĩa biến {DoanhThu}, {LNST}… — dùng trong engine công thức" (services `get-formula-catalog`/`get-formula-history`) → **registry owner, consistent s4 §25 + DOMAIN_REVALIDATION L162–164 ("FRM owns formula-config (§fml.formula)")**.
- **CFN/102 on disk = "Cam kết Tín dụng (Covenant)"** (§1: nhập ngưỡng ICR/Nợ-EBITDA/Current ratio), **KHÔNG CÒN là "valuation assumptions"** như D-04 register viết. → register row D-04 stale.
- `DUPLICATE_OVERLAP_REGISTER.md` D-04 "4 screens all edit WACC/terminal" **KHÔNG HOLD** cho FRM/101 (variable *definitions*, không phải WACC params).
- **Real residual risk:** 3 WACC/assumption surfaces — CFN/001 ALGO-001 (calculate-WACC) · CFN/101 ALGO-001 (calculate-wacc-parameters) · CFN/102 ALGO-002 (DCF) — + CFN/001 ALGO-004 terminal value.

**Decision:** FRM own formula-config + WACC/terminal param catalog; CFN/101 (WACC params), CFN/102 (covenant), CFN/001–004 **reference FRM catalog**, không duplicate. **Nhưng** D-04 pair như đã viết cần **re-scope trước khi decide**: (a) CFN/102 SPEC/ALGO contradiction (covenant screen ship FCFF/DCF ALGO) là **unreported defect**; (b) set duplication thật phụ thuộc authority SPEC-vs-ALGO (M-06 caveat). P5 re-derive CFN↔FRM WACC surface → rồi FRM ownership mới apply đúng.

**Caveat:** CFN/102 là unregistered defect (SPEC=covenant, ALGO=FCFF/DCF) → ghi finding, không tự sửa.

---

## Hiệu ứng lên P4 / P5 / WP6

| Việc | Được mở bởi decision | Chặn bởi caveat |
|---|---|---|
| P4 registry resync (M-02 DELETE, M-03 REGISTER) | M-02, M-03 CLOSED | M-02 legacy-numbering origin (git log); M-03 §12 exemption ruling |
| P4 re-arch (D-01 CAS dedup) | D-01 CLOSED | `safetyThreshold` owner (business call) |
| P5 ALGO↔SPEC re-derive (CFN, M-06) | M-06 RE-SCOPED → P5 | authority SPEC-vs-ALGO + CFN001 ownership (user) |
| P5 CFN↔FRM WACC surface (D-04) | D-04 re-scoped | CFN/102 defect + authority |
| **WP6 pilot (4 màn)** | độc lập với 5 gate (APA001/ANL001/ACC005 gate-independent; CFN003 review as-is + ghi ALGO↔SPEC finding) | CFN003 không review layout đã re-scope |

**Chưa đóng (user / domain team, **không** chặn P4 ngoài CFN):**
- `safetyThreshold` owner (D-01 caveat)
- §12 Damodaran exemption cho AUTH/001 (M-03 caveat)
- Authority SPEC-vs-ALGO + CFN/001 ownership (M-06/D-04 caveat)

---

## P5 — ALGO↔SPEC re-derive (CFN) → **M-13 CLOSED** (WP6 Financial Modeling, 2026-11-12)

SoT ruling cho CFN: **`SPEC.md` + `domain/design.md`** là nguồn sự thật cho identity mỗi màn;
`domain/service/` và prototype re-derive VỀ nó (áp dụng M-06 RE-SCOPE + D-04 FRM owns
formula-config). Chi tiết từng màn, bằng chứng và caveat: **`DECISIONS_AND_LIMITATIONS.md` §1**.

Kết quả: 001 (DuPont giữ; WACC/terminal params → CFN/101 + FRM) · 002 (Z-Score + covenant-metrics)
· 003 (CFP valuation NPV/IRR + versioning) · 004 (WC what-if/APV) · 101 (WACC params + compare) ·
102 (covenant headroom + config). Prototype 003/004/102 re-author trên kernel `@/services/cfnModel`
(ép ràng buộc "input + formula" ngay trong code; `UNRESOLVED`/`NO_RESULT` khi thiếu dữ liệu —
không bao giờ tự bịa giá trị). Register: `MISMATCH_REGISTER.md` M-13 → **CLOSED**.

**Caveat chưa đóng (user / domain team):**
- Authority SPEC-vs-ALGO (SPEC đổi mà ALGO lag, hay ngược lại)
- Ownership CFN/001 (DuPont vs WACC/FCFF/EVA) — hiện giữ DuPont theo SPEC SoT
- `safetyThreshold` owner (D-01 caveat) · §12 Damodaran exemption cho AUTH/001 (M-03 caveat)
- i18n runtime prefix `CFN003_N` · §4.4 Slot Sheet / §4.5 Binding Sheet
- CFN/004 FCFE + APV: **UNRESOLVED by design** (cần BCTC turnover + FCFF forecast mà CFN/004 không sở hữu)
  — hiện hiển thị hint, không bịa số
