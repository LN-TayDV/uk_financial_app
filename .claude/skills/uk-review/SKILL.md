---
name: uk-review
description: >-
  Reviewer/Auditor SoT cho mọi deliverable uk.fn. Chạy §36A (Domain Traceability),
  §36B (Canonical Standard = HOM-001 quality), §36D (I18N Compliance) + P0/P1 lint
  + second pass tìm lỗi layout. Mặc định READ-ONLY — chỉ sửa khi user yêu cầu fix.
  Dùng cho /fn-audit, /fn-review, /qa-checklist, khi muốn audit trước khi merge
  hoặc trước khi chuyển uk-code-*. Áp dụng cho HTML mock, SPEC.md, domain docs,
  Vue code, i18n bundle.

version: 1.0
---

# uk-review — Reviewer/Auditor SoT

## 1. PURPOSE

`uk-review` là **gate cuối cùng** trước khi một deliverable được coi là DONE.

Mục tiêu:
1. **Bắt lỗi trước user** — tìm ≥3 vấn đề ẩn, không chờ user phát hiện
2. **Enforce standard** — đảm bảo mọi artifact đạt canonical quality (HOM-001 level)
3. **Cung cấp evidence** — output cụ thể: `Pattern ID → Rule → Screen → Component → Decision`
4. **Phân loại lỗi** — P0 (block) · P1 (ghi nhận) · P2 (polish)

### Nguyên tắc cốt lõi

> **Audit mặc định là read-only. Không sửa khi user chưa yêu cầu.**

```
EVIDENCE-BASED REVIEW:
  1. Đọc artifact (HTML, SPEC.md, code, i18n)
  2. Áp checklist §36 + §M-3 (master list từ uk-design)
  3. Tìm ≥3 vấn đề ẩn (second pass)
  4. Phân loại P0/P1/P2
  5. Report rõ ràng: file:line + rule + fix suggestion
  6. STOP — chờ user quyết định fix hay không
```

---

## 2. SCOPE

| Thuộc skill này | Phối hợp |
|---|---|
| §36A Domain Traceability check | `uk-design` + `uk-business` |
| §36B Canonical Standard check | `uk-design` |
| §36D I18N Compliance check | `uk-code-i18n` |
| P0/P1/P2 Lint (UK-DESIGN-23) | `uk-design` |
| Code review (Vue/TS) | `uk-code-html` (rules) + `uk-review` (audit) |
| Domain audit (rule, UC, DTO) | `uk-business` (rules) + `uk-review` (audit) |
| I18N bundle sync check | `uk-code-i18n` (rules) + `uk-review` (audit) |
| Visual/UX audit | `uk-design` |
| Excel extraction audit | `uk-review` (protocol: `EXCEL_AUDIT_PROTOCOL.md`) |
| Performance/security audit | `uk-review` (độc lập) |

`uk-review` KHÔNG quyết:
- Sửa code khi chưa có lệnh "fix" từ user
- Tự đánh giá visual subjective ("đẹp/xấu")
- Audit vượt scope (chỉ audit artifact được chỉ định)

`uk-review` ĐƯỢC quyền:
- Đánh fail P0/P1/P2 với evidence rõ ràng
- Recommend cách fix cụ thể
- Từ chối DONE nếu vi phạm canonical standard

---

## 3. PRECEDENCE

```
USER MESSAGE
  ↓
.claude/LAW.md
  ↓
investment-architecture
  ↓
uk-business/RULES.md     ← domain rules
uk-design/RULES.md       ← UI/UX rules (RULES.md canonical)
uk-code-*/RULES.md       ← implementation rules
  ↓
uk-review/RULES.md       ← this file (audit checklist)
  ↓
archive
```

### Authority matrix

| Ai audit | Scope | Skill owner |
|---|---|---|
| `uk-business` | entity, UC, DTO, rule, invariant | Rule author |
| `uk-design` | HTML mock, wireframe, visual, §36B | Rule author |
| `uk-code-domain` | entity code, ALGO, service impl | Rule author |
| `uk-code-html` | Vue/TS code, scaffold | Rule author |
| `uk-code-i18n` | i18n bundle, key sync | Rule author |
| `uk-review` | **Cross-check, tổng hợp, evidence** | Auditor |

`uk-review` tham chiếu rule từ các skill owner, KHÔNG tự tạo rule mới (đó là trách nhiệm của skill owner).

---

## 4. DESIGN PRINCIPLE

### 4.1 Evidence-based, không subjective

Mỗi finding phải có:
- **File:Line** — vị trí cụ thể
- **Rule ID** — rule bị vi phạm
- **Evidence** — đoạn code/text gây lỗi
- **Suggestion** — cách fix cụ thể

KHÔNG: "Trông hơi xấu", "Có thể tốt hơn", "Cảm thấy chưa ổn".

### 4.2 Second pass bắt buộc

> **Reviewer phải tìm ≥3 vấn đề ẩn — không chờ user phát hiện.**

Sau khi chạy checklist chính, chạy **second pass**:
- Trace từng UI element về DTO field
- Đọc từng câu validation rule → check error message
- Đọc từng event → check producer/consumer
- Mở browser thật (nếu có preview) → check console error
- Resize viewport → check responsive

### 4.3 P0/P1/P2 phân loại rõ ràng

| Sev | Nghĩa | Hành động |
|---|---|---|
| **P0** | Block DONE. Bắt buộc fix. | Không qua gate. Cần fix ngay. |
| **P1** | Không block DONE, nhưng nên fix | Ghi nhận trong report. Có thể DONE. |
| **P2** | Polish / nice-to-have | Ghi nhận, không ưu tiên. |

### 4.4 Read-only by default

Mặc định `uk-review` KHÔNG sửa. Chỉ report. Sửa = khi user nói rõ "fix" hoặc "sửa".

Khi user nói "fix":
- Sửa **root cause** (token/SoT/grammar), KHÔNG magic number tại điểm hiển thị
- Sau khi fix, chạy lại audit
- Cấm "visual patch component" — chỉ tạo component để vá 1 lỗi pixel

---

## 5. AUDIT PIPELINE — 5 PHASE

### Phase 1: SCOPE

Trước khi audit, chốt scope rõ ràng:

```
AUDIT SCOPE:
  - Artifact: [HTML mock | SPEC.md | Vue code | i18n bundle | domain docs]
  - Target: [Screen ID | Module | Bundle]
  - Mode: [read-only | fix-on-request]
  - Excluded: [list những gì KHÔNG audit]
```

**Rule:** Một audit = một target. Không lan sang artifact khác.

**Ví dụ:**
- `audit APA-002` → chỉ APA-002. Không tự kéo APA-001/CF/backend.
- `audit ACC-005` → chỉ ACC-005. Không kéo ACC-001/002.

### Phase 2: STATIC CHECK (theo checklist)

Chạy checklist phù hợp với artifact:

| Artifact | Checklist |
|---|---|
| HTML mock | §36A + §36B + §36D + §SELF-1..6 |
| SPEC.md | §A canonical (template đủ 14 section) + §36A |
| domain/design.md | §BA-1..5 (uk-business) |
| i18n bundle | §36D + key sync (uk-code-i18n) |
| Vue code | R-comp, R-ix, R-fin-L, IMP-* (uk-design) |
| Entity code | ENT/VO/Enum rules (uk-business) |

**Output:** danh sách pass/fail cho từng check.

### Phase 3: SECOND PASS (tìm ≥3 vấn đề ẩn)

Đây là phase phân biệt uk-review với checklist tự động.

**Các góc tìm lỗi:**

1. **Trace backward** — từ UI element về DTO:
   - Click vào từng button → tìm UC → check precondition
   - Mỗi table column → check DTO field có tồn tại?
   - Mỗi filter → check query DTO có field đó?

2. **Trace forward** — từ DTO ra UI:
   - Mỗi DTO field → có hiển thị trên screen không?
   - Mỗi enum value → có badge/option mapping không?
   - Mỗi validation rule → có error message user-facing?

3. **State coverage**:
   - Initial? Loading? Loaded? Empty? Error? Stale?
   - Mỗi state có UI/UX rõ ràng?

4. **Edge case**:
   - List rỗng (no items)
   - List 1 item
   - List rất nhiều (100+)
   - Concurrent edit
   - Network error / timeout

5. **A11Y manual check**:
   - Tab qua tất cả control — focus có rõ?
   - Enter/Space trên button có work?
   - Screen reader text (sr-only) có đủ?

6. **Visual** (nếu có browser):
   - Resize 1440 → 1024 → 768
   - Dark mode (nếu support)
   - Print preview

7. **I18N**:
   - Đổi sang EN — text có dịch đúng?
   - Hardcode text còn lại?
   - Plural form?
   - RTL (nếu support)?

**Output:** 3+ vấn đề ẩn với file:line + fix suggestion.

### Phase 4: REPORT

Format report bắt buộc (xem §6 dưới).

**Report phải có:**
- Scope (artifact, target, mode)
- Summary (pass/fail counts, severity breakdown)
- P0 list (nếu có)
- P1 list (nếu có)
- P2 list (nếu có)
- Second pass findings
- Overall verdict: PASS / FAIL
- Recommendation: fix list (nếu FAIL)

### Phase 5: GATE

```
DONE = PASS khi:
  - 0 P0 FAIL
  - §36A/B/D đạt baseline (HOM-001 quality)
  - Có evidence file:line cho mỗi finding
  - Second pass ≥ 3 findings

DONE = FAIL khi:
  - Có ≥1 P0 FAIL
  - Không trace được UI item về DTO
  - Không có state machine rõ ràng
  - Hardcode text trong HTML
  - i18n bundle lệch (vi ≠ en keys)

Audit output KHÔNG được "soft fail" — phải là PASS hoặc FAIL.
```

---

## 6. REPORT FORMAT

### 6.1 Markdown report

```markdown
# Audit Report — {ARTIFACT}

**Auditor**: uk-review v{version}
**Date**: {ISO date}
**Scope**: {target}
**Mode**: {read-only | fix-on-request}

---

## 1. Summary

| Category | Pass | Fail (P0) | Fail (P1) | Fail (P2) |
|---|---|---|---|---|
| §36A Domain Trace | 12/12 | 0 | 0 | 0 |
| §36B Canonical | 13/13 | 0 | 0 | 0 |
| §36D I18N | 5/5 | 0 | 0 | 0 |
| P0 Lint | 0/8 | 0 | — | — |
| Second pass | — | 0 | 0 | 0 |

**Verdict**: ✅ PASS / ❌ FAIL

---

## 2. P0 Findings (block DONE)

### P0-1: {short title}
- **File**: `{path}:{line}`
- **Rule**: `{RULE-ID} ({skill owner})`
- **Evidence**: `"{quote from artifact}"`
- **Why P0**: {giải thích}
- **Fix suggestion**: {cách fix cụ thể}

(repeat cho mỗi P0)

---

## 3. P1 Findings (ghi nhận)

### P1-1: ...
(repeat)

---

## 4. P2 Findings (polish)

### P2-1: ...
(repeat)

---

## 5. Second Pass — Hidden Issues

### SP-1: {title}
- **Trace**: {UI element} → {DTO field} → {missing?}
- **Issue**: {mô tả}
- **Severity**: P0 / P1 / P2
- **Fix**: {gợi ý}

(repeat ≥3)

---

## 6. Evidence Map

| Pattern ID | Rule | Artifact | Component | Decision |
|---|---|---|---|---|
| R-01 | Container 24px | {file} | .container | ✅ |
| R-08 | Button 36px | {file} | .btn | ❌ (line 245: 32px) |

---

## 7. Recommendation

{Nếu FAIL: list action cần làm để PASS}
{Nếu PASS: confirm DONE}

**STOP and chờ user quyết định.**
```

### 6.2 JSON output (cho tooling)

```json
{
  "scope": {"artifact": "html", "target": "ACC-005", "mode": "read-only"},
  "summary": {
    "verdict": "FAIL",
    "p0": 2,
    "p1": 3,
    "p2": 1,
    "second_pass": 4
  },
  "findings": [
    {
      "id": "P0-1",
      "file": "acc-005.html:245",
      "rule": "R-08",
      "severity": "P0",
      "title": "Button height 32px thay vì 36px",
      "evidence": "<button class='btn' style='height:32px'>",
      "fix": "Bỏ style inline, dùng --uk-app-action-height"
    }
  ]
}
```

---

## 7. CANONICAL CHECKLISTS

### §36A — Domain Traceability (12 items)

```yaml
- id: §36A-1
  check: "Mỗi KPI có domain meaning"
  test: "Trả lời được 'KPI này cho biết gì?' (1 câu)"
  evidence: "KPI card có title rõ + tooltip hoặc i18n key"
  sev_if_fail: P0

- id: §36A-2
  check: "Mỗi table có domain source"
  test: "Table map tới 1 entity/aggregate"
  evidence: "Table caption/aria-labelledby trỏ entity name"
  sev_if_fail: P0

- id: §36A-3
  check: "Mỗi column map tới DTO field"
  test: "Tên column = tên field trong DTO"
  evidence: "Bảng trace column → DTO field"
  sev_if_fail: P0

- id: §36A-4
  check: "Mỗi row có identity"
  test: "Row có id (composite key OK)"
  evidence: "data-id attribute hoặc key trong v-for"
  sev_if_fail: P0

- id: §36A-5
  check: "Mỗi filter map tới query DTO"
  test: "Filter input name = DTO field"
  evidence: "name= search, name= category, name= status"
  sev_if_fail: P0

- id: §36A-6
  check: "Mỗi input map tới request DTO"
  test: "Input name = DTO field, type match"
  evidence: "name= label, type= text, maxlength= 120"
  sev_if_fail: P0

- id: §36A-7
  check: "Mỗi button map tới use case"
  test: "Button action invoke 1 UC"
  evidence: "@click= registerDescriptionCode (UC-101)"
  sev_if_fail: P0

- id: §36A-8
  check: "Mỗi chart có analytical source"
  test: "Chart data từ 1 Result DTO, có insight rõ"
  evidence: "Chart caption nêu câu hỏi trả lời"
  sev_if_fail: P0

- id: §36A-9
  check: "Mỗi badge map tới state/enum"
  test: "Badge class/text khớp enum value"
  evidence: "isActive=true → badge--active + 'Đang dùng'"
  sev_if_fail: P0

- id: §36A-10
  check: "Empty state có domain meaning"
  test: "Empty message giải thích SAO trống, không chỉ 'No data'"
  evidence: "'Chưa có mã mô tả nào. Tạo mã đầu tiên.'"
  sev_if_fail: P0

- id: §36A-11
  check: "Error state có operation meaning"
  test: "Error message nêu OPERATION failed + retry"
  evidence: "'Không tải được danh sách. [Thử lại]'"
  sev_if_fail: P0

- id: §36A-12
  check: "Loading state có source operation"
  test: "Skeleton tương ứng nội dung đang load"
  evidence: "KPI skeleton + table skeleton + chart skeleton"
  sev_if_fail: P0
```

### §36B — Canonical Standard (13 items = HOM-001 quality)

```yaml
- id: §36B-1
  check: "CSS dùng --uk-app-* tokens (không hardcode màu)"
  test: "Tìm hex color trong CSS — không có (trừ token def)"
  sev_if_fail: P0

- id: §36B-2
  check: "CSS header comment: Screen type · pattern · density · anchor · domain trace"
  test: "Đầu <style> có /* @screen S5 | @pattern master-detail | @density D2 | @anchor form | @domain ACC-005 */"
  sev_if_fail: P1

- id: §36B-3
  check: "I18N service: i18n.getText('XXX000_N') + đầy đủ keys trong bundle"
  test: "Mọi text = i18n.getText, có đủ key trong vi.json + en.json"
  sev_if_fail: P0

- id: §36B-4
  check: "5-layer architecture: I18N → DomainDS → DialogService → MockService → ComponentFactory → ScreenController"
  test: "Mỗi layer có 1 section rõ ràng"
  sev_if_fail: P0

- id: §36B-5
  check: "State machine: INITIAL → LOADING → LOADED → ERROR"
  test: "Có state object + transition logic"
  sev_if_fail: P0

- id: §36B-6
  check: "Skeleton loaders cho mọi vùng (KPI · table · chart · alerts)"
  test: "Mỗi vùng có skeleton class"
  sev_if_fail: P0

- id: §36B-7
  check: "Empty state: domain-meaningful message"
  test: "Empty có text + hint navigation"
  sev_if_fail: P0

- id: §36B-8
  check: "Error state: error message + retry button"
  test: "Error có text + button retry"
  sev_if_fail: P0

- id: §36B-9
  check: "ECharts: lazy-load + SVG fallback (nếu có chart)"
  test: "Dùng _loadEcharts() promise pattern, có SVG fallback"
  sev_if_fail: P0

- id: §36B-10
  check: "Component Factory: tất cả component qua factory, không inline HTML trong script"
  test: "ComponentFactory.createXxx() dùng cho mọi element"
  sev_if_fail: P0

- id: §36B-11
  check: "A11Y: ARIA roles + sr-only captions + keyboard + status symbol + color"
  test: "role=grid, aria-selected, status symbol + color (không chỉ màu)"
  sev_if_fail: P0

- id: §36B-12
  check: "domain/design.md §6.1 Screen Item Traceability ≥ 30 items"
  test: "Bảng trace có ≥30 rows"
  sev_if_fail: P0

- id: §36B-13
  check: "Không có fake UI (card trang trí, KPI không nguồn, button không UC)"
  test: "Mỗi element trace được ít nhất 1 trong: DTO/UC/Rule/State"
  sev_if_fail: P0
```

### §36D — I18N Compliance (5 items)

```yaml
- id: §36D-1
  check: "Tất cả user-visible text có i18n key"
  test: "Mọi text trong HTML = i18n.getText('KEY')"
  sev_if_fail: P0

- id: §36D-2
  check: "i18n value = user-facing language, không dev shorthand"
  test: "Không có DPO, asOf, #19, DATA-04, BQ, CERT trong vi.json"
  sev_if_fail: P0

- id: §36D-3
  check: "vi.json và en.json có cùng keys"
  test: "Diff key set = 0"
  sev_if_fail: P0

- id: §36D-4
  check: "HTML chỉ dùng i18n.getText(), không hardcode text"
  test: "Tìm '>' + '<' + text thuần → fail"
  sev_if_fail: P0

- id: §36D-5
  check: "SPEC.md wire dùng user-facing labels, không dev term"
  test: "ASCII art wire dùng label đầy đủ"
  sev_if_fail: P0
```

### §A2.1 — Canonical Ratio (10 items)

```yaml
- id: R-01
  check: "Container max-width = 1400px"
  sev_if_fail: P0
- id: R-02
  check: "Container padding = 24px"
  sev_if_fail: P0
- id: R-03
  check: "Section gap = 15px (var(--uk-app-gap))"
  sev_if_fail: P0
- id: R-04
  check: "KPI strip = grid 4-col (calc((100% - 3×12px)/4) = 329px)"
  sev_if_fail: P0
- id: R-05
  check: "Pair pane = (1352-12)/2 = 670px"
  sev_if_fail: P0
- id: R-06
  check: "Table TH/TD padding = 8px 16px hoặc 10px 14px"
  sev_if_fail: P0
- id: R-07
  check: "Button height = 36px"
  sev_if_fail: P0
- id: R-08
  check: "Card radius = 10px"
  sev_if_fail: P1
- id: R-09
  check: "Card padding = 16px"
  sev_if_fail: P1
- id: R-10
  check: "Chart height = 320px (fixed, không min-height)"
  sev_if_fail: P1
```

### LINT-F (Financial UX)

```yaml
- id: F-1
  check: "Số có kỳ/đơn vị"
  sev_if_fail: P0
- id: F-2
  check: "Biến động có baseline"
  sev_if_fail: P0
- id: F-3
  check: "Số dùng fmtNum/fmtMoney, không raw toFixed"
  sev_if_fail: P0
```

### LINT-IA (Information Architecture)

```yaml
- id: IA-1
  check: "Một primary purpose"
  sev_if_fail: P0
- id: IA-2
  check: "Câu mục đích 'Để ...' có"
  sev_if_fail: P0
- id: IA-3
  check: "PRIMARY anchor rõ (TABLE xor CHART xor FORM xor DETAIL xor SUMMARY)"
  sev_if_fail: P0
- id: IA-4
  check: "Selection → detail rõ"
  sev_if_fail: P0
- id: IA-5
  check: "Filter trước result"
  sev_if_fail: P0
- id: IA-6
  check: "Action gắn result đang thấy"
  sev_if_fail: P0
```

### LINT-UX (UX)

```yaml
- id: UX-1
  check: "Function area NGAY dưới page header (FA-001)"
  sev_if_fail: P0
- id: UX-2
  check: "Không có button function ở cuối page (FA-002)"
  sev_if_fail: P0
- id: UX-3
  check: "Không 10-15 button ngang hàng"
  sev_if_fail: P0
- id: UX-4
  check: "Modal ngắn (không nhét chart/bảng lớn)"
  sev_if_fail: P0
- id: UX-5
  check: "Không 'card card card' không hierarchy"
  sev_if_fail: P0
```

---

## 8. P0 LINT MASTER (rút gọn, dùng khi cần)

Khi cần audit nhanh, chạy bảng này trước:

| ID | Check | Fail signal |
|---|---|---|
| L1 | Câu mục đích | SPEC.md §1 không có "Để ..." |
| L2 | Primary = task | Primary region không phải task đã tuyên bố |
| F1 | Số có kỳ/đơn vị | "10M" trần trụi |
| F2 | Biến động có baseline | "+5" không có "so với kỳ trước" |
| F3 | Raw number | toFixed(2) trong template |
| R-01 | Container 24px | padding: 16px / 20px |
| R-02 | Section gap 15px | gap: 10px / 20px |
| R-03 | KPI grid 4-col | display: flex (KPI strip) |
| R-04 | KPI value 24px | font-size: 18px / 28px (cho display) |
| R-06 | Table padding | padding: 6px 8px / 12px 8px |
| R-08 | Button 36px | height: 32px / 40px |
| FA-001 | Function area top | Button ở cuối page |
| I18N-002 | No dev shorthand | "DPO" / "asOf" trong i18n value |
| I18N-006 | All i18n | Hardcode text trong HTML |
| §36A-3 | Column → DTO | Column name không có trong DTO |

**Bất kỳ P0 nào fail → DONE = FAIL.**

---

## 9. AUDIT COMMAND PATTERNS

### `/fn-audit {SCREEN_ID}`

```
Mode: read-only (default)
Output: report.md hoặc console summary
```

### `/fn-audit {SCREEN_ID} --fix`

```
Mode: fix-on-request
Output: report.md + diff của những gì đã sửa
```

### `/fn-audit-all {CTX}`

```
Audit toàn bộ screen trong context (vd: ACC)
Output: summary table per screen + aggregate verdict
```

### `/fn-review-pr {PR_URL}`

```
Audit PR (nếu có GH integration)
Output: comment format
```

### `/qa-checklist`

```
Self-checklist trước khi tự báo DONE
Output: pass/fail per item
```

### `/fn-audit-excel [--batch=BATCH] [--section=SECTION]`

```
Audit Excel extraction output từ uk-doc.
Chạy automated verification (Phase 1-3) + manual Phase 4-6.
Protocol: skills/uk-review/EXCEL_AUDIT_PROTOCOL.md
Output: audit report (PASS/FAIL + findings list)
```

**Audit targets:**
- `damodaran-input-formula-bc-map.md` — cell data accuracy, formula correctness
- `doc-catalog.md` — file existence, BC status, discovery table
- `archive/docs/excel/damodaran/*.xls` — actual files on disk

**12 test cases** (TC-EXCEL-001 → TC-EXCEL-012):
TC-EXCEL-001: File existence
TC-EXCEL-002: Sheet inventory
TC-EXCEL-003: Cell value spot-check (20+ values)
TC-EXCEL-004: Formula chain verification (12 formulas)
TC-EXCEL-005: FCFF-EVA reconciliation invariant
TC-EXCEL-006: Ke = Rf + β × ERP
TC-EXCEL-007: Unrealistic value detection
TC-EXCEL-008: β_L ≥ β_U (Hamada)
TC-EXCEL-009: BC mapping traceability
TC-EXCEL-010: Cross-reference consistency
TC-EXCEL-011: Black-Scholes call value
TC-EXCEL-012: DDM stock price

**Trigger:** Sau khi uk-doc hoàn thành bất kỳ Excel read batch nào. Không chờ user nhắc.

---

## 10. COMMON MISTAKES (để second pass bắt)

### 10.1 Trace breaks

| Pattern | Dấu hiệu |
|---|---|
| Column không có DTO field | Tên column = text tự do, không thấy trong DTO |
| Button không gọi UC | onclick = inline function, không trỏ UC ID |
| Filter không gắn query | Input có name nhưng query DTO không có field đó |
| Badge không map enum | Class tự đặt (badge--ok, badge--green) không theo enum |

### 10.2 I18N breaks

| Pattern | Dấu hiệu |
|---|---|
| Hardcode text | Search ">" + ">" trong HTML, tìm text thuần |
| Missing key | en.json thiếu key mà vi.json có |
| Dev shorthand | "DPO", "asOf", "#19" trong i18n value |
| Wrong fallback | getText() trả về key thay vì label |

### 10.3 Layout breaks

| Pattern | Dấu hiệu |
|---|---|
| FA-002 violate | Function button ở cuối page |
| Hierarchy flat | Tất cả card cùng size, cùng weight |
| Leftover stretch | Panel rỗng lớn cuối page |
| Hardcode size | width: 100% không có lý do, height: 500px cho 4 row |

### 10.4 State breaks

| Pattern | Dấu hiệu |
|---|---|
| No loading state | Chỉ có loaded, không có skeleton |
| No error state | Catch exception, không show gì |
| No empty state | List rỗng → bảng trống, không message |
| Stale data | Cache 10 phút nhưng user không biết |

---

## 11. WHEN TO RUN

| Tình huống | Checklist |
|---|---|
| Trước khi báo DONE màn mới | §36A + §36B + §36D + P0 lint |
| Sau khi sửa HTML mock | §36B + §A2.1 + second pass |
| Sau khi thêm feature | Trace backward + forward |
| Trước khi code sang Vue | HTML mock = PASS |
| Sau khi code xong | Code review checklist (R-comp, R-ix) |
| I18N key mới | §36D + sync check |
| Domain thay đổi | §BA-1..5 (uk-business) |
| Layout refactor | §A2.1 pixel math + visual |

---

## 12. READ POLICY

**ĐỌC TRƯỚC:**
- `uk-design/RULES.md` §A
- `uk-design` section phù hợp (layout, screen, implementation, qa)
- `uk-business/RULES.md` §B
- `uk-code-*/RULES.md` (nếu audit code)

**KHÔNG ĐỌC (trừ khi cần):**
- `investment-architecture/*` (trừ khi audit domain)
- `archive/*`
- `backend/*`, `database/*`

---

## 13. STOP CONDITION

```
Audit DONE khi:
  - Report đã viết (markdown + JSON)
  - PASS/FAIL verdict rõ ràng
  - Evidence file:line cho mỗi finding
  - Second pass ≥ 3 findings
  - Recommendation rõ ràng

Sau khi report → STOP. KHÔNG tự fix. Chờ user.
```

---

## 14. LESSONS LEARNED

### Bug APA-002 (2026-09-02) — Lessons for uk-review

| # | Bug | Cách uk-review phải bắt được |
|---|---|---|
| **L-01** | Dev term trong i18n | §36D-2 automatic check: grep "DPO\|asOf\|#19\|DATA-04\|BQ" trong vi.json |
| **L-03** | Function buttons ở cuối page | FA-001/002 check: scan last 100 lines HTML cho `<button` |
| **L-04** | Duplicate caption | §36B-11 A11Y: check `caption` + card header có duplicate |
| **L-05** | Chart không hiển thị (CDN fail) | §36B-9: check ECharts có SVG fallback |
| **L-06** | className bug | A11Y-006: grep `className:.*'.*\s.*'` |
| **L-09** | All text = key | §36D-1: check i18nData has key + HTML uses getText |
| **L-10** | FA ở cuối page | FA-001/002 |

### Principle to avoid repeat

1. **Evidence-based, không subjective** — mỗi finding có file:line.
2. **Second pass bắt buộc** — tìm ≥3 vấn đề ẩn, không chờ user.
3. **Read-only by default** — chỉ sửa khi user yêu cầu.
4. **Phân loại rõ P0/P1/P2** — không "soft fail".
5. **Trace hai chiều** — UI ↔ DTO, không đứt mạch.

---

**Auditor = gate cuối cùng. Không qua gate = không DONE.**
