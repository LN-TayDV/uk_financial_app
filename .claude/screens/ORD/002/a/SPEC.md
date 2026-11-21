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
| **Điều hướng (Navigation)** | Entry points: ORD-001 click order, direct URL `/view/ord/002/a?orderId={id}` |
| **Ngữ cảnh (Context Contract)** | `inherits`: companyId, periodId, order context<br>`requiredParams`: `orderId` (UUID)<br>`restoreOnBack`: true — khôi phục scroll position, tab selection |

**Query param contract (runtime ↔ SPEC):**

| Param | Canonical? | Nguồn | Ghi chú |
|-------|-----------|-------|---------|
| `orderId` | ✅ canonical | ORD-001 `router.push({name:'ORD002A', query:{orderId: row.id}})` | Dùng cho deep-link `/view/ord/002/a?orderId=ORD-2026-045` |
| `id` | ⚠️ alias (legacy) | deep-link cũ | Vẫn được chấp nhận để không vỡ link cũ |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| ORD-001 | Click vào lệnh | ORD-002 (`?orderId={id}`) |
| Deep-link | `/view/ord/002/a?orderId={id}` | ORD-002 |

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

> Nguồn sự thật: `prototype/src/views/ord/002/a/index.vue` — mỗi slot dưới đây đều tồn tại trong runtime, không có slot "ảo".

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| backBtn | Z-CMD | [NAV] | ✓ | S | always |
| newOrderBtn | Z-CMD | [SEC] | — | S | always (mở modal ORD-002b) |
| modifyBtn | Z-CMD | [SEC] | — | S | chỉ hiển thị khi `status === PENDING` (BR-ORD-20) |
| cancelBtn | Z-CMD | [SEC] | — | S | `status === PENDING`; disabled + title giải thích nếu khác (BR-ORD-20) |
| exportBtn | Z-CMD | [SEC] | — | S | always (tải CSV thật) |
| statusBadge | Z-CMD | badge | ✓ | S | always |
| progressBar | Z-WORK | progress | ✓ | L | always (0% khi chưa khớp) |
| tabBar | Z-WORK | tab strip | ✓ | L | always |
| detailsPanel | Z-WORK | panel | ✓ | L | tab: Details |
| fillsPanel | Z-WORK | panel | — | L | tab: Fills |
| detailFields | Z-WORK | display grid | — | L | tab: Details |
| fillsTable | Z-WORK | table | — | XL | tab: Fills và `fills.length > 0` |
| fillsEmpty | Z-WORK | empty state | — | L | tab: Fills và `fills.length === 0` (AF-1) |
| cancelReasonText | Z-WORK | display | — | M | chỉ khi `status === CANCELLED` (AF-2) |
| loadingBox | Z-WORK | state box | — | L | state: LOADING / INITIAL |
| notFoundBox | Z-WORK | state box | — | L | state: NOT_FOUND |
| errorBox | Z-WORK | state box | — | L | state: ERROR |
| retryBtn | Z-WORK | button [Retry] | — | S | state: ERROR |
| cancelConfirmDialog | Z-DLG | modal | — | M | mở khi bấm [Hủy lệnh] trên lệnh PENDING |
| toast | Z-AUX | toast | — | S | sau khi cancel/export thành công hoặc bị chặn |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| backBtn | click | navigate `/view/ord/001/a` | — | NAVIGATING | — |
| newOrderBtn | click | navigate `/view/ord/002/b` | UC-ORD-003 (CreateOrder) | MODAL | — |
| modifyBtn | click | navigate `/view/ord/002/b?orderId=` | UC-ORD-005 (ModifyOrder) | MODAL | ORD002A_49 khi bị chặn |
| cancelBtn | click | mở dialog xác nhận | UC-ORD-003 (cancel branch) | CANCEL_CONFIRMING | ORD002A_59 khi disabled |
| cancelConfirmDialog | click [Xác nhận] | PUT /api/orders/:id/cancel | UC-ORD-003 (cancel branch) | CANCELLING → LOADED | ORD002A_47 |
| cancelConfirmDialog | click [Không hủy] | đóng dialog | — | LOADED | — |
| exportBtn | click | tạo + tải CSV | — | LOADED | ORD002A_56 |
| tabBar | click | switch tab | — | LOADED (tab changed) | — |
| retryBtn | click | load lại | — | LOADING → LOADED/NOT_FOUND/ERROR | — |

### 4.6 Exceptions

| Exception | Điều kiện | Xử lý runtime | Message |
|-----------|-----------|---------------|---------|
| **EF-1** Order not found | `orderId` không tồn tại | state `NOT_FOUND` + [Thử lại] + [Quay lại] | ORD002A_39 |
| **EF-2** Load failure | API/network error | state `ERROR` + [Thử lại] | ORD002A_40 |
| **AF-1** Chưa có khớp | `fills.length === 0` (lệnh PENDING) | empty state trong tab Fills | ORD002A_42 |
| **AF-2** Lệnh đã hủy | `status === CANCELLED` | hiển thị lý do hủy trong card Thông tin lệnh | ORD002A_55 |
| **BR-ORD-20** Không hủy được lệnh đã khớp | `status ≠ PENDING` | [Hủy lệnh] disabled + title giải thích | ORD002A_59 |
| **BR-ORD-23** MARKET order không sửa được | `orderType === MARKET` | [Sửa lệnh] chỉ mở khi PENDING; người dùng phải hủy rồi tạo mới | ORD002A_49 |
| **Giá trị 0** | `quantity === 0` | progress = 0%, avg fill price = 0 | — |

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
| navBack | ← Quay lại | NAV | Click [← Quay lại] | — | — | — | Navigate to ORD-001a | ORD-001 loaded | — | NAVIGATING | ORD002A_2 |
| loadOrder | (tự động) | — | mount / [Thử lại] | UC-ORD-004 | orderId | orderId tồn tại | GET /api/orders/:id + /fills | OrderDTO + FillDTO[] | 404 → NOT_FOUND; lỗi → ERROR | LOADING → LOADED | ORD002A_38 / ORD002A_39 / ORD002A_40 |
| tabSwitch | Tab switch | NAV | Click tab | — | — | — | Switch Details/Fills | LOADED (tab changed) | — | LOADED | ORD002A_20 / ORD002A_21 |
| newOrder | + Lệnh mới | PRI | Click [+ Lệnh mới] | UC-ORD-003 | — | — | Open MODAL (ORD-002b) | MODAL | — | MODAL | ORD002A_31 |
| modifyOrder | Sửa lệnh | SEC | Click [Sửa lệnh] | UC-ORD-005 | orderId | `status === PENDING` | Open MODAL (ORD-002b) pre-filled | MODAL | Bị chặn → toast | MODAL | ORD002A_33 / ORD002A_49 |
| openCancelConfirm | Hủy lệnh | SEC | Click [Hủy lệnh] | UC-ORD-003 (cancel branch) | orderId | `status === PENDING` | Mở dialog xác nhận | CANCEL_CONFIRMING | Bị chặn → toast | CANCEL_CONFIRMING | ORD002A_32 / ORD002A_59 |
| confirmCancel | Xác nhận | SEC | Click [Xác nhận] trong dialog | UC-ORD-003 (cancel branch) | orderId | `status === PENDING` | PUT /api/orders/:id/cancel | Order → CANCELLED, hiện lý do hủy | ERROR → toast | CANCELLING → LOADED | ORD002A_45 / ORD002A_47 |
| closeCancelConfirm | Không hủy | NAV | Click [Không hủy] trong dialog | — | — | — | Đóng dialog, giữ nguyên lệnh | LOADED | — | LOADED | ORD002A_46 |
| exportOrder | Xuất CSV | SEC | Click [Xuất CSV] | — | orderId | — | Tạo + tải file CSV (lệnh + fills) | File downloaded | — | LOADED | ORD002A_34 / ORD002A_56 |
| retry | Thử lại | SEC | Click [Thử lại] | UC-ORD-004 | orderId | — | GET lại | LOADED | NOT_FOUND / ERROR | LOADING | ORD002A_41 |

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

| State | Copy VN | I18N Key |
|-------|---------|----------|
| **LOADING** | "Đang tải chi tiết lệnh..." | ORD002A_38 |
| **LOADED** | Order detail loaded, tabs populated | — |
| **NOT_FOUND** | "Không tìm thấy lệnh này" + [Thử lại] + [Quay lại] | ORD002A_39 |
| **ERROR** | "Không thể tải chi tiết lệnh." + [Thử lại] | ORD002A_40 |
| **CANCEL_CONFIRMING** | Dialog "Xác nhận hủy lệnh" + [Xác nhận] / [Không hủy] | ORD002A_43 / ORD002A_44 / ORD002A_45 / ORD002A_46 |
| **CANCELLING** | Lệnh đang hủy — [Hủy lệnh] disabled, dialog đóng | ORD002A_47 |
| **Fills rỗng** | "Chưa có lịch sử khớp" (lệnh PENDING) | ORD002A_42 |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: mount
    LOADING --> LOADED: GET /api/orders/:id OK
    LOADING --> NOT_FOUND: 404
    LOADING --> ERROR: failure
    LOADED --> CANCEL_CONFIRMING: click [Hủy lệnh] (status = PENDING)
    CANCEL_CONFIRMING --> LOADED: click [Không hủy]
    CANCEL_CONFIRMING --> CANCELLING: click [Xác nhận]
    CANCELLING --> LOADED: PUT /cancel OK
    CANCELLING --> ERROR: PUT fail
    LOADED --> NOT_FOUND: GET 404 (retry)
    LOADED --> LOADED: tab switch
    ERROR --> LOADING: retry
    NOT_FOUND --> LOADING: retry
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):**
- `INITIAL`: Screen mount, empty shell
- `LOADING`: GET /api/orders/:id in-flight, state box "Đang tải chi tiết lệnh..."
- `LOADED`: OrderDTO + FillDTO[] nhận được, status card + tabs populated
- `NOT_FOUND`: GET 404 → "Không tìm thấy lệnh này" + [Thử lại] + [Quay lại]
- `CANCEL_CONFIRMING`: Dialog xác nhận hủy (chỉ mở được khi status = PENDING)
- `CANCELLING`: PUT /cancel in-flight, [Hủy lệnh] disabled
- `ERROR`: API/network failure, error box + [Thử lại]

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
| 3 | cancelBtn | button [Cancel] | Order cancellation (chỉ PENDING) | `OrderDTO.status` | — | UC-ORD-003 (cancel branch) | LOADED (PENDING only) |
| 4 | statusCard | card | Order status | `OrderDTO.status` | — | — | LOADED |
| 5 | progressBar | progress bar | Fill progress | `filledQuantity` / `quantity` | ALGO-ORD06 | — | LOADED |
| 6 | tabBar | tabs | View switcher | — | — | — | LOADED |
| 7 | detailsPanel | tab panel | Order details | `OrderDTO` (all fields) | — | — | LOADED |
| 8 | orderIdText | display | Order ID | `OrderDTO.id` | — | — | LOADED |
| 9 | orderTypeText | display | Order type | `OrderDTO.orderType` | — | — | LOADED |
| 10 | sideBadge | badge | Order side | `OrderDTO.side` | — | — | LOADED |
| 11 | symbolText | display | Security symbol | `OrderDTO.securitySymbol` | — | — | LOADED |
| 12 | quantityText | display | Quantity | `OrderDTO.quantity` | — | — | LOADED |
| 13 | filledQuantityText | display | Filled quantity | `OrderDTO.filledQuantity` | — | — | LOADED |
| 14 | remainingQuantityText | display | Remaining quantity | `OrderDTO.remainingQuantity` | ALGO-ORD04 | UC-ORD-004 | LOADED |
| 15 | priceText | display | Limit price | `OrderDTO.price` | — | — | LOADED |
| 16 | totalAmountText | display | Total amount | `OrderDTO.totalAmount` | — | — | LOADED |
| 17 | filledAmountText | display | Filled amount | filledQty × price | — | — | LOADED |
| 18 | avgFillPriceText | display | Weighted average fill price | `FillDTO[]` | ALGO-ORD05 | UC-ORD-004 | LOADED (Details tab) |
| 19 | feeText | display | Fee | `FillDTO.fee` | ALGO-ORD05 | UC-ORD-004 | LOADED (Details tab) |
| 20 | createdAtText | display | Created timestamp | `OrderDTO.createdAt` | — | — | LOADED |
| 21 | portfolioText | display | Portfolio | `OrderDTO.portfolioId` | — | — | LOADED |
| 22 | fillsTable | table | Fill history | `FillDTO[]` | ALGO-ORD05 | UC-ORD-004 | LOADED (Fills tab) |
| 23 | fillRow | row | Fill record | `FillDTO` (full object) | ALGO-ORD05 | UC-ORD-004 | LOADED (Fills tab) |
| 24 | fillsEmptyState | empty | Chưa có khớp (AF-1) | `FillDTO[]` = [] | ALGO-ORD05 | UC-ORD-004 | LOADED (Fills tab) |
| 25 | cancelReasonText | display | Lý do hủy (AF-2) | `OrderDTO.cancelReason` | — | UC-ORD-003 | LOADED (CANCELLED) |
| 26 | loadingBox | state box | Loading | — | — | — | LOADING |
| 27 | notFoundBox | state box | Order not found (EF-1) | — | — | UC-ORD-004 | NOT_FOUND |
| 28 | errorBox | state box | Load failure (EF-2) | — | — | UC-ORD-004 | ERROR |
| 29 | retryBtn | button [Retry] | Retry command | — | — | UC-ORD-004 | ERROR / NOT_FOUND |
| 30 | modifyBtn | button [Modify] | Modify = cancel-and-replace | `OrderDTO.id` | — | UC-ORD-005 | LOADED (PENDING only) |
| 31 | exportBtn | button [Export] | Xuất CSV lệnh + fills | `OrderDTO`, `FillDTO[]` | — | — | LOADED |
| 32 | cancelConfirmDialog | modal | Xác nhận hủy | `OrderDTO.id` | — | UC-ORD-003 (cancel branch) | CANCEL_CONFIRMING |

**Total: 32 items. Status: PASS (≥10).**

---

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 32 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to OrderDTO/FillDTO or — |
| 3 | §36A Use Case column filled | PASS | UC-ORD-004 (view), UC-ORD-005 (modify), UC-ORD-003 (create/cancel) |
| 4 | §4 SDL Pattern Decision (SDL-A / T2) | PASS | §4 |
| 5 | §4 Zone Allocation (Z-CMD / Z-WORK) | PASS | §4 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1 FillDTO |
| 10 | State Machine present (≥3 states) | PASS | §9: 7 states |
| 11 | §36D Damodaran / Regulatory BC Mapping | PASS | §12 |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 59 keys `ORD002A_N` (numeric, vi/en parity OK) |
| 13 | §14 Links (hierarchy + cross-link + context contract) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |


---

## §12 Damodaran BC Mapping

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item |
|----|----------------|------------------|------------------|-------------|
| ORD | Order Lifecycle | PENDING → PARTIAL → FILLED (fill sequence) | Damodaran Ch.8 (Transaction Costs) | statusCard + fillsTable |
| ORD | Fill Processing | Each fill updates filled/remaining quantities | Damodaran Ch.8 (Clearing & Settlement) | fillsTable rows |
| ORD | Fee Calculation | Fee = filledAmount × 0.003 (0.3%) | Damodaran Ch.8 (Exchange Fees) | feeText |
| ORD | Order Cancellation | Only PENDING orders can be cancelled (BR-ORD-20) | Damodaran Ch.8 (Market Microstructure) | cancelBtn (enabled state) |
| ORD | Fill Audit Trail | Complete history of fills with timestamps | Damodaran Ch.3 (Financial Ethics) | fillsTable (executedAt) |

**Total: 5 BC mappings. Target: ≥5. Status: PASS.**

---

## §13 I18N keys

```json
{
  "ORD002A_1": "Chi tiết lệnh",
  "ORD002A_2": "Quay lại",
  "ORD002A_3": "Mã lệnh",
  "ORD002A_4": "Trạng thái",
  "ORD002A_5": "Loại",
  "ORD002A_6": "Kiểu giá",
  "ORD002A_7": "Thời gian tạo",
  "ORD002A_8": "Chứng khoán",
  "ORD002A_9": "Mã",
  "ORD002A_10": "Tên",
  "ORD002A_11": "Giá",
  "ORD002A_12": "Số lượng",
  "ORD002A_13": "Đã khớp",
  "ORD002A_14": "Còn lại",
  "ORD002A_15": "Tổng giá trị",
  "ORD002A_16": "Phí giao dịch",
  "ORD002A_17": "Danh mục",
  "ORD002A_18": "Giá khớp bình quân",
  "ORD002A_19": "Thông tin lệnh",
  "ORD002A_20": "Chi tiết",
  "ORD002A_21": "Lịch sử khớp",
  "ORD002A_22": "Thông tin đầy đủ",
  "ORD002A_23": "Chờ",
  "ORD002A_24": "Khớp một phần",
  "ORD002A_25": "Đã khớp",
  "ORD002A_26": "Đã hủy",
  "ORD002A_27": "Mua",
  "ORD002A_28": "Bán",
  "ORD002A_29": "Giá thị trường",
  "ORD002A_30": "Giá giới hạn",
  "ORD002A_31": "+ Lệnh mới",
  "ORD002A_32": "Hủy lệnh",
  "ORD002A_33": "Sửa lệnh",
  "ORD002A_34": "Xuất CSV",
  "ORD002A_35": "Chi tiết lệnh",
  "ORD002A_36": "Chức năng",
  "ORD002A_37": "Tab chi tiết lệnh",
  "ORD002A_38": "Đang tải chi tiết lệnh...",
  "ORD002A_39": "Không tìm thấy lệnh này",
  "ORD002A_40": "Không thể tải chi tiết lệnh.",
  "ORD002A_41": "Thử lại",
  "ORD002A_42": "Chưa có lịch sử khớp",
  "ORD002A_43": "Xác nhận hủy lệnh",
  "ORD002A_44": "Bạn có chắc muốn hủy lệnh này?",
  "ORD002A_45": "Xác nhận",
  "ORD002A_46": "Không hủy",
  "ORD002A_47": "Đã hủy lệnh",
  "ORD002A_48": "Lệnh đã khớp hoặc đã hủy, không thể hủy",
  "ORD002A_49": "Chỉ lệnh đang chờ mới được sửa",
  "ORD002A_50": "Thời gian",
  "ORD002A_51": "Giá",
  "ORD002A_52": "Số lượng",
  "ORD002A_53": "Tổng",
  "ORD002A_54": "Phí",
  "ORD002A_55": "Lý do hủy",
  "ORD002A_56": "Đã xuất lệnh",
  "ORD002A_57": "Số tiền đã khớp",
  "ORD002A_58": "Tiến độ khớp",
  "ORD002A_59": "Hủy lệnh chỉ áp dụng cho lệnh đang chờ"
}
```

**§13 total: 59 keys. Format: `ORD002A_N` (numeric thuần — không có hậu tố `13a`/`27a` hay hậu tố `ARIA_*`).**
**Registry: `.claude/screens/ORD/002/a/i18n/vi.json` + `en.json` (cùng 59 key, vi/en parity OK).**
**Runtime: `prototype/src/views/ord/002/a/ord002.vm.ts` (bundle `i18n.vi` / `i18n.en`) — khớp 100% với SPEC.**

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
Given: User click order row trên ORD-001 (deep-link ?orderId={id})
When:  GET /api/orders/:id thành công
Then:  Full detail hiển thị: identity, amount, fills, tabs
And:   Status badge hiển thị đúng (✅ FILLED / ⏳ PENDING-PARTIAL / 🔴 CANCELLED)
```

#### AC-2: Cancel order

```
Given: User click [Hủy lệnh] trên lệnh PENDING
When:  Mở dialog → click [Xác nhận] → PUT /api/orders/:id/cancel thành công
Then:  CANCEL_CONFIRMING → CANCELLING → LOADED, status cập nhật CANCELLED
And:   Hiển thị lý do hủy (ORD002A_55) trong card Thông tin lệnh
And:   [Hủy lệnh] và [Sửa lệnh] disabled sau khi hủy
```

#### AC-2b: Cancel bị chặn

```
Given: Lệnh đã khớp (FILLED / PARTIAL) hoặc đã hủy
When:  User nhìn [Hủy lệnh]
Then:  Nút disabled + title giải thích (ORD002A_59)
And:   Click bằng cách khác → toast lỗi ORD002A_48
```

#### AC-3: Not found

```
Given: OrderId không tồn tại
When:  GET /api/orders/:id trả về 404
Then:  NOT_FOUND state hiển thị "Không tìm thấy lệnh này" (ORD002A_39)
And:   [Thử lại] (ORD002A_41) + [Quay lại] navigate về ORD-001
```

#### AC-4: Tab switch

```
Given: User click tab "Lịch sử khớp"
When:  Tab switch
Then:  Fills table hiển thị, tab active
And:   Tab "Chi tiết" data giữ nguyên
And:   Lệnh chưa có khớp → empty state "Chưa có lịch sử khớp" (ORD002A_42)
```

#### AC-5: Error handling

```
Given: Network error
When:  State = ERROR
Then:  Error box + [Thử lại]
And:   Click [Thử lại] → LOADING → LOADED/NOT_FOUND/ERROR
```

#### AC-6: No orphan UI

```
Given: Mọi screen item trong SPEC
Then:  Mỗi item trace được → DTO field → ALGO → Use Case → State → Interaction
And:   Mọi slot trong §4.4 tồn tại thật trong prototype/src/views/ord/002/a/index.vue
```

- **Business Pattern**: [FB-06 Order Management Pattern (order detail read-only variant)](../FINANCIAL_PATTERN_CATALOG.md#fb-06)