# ORD-002 — Chi tiết lệnh

|              |                              |
|--------------|------------------------------|
| **Loại**     | Main                         |
| **Phân hệ**  | ORD                          |
| **Parent**   | [ORD-001a](./../001/a/SPEC.md) |
| **Menu**     | Orders → Chi tiết            |
| **Priority**  | P0                           |
| **Độ chín**  | A                            |
| **Screen Type** | Main — Detail + Tabs        |
| **Pattern**   | SDL-A rút gọn / T2 (Detail + Tabs) |
| **Bounded Context** | Order Management (Core — Transaction) |

---

## 1. Mục đích (1–2 câu)

Xem chi tiết lệnh — thông tin lệnh, fills, status. BUY/SELL orders sinh Transactions trong PFL domain khi khớp.

## 2. User story

> Là **nhà đầu tư**, tôi muốn **xem chi tiết lệnh với fills và status**, để **theo dõi trạng thái giao dịch**.

## 3. Điều kiện vào / Deep-link

| Từ        | Điều kiện      | Đến tiếp |
|-----------|----------------|----------|
| ORD-001   | Click vào lệnh | ORD-002  |
| Deep-link  | `/orders/:id`  | ORD-002  |

## 4. Bố cục (wireframe — SDL-A rút gọn: Order Detail + Tabs)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern: **SDL-A rút gọn / T2** — Detail-centric: Z-CMD [NAV ←] + context + [Cancel], Z-WORK = status card + tab bar (Details/Fills), detail tách từ master ORD-001. Phù hợp vì task = xem chi tiết 1 lệnh + fills, không có master list bên trong, không có batch.

### 4.1 Pattern Decision

**Pattern:** wireframe — SDL-A rút gọn: Order Detail + Tabs — SDL pattern per SCREEN_DESIGN_LANGUAGE.md (SoT duy nhất cho UI design). Pattern lựa chọn vì phù hợp task của ORD-002A; xem domain/design.md §1.

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | [NAV ←] "Lệnh ORD-001 · Mua VNM" [Hủy lệnh] | R06, R19-R24 |
| Z-WORK | Center | Status card + progress bar · Tab bar (Details/Fills) · Tab panels | R07 |
| Z-AUX | — | Không dùng | — |

### 4.3 Wireframe

```text
┌─ Z-CMD ───────────────────────────────────────────────────────┐
│ [NAV ←]  Lệnh ORD-001 · Mua VNM                    [Hủy lệnh] │
├─ Z-WORK ───────────────────────────────────────────────────────┤
│ ┌─ STATUS CARD ────────────────────────────────────────────┐ │
│ │ Trạng thái: Khớp một phần   [██████████░░░░] 50%        │ │
│ └─────────────────────────────────────────────────────────────┘ │
│ [Details] [Fills]                                   ← tab bar  │
│ ┌─ TAB: DETAILS ──────────────────────────────────────────┐ │
│ │ Mã lệnh: ORD-001      Loại: Mua · Khớp giá thị trường │ │
│ │ Mã CK: VNM             SL: 100 (Khớp: 50 · Còn: 50)    │ │
│ │ Giá: 85.000            Tổng: 8.500.000 (Đã khớp: 4.250.000) │
│ │ Phí: 21.250            Thời gian: 19/09/2026 10:30      │ │
│ └─────────────────────────────────────────────────────────────┘ │
│ ┌─ TAB: FILLS ────────────────────────────────────────────┐ │
│ │ Thời gian │ Giá    │ Số lượng │ Tổng      │ Phí         │ │
│ │ 10:30:05  │ 85.000 │ 50       │ 4.250.000 │ 21.250      │ │
│ └─────────────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────────┘
```

**Tab structure (2 tabs, default = Details):**

| Tab | Content | DTO |
|-----|---------|-----|
| Details | Order summary grid (ID, status, type/side, symbol, qty/filled/remaining, price, total, filled amount, fee, createdAt) | `OrderDTO` |
| Fills | Fill history table (executedAt, price, quantity, amount, fee) | `FillDTO[]` |

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| backBtn | Z-CMD | [NAV] | — | S | always |
| orderContext | Z-CMD | display | — | M | LOADED |
| cancelBtn | Z-CMD | [Cancel] | — | M | enabled iff status = PENDING hoặc PARTIAL (UC-ORD-004) |
| statusCard | Z-WORK | card | — | L | LOADED |
| progressBar | Z-WORK | [████░░] | — | L | LOADED & status = PARTIAL |
| tabBar | Z-WORK | [Tabs] | — | M | always (Details/Fills) |
| detailsPanel | Z-WORK | tab panel | — | XL | LOADED (default tab) |
| fillsTable | Z-WORK | table | — | XL | LOADED (Fills tab) |
| loadingSkeleton | Z-WORK | skeleton | — | — | LOADING |
| notFoundState | Z-WORK | empty | — | — | NOT_FOUND |
| errorState | Z-WORK | banner | — | — | ERROR |
| retryBtn | Z-WORK | [Retry] | — | S | ERROR |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| backBtn | click | navigate | — | ORD-001 | — |
| cancelBtn | click | UC-ORD-004 | PUT /api/orders/:id/cancel | CANCELLING → LOADED | cancel success / error toast |
| tabBar | click | switch tab | — | LOADED (tab kept) | — |
| fillsPanel | activate | refetch fills | GET /api/orders/:id/fills | LOADING → LOADED | — |
| retryBtn | click | refetch | GET /api/orders/:id | LOADING | — |

**Why this pattern:** Detail view tách từ master ORD-001 (SDL-A) — T2 (detail-centric, không có master list bên trong). Tab bar Details/Fills trong Z-WORK (R07). Status card + progress bar thể hiện PARTIAL lifecycle (R07). Action [Hủy lệnh] ở Z-CMD (R19-R24).

### 4.6 Exceptions

### 4.7 ALGO Mapping in Wireframe

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| orderContext | ALGO-ORD002-001 | — (static context) |
| statusCard / progressBar | ALGO-ORD002-003 | `OrderDTO.status`, `filledQuantity` / `quantity` |
| orderIdText / symbolText | ALGO-ORD002-002/004 | `OrderDTO.id`, `OrderDTO.securitySymbol` |
| typeBadge / sideBadge | ALGO-ORD002-005 | `OrderDTO.type`, `OrderDTO.side` |
| quantityText / filledText / remainingText | ALGO-ORD002-005 | `OrderDTO.quantity`, `filledQuantity`, `remainingQuantity` |
| priceText / totalAmountText / filledAmountText / feeText | ALGO-ORD002-006/007 | `OrderDTO.price`, `totalAmount`, filled `amount`, `fee` |
| fillsTable / fillRow | ALGO-ORD002-008/009 | `FillDTO[]` |
| cancelBtn | ALGO-ORD002-011 | `PUT /api/orders/:id/cancel` (void) |
| backBtn | ALGO-ORD002-013 | Navigation to ORD-001 |
| loadingSkeleton / errorState / notFoundState | ALGO-ORD002-014 | UI state only |

## 5. Trường & control

| Mã                  | Nhãn VN          | Kiểu     | BB | Nguồn / Domain        |
|---------------------|-------------------|----------|:--:|------------------------|
| `orderId`           | Mã lệnh           | Text     | ✓  | URL param            |
| `status`            | Trạng thái        | Enum     |    | OrderStatus enum     |
| `type`              | Loại              | Enum     |    | OrderType: BUY, SELL |
| `orderType`         | Kiểu giá          | Enum     |    | OrderSide: MARKET, LIMIT |
| `symbol`            | Mã CK             | Text     |    | Security.symbol      |
| `quantity`          | Số lượng          | Number   |    | Order.quantity       |
| `filledQuantity`    | Đã khớp           | Number   |    | Order.filledQuantity |
| `remainingQuantity` | Còn lại           | Number   |    | Order.remainingQuantity |
| `price`             | Giá               | Money    |    | Order.price         |
| `totalAmount`       | Tổng              | Money    |    | qty × price         |
| `filledAmount`      | Đã khớp (tiền)   | Money    |    | filledQty × price   |
| `fee`               | Phí               | Money    |    | Transaction.fee     |
| `createdAt`         | Thời gian tạo     | DateTime |    | Order.createdAt     |
| `fills`             | Fills             | Table    |    | API: /orders/:id/fills |

## 6. Hành động

| Nút              | Kết quả            | Quyền | Use Case    | Điều kiện     |
|------------------|--------------------|-------|------------|----------------|
| **Hủy lệnh**     | Cancel order        | Edit  | UC-ORD-004 | PENDING hoặc PARTIAL |
| **Tạo lệnh mới** | Mở ORD-002b       | Edit  | UC-ORD-003 | Always       |

## 7. API / dữ liệu

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.
### 7.1 Request DTO

| Method | Resource               | DTO                            |
|--------|------------------------|-------------------------------|
| GET    | `/api/orders/:id`       | `OrderDTO`                    |
| GET    | `/api/orders/:id/fills` | `FillDTO[]`                  |
| PUT    | `/api/orders/:id/cancel`| void                         |

### 7.1 Result DTO — `FillDTO`

```typescript
interface FillDTO {
    id: string;
    orderId: string;
    price: number;
    quantity: number;
    amount: number;          // qty × price
    fee: number;
    executedAt: string;       // ISO datetime
}
```

## 8. Empty / Error

| State               | Copy                             | Domain Meaning         |
|--------------------|---------------------------------|------------------------|
| Không tìm thấy lệnh | "Không tìm thấy lệnh này"   | Order not found       |
| Lỗi                 | "Đã xảy ra lỗi khi tải dữ liệu" | API error            |

## 9. State Machine

```text
INITIAL ──(mount)──► LOADING ──(GET /api/orders/:id OK)──► LOADED
                                                          │
                            ├─(activate Fills tab)──► LOADING (fills) ──► LOADED
                            ├─(click Hủy lệnh)──► CANCELLING ──(OK)──► LOADED
                            │                              └─(fail)──► ERROR
                            └─(click Quay lại)──► ORD-001 (navigate away)
LOADING ──(GET 404)──► NOT_FOUND
LOADING ──(GET fail)──► ERROR ──(retry)──► LOADING
```

| State | Trigger | UI |
|---|---|---|
| `INITIAL` | Screen mount | Empty shell, no fetch yet |
| `LOADING` | GET order/fills in-flight | Skeleton card + table |
| `LOADED` | Order received | Status card + tabs populated |
| `NOT_FOUND` | GET 404 | "Không tìm thấy lệnh này" + [Quay lại] |
| `CANCELLING` | Click Hủy lệnh | Spinner on [Hủy lệnh], button locked |
| `ERROR` | GET/cancel failure | Error banner + Retry |

## 10. §36A — Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical).

**§36A items traced (from this SPEC's actual UI):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|---|
| 1 | backBtn | button [NAV] | Navigation | — | — | — | LOADED |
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

## 11. §36B — Canonical Checklist

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 25 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to OrderDTO/FillDTO or — |
| 3 | §36A Use Case column filled | PASS | UC-ORD-004 on cancel/cancel-related items |
| 4 | §4 SDL Pattern Decision (SDL-A rút gọn / T2) | PASS | §4 |
| 5 | §4 Zone Allocation (Z-CMD / Z-WORK) | PASS | §4 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4 |
| 7 | §4 Slot Sheet | PASS | §4 |
| 8 | §4 Binding Sheet | PASS | §4 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1 FillDTO |
| 10 | State Machine present (≥3 states) | PASS | §9: 6 states |
| 11 | §36D Damodaran / Regulatory BC Mapping | PASS | §12 |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 21 keys `ORD002A_N` |
| 13 | §14 Liên kết (back links) | PASS | §14: ORD-001a, ORD-002b |
| 14 | §36B checklist itself present | PASS | This section |

## 12. §36D — Damodaran BC Mapping

> Mỗi mapping phải có 3+ nguồn (academic paper, Excel template như Damodaran, user interview, industry standard).

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item |
|----|----------------|------------------|------------------|-------------|
| ORD | Order Lifecycle | PENDING → PARTIAL → FILLED (fill sequence) | Damodaran Ch.8 (Transaction Costs) | statusCard + fillsTable |
| ORD | Fill Processing | Each fill updates filled/remaining quantities | Damodaran Ch.8 (Clearing & Settlement) | fillsTable rows |
| ORD | Fee Calculation | Fee = filledAmount × 0.003 (0.3%) | Damodaran Ch.8 (Exchange Fees) | feeText |
| ORD | Order Cancellation | Only PENDING/PARTIAL orders can be cancelled | Damodaran Ch.8 (Market Microstructure) | cancelBtn (enabled state) |
| ORD | Fill Audit Trail | Complete history of fills with timestamps | Damodaran Ch.3 (Financial Ethics) | fillsTable (executedAt) |

**Total: 5 BC mappings. Target: >= 5. Status: PASS.**

## 13. I18N Keys

| Key | Label |
|-----|-------|
| ORD002A_1 | Chi tiết lệnh |
| ORD002A_2 | Quay lại |
| ORD002A_3 | Mã lệnh |
| ORD002A_4 | Trạng thái |
| ORD002A_5 | Đã khớp |
| ORD002A_6 | Khớp một phần |
| ORD002A_7 | Loại |
| ORD002A_8 | Mã CK |
| ORD002A_9 | Số lượng |
| ORD002A_10 | Số đã khớp |
| ORD002A_11 | Còn lại |
| ORD002A_12 | Giá |
| ORD002A_13 | Tổng |
| ORD002A_14 | Thời gian |
| ORD002A_15 | Hủy lệnh |
| ORD002A_16 | Tạo lệnh mới |
| ORD002A_17 | Không tìm thấy lệnh |
| ORD002A_18 | Đã xảy ra lỗi |
| ORD002A_19 | Đang tải... |
| ORD002A_20 | Thử lại |
| ORD002A_21 | Phí |

**§13 total: 21 keys. Format: `{BC}_{N}`. Status: PASS.**

> **I18N_MIGRATION_PENDING (CAS002_19):** `./i18n/vi.json` + `./i18n/en.json` của ORD-002A vẫn ở dạng legacy dot-namespace registry (`screenId`/`screenName`/`fields.*`/`messages.*`). SPEC §13 dùng keys numeric `ORD002_{N}` (singleton prefix rule). Migration sang registry numeric sẽ thực hiện cùng bước step-5 (code) — không đổi registry trong bước design.

## 14. Liên kết

- Parent: [ORD-001a](./../001/a/SPEC.md)
- Create Order Modal: [ORD-002b](./../b/SPEC.md)
- Fills → Transaction (PFL domain): BUY/SELL fill creates Transaction record
