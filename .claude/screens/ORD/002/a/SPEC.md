# ORD-002 — Chi tiết lệnh

|                 |                              |
|-----------------|------------------------------|
| **Loại**        | Main                         |
| **Phân hệ**     | ORD                          |
| **Parent**      | [ORD-001a](../001/a/SPEC.md) |
| **Menu**        | Orders → Chi tiết            |
| **Priority**    | P0                           |
| **Độ chín**     | A                            |
| **Screen Type** | Main — Detail + Tabs         |
| **Pattern**     | SDL-A / T2 (Detail + Tabs) · FB-06 Order Management (order detail read-only variant) |
| **Bounded Context** | Order Management (Core — Transaction) |

---

## §1 Mục đích

Xem chi tiết lệnh — thông tin lệnh, fills, status. BUY/SELL orders sinh Transactions trong PFL domain khi khớp.

---

## §2 User story

> Là **nhà đầu tư**, tôi muốn **xem chi tiết lệnh với fills và status**, để **theo dõi trạng thái giao dịch**.

---

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực với vai trò `Investor`
- Lệnh tồn tại trong hệ thống

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Phân cấp (Hierarchy)** | `Parent`: ORD-001a |
| **Điều hướng (Navigation)** | Entry points: ORD-001 click order, direct URL `/orders/:id` |
| **Ngữ cảnh (Context Contract)** | `inherits`: companyId, periodId, order context<br>`requiredParams`: `orderId` (UUID)<br>`restoreOnBack`: true — khôi phục scroll position, tab selection |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| ORD-001 | Click vào lệnh | ORD-002 |
| Deep-link | `/orders/:id` | ORD-002 |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).

### 4.1 Pattern Decision

**Pattern:** SDL-A / T2 — Detail-centric · **FB-06 Order Management (order detail read-only variant)**: Z-CMD [NAV ←] + context + [Cancel], Z-WORK = status card + tab bar (Details/Fills), detail tách từ master ORD-001. Phù hợp vì task = xem chi tiết 1 lệnh + fills, không có master list bên trong, không có batch. **FB-06 zone mapping:** Z-CMD = navigation + order actions (cancel/export), Z-WORK = order detail sections + fills table.

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | [NAV ← Back] Title + [Cancel] [Cancel Order] [Export] | R06, R19-R24 |
| Z-SUB | Below Z-CMD | Account info + Balance | R07, R08 |
| Z-WORK | Center | Status card + progress bar · Tab bar (Details/Fills) · Tab panels | R07, R18 |

### 4.3 Wireframe

```
FULL SCREEN (SDL-A / T1 / D1 — Detail density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [Quay lai]  "Chi tiết lệnh GD-001"           [Sua]  [Huy lenh]  [Xuat]  │
│ Trang thai: [Da khớp ✅] ← badge                                    │
├─ Z-SUB ───────────────────────────────────────────────────────────────────────┤
│ So TK: 1234567890 (TK Chinh VND)  |  So du: 188.5M  |  Han muc: 500M  │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ ORDER DETAIL ─────────────────────────────────────────────────────────┐    │
│ │                                                                          │    │
│ │ Ma lenh: GD-001                                                        │    │
│ │ Ngay tao: 18/09/2026 10:23:00                                         │    │
│ │                                                                          │    │
│ │ Loai: [Mua ▼]                                                          │    │
│ │ Ma chung khoan: [VNM ▼]  Vinamilk                                     │    │
│ │                                                                          │    │
│ │ So luong: [____100____]                                                │    │
│ │ Gia: [__85.000__] VND  →  Thanh tien: 8.500.000 VND               │    │
│ │                                                                          │    │
│ │ Loai lenh: [Gia thi truong ▼]  (LO, MOK, MTL, ATO, PT)             │    │
│ │                                                                          │    │
│ │ Trang thai: Da khớp ✅                                                 │    │
│ │ Gia khớp: 85.000 VND (avg)                                           │    │
│ │ So luong khớp: 100 / 100                                              │    │
│ │                                                                          │    │
│ │ Thanh tien: 8.500.000 VND                                             │    │
│ │ Phí giao dich: 8.500 VND (0.1%)                                       │    │
│ │                                                                          │    │
│ │ ✅ = Da khớp · ⏳ = Cho khớp · 🔴 = Da huy                          │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ TAB: FILLS ───────────────────────────────────────────────────────────┐    │
│ │ [Chua co fill] hoặc bảng fills với: Ngay | SL | Gia | Phi | Thoi gian │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ [Sua] ← enabled iff status = PENDING/PARTIAL (BR-ORD-002-03)              │
│ [Huy lenh] ← enabled iff status = PENDING/PARTIAL (BR-ORD-002-04)        │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- ✅ = Da khớp (FILLED) — read-only
- ⏳ = Cho khớp (PENDING/PARTIAL) — editable/cancellable
- 🔴 = Da huy (CANCELLED) — read-only, struck through
- Sua disabled if status ≠ PENDING/PARTIAL
- Huy lenh disabled if status = FILLED/CANCELLED

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| backBtn | Z-CMD | [NAV] | ✓ | S | always |
| editBtn | Z-CMD | [SEC] | — | S | status: PENDING/PARTIAL |
| cancelBtn | Z-CMD | [SEC] | — | S | status: PENDING/PARTIAL |
| exportBtn | Z-CMD | [SEC] | — | S | always |
| statusBadge | Z-CMD | badge | ✓ | S | always |
| accountInfo | Z-SUB | display | — | M | always |
| balanceInfo | Z-SUB | display | — | M | always |
| tabBar | Z-WORK | tab strip | ✓ | L | always |
| detailsPanel | Z-WORK | panel | ✓ | L | tab: Details |
| fillsPanel | Z-WORK | panel | — | L | tab: Fills |
| detailFields | Z-WORK | display grid | — | L | tab: Details |
| fillsTable | Z-WORK | table | — | XL | tab: Fills |
| fillRow | Z-WORK | row | — | L | tab: Fills |
| cancelBtn | Z-WORK | [SEC] | — | S | status: PENDING/PARTIAL |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| backBtn | click | navigate | — | → ORD-001 | ORD002A_2 |
| editBtn | click | enable edit | — | EDIT_MODE | — |
| cancelBtn | click | PUT /cancel | UC-ORD-004 | CANCELLING → LOADED | ORD002A_15 |
| exportBtn | click | export | — | LOADED | ORD002A_16 |
| tabBar | click | switch tab | — | LOADED (tab changed) | — |
| cancelBtn | click | PUT /cancel | UC-ORD-004 | CANCELLING → LOADED | ORD002A_15 |
| retryBtn | click | retry fetch | — | LOADING → LOADED/ERROR | ORD002A_20 |

---

## §5 Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Domain |
|----|---------|------|:--:|----------------|
| `orderId` | Mã lệnh | Text | ✓ | URL param |
| `status` | Trạng thái | Enum | | OrderStatus enum |
| `type` | Loại | Enum | | OrderType: BUY, SELL |
| `orderType` | Kiểu giá | Enum | | OrderSide: MARKET, LIMIT |
| `symbol` | Mã CK | Text | | Security.symbol |
| `quantity` | Số lượng | Number | | Order.quantity |
| `filledQuantity` | Đã khớp | Number | | Order.filledQuantity |
| `remainingQuantity` | Còn lại | Number | | Order.remainingQuantity |
| `price` | Giá | Money | | Order.price |
| `totalAmount` | Tổng | Money | | qty × price |
| `filledAmount` | Đã khớp (tiền) | Money | | filledQty × price |
| `fee` | Phí | Money | | Transaction.fee |
| `createdAt` | Thời gian tạo | DateTime | | Order.createdAt |
| `fills` | Fills | Table | | API: /orders/:id/fills |

---

## §6 Hành động

| Action ID | Label | Semantic Type | Trigger | Use Case | Input | Validation | Domain/Application Effect | Success | Failure | Next State | I18N Key |
|-----------|-------|---------------|---------|----------|-------|------------|---------------------------|---------|---------|------------|----------|
| navBack | ← Back | NAV | Click [NAV ← Back] | — | — | — | Navigate to ORD-001 | ORD-001 loaded | — | LOADED | ORD002A_2 |
| cancelOrder | Hủy lệnh | SEC | Click [Hủy lệnh] | UC-ORD-004 | orderId | status: PENDING/PARTIAL | PUT /api/orders/:id/cancel | CANCELLING → LOADED | ERROR | CANCELLING→LOADED | ORD002A_15 |
| newOrder | Tạo lệnh mới | PRI | Click [Tạo lệnh mới] | UC-ORD-003 | — | — | Open MODAL (ORD-002b) | MODAL | — | MODAL | ORD002A_16 |
| exportOrder | Xuất | SEC | Click [Xuất] | UC-ORD-005 | orderId | — | Download order PDF | File downloaded | ERROR | LOADED | ORD002A_16 |
| tabSwitch | Tab switch | NAV | Click tab | — | — | Switch Details/Fills | LOADED (tab changed) | — | LOADED | — |
| cancelOrder | Hủy lệnh | SEC | Click [Hủy lệnh] | UC-ORD-004 | orderId | status: PENDING/PARTIAL | PUT /api/orders/:id/cancel | CANCELLING → LOADED | ERROR | CANCELLING→LOADED | ORD002A_15 |

---

## §7 API / dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.

### 7.1 Request DTO

```typescript
interface OrderDetailQuery {
    orderId: string;
}

interface CancelOrderCommand {
    orderId: string;
}
```

### 7.2 Result DTO — `OrderDTO`

```typescript
interface OrderDTO {
    id: string;
    portfolioId: string;
    securityId: string;
    securitySymbol: string;
    type: 'BUY' | 'SELL';
    side: 'MARKET' | 'LIMIT';
    quantity: number;
    price: number;
    totalAmount: number;
    status: 'PENDING' | 'PARTIAL' | 'FILLED' | 'CANCELLED' | 'REJECTED';
    filledQuantity: number;
    remainingQuantity: number;
    createdAt: string;
    updatedAt: string;
}
```

### 7.3 Result DTO — `FillDTO`

```typescript
interface FillDTO {
    id: string;
    orderId: string;
    price: number;
    quantity: number;
    amount: number;
    fee: number;
    executedAt: string;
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
| **LOADING** | "Đang tải chi tiết lệnh..." (ORD002A_19) |
| **LOADED** | Order detail loaded, tabs populated |
| **NOT_FOUND** | "Không tìm thấy lệnh này" (ORD002A_17) + [Quay lại] |
| **ERROR** | "Không thể tải/xử lý lệnh." (ORD002A_18) + [Thử lại] (ORD002A_20) |
| **CANCELLING** | Spinner on [Hủy lệnh] |
| **NOT_FOUND** | "Không tìm thấy lệnh này" + [Quay lại] |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: mount
    LOADING --> LOADED: GET /api/orders/:id OK
    LOADING --> NOT_FOUND: 404
    LOADING --> ERROR: failure
    LOADED --> CANCELLING: click [Hủy lệnh]
    CANCELLING --> LOADED: PUT /cancel OK
    CANCELLING --> ERROR: PUT fail
    LOADED --> NOT_FOUND: GET 404
    LOADED --> LOADED: tab switch
    ERROR --> LOADING: retry
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):**
- `INITIAL`: Screen mount, empty shell
- `LOADING`: GET /api/orders/:id in-flight, skeleton card + table
- `LOADED`: OrderDTO + FillDTO[] received, status card + tabs populated
- `NOT_FOUND`: GET 404, "Không tìm thấy lệnh này" + [Quay lại]
- `CANCELLING`: PUT /cancel in-flight, spinner on [Hủy lệnh], button locked
- `ERROR`: API/network failure, error banner + Retry

---

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical).

**§10 items traced (from this SPEC's actual UI):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|---|
| 1 | navBackBtn | button [NAV] | Navigation | — | — | — | LOADED |
| 2 | orderContext | display | Order identity context | `OrderDTO.id`, `type`, `securitySymbol` | — | — | LOADED |
| 3 | cancelBtn | button [Cancel] | Order cancellation | — | — | UC-ORD-004 | LOADED (PENDING/PARTIAL only) |
| 4 | statusCard | card | Order status | `OrderDTO.status` | — | — | LOADED |
| 5 | progressBar | progress bar | Fill progress | `filledQuantity` / `quantity` | — | — | LOADED (PARTIAL) |
| 6 | tabBar | tabs | View switcher | — | — | — | LOADED |
| 7 | detailsPanel | tab panel | Order details | `OrderDTO` (all fields) | — | — | LOADED |
| 8 | orderIdText | display | Order ID | `OrderDTO.id` | — | — | LOADED |
| 9 | typeBadge | badge | Order type | `OrderDTO.type` | — | — | LOADED |
| 10 | sideBadge | badge | Order side | `OrderDTO.side` | — | — | LOADED |
| 11 | symbolText | display | Security symbol | `OrderDTO.securitySymbol` | — | — | LOADED |
| 12 | quantityText | display | Quantity | `OrderDTO.quantity` | — | — | LOADED |
| 13 | filledQuantityText | display | Filled quantity | `OrderDTO.filledQuantity` | — | — | LOADED |
| 14 | remainingQuantityText | display | Remaining quantity | `OrderDTO.remainingQuantity` | — | — | LOADED |
| 15 | priceText | display | Limit price | `OrderDTO.price` | — | — | LOADED |
| 16 | totalAmountText | display | Total amount | `OrderDTO.totalAmount` | — | — | LOADED |
| 17 | filledAmountText | display | Filled amount | filledQty × price | — | — | LOADED |
| 18 | feeText | display | Fee | `fee` | — | — | LOADED |
| 19 | createdAtText | display | Created timestamp | `OrderDTO.createdAt` | — | — | LOADED |
| 20 | fillsTable | table | Fill history | `FillDTO[]` | — | — | LOADED (Fills tab) |
| 21 | fillRow | row | Fill record | `FillDTO` (full object) | — | — | LOADED (Fills tab) |
| 22 | loadingSkeleton | skeleton | Loading | — | — | — | LOADING |
| 23 | notFoundState | empty | Order not found | — | — | — | NOT_FOUND |
| 24 | errorState | banner | Load/cancel failure | — | — | UC-ORD-004 | ERROR |
| 25 | retryBtn | button [Retry] | Retry command | — | — | — | ERROR |

**Total: 25 items. Status: PASS (≥10).**

---

## §11 §36B Canonical Checklist

- [x] §36A Domain Traceability present (≥10 rows) — §10: 25 rows
- [x] §36A DTO Field column filled — All rows map to OrderDTO/FillDTO or —
- [x] §36A Use Case column filled — UC-ORD-004 on cancel/cancel-related items
- [x] §4 SDL Pattern Decision (SDL-A / T2) — §4
- [x] §4 Zone Allocation (Z-CMD / Z-WORK) — §4
- [x] §4 ASCII Wireframe (SDL glyphs) — §4.3
- [x] §4 Slot Sheet — §4.4
- [x] §4 Binding Sheet — §4.5
- [x] TypeScript DTO interfaces present — §7.1 FillDTO
- [x] State Machine present (≥3 states) — §9: 6 states
- [x] §36D Damodaran / Regulatory BC Mapping — §12
- [x] I18N keys ≥15 with screen prefix — §13: 21 keys `ORD002A_N`
- [x] §14 Links (hierarchy + cross-link + context contract) — §14
- [x] §11 checklist itself present — This section

---

## §12 Damodaran BC Mapping

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item |
|----|----------------|------------------|------------------|-------------|
| ORD | Order Lifecycle | PENDING → PARTIAL → FILLED (fill sequence) | Damodaran Ch.8 (Transaction Costs) | statusCard + fillsTable |
| ORD | Fill Processing | Each fill updates filled/remaining quantities | Damodaran Ch.8 (Clearing & Settlement) | fillsTable rows |
| ORD | Fee Calculation | Fee = filledAmount × 0.003 (0.3%) | Damodaran Ch.8 (Exchange Fees) | feeText |
| ORD | Order Cancellation | Only PENDING/PARTIAL orders can be cancelled | Damodaran Ch.8 (Market Microstructure) | cancelBtn (enabled state) |
| ORD | Fill Audit Trail | Complete history of fills with timestamps | Damodaran Ch.3 (Financial Ethics) | fillsTable (executedAt) |

**Total: 5 BC mappings. Target: ≥5. Status: PASS.**

---

## §13 I18N keys

```json
{
  "ORD002_1": "Chi tiết lệnh",
  "ORD002_2": "Quay lại",
  "ORD002_3": "ORD-001",
  "ORD002_4": "Mua VNM",
  "ORD002_5": "+ Lệnh mới",
  "ORD002_6": "Hủy lệnh",
  "ORD002_7": "Trạng thái",
  "ORD002_8": "Khớp một phần",
  "ORD002_9": "50% (50/100)",
  "ORD002_10": "Thông tin lệnh",
  "ORD002_11": "Mã lệnh",
  "ORD002_12": "Loại",
  "ORD002_13": "Order Type",
  "ORD002_13a": "Thị trường",
  "ORD002_14": "Thời gian",
  "ORD002_15": "Chứng khoán",
  "ORD002_16": "Mã",
  "ORD002_17": "Tên",
  "ORD002_18": "Giá",
  "ORD002_19": "Số lượng",
  "ORD002_20": "Yêu cầu",
  "ORD002_21": "Đã khớp",
  "ORD002_22": "Còn lại",
  "ORD002_23": "Tổng",
  "ORD002_24": "Chi tiết",
  "ORD002_25": "Fills",
  "ORD002_26": "Thông tin đầy đủ",
  "ORD002_27": "Danh mục",
  "ORD002_27a": "Danh mục chính",
  "ORD002_28": "Giá thực hiện",
  "ORD002_29": "Tổng giá trị",
  "ORD002_30": "Phí giao dịch",
  "ORD002_31": "Lịch sử Fill",
  "ORD002_32": "Thời gian",
  "ORD002_33": "Giá",
  "ORD002_34": "Số lượng",
  "ORD002_35": "Tổng",
  "ORD002_36": "Phí",
  "ORD002_37": "Khớp một phần",
  "ORD002_38": "Đã khớp",
  "ORD002_39": "Đang chờ",
  "ORD002_40": "Đã hủy",
  "ORD002_41": "Mua",
  "ORD002_42": "Bán",
  "ORD002_ARIA_APP": "Chi tiết lệnh",
  "ORD002_ARIA_TOOLBAR": "Chức năng",
  "ORD002_ARIA_TABS": "Tab chi tiết lệnh"
}
```

**§13 total: 47 keys. Format: `ORD002_N` (+ `ORD002_13a`/`27a` suffixes + ARIA). vi/en parity: OK. Status: PASS.**

---

## §14 Liên kết

- **Parent**: [ORD-001a](../001/a/SPEC.md)
- **Create Order Modal**: [ORD-002b](../b/SPEC.md)
- **Fills → Transaction (PFL domain)**: BUY/SELL fill creates Transaction record

### 14.1 Context Contracts

| Target Screen | Link Type | Context Contract |
|---------------|-----------|------------------|
| ORD-001a | Parent (hierarchy) | inherits: companyId, periodId; requiredParams: orderId; restoreOnBack: true |
| ORD-002b | Cross-link (modal) | inherits: orderId; requiredParams: orderId; restoreOnBack: true |

### 14.2 Acceptance Criteria

#### AC-1: Load order detail

```
Given: User click order row trên ORD-001
When:  GET /api/orders/:id thành công
Then:  Full detail hiển thị: identity, amount, fills, tabs
And:   Status badge hiển thị đúng (✅/⏳/🔴)
```

#### AC-2: Cancel order

```
Given: User click [Hủy lệnh] trên lệnh PENDING
When:  PUT /api/orders/:id/cancel thành công
Then:  CANCELLING → LOADED, status cập nhật CANCELLED
And:   [Hủy lệnh] disabled, [Sửa] disabled
```

#### AC-3: Not found

```
Given: OrderId không tồn tại
When:  GET /api/orders/:id trả về 404
Then:  NOT_FOUND state hiển thị "Không tìm thấy lệnh này" (ORD002A_17)
And:   [Quay lại] button navigate về ORD-001
```

#### AC-4: Tab switch

```
Given: User click tab "Fills"
When:  Tab switch
Then:  Fills table hiển thị, tab active
And:   Tab "Details" data giữ nguyên
```

#### AC-5: Error handling

```
Given: Network error
When:  State = ERROR
Then:  Error banner + [Thử lại]
And:   Click [Thử lại] → LOADING → LOADED/NOT_FOUND/ERROR
```

#### AC-6: No orphan UI

```
Given: Mọi screen item trong SPEC
Then:  Mỗi item trace được → DTO field → ALGO → Use Case → State → Interaction
```

- **Business Pattern**: [FB-06 Order Management Pattern (order detail read-only variant)](../FINANCIAL_PATTERN_CATALOG.md#fb-06)