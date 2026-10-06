# PFL-002c — Positions Tab

|              |                              |
|--------------|------------------------------|
| **Loại**     | Tab                          |
| **Phân hệ**  | PFL                          |
| **Parent**   | [PFL-002a](../a/SPEC.md)     |
| **Priority** | P0                           |
| **Độ chín**  | A                            |
| **Screen Type** | Tab/Table — List + Actions |
| **Pattern**   | PATTERN-007 (List Table + Action Bar) |
| **Bounded Context** | Portfolio Management (Supporting — Domain Service) |

---

## 1. Mục đích (1–2 câu)

Tab hiển thị danh sách positions (chứng khoán đang nắm giữ) trong danh mục, với market value và unrealized gain được tính theo Damodaran BC-14.

## 2. User story

> Là **nhà đầu tư**, tôi muốn **xem positions với giá mua, giá hiện tại và lãi/lỗ**, để **đánh giá hiệu suất từng position theo BC-14**.

## 3. Điều kiện vào / Deep-link

| Từ        | Điều kiện           | Đến tiếp |
|-----------|---------------------|----------|
| PFL-002a  | Click tab Positions | PFL-002c |
| Deep-link  | `/portfolios/:id/positions` | PFL-002c |

## 4. Bố cục (wire)

```
┌─────────────────────────────────────────────────────────────────┐
│ Header: "Positions" [+ Thêm Position]                          │
├─────────────────────────────────────────────────────────────────┤
│ Filters: [Mã] [Sắp xếp ▼]                                   │
├─────────────────────────────────────────────────────────────────┤
│ Table — Damodaran BC-14 Position Calculations                    │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ Mã  │ Tên      │ SL   │ Giá mua │ Giá hiện │ Lãi/Lỗ │ %││
│ ├──────┼───────────┼───────┼───────────┼────────────┼──────────┼──┤│
│ │ VNM │ Vinamilk │ 100  │ 80.000  │ 85.000   │ +5.000  │+6%││
│ └─────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

**Nguồn cột (Damodaran BC-14):**
- `Mã`: `security.symbol` — SEC domain lookup
- `SL`: `position.quantity` — Position entity
- `Giá mua TB`: `position.average_cost` — AVG_COST formula (BC-14)
- `Giá hiện tại`: `position.current_price` — MarketData projection (R-109)
- `Lãi/Lỗ`: `market_value − cost_basis` — BC-14
- `%`: `(unrealized / cost_basis) × 100` — BC-14

## 5. Trường & control

| Mã                          | Nhãn VN        | Kiểu       | BB | Nguồn / Damodaran Ref         |
|-----------------------------|---------------|------------|:--:|-------------------------------|
| `positions`                | Danh sách     | Table      |    | API                          |
| `positions[].securityId`    | Mã CK         | Link       |    | `Security.symbol` — SEC domain |
| `positions[].securityName`  | Tên           | Text       |    | `Security.name` — SEC domain   |
| `positions[].quantity`       | Số lượng      | Number     |    | Position.quantity             |
| `positions[].averageCost`  | Giá mua TB    | Money      |    | AVG_COST formula — BC-14      |
| `positions[].currentPrice` | Giá hiện tại | Money      |    | MarketData.currentPrice — BC-14 |
| `positions[].marketValue`  | Giá trị       | Money      |    | qty × price — BC-14          |
| `positions[].gainLoss`     | Lãi/Lỗ       | Money      |    | marketValue − costBasis — BC-14 |
| `positions[].gainLossPercent` | %           | Percentage |    | gainLoss / costBasis × 100 — BC-14 |

## 6. Hành động

| Nút                 | Kết quả           | Quyền | Use Case   | Domain Event |
|---------------------|-------------------|-------|------------|-------------|
| **Thêm Position**   | Mở modal thêm     | Edit  | UC-PFL-006 | `PositionAdded` |
| **Edit Position**   | Mở modal sửa     | Edit  | UC-PFL-007 | —           |
| **Delete Position**  | Confirm + DELETE   | Edit  | UC-PFL-008 | —           |

## 7. API / dữ liệu

| Method | Resource                                 | DTO                              |
|--------|-----------------------------------------|----------------------------------|
| GET    | `/api/portfolios/:id/positions`          | `PositionDTO[]`                  |
| POST   | `/api/portfolios/:id/positions`          | `CreatePositionDTO` → `PositionDTO` |
| PUT    | `/api/portfolios/:id/positions/:pid`     | `UpdatePositionDTO` → `PositionDTO` |
| DELETE | `/api/portfolios/:id/positions/:pid`     | void                             |

### 7.1 Request DTO — `CreatePositionDTO`

```typescript
interface CreatePositionDTO {
    securityId: string;   // FK → Security
    quantity: number;       // > 0
    averageCost: number;   // >= 0
}
```

### 7.2 Result DTO — `PositionDTO`

```typescript
interface PositionDTO {
    id: string;
    securityId: string;     // FK → Security
    securitySymbol: string; // from Security
    securityName: string;   // from Security
    quantity: number;
    averageCost: number;     // AVG_COST — BC-14
    currentPrice: number;    // MarketData — BC-14
    marketValue: number;      // qty × price — BC-14
    costBasis: number;       // qty × avgCost — BC-14
    gainLoss: number;        // marketValue − costBasis — BC-14
    gainLossPercent: number;  // gainLoss / costBasis × 100 — BC-14
}
```

## 8. Empty / Error

| State           | Copy                                   | Domain Meaning                  |
|----------------|---------------------------------------|-------------------------------|
| Không có position | "Chưa có position nào. [Thêm position]" | Position aggregate rỗng       |
| Lỗi API         | "Đã xảy ra lỗi khi tải. [Thử lại]" | API call failed                |
| Loading         | Skeleton: table rows skeleton           | State: LOADING                |

## 9. UAT tối thiểu

| ID              | Given              | When   | Then                                  |
|-----------------|--------------------|--------|---------------------------------------|
| UAT-PFL002c-01 | Có 3 positions   | Load  | Table = 3 rows; Lãi/Lỗ = Σ(market − cost) |
| UAT-PFL002c-02 | Không có position | Load  | Empty state: "Chưa có position nào"  |
| UAT-PFL002c-03 | 1 position (VNM)  | Load  | Row: qty × avgCost = costBasis; qty × price = marketValue |

## 10. §36A Domain Traceability

| Screen Item           | Domain Concept                | DTO Field                     | Damodaran Ref |
|---------------------|----------------------------|------------------------------|--------------|
| Table: Positions      | Position aggregate           | `PositionDTO[]`              | —             |
| Col: Mã             | Security.symbol              | `PositionDTO.securitySymbol`  | SEC domain    |
| Col: Tên            | Security.name                | `PositionDTO.securityName`   | SEC domain    |
| Col: SL             | Position.quantity             | `PositionDTO.quantity`        | —             |
| Col: Giá mua TB    | Average Cost                 | `PositionDTO.averageCost`     | BC-14         |
| Col: Giá hiện tại  | Current Price                | `PositionDTO.currentPrice`     | BC-14         |
| Col: Giá trị        | Market Value (position)      | `PositionDTO.marketValue`      | BC-14         |
| Col: Lãi/Lỗ        | Unrealized Gain per position  | `PositionDTO.gainLoss`         | BC-14         |
| Col: %              | Unrealized Gain %            | `PositionDTO.gainLossPercent`  | BC-14         |
| Filter: Mã         | Security filter              | Query param: `securityId`     | SEC domain    |
| Action: Thêm        | UC-PFL-006 AddPosition       | `CreatePositionDTO`           | —             |
| Action: Sửa        | UC-PFL-007 UpdatePosition    | `UpdatePositionDTO`           | —             |
| Action: Xóa        | UC-PFL-008 DeletePosition    | DELETE /positions/:id         | —             |
| Empty state         | Position aggregate rỗng      | —                            | —             |
| Error state         | Operation failed              | —                            | —             |

**§36A total: 15 items**

## 11. §36B Canonical Checklist

| Check | Status | Evidence |
|-------|--------|---------|
| CSS tokens `--uk-app-*` | N/A | Tab of parent screen (PFL-002a) |
| State machine | ✅ | Parent PFL-002a manages: INITIAL→LOADING→LOADED→ERROR |
| §36A traceable | ✅ | §10: 15 screen items traceable |
| Damodaran BC-14 refs | ✅ | All 5 columns traceable to BC-14 formulas |
| DTO with field definitions | ✅ | §7.2: PositionDTO with calculation annotations |
| Empty state | ✅ | §8: domain-meaningful message |
| Error state | ✅ | §8: error message + retry |

## §13 I18N Keys

| Key | Label |
|---|---|
| PFL002C_1 | Positions |
| PFL002C_2 | Thêm Position |
| PFL002C_3 | Mã |
| PFL002C_4 | Tên |
| PFL002C_5 | SL |
| PFL002C_6 | Giá mua TB |
| PFL002C_7 | Giá hiện tại |
| PFL002C_8 | Lãi/Lỗ |
| PFL002C_9 | % |
| PFL002C_10 | Sửa |
| PFL002C_11 | Xóa |
| PFL002C_12 | Chưa có position nào |
| PFL002C_13 | Thêm position |
| PFL002C_14 | Đã xảy ra lỗi khi tải |
| PFL002C_15 | Thử lại |
| PFL002C_16 | Sắp xếp |

## 12. Liên kết

- Parent: [PFL-002a](../a/SPEC.md)
- Domain: [PFL-002a/domain/design.md](../a/domain/design.md)
- Entity: [PFL-002a/entity/design.md](../a/entity/design.md)
- Damodaran BC-14: `fn-formula.md` #PORTFOLIO_NAV
