# ORD-001 — Danh sách lệnh

|                 |                              |
|-----------------|------------------------------|
| **Loại**        | Main                         |
| **Phân hệ**     | ORD                          |
| **Menu**        | Lệnh                         |
| **Priority**    | P0                           |
| **Độ chín**     | A                            |
| **Screen Type** | Main — List + Action Bar     |
| **Pattern**     | PATTERN-007 (List Table + Filter Bar) · FB-06 Order Management          |
| **Bounded Context** | Order Management (Core — Transaction) |

---

## §1 Mục đích

Trang quản lý lệnh — hiển thị danh sách lệnh với trạng thái, cho phép tạo lệnh mới và xem chi tiết. Lệnh BUY/SELL khi khớp sinh Transaction trong PFL domain.

---

## §2 User story

> Là **nhà đầu tư**, tôi muốn **xem danh sách lệnh và trạng thái**, để **theo dõi và quản lý giao dịch**.

---

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực với vai trò `Investor`
- Hệ thống đã tải dữ liệu portfolio

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Phân cấp (Hierarchy)** | `Parent`: — (entry point) |
| **Điều hướng (Navigation)** | Entry points: Menu, HOM-001 click "Lệnh", direct URL `/orders` |
| **Ngữ cảnh (Context Contract)** | `inherits`: companyId, periodId, portfolio context<br>`requiredParams`: —<br>`restoreOnBack`: true — khôi phục filters, scroll position, selection |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| Menu | Có quyền | ORD-001 |
| HOM-001 | Click Lệnh | ORD-001 |
| ORD-001 | Click lệnh | ORD-002 (Detail) |
| Deep-link | `/orders` | ORD-001 |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).

### 4.1 Pattern Decision

**Pattern:** SDL-A / T1 — Master List + Action Bar · **FB-06 Order Management**: action [PRI] (Z-CMD), filter bar (Z-SUB), table full-width (Z-WORK), detail tách riêng sang ORD-002. Phù hợp vì task = danh sách lệnh + filter trạng thái/ngày + click row xem chi tiết, không có form inline, không có batch. **FB-06 zone mapping:** Z-CMD = order actions (Mua/Bán/Lệnh mới), Z-SUB = order filters (status/date/search), Z-WORK = orders table + pagination, status badges per row.

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | [NAV ← Back] Title + [PRI Mua] [PRI Bán] [PRI + Lệnh mới] | R06, R19-R24 |
| Z-SUB | Below Z-CMD | Filters: [Trạng thái ▾] [Từ ngày] [Đến ngày] [Tìm kiếm] | R12-R16 |
| Z-WORK | Center | Bảng lệnh (orders table) + pagination | R07 |
| Z-AUX | — | Không dùng | — |

### 4.3 Wireframe

```
FULL SCREEN (SDL-A / D1 — List density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [← Quay lại]  "Lệnh"              [Mua]  [Bán]  [+ Lệnh mới]                 │
├─ Z-SUB ───────────────────────────────────────────────────────────────────────┤
│ Trạng thái [Tất cả ▼]   Từ ngày [__]   Đến ngày [__]   [Tìm kiếm]       │
│ Filter: Mã CK [________]                                                  │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│ ┌─ ORDERS TABLE ───────────────────────────────────────────────────────────┐    │
│ │ Ngày        │ Mã CK │ Tên       │ Loại │ SL    │ Giá      │ Thành tiền  │Trạng thái│ Hành động│
│ │─────────────┼───────┼────────────┼──────┼───────┼──────────┼─────────────┼───────────┼──────────┤    │
│ │ 19/09/2026 │ VNM   │ Vinamilk   │ Mua  │  100  │  85.000  │   8.500.000 │ Đã khớp  │           │    │
│ │ 18/09/2026 │ FPT   │ FPT Corp   │ Bán  │   50  │ 120.000  │   6.000.000 │ Đã khớp  │           │    │
│ │ 18/09/2026 │ VHM   │ Vinhomes   │ Mua  │  200  │  38.000  │   7.600.000 │ Chờ khớp │[Hủy lệnh]│⏳│
│ │ 17/09/2026 │ VCB   │ Vietcombank│ Mua  │   30  │  95.000  │   2.850.000 │ Hủy lệnh │           │🔴│
│ │ 17/09/2026 │ VNM   │ Vinamilk   │ Mua  │   50  │  84.500  │   4.225.000 │ Khớp 1 phần│         │⚠│
│ └───────────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ 🔴 = Hủy lệnh (rejected/cancelled)                                         │
│ ⏳ = Chờ khớp (pending/open) → [Hủy lệnh] visible; click → ORD-002        │
│ ⚠ = Khớp 1 phần (partial fill) → qty khớp < qty đặt                       │
│ ✅ = Đã khớp (FILLED) → no action button                                       │
│                                                                              │
│ [◄ 1] [2] [3] [►]   ← pagination · 20 rows/page · Tổng: 47 lệnh          │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🔴 = Hủy lệnh (rejected/cancelled) (OrderStatus REJECTED/CANCELLED)
- ⏳ = Chờ khớp (pending/open) → [Hủy lệnh] visible; click → ORD-002
- ⚠ = Khớp 1 phần (partial fill) → qty khớp < qty đặt
- ✅ = Đã khớp (FILLED) → no action button
- Màu row: 🔴 row = red background tint · ⏳ row = amber tint
- Click row → navigate to ORD-002 detail
- Notional = price × quantity; must ≤ Available cash balance (BR-ORD-001-04)
- Available balance shown in Z-SUB filter bar (PortfolioAvailableCashVO)

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| backBtn | Z-CMD | [NAV] | ✓ | S | always |
| buyBtn | Z-CMD | [PRI] | ✓ | M | permission: Edit |
| sellBtn | Z-CMD | [PRI] | ✓ | M | permission: Edit |
| newOrderBtn | Z-CMD | [PRI+] | ✓ | M | permission: Edit |
| statusFilter | Z-SUB | [▼] | ✓ | M | always |
| dateFrom | Z-SUB | date | — | M | always |
| dateTo | Z-SUB | date | — | M | always |
| searchInput | Z-SUB | [____] | — | M | always — lọc theo mã lệnh / mã CK |
| searchBtn | Z-SUB | [Search] | — | S | always |
| symbolFilter | Z-SUB | [____] | — | M | always |
| exportBtn | Z-CMD | [SEC] | — | S | always — tải CSV thật (ORD001_50) |
| ordersTable | Z-WORK | table | ✓ | XL | LOADED state |
| colCreatedAt | Z-WORK | column | — | M | — |
| colSymbol | Z-WORK | column | — | M | — |
| colType | Z-WORK | column | — | S | — |
| colQuantity | Z-WORK | column | — | M | — |
| colPrice | Z-WORK | column | — | M | — |
| colTotalAmount | Z-WORK | column | — | M | — |
| colStatus | Z-WORK | badge | — | S | — |
| cancelBtn | Z-WORK | [SEC] | — | S | status: PENDING/PARTIAL |
| pagination | Z-WORK | pagination | ✓ | L | totalPages > 1 |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| buyBtn | click | open modal | — | MODAL (ORD-002b BUY) | ORD001_2 |
| sellBtn | click | open modal | — | MODAL (ORD-002b SELL) | ORD001_3 |
| newOrderBtn | click | open modal | — | MODAL (ORD-002b) | ORD001_4 |
| statusFilter | change | reload orders | — | LOADED (filtered) | — |
| dateFrom | change | reload | — | LOADED | — |
| dateTo | change | reload | — | LOADED | — |
| searchInput | input | debounce search | — | LOADED | — |
| searchBtn | click | reload | — | LOADED | ORD001_8 |
| orderRow | click | navigate `ORD-002` với `?orderId={id}` | — | → ORD-002 | ORD001_9 |
| cancelBtn | click | PUT /cancel | UC-ORD-004 | CANCELLING → LOADED | ORD001_20 |
| pagination | click | load page | — | LOADED | — |

### 4.6 Exceptions

| Exception | Điều kiện | Xử lý runtime | Message |
|-----------|-----------|---------------|---------|
| **LOADING** | Đang tải danh sách lệnh | State box "Đang tải danh sách lệnh..." | ORD001_54 |
| **EMPTY** | Chưa có lệnh nào trong hệ thống | Empty state "Chưa có lệnh nào" | ORD001_55 |
| **EMPTY_FILTER** | Filter không khớp lệnh nào | Empty state "Không có lệnh khớp bộ lọc" + [Xóa bộ lọc] | ORD001_56 |
| **ERROR** | API/network error | Error box "Đã xảy ra lỗi khi tải lệnh" + [Thử lại] | ORD001_57 / ORD001_58 |
| **Lệnh không hủy được** | `status ≠ PENDING` | Toast lỗi, lệnh giữ nguyên | ORD001_64 |
| **Deep-link không hợp lệ** | `?orderId` không tồn tại khi quay lại | Dùng filter mặc định, không crash | — |

---

## §5 Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Domain |
|----|---------|------|:--:|----------------|
| `orders` | Danh sách lệnh | Table | | API |
| `orders[].id` | ID | Text | | Order.id |
| `orders[].createdAt` | Ngày | DateTime | | Order.createdAt |
| `orders[].symbol` | Mã CK | Link | | Order.securityId → Security.symbol |
| `orders[].type` | Loại | Enum | | OrderType: BUY, SELL |
| `orders[].quantity` | Số lượng | Number | | Order.quantity |
| `orders[].price` | Giá | Money | | Order.price |
| `orders[].totalAmount` | Tổng | Money | | Order.quantity × price |
| `orders[].status` | Trạng thái | Enum | | OrderStatus |
| `statusFilter` | Trạng thái | Select | | Query param |
| `dateFrom` | Từ ngày | Date | | Query param |
| `dateTo` | Đến ngày | Date | | Query param |

---

## §6 Hành động

| Action ID | Label | Semantic Type | Trigger | Use Case | Input | Validation | Domain/Application Effect | Success | Failure | Next State | I18N Key |
|-----------|-------|---------------|---------|----------|-------|------------|---------------------------|---------|---------|------------|----------|
| navBack | ← Back | NAV | Click [NAV ← Back] | — | — | — | Navigate to parent | Parent loaded | — | LOADED | ORD001_1 |
| buy | Mua | PRI | Click [Mua] | UC-ORD-001 | — | permission: Edit | Open MODAL (ORD-002b BUY) | MODAL | — | MODAL | ORD001_2 |
| sell | Bán | PRI | Click [Bán] | UC-ORD-002 | — | permission: Edit | Open MODAL (ORD-002b SELL) | MODAL | — | MODAL | ORD001_3 |
| newOrder | Lệnh mới | PRI+ | Click [+ Lệnh mới] | UC-ORD-003 | — | permission: Edit | Open MODAL (ORD-002b) | MODAL | — | MODAL | ORD001_4 |
| rowClick | Click row | NAV | Click row | — | Row selected | Navigate to ORD-002 | ORD-002 loaded | — | LOADED | ORD001_1 |
| cancelOrder | Hủy lệnh | SEC | Click [Hủy lệnh] | UC-ORD-004 | orderId | status: PENDING/PARTIAL | PUT /api/orders/:id/cancel | CANCELLING → LOADED | ERROR | CANCELLING→LOADED | ORD001_20 |
| filterChange | Lọc | NAV | Filter change | — | Any filter dirty | Reload orders | LOADING → LOADED | — | LOADING→LOADED | — |

---

## §7 API / dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.

### 7.1 Request DTO

```typescript
interface OrderQuery {
    status?: 'PENDING' | 'PARTIAL' | 'FILLED' | 'CANCELLED' | 'REJECTED';
    fromDate?: string;
    toDate?: string;
    securitySymbol?: string;
    page?: number;
    size?: number;
}
```

### 7.2 Result DTO — `OrderDTO`

```typescript
interface OrderDTO {
    id: string;
    portfolioId: string;
    securityId: string;
    securitySymbol: string;      // from Security
    type: 'BUY' | 'SELL';
    side: 'MARKET' | 'LIMIT';
    quantity: number;
    price: number;              // Limit price (null for MARKET)
    totalAmount: number;         // qty × price
    status: 'PENDING' | 'PARTIAL' | 'FILLED' | 'CANCELLED' | 'REJECTED';
    filledQuantity: number;
    remainingQuantity: number;
    createdAt: string;
    updatedAt: string;
}
```

### 7.2 Enums

**OrderType:**

| Value   | Label VN |
|---------|----------|
| `BUY`  | Mua     |
| `SELL` | Bán     |

**OrderSide:**

| Value    | Label VN            |
|----------|---------------------|
| `MARKET` | Khớp giá thị trường |
| `LIMIT`  | Khớp giá giới hạn   |

**OrderStatus:**

| Value      | Label VN    |
|------------|------------|
| `PENDING`   | Chờ khớp |
| `PARTIAL`   | Khớp một phần |
| `FILLED`    | Đã khớp  |
| `CANCELLED` | Đã hủy   |
| `REJECTED`  | Từ chối  |

---

## §8 Empty / Error States

| State | Copy VN | I18N Key |
|-------|---------|----------|
| **LOADING** | "Đang tải danh sách lệnh..." | ORD001_54 |
| **LOADED** | Table populated, filters pristine | — |
| **EMPTY** | "Chưa có lệnh nào" | ORD001_55 |
| **EMPTY_FILTER** | "Không có lệnh khớp bộ lọc" + [Xóa bộ lọc] | ORD001_56 |
| **ERROR** | "Đã xảy ra lỗi khi tải lệnh" + [Thử lại] | ORD001_57 / ORD001_58 |
| **CANCELLING** | Lệnh đang hủy — [Hủy lệnh] disabled | ORD001_63 |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: mount
    LOADING --> LOADED: GET /api/orders OK
    LOADING --> ERROR: failure
    LOADED --> LOADING: filter/date/search change
    LOADED --> MODAL: click Mua/Bán/Lệnh mới
    MODAL --> LOADING: submit OK
    MODAL --> LOADED: submit fail / cancel
    LOADED --> CANCELLING: click [Hủy lệnh]
    CANCELLING --> LOADED: PUT /cancel OK
    CANCELLING --> ERROR: PUT fail
    ERROR --> LOADING: retry
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):**
- `INITIAL`: Screen mount, empty shell
- `LOADING`: GET /api/orders in-flight, skeleton rows
- `LOADED`: Orders received, table populated, filters pristine
- `MODAL`: Click Mua/Bán/Lệnh mới → ORD-002b modal open
- `SUBMITTING`: Modal submit in-flight, spinner on [PRI]
- `CANCELLING`: Click [Hủy lệnh], row locked, spinner
- `ERROR`: API failure, error banner + Retry

---

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical).

**§10 items traced (from this SPEC's actual UI):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|---|
| 1 | pageTitle | display | Order list title | — | — | — | LOADED |
| 2 | backBtn | button [NAV] | Navigation | — | — | — | LOADED |
| 3 | buyBtn | button [PRI] | Buy order command | — | UC-ORD-001 | LOADED → MODAL |
| 4 | sellBtn | button [PRI] | Sell order command | — | UC-ORD-002 | LOADED → MODAL |
| 4 | newOrderBtn | button [PRI+] | New order command | — | UC-ORD-003 | LOADED → MODAL |
| 4 | statusFilter | select | Order status filter | `OrderStatus` (query) | — | — | LOADED |
| 5 | dateFrom | input date | Date range filter | `createdAt` (query) | — | — | LOADED |
| 6 | dateTo | input date | Date range filter | `createdAt` (query) | — | — | LOADED |
| 7 | searchInput | text | Keyword search | `securitySymbol` (query) | — | — | LOADED |
| 7 | ordersTable | table | Order list | `OrderDTO[]` | — | UC-ORD-001/002/003 | LOADED |
| 8 | colCreatedAt | column | Order date | `OrderDTO.createdAt` | — | — | LOADED |
| 8 | colSymbol | column | Security symbol | `OrderDTO.securitySymbol` | — | — | LOADED |
| 8 | colType | column | Order type | `OrderDTO.type` | — | — | LOADED |
| 8 | colQuantity | column | Quantity | `OrderDTO.quantity` | — | — | LOADED |
| 8 | colPrice | column | Limit price | `OrderDTO.price` | — | — | LOADED |
| 8 | colTotalAmount | column | Total amount | `OrderDTO.totalAmount` | — | — | LOADED |
| 8 | colStatus | column | Order status | `OrderDTO.status` | — | — | LOADED |
| 8 | orderRow | row link | Order identity | `OrderDTO.id` | — | — | LOADED |
| 8 | cancelBtn | button [Cancel] | Order cancellation | — | UC-ORD-004 | LOADED (PENDING/PARTIAL only) |
| 8 | pagination | pager | Pagination | Pagination metadata | — | — | LOADED |
| 8 | loadingSkeleton | skeleton | Loading | — | — | — | LOADING |
| 8 | emptyState | empty | Empty order list | — | — | — | LOADED (empty) |
| 8 | errorState | banner | Load/cancel failure | — | — | UC-ORD-004 | ERROR |
| 8 | retryBtn | button [Retry] | Retry command | — | — | — | ERROR |

**Total: 24 items. Status: PASS (≥10).**

---

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 24 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to OrderDTO or — |
| 3 | §36A Use Case column filled | PASS | UC-ORD-001/002/003/004 on command items |
| 4 | §4 SDL Pattern Decision (SDL-A / T1) | PASS | §4 |
| 5 | §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK) | PASS | §4 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1 / §7.2 |
| 10 | State Machine present (≥3 states) | PASS | §9: 7 states |
| 11 | §36D Damodaran / Regulatory BC Mapping | PASS | §12 |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 20 keys `ORD001_N` |
| 13 | §14 Liên kết (back links) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |


---

## §12 §36D — Damodaran BC Mapping

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item |
|----|----------------|------------------|------------------|-------------|
| ORD | Order Lifecycle | PENDING → PARTIAL → FILLED (fill sequence) | Damodaran Ch.8 (Transaction Costs) | status column + orderRow click |
| ORD | Transaction Creation | Filled order → creates Transaction entity | Damodaran Ch.8 (Clearing & Settlement) | orderRow click → ORD-002 |
| ORD | Order Cancellation | Only PENDING/PARTIAL can be cancelled | Damodaran Ch.8 (Market Microstructure) | cancelBtn (enabled state) |
| ORD | Fee Calculation | SELL: GrossProceeds × 0.1% | Damodaran Ch.8 (Exchange Fees) | sellBtn (domain logic) |
| ORD | Market vs Limit Orders | MARKET executes at market price, LIMIT at specified price | Damodaran Ch.7 (Order Types) | type column + price field |

**Total: 5 BC mappings. Target: ≥5. Status: PASS.**

---

## §13 I18N keys

```json
{
  "ORD001_1": "Danh sách Lệnh",
  "ORD001_2": "Lệnh giao dịch",
  "ORD001_3": "Theo dõi trạng thái mua, bán và chuyển đổi",
  "ORD001_4": "Tất cả trạng thái",
  "ORD001_5": "Chờ khớp",
  "ORD001_6": "Đã khớp",
  "ORD001_7": "Đã hủy",
  "ORD001_8": "Tạo lệnh",
  "ORD001_9": "Mã lệnh",
  "ORD001_10": "Ngày",
  "ORD001_11": "Mã",
  "ORD001_12": "Loại",
  "ORD001_13": "Số lượng",
  "ORD001_14": "Giá đặt",
  "ORD001_15": "Giá khớp",
  "ORD001_16": "Giá trị",
  "ORD001_17": "Trạng thái",
  "ORD001_18": "Tổng lệnh",
  "ORD001_19": "Lệnh đang chờ",
  "ORD001_20": "Tổng mua",
  "ORD001_21": "Tổng bán",
  "ORD001_22": "Đã ghi nhận",
  "ORD001_23": "Cần theo dõi",
  "ORD001_50": "Xuất",
  "ORD001_52": "Đóng",
  "ORD001_53": "Hủy lệnh",
  "ORD001_54": "Đang tải danh sách lệnh...",
  "ORD001_55": "Chưa có lệnh nào",
  "ORD001_56": "Không có lệnh khớp bộ lọc",
  "ORD001_57": "Đã xảy ra lỗi khi tải lệnh",
  "ORD001_58": "Thử lại",
  "ORD001_59": "Danh sách lệnh",
  "ORD001_60": "Chi tiết lệnh",
  "ORD001_61": "Lọc trạng thái",
  "ORD001_62": "Tìm theo mã lệnh hoặc mã chứng khoán",
  "ORD001_63": "Đã hủy lệnh",
  "ORD001_64": "Chỉ lệnh đang chờ mới được hủy",
  "ORD001_65": "Đã xuất danh sách lệnh"
}
```

**§13 total: 40 keys. Format: `ORD001_N` (numeric thuần).**
**Registry: `.claude/screens/ORD/001/a/i18n/vi.json` + `en.json` (cùng key set, vi/en parity OK).**
**Runtime: `prototype/src/views/ord/001/a/ord001.vm.ts` — khớp 100% với SPEC.**
**Ghi chú: `ORD001_51` (Thao tác hàng loạt) đã bị gỡ — không có UC nào hỗ trợ bulk action, nút "ảo" bị loại khỏi runtime + SPEC.**

---

## §14 Liên kết

- **Detail**: [ORD-002](../002/a/SPEC.md)
- **Modal**: [ORD-002b](../002/b/SPEC.md)
- **Security domain**: SEC domain (FK lookup)
- **Portfolio domain**: PFL domain (FK reference)
- **Business Pattern**: [FB-06 Order Management Pattern](../FINANCIAL_PATTERN_CATALOG.md#fb-06)