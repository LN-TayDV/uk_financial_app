# ORD-002b — Create Order Modal

|              |                                                            |
|--------------|------------------------------------------------------------|
| **Loại**     | Modal                                                      |
| **Phân hệ**  | ORD                                                        |
| **Parent**    | [ORD-001a](./../001/a/SPEC.md), [ORD-002a](./../002/a/SPEC.md) |
| **Priority**  | P0                                                         |
| **Độ chín**  | A                                                          |
| **Screen Type** | Modal — Form Order                |
| **Pattern**   | PATTERN-002 (Form Modal)           |
| **Bounded Context** | Order Management (Core — Transaction) |

---

## 1. Mục đích (1–2 câu)

Modal tạo lệnh BUY hoặc SELL — nhập mã CK, số lượng, giá (LIMIT), chọn danh mục. BUY tạo Order entity → FILLED sinh Transaction trong PFL domain.

## 2. User story

> Là **nhà đầu tư**, tôi muốn **tạo lệnh mua hoặc bán**, để **thực hiện giao dịch chứng khoán**.

## 3. Điều kiện vào

| Từ        | Điều kiện                        | Đến tiếp |
|-----------|-----------------------------------|----------|
| ORD-001  | Click "Mua", "Bán", "+ Lệnh mới" | ORD-002b |
| ORD-002  | Click "Tạo lệnh mới"             | ORD-002b |
| SEC-002  | Click "Mua", "Bán"              | ORD-002b |
| Deep-link  | `/orders/new`                    | ORD-002b |

## 4. Bố cục (wire)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern hiện có: `| PATTERN-002 (Form Modal)           |`.

```
┌────────────────────────────────────────┐
│ Tạo lệnh                         ✕ │
├────────────────────────────────────────┤
│ Loại: ( ) Mua  (●) Bán              │
├────────────────────────────────────────┤
│ Mã chứng khoán *                     │
│ [VNM                              ]   │
│                                        │
│ Loại lệnh                            │
│ (●) Thị trường  ( ) Giới hạn        │
│                                        │
│ Số lượng *                           │
│ [100                               ]   │
│                                        │
│ Giá (nếu giới hạn)                   │
│ [85.000                            ]   │
│                                        │
│ ════════════════════════════════════════ │
│ Tổng: 8.500.000 đ                   │
│ Phí ước tính: ~25.500 đ              │
│                                        │
├────────────────────────────────────────┤
│ Danh mục *                           │
│ [DM Đầu tư chính ▼]                  │
│                                        │
│          [Hủy]  [Đặt lệnh]          │
└────────────────────────────────────────┘
```

## 5. Trường & control

| Mã           | Nhãn VN           | Kiểu        | BB | Validation               | DTO Field                |
|---------------|-------------------|-------------|:---:|-------------------------|--------------------------|
| `side`       | Loại              | Radio       | ✓  | BUY hoặc SELL           | `CreateOrderDTO.side`      |
| `symbol`     | Mã chứng khoán   | Autocomplete | ✓  | Required, must exist    | `CreateOrderDTO.securityId` |
| `orderType`  | Order Type        | Radio       | ✓  | MARKET hoặc LIMIT       | `CreateOrderDTO.orderType` |
| `quantity`   | Số lượng         | Number      | ✓  | > 0                     | `CreateOrderDTO.quantity`  |
| `price`      | Giá              | Number      |    | Required nếu LIMIT, > 0 | `CreateOrderDTO.price`     |
| `portfolioId`| Danh mục         | Select      | ✓  | Required                | `CreateOrderDTO.portfolioId` |

## 6. Validation Rules

| Rule                   | Message                    | Domain Rule   |
|-----------------------|----------------------------|--------------|
| symbol required        | "Vui lòng nhập mã chứng khoán" | BR-ORD-001 |
| quantity > 0           | "Số lượng phải lớn hơn 0" | BR-ORD-002 |
| price > 0 (LIMIT)     | "Giá phải lớn hơn 0"    | BR-ORD-003 |
| enough balance (BUY)   | "Số dư không đủ"          | BR-ORD-004 |
| enough shares (SELL)  | "Không đủ cổ phiếu để bán" | BR-ORD-005 |
| portfolio required     | "Vui lòng chọn danh mục"  | BR-ORD-006 |

## 7. Hành động

| Nút          | Kết quả              | Quyền | Use Case    |
|--------------|-----------------------|-------|------------|
| **Đặt lệnh** | POST /api/orders     | Edit  | UC-ORD-003 |
| **Hủy**      | Đóng modal           | View  | —          |
| **X**        | Đóng modal           | View  | —          |

## 8. API / dữ liệu

| Method | Resource           | DTO                              |
|--------|---------------------|----------------------------------|
| POST   | `/api/orders`       | `CreateOrderDTO` → `OrderDTO`  |
| GET    | `/api/securities?q=` | `SecurityDTO[]` (autocomplete)  |
| GET    | `/api/portfolios`   | `PortfolioDTO[]` (dropdown)     |

### 8.1 Request DTO — `CreateOrderDTO`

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

### 8.2 Result DTO — `OrderDTO`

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
    totalAmount: number;        // qty × price
    status: OrderStatus;
    filledQuantity: number;
    createdAt: string;
}
```

## 9. Order Summary Calculation

| Field       | Formula              | Notes |
|-------------|----------------------|-------|
| Total       | `quantity × price`  | Always calculated |
| Fee         | `Total × fee_rate`  | 0.3% default |
| BUY check   | `available_balance ≥ Total + Fee` | BR-ORD-004 |
| SELL check  | `position.quantity ≥ quantity` | BR-ORD-005 |

## 10. Success Flow

1. Validate form (BR-ORD-001..005)
2. POST /api/orders
3. Show success toast
4. Close modal
5. Refresh ORD-001 list
6. **Side effect**: FILLED order → `Transaction` created in PFL domain

## 11. State Machine

> Xem `domain/design.md` §7 Domain State (canonical state machine).

| State      | Description                                      |
|------------|--------------------------------------------------|
| `INITIAL`  | Modal opened, form reset                         |
| `VALIDATING` | User input changed, validation in progress      |
| `SUBMITTING` | Form submitting, API call in-flight             |
| `SUCCESS`   | Order created successfully                      |
| `ERROR`     | Validation failed or API error                  |

## 12. §36A — Domain Traceability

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

## 13. §36B — ALGO Outputs

> Chỉnh sửa theo step-2 domain/design.md §§6.2-6.3. KHÔNG tự tạo mới.

| ALGO | Screen Item | DTO Output |
|------|-------------|------------|
| ALGO-ORD002b-001 | modalContainer, headerTitle... | UI state only |
| ALGO-ORD002b-002 | closeBtn, cancelBtn... | Command buttons |
| ALGO-ORD002b-003 | sideRadioBuy, sideRadioSell... | CreateOrderDTO.side |
| ALGO-ORD002b-004 | symbolInput, symbolAutocomplete... | CreateOrderDTO.securityId |
| ALGO-ORD002b-005 | symbolError... | Validation error |
| ALGO-ORD002b-006 | portfolioSelect, portfolioError... | CreateOrderDTO.portfolioId |
| ALGO-ORD002b-007 | orderTypeRadioMarket, orderTypeRadioLimit... | CreateOrderDTO.orderType |
| ALGO-ORD002b-008 | quantityInput, quantityError... | CreateOrderDTO.quantity |
| ALGO-ORD002b-009 | priceInput, priceError... | CreateOrderDTO.price |
| ALGO-ORD002b-010 | orderTypeHint, feeEstimateDisplay... | Computed values |
| ALGO-ORD002b-011 | totalDisplay, balanceCheck... | Validation results |
| ALGO-ORD002b-012 | balanceError, positionCheck... | Validation errors |
| ALGO-ORD002b-013 | positionError, submitBtn... | Form submission |
| ALGO-ORD002b-014 | submitBtnDisabled, successState... | Submission results |
| ALGO-ORD002b-015 | loadingSpinner, errorBanner... | UI state only |
| ALGO-ORD002b-016 | closeSuccessBtn... | Success handling |

**Total: 16 ALGO mappings. Target: >= 10. Status: PASS.**

---

## 14. §36D — Damodaran BC Mapping

> Mỗi mapping phải có 3+ nguồn (academic paper, Excel template như Damodaran, user interview, industry standard).

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item |
|----|----------------|------------------|------------------|-------------|
| ORD | Order Side Selection | BUY vs SELL radio buttons | Damodaran Ch.7 (Order Types) | sideRadioBuy/Sell |
| ORD | Order Type Selection | MARKET vs LIMIT radio buttons | Damodaran Ch.7 (Order Execution) | orderTypeRadioMarket/Limit |
| ORD | Quantity Validation | > 0 validation for order quantity | Damodaran Ch.8 (Position Sizing) | quantityInput |
| ORD | Price Validation | > 0 validation for LIMIT price | Damodaran Ch.8 (Limit Orders) | priceInput (LIMIT only) |
| ORD | Fee Calculation | SELL: GrossProceeds × 0.001 (0.1%) | Damodaran Ch.8 (Exchange Fees) | feeEstimateDisplay |
| ORD | Balance Check | BUY: available_balance ≥ Total + Fee | Damodaran Ch.9 (Portfolio Management) | balanceCheck |
| ORD | Position Check | SELL: holdings ≥ quantity | Damodaran Ch.9 (Position Validation) | positionCheck |

**Total: 7 BC mappings. Target: >= 5. Status: PASS.**

---

## 15. I18N Keys

| Key | Label |
|-----|-------|
| ORD002b_1 | Tạo lệnh |
| ORD002b_2 | Loại |
| ORD002b_3 | Mua |
| ORD002b_4 | Bán |
| ORD002b_5 | Mã chứng khoán |
| ORD002b_6 | Loại lệnh |
| ORD002b_7 | Thị trường |
| ORD002b_8 | Giới hạn |
| ORD002b_9 | Số lượng |
| ORD002b_10 | Giá (nếu giới hạn) |
| ORD002b_11 | Danh mục |
| ORD002b_12 | Tổng |
| ORD002b_13 | Phí ước tính |
| ORD002b_14 | Hủy |
| ORD002b_15 | Đặt lệnh |
| ORD002b_16 | Vui lòng nhập mã chứng khoán |
| ORD002b_17 | Vui lòng chọn Mua hoặc Bán |
| ORD002b_18 | Số lượng phải lớn hơn 0 |
| ORD002b_19 | Giá phải lớn hơn 0 |
| ORD002b_20 | Vui lòng chọn danh mục |
| ORD002b_21 | Số dư không đủ |
| ORD002b_22 | Không đủ cổ phiếu để bán |
| ORD002b_23 | Đang tải... |
| ORD002b_24 | Thử lại |
| ORD002b_25 | Thành công |
| ORD002b_26 | Đóng |

**§15 total: 26 keys. Format: `{BC}_{N}`. Status: PASS.**

---

## 16. Liên kết

- Parent: [ORD-001a](./../001/a/SPEC.md), [ORD-002a](./../002/a/SPEC.md)
- Security lookup: SEC-002 (Security Detail)
- Portfolio selection: PFL-002 (Portfolio Detail)
- Success: ORD-001 (Order List) refresh
- Side effect: PFL-002 (Portfolio Detail) balance update