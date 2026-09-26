# SEC-002 — Chi tiết chứng khoán

|              |                              |
|--------------|------------------------------|
| **Loại**     | Main                         |
| **Phân hệ**  | SEC                          |
| **Parent**   | [SEC-001a](../001/a/SPEC.md) |
| **Menu**     | Securities → Chi tiết        |
| **Priority** | P0                           |
| **Độ chín**  | A                            |

---

## 1. Mục đích (1–2 câu)

Xem chi tiết chứng khoán — giá, chart, statistics, corporate actions, news.

## 2. User story

> Là **nhà đầu tư**, tôi muốn **xem chi tiết chứng khoán với giá, biểu đồ và thông tin**, để **đánh giá và đưa ra quyết
định đầu tư**.

## 3. Điều kiện vào / Deep-link

| Từ        | Điều kiện             | Đến tiếp |
|-----------|-----------------------|----------|
| SEC-001   | Click vào chứng khoán | SEC-002  |
| Deep-link | `/securities/:symbol` | SEC-002  |

## 4. Bố cục (wire)

```
┌─────────────────────────────────────────────────────────────────┐
│ Header: [← Back] "VNM" "Vinamilk" [★ Watchlist]          │
├─────────────────────────────────────────────────────────────────┤
│ Price Header: 85.000 | +500 (+0.59%) | [Mua] [Bán]       │
├─────────────────────────────────────────────────────────────────┤
│ Tabs: [Overview] [Chart] [Statistics] [Corporate Actions]    │
├─────────────────────────────────────────────────────────────────┤
│ Tab Content Area                                                │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │                                                             ││
│ │  [Tab content based on selected tab]                          ││
│ │                                                             ││
│ └─────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

## 5. Tabs

### 5.1 Tab Overview (SEC-002a)

```
┌─────────────────────────────────────────────────────────────┐
│ Key Statistics Grid                                        │
│ ┌──────────────┬──────────────┬──────────────┐          │
│ │ Open: 84.500│ High: 85.500│ Low: 84.200│          │
│ │ Volume: 2.5M │ Market Cap: │ P/E: 18.5  │          │
│ └──────────────┴──────────────┴──────────────┘          │
│                                                             │
│ About Company                                              │
│ Vinamilk là công ty sữa lớn nhất Việt Nam...           │
└─────────────────────────────────────────────────────────────┘
```

### 5.2 Tab Chart (SEC-002b)

```
┌─────────────────────────────────────────────────────────────┐
│ Period: [1D] [1W] [1M] [3M] [6M] [1Y] [ALL]          │
│ Chart Type: [Line] [Candle]                              │
│                                                             │
│ [Price Chart]                                              │
│                                                             │
│ Volume Bar                                                │
└─────────────────────────────────────────────────────────────┘
```

### 5.3 Tab Statistics (SEC-002c)

```
┌─────────────────────────────────────────────────────────────┐
│ Valuation Metrics                                         │
│ P/E: 18.5 | P/B: 4.2 | P/S: 2.1 | EPS: 4.595          │
│                                                             │
│ Profitability                                             │
│ Profit Margin: 15.2% | ROE: 22.5% | ROA: 8.5%          │
│                                                             │
│ Financial                                                 │
│ Debt/Equity: 0.5 | Current Ratio: 1.8 | Quick Ratio: 1.5│
│                                                             │
│ Dividends                                                │
│ Dividend Yield: 3.5% | Annual Dividend: 2.975            │
└─────────────────────────────────────────────────────────────┘
```

## 6. Trường & control

| Mã               | Nhãn          | Kiểu       | BB | Nguồn     |
|------------------|---------------|------------|:--:|-----------|
| symbol           | Mã CK         | Text       | ✓  | URL param |
| name             | Tên           | Text       |    |           |
| currentPrice     | Giá hiện tại  | Money      |    | API       |
| dayChange        | Thay đổi      | Money      |    | API       |
| dayChangePercent | % Thay đổi    | Percentage |    | API       |
| open             | Giá mở cửa    | Money      |    | API       |
| high             | Giá cao nhất  | Money      |    | API       |
| low              | Giá thấp nhất | Money      |    | API       |
| volume           | Khối lượng    | Number     |    | API       |
| marketCap        | Vốn hóa       | Money      |    | API       |
| pe               | P/E           | Number     |    | API       |
| pb               | P/B           | Number     |    | API       |
| eps              | EPS           | Number     |    | API       |
| dividendYield    | Cổ tức        | Percentage |    | API       |

## 7. Hành động

| Nút             | Kết quả               | Quyền |
|-----------------|-----------------------|-------|
| **Mua**         | Mở modal order        | Edit  |
| **Bán**         | Mở modal order        | Edit  |
| **★ Watchlist** | Add/Remove watchlist  | Edit  |
| **Period**      | Thay đổi chart period | View  |
| **Chart Type**  | Line/Candle           | View  |

## 8. API / dữ liệu

| Method | Resource                                                |
|--------|---------------------------------------------------------|
| GET    | /api/securities/:symbol                                 |
| GET    | /api/securities/:symbol/price-history?period=&interval= |
| GET    | /api/securities/:symbol/statistics                      |
| GET    | /api/securities/:symbol/corporate-actions               |
| POST   | /api/watchlist                                          |
| DELETE | /api/watchlist/:securityId                              |

## 9. Empty / Error

| State          | Copy                            |
|----------------|---------------------------------|
| Không tìm thấy | "Không tìm thấy chứng khoán"    |
| Lỗi            | "Đã xảy ra lỗi khi tải dữ liệu" |
| No data        | "Chưa có dữ liệu"               |

## 10. Liên kết

- Parent: [SEC-001a](../001/a/SPEC.md)
- Chart Tab: [SEC-002b](./b/SPEC.md)
- Statistics Tab: [SEC-002c](./c/SPEC.md)
