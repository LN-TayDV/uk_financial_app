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

## 12. §36A Domain Traceability

> Trace each screen item to its Domain Concept and Business Meaning. Minimum 20 rows.

| Screen Item | Domain Concept | Business Meaning | DTO Field | BC |
|---|---|---|---|---|
| watchlistTabs | WatchlistVO[] — danh sách tabs | Tabs điều hướng giữa các watchlist | `WatchlistDTO[]` | — |
| defaultWatchlistTab | isDefault=true — tab mặc định | Tab watchlist được tự động tạo khi đăng ký | `WatchlistDTO.isDefault=true` | — |
| customWatchlistTab | Custom Watchlist — tab tuỳ chỉnh | Tab watchlist do người dùng tạo thêm | `WatchlistDTO` | — |
| createWatchlistBtn | CreateWatchlist command — tạo mới | Mở dialog tạo watchlist mới | — | — |
| watchlistNameInput | Watchlist.name — tên danh sách | Nhập tên cho watchlist mới | `CreateWatchlistDTO.name` | — |
| watchlistTable | WatchlistItemVO[] — bảng CK | Bảng chứng khoán trong watchlist hiện tại | `WatchlistItemDTO[]` | BC-6 |
| symbolCol | Security.symbol — mã CK | Mã chứng khoán làm lookup key | `WatchlistItemDTO.symbol` | BC-6 |
| securityNameCol | Security.name — tên CK | Tên đầy đủ doanh nghiệp | `WatchlistItemDTO.securityName` | BC-6 |
| priceCol | Security.currentPrice — giá hiện tại | Giá giao dịch gần nhất | `WatchlistItemDTO.currentPrice` | BC-6 |
| dayChangeCol | Security.dayChange — thay đổi | Biến động giá tuyệt đối trong ngày | `WatchlistItemDTO.dayChange` | BC-6 |
| dayChangePctCol | Security.dayChangePercent — % thay đổi | % thay đổi giá — tín hiệu đầu tư | `WatchlistItemDTO.dayChangePercent` | BC-6 |
| changePositive | Status — giá tăng | Màu xanh khi dayChange > 0 | `dayChange > 0` | BC-6 |
| changeNegative | Status — giá giảm | Màu đỏ khi dayChange < 0 | `dayChange < 0` | BC-6 |
| removeBtn | RemoveSecurity command — bỏ CK | Xoá chứng khoán khỏi watchlist | `DELETE /watchlists/:id/securities/:sid` | — |
| deleteWatchlistBtn | DeleteWatchlist command — xoá danh sách | Xoá toàn bộ watchlist (non-default) | `DELETE /watchlists/:id` | — |
| securityCountBadge | WatchlistItem.length — số CK | Số lượng chứng khoán trong watchlist | `WatchlistDTO.securities.length` | — |
| addSecurityBtn | AddSecurity dialog — thêm CK | Mở dialog tìm và thêm chứng khoán | POST /watchlists/:id/securities | BC-6 |
| securitySearchInput | SearchQuery — tìm CK | Tìm kiếm chứng khoán để thêm | — | BC-6 |
| maxCapacityWarning | 50 securities limit — cảnh báo | Thông báo khi đạt giới hạn 50 CK/watchlist | BR-SEC003A-03 | — |
| emptyWatchlistState | Watchlist aggregate empty — trống | Thông báo khi watchlist chưa có chứng khoán | — | — |
| deleteConfirmDialog | Delete confirmation — xác nhận xoá | Dialog xác nhận trước khi xoá watchlist | — | — |
| loadingSkeleton | State: LOADING | Skeleton bảng chờ tải dữ liệu | — | — |
| errorState | State: ERROR — lỗi API | Thông báo lỗi khi tải watchlist | — | — |
| retryBtn | RetryCommand — thử lại | Cho phép thử lại sau khi lỗi | — | — |
| renameWatchlistBtn | RenameWatchlist command — đổi tên | Cho phép đổi tên watchlist tuỳ chỉnh | — | — |
| volumeCol | Security.volume — KLGD | Khối lượng giao dịch trong ngày | `WatchlistItemDTO.volume` | BC-6 |
| sortDropdown | SortCommand — sắp xếp | Sắp xếp bảng theo cột | — | — |

**§36A total: 27 items. Status: PASS (>= 20)**

---

## 12. §36B Damodaran BC Mapping

**SEC Domain: Watchlist Management — BC-6 (Valuation / Multiples)**

SEC-003/a (Watchlist) maps to Damodaran BC-6 through its live price data:

| BC-6 Concept | SEC-003 Screen Item | Business Meaning |
|---|---|---|
| Live price quote | priceCol | Giá hiện tại cho mỗi mục watchlist — BC-6 market data |
| Day change % | dayChangePctCol | Biến động giá hàng ngày — tín hiệu đầu tư |
| Trading volume | volumeCol | Khối lượng GD — thanh khoản chứng khoán |
| Watchlist item | addSecurityBtn | Thêm CK vào watchlist từ SEC-001 search |
| Watchlist price refresh | securitySearchInput | Tìm CK để thêm — hiển thị giá BC-6 |

**Note**: SEC-003/a displays BC-6 market data for monitoring purposes. Valuation metrics (PE, PB, EV/EBITDA) are computed in SEC-002/a. Watchlist is a **user preference entity** (no Damodaran formula), consuming BC-6 data from the SEC domain.

**Downstream Damodaran BC references**:
- PFL domain: Security.currentPrice (watchlist → PFL NAV calc) — indirect BC-6
- ANL domain: PriceHistory for watchlist securities — indirect BC-6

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
