# DOMAIN_INDEX — Domain research + evidence map (work/)

> Cập nhật: 2026-11-13 (đồng bộ danh mục evidence với thực tế trên disk).
> Chỉ trỏ *nơi lưu domain knowledge + evidence*, không
> định nghĩa lại entity/rule (SoT domain = `skills/s4-investment-architecture/` +
> `skills/s5-domain-design/domain/`). READ-ONLY đối với evidence — sửa bằng
> evidence mới, không chêm vào file cũ.

## Domain artifacts (active SoT, trong `skills/`)

| Artifact | Vị trí | Dùng khi |
|----------|--------|----------|
| Business architecture (Domain→Entity→Data→Calc→Analytics→API) | `skills/s4-investment-architecture/` (SKILL + ARCHITECTURE) | Câu hỏi nghiệp vụ, entity, lifecycle, WACC, CAPM/MPT |
| Damodaran BC extraction (BC-3 FCFF, BC-1 CoC; entity/VO/enum/UC/DTO/rules) | `skills/s5-domain-design/domain/damodaran-bc-domain.md` (1352 dòng) | Thiết kế entity/UC/DTO theo BC |
| Domain audit + use cases + DTO | `skills/s5-domain-design/domain/damodaran-domain-audit.md` (855) | UC-DAMO-001…005, rule, DTO design |
| Research evidence chain | `skills/s5-domain-design/domain/damodaran-research-evidence.md` (217) | Truy nguồn E1–E8 (FCFF/WACC/EVA) |
| Research plan | `skills/s5-domain-design/domain/damodaran-research-plan.md` (132) | Objectives + metrics matrix + gaps |

→ Chi tiết: `skills/s5-domain-design/domain/INDEX.md`.

## Evidence (work/)

### `work/evidence/` — P-system (1 file/phase)

P1–P12 + phụ trợ. **Danh mục thực tế trên disk (2026-11-13):**

| File | Phase | Ghi chú |
|------|-------|---------|
| `FIN-P01-discovery.md` | P1 | Discovery (đặt tên `FIN-` cho P01) |
| `P02-audit-domains.md` | P2 | Depth 37/36/13 |
| `P03-quality-scorecard.md` | P3 | max 68.8%, 0 promotion-ready |
| `P04-shared-component-integration.md` | **P4 của chuỗi P1–P12** | Finora*→Nts* mapping |
| `P04-screen-architecture.md` | **P4 của `SCREEN-MASTER-TASK`** | ⚠ khác scope — xem cảnh báo dưới |
| `P05-formula-engine.md` | P5 | DONE (partial) |
| `P06-backend-api-integration.md` | P6 | restore 2026-11-04 |
| `P07-data-realness.md` | P7 | restore 2026-11-04 |
| `P08-mathml-presentation.md` | P8 | restore 2026-11-04 |
| `P09-gap-closure.md` | P9 | IN_PROGRESS |
| `P10-controlled-promotion.md` | P10 | AWAITING_APPROVAL |
| `PR-REVIEW-BR01-BR07.md` | — | Review chéo chuỗi BR |

> **⚠ HAI FILE `P04-*` — KHÁC NHAU, đừng trộn:**
> - `P04-shared-component-integration.md` → P4 trong **P1–P12** (production chain), DONE 2026-10-26.
> - `P04-screen-architecture.md` → P4 trong **`tasks/SCREEN-MASTER-TASK.md`** (tái kiến trúc
>   màn hình), DONE 2026-11-07. Cùng tên phase, khác task file, khác phạm vi.
>
> P11/P12 chưa có evidence file (BLOCKED — chưa chạy).

### `work/evidence/book-research/` — BR-01…BR-07 (chuỗi nghiên cứu 3 sách)

| Layer | File | Nội dung |
|-------|------|----------|
| Registry | `evidence-registry.md` | `evidence_id` chuẩn: `BR-<NN>-<book-slug>-<type>-<seq>` |
| Inventory | `BR-01-book-inventory.md` | AML 22 ch · Benninga 39 ch · Chan (đã sửa TOC 2026-10-25) |
| Inventory addendum | `BR-01-book-inventory-ADDENDUM.md` | +6 sách bổ sung 2026-11-04 (APM, MPT9, Benninga 5th, Harris, Tsay ×2, Bodie OCR-NEEDED) |
| Chapter extraction | `BR-02-benninga-ch03-wacc` · `ch08-portfolio` · `ch09-efficient` · `ch10-varcov` · `BR-02-chan-ch01-backtest` · `ch08-risk` | Trích chương + trang, DIRECTLY_VERIFIED |
| Validation | `BR-03-validation-{wacc,portfolio-varcov,backtest-risk,aml-ml}.md` | APPLICABLE / NEEDS_BUSINESS_DECISION / NOT_APPLICABLE |
| Impact | `BR-04-impact-{wacc,portfolio-varcov,backtest-risk}.md` | INFERRED_NEEDS_VERIFICATION / DOMAIN_GAP |
| Verify | `BR-05-verify-*.md` (3 file) | Không có APPLIED change; tests NOT RUN |
| Master matrix | `BR-06-master-matrix.md` | G1–G10 PASS |
| Modeling | `BR-07-*.md` (11 file) + `BR-07-domain-models/{wacc,portfolio-varcov,backtest-risk}/model.md` + `prompts/BR-07-P01…P08` | Framework table/matrix/entity/lineage + acceptance PASS |
| WP2 mapping | `WP2-book-mapping.md` | Book→Business→Formula→Screen cho 4 domain ANL/TSX/DAT/CFN (31 evidence rows) |

### `work/bookresearch/` — raw extraction + tools

- `extract/`: **hai lớp artifact, đừng nhầm:**
  - `<KEY>.txt` (AFML, BENNINGA, CHAN, ELTON9, TSAY638, …) + `<KEY>_toc.txt` / `_toc2.txt`
    — full-book / TOC text cho BR-02 trích. 18 file tracked.
  - `TOC_<N>.txt` (số lẻ 1–29) — **trùng lặp nội dung** với `.claude/knowledge/books/<tên>.txt`
    (13/15 file hash-identical; `TOC_15`↔`Financial-Modeling-Textbook5th-Ed`,
    `TOC_17`↔`Financial-Modeling`). 15 file **untracked**, không doc nào tham chiếu.
    → Nếu cần dùng: trỏ `knowledge/books/*.txt` (có tên sách) thay vì `TOC_<N>.txt` (chỉ số).
- `tools/extract.py`: script sinh `.txt` từ PDF (chỉ 3 file: AFML/CHAN/BENNINGA).
- `damodaran/`: `INVENTORY.md` + `inventory_reader.py` (kiểm kê 41 workbook).

### `work/audit/domain_reality/` — P2/P3 audit tooling

`audit_contract.{md,cjs}` · `audit_data_reality.md` · `scan.py` · `raw.json`.

## Quy tắc

- Evidence **không bao giờ** thay thế bằng checkpoint/summary yếu hơn nguồn (CLAUDE §3.6).
- BR chain KHÔNG tự sửa **production** (`uk.fn/fn.web/view/`, gate P10). BR evidence dùng để
  **đề xuất** spec edit; từ rule 2026-11-04 (user directive), `.claude/screens/**` spec content
  (SPEC/domain/entity/i18n/HTML mock) được **sửa khi evidence-gated** — kèm `evidence_id`/`#ID`
  + change record + phê duyệt user (xem `CLAUDE.md` §2). Tree layout + `REGISTRY.md` + `prototype/`
  vẫn READ-ONLY.
- Trích sách: luôn kèm `evidence_id` + trang; không phát minh công thức (FN-P01/BR-02 rules).
- **Đọc file evidence:** dùng Read tool (UTF-8). Đừng dùng `Get-Content` của PowerShell 5.1
  không kèm `-Encoding UTF8` — nó đọc UTF-8 theo ANSI (CP1252) và hiện mojibake giả
  (`đổi` → `Ä‘á»•i`). File trên disk vẫn đúng.
