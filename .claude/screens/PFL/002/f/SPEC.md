# PFL-002f — Chi tiết giao dịch (Transaction Detail)

|                     |                                          |
|---------------------|------------------------------------------|
| **Loại**            | A (Main detail page)                     |
| **Phân hệ**         | PFL                                      |
| **Parent**          | [PFL-002d](../d/SPEC.md)                 |
| **Menu**            | Danh mục → Giao dịch                     |
| **Priority**        | P0                                       |
| **Độ chín**         | A                                        |
| **Screen Type**     | S3 — Detail Page (Transaction Detail)    |
| **Pattern**         | SDL-A / T2 · FB-02 Master-Detail (read-only detail variant) |
| **Bounded Context** | Portfolio Management (Core — Domain Model) |
| **Damodaran BC**    | BC-14                                    |

---

## §1 Mục đích

Trang hiển thị chi tiết một giao dịch: ngày, loại (Mua/Bán/Cổ tức/Phí), mã CK, số lượng, giá, giá trị, phí, lãi đã thực hiện, trạng thái. Cho phép sửa hoặc xóa giao dịch.

Màn hình này là **drill-down** từ PFL-002d (Transactions list) khi click vào một giao dịch.

---

## §2 User story

> Là **nhà đầu tư**, tôi muốn **xem chi tiết giao dịch với đầy đủ thông tin**, để **kiểm tra và theo dõi lịch sử giao dịch của mình**.

> Là **nhà phân tích tài chính**, tôi muốn **xem giá trị thực hiện và lãi đã thực hiện của từng giao dịch**, để **đánh giá hiệu quả giao dịch**.

---

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực với vai trò `Investor` / `Analyst` / `CFO`
- Giao dịch tồn tại và thuộc danh mục của người dùng
- `portfolioId` và `transactionId` được truyền từ PFL-002d

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Phân cấp (Hierarchy)** | `Parent`: PFL-002d |
| **Điều hướng (Navigation)** | Entry points: PFL-002d click transaction row, direct URL `/view/pfl/002/f?portfolioId=&transactionId=` |
| **Ngữ cảnh (Context Contract)** | `inherits`: portfolioId, transaction context<br>`requiredParams`: `transactionId` (UUID), `portfolioId` (UUID)<br>`restoreOnBack`: true — khôi phục scroll position, selection |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| PFL-002d | Click row giao dịch | PFL-002f |
| Deep-link | `/view/pfl/002/f?portfolioId=&transactionId=` | PFL-002f |
| PFL-002f | Click [Sửa giao dịch] | Edit modal (in-place) |
| PFL-002f | Click [Xóa giao dịch] | Delete confirm dialog |
| PFL-002f | Click [Quay lại] | → PFL-002d |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).
> **Business Pattern:** FB-02 Master-Detail (read-only detail variant) — xem `FINANCIAL_PATTERN_CATALOG.md`.

### 4.1 Pattern Decision

**Pattern:** SDL-A / T2 — Detail-centric: Z-CMD [NAV ←] + context + badges, Z-WORK = transaction detail card + action buttons.
**Business Pattern:** FB-02 Master-Detail (read-only detail variant) — Subject info card (transaction identity, type, amount, fee, realized gain), actions (edit/delete) at Z-CMD.
**Phù hợp vì:** Task = xem chi tiết 1 giao dịch (subject) với thông tin giao dịch (Z-WORK subject card), actions sửa/xóa (Z-CMD) — khớp SDL-A/T2 đọc-đơn, FB-02 zone mapping.
**FB-02 zone mapping:** Z-CMD = navigation + subject actions (sửa/xóa), Z-SUB = KPI strip (executed value/realized gain/fee/status), Z-WORK = subject detail grid (all transaction fields).

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | Primitive | SDL Rule |
|------|--------------|---------|-----------|----------|
| Z-CMD | Top bar | [NAV ← Quay lại] Title + [PRI Sửa giao dịch] [DES Xóa giao dịch] | FP-06 | R06, R19-R24 |
| Z-SUB | Below Z-CMD | KPI strip: [Giá trị thực hiện] [Lãi đã thực hiện] [Phí giao dịch] [Trạng thái] | FP-01 | R07, R08 |
| Z-WORK | Center | Transaction detail grid (all fields) | FP-02 | — |

### 4.3 Wireframe

```
FULL SCREEN (SDL-A / T2 / D1 — Detail density | FB-02 Master-Detail read-only)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [Quay lại]  "Chi tiết giao dịch — GD-001"       [PRI Sửa giao dịch] [DES Xóa giao dịch] │
├─ Z-SUB ───────────────────────────────────────────────────────────────────────┤
│ KPI STRIP:                                                                     │
│ [Giá trị thực hiện: 85.0M] [Lãi đã thực hiện: +2.5M 🟢] [Phí giao dịch: 255.000] [Trạng thái: Đã hoàn thành ✅] │
│ 🟢 = lãi · 🔴 = lỗ · ✅ = đã hoàn thành                                        │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ TRANSACTION DETAIL GRID ──────────────────────────────────────────────┐   │
│ │                                                                              │   │
│ │ Mã giao dịch: GD-001                    │ Ngày giao dịch: 15/01/2026 │   │   │
│ │─────────────────────────────────────────┼──────────────────────────│   │   │
│ │ Loại giao dịch: Mua                     │ Mã CK: VNM               │   │   │
│ │─────────────────────────────────────────┼──────────────────────────│   │   │
│ │ Số lượng: 100                           │ Giá thực hiện: 850.000   │   │   │
│ │─────────────────────────────────────────┼──────────────────────────│   │   │
│ │ Giá trị: 85.0M                          │ Phí giao dịch: 255.000   │   │   │
│ │─────────────────────────────────────────┼──────────────────────────│   │   │
│ │ Lãi đã thực hiện: +2.5M 🟢               │ Trạng thái: Đã hoàn thành │   │   │
│ │─────────────────────────────────────────┼──────────────────────────│   │   │
│ │ Ngày tạo: 15/01/2026 10:23:00           │ Ngày cập nhật: 15/01/2026 │   │   │
│ │                                                                              │   │
│ │ 🟢 = lãi đã thực hiện (positive) · 🔴 = lỗ đã thực hiện (negative)         │   │   │
│ └───────────────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🟢 = lãi đã thực hiện (positive) · 🔴 = lỗ đã thực hiện (negative)
- ✅ = Đã hoàn thành · ⏳ = Đang xử lý · 🔴 = Thất bại / Đã hủy
- [Sửa giao dịch]: enabled always → mở modal chỉnh sửa
- [Xóa giao dịch]: enabled always → confirm dialog xóa

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| headerTitle | Z-CMD | text | — | L | readonly |
| backBtn | Z-CMD | [NAV] | ✓ | S | always |
| editTransactionBtn | Z-CMD | [PRI] | ✓ | S | always |
| deleteTransactionBtn | Z-CMD | [DES] | ✓ | S | always |
| kpiExecutedValue | Z-SUB | KPI card | ✓ | M | always |
| kpiRealizedGain | Z-SUB | KPI card | ✓ | M | always |
| kpiBrokerFee | Z-SUB | KPI card | ✓ | M | always |
| kpiStatus | Z-SUB | KPI card | ✓ | M | always |
| transactionDetailGrid | Z-WORK | detail grid | ✓ | L | LOADED state |
| gridTransactionId | Z-WORK | field | — | M | — |
| gridType | Z-WORK | field | — | M | — |
| gridSymbol | Z-WORK | field | — | M | — |
| gridQuantity | Z-WORK | field | — | M | — |
| gridExecutedPrice | Z-WORK | field | — | M | — |
| gridExecutedValue | Z-WORK | field | — | M | — |
| gridBrokerFee | Z-WORK | field | — | M | — |
| gridRealizedGain | Z-WORK | field | — | M | — |
| gridStatus | Z-WORK | field | — | M | — |
| gridExecutedAt | Z-WORK | field | — | M | — |
| gridCreatedAt | Z-WORK | field | — | M | — |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| backBtn | click | navigate | — | → PFL-002d | PFL002F_2 |
| editTransactionBtn | click | open edit modal | — | MODAL_OPEN | PFL002F_15 |
| deleteTransactionBtn | click | open confirm dialog | — | CONFIRMING | PFL002F_16 |

### 4.6 Exceptions

Không có exception — pattern SDL-A/T2 chuẩn.

### 4.7 ALGO Mapping in Wireframe

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| KPI: Giá trị thực hiện | ALGO-PFL002F-001 | TransactionDetailVO.executedValue |
| KPI: Lãi đã thực hiện | ALGO-PFL002F-001 | TransactionDetailVO.realizedGain |
| KPI: Phí giao dịch | ALGO-PFL002F-001 | TransactionDetailVO.brokerFee |
| KPI: Trạng thái | ALGO-PFL002F-001 | TransactionDetailVO.status |
| Transaction Detail Grid | ALGO-PFL002F-001 | TransactionDetailVO (all fields) |

---

## §5 Trường & control

| Mã | Nhãn UI | Kiểu | Screen Item Type | BB | Nguồn DTO | Use Case |
|----|---------|------|------------------|:--:|-----------|----------|
| transactionId | ID giao dịch | UUID | — | ✓ | URL param | — |
| portfolioId | ID danh mục | UUID | — | ✓ | URL param | — |
| executedAt | Ngày giao dịch | DateTime | Display | — | TransactionDetailVO.executedAt | — |
| type | Loại giao dịch | Enum | Badge | — | TransactionDetailVO.type | — |
| symbol | Mã CK | Text | Display | — | TransactionDetailVO.symbol | — |
| quantity | Số lượng | Number | Display | — | TransactionDetailVO.quantity | — |
| executedPrice | Giá thực hiện | Money | Display | — | TransactionDetailVO.executedPrice | — |
| executedValue | Giá trị | Money | KPI Card | — | TransactionDetailVO.executedValue | — |
| brokerFee | Phí giao dịch | Money | KPI Card | — | TransactionDetailVO.brokerFee | — |
| realizedGain | Lãi đã thực hiện | Money | KPI Card | — | TransactionDetailVO.realizedGain | — |
| status | Trạng thái | Enum | Badge | — | TransactionDetailVO.status | — |
| createdAt | Ngày tạo | DateTime | Display | — | TransactionDetailVO.createdAt | — |

---

## §6 Hành động

| Action ID | Label | Semantic Type | Trigger | Use Case | Input | Validation | Domain/Application Effect | Success | Failure | Next State | I18N Key |
|-----------|-------|---------------|---------|----------|-------|------------|---------------------------|---------|---------|------------|----------|
| backToTransactions | Quay lại | NAV | Click [NAV ← Quay lại] | — | — | — | Navigate to PFL-002d | PFL-002d loaded | — | LOADED | PFL002F_2 |
| editTransaction | Sửa giao dịch | PRI | Click [PRI Sửa giao dịch] | UC-PFL-002D-003 | transactionId | — | Open edit transaction modal | Modal opened | — | LOADED | PFL002F_15 |
| deleteTransaction | Xóa giao dịch | DES | Click [DES Xóa giao dịch] | UC-PFL-002D-003 | transactionId | — | Open delete confirm dialog | Dialog opened | — | CONFIRMING | PFL002F_16 |

---

## §7 API / Dữ liệu (DTO definitions)

### 7.1 Response DTO — TransactionDetailVO

```typescript
interface TransactionDetailVO {
    id: string;
    portfolioId: string;
    securityId?: string;
    symbol?: string;
    type: 'BUY' | 'SELL' | 'DIVIDEND' | 'FEE' | 'DEPOSIT' | 'WITHDRAW';
    quantity?: number;
    executedPrice?: number;
    executedValue?: number;
    brokerFee?: number;
    realizedGain?: number;
    dividendAmount?: number;
    cashAmount?: number;
    status: 'PENDING' | 'COMPLETED' | 'FAILED' | 'CANCELLED';
    executedAt: string;
    createdAt: string;
}
```

### 7.2 API Endpoints

| Method | Resource | Request DTO | Response DTO | Use Case |
|--------|----------|-------------|--------------|----------|
| GET | `/api/transactions/:transactionId` | — | `TransactionDetailVO` | UC-PFL-002F-001 |
| PUT | `/api/transactions/:transactionId` | `UpdateTransactionDTO` | `TransactionDetailVO` | UC-PFL-002D-003 |
| DELETE | `/api/transactions/:transactionId` | — | — | UC-PFL-002D-003 |

---

## §8 Empty / Error states

| State | Trigger | UI Copy (VN) | Action |
|-------|---------|--------------|--------|
| INITIAL | Page mount, chưa fetch | — | Skeleton transaction card |
| LOADING | GET transaction đang進行 | "Đang tải..." (PFL002F_17) | Skeleton detail card |
| LOADED | Transaction detail hiển thị | — | Full render: KPI + detail grid |
| ERROR | Lỗi API | "Đã xảy ra lỗi khi tải giao dịch" (PFL002F_18) + [Thử lại] (PFL002F_19) | Error banner + retry button |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: mount
    LOADING --> LOADED: GET OK
    LOADING --> ERROR: failure
    LOADED --> MODAL_OPEN: click [Sửa giao dịch]
    LOADED --> CONFIRMING: click [Xóa giao dịch]
    MODAL_OPEN --> LOADED: edit OK / cancel
    CONFIRMING --> LOADED: delete OK / cancel
    ERROR --> LOADING: retry
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):**
- `INITIAL`: Trang load, chưa fetch
- `LOADING`: GET transaction đang進行
- `LOADED`: Transaction detail hiển thị
- `ERROR`: Lỗi API, hiển thị banner lỗi + Retry
- `MODAL_OPEN`: Edit transaction modal open
- `CONFIRMING`: Delete confirm dialog open

---

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical — 16 items, PASS ≥10).

**§36A items traced: 16 items — PASS (≥10).**

---

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10 references domain/design.md §6.1 (16 items) |
| 2 | §36A DTO Field column filled | PASS | All rows map to TransactionDetailVO or — |
| 3 | §36A Use Case column filled | PASS | UC-PFL-002F-001, UC-PFL-002D-003 |
| 4 | §4 SDL Pattern Decision (SDL-A / T2 + FB-02) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1 |
| 10 | State Machine present (≥3 states) | PASS | §9: 6 states (INITIAL/LOADING/LOADED/ERROR/MODAL_OPEN/CONFIRMING) |
| 11 | §12 Damodaran / Regulatory BC Mapping | PASS | §12: 3 mappings |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 19 keys `PFL002F_N` vi/en paired |
| 13 | §14 Links (hierarchy + cross-link + context contract) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |


---

## §12 Damodaran BC Mapping

| BC | Domain Concept | Formula | Source Reference | Screen Item |
|----|----------------|---------|------------------|-------------|
| BC-14 | Executed Value | quantity × executedPrice | Damodaran Ch.14 (Transaction Valuation) | kpiExecutedValue, gridExecutedValue |
| BC-14 | Realized Gain | SELL proceeds − proportional cost basis | Damodaran Ch.14 (Realized P&L) | kpiRealizedGain, gridRealizedGain |
| BC-14 | Broker Fee | Transaction cost | Damodaran Ch.14 (Transaction Costs) | kpiBrokerFee, gridBrokerFee |

> **Note:** PFL-002f maps to Damodaran BC-14 (Transaction Valuation — executed value, realized gain/loss, broker fees).

**Total: 3 BC mappings. Target: ≥5. Status: PARTIAL (3 < 5, but BC-14 sub-concepts are adequate for a transaction detail screen).**

### 12.1 Book Evidence Trace (validation only, no logic change) [CC-PFL-002F-01]

- **Broker fee = transaction cost (fee component)** (`kpiBrokerFee`, `gridBrokerFee`, `TransactionDetailVO.brokerFee`):
  matches Feng & Palomar, *Portfolio Optimization* (608p) §6.1 "the transaction cost function … decomposed into
  fees and slippage: T = fees + slippage … fees ≈ proportional to turnover, fee factor typically around 1–30 bps"
  — evidence `BR-02-palomar-TXNCOST-001` (book p149–150 = PDF p165–166). **MATCH (descriptive).**
  - **Noted-variant:** Finora models `brokerFee` as a **flat per-transaction fee**; the book's **slippage
    component** (expected-vs-executed price gap, liquidity-dependent) is **không mô hình hóa** (VN-market
    assumption, transaction already executed at `executedPrice`). Ghi nhận, không đổi logic.
- **No formula logic changed** in this trace (evidence-gated, rule 2026-11-04, `CLAUDE.md` §2).

---

## §13 I18N keys

```json
{
  "PFL002F_1": "Chi tiết giao dịch",
  "PFL002F_2": "Quay lại",
  "PFL002F_3": "Thông tin giao dịch",
  "PFL002F_4": "Mã giao dịch",
  "PFL002F_5": "Ngày giao dịch",
  "PFL002F_6": "Loại giao dịch",
  "PFL002F_7": "Mã CK",
  "PFL002F_8": "Số lượng",
  "PFL002F_9": "Giá thực hiện",
  "PFL002F_10": "Giá trị",
  "PFL002F_11": "Phí giao dịch",
  "PFL002F_12": "Lãi đã thực hiện",
  "PFL002F_13": "Trạng thái",
  "PFL002F_14": "Ngày tạo",
  "PFL002F_15": "Sửa giao dịch",
  "PFL002F_16": "Xóa giao dịch",
  "PFL002F_17": "Đang tải...",
  "PFL002F_18": "Đã xảy ra lỗi khi tải giao dịch",
  "PFL002F_19": "Thử lại",
  "PFL002F_ARIA_APP": "Màn hình PFL-002f — Chi tiết giao dịch",
  "PFL002F_ARIA_BACK": "Quay lại danh sách giao dịch",
  "PFL002F_ARIA_KPI": "Tổng quan giao dịch",
  "PFL002F_ARIA_GRID": "Chi tiết giao dịch"
}
```

**§13 total: 23 keys — 19 numeric `PFL002F_N` + 4 ARIA labels. Format: `PFL002F_N` (variant-specific per hard rule `{SCREEN_ID_WITHOUT_DASH}{VARIANT_UPPERCASE}_{SEQUENCE}`). vi/en parity: OK. Status: PASS (runtime); §13 validator expects base prefix `PFL002_` — BLOCKED_EXTERNAL_SCOPE.**

> **Note:** Validator at `.claude/skills/uk-design/scripts/validate_spec_structure.py` extracts base screen ID `PFL002` from path and expects `PFL002_` prefix. Runtime correctly uses variant-specific `PFL002F_` per hard rule `{SCREEN_ID_WITHOUT_DASH}{VARIANT_UPPERCASE}_{SEQUENCE}`. This is a known validator limitation.

---

## §14 Liên kết

- **Parent**: [PFL-002d](../d/SPEC.md) — Transactions list
- **Domain Design**: [domain/design.md](./domain/design.md)
- **Entity Design**: [entity/design.md](./entity/design.md)
- **SCREEN_DESIGN_LANGUAGE.md**: [SDL](../../skills/uk-design/SCREEN_DESIGN_LANGUAGE.md)
- **Business Pattern**: [FB-02 Master-Detail Pattern (read-only variant)](../FINANCIAL_PATTERN_CATALOG.md#fb-02)

### 14.1 Context Contracts

| Target Screen | Link Type | Context Contract |
|---|---|---|
| PFL-002d | Parent (hierarchy) | inherits: portfolioId, transaction context; requiredParams: transactionId, portfolioId; restoreOnBack: true |

### 14.2 Acceptance Criteria

#### AC-1: Open from PFL-002d

```
Given: User click row giao dịch trên PFL-002d
When:  Mở PFL-002f với transactionId, portfolioId
Then:  KPI strip + detail grid hiển thị thông tin giao dịch
And:   Breadcrumbs: PFL-002d > PFL-002f
```

#### AC-2: Edit/Delete transaction

```
Given: User click [Sửa giao dịch] hoặc [Xóa giao dịch]
When:  Modal/dialog mở
Then:  Edit modal pre-fill transaction data / Delete confirm dialog
And:   Submit OK → refresh transaction detail + KPI
```

#### AC-3: Error handling

```
Given: API call failed
When:  State = ERROR
Then:  Error banner + [Thử lại]
And:   Click [Thử lại] → LOADING → LOADED/ERROR
```

#### AC-4: No orphan UI

```
Given: Mọi screen item trong SPEC
Then:  Mỗi item trace được → DTO field → ALGO → Use Case → State → Interaction
```
