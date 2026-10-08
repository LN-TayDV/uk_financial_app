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

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern hiện có: `| PATTERN-007 (List Table + Action Bar) |`.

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

## 9. State Machine

> Xem `domain/design.md` §7 Domain State (canonical state machine).

---

## §36A — Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
>
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical).

**STEP-3 KHÔNG được:**
- ❌ tạo lại bảng traceability với row mới
- ❌ thêm column không có trong step-2 §6.1
- ❌ thay đổi Domain Concept / DTO / ALGO / Use Case đã step-2 định
- ❌ invent screen item chưa có trong step-2 Screen Item Traceability

Nếu UI cần một item mà step-2 §6.6.1 chưa có → `DOMAIN_GAP`.

---

## §13 I18N Keys

| Key | Label |
|---|---|
|SEC003_1|Danh sách theo dõi|
| SEC003_2 | Tạo mới |
| SEC003_3 | Xóa danh sách |
| SEC003_4 | Thêm chứng khoán |
| SEC003_5 | Xóa khỏi danh sách |
| SEC003_6 | Đổi tên |
| SEC003_7 | Mã |
| SEC003_8 | Tên |
| SEC003_9 | Giá |
| SEC003_10 | Thay đổi |
|SEC003_11|Khối lượng giao dịch|
| SEC003_12 | Danh sách trống |
| SEC003_13 | Thêm chứng khoán |
| SEC003_14 | Đã xảy ra lỗi |
| SEC003_15 | Thử lại |
| SEC003_16 | Xác nhận xóa? |
| SEC003_17 | Bạn có chắc muốn xóa danh sách này không? |
| SEC003_18 | Tên danh sách |
| SEC003_19 | Tìm mã hoặc tên chứng khoán... |
| SEC003_20 | Hủy |
| SEC003_21 | Đã đạt giới hạn 50 chứng khoán |

---

## 11. §36B 10-Item Checklist

| Check | Status | Evidence |
|-------|--------|---------|
| Bounded Context | ✅ | Market Data (Supporting — Core Reference Data) |
| §36A traceable | ✅ | §9: 11 screen items traceable |
| DTO definitions | ✅ | §7.1: WatchlistDTO, WatchlistSecurityDTO |
| Damodaran BC-6 ref | ✅ | `currentPrice`, `dayChangePercent` — BC-6 |
| State machine | ✅ | List states: INITIAL→LOADING→LOADED→ERROR |
| Error state | ✅ | §8: empty + error + retry |

## 14. Liên kết

- Parent: [SEC-001a](./../001/a/SPEC.md)
- Detail: [SEC-002a](./../002/a/SPEC.md)
- Market data source: Market Data projection (R-109)
