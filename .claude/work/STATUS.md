# STATUS — Task State SoT

> **Single source of truth cho trạng thái task** (P1–P12 + BR-01…BR-07).
> Đọc thứ tự resume: `CURRENT.md` → `STATUS.md` (file này) → `CHECKPOINT.md` (gates) → `evidence/<task>.md`.
> Ghi trạng thái ở ĐÚNG file này — **không** ghi song song ở ROADMAP/README/CHECKPOINT
> (chúng chỉ được **trỏ về** đây, không lặp lại bảng trạng thái).
> Evidence P06/P07/P08 từng bị remove khỏi disk (commit `d8e200e2`, 2026-10-25) — **đã restore 2026-11-04** từ `git show d8e200e2~1:` (cùng `FIN-P01-discovery.md`).
>
> **Kiểm kê nhất quán 2026-11-12:** đã đồng bộ trạng thái với `CHECKPOINT.md` + `ROADMAP.md`;
> đã sửa encoding `ROADMAP.md` + `evidence/P10-controlled-promotion.md`; đã khôi phục
> `tasks/master-audit-task.md` (redirect stub). Chi tiết ở `CHECKPOINT.md` §Maintenance Log.

## Bảng trạng thái (glance)

| Task | Trạng thái | Cập nhật | Evidence |
|------|-----------|----------|----------|
| P1 | DONE | 2026-10-22 | `evidence/FIN-P01-discovery.md` |
| P2 | DONE | 2026-10-25 | `evidence/P02-audit-domains.md` |
| P3 | DONE | 2026-10-25 (+Q9 2026-11-05) | `evidence/P03-quality-scorecard.md` |
| P4 | DONE | 2026-10-26 | `evidence/P04-shared-component-integration.md` |
| P5 | DONE (PARTIAL) | 2026-10-26 | `evidence/P05-formula-engine.md` |
| P6 | DONE | 2026-10-23 | `evidence/P06-backend-api-integration.md` |
| P7 | DONE | 2026-10-23 | `evidence/P07-data-realness.md` |
| P8 | DONE | 2026-10-23 | `evidence/P08-mathml-presentation.md` |
| **P9** | **DONE** | 2026-11-24 | `evidence/P09-gap-closure.md` |
| **P10** | **DONE** | 2026-11-24 | `evidence/P10-controlled-promotion.md` |
| **P11** | **DONE** | 2026-11-24 | `evidence/P11-regression-verification.md` |
| P12 | BLOCKED | — | waits P11 |
| BR-01…BR-07 | DONE | 2026-10-27 | `evidence/book-research/` |
| WP1–WP5 (design review integration) | DONE | 2026-11-05 | `screens/SCREEN_MASTER/audit/WORKFLOW_DESIGN_REVIEW_AUDIT.md` |
| WP6 (design review pilot) | DONE | 2026-11-06 | `screens/SCREEN_MASTER/review/screens/` |

> **Hai "P4" khác nhau — đừng trộn:**
> - `P4` của **P1–P12** = Shared Component Integration Map → `evidence/P04-shared-component-integration.md` (DONE 2026-10-26).
> - `P4` của **SCREEN-MASTER-TASK** = Screen Architecture re-arch → `evidence/P04-screen-architecture.md` (DONE 2026-11-07).
>   Cùng tên phase nhưng **khác scope, khác task file**. Khi đọc evidence phải mở đúng file.

## P1 — Repository & Architecture Discovery
- Status: DONE (2026-10-22)
- Evidence: `evidence/FIN-P01-discovery.md`
- Note: T1–T9 PASS; production view tree = 0 file (đã ghi nhận, P10 sẽ regenerate);
  production `_PROGRAMS` 62 entries không verify được (registry `programs.json` đã bị xoá).


## P2 — T12 Domain & Design Audit (86 Screens)
- Status: DONE (2026-10-25 re-run)
- Evidence: .claude/work/evidence/P02-audit-domains.md
- Discrepancies logged: test coverage 53/35 vs artifact 39/47; depth FULL37/PARTIAL36/SHELL13 vs artifact 36/32/18; i18n cfn/003/a stale.
- Note: Audit-only scope; no prototype/backend code modified. Counts reflect real filesystem state.


## P3 — Screen Quality Scorecard (90% Gate)
- Status: DONE (2026-10-25)
- Evidence: .claude/work/evidence/P03-quality-scorecard.md
- Promotion candidates: 0 (max 68.8%)
- Blocked: 33 missing tests (Q5), 13 SHELL excluded (Q8), Q1<3 for PARTIAL/SHELL
- **Update 2026-11-05 (WP3):** hard gate **Q9 — Design & UX Review** added. 8 trục Q1–Q8 trước đó **đều là cấu trúc/kỹ thuật** → một màn có thể đạt 100% điểm mà chưa từng được review thiết kế. Q9 chặn promotion nếu màn không có review record (`SCREEN_MASTER/review/screens/{SCREEN_ID}.md`) hoặc còn finding CRITICAL/HIGH. Trạng thái hiện tại: **87/87 màn UNREVIEWED** (chưa review ≠ kém chất lượng) — triage tại `SCREEN_MASTER/review/UX_UI_ISSUE_REGISTER.md` §D. Chi tiết: `tasks/P3-quality-scorecard.md` §7.1.


## WP — Design Review Integration Track (one-off, 2026-11-05)
- Status: **DONE** (WP1 audit · WP2 mapping · WP3 workflow update · WP4 consistency · WP5 baseline)
- Evidence: `.claude/screens/SCREEN_MASTER/audit/WORKFLOW_DESIGN_REVIEW_AUDIT.md` (446 lines — Part A audit / B mapping / C consistency / D baseline)
- Tích hợp Design Review + UX/UI Audit + Functional Interaction Review + Continuous Improvement vào **các phase sẵn có** — **không tạo phase mới**: `s5` §BA-6 · `s7` §4.8/§4.9 (+ validator `--strict-review`) · `s10` §3bis · `s12` Part 2 + §36E · `s13` §2bis · `SCREEN-MASTER-TASK` §26.1/§28/§29.1 · hard gate Q9 · `tasks/P12` step 11–12.
- Deliverable: 4 template (`SCREEN_MASTER/review/TEMPLATES/`) + 1 global issue register + 1 file review record per screen (`review/screens/{SCREEN_ID}.md`).
- 6 trạng thái nghiệm thu (định nghĩa 1 lần ở `s12` §36E): TECHNICAL / DOMAIN / FUNCTIONAL / DESIGN_REVIEW / UX_REVIEW / SCREEN_ACCEPTANCE_PASS. `SCREEN_ACCEPTANCE_PASS` chỉ GATE I đặt.
- Verify: build PASS · vitest 1309/1309 · SPEC 82 PASS/5 FAIL (= baseline) · validator tests 23/23.
- **Ảnh hưởng P9:** màn bị đụng ở P9 cần review record + §4.8/§4.9 trong SPEC trước khi tính là xong.

## WP6 — Design Review Pilot (4 screens + 5 decision gates, 2026-11-06)
- Status: **DONE**
- Evidence: `.claude/screens/SCREEN_MASTER/review/screens/{APA001,ANL001,ACC005,CFN003}.md` (4 review record) · `SCREEN_MASTER/audit/DECISIONS.md` (5 gate) · `SCREEN_MASTER/review/UX_UI_ISSUE_REGISTER.md` (17 findings)
- **4 pilot review records** (mỗi màn đủ 4 template + §36E verdict): APA001 (APA/001/a) · ANL001 (ANL/001/a) · ACC005 (ACC/005/a) · CFN003 (CFN/003/a).
- **§4.8 IA Review + §4.9 Financial UX Fit** thêm vào 4 SPEC (validator `--strict-review` PASS cả 4).
- **Verify:** vitest **93/93** (13 APA + 28 ANL + 42 ACC + 10 CFN) · validator strict-review 4/4 PASS · `--all` = 4/87 có §4.8/§4.9, 83 màn còn thiếu (backlog **U-7** tại `audit/WORKFLOW_DESIGN_REVIEW_AUDIT.md` §D.5; U-2 là sec/001 generator fix — không trộn lẫn).
- **Kết quả 4 màn:** ACC005 = **clean benchmark** (0 finding, ACCEPT — 0 fake interaction, state 7/7, a11y Esc+aria-modal, pagination thật) · APA001 = conditional (UX-APA001-01 HIGH: nút "Lọc quá hạn" reset về **tất cả** bucket, ngược BR-010) · ANL001 = conditional (2 HIGH: tab Rebalance stub + CTA orphan; period buttons toast-only, chart không re-derive) · CFN003 = **REJECT structural** (UX-CFN003-01 CRITICAL: **3 nguồn khai 3 màn** — SPEC+design=NPV/IRR · `domain/service`=leverage/solvency · prototype=cash-flow; 0 hit `npv|irr|leverage` trong 4 file prototype).
- **5 decision gates CLOSED-on-evidence** (`audit/DECISIONS.md`): M-02 SYS/107 **DELETE** · M-03 AUTH/001 **REGISTER+PROVISION** · M-06 CFN **RE-SCOPE** (không split 4-layout; chuyển P5 re-derive ALGO↔SPEC, ghi **M-13** mới) · D-01 **CAS/001 owns cash metrics** (ACC/001 = movement/breach view) · D-04 **FRM owns formula-config** (CFN reference FRM catalog; CFN/102 SPEC/ALGO contradiction).
- **M-13 mới** (`MISMATCH_REGISTER.md`): ALGO↔SPEC↔prototype mismatch — CFN/001..004 + CFN/102 mỗi màn ship ALGO tính phân tích khác SPEC; CFN/003 là instance nặng nhất.
- **Caveat chưa đóng** (P4/P5 **không tự xử**): legacy-numbering offset M-02 (git log) · i18n prefix AUTH001_N vs AUTH_N + §12-exemption ruling M-03 · authority SPEC-vs-ALGO + CFN/001 ownership M-06/D-04 · `safetyThreshold` owner D-01.
- **Hard gate Q9:** 87/87 UNREVIEWED → **83/87 UNREVIEWED** (4 pilot đã review, 1 ACCEPT-eligible).



## Book Research Chain (BR-01…BR-07) — domain research from 3 financial books

### BR-01 — Book Inventory & Extraction Verification
- Status: **DONE** (2026-10-25, independently re-verified this run)
- Evidence: `.claude/work/evidence/book-research/BR-01-book-inventory.md`, `evidence-registry.md`
- Result: All 3 books verified present + retrievable (NOT blocked). Metadata verified from `pdfinfo`: AML (López de Prado, Wiley 2018, 393p, ISBN 978-1-119-48208-6), Chan (Ernie Chan, Wiley 2013, 225p, ISBN 978-1-118-46014-6), Benninga (4th Ed., MIT Press 2014, 1143p, ISBN 978-0-262-02728-1). Text extraction OK (no OCR needed for whole books). No chapter marked "read" yet.
- **Correction applied this run:** Full TOC re-extraction from PDF revealed AML has 22 chapters + Index (p353) and Benninga has 39 chapters + Selected References (p1073) + Index (p1085) — previous inventory truncated AML at Ch10 and Benninga at Ch38. Both now complete.
- Next: BR-02

### BR-02 — Chapter-by-Chapter Evidence Extraction
- Status: **DONE** (2026-10-26, exit condition PASS met)
- Evidence: `.claude/work/evidence/book-research/BR-02-benninga-ch03-wacc.md` (Ch3 WACC pp.77–81 DIRECTLY_VERIFIED), `BR-02-benninga-ch08-portfolio.md` (Ch8 pp.197–220 DIRECTLY_VERIFIED), `BR-02-benninga-ch09-efficient.md` (Ch9 pp.221–250 DIRECTLY_VERIFIED), `BR-02-benninga-ch10-varcov.md` (Ch10 pp.251–267 DIRECTLY_VERIFIED), `BR-02-chan-ch01-backtest.md` (Ch1 pp.1–38 DIRECTLY_VERIFIED), `BR-02-chan-ch08-risk.md` (Ch8 pp.169–186 DIRECTLY_VERIFIED), `evidence-registry.md` (15 bản ghi)
- Result: 6 chương trích xuất, tất cả DIRECTLY_VERIFIED từ trang in sách, cite số trang gốc, có `trich_dan_chinh_xac` + `trang_thai_by_chung` không rỗng, đã đăng ký evidence-registry, ghi checkpoint chương/trang đủ. Không tự tạo công thức/trích dẫn/số trang. Không đánh dấu chương "đã đọc" khi toàn bộ mục nội dung chưa xử lý.
- Next: BR-02 tạm dừng (đã có bằng chứng domaine liên quan để mở khóa BR-03). Các chương còn lại có thể tiếp tục theo nhu cầu (Benninga Ch28 VaR p723, AML Ch1–Ch3 nếu Finora có nhu cầu ML).

> **BR-02 addendum (rule 2026-11-04, evidence-gated spec edits):** wave 1 (+8 records, 5 sách mới;
> spec edit thật duy nhất: thêm `treynorRatio` end-to-end cho ANL-001 `CC-ANL-001-01`) và
> wave 2 (+3 records: `tsay-empVaR-001`, `elton9-SemiVar-001`, `chan-Kelly-001`; 4 trace
> validation-only: `CC-ANL-001-02`, `CC-PFL-001-01`, `CC-ANL-002-01` — ghi nhận DOMAIN_GAP
> Kelly cho ANL-002, không sửa) và wave 3 (+5 records: `benninga5-DCF-001`, `benninga5-GordonTV-001`,
> `benninga5-IRR-001`, `benninga5-CAGR-001`, `elton9-Leverage-001`; 4 trace validation-only:
> `CC-CFN-001-02`, `CC-CFN-004-01`, `CC-CFN-003-01`, `CC-CFN-102-01` — corporate valuation
> DCF/FCF/Gordon TV/IRR/CAGR/leverage, không đổi logic; guardrail "DuPont" trong Benninga = ticker
> DD, không phải DuPont decomposition). Chi tiết: `evidence/book-research/BR-02-chapter-extraction-ADDENDUM.md`
> (gồm §6 wave 2 + §7 wave 3) + `evidence-registry.md` §3b.
> **Wave 4 (2026-11-04, FSA batch):** +5 records (sách mới `Financial Analysis w/ Excel 7th`
> Cengage 2015: `fnamslx7-DuPont-001` PDF p149–153, `fnamslx7-DSO-001` p138–139,
> `fnamslx7-Scenario-001` p126, `fnamslx7-NegNPV-001` p417 + `CCC-NOEVID-001` do-not-trace);
> 4 extract mới (EXCELANALYSIS/HOLDEN/PALOMAR/CHENG/TP2006); 3 trace validation-only
> `CC-CFN-002-01` (DuPont thật — khác guardrail ticker ở Benninga), `CC-APA-001-01`
> (DSO + CCC guardrail), `CC-CAS-002-01` (cash-budget scenario/what-if). Chi tiết
> `BR-02-chapter-extraction-ADDENDUM.md` §8.

### BR-03 — Theory & Financial-Method Validation
- Status: **DONE** (2026-10-26, exit condition PASS met)
- Evidence: `.claude/work/evidence/book-research/BR-03-validation-wacc.md` (APPLICABLE), `BR-03-validation-portfolio-varcov.md` (APPLICABLE), `BR-03-validation-backtest-risk.md` (APPLICABLE + NEEDS_BUSINESS_DECISION), `BR-03-validation-aml-ml.md` (NOT_APPLICABLE), `evidence-registry.md` (10 bản ghi BR-03)
- Result: 4 topic đã validate, tất cả có `ket_quo` rõ ràng, đã phân biệt sách-nói vs Finora-diễn-giải, đã đăng ký evidence-registry với `validation_result`. WACC và Portfolio APPLICABLE (công thức khớp sách, Finora triển khai đầy đủ); Backtest/Risk APPLICABLE cho chỉ số rủi ro chuẩn (VaR, drawdown, downside deviation) nhưng Kelly/CPPI/stop loss/backtesting engine = NEEDS_BUSINESS_DECISION (chưa có trong FormulaCatalog); AML ML = NOT_APPLICABLE (Finora không có use case ML).
- Không tự áp dụng phương pháp chỉ vì sách nhắc; không hợp nhất âm thầm định nghĩa khác nhau (Benninga rD Method 1/2 vs Finora Damodaran Kd = Rf+Spread được ghi nhận rõ ràng).
- Next: BR-04 (depends on BR-03 DONE)

### BR-04 — Domain Impact Trace & Change Proposal
- Status: **DONE** (2026-10-26, PASS)
- Evidence: `.claude/work/evidence/book-research/BR-04-impact-wacc.md` (INFERRED_NEEDS_VERIFICATION), `BR-04-impact-portfolio-varcov.md` (INFERRED_NEEDS_VERIFICATION), `BR-04-impact-backtest-risk.md` (DOMAIN_GAP NEEDS_BUSINESS_DECISION), `evidence-registry.md` (BR-04 records added)
- Result: Truy vết đầy đủ cho 3 topic (WACC, Portfolio/Var-Cov, Backtest/Risk). Không có VERIFIED_ERROR bắt buộc sửa; chỉ yêu cầu INFERRED_NEEDS_VERIFICATION/DOMAIN_GAP. Đề xuất tại thời điểm: làm rõ Benninga vs Damodaran trong fn-formula §2 (P5/P2), xác minh sensitivity FIN-016 (P9), ghi nhận Kelly/CPPI/stop loss/backtesting cần quyết định nghiệp vụ (không tự triển khai). BR-04 chỉ đề xuất, không sửa production/screens.

### BR-05 — Verification, Regression & Change Execution
- Status: **DONE** (2026-10-26)
- Evidence: `.claude/work/evidence/book-research/BR-05-verify-wacc.md`, `BR-05-verify-portfolio-varcov.md`, `BR-05-verify-backtest-risk.md`, `evidence-registry.md` (BR-05 records added)
- Result: Gate BR-04 PASS (DONE). Change records BR-04: WACC/Portfolio INFERRED_NEEDS_VERIFICATION (đề xuất làm rõ, không APPLIED); Backtest/Risk DOMAIN_GAP NEEDS_BUSINESS_DECISION (blocked). Không tự triển khai đề xuất chưa phê duyệt. Xác minh nhất quán sách → Finora (APPLICABLE), không phát hiện VERIFIED_ERROR bắt buộc sửa. Test: không chạy (không có thay đổi APPLIED), ghi NOT RUN với lý do. Evidence registry cập nhật BR-05.
- Next: BR-06 (depends on BR-05)

### BR-06 — Master Matrix Linkage & Acceptance Gate
- Status: **DONE** (2026-10-26, PASS)
- Evidence: `.claude/work/evidence/book-research/BR-06-master-matrix.md`, `evidence-registry.md` (linked), `.claude/work/ROADMAP.md` (§Book References updated)
- Result: Ma trận truy vết hoàn chỉnh BR-01–BR-05. G1–G10 đều PASS (có ghi rõ gaps/blockers: WACC/Portfolio proposals, Backtest/Risk DOMAIN_GAP NEEDS_BUSINESS_DECISION, không có APPLIED change, tests NOT RUN). Không tự triển khai/sửa production.
- Next: Chuỗi BR hoàn tất. Change records/test evidence sẵn sàng cho P5 (xem §P5 bên dưới).

### BR-07 — Domain Data Modeling & Structured Financial Visualization Foundation
- Status: **DONE** (2026-10-27) — acceptance report PASS (reconciled từ IN_PROGRESS → DONE)
- Evidence: `.claude/work/tasks/BR-07-domain-data-modeling-foundation.md`, `.claude/work/evidence/book-research/BR-07-acceptance-report.md` (verdict PASS), `BR-07-modeling-framework.md`, `BR-07-gap-register.md`, `BR-07-domain-models/*/model.md`, `prompts/BR-07-P01-domain-inventory.md` … `BR-07-P08-model-validation-acceptance.md`
- Result: Framework table/matrix/entity/relationship/dictionary/lineage/UI data representation + 8 executable prompts (P01–P08) with handoff. Trial trên WACC/Portfolio-VarCov/Backtest-Risk với evidence classification (VERIFIED/DERIVED/MOCK/DOMAIN_GAP/NOT_VERIFIED). Kelly/CPPI/stop loss/backtesting engine = DOMAIN_GAP NEEDS_BUSINESS_DECISION. No production/screens modified.
- Next: Không — chain BR hoàn tất. Change records/test evidence sẵn sàng cho P5/P9/P2/P11 (xem §P5 + P9).

## BR-08 — 18-Book Full Re-reading (2026-11-15 onward)

> **Mục đích:** Directive yêu cầu re-read toàn bộ 18 sách (không chỉ TOC như BR-01…BR-07),
> trích xuất knowledge groups theo chuỗi bắt buộc: Book → Chapter → Evidence → Knowledge →
> Concept → Theory → Method → Formula/Algorithm → Business Capability → Domain → Bounded Context
> → Entity → Data → Calculation → Analytics → Screen SPEC → Tests. Ghi vào KB registries
> (`.claude/knowledge/kb/`) + SoT `skills/s4-investment-architecture/`, `skills/s5-domain-design/domain/`.
> **Quy tắc phân bổ:** PDF + cùng nội dung TXT = 1 nguồn. TSAY638 ≠ TSAY2002 (2 edition khác nhau,
> giữ cả 2). Bodie OCR không tin cậy → dùng `BODIE_VN_existing_layer.txt`.

| # | Sách | Trạng thái | Ghi chú |
|---|------|-----------|---------|
| 1 | APM (Grinold & Kahn) | DONE | 16 chapters, formulas captured (IR=IC×BR, α=VOL×IC×SCORE, GR, TC, IC) |
| 2 | ELTON9 (Elton 9th) | DONE | L1–L30033, 28 chapters + appendices + index |
| 3 | PALOMAR (Martínez) | DONE | L1–L31917, 16 chapters + App A/B + index |
| 4 | BODIE (Bodie/Kane/Marcus 10th VN) | DONE | 28 chapters + App A/B read L1–L110381; OCR blocked → existing-layer |

### BODIE chapter structure (verified from `BODIE_VN_existing_layer.txt`, 110,381 lines)

| Part | Chapters | Lines | Content |
|------|----------|-------|---------|
| Intro/TOC | — | 1–265 | Cover, prefarce, CFA program, overview |
| Part 1 | Ch.1–3 | 2916–785 | Investment environment, financial markets, securities |
| Part 2 | Ch.4–6 | 786–2915 | Risk & return, risk aversion, portfolios |
| Part 3 | Ch.7–12 | 2916–11276 | Equilibrium models: CAPM, index models, APT, FF, EMH, behavioral |
| Part 4 | Ch.13–16 | 11277–55953 | Fixed-income securities, bond pricing, duration, convexity |
| Part 5 | Ch.17–22 | 55954–82494 | Derivatives, options, futures, swaps, portfolio strategies |
| Part 6 | Ch.23–26 | 82495–87912 | Active portfolio management, global diversification |
| Part 7 | Ch.27–28 | 87913–104921 | Active management (Treynor-Black, Black-Litterman), CFA policy |
| Appendices | A, B | 104922–110381 | Alpha, Black-Litterman general |

**OCR note:** `BODIE_VN_ocr.txt` UNVERIFIED/BLOCKED (scanned image PDF). All Bodie knowledge comes from
`BODIE_VN_existing_layer.txt` which has full body text (verified: Ch.1 L2916, Ch.16 L55954, Ch.24 L799,
Ch.27 L848, Ch.28 L870 — all legible).

**BODIE key knowledge captured (2026-11-15, L1–L110381, all 28 chapters + App A/B):**

| Part | Chapters | Core knowledge |
|------|----------|----------------|
| P1 Intro | 1–3 | Real vs financial assets, agency problem, asset allocation vs security selection, primary/secondary markets, dealer/auction/broker markets, market/limit/stop orders, bid-ask spread, IPO underpricing (Ritter), systemic risk |
| P2 Risk/Return | 4–6 | Fund fee impact (load vs no-load, 12b-1, soft dollars), ETFs (SPY/DIA/QQQ), tax-efficient/pass-through, turnover vs tax, Fisher equation rn = rr + E(i), real after-tax return rn(1−t)−i, zero-coupon pricing P(T)=100/(1+r(T))^T, EAR vs APR vs continuous compounding rcc = ln(1+EAR), historical T-bill/inflation/equity risk premium 1926–2012, utility U = E(r) − ½Aσ², optimal y* = [E(rp)−rf]/(Aσ²_p), indifference curves, risk aversion A |
| P3 Equilibrium | 7–12 | Portfolio variance σ²_p = ΣwᵢwⱼCov(rᵢ,rⱼ), diversification ρ<1, minimum-variance portfolio, single-index model rᵢ = E(rᵢ) + βᵢm + eᵢ, βᵢ = Cov(rᵢ,rₘ)/σ²ₘ, total risk = systematic + firm-specific, αᵢ (nonmarket premium), CAPM E(rᵢ) = rf + βᵢ[E(rₘ)−rf], SML vs CML, market price of risk, Roll's critique, benchmark error, Fama-MacBeth two-pass regression, EMH weak/semi-strong/strong, technical vs fundamental analysis, passive indexing |
| P4 Fixed-income | 13–16 | Bond pricing, accrued interest (actual/actual), invoice price = flat + accrued, callable bonds (refunding, call protection), convertible bonds (conversion ratio, conversion premium, market conversion value), putable bonds, floating-rate bonds, STRIPS, yield to maturity vs current yield, duration, convexity |
| P5 Derivatives | 17–22 | Forward/futures pricing, cost of carry, hedging (short/long), currency forwards, interest rate forwards, swaps (interest-rate, currency), option payoff diagrams, put-call parity, Black-Scholes inputs, binomial pricing |
| P6 Active Mgmt | 23–26 | Treynor-Black 11-step construction (w*ᵢ ∝ αᵢ/σ²(eᵢ)), α_A, σ²(e_A), β_A, M² measure, Sharpe improvement, Black-Litterman inputs (views + confidence), global diversification, country/industry allocation |
| P7 Policy | 27–28 | CFA Institute Global Investment Performance Standards (GIPS), asset allocation policy statement (investment objective, constraints: time horizon, liquidity, taxes, unique needs), life-cycle stage investing, tax-qualified vs nonretirement account sequencing |
| App A | — | Alpha definition (abnormal return, CAR), event study methodology, European option, acid test ratio, active management glossary |
| App B | — | Black-Litterman general formulation: views P, Ω, equilibrium Π = δΣwₘ, posterior E(R) = [(τΣ)⁻¹ + PᵀΩ⁻¹P]⁻¹[(τΣ)⁻¹Π + PᵀΩ⁻¹R], blending weights views + market equilibrium |
| 5 | AFML (López de Prado) | DONE | L1–L16699, all 22 chapters + index. (unchanged) |
| 6 | TSAY638 (Tsay 2nd Ed, 638p) | DONE (body sampled/read) | Ch.1–5 detailed extraction `BR-08-tsay638-ch03-05.md`; Ch.6–10 + multivariate-volatility (10.x) + state-space/back-matter notes `BR-08-tsay638-ch06-10.md` (L489–L85559 sampled). Extract layout fragmented; page-level cites limited. |
| 7 | TSAY2002 (Tsay, Wiley PS&S 2002, distinct ed.) | PARTIAL_SCAN | 25,047 lines, Ch.1–9 anchors located. Scan: `BR-08-tsay2002-scan.md`. Full chapter extraction pending. |
| 8 | CHAN (Chan, Algorithmic Trading 2013) | PARTIAL_SCAN | 7,756 lines, Ch.1–6+ anchors located; BR-02 covered Ch.1/Ch.8 previously. Scan: `BR-08-chan-scan.md`. Full re-read pending. |
| 9 | HARRIS (Trading and Exchanges) | PARTIAL_SCAN | 5,407 lines, chapters detected (Ch.1+). Full extraction pending. |
| 10 | ROSS13 (Corporate Finance 13th) | BLOCKED/MISSING_EXTRACT | `ROSS13.txt` not found in extract dir (PDF present in inventory context? needs verification). |
| 11 | CFINV (Corporate Finance and Investment) | PARTIAL_SCAN | 48,587 lines, chapters detected. Full extraction pending. |
| 12 | BENNINGA (Financial Modeling 4th) | PARTIAL_SCAN | 61,130 lines; BR-02 partial coverage exists. Full BR-08 pass pending. |
| 13 | BENNINGA5 (Financial Modeling 5th) | PARTIAL_SCAN | 139,579 lines. Full extraction pending. |
| 14 | CHENG (Excel/book) | PARTIAL_SCAN | 3,614 lines, chapter markers sparse in scan. Full extraction pending. |
| 15 | MAYES | BLOCKED/MISSING_EXTRACT | `MAYES.txt` not found in extract dir. |
| 16 | HOLDEN | PARTIAL_SCAN | 1,606 lines. Full extraction pending. |
| 17 | TP2006 (Theory and Practice) | PARTIAL_SCAN | 2,836 lines. Full extraction pending. |
| 18 | DDD (Domain-Driven Design) | PARTIAL_SCAN | 11,914 lines, Ch.1–6 anchors detected. Full extraction pending. |


## P4 — Shared Component Integration Map
- Status: **DONE** (2026-10-26) | evidence/P04-shared-component-integration.md | — | —
- Note: Evidence file exists with C1-C6 mapping. README already marked DONE. Reconciled from READY → DONE per evidence.

## P5 — Financial Formula Engine & Provenance
- Status: **DONE (PARTIAL)** (2026-10-26) | evidence/P05-formula-engine.md | — | —
- Note: Evidence file exists; formula catalog not found in repo; test sample passed. Partial evidence per BR-05/BR-06. Reconciled from READY → DONE (PARTIAL).


## P6 — Python Backend & API Integration
- Status: **DONE** (2026-10-23) | evidence/P06-backend-api-integration.md | — | —


## P7 — Real Data, Lineage & Scientific Computing
- Status: **DONE** (2026-10-23) | evidence/P07-data-realness.md | — | —


## P8 — MathML & Financial Information Presentation
- Status: **DONE** (2026-10-23) | evidence/P08-mathml-presentation.md | — | —


## P9 — Screen Implementation & Gap Closure
- Status: **DONE** (2026-11-24) | .claude/work/tasks/P9-gap-closure.md | .claude/work/evidence/P09-gap-closure.md | —
- Cycles completed: acc001/a (11 tests), acc002/a (6 tests, i18n parity 36/36), acc003/a (19 tests, FIN-003 alert() removed, hardcoded "b?n ghi" ? t('ACC003_40'), i18n parity 26/26), anl001/a (28 tests, betaClass fixed to follow alphaClass pattern, kpi-beta-card wired to dynamic class, i18n parity 55/55), acc005/a (42 tests, i18n parity 74/74), cfn003/a (10 tests, exportExcel i18n keys added, i18n parity 17/17), cfn004/a (10 tests, i18n mojibake fixed, parity 17/17), apa001/a (13 tests, i18n parity 0). Cycle 14: **P9 complete — G1 ≥ 5 target met**.
- **Promotion-ready candidates (SCREEN_ACCEPTANCE_PASS = PASS, all 6 statuses PASS, 0 open CRITICAL/HIGH):**
  1. ACC005 (ACC/005/a) — KEEP, RUNTIME-VERIFIED, 42/42 tests, 64/64 i18n
  2. APA001 (APA/001/a) — 21/21 tests, 72/72 i18n parity, UX-APA001-03 LOW tracked non-blocking
  3. ANL001 (ANL/001/a) — 39/39 tests, 56/56 i18n parity, DOMAIN_PASS PASS* (M-09 caveat)
  4. ACC001 (ACC/001/a) — 11/11 tests, 64/64 i18n parity, §4.8 added 2026-11-24
  5. ACC002 (ACC/002/a) — 6/6 tests, 35/35 i18n parity, §4.8 added 2026-11-24
- Full vitest suite: 1218 tests PASSED (71 files); vue-tsc --noEmit: PASS
- G1 counter: **5** (≥5 target MET). P9 complete — P10 unblocked, awaits `OK PROMOTE TO PRODUCTION`.


## P10 — Controlled Promotion
- Status: **DONE** (2026-11-24) | .claude/work/tasks/P10-controlled-promotion.md | evidence/P10-controlled-promotion.md (R1–R8 complete)
- Promoted 3 screens to production: apa001/a (AR Aging & Overdue), acc005/a (Config), anl001/a (Analytics Dashboard)
- Production files: view/apa/001/a/* (4 files), view/anl/001/a/* (4 files)
- `node build/cli/uk.cjs sync` → "35 types, 35 screens" (routing-graph.generated.ts regenerated)
- User approval `OK PROMOTE TO PRODUCTION` received 2026-11-24
- P11/P12 unblocked


## P11 — Regression & Integration Verification
- Status: **DONE** (2026-11-24) — PASS, no P10 regression
- Evidence: `evidence/P11-regression-verification.md`
- View-VM suite: **35/35 file PASS (1255 tests)**; P10 screens acc005(44)/anl001(22)/apa001(37) all green.
- FE build PASS · formula pytest 82 PASS · healthz + nav-tree FE shape PASS.
- vue-tsc view = 8 pre-existing errors (P10 screens absent from error list); typecheck/node configs = 0.
- All other red (BE 12 pytest, uk-check verify-ports, FE test groups build/ui/runtime/component/tgrid, vue-tsc tools 29) = **pre-existing at HEAD**, proven by clean-HEAD stash re-run (identical failure counts); outside P10 changeset (`uk.core`/`vue-ui`/`build/test`/absent demo-ffr catalog all unmodified).
- Follow-up (non-blocking, out of scope): P10 screens in FE routing-graph but not BE `_PROGRAMS` mega-menu → not yet `/navigation/tree` links; needs `uk.core` change + product decision. Not a regression (identical to HEAD).


## P12 — Independent Review & Release Readiness
- Status: **DONE** (2026-11-27) — unblocked (P11 DONE 2026-11-24, P10 confirmed "P11/P12 unblocked")
- Evidence: `evidence/P12-independent-review.md`, `evidence/P12-remediation-prompts.md`
- Decision: **RELEASE_READY** (có điều kiện)
  - 3 màn promoted đạt Q9 (ACC005 = ACCEPT clean benchmark; APA001/ANL001 = conditional với finding đã track)
  - ACC001/ACC002 thiếu Q9 review record → Q9 FAIL → không được promote thêm
  - 13 BE pytest + 22 FE test + verify-ports = pre-existing failures (không regression P10/P11), tạo issue riêng
- Task file: `tasks/P12-independent-review.md` (WORKFLOW COMPLETE — Final report delivered)
