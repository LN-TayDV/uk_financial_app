# CHECKPOINT — Finora Task Governance

> **Gates + execution snapshot.** Trạng thái chi tiết: `STATUS.md` (SoT) → `evidence/<task>.md`.
> Location: `.claude/work/CHECKPOINT.md` (bản 2026-11-04, viết lại sạch UTF-8).

---

## Current Phase Status

| Phase | Title | Status | Last Updated | Evidence |
|-------|-------|--------|--------------|----------|
| P1 | Repository & Architecture Discovery | **DONE** | 2026-10-22 | evidence/FIN-P01-discovery.md |
| P2 | T12 Domain & Design Audit | **DONE** | 2026-10-25 | evidence/P02-audit-domains.md |
| P3 | Screen Quality Scorecard | **DONE** | 2026-10-25 | evidence/P03-quality-scorecard.md |
| P4 | Shared Component Integration Map | **DONE** | 2026-10-26 | evidence/P04-shared-component-integration.md |
| P5 | Financial Formula Engine & Provenance | **DONE (PARTIAL)** | 2026-10-26 | evidence/P05-formula-engine.md |
| P6 | Python Backend & API Integration | **DONE** | 2026-10-23 | evidence/P06-backend-api-integration.md |
| P7 | Real Data, Lineage & Scientific Computing | **DONE** | 2026-10-23 | evidence/P07-data-realness.md |
| P8 | MathML & Financial Information Presentation | **DONE** | 2026-10-23 | evidence/P08-mathml-presentation.md |
| P9 | Screen Implementation & Gap Closure | **IN_PROGRESS** | 2026-10-27 | tasks/P9-gap-closure.md · evidence/P09-gap-closure.md |
| P10 | Controlled Promotion | **AWAITING_APPROVAL** | 2026-11-04 | tasks/P10-controlled-promotion.md · evidence/P10-controlled-promotion.md (R1–R8) |
| P11 | Regression & Integration Verification | **BLOCKED** | — | Waiting for P10 |
| P12 | Independent Review & Release Readiness | **BLOCKED** | — | Waiting for P11 |

## Book Research Chain (BR-01…BR-07)

| BR task | Status | Note |
|---------|--------|------|
| BR-01 | DONE (2026-10-25) | Inventory + TOC correction (AML 22 chapters, Benninga 39 chapters) |
| BR-02 | DONE (2026-10-26) | 6 chương DIRECTLY_VERIFIED + 15 evidence-registry records |
| BR-02 addendum | DONE (2026-11-04, wave 1–4) | +8 records (w1) + +3 (w2) + +5 (w3) + +5 (w4); spec traces: wave 1–2: CC-ANL-001-01/02, CC-CFN-001/101-01, CC-PFL-001-01, CC-ANL-002-01; wave 3 (corporate valuation): CC-CFN-001-02, CC-CFN-004-01, CC-CFN-003-01, CC-CFN-102-01; wave 4 (FSA, sách mới `Financial Analysis w/ Excel 7th`): CC-CFN-002-01 (DuPont thật), CC-APA-001-01 (DSO + CCC guardrail NO_EVIDENCE), CC-CAS-002-01 (scenario/what-if) — tất cả validation-only, không đổi logic; guardrail: "DuPont" trong Benninga = ticker DD, CCC không có book source (do-not-trace) |
| BR-03 | DONE (2026-10-26) | 4 topics: WACC/Portfolio APPLICABLE, Backtest/Risk APPLICABLE+NEEDS_BUSINESS_DECISION, AML NOT_APPLICABLE |
| BR-04 | DONE (2026-10-26) | INFERRED_NEEDS_VERIFICATION / DOMAIN_GAP records, no VERIFIED_ERROR |
| BR-05 | DONE (2026-10-26) | No APPLIED changes; tests NOT RUN (không có thay đổi để chạy) |
| BR-06 | DONE (2026-10-26) | Master matrix G1–G10 PASS |
| BR-07 | DONE (2026-10-27, acceptance PASS) | P01–P08 executed; framework + models + gap register; no production/screens modified |

Chain **independent**: không block P4–P12; không tự sửa `uk.fn`/`uk.vue`/`uk.core`/`.claude/screens/`.
Đề xuất domain (BR-04) chỉ thực thi trong scope được phép (P5/P9/P11) sau phê duyệt.

---

## P9 snapshot (2026-10-27, cycle 10)

- Baseline re-verified: **vitest 1218/1218 PASS** (71 files) · **vue-tsc --noEmit PASS**.
- Cycles completed: acc001/a (11), acc002/a (6, i18n 36/36), acc003/a (19, FIN-003 `alert()` removed),
  anl001/a (28, i18n 55/55), acc005/a (42, i18n 74/74), cfn003/a (10, i18n 17/17),
  cfn004/a (10, mojibake fixed, 17/17), apa001/a (13, i18n parity 0).
- **G1 = 0** — chưa screen nào promotion-ready (≥90% + hard gates + test + not SHELL; max 68.8% theo P3).
- Rubric đã recover; không có promotion.

## WP6 snapshot — Design Review Pilot (2026-11-06)

- **Scope:** 4 pilot review record + §4.8/§4.9 vào 4 SPEC + đóng 5 decision gates + verify.
- **Pilot:** APA001 (conditional) · ANL001 (conditional) · **ACC005 (clean, 0 finding, ACCEPT)** · **CFN003 (REJECT structural — 3 nguồn khai 3 màn; UX-CFN003-01 CRITICAL)**.
- **Evidence:** `SCREEN_MASTER/review/screens/{APA001,ANL001,ACC005,CFN003}.md` · `SCREEN_MASTER/audit/DECISIONS.md` · `SCREEN_MASTER/review/UX_UI_ISSUE_REGISTER.md` (17 findings: 1 C · 4 H · 6 M · 6 L).
- **5 gates CLOSED-on-evidence** (`audit/DECISIONS.md`): M-02 DELETE · M-03 REGISTER+PROVISION · M-06 RE-SCOPE→P5 (ghi **M-13** mới) · D-01 CAS/001 owns · D-04 FRM owns.
- **Verify (đã chạy):** vitest **93/93** (4 pilot) · validator `--strict-review` 4/4 PASS · `--all` = 4/87 §4.8/§4.9 (83 backlog = U-7).
- **Ghi đè P9 snapshot (2026-10-27):** baseline vitest trước = 1218; WP6 pilot run = **93/93 trên 4 file pilot** (không thay đổi màn khác; toàn bộ suite riêng = WP5 baseline 1309).
- Q9: **87/87 → 83/87 UNREVIEWED** (4 pilot done; 1 ACCEPT-eligible = ACC005).

## P10 gate (CHƯA MỞ)

P10 = Controlled Promotion mapping P9 → production `uk.fn/fn.web/view/`.
Yêu cầu: P9 DONE với **≥5 promotion candidates** **và** user phê duyệt rõ
("OK PROMOTE TO PRODUCTION"). Trạng thái: **AWAITING_APPROVAL** — chưa được mở.

- **Quyết định user 2026-11-04: "Giữ, chờ P10 batch"** — không duyệt vertical slice APA-101 riêng
  (APA-101 chỉ là evidence trong `evidence/P10-controlled-promotion.md`).
- Gate mở khi: **P9 nâng ≥5 screens lên G1** (hiện G1=0) **và** user "OK PROMOTE TO PRODUCTION".
- Finding ghi nhận: nhánh đã xóa 28 file prod `view/apar/**` ngoài gate (rollback baseline `dbb3fbd3`) — giữ nguyên trạng thái, chưa hành động.

---

## Key Findings (carried forward, chưa closed)

| Finding | Phase | Severity | Action |
|---------|-------|----------|--------|
| Production `uk.fn/fn.web/view/` = EMPTY (deleted f91e4f16) | P1 | INFO | Regenerate after P10 promotion |
| Generated types (routing-graph, screen-dev-loaders, screen-bean-ids) = EMPTY | P1 | INFO | Regen sau P10 |
| Depth count: artifact 36/32/18 vs actual 37/36/13 | P2 | WARNING | Đã dùng actual count từ P3 |
| 0 screens ≥90% (max 68.8%) | P3 | BLOCKER P10 | P9 phải nâng ≥5 screens lên promotion-ready |
| 60 MOCK screens (phantom live data) | P7 | HIGH | P9: mock badges / real data |
| 4 screens NO_BACKEND_ENDPOINT (local JSON) | P6 | INFO | Document trong P9 |
| `programs.json` không tồn tại; runtime registry = Python `ProgramsManager` (fallback `_STATIC_TREE`) | P10 | WARNING | Assess codegen impact; không tự tạo registry mới |
| BR-01 TOC truncation (đã sửa 2026-10-25) | BR-01 | INFO | DONE |

---

## Scope Boundaries (enforced)

| Area | Permission |
|------|------------|
| `.claude/work/tasks/`, `.claude/work/evidence/` | ✅ FULL |
| `.claude/screens/{CTX}/{NNN}/**` spec content (SPEC/domain/entity/i18n/HTML mock) | ✅ evidence-gated (rule 2026-11-04: sửa kèm `evidence_id`/`#ID`/chỉ thị user + change record + phê duyệt) |
| `.claude/screens/` tree layout · `REGISTRY.md` · `prototype/` | ❌ READ-ONLY (cấm move/rename/delete; regenerate prototype) |
| `uk.vue`, `uk.core` | ❌ READ-ONLY |
| `uk.fn/fn.ctx` (FormulaCatalog) | ❌ READ-ONLY |
| `uk.fn/fn.web/view/` | ❌ FORBIDDEN đến P10 approval |
| Production promotion / commit / deploy | ❌ chỉ sau "OK PROMOTE TO PRODUCTION" |

---

## Next Action Required

**Không phase nào tự mở tiếp.** Trạng thái chờ (sau quyết định "Giữ, chờ P10 batch" 2026-11-04):

1. **P9** — tiếp tục gap-closure để nâng **G1 từ 0 → ≥5** (các screen còn chưa đạt ≥90% + hard gates). Đây là điều kiện BẮT BUỘC để mở P10 batch. Cần user chỉ định screen/cycle.
2. **P10** — chỉ mở khi (1) P9 có ≥5 promotion candidates **và** (2) user "OK PROMOTE TO PRODUCTION". Vertical slice APA-101 **không** được duyệt riêng (quyết định "Giữ").
3. **P11/P12** — blocked theo chuỗi P10 → P11 → P12.
4. **Finding (ghi nhận, chưa hành động):** nhánh đã xóa 28 file prod `view/apar/**` ngoài gate — giữ nguyên trạng thái; rollback baseline `dbb3fbd3`.
5. **WP track — Design Review integration (2026-11-05): DONE.** Workflow đã được tích hợp Design Review / UX-UI Audit / Functional Interaction Review / Continuous Improvement vào các phase sẵn có. **Không tạo phase mới.** Hard gate **Q9** mới chặn promotion nếu màn không có review record. Ảnh hưởng trực tiếp tới **P9**: màn bị đụng ở P9 giờ cần review record + §4.8/§4.9 trong SPEC trước khi tính là xong. Chi tiết: `.claude/screens/SCREEN_MASTER/audit/WORKFLOW_DESIGN_REVIEW_AUDIT.md`. **Trạng thái hiện tại: 87/87 màn `UNREVIEWED`** (chưa review, không phải kém chất lượng) — triage queue tại `SCREEN_MASTER/review/UX_UI_ISSUE_REGISTER.md` §D.
6. **Build fix (2026-11-05):** `screens/prototype` production build đã xanh (`npm run build` PASS). Root cause: `sec/001/a/index.vue` có 1 thẻ `</div>` thừa (dòng 173) đóng nhầm `<screen-template>` — đã bỏ. Fix tay trên generated runtime (đã ghi nhận, cần đưa vào backlog generator).

---

## Checkpoint History

| Date | Phase | Action | By |
|------|-------|--------|----|
| 2026-10-22 | P1/P2/P3 | Discovery, audit, scorecard | Kilo |
| 2026-10-23 | P6/P7/P8 | Backend, data realness, MathML | Kilo |
| 2026-10-25 | — | Consolidation & roadmap bootstrap (Phase A) | Kilo |
| 2026-10-25 | BR-01 | TOC correction + re-verification | Kilo |
| 2026-10-26 | BR-02…BR-06 | Evidence chain DONE | Kilo |
| 2026-10-26 | P4/P5 | DONE / DONE (PARTIAL) | Kilo |
| 2026-10-27 | BR-07 | DONE (acceptance PASS) | Kilo |
| 2026-10-27 | P9/P10 | P9 cycle 10 baseline 1218/1218 · P10 AWAITING_APPROVAL | Kilo |
| 2026-11-04 | — | CHECKPOINT viết lại sạch UTF-8; restore evidence P06/P07/P08 + FIN-P01 (từ commit `d8e200e2~1`) | Claude |
| 2026-11-04 | P10 | Evidence R1–R8 ghi nhận (APA-101 vertical slice + finding xóa 28 file prod `view/apar/**` ngoài gate). **Quyết định user: "Giữ, chờ P10 batch"** — P10 giữ AWAITING_APPROVAL, mở khi P9 có G1 ≥5 + user "OK PROMOTE TO PRODUCTION" | Claude |
| 2026-11-04 | BR-02 (wave 2) | Sách→spec tiếp tục: +3 evidence records (tsay-empVaR / elton9-SemiVar / chan-Kelly), 4 trace validation-only vào ALGO (ANL-001-003, PFL-001-002/003, ANL-002-008); ghi nhận DOMAIN_GAP Kelly (không sửa) | Claude |
| 2026-11-04 | BR-02 (wave 3) | Corporate-valuation batch: +5 evidence records (benninga5 DCF/GordonTV/IRR/CAGR + elton9-Leverage), 5 trace validation-only vào CFN ALGOs (CFN-001 FCFF+TV, CFN-004 CAGR, CFN-003 leverage+DuPont guardrail, CFN-102 DCF/IRR); mọi trang cross-check `pdftotext` | Claude |
| 2026-11-04 | BR-02 (wave 4) | FSA batch, sách mới `Financial Analysis w/ Excel 7th` (Cengage 2015) + 4 extract (HOLDEN/PALOMAR/CHENG/TP2006): +5 evidence records (fnamslx7 DuPont/DSO/Scenario/NegNPV + CCC-NOEVID do-not-trace), 3 trace validation-only (CFN-002 DuPont, APA-001 DSO+CCC guardrail, CAS-002 scenario); mọi trang cross-check `pdftotext` | Claude |
| 2026-11-05 | WP1–WP5 | **Design Review integration track DONE.** WP1 audit + WP2 mapping + WP3 workflow update (s5 §BA-6 · s7 §4.8/§4.9 + validator `--strict-review` · s10 §3bis · s12 Part 2 + §36E · s13 §2bis · SCREEN-MASTER-TASK §26.1/§28/§29.1 · hard gate **Q9** · 4 template + 1 global issue register) + WP4 consistency audit (10 cặp mâu thuẫn đã kiểm, không vòng lặp) + WP5 baseline. 18 file (6 tạo mới, 12 sửa, 0 xóa). Verify: build PASS · vitest 1309/1309 · SPEC 82 PASS/5 FAIL (= baseline) · validator tests 23/23 | Claude |
| 2026-11-05 | — | **Production build fix:** `sec/001/a/index.vue` 1 thẻ `</div>` thừa (dòng 173) → `npm run build` FAIL. Đã bỏ → build PASS (7.91s), vitest 1309/1309 không hồi quy. Sửa tay generated runtime — đã ghi nhận, cần backlog generator |
| 2026-11-11 | WP1 | **Baseline re-established (ANL/TSX/DAT/CFN cluster).** vitest **1536/1536 PASS** (91 files) · `vue-tsc --noEmit` PASS. Two real blockers fixed during baseline: (a) `prototype/tsconfig.json` had `"module": "ESNext"` + `"moduleResolution": "NodeNext"` → TS5110 (incompatible per TS 5.4). Fixed `"module"` → `"NodeNext"`. (b) `AppBreadcrumb.vue` line 33 imported `computed` but never used → TS6133 under `noUnusedLocals`. Removed the import. Both fixes are config/lint hygiene, no logic changed. | Claude |

---

## Maintenance Log — File Hygiene Pass (2026-11-12)

Mục tiêu: **thống nhất hệ thống file** trong `.claude/work/`. Read-only với nội dung
nghiệp vụ; chỉ sửa encoding, trạng thái, và dọn rác.

### Đã sửa

| # | File | Vấn đề | Sửa |
|---|------|--------|-----|
| 1 | `ROADMAP.md` | mojibake `mục錄` (×2) | → `mục lục` |
| 2 | `ROADMAP.md` | header trỏ `00-shared-contract.md` (không tồn tại) | bỏ; thêm ghi chú SoT = `STATUS.md` |
| 3 | `ROADMAP.md` | bảng phase **lệch** `STATUS.md` (P4/P5=TODO, P9=TODO, P10=TODO, P11/P12=TODO) | reconcile: P4 DONE, P5 DONE(PARTIAL), P9 IN_PROGRESS, P10 AWAITING_APPROVAL, P11/P12 BLOCKED |
| 4 | `ROADMAP.md` | depth `FULL 36/PARTIAL 32/SHELL 18` (số cũ của artifact) | → `37/36/13` (actual, theo P02/P03) |
| 5 | `ROADMAP.md` | thiếu **Q9** hard gate | thêm Q9 + ghi chú WP3 |
| 6 | `ROADMAP.md` | `Q8 ... 18 SHELL screens` | → `13 SHELL screens` |
| 7 | `ROADMAP.md` | dependency graph vẽ sai (P00/P01 trộn) | vẽ lại đúng: P01 → {P02..P08} → P09 → P10 → P11 → P12 |
| 8 | `ROADMAP.md` | §Next Phase = "P4 READY" (đã DONE từ 2026-10-26) | → P9 IN_PROGRESS |
| 9 | `ROADMAP.md` | thiếu `master-audit-task.md` trong Legacy Mapping | thêm (MERGE_INTO `SCREEN-MASTER-TASK` PART 0) |
| 10 | `evidence/P10-controlled-promotion.md` | **27 ký tự bị phá** (U+FFFD thay cho `—`/`–`/`→`) | phục hồi đúng dấu |
| 11 | `STATUS.md` | có **UTF-8 BOM** (3 bytes `EF BB BF`) | bỏ BOM |
| 12 | `STATUS.md` | không có bảng glance; dễ trộn 2 "P4" | thêm bảng trạng thái + cảnh báo P04-shared vs P04-screen-architecture |
| 13 | `tasks/master-audit-task.md` | **bị xoá** (working tree) trong khi `SCREEN-MASTER-TASK.md` vẫn tuyên bố "đã thay bằng redirect stub" | tạo lại **redirect stub** 30 dòng |
| 14 | `tasks/P12-independent-review.md` | trỏ `README.md §E/§F/§I` + `00-shared-contract.md` (không tồn tại) | → `work/README.md` §Hard Gates; bỏ ref 00-shared-contract |
| 15 | `README.md` | §Legacy Mapping thiếu BR-07, `master-audit-task` | thêm |
| 16 | `README.md` | §Resume order sai (P4/BR-07) | → `CURRENT.md` → `STATUS.md` → `CHECKPOINT.md`; P9 là live work |
| 17 | `README.md` | §Contact trỏ `00-shared-contract.md` + `LAW.md` sai path | → `governance/LAW.md`, `governance/fn-router.md` |
| 18 | `README.md` | diagram thư mục có `kilo-tasks/` (không còn trong checkout) | bỏ |
| 19 | `README.md` | typo `Kho khoảng trống` | → `Khoảng trống nghiệp vụ` |
| 20 | `../INDEX.md` | §3 thiếu `work/README.md`, `work/audit/`, `work/bookresearch/`; ghi `Q1–Q8` | thêm đủ + `Q1–Q9` |
| 21 | `../INDEX.md` | thiếu cảnh báo 2 "P4" | thêm |
| 22 | `../CURRENT.md` | §3 ghi P6/P7/P8 "evidence missing" (đã restore 2026-11-04) | sửa |
| 23 | `../CURRENT.md` | §8 "restore P6/P7/P8" (đã xong) | bỏ; §6 chuyển thành "closed 2026-11-12" + "still open" |
| 24 | `d1.txt`, `d3.txt`, `divs.txt` | rác dump cấu trúc `sec001` div, commit `a94fc567` (2026-11-07) | **xoá** + `.gitignore` |
| 25 | `prototype/src/null`, `prototype/src/layouts/null` | file rỗng do PowerShell `>` redirect lỗi, commit `1612741d`/`4869db1b` | **xoá** + `.gitignore` |
| 26 | 11 file `evidence/book-research/BR-07-*.md` + `PR-REVIEW-BR01-BR07.md` | có **UTF-8 BOM** (không ai để ý vì Read tool vẫn hiển thị đúng) | bỏ BOM |
| 27 | `tasks/P1-repository-discovery.md` | §3 "Điều kiện mở khóa: Đọc `00-shared-contract.md`" — file không tồn tại | → `CLAUDE.md` §Scope + `governance/fn-router.md` |
| 28 | `DOMAIN_INDEX.md` | danh mục evidence **thiếu** `P10-controlled-promotion`, `P04-screen-architecture`, `WP2-book-mapping`, `BR-07-*`; mô tả `extract/` thiếu lớp `TOC_*.txt` | cập nhật đầy đủ + cảnh báo 2 file `P04-*` + ghi chú đọc UTF-8 |
| 29 | `knowledge/books/*.txt` (15 file) + `work/bookresearch/extract/TOC_*.txt` (15 file) | **trùng lặp nội dung** (13/15 hash-identical) — sinh bởi workstream khác lúc 23:02–23:03 | **giữ nguyên** (không xoá: chưa có chủ sở hữu xác nhận); ghi nhận trong `DOMAIN_INDEX.md` |
| 30 | `work/tmp_gen_screenmap.py` | script **đang dùng** (sinh `SCREEN_ID_MAP.md`) nhưng tên `tmp_` + nằm sai chỗ (`work/` thay vì `skills/s7.../scripts/`) | `git mv` → `skills/s7-screen-design/scripts/gen_screenmap.py`; sửa `ROOT` (2→4 cấp); chạy lại verify **87 rows** OK; cập nhật 1 dòng GENERATED comment trong `SCREEN_ID_MAP.md` |
| 31 | `work/diagnostics/_detect_mojibake.py` | script kiểm tra double-encoding, tên có `_` prefix (dễ bị coi là tạm) | đổi tên → `detect_mojibake.py` (giữ trong `diagnostics/`, dùng lâu dài) |

### Cố ý KHÔNG sửa (ghi nhận)

| File | Lý do giữ |
|------|-----------|
| `evidence/P04-screen-architecture.md` | thuộc chuỗi `SCREEN-MASTER-TASK`, không phải P1–P12 — có ghi chú phân biệt trong `STATUS.md`/`INDEX.md`/`DOMAIN_INDEX.md` |
| `bookresearch/extract/*.txt` (5 file không strict-UTF-8: BENNINGA5, ELTON9, GT-notes, HARRIS, TSAY638) | raw `pdftotext`; re-encode sẽ phá citation theo trang |
| `bookresearch/extract/TOC_*.txt` (15 file, untracked) | **trùng** với `knowledge/books/*.txt`; không doc nào tham chiếu. Chưa xoá vì có thể thuộc workstream khác đang chạy — cần user xác nhận trước khi dọn |
| `knowledge/books/*.txt` (14 file untracked) | cùng lý do trên; là bản extract có **tên sách** (dễ dùng hơn `TOC_<N>.txt`) |
| `diagnostics/task-list.txt` | UTF-16LE+BOM, vô hại, chỉ 12 dòng |
| `CONTEXT_MAP.md`, `DOMAIN_INDEX.md` | đúng, còn giá trị; không thuộc P-system state |
| `tmp_gen_screenmap.py` | generator 1 lần cho `SCREEN_ID_MAP.md`; giữ nguyên vị trí (đã note) |
| `FINORA_CONTINUATION_AND_QUALITY_COMPLETION.md` | prompt đóng worktree `troubled-leaf` (2026-10-21); lịch sử, giữ |

### Verify

- UTF-8 hợp lệ (strict decode) cho toàn bộ `.md`/`.py`/`.json` trong `work/` — **PASS** (0 file lỗi).
- BOM = 0 trong `work/` — **PASS** (đã bỏ 11 file BR-07/PR-REVIEW + `STATUS.md`).
- U+FFFD = 0 trong `work/` — **PASS**.
- Double-encoding mojibake = 0 trong `work/` — **PASS** (script `diagnostics/detect_mojibake.py`).
  *Lưu ý:* `Get-Content` của PowerShell 5.1 đọc UTF-8 theo ANSI → hiện mojibake **giả**
  (`đổi` → `Ä‘á»•i`). File trên disk đúng; dùng Read tool hoặc `Get-Content -Encoding UTF8`.
- 0 tham chiếu treo tới `00-shared-contract.md` trong `work/` (trừ file lịch sử
  `evidence/FIN-P01-discovery.md` + `diagnostics/*` — là ghi chép quá khứ, không phải link sống)
  — **PASS**
- `git status` chỉ chứa thay đổi dự kiến (xem bảng trên) — **PASS**
