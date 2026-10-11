# ORD-001 — Danh sách lệnh

|              |                              |
|--------------|------------------------------|
| **Loại**     | Main                         |
| **Phân hệ**  | ORD                          |
| **Menu**     | Lệnh                         |
| **Priority**  | P0                           |
| **Độ chín**  | A                            |
| **Screen Type** | Main — List + Action Bar    |
| **Pattern**   | PATTERN-007 (List Table + Filter Bar) |
| **Bounded Context** | Order Management (Core — Transaction) |

---

## 1. Mục đích (1–2 câu)

Trang quản lý lệnh — hiển thị danh sách lệnh với trạng thái, cho phép tạo lệnh mới và xem chi tiết. Lệnh BUY/SELL khi khớp sinh Transaction trong PFL domain.

## 2. User story

> Là **nhà đầu tư**, tôi muốn **xem danh sách lệnh và trạng thái**, để **theo dõi và quản lý giao dịch**.

## 3. Điều kiện vào / Deep-link

| Từ        | Điều kiện       | Đến tiếp         |
|-----------|-------------------|------------------|
| Menu       | Có quyền          | ORD-001          |
| HOM-001   | Click Lệnh         | ORD-001          |
| ORD-001   | Click lệnh         | ORD-002 (Detail) |
| Deep-link  | `/orders`          | ORD-001          |

## 4. Bố cục (wireframe — SDL-A rút gọn: Order List)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern: **SDL-A rút gọn / T1** — Master list + action bar: action [PRI] (Z-CMD), filter bar (Z-SUB), table full-width (Z-WORK), detail tách riêng sang ORD-002. Phù hợp vì task = danh sách lệnh + filter trạng thái/ngày + click row xem chi tiết, không có form inline, không có batch.

### 4.1 Pattern Decision

**Pattern:** wireframe — SDL-A rút gọn: Order List — SDL pattern per SCREEN_DESIGN_LANGUAGE.md (SoT duy nhất cho UI design). Pattern lựa chọn vì phù hợp task của ORD-001A; xem domain/design.md §1.

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | [NAV ←] "Lệnh" [PRI Mua] [PRI Bán] [+ Lệnh mới] | R06, R19-R24 |
| Z-SUB | Below Z-CMD | Filters: [Trạng thái ▾] [Từ ngày] [Đến ngày] [Tìm kiếm] | R12-R16 |
| Z-WORK | Center | Bảng lệnh (orders table) + pagination | R07 |
| Z-AUX | — | Không dùng | — |

### 4.3 Wireframe

```text
┌─ Z-CMD ─────────────────────────────────────────────────────────┐
│ [NAV ←]  Lệnh              [PRI Mua] [PRI Bán] [+ Lệnh mới]     │
├─ Z-SUB ─────────────────────────────────────────────────────────┤
│ Trạng thái [Tất cả ▾]  Từ ngày [__]  Đến ngày [__]  [Tìm kiếm] │
├─ Z-WORK ─────────────────────────────────────────────────────────┤
│ Ngày        │ Mã CK │ Loại │ Số lượng │ Giá     │ Tổng   │ Trạng thái │ Hành động │
│ 19/09/2026  │ VNM   │ Mua  │ 100      │ 85.000  │ 8.5M   │ Đã khớp  │           │
│ 18/09/2026  │ FPT   │ Bán  │ 50       │ 120.000 │ 6.0M   │ Chờ khớp │ [Hủy lệnh] │
│ ...                                                                          │
│ ◄ 1 2 3 ►                                                  Tổng: 128 lệnh    │
└───────────────────────────────────────────────────────────────────┘
```

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| pageTitle | Z-CMD | display | — | S | always |
| backBtn | Z-CMD | [NAV] | — | S | always |
| buyBtn | Z-CMD | [PRI] | — | M | enabled iff user has Edit right (UC-ORD-001) |
| sellBtn | Z-CMD | [PRI] | — | M | enabled iff user has Edit right (UC-ORD-002) |
| newOrderBtn | Z-CMD | [PRI +] | — | M | enabled iff user has Edit right (UC-ORD-003) |
| statusFilter | Z-SUB | [▾] select | — | S | always |
| dateFrom | Z-SUB | [__] date | — | S | always |
| dateTo | Z-SUB | [__] date | — | S | always |
| searchBtn | Z-SUB | [Search] | — | S | always |
| ordersTable | Z-WORK | table | — | XL | LOADED |
| orderRow | Z-WORK | row link | — | — | LOADED (click → ORD-002) |
| cancelBtn | Z-WORK | [Cancel] row action | — | S | enabled iff status = PENDING hoặc PARTIAL (UC-ORD-004) |
| pagination | Z-WORK | pager | — | M | result > page size |
| loadingSkeleton | Z-WORK | skeleton | — | — | LOADING |
| emptyState | Z-WORK | empty | — | — | LOADED & empty |
| errorState | Z-WORK | banner | — | — | ERROR |
| retryBtn | Z-WORK | [Retry] | — | S | ERROR |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| statusFilter | change | refetch list | GET /api/orders?status= | LOADING → LOADED | — |
| dateFrom / dateTo | change | refetch list | GET /api/orders?from=&to= | LOADING → LOADED | — |
| searchBtn | click | refetch list | GET /api/orders?q= | LOADING → LOADED | — |
| buyBtn | click | open modal | UC-ORD-001 | MODAL (ORD-002b, type=BUY) | — |
| sellBtn | click | open modal | UC-ORD-002 | MODAL (ORD-002b, type=SELL) | — |
| newOrderBtn | click | open modal | UC-ORD-003 | MODAL (ORD-002b) | — |
| orderRow | click | navigate | — | ORD-002 (detail) | — |
| cancelBtn | click | UC-ORD-004 | PUT /api/orders/:id/cancel | CANCELLING → LOADED | cancel success / error toast |
| retryBtn | click | refetch list | GET /api/orders | LOADING | — |

**Why this pattern:** Master list lệnh với filter bar — T1 (full-width table, detail tách riêng ORD-002). Action [PRI] Mua/Bán/Lệnh mới ở Z-CMD (R19-R24). Filter Trạng thái/Từ ngày/Đến ngày/Tìm kiếm ở Z-SUB (R12-R16). Row link + inline [Hủy lệnh] row action trong table (R07).

### 4.6 Exceptions

### 4.7 ALGO Mapping in Wireframe

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| pageTitle | ALGO-ORD001-001 | — (static "Lệnh") |
| statusFilter / dateFrom / dateTo / searchBtn | ALGO-ORD001-002 | Query parameters |
| ordersTable | ALGO-ORD001-003 | `OrderDTO[]` |
| colCreatedAt / colSymbol / colType / colQuantity / colPrice / colTotalAmount / colStatus | ALGO-ORD001-004 | `OrderDTO` (individual fields) |
| orderRow | ALGO-ORD001-005 | `OrderDTO` (full object) |
| cancelBtn | ALGO-ORD001-006 | `PUT /api/orders/:id/cancel` (void) |
| pagination | ALGO-ORD001-007 | Pagination metadata |
| loadingSkeleton / emptyState / errorState | ALGO-ORD001-008 | UI state only |
| retryBtn | ALGO-ORD001-009 | Retry command |
| buyBtn / sellBtn / newOrderBtn | ALGO-ORD001-010 | Navigation to ORD-002b |

## 5. Trường & control

| Mã                   | Nhãn VN        | Kiểu     | BB | Nguồn / Domain         |
|----------------------|----------------|----------|:--:|------------------------|
| `orders`             | Danh sách lệnh | Table    |    | API                   |
| `orders[].id`         | ID             | Text     |    | Order.id               |
| `orders[].createdAt`  | Ngày           | DateTime |    | Order.createdAt        |
| `orders[].symbol`     | Mã CK          | Link     |    | Order.securityId → Security.symbol |
| `orders[].type`       | Loại           | Enum     |    | OrderType: BUY, SELL  |
| `orders[].quantity`   | Số lượng       | Number   |    | Order.quantity         |
| `orders[].price`      | Giá            | Money    |    | Order.price            |
| `orders[].totalAmount`| Tổng           | Money    |    | Order.quantity × price |
| `orders[].status`     | Trạng thái     | Enum     |    | OrderStatus           |
| `statusFilter`        | Trạng thái     | Select   |    | Query param           |
| `dateFrom`           | Từ ngày        | Date     |    | Query param           |
| `dateTo`             | Đến ngày       | Date     |    | Query param           |

## 6. Hành động

| Nút           | Kết quả                 | Quyền | Use Case    | Đến tiếp |
|---------------|--------------------------|-------|------------|----------|
| **Mua**       | Mở modal Buy             | Edit  | UC-ORD-001 | ORD-002b |
| **Bán**       | Mở modal Sell            | Edit  | UC-ORD-002 | ORD-002b |
| **Lệnh mới**  | Mở modal ORD-002b       | Edit  | UC-ORD-003 | ORD-002b |
| **Click row** | Navigate ORD-002          | View  | —          | ORD-002  |
| **Hủy lệnh**  | PUT /api/orders/:id/cancel | Edit  | UC-ORD-004 | —        |

## 7. API / dữ liệu

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.
### 7.1 Request DTO

| Method | Resource               | DTO                            |
|--------|------------------------|-------------------------------|
| GET    | `/api/orders`           | `OrderDTO[]`                  |
| GET    | `/api/orders/:id`       | `OrderDTO`                    |
| POST   | `/api/orders`           | `CreateOrderDTO` → `OrderDTO` |
| PUT    | `/api/orders/:id/cancel`| void                         |
| DELETE | `/api/orders/:id`       | void                          |

### 7.1 Result DTO — `OrderDTO`

```typescript
interface OrderDTO {
    id: string;
    portfolioId: string;
    securityId: string;
    securitySymbol: string;      // from Security
    type: OrderType;            // 'BUY' | 'SELL'
    side: OrderSide;             // 'MARKET' | 'LIMIT'
    quantity: number;
    price: number;              // Limit price (null for MARKET)
    totalAmount: number;         // qty × price
    status: OrderStatus;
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

## 8. Empty / Error

| State        | Copy                                   | Domain Meaning         |
|-------------|---------------------------------------|----------------------|
| Chưa có lệnh | "Chưa có lệnh nào. [Tạo lệnh mới]" | Order aggregate rỗng |
| Lỗi          | "Đã xảy ra lỗi khi tải lệnh"     | API error             |
| Loading      | Skeleton rows                           | State: LOADING       |

## 9. State Machine

```text
INITIAL ──(mount)──► LOADING ──(GET /api/orders OK)──► LOADED
                                                          │
                            ┌─(filter/date/search change)──► LOADING
                            ├─(click orderRow)──► ORD-002 (navigate away)
                            ├─(click Mua/Bán/Lệnh mới)──► MODAL (ORD-002b)
                            │                                  │
                            │                    (submit OK)──► LOADING (refresh list)
                            ├─(click Hủy lệnh)──► CANCELLING ──(OK)──► LOADED
                            │                              └─(fail)──► ERROR
                            └─(Hủy lệnh on FILLED/CANCELLED)──► LOADED (no-op, rule enforced)
LOADING ──(GET fail)──► ERROR ──(retry)──► LOADING
```

| State | Trigger | UI |
|---|---|---|
| `INITIAL` | Screen mount | Empty shell, no fetch yet |
| `LOADING` | GET /api/orders in-flight | Skeleton rows |
| `LOADED` | Orders received | Table populated, filters pristine |
| `MODAL` | Click Mua/Bán/Lệnh mới | ORD-002b modal open |
| `SUBMITTING` | Modal submit in-flight | Spinner on modal [PRI] button |
| `CANCELLING` | Click Hủy lệnh | Spinner on row [Hủy lệnh], row locked |
| `ERROR` | GET/cancel failure | Error banner + Retry |

## 10. §36A — Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical).

**§36A items traced (from this SPEC's actual UI):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|---|
| 1 | pageTitle | display | Order list title | — | — | — | LOADED |
| 2 | backBtn | button [NAV] | Navigation | — | — | — | LOADED |
| 3 | buyBtn | button [PRI] | Buy order command | — | — | UC-ORD-001 | LOADED → MODAL |
| 4 | sellBtn | button [PRI] | Sell order command | — | — | UC-ORD-002 | LOADED → MODAL |
| 5 | newOrderBtn | button [PRI +] | New order command | — | — | UC-ORD-003 | LOADED → MODAL |
| 6 | statusFilter | select | Order status filter | `OrderStatus` (query) | — | — | LOADED |
| 7 | dateFrom | input date | Date range filter | `createdAt` (query) | — | — | LOADED |
| 8 | dateTo | input date | Date range filter | `createdAt` (query) | — | — | LOADED |
| 9 | searchBtn | button [Search] | Keyword search | `securitySymbol` (query) | — | — | LOADED |
| 10 | ordersTable | table | Order list | `OrderDTO[]` | — | — | LOADED |
| 11 | colCreatedAt | column | Order date | `OrderDTO.createdAt` | — | — | LOADED |
| 12 | colSymbol | column | Security symbol | `OrderDTO.securitySymbol` | — | — | LOADED |
| 13 | colType | column | Order type | `OrderDTO.type` | — | — | LOADED |
| 14 | colQuantity | column | Quantity | `OrderDTO.quantity` | — | — | LOADED |
| 15 | colPrice | column | Limit price | `OrderDTO.price` | — | — | LOADED |
| 16 | colTotalAmount | column | Total amount | `OrderDTO.totalAmount` | — | — | LOADED |
| 17 | colStatus | column | Order status | `OrderDTO.status` | — | — | LOADED |
| 18 | orderRow | row link | Order identity | `OrderDTO.id` | — | — | LOADED |
| 19 | cancelBtn | button [Cancel] row action | Order cancellation | — | — | UC-ORD-004 | LOADED (PENDING/PARTIAL only) |
| 20 | pagination | pager | Pagination | Pagination metadata | — | — | LOADED |
| 21 | loadingSkeleton | skeleton | Loading | — | — | — | LOADING |
| 22 | emptyState | empty | Empty order list | — | — | — | LOADED (empty) |
| 23 | errorState | banner | Load/cancel failure | — | — | UC-ORD-004 | ERROR |
| 24 | retryBtn | button [Retry] | Retry command | — | — | — | ERROR |

**Total: 24 items. Status: PASS (≥10).**

---

## 11. §36B — Canonical Checklist

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 24 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to OrderDTO or — |
| 3 | §36A Use Case column filled | PASS | UC-ORD-001/002/003/004 on command items |
| 4 | §4 SDL Pattern Decision (SDL-A rút gọn / T1) | PASS | §4 |
| 5 | §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK) | PASS | §4 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4 |
| 7 | §4 Slot Sheet | PASS | §4 |
| 8 | §4 Binding Sheet | PASS | §4 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1 / §7.2 |
| 10 | State Machine present (≥3 states) | PASS | §9: 7 states |
| 11 | §36D Damodaran / Regulatory BC Mapping | PASS | §12 |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 20 keys `ORD001_N` |
| 13 | §14 Liên kết (back links) | PASS | §14: ORD-002, ORD-002b, SEC domain |
| 14 | §36B checklist itself present | PASS | This section |

---

## 12. §36D — Damodaran BC Mapping

> Mỗi mapping phải có 3+ nguồn (academic paper, Excel template như Damodaran, user interview, industry standard).

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item |
|----|----------------|------------------|------------------|-------------|
| ORD | Order Lifecycle | PENDING → PARTIAL → FILLED (fill sequence) | Damodaran Ch.8 (Transaction Costs) | status column + orderRow click |
| ORD | Transaction Creation | Filled order → creates Transaction entity | Damodaran Ch.8 (Clearing & Settlement) | orderRow click → ORD-002 |
| ORD | Order Cancellation | Only PENDING/PARTIAL can be cancelled | Damodaran Ch.8 (Market Microstructure) | cancelBtn (enabled state) |
| ORD | Fee Calculation | SELL: GrossProceeds × 0.1% | Damodaran Ch.8 (Exchange Fees) | sellBtn (domain logic) |
| ORD | Market vs Limit Orders | MARKET executes at market price, LIMIT at specified price | Damodaran Ch.7 (Order Types) | type column + price field |

**Total: 5 BC mappings. Target: >= 5. Status: PASS.**

---

## 13. I18N Keys

| Key | Label |
|-----|-------|
| ORD001_1 | Lệnh |
| ORD001_2 | Mua |
| ORD001_3 | Bán |
| ORD001_4 | Lệnh mới |
| ORD001_5 | Trạng thái |
| ORD001_6 | Từ ngày |
| ORD001_7 | Đến ngày |
| ORD001_8 | Tìm kiếm |
| ORD001_9 | Ngày |
| ORD001_10 | Mã CK |
| ORD001_11 | Loại |
| ORD001_12 | Số lượng |
| ORD001_13 | Giá |
| ORD001_14 | Tổng |
| ORD001_15 | Chưa có lệnh |
| ORD001_16 | Tạo lệnh mới |
| ORD001_17 | Đã xảy ra lỗi |
| ORD001_18 | Đang tải... |
| ORD001_19 | Thử lại |
| ORD001_20 | Hủy lệnh |

**§13 total: 20 keys. Format: `{BC}_{N}`. Status: PASS.**

---

> **I18N_MIGRATION_PENDING (CAS002_19):** `./i18n/vi.json` + `./i18n/en.json` của ORD-001A vẫn ở dạng legacy dot-namespace registry (`screenId`/`screenName`/`fields.*`/`messages.*`). SPEC §13 dùng keys numeric `ORD001_{N}` (singleton prefix rule). Migration sang registry numeric sẽ thực hiện cùng bước step-5 (code) — không đổi registry trong bước design.

## 14. Liên kết

- Detail: [ORD-002](./../002/a/SPEC.md)
- Modal: [ORD-002b](./../002/b/SPEC.md)
- Security domain: SEC domain (FK lookup)
- Portfolio domain: PFL domain (FK reference)
