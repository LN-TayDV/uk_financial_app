---
name: uk-classify
description: >-
  Domain classifier — phân loại một screen, feature, hoặc task vào
  INVESTMENT_PORTFOLIO_MANAGEMENT, CORPORATE_FINANCIAL_MANAGEMENT,
  SHARED_TECHNICAL_CAPABILITY, CROSS_DOMAIN_WITH_EVIDENCE, UNKNOWN,
  hoặc DOMAIN_GAP. Đọc BC prefix từ screens/, đối chiếu với SPEC.md
  và tên file, báo cáo bằng chứng (evidence) kèm lý do. Pure read-only.
  Phải chạy TRƯỚC mọi domain-sensitive execution (uk-design, uk-code-*,
  uk-review). Dùng khi cần quyết định: (a) thuộc domain nào,
  (b) dùng skill nào, (c) đọc artifact nào, (d) gặp ambiguous task.

version: 1.0
domain: SHARED
status: ACTIVE
inputs: [screen ID (e.g. PFL-001), BC prefix (e.g. PFL), feature description, task description]
outputs: [classification result (one of the 6 enum values) with evidence, suggested skills, suggested artifacts]
depends_on: [uk-business, uk-domain, uk-design]
---

# uk-classify — Domain Classifier

> **Mục đích:** Trước khi thực hiện bất kỳ domain-sensitive work nào
> (tạo SPEC, code, review), phân loại screen/feature/task vào domain
> chính xác với bằng chứng cụ thể.
>
> **Tại sao cần:** Hai domain `INVESTMENT_PORTFOLIO_MANAGEMENT` và
> `CORPORATE_FINANCIAL_MANAGEMENT` phải được giữ tách biệt về
> business rules, DTOs, calculations, terminology, workflow. Một
> shared technical skill có thể dùng cho cả hai, nhưng inputs
> phải là domain-specific.

## §1. CLASSIFICATION ENUM

Mọi classification phải trả về **đúng một** trong 6 giá trị:

| Value | Nghĩa | Required action |
|---|---|---|
| `INVESTMENT_PORTFOLIO_MANAGEMENT` | Domain A: portfolios, securities, holdings, orders, valuations, asset allocation, investment metrics | Proceed with investment-domain inputs |
| `CORPORATE_FINANCIAL_MANAGEMENT` | Domain B: GL, AP/AR, revenue/expense, financial statements, cash flow, tax, corporate analytics | Proceed with corporate-domain inputs |
| `SHARED_TECHNICAL_CAPABILITY` | Pure technical — Vue/TS/i18n/Pinia/router/UI tokens; no domain semantics | Proceed without domain-specific inputs |
| `CROSS_DOMAIN_WITH_EVIDENCE` | Genuinely cross-domain (e.g., shared chart component used by both) with explicit evidence cited | Proceed with both inputs; document the cross-domain link |
| `UNKNOWN` | Insufficient evidence to classify | STOP. Report evidence gap. Request user input |
| `DOMAIN_GAP` | A domain-sensitive task with no authoritative artifact (no SPEC.md, no DTO, no formula) | STOP. Report gap. Do NOT invent |

## §2. BC PREFIX → DEFAULT DOMAIN TABLE

Bảng này được derive từ SPEC.md titles của các screens hiện có
(`.claude/screens/{BC}/{NNN}/a/SPEC.md`) tại thời điểm
2026-10-14. Nếu SPEC.md thay đổi, table này cần re-validate.

| BC prefix | Default domain | Evidence (mẫu) |
|---|---|---|
| `PFL` | INVESTMENT | "Danh mục đầu tư" (PFL-001, PFL-002) |
| `SEC` | INVESTMENT | "Chứng khoán", "Watchlist" (SEC-001/002/003) |
| `ORD` | INVESTMENT | "Danh sách lệnh", "Chi tiết lệnh" (ORD-001/002) |
| `APA` | CORPORATE | "Phải thu", "Phải trả", "Đối soát Thu" (APA-001/002/003) |
| `TAX` | CORPORATE | "Quản lý thuế", "Báo cáo thuế" (TAX-001/002) |
| `CFN` | CORPORATE | "DuPont", "Z-Score" (CFN-001/002) |
| `TSX` | CHECK | Có thể là trading (investment) hoặc cash transactions (corporate) — phụ thuộc từng screen |
| `ACC` | CHECK | Có thể là AR (APA-adjacent, corporate) hoặc investment accounts (investment) — phụ thuộc từng screen |
| `CAS` | CHECK | Có thể là portfolio cash (investment) hoặc corporate cash (corporate) — phụ thuộc từng screen |
| `ANL` | CHECK | "Analytics" — domain-agnostic; check mục đích sử dụng |
| `DAT` | SHARED | Date/period — cross-cutting technical |
| `FRM` | SHARED | Formula — domain-agnostic at the skill level; check formula's domain |
| `GOV` | SHARED | Governance — cross-cutting |
| `HOM` | SHARED | Home/dashboard — cross-cutting |
| `SET` | SHARED | Settings — cross-cutting |
| `SYS` | SHARED | System admin — cross-cutting |
| `UID` | SHARED | User ID — cross-cutting |

## §3. CLASSIFICATION PROCEDURE

### §3.1 Input types

The classifier accepts three kinds of input:

1. **Screen ID**: e.g., `PFL-001`, `APA-001`, `TAX-002`
2. **BC prefix**: e.g., `PFL`, `SEC`, `ORD`
3. **Free-text description**: e.g., "tính ROE theo DuPont", "thêm order panel"

### §3.2 Procedure

```
1. EXTRACT the strongest signal:
   a. If input is a screen ID (e.g., PFL-001):
      - Read .claude/screens/{BC}/{NNN}/a/SPEC.md (READ-ONLY)
      - Extract domain evidence from title and §1-§3 of SPEC.md
      - Cross-check with §2 table
   b. If input is a BC prefix only:
      - Use §2 table
      - If BC is CHECK, return CHECK and request per-screen input
   c. If input is free-text:
      - Search for keywords (Vietnamese + English):
        * Investment keywords: "danh mục", "đầu tư", "chứng khoán",
          "lệnh", "portfolio", "security", "order", "valuation",
          "asset allocation", "Damodaran", "WACC"
        * Corporate keywords: "phải thu", "phải trả", "thuế",
          "doanh thu", "chi phí", "dòng tiền", "AP", "AR",
          "receivable", "payable", "tax", "revenue", "expense",
          "DuPont", "Z-Score", "báo cáo tài chính"
        * Shared keywords: "Vue", "TS", "i18n", "Pinia", "router",
          "SCSS", "component", "table", "filter", "form"
      - Matched keyword count determines candidate domain
      - If tie or no match: UNKNOWN

2. APPLY the §2 table:
   - If BC prefix has a default domain and SPEC.md title agrees:
     -> Return that domain
   - If SPEC.md title contradicts §2 table:
     -> Return CHECK with both evidence points cited
   - If BC prefix is CHECK:
     -> Return CHECK with the per-screen reason

3. CITE evidence (mandatory):
   - For every non-CHECK classification, cite the SPEC.md file path
     and the line that supports the classification
   - For CHECK, cite the §2 table row

4. DETERMINE next action:
   - INVESTMENT: read investment-domain inputs (Damodaran,
     portfolio DTOs, investment ALGOs)
   - CORPORATE: read corporate-domain inputs (VAS/Thông tư,
     AP/AR DTOs, financial statement ALGOs)
   - SHARED: proceed without domain-specific inputs
   - CROSS_DOMAIN_WITH_EVIDENCE: read BOTH and document the link
   - UNKNOWN: STOP, report gap
   - DOMAIN_GAP: STOP, report gap, do NOT invent
```

### §3.3 Output format

```markdown
## Classification result

**Domain:** <one of 6 enum values>
**Confidence:** HIGH | MEDIUM | LOW
**Screen ID:** <if applicable>
**BC prefix:** <if applicable>

### Evidence
- <file path>:<line> — "<quoted text>"
- ...

### Suggested next skill
- <skill name> — <reason>

### Required inputs
- <artifact 1>
- <artifact 2>

### If classification is CHECK / UNKNOWN / DOMAIN_GAP
- <explanation>
- <recommended user action>
```

## §4. EXAMPLES

### Example 1: PFL-001 (high confidence INVESTMENT)

```
Domain: INVESTMENT_PORTFOLIO_MANAGEMENT
Confidence: HIGH
Screen ID: PFL-001
BC prefix: PFL

Evidence:
- .claude/screens/PFL/001/a/SPEC.md:1 — "# PFL-001 — Danh sách danh mục đầu tư"
- §2 table: PFL → INVESTMENT (default)

Suggested next skill: uk-design (screen design)
Required inputs: SPEC.md (existing), investment-domain DTOs from uk-business
```

### Example 2: APA-001 (high confidence CORPORATE)

```
Domain: CORPORATE_FINANCIAL_MANAGEMENT
Confidence: HIGH
Screen ID: APA-001
BC prefix: APA

Evidence:
- .claude/screens/APA/001/a/SPEC.md:1 — "# APA-001 — Phân tích Phải thu & Tuổi nợ"
- §2 table: APA → CORPORATE (default)

Suggested next skill: uk-design (screen design)
Required inputs: SPEC.md (existing), AP/AR DTOs from uk-business, VAS/Thông tư references
```

### Example 3: TSX-001 (CHECK — need per-screen inspection)

```
Domain: CHECK
Confidence: N/A
BC prefix: TSX

Evidence:
- §2 table: TSX → CHECK (could be trading investment or corporate cash)
- No SPEC.md title inspected (BC-level query only)

Recommended user action: provide a specific screen ID, e.g. TSX-001
```

### Example 4: "thêm filter cho Vue table" (SHARED)

```
Domain: SHARED_TECHNICAL_CAPABILITY
Confidence: HIGH
Input type: free-text

Evidence:
- Keyword match: "Vue", "filter", "table" — all SHARED technical keywords
- No investment or corporate keywords detected

Suggested next skill: uk-code-vue-screen (Vue scaffolding)
Required inputs: approved HTML mock, current Pinia store
```

### Example 5: "tính toán WACC cho công ty ABC" (ambiguous — UNKNOWN)

```
Domain: UNKNOWN
Confidence: N/A
Input type: free-text

Evidence:
- "WACC" is investment-domain (Damodaran) but applies to corporate finance too
- "công ty ABC" is corporate
- Conflicting signals — could be CROSS_DOMAIN_WITH_EVIDENCE
  if both contexts are intended

Recommended user action: clarify whether WACC is for (a) valuing
the company as an investment target (INVESTMENT), or (b) computing
the firm's cost of capital for capital budgeting (CORPORATE)
```

## §5. RULES

### §5.1 Hard rules

1. **Read-only.** This skill never modifies any file.
2. **Cite evidence.** Every non-CHECK classification must cite the
   SPEC.md file path and line that supports it.
3. **Never invent.** If evidence is missing, return UNKNOWN or
   DOMAIN_GAP. Do NOT invent domain ownership.
4. **CHECK is a valid output.** It is NOT a failure. CHECK means
   "this BC has both investment and corporate screens; per-screen
   inspection required".
5. **Honest about confidence.** HIGH only when §2 table and
   SPEC.md agree. MEDIUM when §2 table is the only signal. LOW
   when only free-text keyword matching is used.

### §5.2 What this skill does NOT do

1. Does NOT execute uk-design, uk-code, uk-review, or any other
   downstream skill. It only CLASSIFIES.
2. Does NOT modify `.claude/screens/` (PROTECTED).
3. Does NOT modify the §2 table. The table is derived from
   current SPEC.md content; if SPEC.md changes, the table is
   re-validated by a separate audit.
4. Does NOT replace domain expertise. It routes to the right
   domain inputs; it does not produce them.

## §6. CHANGELOG

- 1.0 (2026-10-14): Initial version. BC prefix table derived
  from 67 SPEC.md titles across 17 BCs (excluding `prototype/`
  and `uk-html/`).
