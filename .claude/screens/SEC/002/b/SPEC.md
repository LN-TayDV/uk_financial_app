# SEC-002b — Chart Tab

|              |                          |
|--------------|--------------------------|
| **Loại**     | Tab                      |
| **Phân hệ**  | SEC                      |
| **Parent**   | [SEC-002a](../a/SPEC.md) |
| **Priority** | P0                       |
| **Độ chín**  | A                        |

---

## 1. Mục đích

Tab hiển thị biểu đồ giá chứng khoán theo các period khác nhau.

## 2. User story

> Là **nhà đầu tư**, tôi muốn **xem biểu đồ giá theo ngày/tuần/tháng**, để **phân tích xu hướng giá**.

## 3. Bố cục (wire)

```
┌─────────────────────────────────────────────────────────────────┐
│ Controls                                                        │
│ [1D] [1W] [1M] [3M] [6M] [1Y] [ALL] [Line] [Candle]     │
├─────────────────────────────────────────────────────────────────┤
│ Chart Area                                                      │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │                                                             ││
│ │     [Price Chart]                                            ││
│ │                                                             ││
│ │                                                             ││
│ └─────────────────────────────────────────────────────────────┘│
├─────────────────────────────────────────────────────────────────┤
│ Volume Bar                                                      │
│ [████████████░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░]│
└─────────────────────────────────────────────────────────────────┘
```

## 4. Trường & control

| Mã         | Nhãn       | Kiểu         | BB | Nguồn                       |
|------------|------------|--------------|:--:|-----------------------------|
| period     | Period     | Button Group |    | 1D, 1W, 1M, 3M, 6M, 1Y, ALL |
| chartType  | Chart Type | Toggle       |    | Line, Candle                |
| priceData  | Data       | Chart        |    | API                         |
| volumeData | Volume     | Bar Chart    |    | API                         |

## 5. Hành động

| Nút            | Kết quả                  |
|----------------|--------------------------|
| **Period**     | Thay đổi period chart    |
| **Chart Type** | Chuyển Line ↔ Candle     |
| **Hover**      | Tooltip với giá + volume |

## 6. API / dữ liệu

| Method | Resource                                                   |
|--------|------------------------------------------------------------|
| GET    | /api/securities/:symbol/price-history?period=1M&interval=D |

## 7. Period Options

| Period | Interval | Description              |
|--------|----------|--------------------------|
| 1D     | 5m       | 1 ngày, 5 phút interval  |
| 1W     | 30m      | 1 tuần, 30 phút interval |
| 1M     | D        | 1 tháng, daily           |
| 3M     | D        | 3 tháng, daily           |
| 6M     | D        | 6 tháng, daily           |
| 1Y     | D        | 1 năm, daily             |
| ALL    | W        | Toàn bộ, weekly          |

## 8. Liên kết

- Parent: [SEC-002a](../a/SPEC.md)
