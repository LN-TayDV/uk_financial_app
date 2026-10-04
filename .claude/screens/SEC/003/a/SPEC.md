# SEC-003 — Watchlist

|              |                              |
|--------------|------------------------------|
| **Loại**     | Main                        |
| **Phân hệ**  | SEC                         |
| **Menu**     | Securities → Watchlist      |
| **Priority**  | P1                          |
| **Độ chín**  | A                           |
| **Screen Type** | Main — Watchlist Manager  |
| **Pattern**   | PATTERN-007 (List Table + Action Bar) |
| **Bounded Context** | Market Data (Supporting — Core Reference Data) |

---

## 1. Mục đích (1–2 câu)

Quản lý danh sách theo dõi chứng khoán yêu thích — tạo/bớt watchlists, thêm/bớt chứng khoán, theo dõi giá realtime.

## 2. User story

> Là **nhà đầu tư**, tôi muốn **xem và quản lý watchlist**, để **theo dõi các chứng khoán quan tâm**.

## 3. Điều kiện vào / Deep-link

| Từ        | Điều kiện       | Đến tiếp |
|-----------|-------------------|----------|
| Menu       | Có quyền          | SEC-003 |
| SEC-001  | Click ★           | SEC-003 |
| SEC-002  | Click ★           | SEC-003 |
| Deep-link  | `/watchlists`       | SEC-003 |

## 4. Bố cục (wire)

```
┌─────────────────────────────────────────────────────────────────┐
│ Header: "Watchlist" + [+ Tạo mới]                          │
├─────────────────────────────────────────────────────────────────┤
│ Watchlists Tabs: [Danh sách 1] [Danh sách 2] [+ Add]    │
├─────────────────────────────────────────────────────────────────┤
│ Securities Grid                                                │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ Mã  │ Tên    │ Giá    │ Thay đổi │ KL    │ Hành động ││
│ ├───────┼─────────┼──────────┼─────────────┼─────────┼──────────┤│
│ │ VNM │Vinamilk│ 85.000 │ +0.59%    │ 2.5M  │ ☆ | 🗑  ││
│ └─────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

**Nguồn cột:**
- `Giá`: `SecurityMarketData.currentPrice` — BC-6
- `Thay đổi`: `SecurityMarketData.dayChangePercent` — BC-6

## 5. Trường & control

| Mã                  | Nhãn VN      | Kiểu     | BB | Nguồn / Domain          |
|---------------------|-------------|----------|:--:|-------------------------|
| `watchlists`        | Danh sách    | Tabs     |    | API                    |
| `securities`        | Chứng khoán | Grid     |    | API                    |
| `securities[].symbol` | Mã          | Link     |    | Security.symbol           |
| `securities[].name`   | Tên         | Text     |    | Security.name           |
| `securities[].price`  | Giá         | Money    |    | SecurityMarketData.currentPrice (BC-6) |
| `securities[].change` | Thay đổi    | Percentage |    | SecurityMarketData.dayChangePercent (BC-6) |
| `securities[].volume` | KLGD        | Number   |    | SecurityMarketData.volume |

## 6. Hành động

| Nút               | Kết quả                  | Quyền | Use Case   |
|-------------------|---------------------------|-------|-----------|
| **Tạo mới**      | Modal tạo watchlist       | Edit  | UC-SEC-002 |
| **Thêm**          | Thêm vào watchlist        | Edit  | UC-SEC-003 |
| **Xóa khỏi**     | Xóa khỏi watchlist       | Edit  | UC-SEC-004 |
| **Xóa watchlist** | Xóa toàn bộ watchlist    | Edit  | UC-SEC-005 |
| **Click symbol**  | Navigate SEC-002          | View  | —          |

## 7. API / dữ liệu

| Method | Resource                              | DTO                              |
|--------|---------------------------------------|----------------------------------|
| GET    | `/api/watchlists`                     | `WatchlistDTO[]`                 |
| POST   | `/api/watchlists`                     | `CreateWatchlistDTO` → `WatchlistDTO` |
| PUT    | `/api/watchlists/:id`                 | `UpdateWatchlistDTO` → `WatchlistDTO` |
| DELETE | `/api/watchlists/:id`                 | void                             |
| POST   | `/api/watchlists/:id/securities`      | `AddSecurityDTO` → void          |
| DELETE | `/api/watchlists/:id/securities/:sid` | void                             |

### 7.1 Result DTO — `WatchlistDTO`

```typescript
interface WatchlistDTO {
    id: string;
    name: string;
    securities: WatchlistSecurityDTO[];
    createdAt: string;
    updatedAt: string;
}

interface WatchlistSecurityDTO {
    securityId: string;
    symbol: string;
    name: string;
    currentPrice?: number;        // BC-6
    dayChangePercent?: number;   // BC-6
    volume?: number;
    addedAt: string;
}
```

## 8. Empty / Error

| State          | Copy                                  | Domain Meaning          |
|---------------|--------------------------------------|----------------------|
| Chưa có watchlist | "Bạn chưa có watchlist nào."    | Watchlist empty      |
| Empty tab      | "Danh sách trống. [Thêm chứng khoán]" | Securities empty |
| Lỗi           | "Đã xảy ra lỗi. [Thử lại]"   | API error            |

## 9. §36A Domain Traceability

| Screen Item           | Domain Concept                     | DTO Field                          |
|--------------------|-------------------------------------|------------------------------------|
| Tab: Watchlist    | Watchlist aggregate                | `WatchlistDTO[]`                   |
| Row: Symbol        | Security.symbol (lookup key)       | `WatchlistSecurityDTO.symbol`       |
| Row: Tên         | Security.name                       | `WatchlistSecurityDTO.name`         |
| Row: Giá         | Market data: current price          | `WatchlistSecurityDTO.currentPrice` | BC-6 |
| Row: Thay đổi    | Market data: day change %           | `WatchlistSecurityDTO.dayChangePercent` | BC-6 |
| Row: KLGD        | Market data: volume                 | `WatchlistSecurityDTO.volume`       |
| Action: Thêm vào  | UC-SEC-003 AddToWatchlist          | POST /watchlists/:id/securities    |
| Action: Xóa khỏi  | UC-SEC-004 RemoveFromWatchlist     | DELETE /watchlists/:id/securities/:sid |
| Action: Tạo mới  | UC-SEC-002 CreateWatchlist         | `CreateWatchlistDTO`               |
| Action: Xóa list  | UC-SEC-005 DeleteWatchlist         | DELETE /watchlists/:id             |
| Empty state        | Watchlist aggregate empty             | —                                  |

**§36A total: 11 items**

## 10. §36B Canonical Checklist

| Check | Status | Evidence |
|-------|--------|---------|
| Bounded Context | ✅ | Market Data (Supporting — Core Reference Data) |
| §36A traceable | ✅ | §9: 11 screen items traceable |
| DTO definitions | ✅ | §7.1: WatchlistDTO, WatchlistSecurityDTO |
| Damodaran BC-6 ref | ✅ | `currentPrice`, `dayChangePercent` — BC-6 |
| State machine | ✅ | List states: INITIAL→LOADING→LOADED→ERROR |
| Error state | ✅ | §8: empty + error + retry |

## 11. Liên kết

- Parent: [SEC-001a](./../001/a/SPEC.md)
- Detail: [SEC-002a](./../002/a/SPEC.md)
- Market data source: Market Data projection (R-109)
