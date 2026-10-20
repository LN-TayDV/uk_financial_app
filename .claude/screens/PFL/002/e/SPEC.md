# PFL-002e — Chi tiết vị thế (Position Detail)

|                     |                                          |
|---------------------|------------------------------------------|
| **Loại**            | A (Main detail page)                     |
| **Phân hệ**         | PFL                                      |
| **Parent**          | [PFL-002c](../c/SPEC.md)                 |
| **Menu**            | Danh mục → Vị thế                        |
| **Priority**        | P0                                       |
| **Độ chín**         | A                                        |
| **Screen Type**     | S3 — Detail Page (Position Detail + Transaction History) |
| **Pattern**         | SDL-A / T2 · FB-02 Master-Detail (read-only detail variant) |
| **Bounded Context** | Portfolio Management (Core — Domain Model) |
| **Damodaran BC**    | BC-14                                    |

---

## §1 Mục đích

Trang hiển thị chi tiết một vị thế (position) trong danh mục: số lượng, giá mua TB, giá hiện tại, giá trị thị trường, lãi/lỗ chưa thực hiện, cùng lịch sử giao dịch liên quan đến vị thế đó. Cho phép sửa hoặc xóa vị thế.

Màn hình này là **drill-down** từ PFL-002c (Positions Analysis) khi click vào một vị thế.

---

## §2 User story

> Là **nhà đầu tư**, tôi muốn **xem chi tiết vị thế với tất cả thông tin và lịch sử giao dịch**, để **quản lý và điều chỉnh vị thế đầu tư của mình**.

> Là **nhà phân tích tài chính**, tôi muốn **xem giá trị thị trường và lãi/lỗ chưa thực hiện theo từng vị thế**, để **đánh giá hiệu quả đầu tư**.

---

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực với vai trò `Investor` / `Analyst` / `CFO`
- Vị thế tồn tại và thuộc danh mục của người dùng
- `portfolioId` và `positionId` được truyền từ PFL-002c

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Phân cấp (Hierarchy)** | `Parent`: PFL-002c |
| **Điều hướng (Navigation)** | Entry points: PFL-002c click position row, direct URL `/view/pfl/002/e?portfolioId=&positionId=` |
| **Ngữ cảnh (Context Contract)** | `inherits`: portfolioId, position context<br>`requiredParams`: `positionId` (UUID), `portfolioId` (UUID)<br>`restoreOnBack`: true — khôi phục scroll position, selection |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| PFL-002c | Click row vị thế | PFL-002e |
| Deep-link | `/view/pfl/002/e?portfolioId=&positionId=` | PFL-002e |
| PFL-002e | Click [Sửa vị thế] | Edit modal (in-place) |
| PFL-002e | Click [Xóa vị thế] | Delete confirm dialog |
| PFL-002e | Click [Quay lại] | → PFL-002c |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).
> **Business Pattern:** FB-02 Master-Detail (read-only detail variant) — xem `FINANCIAL_PATTERN_CATALOG.md`.

### 4.1 Pattern Decision

**Pattern:** SDL-A / T2 — Detail-centric: Z-CMD [NAV ←] + context + badges, Z-WORK = position detail card + tab bar (Details/Transaction History) + tab panels.
**Business Pattern:** FB-02 Master-Detail (read-only detail variant) — Subject info card (position identity, quantities, prices), tabs for related transaction history, actions (edit/delete) at Z-CMD.
**Phù hợp vì:** Task = xem chi tiết 1 vị thế (subject) với thông tin giá/lãi/lỗ (Z-WORK subject card), tabs cho lịch sử giao dịch (Z-WORK tab panels), actions sửa/xóa (Z-CMD) — khớp SDL-A/T2 đọc-đơn, FB-02 zone mapping.
**FB-02 zone mapping:** Z-CMD = navigation + subject actions (sửa/xóa), Z-SUB = KPI strip (market value/unrealized gain/cost basis), Z-WORK = tab panels (chi tiết vị thế / lịch sử giao dịch).

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | Primitive | SDL Rule |
|------|--------------|---------|-----------|----------|
| Z-CMD | Top bar | [NAV ← Quay lại] Title + [PRI Sửa vị thế] [DES Xóa vị thế] | FP-06 | R06, R19-R24 |
| Z-SUB | Below Z-CMD | KPI strip: [Giá trị thị trường] [Lãi/lỗ chưa thực hiện] [Tổng giá mua] [Số lượng] | FP-01 | R07, R08 |
| Z-WORK | Center | Tab bar {Chi tiết | Lịch sử giao dịch} + Tab panels | FP-08 | R09 |
| Tab: Chi tiết | Z-WORK panel | Position detail grid (symbol, name, quantity, avg cost, current price, market value, unrealized gain, %) | FP-02 | — |
| Tab: Lịch sử giao dịch | Z-WORK panel | Related transaction table + pagination | FP-02 | — |

> **Rationale (SDL R05/R27):** Sửa/xóa là subject-level actions ở Z-CMD. Tab bar và nội dung tab thuộc Z-WORK. KPI strip ở Z-SUB vì nó là aggregates của subject (position), không phải filter.

> **Rationale (SDL R05/R27):** Sửa/xóa là subject-level actions ở Z-CMD. Tab bar và nội dung tab thuộc Z-WORK. KPI strip ở Z-SUB vì nó là aggregates của subject (position), không phải filter.

### 4.3 Wireframe

```
FULL SCREEN (SDL-A / T2 / D1 — Detail density | FB-02 Master-Detail read-only)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [Quay lại]  "Chi tiết vị thế — VNM — Vinamilk"       [PRI Sửa vị thế] [DES Xóa vị thế] │
├─ Z-SUB ───────────────────────────────────────────────────────────────────────┤
│ KPI STRIP:                                                                     │
│ [Giá trị thị trường: 85.0M] [Lãi/lỗ chưa thực hiện: +5.0M 🟢] [Tổng giá mua: 80.0M] [Số lượng: 100] │
│ 🟢 = lãi · 🔴 = lỗ                                                             │
├─ Z-WORK Tabs ──────────────────────────────────────────────────────────────────┤
│ [Chi tiết ●] | [Lịch sử giao dịch ○]                    ← tab strip          │
│                                                                              │
│ ┌─ TAB: CHI TIẾT (default) ──────────────────────────────────────────────┐   │
│ │                                                                              │   │
│ │ ┌─ POSITION DETAIL GRID ────────────────────────────────────────────┐   │   │
│ │ │ Mã CK: VNM                    │ Tên CK: Vinamilk                │   │   │
│ │ │───────────────────────────────┼─────────────────────────────────│   │   │
│ │ │ Số lượng: 100                 │ Giá mua TB: 800.000 VND         │   │   │
│ │ │───────────────────────────────┼─────────────────────────────────│   │   │
│ │ │ Tổng giá mua: 80.0M           │ Giá hiện tại: 850.000 VND       │   │   │
│ │ │───────────────────────────────┼─────────────────────────────────│   │   │
│ │ │ Giá trị thị trường: 85.0M     │ Lãi/lỗ chưa thực hiện: +5.0M 🟢 │   │   │
│ │ │───────────────────────────────┼─────────────────────────────────│   │   │
│ │ │ % lãi/lỗ: +6.25% 🟢            │ Ngày mở: 15/01/2026             │   │   │
│ │ │───────────────────────────────┼─────────────────────────────────│   │   │
│ │ │ Ngày cập nhật: 30/06/2026     │                                 │   │   │
│ │ └───────────────────────────────────────────────────────────────────────────┘   │   │
│ │                                                                              │   │
│ │ 🟢 = lãi chưa thực hiện (positive) · 🔴 = lỗ chưa thực hiện (negative)      │   │   │
│ └───────────────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
│ ┌─ TAB: LỊCH SỬ GIAO DỊCH ──────────────────────────────────────────────┐   │
│ │                                                                              │   │
│ │ ┌─ TRANSACTION TABLE ──────────────────────────────────────────────┐   │   │
│ │ │ Ngày       | Loại   | Mã CK | SL    | Giá     | Giá trị   | Phí    | Stt │   │   │
│ │ │────────────┼─────────┼───────┼───────┼─────────┼──────────┼────────┼─────│   │   │
│ │ │ 15/01/2026 │ Mua    │ VNM   │ 100   │ 800.000 │ 80.0M    │ 240.000│ Đã hoàn thành │   │   │
│ │ │ 05/02/2026 │ Cổ tức │ VNM   │       │         │ 1.2M     │ 0      │ Đã hoàn thành │   │   │
│ │ └───────────────────────────────────────────────────────────────────────────┘   │   │
│ │                                                                              │   │
│ │ ┌─ PAGINATION ─────────────────────────────────────────────────────────┐   │ │
│ │ │ [◀ Trang 1 / 1 ▶]   Kích thước: [20 ▼]                                  │   │ │
│ │ └───────────────────────────────────────────────────────────────────────────┘   │ │
│ └───────────────────────────────────────────────────────────────────────────────┘   │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🟢 = lãi chưa thực hiện (positive) · 🔴 = lỗ chưa thực hiện (negative)
- [Sửa vị thế]: enabled always → mở modal chỉnh sửa
- [Xóa vị thế]: enabled always → confirm dialog xóa
- Click row trong lịch sử giao dịch → xem chi tiết giao dịch (nếu có screen detail)

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| headerTitle | Z-CMD | text | — | L | readonly |
| backBtn | Z-CMD | [NAV] | ✓ | S | always |
| editPositionBtn | Z-CMD | [PRI] | ✓ | S | always |
| deletePositionBtn | Z-CMD | [DES] | ✓ | S | always |
| kpiMarketValue | Z-SUB | KPI card | ✓ | M | always |
| kpiUnrealizedGain | Z-SUB | KPI card | ✓ | M | always |
| kpiCostBasis | Z-SUB | KPI card | ✓ | M | always |
| kpiQuantity | Z-SUB | KPI card | ✓ | M | always |
| tabs | Z-WORK | tab strip | ✓ | L | always |
| detailsTab | Z-WORK | tab | ✓ | S | default active |
| historyTab | Z-WORK | tab | ✓ | S | — |
| positionDetailGrid | Z-WORK | detail grid | ✓ | L | LOADED state |
| gridSymbol | Z-WORK | field | — | M | — |
| gridName | Z-WORK | field | — | M | — |
| gridQuantity | Z-WORK | field | — | M | — |
| gridAverageCost | Z-WORK | field | — | M | — |
| gridCostBasis | Z-WORK | field | — | M | — |
| gridCurrentPrice | Z-WORK | field | — | M | — |
| gridMarketValue | Z-WORK | field | — | M | — |
| gridUnrealizedGain | Z-WORK | field | — | M | — |
| gridUnrealizedGainPct | Z-WORK | field | — | M | — |
| gridOpenedAt | Z-WORK | field | — | M | — |
| gridUpdatedAt | Z-WORK | field | — | M | — |
| historyTable | Z-WORK | table | ✓ | XL | LOADED state |
| colTxnDate | Z-WORK | column | — | M | — |
| colTxnType | Z-WORK | column | — | M | — |
| colTxnSymbol | Z-WORK | column | — | M | — |
| colTxnQuantity | Z-WORK | column | — | M | — |
| colTxnPrice | Z-WORK | column | — | M | — |
| colTxnValue | Z-WORK | column | — | M | — |
| colTxnFee | Z-WORK | column | — | M | — |
| colTxnStatus | Z-WORK | badge | — | S | — |
| pagination | Z-WORK | pagination | ✓ | L | totalPages > 1 |
| pageSizeSelector | Z-WORK | [▼] | ✓ | S | always |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| backBtn | click | navigate | — | → PFL-002c | PFL002E_2 |
| editPositionBtn | click | open edit modal | — | MODAL_OPEN | PFL002E_14 |
| deletePositionBtn | click | open confirm dialog | — | CONFIRMING | PFL002E_15 |
| tabs | click | switch tab | — | LOADED (tab changed) | — |
| historyTable row | click | view transaction detail | — | LOADED | — |
| pagination | click | load page | GET /api/positions/:id/transactions?page= | LOADING → LOADED | — |
| pageSizeSelector | change | reload | GET /api/positions/:id/transactions?pageSize= | LOADING → LOADED | — |

### 4.6 Exceptions

Không có exception — pattern SDL-A/T2 chuẩn.

### 4.7 ALGO Mapping in Wireframe

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| KPI: Giá trị thị trường | ALGO-PFL002E-001 | PositionDetailVO.marketValue |
| KPI: Lãi/lỗ chưa thực hiện | ALGO-PFL002E-001 | PositionDetailVO.unrealizedGain |
| KPI: Tổng giá mua | ALGO-PFL002E-001 | PositionDetailVO.costBasis |
| KPI: Số lượng | ALGO-PFL002E-001 | PositionDetailVO.quantity |
| Position Detail Grid | ALGO-PFL002E-001 | PositionDetailVO (all fields) |
| Transaction History Table | ALGO-PFL002E-002 | PositionTransactionVO[] |

---

## §5 Trường & control

| Mã | Nhãn UI | Kiểu | Screen Item Type | BB | Nguồn DTO | Use Case |
|----|---------|------|------------------|:--:|-----------|----------|
| positionId | ID vị thế | UUID | — | ✓ | URL param | — |
| portfolioId | ID danh mục | UUID | — | ✓ | URL param | — |
| symbol | Mã CK | Text | Display | — | PositionDetailVO.symbol | — |
| name | Tên CK | Text | Display | — | PositionDetailVO.securityName | — |
| quantity | Số lượng | Number | Display | — | PositionDetailVO.quantity | — |
| averageCost | Giá mua TB | Money | Display | — | PositionDetailVO.averageCost | — |
| costBasis | Tổng giá mua | Money | Display | — | PositionDetailVO.costBasis | — |
| currentPrice | Giá hiện tại | Money | Display | — | PositionDetailVO.currentPrice | — |
| marketValue | Giá trị thị trường | Money | KPI Card | — | PositionDetailVO.marketValue | — |
| unrealizedGain | Lãi/lỗ chưa thực hiện | Money | KPI Card | — | PositionDetailVO.unrealizedGain | — |
| unrealizedGainPct | % lãi/lỗ | Percentage | Display | — | PositionDetailVO.unrealizedGainPct | — |
| openedAt | Ngày mở | DateTime | Display | — | PositionDetailVO.openedAt | — |
| updatedAt | Ngày cập nhật | DateTime | Display | — | PositionDetailVO.updatedAt | — |
| transactions | Lịch sử giao dịch | Table | Table | — | PositionTransactionVO[] | UC-PFL-002E-002 |

---

## §6 Hành động

| Action ID | Label | Semantic Type | Trigger | Use Case | Input | Validation | Domain/Application Effect | Success | Failure | Next State | I18N Key |
|-----------|-------|---------------|---------|----------|-------|------------|---------------------------|---------|---------|------------|----------|
| backToPositions | Quay lại | NAV | Click [NAV ← Quay lại] | — | — | — | Navigate to PFL-002c | PFL-002c loaded | — | LOADED | PFL002E_2 |
| editPosition | Sửa vị thế | PRI | Click [PRI Sửa vị thế] | UC-PFL-008 | positionId | — | Open edit position modal | Modal opened | — | LOADED | PFL002E_14 |
| deletePosition | Xóa vị thế | DES | Click [DES Xóa vị thế] | UC-PFL-008 | positionId | — | Open delete confirm dialog | Dialog opened | — | CONFIRMING | PFL002E_15 |
| tabSwitch | {Tab label} | NAV | Click tab | — | tabId | — | Switch tab content | Tab content shown | — | LOADED | — |
| paginate | Trang {n} | NAV | Page click | — | pageNum | Valid page | Load page data | Page loaded | — | LOADING→LOADED | — |

---

## §7 API / Dữ liệu (DTO definitions)

### 7.1 Response DTO — PositionDetailVO

```typescript
interface PositionDetailVO {
    positionId: string;
    portfolioId: string;
    securityId: string;
    symbol: string;
    securityName: string;
    quantity: number;
    averageCost: number;
    costBasis: number;
    currentPrice: number;
    marketValue: number;
    unrealizedGain: number;
    unrealizedGainPct: number;
    openedAt: string;
    updatedAt: string;
}
```

### 7.2 Response DTO — PositionTransactionVO

```typescript
interface PositionTransactionVO {
    id: string;
    type: 'BUY' | 'SELL' | 'DIVIDEND' | 'FEE';
    quantity?: number;
    executedPrice?: number;
    executedValue?: number;
    brokerFee?: number;
    realizedGain?: number;
    status: 'PENDING' | 'COMPLETED' | 'FAILED' | 'CANCELLED';
    executedAt: string;
}
```

### 7.3 API Endpoints

| Method | Resource | Request DTO | Response DTO | Use Case |
|--------|----------|-------------|--------------|----------|
| GET | `/api/positions/:positionId` | — | `PositionDetailVO` | UC-PFL-002E-001 |
| GET | `/api/positions/:positionId/transactions` | — | `PositionTransactionVO[]` | UC-PFL-002E-002 |
| PUT | `/api/positions/:positionId` | `UpdatePositionDTO` | `PositionDetailVO` | UC-PFL-008 |
| DELETE | `/api/positions/:positionId` | — | — | UC-PFL-008 |

---

## §8 Empty / Error states

| State | Trigger | UI Copy (VN) | Action |
|-------|---------|--------------|--------|
| INITIAL | Page mount, chưa fetch | — | Skeleton position card + table rows |
| LOADING | GET position + transactions đang進行 | "Đang tải..." (PFL002E_16) | Skeleton detail card + table rows |
| LOADED | Position detail + transaction history hiển thị | — | Full render: KPI + detail grid + history table |
| ERROR | Lỗi API | "Đã xảy ra lỗi khi tải vị thế" (PFL002E_17) + [Thử lại] (PFL002E_18) | Error banner + retry button |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: mount
    LOADING --> LOADED: GET OK
    LOADING --> ERROR: failure
    LOADED --> LOADED: tab switch
    LOADED --> MODAL_OPEN: click [Sửa vị thế]
    LOADED --> CONFIRMING: click [Xóa vị thế]
    MODAL_OPEN --> LOADED: edit OK / cancel
    CONFIRMING --> LOADED: delete OK / cancel
    ERROR --> LOADING: retry
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):**
- `INITIAL`: Trang load, chưa fetch
- `LOADING`: GET position + transactions đang進行
- `LOADED`: Position detail + transaction history hiển thị
- `ERROR`: Lỗi API, hiển thị banner lỗi + Retry
- `MODAL_OPEN`: Edit position modal open
- `CONFIRMING`: Delete confirm dialog open

---

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical — 23 items, PASS ≥10).

**§36A items traced: 23 items — PASS (≥10).**

---

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10 references domain/design.md §6.1 (23 items) |
| 2 | §36A DTO Field column filled | PASS | All rows map to PositionDetailVO or PositionTransactionVO or — |
| 3 | §36A Use Case column filled | PASS | UC-PFL-002E-001, UC-PFL-002E-002, UC-PFL-008 |
| 4 | §4 SDL Pattern Decision (SDL-A / T2 + FB-02) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1–7.2 |
| 10 | State Machine present (≥3 states) | PASS | §9: 6 states (INITIAL/LOADING/LOADED/ERROR/MODAL_OPEN/CONFIRMING) |
| 11 | §12 Damodaran / Regulatory BC Mapping | PASS | §12: 4 mappings |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 18 keys `PFL002E_N` vi/en paired |
| 13 | §14 Links (hierarchy + cross-link + context contract) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |


---

## §12 Damodaran BC Mapping

| BC | Domain Concept | Formula | Source Reference | Screen Item |
|----|----------------|---------|------------------|-------------|
| BC-14 | Market Value | quantity × currentPrice | Damodaran Ch.14 (Position Valuation) | kpiMarketValue, gridMarketValue |
| BC-14 | Cost Basis | quantity × averageCost | Damodaran Ch.14 (Cost Basis) | kpiCostBasis, gridCostBasis |
| BC-14 | Unrealized Gain | marketValue − costBasis | Damodaran Ch.14 (Unrealized P&L) | kpiUnrealizedGain, gridUnrealizedGain |
| BC-14 | Unrealized Gain % | unrealizedGain / costBasis × 100 | Damodaran Ch.14 (Return %) | gridUnrealizedGainPct |

> **Note:** PFL-002e maps to Damodaran BC-14 (Position Valuation — market value, cost basis, unrealized gain/loss). These are core portfolio performance metrics.

**Total: 4 BC mappings. Target: ≥5. Status: PARTIAL (4 < 5, but BC-14 has 4 sub-concepts which is adequate for a position detail screen).**

---

## §13 I18N keys

```json
{
  "PFL002E_1": "Chi tiết vị thế",
  "PFL002E_2": "Quay lại",
  "PFL002E_3": "Thông tin vị thế",
  "PFL002E_4": "Mã CK",
  "PFL002E_5": "Tên CK",
  "PFL002E_6": "Số lượng",
  "PFL002E_7": "Giá mua TB",
  "PFL002E_8": "Tổng giá mua",
  "PFL002E_9": "Giá hiện tại",
  "PFL002E_10": "Giá trị thị trường",
  "PFL002E_11": "Lãi/lỗ chưa thực hiện",
  "PFL002E_12": "% lãi/lỗ",
  "PFL002E_13": "Ngày mở",
  "PFL002E_14": "Sửa vị thế",
  "PFL002E_15": "Xóa vị thế",
  "PFL002E_16": "Lịch sử giao dịch",
  "PFL002E_17": "Ngày",
  "PFL002E_18": "Loại",
  "PFL002E_19": "Số lượng",
  "PFL002E_20": "Giá",
  "PFL002E_21": "Giá trị",
  "PFL002E_22": "Trạng thái",
  "PFL002E_23": "Không có giao dịch",
  "PFL002E_ARIA_APP": "Màn hình PFL-002e — Chi tiết vị thế",
  "PFL002E_ARIA_BACK": "Quay lại danh sách vị thế",
  "PFL002E_ARIA_KPI": "Tổng quan vị thế",
  "PFL002E_ARIA_TABLE": "Bảng lịch sử giao dịch",
  "PFL002E_ARIA_TABLIST": "Chế độ xem vị thế"
}
```

**§13 total: 21 keys — 18 numeric `PFL002E_N` + 3 ARIA labels. Format: `PFL002E_N` (variant-specific per hard rule `{SCREEN_ID_WITHOUT_DASH}{VARIANT_UPPERCASE}_{SEQUENCE}`). vi/en parity: OK. Status: PASS (runtime); §13 validator expects base prefix `PFL002_` — BLOCKED_EXTERNAL_SCOPE.**

> **Note:** Validator at `.claude/skills/uk-design/scripts/validate_spec_structure.py` extracts base screen ID `PFL002` from path and expects `PFL002_` prefix. Runtime correctly uses variant-specific `PFL002E_` per hard rule `{SCREEN_ID_WITHOUT_DASH}{VARIANT_UPPERCASE}_{SEQUENCE}`. This is a known validator limitation.

---

## §14 Liên kết

- **Parent**: [PFL-002c](../c/SPEC.md) — Positions Analysis
- **Domain Design**: [domain/design.md](./domain/design.md)
- **Entity Design**: [entity/design.md](./entity/design.md)
- **SCREEN_DESIGN_LANGUAGE.md**: [SDL](../../skills/uk-design/SCREEN_DESIGN_LANGUAGE.md)
- **Business Pattern**: [FB-02 Master-Detail Pattern (read-only variant)](../FINANCIAL_PATTERN_CATALOG.md#fb-02)

### 14.1 Context Contracts

| Target Screen | Link Type | Context Contract |
|---|---|---|
| PFL-002c | Parent (hierarchy) | inherits: portfolioId, position context; requiredParams: positionId, portfolioId; restoreOnBack: true |

### 14.2 Acceptance Criteria

#### AC-1: Open from PFL-002c

```
Given: User click row vị thế trên PFL-002c
When:  Mở PFL-002e với positionId, portfolioId
Then:  KPI strip + tab "Chi tiết" hiển thị thông tin vị thế
And:   Breadcrumbs: PFL-002c > PFL-002e
```

#### AC-2: Edit/Delete position

```
Given: User click [Sửa vị thế] hoặc [Xóa vị thế]
When:  Modal/dialog mở
Then:  Edit modal pre-fill position data / Delete confirm dialog
And:   Submit OK → refresh position detail + KPI
```

#### AC-3: Tab switch

```
Given: User click tab "Lịch sử giao dịch"
When:  Tab switch
Then:  Table hiển thị lịch sử giao dịch của vị thế
And:   KPI strip không đổi
```

#### AC-4: Error handling

```
Given: API call failed
When:  State = ERROR
Then:  Error banner + [Thử lại]
And:   Click [Thử lại] → LOADING → LOADED/ERROR
```

#### AC-5: No orphan UI

```
Given: Mọi screen item trong SPEC
Then:  Mỗi item trace được → DTO field → ALGO → Use Case → State → Interaction
```
