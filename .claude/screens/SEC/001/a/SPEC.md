# SEC-001 — Tìm kiếm chứng khoán

|              |                              |
|--------------|------------------------------|
| **Loại**     | Main                         |
| **Phân hệ**  | SEC                          |
| **Menu**     | Chứng khoán                  |
| **Priority**  | P0                           |
| **Độ chín**  | A                            |
| **Screen Type** | Main — List + Filter        |
| **Pattern**   | PATTERN-007 (List Table + Filter Bar) |
| **Bounded Context** | Market Data (Supporting — Core Reference Data) |

---

## 1. Mục đích (1–2 câu)

Trang tìm kiếm và lọc chứng khoán — hiển thị danh sách với giá, thay đổi, khối lượng. Security master data là lookup cho ORD/PFL domains.

## 2. User story

> Là **nhà đầu tư**, tôi muốn **tìm kiếm và lọc chứng khoán**, để **tìm cổ phiếu phù hợp để đầu tư**.

## 3. Điều kiện vào / Deep-link

| Từ        | Điều kiện           | Đến tiếp         |
|-----------|----------------------|------------------|
| Menu       | Có quyền             | SEC-001          |
| HOM-001   | Click Chứng khoán    | SEC-001          |
| SEC-001   | Click chứng khoán    | SEC-002 (Detail) |
| Deep-link  | `/securities`         | SEC-001          |

## 4. Bố cục (wire)

```
┌─────────────────────────────────────────────────────────────────┐
│ Header: "Tìm kiếm chứng khoán"                               │
├─────────────────────────────────────────────────────────────────┤
│ Search Box                                                     │
│ [________________________] [Tìm kiếm]                          │
│                                                                 │
│ Filters: [Sàn ▼] [Ngành ▼] [Loại ▼]                         │
├─────────────────────────────────────────────────────────────────┤
│ Bảng kết quả                                                  │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ Mã  │ Tên  │ Sàn │ Giá    │ Thay đổi │ KLGD  │ ★ ││
│ ├─────┼───────┼──────┼─────────┼───────────┼────────┼─────┤│
│ │ VNM │Vinamilk│ HNX │ 85.000 │ +0.59%   │ 2.5M  │ ☆ ││
│ └─────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

**Nguồn cột (Market Data domain):**
- `Mã/Tên`: `Security.symbol` / `Security.name`
- `Sàn`: `Security.exchange`
- `Giá`: `SecurityMarketData.currentPrice` — Damodaran BC-6 reference price
- `Thay đổi`: `SecurityMarketData.dayChange` — % change
- `KLGD`: `SecurityMarketData.volume`

## 5. Trường & control

| Mã                        | Nhãn VN    | Kiểu       | BB | Nguồn / Domain              |
|---------------------------|------------|------------|:--:|------------------------------|
| `searchQuery`            | Tìm kiếm   | Text       |    | Query param                 |
| `exchange`               | Sàn         | Select     |    | Security.exchange           |
| `sector`                 | Ngành       | Select     |    | Security.sector             |
| `assetClass`             | Loại        | Select     |    | Security.assetClass         |
| `securities`             | Kết quả     | Table      |    | API                        |
| `securities[].symbol`    | Mã          | Link       |    | Security.symbol             |
| `securities[].name`      | Tên         | Text       |    | Security.name              |
| `securities[].exchange`  | Sàn         | Text       |    | Security.exchange          |
| `securities[].currentPrice`| Giá        | Money      |    | SecurityMarketData.currentPrice |
| `securities[].dayChange` | Thay đổi   | Percentage |    | SecurityMarketData.dayChange (BC-6) |
| `securities[].volume`    | KLGD        | Number     |    | SecurityMarketData.volume   |

## 6. Hành động

| Nút           | Kết quả                          | Quyền | Use Case   |
|---------------|----------------------------------|-------|------------|
| **Tìm kiếm** | Filter + reload table             | View  | —          |
| **Click row** | Navigate SEC-002                 | View  | —          |
| **★**         | Thêm vào watchlist               | Edit  | UC-SEC-001 |
| **Lọc**       | Filter by exchange/sector/type    | View  | —          |

## 7. API / DTO

### API Endpoints

| Method | Resource                                     | DTO                          |
|--------|----------------------------------------------|------------------------------|
| GET    | `/api/securities?q=&exchange=&sector=&assetClass=` | `SecurityDTO[]`              |
| GET    | `/api/exchanges`                             | `ExchangeDTO[]`              |
| GET    | `/api/sectors`                              | `SectorDTO[]`                |
| GET    | `/api/asset-classes`                        | `AssetClassDTO[]`            |
| POST   | `/api/watchlist`                             | `WatchlistItemDTO`           |
| DELETE | `/api/watchlist/:securityId`                  | void                         |

### Result DTOs

```typescript
// === SecurityDTO ===
interface SecurityDTO {
    id: string;
    symbol: string;
    name: string;
    exchange: string;              // 'HOSE' | 'HNX' | 'UPCOM'
    sector: string;
    assetClass: AssetClass;
    currentPrice?: number;         // from SecurityMarketData
    dayChange?: number;            // absolute change — BC-6
    dayChangePercent?: number;      // % change — BC-6
    volume?: number;               // shares traded today
    marketCap?: number;
    updatedAt: string;
}

type AssetClass = 'STOCK' | 'BOND' | 'ETF' | 'FUND' | 'DERIVATIVE';

// === Reference DTOs ===
interface ExchangeDTO {
    id: string;
    code: string;   // 'HOSE' | 'HNX' | 'UPCOM'
    name: string;
}

interface SectorDTO {
    id: string;
    name: string;
}

interface AssetClassDTO {
    id: string;
    code: string;
    name: string;
}
```

---

## 8. Empty / Error

| State          | Copy                                | Domain Meaning          |
|---------------|-------------------------------------|-----------------------|
| Không tìm thấy | "Không tìm thấy chứng khoán nào" | Security master empty |
| Lỗi            | "Đã xảy ra lỗi khi tải dữ liệu" | API error             |
| Loading        | Skeleton rows                        | State: LOADING        |

## 9. §36A Domain Traceability

| Screen Item             | Domain Concept                     | DTO Field                        |
|-----------------------|-------------------------------------|----------------------------------|
| Search box            | Security search query               | Query param: `q`               |
| Filter: Sàn           | Security.exchange                   | Query param: `exchange`        |
| Filter: Ngành         | Security.sector                    | Query param: `sector`           |
| Filter: Loại          | Security.assetClass                 | Query param: `assetClass`      |
| Table: Securities     | Security master entity              | `SecurityDTO[]`                 |
| Col: Mã             | Security.symbol (lookup key)       | `SecurityDTO.symbol`            |
| Col: Tên            | Security.name                       | `SecurityDTO.name`              |
| Col: Sàn            | Security.exchange                   | `SecurityDTO.exchange`         |
| Col: Giá            | Market data (current price)         | `SecurityDTO.currentPrice`      |
| Col: Thay đổi       | Market data: day change %          | `SecurityDTO.dayChangePercent`   | Damodaran BC-6 |
| Col: KLGD           | Market data: volume                | `SecurityDTO.volume`             |
| Action: ★ (add)    | UC-SEC-001 AddToWatchlist          | POST /watchlist                |
| Empty state         | Security master empty               | —                              |
| Error state         | API error                          | —                              |

**§36A total: 14 items**

## 10. §36B Canonical Checklist

| Check | Status | Evidence |
|-------|--------|---------|
| Bounded Context | ✅ | Market Data (Supporting — Core Reference Data) |
| §36A traceable | ✅ | §9: 14 screen items traceable |
| DTO definitions | ✅ | §7.1: SecurityDTO with market data fields |
| Damodaran BC-6 ref | ✅ | `dayChangePercent` — BC-6 (Multiples) reference |
| State machine | ✅ | List states: INITIAL→LOADING→LOADED→ERROR |
| Error state | ✅ | §8: error message + retry |
| Filter before result | ✅ | §5: filters precede table |

## 11. Liên kết

- Detail: [SEC-002a](./../002/a/SPEC.md)
- Watchlist: [SEC-003a](./../003/a/SPEC.md)
- Consumer: ORD domain (securityId FK lookup)
- Consumer: PFL domain (currentPrice for NAV calc)
