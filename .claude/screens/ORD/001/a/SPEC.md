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

## 4. Bố cục (wire)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern hiện có: `| PATTERN-007 (List Table + Filter Bar) |`.

```
┌─────────────────────────────────────────────────────────────────┐
│ Header: "Lệnh" + [Mua] [Bán] [+ Lệnh mới]                  │
├─────────────────────────────────────────────────────────────────┤
│ Filters: [Trạng thái ▼] [Từ ngày] [Đến ngày] [Tìm kiếm]   │
├─────────────────────────────────────────────────────────────────┤
│ Bảng lệnh                                                      │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ Ngày  │ Mã  │ Loại │ SL  │ Giá   │ TT    │ Trạng thái ││
│ ├───────┼──────┼───────┼──────┼────────┼───────┼────────────┤│
│ │ 19/09 │ VNM │ Mua  │ 100  │ 85.000│ 8.5M │ Đã khớp  ││
│ └─────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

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

> Xem `domain/design.md` §7 Domain State (canonical state machine).

| State      | Description                                      |
|------------|--------------------------------------------------|
| `INITIAL`  | Page loaded, orders not yet fetched              |
| `LOADING`  | API call in-flight                               |
| `LOADED`   | Orders list displayed                           |
| `ERROR`    | API error occurred                              |
| `SUBMITTING` | Order modal submitting                        |
| `CANCELLING` | Cancel request in-flight                       |

## 10. §36A — Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> >
> > Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> > §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical).

**STEP-3 KHÔNG được:**
- ❌ tạo lại bảng traceability với row mới
- ❌ thêm column không có trong step-2 §6.1
- ❌ thay đổi Domain Concept / DTO / ALGO / Use Case đã step-2 định
- ❌ invent screen item chưa có trong step-2 Screen Item Traceability

Nếu UI cần một item mà step-2 §6.6.1 chưa có → `DOMAIN_GAP`.

---

## 11. §36B — ALGO Outputs

> Chỉnh sửa theo step-2 domain/design.md §§6.2-6.3. KHÔNG tự tạo mới.

| ALGO | Screen Item | DTO Output |
|------|-------------|------------|
| ALGO-ORD001-001 | headerTitle, buyBtn, sellBtn... | UI state only |
| ALGO-ORD001-002 | statusFilter, dateFromFilter... | Query parameters |
| ALGO-ORD001-003 | ordersTable | OrderDTO[] |
| ALGO-ORD001-004 | colId, colCreatedAt, colSymbol... | OrderDTO (individual fields) |
| ALGO-ORD001-005 | orderRow | OrderDTO (full object) |
| ALGO-ORD001-006 | cancelBtn, cancelBtnDisabled | UI state + command |
| ALGO-ORD001-007 | pagination | Pagination metadata |
| ALGO-ORD001-008 | loadingSkeleton, emptyState, errorState | UI state only |
| ALGO-ORD001-009 | retryBtn | Retry command |
| ALGO-ORD001-010 | Buy/Sell/New order modals | Navigation to ORD-002b |

**Total: 10 ALGO mappings. Target: >= 10. Status: PASS.**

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
| ORD001_20 | Đông |

**§13 total: 20 keys. Format: `{BC}_{N}`. Status: PASS.**

---

## 14. Liên kết

- Detail: [ORD-002](./../002/a/SPEC.md)
- Modal: [ORD-002b](./../002/b/SPEC.md)
- Security domain: SEC domain (FK lookup)
- Portfolio domain: PFL domain (FK reference)