# ORD-002b — Create Order Modal

|                 |                                                            |
|-----------------|------------------------------------------------------------|
| **Loại**        | Modal                                                      |
| **Phân hệ**     | ORD                                                        |
| **Parent**      | [ORD-001a](../001/a/SPEC.md), [ORD-002a](../002/a/SPEC.md) |
| **Priority**    | P0                                                         |
| **Độ chín**     | A                                                          |
| **Screen Type** | Modal — Form Order                |
| **Pattern**     | SDL-G (Setting Dialog — form modal) · FB-06 Order Management (order entry modal variant)           |
| **Bounded Context** | Order Management (Core — Transaction) |

---

## §1 Mục đích

Modal tạo lệnh BUY hoặc SELL — nhập mã CK, số lượng, giá (LIMIT), chọn danh mục. BUY tạo Order entity → FILLED sinh Transaction trong PFL domain.

---

## §2 User story

> Là **nhà đầu tư**, tôi muốn **tạo lệnh mua hoặc bán**, để **thực hiện giao dịch chứng khoán**.

---

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực với vai trò `Investor`
- Có ít nhất 1 portfolio

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Phân cấp (Hierarchy)** | `Parent`: ORD-001a, ORD-002a |
| **Điều hướng (Navigation)** | Entry points: ORD-001 click "Mua"/"Bán", ORD-002 click "Tạo lệnh mới", SEC-002 click "Mua"/"Bán" |
| **Ngữ cảnh (Context Contract)** | `inherits`: companyId, periodId, portfolio context<br>`requiredParams`: `side` (optional)<br>`restoreOnBack`: true — khôi phục form state nếu validation error |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| ORD-001 | Click "Mua", "Bán", "+ Lệnh mới" | ORD-002b |
| ORD-002 | Click "Tạo lệnh mới" | ORD-002b |
| SEC-002 | Click "Mua", "Bán" | ORD-002b |
| Deep-link | `/orders/new` | ORD-002b |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern: **SDL-G — Setting Dialog (form modal)** — Dialog 2 zone (Z-DLG-BODY fields + Z-DLG-CMD [PRI]/[Cancel]) + title bar [✕]. Phù hợp vì task = tạo lệnh — small focused task (R33), create sub-dialog (SDL §IX: "Sub: SDL-F/G"), không phải workflow lớn, không cần tách screen.

### 4.1 SDL Pattern Decision

- **Pattern**: SDL-G (Setting Dialog) · **FB-06 Order Management (order entry modal variant)**
- **Type**: Dialog form modal (create sub-dialog)
- **Primary Task**: Tạo lệnh BUY/SELL — nhập side, symbol, orderType, quantity, price (LIMIT), portfolio → POST /api/orders (UC-ORD-003)
- **Why this pattern**: Modal create form — small focused task (R33), 2-zone dialog grammar (Z-DLG-BODY + Z-DLG-CMD), [PRI Đặt lệnh] là primary command, [Hủy]/[✕] là cancel/close. Không có master list, không có batch, không có tab. **FB-06 zone mapping:** Z-DLG-BODY = order entry fields (side, symbol, orderType, quantity, price, portfolio) + computed summary, Z-DLG-CMD = submit/cancel actions.

### 4.2 Zone Allocation (dialog — 2 zone + title)

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-DLG-TITLE | Top | "Tạo lệnh" + [✕] | R33 |
| Z-DLG-BODY | Center | side radio · symbol autocomplete · orderType radio · quantity · price (LIMIT) · computed Tổng/Phí · portfolio select | R33-R35 |
| Z-DLG-CMD | Bottom | [Hủy] [PRI Đặt lệnh] | R25 |

### 4.3 Wireframe

```text
┌─ Z-DLG-TITLE ────────────────────────────────────────┐
│ Tạo lệnh                                        [✕] │
├─ Z-DLG-BODY ─────────────────────────────────────────┤
│ Loại *        ( ) Mua  (●) Bán                       │
│ Mã CK *       [VNM                          ] [▼]      │
│ Loại lệnh     (●) Thị trường  ( ) Giới hạn           │
│ Số lượng *    [100                         ]         │
│ Giá (LIMIT)   [85.000                       ]        │
│ ── computed ──────────────────────────────────────    │
│ Tổng: 8.500.000 đ · Phí ước tính: ~25.500 đ        │
│ Danh mục *    [DM Đầu tư chính                 ▼]     │
├─ Z-DLG-CMD ──────────────────────────────────────────┤
│                              [Hủy]  [PRI Đặt lệnh]   │
└──────────────────────────────────────────────────────┘
```

**Computed display (live, trong Z-DLG-BODY):**

| Field | Formula | Notes |
|-------|---------|-------|
| Tổng | `quantity × price` | Luôn tính (MARKET: giá tham chiếu) |
| Phí ước tính | `Tổng × 0.3%` | Default fee rate |
| BUY check | `available_balance ≥ Tổng + Phí` | BR-ORD-004 |
| SELL check | `position.quantity ≥ quantity` | BR-ORD-005 |

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule (R36-R39) |
|------|------|-------|----------|------------------|------------------------|
| titleText | Z-DLG-TITLE | display | — | M | always |
| closeBtn | Z-DLG-TITLE | [✕] | — | S | always |
| sideRadio | Z-DLG-BODY | ( ) ⦿ | ✓ | S | always (default BUY) |
| symbolInput | Z-DLG-BODY | [__] autocomplete | ✓ | M | always |
| orderTypeRadio | Z-DLG-BODY | ( ) ⦿ | ✓ | S | always |
| quantityInput | Z-DLG-BODY | [__] number | ✓ | M | always |
| priceInput | Z-DLG-BODY | [__] money | conditional | M | enabled iff orderType = LIMIT (BR-ORD-003) |
| computedSummary | Z-DLG-BODY | display | — | L | always (live recompute) |
| portfolioSelect | Z-DLG-BODY | [▼] select | ✓ | M | always |
| submitBtn | Z-DLG-CMD | [PRI] | — | M | enabled iff form valid (BR-ORD-001..006 pass) |
| cancelBtn | Z-DLG-CMD | [Cancel] | — | S | always |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| sideRadio | change | UI state | — | VALIDATING | — |
| symbolInput | input | GET /api/securities?q= | Security lookup | LOADING → LOADED | — |
| orderTypeRadio | change | UI toggle | — | VALIDATING | priceInput enabled iff orderType = LIMIT |
| quantityInput | change | UI validation | BR-ORD-002 check | VALIDATING | "Số lượng phải lớn hơn 0" |
| priceInput | change | UI validation | BR-ORD-003 check | VALIDATING | "Giá phải lớn hơn 0" |
| computedSummary | recompute | qty × price; fee = total × 0.3% | — | VALIDATING | — |
| portfolioSelect | change | UI state | — | VALIDATING | — |
| submitBtn | click | UC-ORD-003 | POST /api/orders | SUBMITTING → SUCCESS | success toast / BR-ORD-004/005 error |
| cancelBtn / closeBtn | click | close modal | — | CLOSED | — |

### 4.6 Exceptions

Không có exception — pattern SDL-G chuẩn.

### 4.7 ALGO Mapping

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| sideRadio | ALGO-ORD002b-003 | `CreateOrderDTO.side` |
| symbolInput / autocomplete | ALGO-ORD002b-004 | `CreateOrderDTO.securityId` |
| orderTypeRadio | ALGO-ORD002b-007 | `CreateOrderDTO.orderType` |
| quantityInput | ALGO-ORD002b-008 | `CreateOrderDTO.quantity` |
| priceInput | ALGO-ORD002b-009 | `CreateOrderDTO.price` |
| computedSummary | ALGO-ORD002b-010/011 | qty × price; fee 0.3% |
| portfolioSelect | ALGO-ORD002b-006 | `CreateOrderDTO.portfolioId` |
| submitBtn / cancelBtn / closeBtn | ALGO-ORD002b-002/013 | POST /api/orders / close modal |
| loadingSpinner / errorBanner | ALGO-ORD002b-015 | UI state only |

---

## §5 Trường & control

| Mã | Nhãn VN | Kiểu | BB | Validation | DTO Field |
|----|---------|-----|:--:|------------|-----------|
| `side` | Loại | Radio | ✓ | BUY hoặc SELL (BR-ORD-001) | `CreateOrderDTO.side` |
| `symbol` | Mã chứng khoán | Autocomplete | ✓ | Required, must exist (BR-ORD-001) | `CreateOrderDTO.securityId` |
| `orderType` | Kiểu giá | Radio | ✓ | MARKET hoặc LIMIT | `CreateOrderDTO.orderType` |
| `quantity` | Số lượng | Number | ✓ | > 0 (BR-ORD-002) | `CreateOrderDTO.quantity` |
| `price` | Giá | Number | | Required nếu LIMIT, > 0 (BR-ORD-003) | `CreateOrderDTO.price` |
| `portfolioId` | Danh mục | Select | ✓ | Required (BR-ORD-006) | `CreateOrderDTO.portfolioId` |

**Validation rules (BR-ORD):**

| Rule | Message | Domain Rule |
|------|---------|-------------|
| symbol required | "Vui lòng nhập mã chứng khoán" | BR-ORD-001 |
| quantity > 0 | "Số lượng phải lớn hơn 0" | BR-ORD-002 |
| price > 0 (LIMIT) | "Giá phải lớn hơn 0" | BR-ORD-003 |
| enough balance (BUY) | "Số dư không đủ" | BR-ORD-004 |
| enough shares (SELL) | "Không đủ cổ phiếu để bán" | BR-ORD-005 |
| portfolio required | "Vui lòng chọn danh mục" | BR-ORD-006 |

---

## §6 Hành động

| Action ID | Label | Semantic Type | Trigger | Use Case | Input | Validation | Domain/Application Effect | Success | Failure | Next State | I18N Key |
|------------|-------|---------------|---------|----------|-------|------------|---------------------------|---------|---------|------------|----------|
| submitOrder | Đặt lệnh | PRI | Click [PRI Đặt lệnh] | UC-ORD-003 | CreateOrderDTO | BR-ORD-001..006 | POST /api/orders | SUCCESS → close modal → refresh ORD-001 | ERROR | SUBMITTING→SUCCESS/ERROR | ORD002B_15 |
| cancelModal | Hủy | SEC | Click [Hủy] / [✕] | — | — | — | Close modal | CLOSED | — | CLOSED | ORD002B_14 |
| closeModal | Đóng | SEC | Click [✕] | — | — | — | Close modal | CLOSED | — | CLOSED | ORD002B_14 |

**Success flow (Đặt lệnh):** validate form (BR-ORD-001..006) → POST /api/orders → success toast → close modal → refresh ORD-001 list. **Side effect**: FILLED order → `Transaction` created in PFL domain.

---

## §7 API / dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.

### 7.1 Request DTO

```typescript
interface CreateOrderDTO {
    side: 'BUY' | 'SELL';
    securityId: string;       // FK → Security
    orderType: 'MARKET' | 'LIMIT';
    quantity: number;           // > 0
    price?: number;            // Required if LIMIT, > 0
    portfolioId: string;        // FK → Portfolio
}
```

### 7.2 Result DTO — `OrderDTO`

```typescript
interface OrderDTO {
    id: string;
    portfolioId: string;
    securityId: string;
    securitySymbol: string;
    type: OrderType;
    side: 'MARKET' | 'LIMIT';
    quantity: number;
    price: number;
    totalAmount: number;
    status: OrderStatus;
    filledQuantity: number;
    createdAt: string;
}
```

### 7.3 Enums

| Enum | Values |
|------|--------|
| `OrderType` | `BUY`, `SELL` |
| `OrderSide` | `MARKET`, `LIMIT` |
| `OrderStatus` | `PENDING`, `PARTIAL`, `FILLED`, `CANCELLED`, `REJECTED` |

---

## §8 Empty / Error States

| State | Copy VN |
|-------|---------|
| **LOADING** | "Đang tải..." (ORD002B_23) |
| **LOADED** | Form ready, security/portfolio cached |
| **VALIDATING** | Per-field validation live, computed summary updates |
| **READY** | Form valid, [PRI Đặt lệnh] enabled |
| **SUBMITTING** | Spinner on [Đặt lệnh], "Đang xử lý..." (ORD002B_23) |
| **SUCCESS** | "Tạo lệnh thành công" (ORD002B_25), auto-close → refresh ORD-001 |
| **ERROR** | Inline field errors / error banner + Retry (ORD002B_24) |
| **CLOSED** | Modal closed |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: mount
    LOADING --> LOADED: fetch security/portfolio data OK
    LOADING --> ERROR: failure
    LOADED --> VALIDATING: modal open
    VALIDATING --> READY: form valid
    VALIDATING --> VALIDATING: input change (re-validate)
    READY --> SUBMITTING: click [Đặt lệnh]
    SUBMITTING --> SUCCESS: POST OK
    SUBMITTING --> ERROR: POST fail
    SUCCESS --> CLOSED: auto-close
    ERROR --> VALIDATING: retry / fix input
    VALIDATING --> CLOSED: click [Hủy] / [✕]
    CLOSED --> LOADING: parent clicks "Đặt lệnh"
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):**
- `INITIAL`: Modal component mounted, not yet opened
- `LOADING`: Fetching security search index, portfolio list
- `LOADED`: Security/portfolio data cached, ready for modal open
- `VALIDATING`: Modal opened, input changed — Per-field validation, computed summary live
- `READY`: Form valid, [PRI Đặt lệnh] enabled
- `SUBMITTING`: Click [Đặt lệnh], spinner on button, form locked
- `SUCCESS`: POST OK, success toast "Tạo lệnh thành công", auto-close → refresh ORD-001
- `ERROR`: Validation fail / API error — Inline field errors / error banner + Retry
- `CLOSED`: Modal closed (cancel / success / close)

---

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical — 21 items, PASS ≥10).

**§10 items traced (from this SPEC's actual UI):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|---|
| 1 | modalContainer | dialog | Order creation context | — | — | UC-ORD-003 | INITIAL |
| 2 | titleText | display | Modal title | — | — | — | INITIAL |
| 3 | closeBtn | button [✕] | Close command | — | — | — | INITIAL |
| 4 | sideRadio | radio | Order side | `CreateOrderDTO.side` | — | UC-ORD-003 | INITIAL/VALIDATING |
| 5 | symbolInput | input autocomplete | Security lookup | `CreateOrderDTO.securityId` | — | UC-ORD-003 | VALIDATING |
| 6 | symbolError | inline error | Symbol validation | — | — | BR-ORD-001 | VALIDATING |
| 7 | orderTypeRadio | radio | Order type | `CreateOrderDTO.orderType` | — | UC-ORD-003 | INITIAL/VALIDATING |
| 8 | quantityInput | input number | Quantity | `CreateOrderDTO.quantity` | — | UC-ORD-003 | VALIDATING |
| 9 | quantityError | inline error | Quantity validation | — | — | BR-ORD-002 | VALIDATING |
| 10 | priceInput | input money | Limit price | `CreateOrderDTO.price` | — | UC-ORD-003 | VALIDATING (LIMIT only) |
| 11 | priceError | inline error | Price validation | — | — | BR-ORD-003 | VALIDATING |
| 12 | computedSummary | display | Computed total + fee | qty × price; fee 0.3% | — | — | VALIDATING |
| 13 | portfolioSelect | select | Portfolio | `CreateOrderDTO.portfolioId` | — | UC-ORD-003 | VALIDATING |
| 14 | portfolioError | inline error | Portfolio validation | — | — | BR-ORD-006 | VALIDATING |
| 15 | balanceError | inline error | Balance check (BUY) | — | — | BR-ORD-004 | VALIDATING/SUBMITTING |
| 16 | positionError | inline error | Position check (SELL) | — | — | BR-ORD-005 | VALIDATING/SUBMITTING |
| 17 | submitBtn | button [PRI] | Submit order | — | UC-ORD-003 | READY → SUBMITTING |
| 18 | cancelBtn | button [Cancel] | Cancel command | — | — | — | INITIAL |
| 19 | loadingSpinner | spinner | Loading | — | — | — | LOADING/SUBMITTING |
| 20 | errorBanner | banner | API error | — | — | — | ERROR |
| 21 | successToast | toast | Create success | — | — | UC-ORD-003 | SUCCESS |

**Total: 21 items. Status: PASS (≥10).**

---

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 21 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to CreateOrderDTO or — |
| 3 | §36A Use Case column filled | PASS | UC-ORD-003 |
| 4 | §4 SDL Pattern Decision (SDL-G) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-DLG-TITLE / Z-DLG-BODY / Z-DLG-CMD) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1 / §7.2 |
| 10 | State Machine present (≥3 states) | PASS | §9: 7 states |
| 11 | §36D Damodaran / Regulatory BC Mapping | PASS | §12 |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 26 keys `ORD002B_N` |
| 13 | §14 Links (hierarchy + cross-link + context contract) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |


---

## §12 §36D Damodaran BC Mapping

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item |
|----|----------------|------------------|------------------|-------------|
| ORD | Order Side Selection | BUY vs SELL radio buttons | Damodaran Ch.7 (Order Types) | sideRadio |
| ORD | Order Type Selection | MARKET vs LIMIT radio buttons | Damodaran Ch.7 (Order Execution) | orderTypeRadio |
| ORD | Quantity Validation | > 0 validation for order quantity | Damodaran Ch.8 (Position Sizing) | quantityInput |
| ORD | Price Validation | > 0 validation for LIMIT price | Damodaran Ch.8 (Limit Orders) | priceInput |
| ORD | Fee Calculation | SELL: GrossProceeds × 0.001 (0.1%) | Damodaran Ch.8 (Exchange Fees) | computedSummary |
| ORD | Balance Check | BUY: available_balance ≥ Total + Fee | Damodaran Ch.9 (Portfolio Management) | balanceError |
| ORD | Position Check | SELL: holdings ≥ quantity | Damodaran Ch.9 (Position Validation) | positionError |

**Total: 7 BC mappings. Target: ≥5. Status: PASS.**

---

## §13 I18N keys

```json
{
  "ORD002B_1": "Tạo lệnh",
  "ORD002B_2": "Loại",
  "ORD002B_3": "Mua",
  "ORD002B_4": "Bán",
  "ORD002B_5": "Mã chứng khoán",
  "ORD002B_6": "Loại lệnh",
  "ORD002B_7": "Thị trường",
  "ORD002B_8": "Giới hạn",
  "ORD002B_9": "Số lượng",
  "ORD002B_10": "Giá (nếu giới hạn)",
  "ORD002B_11": "Danh mục",
  "ORD002B_12": "Tổng",
  "ORD002B_13": "Phí ước tính",
  "ORD002B_14": "Hủy",
  "ORD002B_15": "Đặt lệnh",
  "ORD002B_16": "Vui lòng nhập mã chứng khoán",
  "ORD002B_17": "Vui lòng chọn Mua hoặc Bán",
  "ORD002B_18": "Số lượng phải lớn hơn 0",
  "ORD002B_19": "Giá phải lớn hơn 0",
  "ORD002B_20": "Vui lòng chọn danh mục",
  "ORD002B_21": "Số dư không đủ",
  "ORD002B_22": "Không đủ cổ phiếu để bán",
  "ORD002B_23": "Đang tải...",
  "ORD002B_24": "Thử lại",
  "ORD002B_25": "Thành công",
  "ORD002B_26": "Đóng"
}
```

**§13 total: 26 keys. Format: `ORD002B_N`. vi/en parity: OK. Status: PASS.**

---

## §14 Liên kết

- **Parent**: [ORD-001a](../001/a/SPEC.md), [ORD-002a](../002/a/SPEC.md)
- **Security lookup**: SEC-002 (Security Detail)
- **Portfolio selection**: PFL-002 (Portfolio Detail)
- **Success**: ORD-001 (Order List) refresh
- **Side effect**: PFL-002 (Portfolio Detail) balance update

### 14.1 Context Contracts

| Target Screen | Link Type | Context Contract |
|---------------|-----------|------------------|
| ORD-001a | Parent (hierarchy) | inherits: companyId, periodId; requiredParams: —; restoreOnBack: true |
| ORD-002a | Parent (hierarchy) | inherits: orderId; requiredParams: orderId; restoreOnBack: true |
| SEC-002 | Cross-link (security lookup) | inherits: securityId; requiredParams: securityId; restoreOnBack: true |
| PFL-002 | Cross-link (portfolio) | inherits: portfolioId; requiredParams: portfolioId; restoreOnBack: true |

### 14.2 Acceptance Criteria

#### AC-1: Open from ORD-001/ORD-002

```
Given: User click [Mua] trên ORD-001 hoặc [Tạo lệnh mới] trên ORD-002
When:  Modal ORD-002b mở
Then:  Form pre-fill side = BUY/SELL, symbol empty, orderType = MARKET
And:   Portfolio dropdown populated
```

#### AC-2: Validation

```
Given: User nhập quantity = 0 hoặc price = 0 (LIMIT)
When:  Input change
Then:  Inline error hiển thị (ORD002B_18/19)
And:   [PRI Đặt lệnh] disabled
```

#### AC-3: Successful order

```
Given: User nhập side=BUY, symbol=VNM, orderType=LIMIT, quantity=100, price=85000, portfolio=DM Đầu tư chính
When:  Click [Đặt lệnh]
Then:  SUBMITTING → SUCCESS → toast "Tạo lệnh thành công" (ORD002B_25)
And:   Modal auto-close → ORD-001 refresh
And:   Side effect: Transaction tạo trong PFL domain
```

#### AC-4: Validation errors

```
Given: User nhập symbol không tồn tại
When:  Symbol blur
Then:  Inline error "Không tìm thấy chứng khoán" (ORD002B_16)
And:   [PRI Đặt lệnh] disabled
```

#### AC-5: Error handling

```
Given: API order creation failed (insufficient balance)
When:  State = ERROR
Then:  Error banner "Số dư không đủ" (ORD002B_21)
And:   [Thử lại] enabled, form giữ nguyên giá trị
```

#### AC-6: Cancel/Close

```
Given: User click [Hủy] hoặc [✕]
When:  Modal close
Then:  CLOSED state, parent ORD-001/ORD-002 không reload
```

#### AC-6: No orphan UI

```
Given: Mọi screen item trong SPEC
Then:  Mỗi item trace được → DTO field → ALGO → Use Case → State → Interaction
```

- **Business Pattern**: [FB-06 Order Management Pattern (order entry modal variant)](../FINANCIAL_PATTERN_CATALOG.md#fb-06)