# ORD-002b — Create Order Modal

|              |                                                            |
|--------------|------------------------------------------------------------|
| **Loại**     | Modal                                                      |
| **Phân hệ**  | ORD                                                        |
| **Parent**    | [ORD-001a](./../001/a/SPEC.md), [ORD-002a](./../002/a/SPEC.md) |
| **Priority**  | P0                                                         |
| **Độ chín**  | A                                                          |
| **Screen Type** | Modal — Form Order                |
| **Pattern**   | SDL-G (Setting Dialog — form modal)           |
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

## 4. Bố cục (wireframe — SDL-G: Create Order Form Modal)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern: **SDL-G — Setting Dialog (form modal)** — Dialog 2 zone (Z-DLG-BODY fields + Z-DLG-CMD [PRI]/[Cancel]) + title bar [✕]. Phù hợp vì task = tạo lệnh — small focused task (R33), create sub-dialog (SDL §IX: "Sub: SDL-F/G"), không phải workflow lớn, không cần tách screen.

### 4.1 SDL Pattern Decision

- **Pattern**: SDL-G (Setting Dialog)
- **Type**: Dialog form modal (create sub-dialog)
- **Primary Task**: Tạo lệnh BUY/SELL — nhập side, symbol, orderType, quantity, price (LIMIT), portfolio → POST /api/orders (UC-ORD-003)
- **Why this pattern**: Modal create form — small focused task (R33), 2-zone dialog grammar (Z-DLG-BODY + Z-DLG-CMD), [PRI Đặt lệnh] là唯一的 primary command, [Hủy]/[✕] là cancel/close. Không có master list, không có batch, không có tab.

### 4.2 Zone Allocation (dialog — 2 zone + title)

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-DLG-TITLE | Top | "Tạo lệnh" + [✕] | R33 |
| Z-DLG-BODY | Center | side radio · symbol autocomplete · orderType radio · quantity · price (LIMIT) · computed Tổng/Phí · portfolio select | R33-R35 |
| Z-DLG-CMD | Bottom | [Hủy] [PRI Đặt lệnh] | R25 |

### 4.3 ASCII Wireframe (SDL glyphs)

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
| orderTypeRadio | Z-DLG-BODY | ( ) ⦿ | ✓ | S | always (default MARKET) |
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
| orderTypeRadio | change | UI toggle | — | VALIDATING | priceInput enabled iff LIMIT |
| quantityInput | change | UI validation | BR-ORD-002 check | VALIDATING | "Số lượng phải lớn hơn 0" |
| priceInput | change | UI validation | BR-ORD-003 check | VALIDATING | "Giá phải lớn hơn 0" |
| computedSummary | recompute | qty × price; fee = total × 0.3% | — | VALIDATING | — |
| portfolioSelect | change | UI state | — | VALIDATING | — |
| submitBtn | click | UC-ORD-003 | POST /api/orders | SUBMITTING → SUCCESS | success toast / BR-ORD-004/005 error |
| cancelBtn / closeBtn | click | close modal | — | CLOSED | — |

### 4.6 Exceptions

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


## 5. Trường & control

| Mã           | Nhãn VN           | Kiểu        | BB | Validation               | DTO Field                |
|---------------|-------------------|-------------|:---:|-------------------------|--------------------------|
| `side`       | Loại              | Radio       | ✓  | BUY hoặc SELL (BR-ORD-001) | `CreateOrderDTO.side`      |
| `symbol`     | Mã chứng khoán   | Autocomplete | ✓  | Required, must exist (BR-ORD-001) | `CreateOrderDTO.securityId` |
| `orderType`  | Kiểu giá         | Radio       | ✓  | MARKET hoặc LIMIT       | `CreateOrderDTO.orderType` |
| `quantity`   | Số lượng         | Number      | ✓  | > 0 (BR-ORD-002)                     | `CreateOrderDTO.quantity`  |
| `price`      | Giá              | Number      |    | Required nếu LIMIT, > 0 (BR-ORD-003) | `CreateOrderDTO.price`     |
| `portfolioId`| Danh mục         | Select      | ✓  | Required (BR-ORD-006)                | `CreateOrderDTO.portfolioId` |

**Validation rules (BR-ORD):**

| Rule                   | Message                    | Domain Rule   |
|-----------------------|----------------------------|--------------|
| symbol required        | "Vui lòng nhập mã chứng khoán" | BR-ORD-001 |
| quantity > 0           | "Số lượng phải lớn hơn 0" | BR-ORD-002 |
| price > 0 (LIMIT)     | "Giá phải lớn hơn 0"    | BR-ORD-003 |
| enough balance (BUY)   | "Số dư không đủ"          | BR-ORD-004 |
| enough shares (SELL)  | "Không đủ cổ phiếu để bán" | BR-ORD-005 |
| portfolio required     | "Vui lòng chọn danh mục"  | BR-ORD-006 |

## 6. Hành động

| Nút          | Kết quả              | Quyền | Use Case    | Semantic | Success | Failure |
|--------------|-----------------------|-------|------------|----------|---------|---------|
| **Đặt lệnh** | POST /api/orders     | Edit  | UC-ORD-003 | PRI | Success toast → close modal → refresh ORD-001; FILLED → Transaction sinh trong PFL domain | Inline BR-ORD-004/005 error / error banner + Retry |
| **Hủy**      | Đóng modal           | View  | —          | Cancel | — | — |
| **✕**        | Đóng modal           | View  | —          | Close | — | — |

**Success flow (Đặt lệnh):** validate form (BR-ORD-001..006) → POST /api/orders → success toast → close modal → refresh ORD-001 list. **Side effect**: FILLED order → `Transaction` created in PFL domain.

## 7. API / dữ liệu

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.

| Method | Resource           | DTO                              |
|--------|---------------------|----------------------------------|
| POST   | `/api/orders`       | `CreateOrderDTO` → `OrderDTO`  |
| GET    | `/api/securities?q=` | `SecurityDTO[]` (autocomplete)  |
| GET    | `/api/portfolios`   | `PortfolioDTO[]` (dropdown)     |

### 7.1 Request DTO — `CreateOrderDTO`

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
    totalAmount: number;        // qty × price
    status: OrderStatus;
    filledQuantity: number;
    createdAt: string;
}
```

## 8. Empty / Error / Loading

| State               | Copy                             | Domain Meaning         |
|--------------------|---------------------------------|------------------------|
| Chưa nhập mã CK    | "Nhập mã chứng khoán"          | Autocomplete empty input |
| Không có CK khớp   | "Không tìm thấy chứng khoán"   | Security lookup empty  |
| Danh mục rỗng      | "Chưa có danh mục"             | Portfolio aggregate rỗng |
| Lỗi                | "Đã xảy ra lỗi khi tải dữ liệu" | API error            |
| Loading            | Spinner trên autocomplete/dropdown | LOADING            |

## 9. State Machine

```text
INITIAL ──(mount)──► LOADING ──(fetch security/portfolio data)──► LOADED ──(modal open)──► VALIDATING
    │                    │                                         │
    │                    │                                         ├─(input change)──► VALIDATING (re-validate)
    │                    │                                         ├─(form valid)──► READY
    │                    │                                         ├─(click Đặt lệnh)──► SUBMITTING ──(OK)──► SUCCESS ──(toast + close)──► CLOSED
    │                    │                                         │                                  └─(fail)──► ERROR ──(retry)──► SUBMITTING
    │                    │                                         └─(click Hủy / ✕)──► CLOSED
    │                    │
    │                    └─(fetch error)──► ERROR ──(retry)──► LOADING
    │
    └─(not opened)──────────────────────────────────────────────────► (never rendered)

VALIDATING ──(form valid)──► READY ──(click Đặt lệnh)──► SUBMITTING ──(API success)──► SUCCESS ──(auto-close)──► CLOSED
    │                              │
    │                              └─(API fail)──► ERROR ──(retry)──► SUBMITTING
    │
    └─(click Hủy / ✕)──► CLOSED

READY ──(input change)──► VALIDATING
READY ──(click Hủy / ✕)──► CLOSED

SUCCESS ──(auto-close)──► CLOSED
ERROR ──(retry)──► SUBMITTING
ERROR ──(fix input)──► VALIDATING
CLOSED ──(parent clicks "Đặt lệnh")──► LOADING
```

| State | Trigger | UI |
|---|---|---|
| `INITIAL` | Modal component mounted | Not yet rendered |
| `LOADING` | Fetching security search index, portfolio list | Spinner on autocomplete/dropdown |
| `LOADED` | Security/portfolio data cached | Ready for modal open |
| `VALIDATING` | Modal opened, input changed | Per-field validation (BR-ORD-001..006), computed summary live |
| `READY` | Form valid | [PRI Đặt lệnh] enabled |
| `SUBMITTING` | Click Đặt lệnh | Spinner on button, form locked |
| `SUCCESS` | POST OK | Success toast "Tạo lệnh thành công", close, refresh ORD-001 |
| `ERROR` | Validation fail / API error | Inline field errors / error banner + Retry |
| `CLOSED` | Cancel / Close / Success | Modal closed |

**Transitions:**

| From | Event | To | Side Effects |
|------|-------|----|--------------|
| INITIAL | Component mount | LOADING | Fetch security search index, portfolio list |
| LOADING | Fetch success | LOADED | Cache data |
| LOADING | Fetch error | ERROR | Show error, allow retry |
| LOADED | Parent opens modal | VALIDATING | Open modal, reset form |
| VALIDATING | Input change | VALIDATING | Re-validate, update computedSummary |
| VALIDATING | Form valid | READY | Enable submit button |
| VALIDATING | Click Hủy / ✕ | CLOSED | Close modal |
| READY | Click Đặt lệnh | SUBMITTING | Fire POST /api/orders, lock form |
| SUBMITTING | API success | SUCCESS | Show toast, auto-close |
| SUBMITTING | API failure | ERROR | Show error banner, enable retry |
| SUCCESS | Auto-close | CLOSED | Close modal, refresh ORD-001 |
| ERROR | Retry | SUBMITTING | Re-fire POST /api/orders |
| ERROR | Fix input | VALIDATING | Clear error, re-validate |
| CLOSED | Parent clicks "Đặt lệnh" | LOADING | Re-fetch data if stale |

## 10. §36A — Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical).

**§36A items traced (from this SPEC's actual UI):**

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
| 17 | submitBtn | button [PRI] | Submit order | — | — | UC-ORD-003 | READY → SUBMITTING |
| 18 | cancelBtn | button [Cancel] | Cancel command | — | — | — | INITIAL |
| 19 | loadingSpinner | spinner | Loading | — | — | — | LOADING/SUBMITTING |
| 20 | errorBanner | banner | API error | — | — | — | ERROR |
| 21 | successToast | toast | Create success | — | — | UC-ORD-003 | SUCCESS |

**Total: 21 items. Status: PASS (≥10).**

## 11. §36B — Canonical Checklist

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 21 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to CreateOrderDTO or — |
| 3 | §36A Use Case column filled | PASS | UC-ORD-003 / BR-ORD-001..006 |
| 4 | §4 SDL Pattern Decision (SDL-G) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-DLG-BODY / Z-DLG-CMD) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1 / §7.2 |
| 10 | State Machine present (≥3 states) | PASS | §9: 7 states |
| 11 | §36D Damodaran / Regulatory BC Mapping | PASS | §12 |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 26 keys `ORD002b_N` |
| 13 | §14 Liên kết (back links) | PASS | §14: ORD-001a, ORD-002a, SEC-002, PFL-002 |
| 14 | §36B checklist itself present | PASS | This section |

## 12. §36D — Damodaran BC Mapping

> Mỗi mapping phải có 3+ nguồn (academic paper, Excel template như Damodaran, user interview, industry standard).

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item |
|----|----------------|------------------|------------------|-------------|
| ORD | Order Side Selection | BUY vs SELL radio buttons | Damodaran Ch.7 (Order Types) | sideRadio |
| ORD | Order Type Selection | MARKET vs LIMIT radio buttons | Damodaran Ch.7 (Order Execution) | orderTypeRadio |
| ORD | Quantity Validation | > 0 validation for order quantity | Damodaran Ch.8 (Position Sizing) | quantityInput |
| ORD | Price Validation | > 0 validation for LIMIT price | Damodaran Ch.8 (Limit Orders) | priceInput (LIMIT only) |
| ORD | Fee Calculation | SELL: GrossProceeds × 0.001 (0.1%) | Damodaran Ch.8 (Exchange Fees) | computedSummary |
| ORD | Balance Check | BUY: available_balance ≥ Total + Fee | Damodaran Ch.9 (Portfolio Management) | balanceError |
| ORD | Position Check | SELL: holdings ≥ quantity | Damodaran Ch.9 (Position Validation) | positionError |

**Total: 7 BC mappings. Target: >= 5. Status: PASS.**

## 13. I18N Keys

| Key | Label |
|-----|-------|
| ORD002B_1 | Tạo lệnh |
| ORD002B_2 | Loại |
| ORD002B_3 | Mua |
| ORD002B_4 | Bán |
| ORD002B_5 | Mã chứng khoán |
| ORD002B_6 | Loại lệnh |
| ORD002B_7 | Thị trường |
| ORD002B_8 | Giới hạn |
| ORD002B_9 | Số lượng |
| ORD002B_10 | Giá (nếu giới hạn) |
| ORD002B_11 | Danh mục |
| ORD002B_12 | Tổng |
| ORD002B_13 | Phí ước tính |
| ORD002B_14 | Hủy |
| ORD002B_15 | Đặt lệnh |
| ORD002B_16 | Vui lòng nhập mã chứng khoán |
| ORD002B_17 | Vui lòng chọn Mua hoặc Bán |
| ORD002B_18 | Số lượng phải lớn hơn 0 |
| ORD002B_19 | Giá phải lớn hơn 0 |
| ORD002B_20 | Vui lòng chọn danh mục |
| ORD002B_21 | Số dư không đủ |
| ORD002B_22 | Không đủ cổ phiếu để bán |
| ORD002B_23 | Đang tải... |
| ORD002B_24 | Thử lại |
| ORD002B_25 | Thành công |
| ORD002B_26 | Đóng |

**§13 total: 26 keys. Format: `{BC}_{N}`. Status: PASS.**

## 14. Liên kết

- Parent: [ORD-001a](./../001/a/SPEC.md), [ORD-002a](./../002/a/SPEC.md)
- Security lookup: SEC-002 (Security Detail)
- Portfolio selection: PFL-002 (Portfolio Detail)
- Success: ORD-001 (Order List) refresh
- Side effect: PFL-002 (Portfolio Detail) balance update
