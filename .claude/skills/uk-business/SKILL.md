---
name: uk-business
description: >-
  Business Analyst SoT cho mọi màn hình uk.fn: bounded context, entity/VO/enum,
  relationship, business rule, use case, request/result DTO. ĐIỂM KHÁC BIỆT QUAN TRỌNG
  với skill khác: RESEARCH LÀ BƯỚC QUAN TRỌNG NHẤT — 4 vòng bắt buộc (Research
  Preparation → Multi-Source → Synthesis → Self-Critique). Mỗi financial metric phải
  được nghiên cứu từ 3+ nguồn (academic paper, Excel template như Damodaran, user
  interview, industry standard). KHÔNG phát minh domain khi chưa research kỹ.
  Phải chạy TRƯỚC uk-design. Dùng cho /fn-ba, tạo màn mới, nghiệp vụ mới.

  AUTHORITY: .claude/governance/fn-router.md §1 still lists this skill
  as the authority for "Domain design artifacts" (alongside uk-domain
  per .claude/governance/MEMORY.md). As of 2026-10-14 (Batch 5 of the
  Phase I skill-restructuring plan), `uk-domain` has been SUPERSEDED
  and its functionality consolidated into this skill. `uk-business`
  is now the SOLE canonical domain design skill. `uk-domain` is
  preserved at archive/skills-superseded/uk-domain/ for historical
  reference only.
version: 3.0
domain: SHARED
status: ACTIVE
inputs: [Damodaran Excel, Vietnamese law corpus, academic papers, user interviews, industry standards]
outputs: [bounded context, entity/VO/enum, relationship, business rule, use case, request/result DTO]
depends_on: [uk-doc, uk-research, uk-damodaran]

version: 2.0
---

# uk-business — Business Analyst SoT

## 1. PURPOSE

`uk-business` là Source of Truth cho **nghiệp vụ thuần tuý**: bounded context, entity,
value object, enum, relationship, business rule, use case, request/result DTO.

Mục tiêu cuối cùng: **mỗi dòng UI trong HTML mock (uk-design) phải trace được về một
business artifact ở uk-business** — không có UI mồ côi.

```
DOMAIN → BOUNDED CONTEXT → ENTITY / VO / ENUM → RELATIONSHIP → RULE
  → USE CASE → REQUEST DTO → RESULT DTO → (handoff to uk-design)
```

### Nguyên tắc cốt lõi

> **Không có business rule không trace được về entity/event.**

Một business rule chỉ tồn tại khi xác định được: owner (entity) · trigger (event hoặc
service call) · precondition · postcondition · side effects.

---

## 2. SCOPE

| Thuộc skill này | Phối hợp |
|---|---|
| Bounded context identification | `investment-architecture` |
| Entity / VO / Enum design | `uk-business` |
| Aggregate / business rule | `uk-business` |
| Use case | `uk-business` |
| Request DTO / Result DTO / View Model | `uk-business` + `uk-design` |
| Validation rule + error message | `uk-business` |
| Domain event | `uk-business` |
| Calculation / formula | `fn-formula` (tham chiếu) |
| **UI item, layout, button, screen** | `uk-design` (chuyển tiếp) |
| Vue/TS implementation | `uk-code-vue-domain` / `uk-code-vue-screen` |
| Audit & lint | `uk-review` |

`uk-business` KHÔNG tự quyết:
- Visual · Layout · Component · Spacing · Color
- HTML mock · wireframe · SPEC.md §3 wireframe
- Vue/TS/API code

`uk-business` chỉ chuyển tiếp khi domain + DTO chốt xong. Không deliver nửa chừng.

---

## 3. PRECEDENCE

```
USER MESSAGE
  ↓
.claude/LAW.md                 ← living domain/UI SoT, thắng mọi thứ
  ↓
investment-architecture        ← domain truth (BC, entity, rule authoritative)
  ↓
uk-business/RULES.md          ← §B: canonical BA rules
  ↓
uk-design/RULES.md            ← §A: visual rules (chỉ tham chiếu khi cần)
  ↓
archive
```

### Authority matrix

| `investment-architecture` quyết | `uk-business` quyết | `uk-design` quyết |
|---|---|---|
| Domain · Bounded Context · Aggregate | Entity/VO/Enum detail · Business rule · Use case · DTO contract | Screen item · Layout · Visual |
| Industry standard rule | Validation rule (input + business) · Error message | Component · A11y · I18N |
| Calculation | Sequence · Pre/postcondition · Side effect | Interaction · State machine |
| Domain event | Service method signature | Wireframe · Mock |

`uk-business` KHÔNG sửa entity trong `investment-architecture` — chỉ mở rộng/tham chiếu.

---

## 4. DESIGN PRINCIPLE

### 4.1 Domain trước UI

Không bắt đầu bằng "Màn này cần 5 field". Phải bắt đầu bằng:
`Account → AccountType → DescriptionCode → DescriptionCodeListQuery.search → Screen filter`

### 4.2 Business rule ≠ validation

| | Business rule | Validation |
|---|---|---|
| **Owner** | Domain (Entity/Aggregate) | Input layer (DTO) |
| **Trigger** | Event / Service call / Use case | Request boundary |
| **Failure** | Throw DomainException, emit event | Return 400 + error message |
| **Example** | INV-ACC-001: "Không được xóa Account đang có giao dịch" | V-IN-001: "Mã code phải 4 chữ số" |

### 4.3 Use case là đơn vị nghiệp vụ

Một use case = một việc kinh doanh hoàn chỉnh. KHÔNG tạo use case chỉ để bind với 1 button.

**Test**: Use case name phải trả lời được "Actor + Verb + Object":
- ✅ `RegisterDescriptionCode` (Analyst registers description code)
- ❌ `SubmitForm` (đó là button, không phải use case)

### 4.4 DTO = contract, không phải entity

| Entity | DTO |
|---|---|
| Có identity (id) | Có thể vô danh (search query) |
| Có lifecycle | Snapshot tại 1 thời điểm |
| Có invariant | Theo shape của use case |
| Persistence | Wire / Boundary |

Request DTO = input boundary. Result DTO = output boundary. View Model = projection cho UI.

---

## 5. PIPELINE — 7 STEP (bắt buộc, làm tuần tự)

> **KHÔNG ĐƯỢC NHẢY BƯỚC. MỖI BƯỚC PHẢI XONG TRƯỚC KHI SANG BƯỚC SAU.**

### Step 1: RESEARCH — Deep Research (4 vòng)

Research là bước **quan trọng nhất** của uk-business. Không research kỹ → domain sai → screen sai.

---

#### VÒNG 0 — Research Preparation (trước Vòng 1)

**Mục tiêu:** Xác định rõ WHAT cần research và WHERE để tìm.

1. **Xác định research scope:**
   - [ ] List tất cả financial metrics cần research (lấy từ user message, từ existing domain, từ screen mới)
   - [ ] Với mỗi metric, ghi rõ: "Cần biết: định nghĩa, công thức, data source, business rule"

2. **Gọi uk-doc để chuẩn bị tài liệu:**
   - [ ] Dùng lệnh `Skill('uk-doc')` để tìm và/hoặc tải tài liệu gốc:
     - Academic papers (PDF) cho financial metric definitions
     - Excel templates (Damodaran, CFA) cho formula patterns
     - Industry standards (IFRS, Vietnamese accounting standards)
   - [ ] Đọc `archive/docs/ui-excel/damodaran_financial_excel_catalog.md` để biết có sẵn gì

3. **Chuẩn bị research matrix:**

   ```yaml
   metrics_research_matrix:
     - metric: "DPO"
       definition_needed: true
       formula_needed: true
       data_source_needed: true
       business_rule_needed: true
       priority: P1
       sources:
         - type: "academic_paper"
           url: "cần tìm"
         - type: "excel_template"
           file: "damodaran_cfspread.htm"
         - type: "user_interview"
           question: "DPO bên bạn tính như thế nào?"
   ```

4. **Tạo `domain/research-plan.md`:**

   ```markdown
   # Research Plan — {Screen/Feature Name}

   ## Research Objectives
   1. [Mục tiêu research cụ thể]

   ## Metrics cần research
   | Metric | Priority | Definition | Formula | Data Source | Business Rule |
   |--------|----------|------------|---------|-------------|--------------|
   | DPO    | P1       | ✅         | ✅      | ✅          | ✅           |
   | DSO    | P1       | ✅         | ✅      | ✅          | ✅           |

   ## Nguồn tài liệu (đã có + cần tìm)
   ### Đã có
   - Damodaran Excel Catalog (archive/docs/ui-excel/)

   ### Cần tìm (gọi uk-doc)
   - [ ] Academic paper về DPO/DSO calculation
   - [ ] IFRS standard về revenue recognition
   - [ ] Vietnamese accounting guide

   ## Questions cho user
   1. "DPO bên bạn tính như thế nào?"
   2. "Công thức nào được dùng trong thực tế?"
   3. "Có benchmark/threshold nào không?"

   ## Output
   - domain/research-notes.md
   - domain/research-evidence.md (citations từ nguồn)
   ```

**Output Vòng 0:** `domain/research-plan.md` + tài liệu gốc đã download

**GATE Vòng 0:** research plan rõ ràng + nguồn tài liệu xác định → Vòng 1

---

#### VÒNG 1 — Multi-Source Research (BẮT BUỘC)

Mục tiêu: Với mỗi financial metric, thu thập từ **ít nhất 3 nguồn khác nhau**.

##### 1.1 Web Research (Google Search)

**Tìm kiếm pattern:**

```
# Định nghĩa
"DPO definition finance" site:*.edu OR site:*.org
"Days Payable Outstanding calculation"

# Formula
"DPO formula" "Accounts Payable" "COGS"
"DPO calculation example"

# Industry standard
"DPO benchmark by industry"
"Cash conversion cycle formula"

# Vietnamese context
"Kỳ thanh toán bình quân công nợ phải trả"
"Chỉ số tài chính doanh nghiệp Việt Nam"
```

**3+ nguồn bắt buộc cho mỗi metric:**

| Type | Ví dụ | Khi nào dùng |
|------|--------|---------------|
| **Academic** | CFA Institute, CFA Curriculum, Google Scholar | Định nghĩa chuẩn, formula chuẩn quốc tế |
| **Industry** | Damodaran spreadsheets, Bloomberg, Reuters | Application thực tế, Excel formula |
| **Local** | Vietnamese accounting standard, Thông tư BTC | Quy định VN, cách tính VN |
| **User** | Interview, existing spreadsheet, ERP export | Business reality bên user |

**Search checklist:**
- [ ] Tìm định nghĩa chuẩn (definition)
- [ ] Tìm công thức (formula)
- [ ] Tìm ví dụ tính toán (example)
- [ ] Tìm data source (input data)
- [ ] Tìm benchmark/threshold (business rule)
- [ ] Tìm Vietnamese variant (local context)

##### 1.2 Đọc Excel Template

Đọc Excel model không phải "mở file lên đọc" — phải có **methodology đọc có hệ thống.**

**Cách đọc Damodaran Excel (hoặc bất kỳ Excel nào):**

```
BƯỚC 1: Đọc README / Overview sheet
- Tìm mục đích của model
- Tìm input cells (thường có màu xanh/đỏ)
- Tìm output cells (thường có màu đen đậm)
- Tìm assumption cells

BƯỚC 2: Trace Formula Chain
- Từ OUTPUT đi NGƯỢC về INPUT
- Mỗi cell = 1 step trong calculation
- Ghi lại: Cell → Formula → Meaning

BƯỚC 3: Extract Key Formulas
- Copy formula (không phải value)
- Ghi lại: = cell reference + formula
- Ví dụ: DPO = AVERAGE(AP_start, AP_end) / COGS * 365

BƯỚC 4: Identify Assumptions
- Tìm hardcoded values (thường nằm riêng)
- Tìm industry-specific assumptions
- Ghi lại: Assumption → Value → Rationale

BƯỚC 5: Extract Business Rules
- Tìm IF/THEN logic trong formula
- Tìm threshold/benchmark dùng trong model
- Ghi lại: Rule → Condition → Action
```

**Excel Reading Template:**

```markdown
## Excel Model: {filename}.xls

### Source
- URL: {damodaran URL}
- File: {local path if downloaded}

### Overview
- Mục đích: {1-2 câu}
- Input cells: {list}
- Output cells: {list}

### Key Formulas (trích từ formula bar)

| Cell | Formula | Meaning |
|------|---------|---------|
| B10 | =B5/B6*365 | DPO = Avg AP / COGS per day |
| B15 | =IF(B10>60,"Warning","OK") | Business rule: DPO > 60 ngày = warning |

### Assumptions

| Cell | Value | Assumption | Rationale |
|------|-------|-----------|-----------|
| C5 | 45 | Default DPO | Industry average |
| C6 | 0.15 | Tax rate | Standard assumption |

### Data Sources

| Input | Source | Format |
|-------|--------|--------|
| Accounts Payable | Balance Sheet | Year-end value |
| COGS | Income Statement | Annual value |

### Business Rules Extracted

| Rule ID | Condition | Action |
|---------|-----------|--------|
| BR-DPO-001 | DPO > 60 days | Flag as "High" |
| BR-DPO-002 | DPO < 0 | Invalid, flag error |
```

##### 1.3 Đọc PDF / Academic Paper

**Cách đọc financial paper:**

```
BƯỚC 1: Abstract + Introduction
- Đọc abstract để hiểu paper làm gì
- Đọc introduction để hiểu tại sao metric này quan trọng

BƯỚC 2: Definition Section
- Tìm section định nghĩa metric
- Ghi lại: Definition + Source + Author观点

BƯỚC 3: Formula Section
- Tìm formula (thường trong Methodology)
- Ghi lại: Formula + Variables + Units

BƯỚC 4: Application Section
- Tìm cách áp dụng (thường có ví dụ số)
- Ghi lại: Application + Example

BƯỚC 5: Limitations
- Tìm limitations/assumptions của formula
- Ghi lại: Limitation + Impact on calculation
```

**PDF Reading Template:**

```markdown
## Paper: {title}

### Source
- URL: {link}
- Author: {author}
- Year: {year}
- Journal: {journal}

### Definition
> "{quote from paper}"

### Formula
```
{formula from paper}
```

### Variables

| Variable | Definition | Unit |
|----------|------------|------|
| X       | {def}      | {unit} |

### Application
- {How to apply in practice}

### Limitations
- {Limitations of the formula}
```

##### 1.4 User Interview

**Questions pattern:**

```
# Mở đầu
"Cho tôi biết quy trình tính {metric} ở bên bạn?"

# Định nghĩa
"Bạn định nghĩa {metric} như thế nào?"
"Trong thực tế, {metric} cho biết điều gì?"

# Formula
"Bạn dùng công thức nào?"
"Có bước nào đặc biệt không?"
"Số liệu lấy từ đâu?"

# Data source
"Accounts Payable lấy từ đâu?"
"COGS lấy từ báo cáo nào?"

# Business rule
"Có threshold nào không?"
"DPO bao nhiêu thì được coi là tốt/xấu?"
"Có policy gì liên quan?"

# Benchmark
"So sánh với ngành, bạn dùng benchmark nào?"
"Có internal benchmark không?"

# Validation
"Làm sao biết số này đúng?"
"Có reconciliation không?"
```

**Interview Notes Template:**

```markdown
## User Interview — {Date}

### Participant
- Name: {name}
- Role: {role}
- Company: {company}

### Metric: {metric}

#### Definition (theo user)
> "{quote or paraphrase}"

#### Formula (theo user)
> "{user's formula in their words}"

#### Data Sources
| Data | Source | Notes |
|------|--------|-------|
| {data} | {source} | {notes} |

#### Business Rules (theo user)
| Rule | Threshold | Action |
|------|-----------|--------|
| {rule} | {threshold} | {action} |

#### Discrepancy vs Standard
- Standard definition: {from research}
- User's practice: {from interview}
- Reconciliation: {how to handle}
```

---

#### VÒNG 2 — Research Synthesis

**Mục tiêu:** Tổng hợp 3+ nguồn → 1 định nghĩa/thực hành chuẩn.**

**Synthesis Process:**

```
1. SO SÁNH các nguồn
   - Academic definition vs Industry practice vs User practice
   - Tìm điểm giống nhau (CONSENSUS)
   - Tìm điểm khác nhau (DIVERGENCE)
   - Xác định nguyên nhân divergence

2. QUYẾT ĐỊNH standard
   - Nếu academic = industry = user → Dùng academic
   - Nếu industry ≠ user → Hỏi user chọn
   - Nếu academic ≠ industry → Dùng industry (thực tế hơn)
   - Luôn ghi lại: Quyết định + Lý do

3. GHI CHÉP EVIDENCE
   - Mỗi quyết định phải có citation từ nguồn
   - Không được "nghĩ" — phải có source
```

**Synthesis Template:**

```markdown
## Synthesis: {Metric}

### Definition Decision

| Source | Definition | Notes |
|--------|------------|-------|
| Academic (CFA) | {def} | Standard definition |
| Industry (Damodaran) | {def} | Application focus |
| User (Interview) | {def} | Local practice |

**Decision:** {chosen definition}
**Rationale:** {why this choice}

### Formula Decision

| Source | Formula | Variables |
|--------|---------|-----------|
| Academic | {formula} | {vars} |
| Industry | {formula} | {vars} |
| User | {formula} | {vars} |

**Decision:** {chosen formula}
**Rationale:** {why this choice}

### Business Rule Decision

| Source | Rule | Threshold |
|--------|------|-----------|
| Academic | {rule} | {threshold} |
| Industry | {rule} | {threshold} |
| User | {rule} | {threshold} |

**Decision:** {chosen rules}
**Rationale:** {why this choice}

### Data Source Decision

| Variable | Source | Format | Notes |
|----------|--------|--------|-------|
| {var} | {source} | {format} | {notes} |

### Evidence List

1. {source 1} — {what used from this}
2. {source 2} — {what used from this}
3. {source 3} — {what used from this}
```

---

#### VÒNG 3 — Tự đánh giá, phản biện nội bộ (BẮT BUỘC)

**Mục tiêu:** Stress-test domain trước khi chốt.**

- [ ] Cross-check với web research: entity/service có khớp industry standard?
- [ ] Cross-check: validation rule phù hợp thực tế VN?
- [ ] Stress-test: case nào sẽ break invariant?
- [ ] Stress-test: có race condition? (cùng ghi, cùng xoá)
- [ ] Stress-test: fee/amount có thể âm không? overflow không?
- [ ] Stress-test: metric có thể infinity/NaN không? (ví dụ: chia cho 0)
- [ ] Stress-test: metric có thể negative không? Có hợp lệ không?
- [ ] Gap analysis: entity/VO nào thiếu? thừa?
- [ ] Gap analysis: event nào còn hơn? đã đầy đủ chưa?
- [ ] Gap analysis: service method nào thiếu?
- [ ] Nếu có issue: quay lại Vòng 1, research thêm

**Gap Analysis Checklist:**

```
┌─────────────────────────────────────────────────────────┐
│ DOMAIN QUALITY CHECK                                    │
├─────────────────────────────────────────────────────────┤
│ Entity                                                  │
│  [ ] Mỗi entity có identity (id)?                      │
│  [ ] Mỗi entity có lifecycle (created/updated/deact)?   │
│  [ ] Mỗi entity có ít nhất 1 invariant?                │
│                                                         │
│ Metric Calculation                                       │
│  [ ] Mỗi metric có definition đầy đủ?                  │
│  [ ] Mỗi metric có formula đầy đủ?                     │
│  [ ] Mỗi metric có data source rõ?                     │
│  [ ] Mỗi metric có edge case (zero, negative, inf)?    │
│  [ ] Mỗi metric có unit/format rõ?                      │
│                                                         │
│ Business Rule                                           │
│  [ ] Mỗi rule có rationale (WHY)?                      │
│  [ ] Mỗi rule có test case?                            │
│  [ ] Mỗi rule có threshold/benchmark?                   │
│  [ ] Mỗi rule có error message?                        │
│                                                         │
│ Use Case                                                │
│  [ ] Mỗi UC có trigger cụ thể?                        │
│  [ ] Mỗi UC có precondition/postcondition?             │
│  [ ] Mỗi UC có main + alternative + exception flow?   │
│  [ ] Mỗi UC enforce ít nhất 1 rule?                    │
│                                                         │
│ Evidence                                                │
│  [ ] Mỗi definition có citation?                        │
│  [ ] Mỗi formula có source?                            │
│  [ ] Mỗi rule threshold có benchmark?                  │
│  [ ] Research notes có đủ 3+ nguồn?                   │
└─────────────────────────────────────────────────────────┘
```

**Output Vòng 3:** Gap analysis list + action plan

**GATE Vòng 3:** 0 P0 gap → Vòng 4. Có P0 → research thêm.

---

#### VÒNG 4 — Chốt domain, viết draft đầy đủ

**Mục tiêu:** Viết domain document đầy đủ.

- [ ] Viết domain draft đầy đủ **11 mục (a–k)** cho từng entity:
  - **a) Bounded Context**: tên, mô tả, nhiệm vụ, scope, consumers
  - **b) Entity**: tên, thuộc tính (từng field), id, lifecycle, invariant
  - **c) Value Object**: tên, thuộc tính, khi nào dùng
  - **d) Enum**: tên, các giá trị, nghĩa từng giá trị
  - **e) Domain Event**: tên, khi nào emit, dữ liệu đi kèm, ai consume
  - **f) Aggregate**: tên, entity root, các entity con, boundary
  - **g) Domain Service**: tên method, input, output, side effects
  - **h) CRUD operations**: tạo/cập nhật/xoá ảnh hưởng gì
  - **i) Validation rules**: từng rule, điều kiện, error message, lý do
  - **j) Invariants**: ràng buộc bất biến của aggregate
  - **k) External dependencies**: gọi service nào, event nào từ bên ngoài

- [ ] Tự kiểm tra cuối:
  - Tất cả entity có id? id có unique?
  - Tất cả event có producer + consumer?
  - Tất cả service method có input/output/side effects?
  - Tất cả validation có error message?
  - Tất cả invariant có thể bị break? nếu có thì sao?
  - Tất cả metric có definition/formula/data source?
  - Tất cả business rule có rationale + benchmark?

- [ ] Nếu còn issue: quay lại VÒNG 3

**GATE Vòng 4:** 0 issue còn lại → Step 1 DONE.

- [ ] Viết domain draft đầy đủ **11 mục (a–k)** cho từng entity:
  - **a) Bounded Context**: tên, mô tả, nhiệm vụ, scope, consumers
  - **b) Entity**: tên, thuộc tính (từng field), id, lifecycle, invariant
  - **c) Value Object**: tên, thuộc tính, khi nào dùng
  - **d) Enum**: tên, các giá trị, nghĩa từng giá trị
  - **e) Domain Event**: tên, khi nào emit, dữ liệu đi kèm, ai consume
  - **f) Aggregate**: tên, entity root, các entity con, boundary
  - **g) Domain Service**: tên method, input, output, side effects
  - **h) CRUD operations**: tạo/cập nhật/xoá ảnh hưởng gì
  - **i) Validation rules**: từng rule, điều kiện, error message, lý do
  - **j) Invariants**: ràng buộc bất biến của aggregate
  - **k) External dependencies**: gọi service nào, event nào từ bên ngoài

- [ ] Tự kiểm tra cuối:
  - Tất cả entity có id? id có unique?
  - Tất cả event có producer + consumer?
  - Tất cả service method có input/output/side effects?
  - Tất cả validation có error message?
  - Tất cả invariant có thể bị break? nếu có thì sao?

- [ ] Nếu còn issue: quay lại VÒNG 2

**GATE Step 1:** 0 issue còn lại → Step 1 DONE. Nếu còn: KHÔNG ĐI TIẾP.

---

### Step 2: DOMAIN AUDIT

Mục tiêu: so sánh entity/event/service hiện có vs cần thiết.

- [ ] Audit entity: hiện có vs cần = MISSING list
- [ ] Audit domain event: hiện có vs cần = MISSING list
- [ ] Audit service: hiện có vs cần = MISSING list
- [ ] Gap analysis chi tiết:
  - Entity nào chưa có? VO nào thiếu?
  - Event nào chưa có? Event nào thừa?
  - Service method nào chưa có?
- [ ] Ghi rõ MISSING list trong `domain/design.md §2`

**GATE Step 2:** Audit xong + MISSING list rõ → Step 2 DONE.

---

### Step 3: USE CASE DESIGN (bắt buộc trước HTML)

Mỗi use case = 1 file `domain/usecase/UC-XXX.md`.

**Template UC-XXX.md:**

```markdown
# UC-XXX: <Name>

**Actor**: <role>
**Trigger**: <event or user action>
**Outcome**: <business result>
**Frequency**: <per day / per user / rare>

## Precondition
- ...

## Postcondition
- ...

## Main flow
1. ...
2. ...
3. ...

## Alternative flow
### A1: <name>
1. ...
2. ...

## Exception
- E1: <condition> → <result>

## Business rule enforced
- INV-XXX-NNN: ...
- V-XXX-NNN: ...

## DTO

### Request
```ts
interface UCXXXRequest {
  field1: Type;  // V-XXX-NNN
}
```

### Result
```ts
interface UCXXXResult {
  data: EntityType;
  metadata: {
    asOf: ISODateTime;
    warnings: string[];
  };
}
```

## Domain event
- `DomainEventName` — khi nào emit
```

**Checklist UC:**
- [ ] Actor rõ (Analyst, System, Admin…)
- [ ] Trigger cụ thể (click "Đăng ký", scheduled job, external event)
- [ ] Precondition / Postcondition đầy đủ
- [ ] Main + Alternative + Exception flow
- [ ] Business rule enforced (trỏ ID cụ thể)
- [ ] DTO đầy đủ
- [ ] Domain event (nếu có)

**GATE Step 3:** 0 use case thiếu → Step 3 DONE.

---

### Step 4: DTO DESIGN (Request + Result + View Model)

File: `domain/dto/{CTX}-dto.md` hoặc cùng SPEC.md §9.

**Quy tắc DTO:**

1. **Request DTO**:
   - Tên field = user-facing label (không phải dev shorthand)
   - Type rõ ràng (string, number, enum, ISO date, decimal)
   - Optional vs required phân biệt rõ
   - Validation rule cho từng field (trỏ V-XXX-NNN)

2. **Result DTO**:
   - Snapshot tại thời điểm trả về
   - KHÔNG chứa internal state không cần thiết cho UI
   - Có `metadata: { asOf, warnings, version }`

3. **View Model**:
   - Projection cho screen cụ thể
   - Có thể join nhiều entity
   - Mapping từ Result DTO + reference data

**Checklist DTO:**
- [ ] Mỗi field có type + description
- [ ] Mỗi field có validation rule reference
- [ ] Mỗi Result có `metadata`
- [ ] View Model có 1-1 với screen item
- [ ] Không có field "dư" (no dead data)

**GATE Step 4:** 0 DTO thiếu → Step 4 DONE.

---

### Step 5: BUSINESS RULE & INVARIANT

File: `domain/rule/{CTX}-rules.md` hoặc trong `domain/design.md §3`.

**Format rule ID:**
- `INV-{CTX}-NNN` — Invariant (luôn đúng, không thể break)
- `BR-{CTX}-NNN` — Business rule (thực thi qua service)
- `V-{CTX}-NNN` — Validation rule (input boundary)

**Template:**

```markdown
## INV-{CTX}-001: <Name>

**Type**: Invariant (luôn đúng)
**Scope**: Aggregate {AggregateName}
**Statement**: Mỗi {X} phải {Y}.
**Rationale**: <lý do nghiệp vụ>
**Failure impact**: <hậu quả nếu break>
**How enforced**: <service method nào kiểm tra>
**How recovered**: <cách phát hiện + xử lý>

### Test case
- Input: ...
- Expected: ...

### Related
- BR-XXX-NNN: ...
- UC-XXX: ...
```

**Checklist rule:**
- [ ] Mỗi invariant có ID duy nhất
- [ ] Mỗi rule có rationale (WHY)
- [ ] Mỗi rule có test case
- [ ] Mỗi rule có related rule/UC
- [ ] Mỗi validation rule có error message (user-facing)

**GATE Step 5:** 0 rule thiếu rationale → Step 5 DONE.

---

### Step 6: HANDOFF TO uk-design

> **ĐIỀU KIỆN BẮT BUỘC:** Research phải có **`domain/research-evidence.md`** — citation từ tất cả nguồn đã dùng (academic paper, Excel template, user interview). Không có evidence = research chưa xong = **KHÔNG chuyển uk-design.**

Khi Step 1–5 xong, chuyển giao cho `uk-design`:

**Handoff checklist:**
- [ ] `domain/research-plan.md` có research plan rõ ràng
- [ ] `domain/research-notes.md` có notes tổng hợp
- [ ] `domain/research-evidence.md` có citation từ mọi nguồn (academic, Excel, user)
- [ ] `entity/design.md` có đầy đủ entity/VO/enum
- [ ] `domain/design.md` có §1 BC · §2 audit · §3 BR/INV · §4 UC · §5 DTO
- [ ] SPEC.md §9 API/DTO section có đầy đủ
- [ ] Bảng Service Algorithm Index placeholder (uk-code-vue-domain sẽ điền)
- [ ] Bảng UC Index trong `domain/design.md §4`

**Handoff message format:**

```
HANDOFF to uk-design:
- BC: {Tên}
- Entities: {list}
- UCs: {list with ID}
- BRs: {count} | INVs: {count} | VALs: {count}
- DTO ready: {yes/no}
- Open question: {nếu có}
```

**GATE Step 6:** Handoff rõ ràng → Step 6 DONE.

---

### Step 7: REVIEW GATE (tự chạy checklist)

#### §BA-1: Entity Quality

| Check | Pass criteria |
|---|---|
| Identity | Mỗi entity có id? id unique? |
| Lifecycle | Mỗi entity có rõ created/updated/deactivated? |
| Invariant | Mỗi entity có ít nhất 1 invariant? |
| Validation | Mỗi field có validation rule? |

#### §BA-2: Use Case Quality

| Check | Pass criteria |
|---|---|
| Actor | Có actor cụ thể |
| Trigger | Có trigger rõ ràng |
| Outcome | Có outcome measurable |
| Flow | Main + Alternative + Exception |
| DTO | Request + Result đầy đủ |
| Event | Domain event (nếu applicable) |

#### §BA-3: Rule Quality

| Check | Pass criteria |
|---|---|
| ID unique | Không trùng ID |
| Rationale | Mỗi rule có WHY |
| Test case | Mỗi rule có ít nhất 1 test |
| Trace | Rule trỏ được UC + Entity |
| Error message | Validation rule có message user-facing |

#### §BA-4: DTO Quality

| Check | Pass criteria |
|---|---|
| Type | Mỗi field có type rõ |
| Validation | Field có rule reference |
| No dead data | Không có field "for later" |
| Metadata | Result DTO có metadata |
| View Model | Có mapping tới screen item |

#### §BA-0: Research Quality (RESEARCH = BƯỚC QUAN TRỌNG NHẤT)

> **Không có research kỹ → domain sai → screen sai → KHÔNG chuyển uk-design.**

| Check | Pass criteria | Fail signal |
|---|---|---|
| Evidence | Mỗi metric có ≥3 nguồn khác nhau | Chỉ 1 nguồn |
| Academic | Có academic paper / CFA curriculum citation | Không có nguồn học thuật |
| Excel | Có Excel template (Damodaran) trace | Không có formula từ Excel |
| User | Có user interview notes | Không hỏi user |
| Synthesis | Có synthesis document so sánh nguồn | Chỉ copy-paste |
| Citation | `research-evidence.md` có citation đầy đủ | Không có file này |
| Discrepancy | divergence giữa nguồn được ghi nhận và reconciled | Ignored divergence |

**Research quality gate:**

```
DONE khi:
  [ ] Mỗi metric có ≥3 nguồn (academic + Excel + user)
  [ ] Mỗi nguồn có citation (URL, file, interview date)
  [ ] Có research-plan.md (Vòng 0 output)
  [ ] Có research-notes.md (Vòng 1-2 output)
  [ ] Có research-evidence.md (Vòng 2 output)
  [ ] Divergence được reconciled và ghi lý do
  [ ] Metric có: definition + formula + data source + edge case
  [ ] User đã xác nhận formula/threshold

FAIL khi:
  - Bất kỳ nguồn nào không có citation
  - Metric có <3 nguồn
  - Divergence không được reconciled
  - User chưa xác nhận
```

#### §BA-5: P0 Lint (P0 = phải fix)

| ID | Check | Pass criteria |
|---|---|---|
| B-L01 | Entity name user-facing | Không `Entity01`, `DTO_A` |
| B-L02 | UC name = Actor + Verb + Object | Không `SubmitForm`, `HandleClick` |
| B-L03 | Rule ID = INV/BR/V-{CTX}-NNN | Đúng format |
| B-L04 | Validation error message = user language | Không dev shorthand |
| B-L05 | DTO field name = user-facing | Không `fld1`, `data_arr` |
| B-L06 | UC có ít nhất 1 alternative flow | Không chỉ happy path |
| B-L07 | Domain event có producer + consumer | Không event "orphan" |
| B-L08 | External dependency ghi rõ | Không "call API" mơ hồ |

**GATE Step 7:** 0 P0 FAIL → Step 7 DONE.
- Có P0 FAIL → fix domain document, KHÔNG chuyển uk-design.
- Có P1 FAIL → ghi rõ, vẫn tiến hành.

---

## 6. DELIVERABLE — FOLDER STRUCTURE

```
.claude/screens/{CTX}/{NNN}/{a,b,c}/
├── SPEC.md
├── domain/
│   ├── design.md            ← §1 BC · §2 Audit · §3 BR/INV · §4 UC · §5 DTO · §6.1 Trace
│   ├── entity/
│   │   └── design.md        ← Entity, VO, Enum
│   ├── service/
│   │   └── ALGO-XXX.md      ← (uk-code-vue-domain sẽ viết)
│   └── usecase/
│       ├── UC-101.md
│       └── UC-102.md
├── i18n/
│   ├── vi.json
│   └── en.json
└── {ctx-nnn}.html           ← (uk-design sẽ viết)
```

**File ownership:**

| File | Owner | Edit permission |
|---|---|---|
| `domain/design.md` | uk-business | uk-business + uk-review (audit only) |
| `domain/entity/design.md` | uk-business | uk-business |
| `domain/usecase/UC-XXX.md` | uk-business | uk-business |
| `domain/service/ALGO-XXX.md` | uk-code-vue-domain | uk-code-vue-domain + uk-business |
| `i18n/*.json` | uk-code-i18n | uk-code-i18n + uk-review (audit) |
| `*.html` | uk-design | uk-design + uk-review (audit) |
| `SPEC.md` | uk-business (draft) → uk-design (final) | joint |

---

## 7. CANONICAL RULES (§B)

### §B1 — Authority & Governance

| ID | Rule | Lvl |
|---|---|---|
| AUTH-B-01 | `LAW.md` + `investment-architecture` thắng mọi thứ | M |
| AUTH-B-02 | File này canonical cho business rules, ngoài phạm vi domain authoritative | M |
| AUTH-B-03 | Mỗi rule = 1 ID = 1 nơi. Không parallel authority | M |
| AUTH-B-04 | Rule mới chỉ thêm sau **Abstraction Test** (áp dụng >1 use case, không có rule phủ) | M |
| AUTH-B-05 | **Không định nghĩa lại** DDD tactical rule. Node quyết định = `.claude/architecture/ddd/DDD-DECISION-FRAMEWORK.md` R-101…R-112. Rule trong §B2–§B7 chỉ là **profile/lint** của project, node thắng khi mâu thuẫn. Bản trùng ở `archive/docs/architecture/` đã xoá (byte-identical) | M |

### §B2 — Bounded Context

> **AUTH-B-05 (2026-10-04):** Bốn nhóm rule dưới đây (`BC-*`, `ENT-*`, `AGG-*`, `VO-*`, `EVT-*`)
> là **profile áp dụng cho project**, KHÔNG phải định nghĩa DDD.
> `fn-router.md` §1: *"No skill may redefine DDD tactical rules already defined in
> DDD-DECISION-FRAMEWORK.md."* → **node quyết định luôn là `DDD-DECISION-FRAMEWORK.md`.**
> Khi có mâu thuẫn, node thắng. Checklist dưới chỉ để lint, không để quyết.

| ID | Rule | Node quyết định | Lvl |
|---|---|---|---|
| BC-001 | Mỗi BC = một domain nghiệp vụ độc lập | R-102 | M |
| BC-002 | BC được xác định bởi ubiquitous language | R-102 | M |
| BC-003 | Không reference trực tiếp entity BC khác — phải qua published interface | R-102 | M |
| BC-004 | Tên BC = user-facing language | R-102 | M |
| BC-005 | Mỗi BC có danh sách consumers rõ ràng | R-102 | M |

**Áp dụng cho project này — 2 BC đã có code:**

| BC | Subdomain (R-101) | Trạng thái |
|---|---|---|
| `ffr` — Financial Reporting & Forecasting | Core | ✅ 6 AggregateRoot/Entity · 4 repository |
| `cval` — Corporate Finance Valuation | Core | ⬜ design-only · BC-1…15 là **capability** của BC này |

⛔ `uk.fn/fn.ctx/func` **KHÔNG phải bounded context** — 0 entity, 0 repository, 0 invariant,
0 state. Theo R-105.2 + R-101 → **Shared Calculation Kernel** (Generic).
`uk-damodaran` SKILL §5.4 · `investment-architecture/ARCHITECTURE.md` §53.

### §B3 — Entity

| ID | Rule | Node quyết định | Lvl |
|---|---|---|---|
| ENT-001 | Entity phải có identity (id) | R-103 | M |
| ENT-002 | Entity name = user-facing term, không phải DB column | R-103 | M |
| ENT-003 | Entity có lifecycle rõ (created, updated, possibly deactivated) | R-103 | M |
| ENT-004 | Entity có ít nhất 1 invariant | R-103 / R-104 | M |
| ENT-005 | Entity không chứa business rule bắt buộc của aggregate khác | R-104 | M |
| ENT-006 | Entity thuộc một aggregate duy nhất | R-104 | M |

**Phải trả lời đủ 5 tiêu chí R-103** (identity · lifecycle · responsibility · rules ·
relationships) → `≥3 = Entity`, `≤2 = Value Object`. Ghi kết quả vào `entity/design.md`
theo template `TRACEABILITY` của framework.

⛔ **Common mistake** (R-103): *"Adding redundant ID to VO (MoneyId) — opens bugs"* ·
*"Treating immutable calculated values as Entity (XIRR, VaR = Calculation Result)"*.

### §B4 — Aggregate

| ID | Rule | Node quyết định | Lvl |
|---|---|---|---|
| AGG-001 | Aggregate có một root entity | R-104 | M |
| AGG-002 | Boundary dựa trên transactional consistency | R-104 | M |
| AGG-003 | External reference chỉ tới root (FK tới root) | R-104 | M |
| AGG-004 | Aggregate có invariant tổng thể (không phải từng entity) | R-104 | M |
| AGG-005 | Domain event emit từ aggregate root | R-104 + R-106 | M |

**Quy trình R-104 bắt buộc:** list invariants → group data → chọn root → **minimize**
→ external ref by ID → validate. *"Need to modify multiple aggregates in one transaction?"*
→ sai boundary.

⛔ **Common mistake** (R-104): aggregate quá lớn · bidirectional giữa 2 aggregate ·
đặt eventually-consistent data (performance, read model) vào trong aggregate ·
*"Assuming one screen = one aggregate"*.

**Reference thật trong code** (`ffr/dom/`):

```
CashFlowActual(AggregateRoot[str])   id = period · update() · per-period consistency
FinancialOrder(AggregateRoot)        id = OrderId · guard: only DRAFT may submit
```

### §B5 — Value Object

| ID | Rule | Node quyết định | Lvl |
|---|---|---|---|
| VO-001 | VO không có identity | R-103 | M |
| VO-002 | VO bất biến (immutable) | R-103 | M |
| VO-003 | VO equality dựa trên value, không phải reference | R-103 | M |
| VO-004 | VO dùng khi: có validation riêng, có format riêng, là nhóm field logical | R-103 | M |

**VO đã verify trong code:** `CashFlowAmount` · `CashFlowPeriod` · `CashFlowPeriodKey` ·
`OpportunityCostRate`.

⛔ **Không phải VO** — tránh 3 lỗi phổ biến nhất của project:

| Tên | Đúng là | Vì sao |
|---|---|---|
| `WACC` | **Calculation Result** (R-110) | pure function `Σ(W×K×(1−t))`, stateless, deterministic |
| `Beta` | **Calculation Result** (R-110) | `Cov(Ri,Rm)/Var(Rm)` — có formula |
| `CashFlowProjection` | **Entity** | code đã có: `ffr.dom.cashflow.CashFlowForecast` |

### §B6 — Enum

> ⚠️ **Không có R-node cho Enum** → đây là rule riêng của project, không trùng framework.

| ID | Rule | Lvl |
|---|---|---|
| ENUM-001 | Enum có danh sách giá trị đầy đủ, không "default fallback" | M |
| ENUM-002 | Enum value = user-facing label (i18n trỏ về enum) | M |
| ENUM-003 | Enum thay đổi = breaking change → version DTO | R |
| ENUM-004 | Enum có JSDoc/comment giải thích từng giá trị | M |

**Enum đã verify trong code** (`ffr/dom/cashflow/`): `CashFlowCategory` ·
`CashFlowDirection` · `CashFlowSeriesGranularity` · `ForecastMode` · `OrderStatus`.

### §B7 — Domain Event

| ID | Rule | Node quyết định | Lvl |
|---|---|---|---|
| EVT-001 | Event name = past tense | R-106 | M |
| EVT-002 | Event có producer + consumer rõ ràng | R-106 | M |
| EVT-003 | Event payload = immutable snapshot | R-106 | M |
| EVT-004 | Event có metadata (occurredAt, actor, correlationId) | R-106 | M |

**Bắt buộc chọn 1 event type** (R-106): `Private` · `Public` · `Event Notification` ·
`ECST`. Ghi rõ trong `entity/design.md`.

⛔ **Common mistake** (R-106): *"Creating events for every setter (`PropertyChanged`)"* ·
*"Not every CRUD update — not `PortfolioUpdated` for every field change"* ·
publish trước DB commit (dùng Outbox) · expose private event ra ngoài BC.

**Event đã bị loại khỏi project** (2026-10-04) vì vi phạm mục trên:
`CompanyUpdated` · `IndustryChanged` · `PriceUpdated` · `StatementUploaded` ·
`StatementPeriodChanged` — tất cả là CRUD-style, **không** có business significance.

**Event hợp lệ:** `ValuationCompleted` · `CapitalStructureRecalculated` ·
`CostOfCapitalRefreshed` · `ReconciliationFailed` · `CashFlowActualRecorded` ·
`DividendReceived` · `PortfolioCreated` · `OrderExecuted` · `TaxLotAcquired`.
### §B8 — Business Rule

| ID | Rule | Lvl |
|---|---|---|
| BR-001 | Rule ID format: `INV-{CTX}-NNN` · `BR-{CTX}-NNN` · `V-{CTX}-NNN` | M |
| BR-002 | Mỗi rule có rationale (WHY) | M |
| BR-003 | Mỗi rule có test case | M |
| BR-004 | Mỗi rule trỏ được entity + UC enforce | M |
| BR-005 | Invariant luôn đúng trong mọi trạng thái | M |
| BR-006 | Business rule enforce qua service method | M |
| BR-007 | Validation rule = input boundary, error message = user-facing | M |

### §B9 — Use Case

| ID | Rule | Lvl |
|---|---|---|
| UC-001 | UC name = Actor + Verb + Object | M |
| UC-002 | UC có 1 trigger cụ thể | M |
| UC-003 | UC có precondition + postcondition | M |
| UC-004 | UC có main flow + alternative flow + exception | M |
| UC-005 | UC enforce ít nhất 1 business rule | M |
| UC-006 | UC có DTO rõ ràng | M |
| UC-007 | UC name = user-facing term (tiếng Việt/Anh nghiệp vụ) | M |

### §B10 — DTO

| ID | Rule | Lvl |
|---|---|---|
| DTO-001 | Field name = user-facing term | M |
| DTO-002 | Mỗi field có type + description | M |
| DTO-003 | Mỗi field trỏ validation rule | M |
| DTO-004 | Result DTO có `metadata: { asOf, version, warnings }` | M |
| DTO-005 | View Model = projection cho screen, có 1-1 với screen item | M |
| DTO-006 | Không field "for later" / dead data | M |
| DTO-007 | DTO immutable tại boundary | M |

### §B11 — Pipeline Discipline

| ID | Rule | Lvl |
|---|---|---|
| PIPE-001 | KHÔNG nhảy step. Step 1 phải DONE mới sang Step 2 | M |
| PIPE-002 | KHÔNG deliver khi còn P0 FAIL | M |
| PIPE-003 | KHÔNG tự phát minh rule khi không có use case enforce | M |
| PIPE-004 | KHÔNG viết SPEC.md §3 wireframe (đó là uk-design) | M |
| PIPE-005 | KHÔNG viết HTML mock (đó là uk-design) | M |
| PIPE-006 | KHÔNG implement code (đó là uk-code-*) | M |

### §B12 — Conflict Register

| ID | Conflict | Resolution |
|---|---|---|
| C-B01 | Rule ở uk-business vs uk-design | **uk-business thắng** về rule. uk-design chỉ enforce visual. |
| C-B02 | Entity ở uk-business vs investment-architecture | **investment-architecture thắng**. uk-business tham chiếu + mở rộng. |
| C-B03 | Use case name EN vs VI | **User-facing language thắng**. Hỏi user khi doubt. |
| C-B04 | DTO field naming | **snake_case** ở domain (DDD convention), `camelCase` ở code. uk-business dùng domain convention. |

---

## 8. HANDOFF CONTRACT

### uk-business → uk-design

**Artifact đầu vào cho uk-design:**
- `entity/design.md` (entity, VO, enum, relationship)
- `domain/design.md §1–5` (BC, audit, rule, UC, DTO)
- `SPEC.md` (chỉ §1, §2, §8, §9, §11 — KHÔNG §3 wireframe)
- `domain/usecase/UC-*.md`

**uk-design sẽ tạo:**
- SPEC.md §3 wireframe
- SPEC.md §4 field & control
- SPEC.md §5 table
- SPEC.md §6 chart
- SPEC.md §7 actions
- SPEC.md §10 empty/error/stale
- SPEC.md §12 visual
- `{ctx-nnn}.html`

### uk-business → uk-code-vue-domain

**Artifact đầu vào cho uk-code-vue-domain:**
- `entity/design.md`
- `domain/design.md §3` (rules)
- `domain/usecase/UC-*.md`
- SPEC.md §9 API/DTO

**uk-code-vue-domain sẽ tạo:**
- TypeScript entity/VO/enum types
- `domain/service/ALGO-XXX.md` (algorithm pseudocode)
- Domain event types
- Service method signatures

### uk-business → uk-code-i18n

**Artifact đầu vào cho uk-code-i18n:**
- UC names (Actor + Verb + Object)
- Enum values (user-facing label)
- DTO field names (user-facing label)
- Validation error messages

**uk-code-i18n sẽ tạo:**
- `i18n/vi.json`
- `i18n/en.json`
- Mapping table

---

## 9. STOP CONDITION

Sau khi tất cả đạt:

```
BC identified
  AND entities complete (id, lifecycle, invariant)
  AND VO/Enum defined with i18n
  AND BR/INV/V rules complete (rationale, test case, error message)
  AND UC complete (actor, trigger, flow, DTO, event)
  AND DTO complete (type, validation, metadata)
  AND Handoff rõ ràng
  AND §BA-5 P0 Lint = 0 FAIL
```

→ **STOP & chuyển uk-design**

Không tự: viết HTML · viết wireframe · viết code · viết rule mới khi chưa qua abstraction test.

---

## 10. WORKFLOW COMMANDS

### `/fn-ba` — Business Analyst command

```
PIPELINE:
1. Research (3 vòng) → entity/design.md draft
2. Domain audit → domain/design.md §2
3. UC design → domain/usecase/UC-*.md
4. DTO design → SPEC.md §9 + domain/dto/*
5. Rule & invariant → domain/design.md §3
6. Handoff to uk-design
7. Self-check §BA-1..5
STOP and chờ user
```

### `/fn-ba-fix` — Chỉ sửa rule/UC/DTO được yêu cầu

Không refactor lan. Không thêm entity mới khi user không yêu cầu.

### `/fn-ba-audit` — Audit domain

§BA-1..5 + B-P0 lint. Mặc định read-only. Chỉ fix khi user nói "fix".

---

## 11. LESSONS LEARNED

### Bug APA-002 (2026-09-02) — Root cause

| # | Bug | Nguyên nhân | Rule |
|---|---|---|---|
| **B-L-01** | Screen toàn placeholder `_(Khai báo sau)_` | Build screen trước domain → fake UI | **PIPE-005**: không viết HTML khi domain chưa chốt |
| **B-L-02** | Text hiển thị dev term (`DPO`, `asOf`) | uk-business không hỏi user "bạn gọi là gì" | **§B7-BR-007**: error message = user-facing |
| **B-L-03** | DTO field name = DB column name | Không tách DTO vs entity | **§B10-DTO-001**: field name user-facing |
| **B-L-04** | Rule không có rationale | Chỉ liệt kê, không giải thích WHY | **§B8-BR-002**: mỗi rule có rationale |
| **B-L-05** | UC chỉ có happy path | Thiếu alternative + exception flow | **UC-004**: main + alt + exception |
| **B-L-06** | Entity "DescriptionCode" có 0 invariant | Không stress-test domain | **ENT-004**: entity có ≥1 invariant |

### Principle to avoid repeat

1. **Domain trước UI** — không bao giờ viết HTML khi domain chưa chốt.
2. **Hỏi user ngôn ngữ** — không dùng glossary tài chính, hỏi "bạn gọi là gì".
3. **Rule có WHY** — không liệt kê rule, mỗi rule phải có rationale + test.
4. **Stress-test invariant** — đừng bỏ qua "case nào sẽ break?".
5. **UC có 3 flow** — main + alternative + exception, không chỉ happy path.
6. **DTO ≠ Entity** — field name user-facing, có metadata, không dead data.

---

**Domain correctness → Use case correctness → DTO correctness → Handoff to uk-design.**
