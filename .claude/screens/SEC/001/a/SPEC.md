# SEC-001 — Tìm kiếm chứng khoán

|              |             |
|--------------|-------------|
| **Loại**     | Main        |
| **Phân hệ**  | SEC         |
| **Menu**     | Chứng khoán |
| **Priority** | P0          |
| **Độ chín**  | A           |

---

## 1. Mục đích

Trang tìm kiếm và lọc chứng khoán — hiển thị danh sách với giá, thay đổi, khối lượng, cho phép xem chi tiết.

## 2. User story

> Là **nhà đầu tư**, tôi muốn **tìm kiếm và lọc chứng khoán**, để **tìm cổ phiếu phù hợp để đầu tư**.

## 3. Điều kiện vào / Deep-link

| Từ      | Điều kiện         | Đến tiếp         |
|---------|-------------------|------------------|
| Menu    | Có quyền          | SEC-001          |
| HOM-001 | Click Chứng khoán | SEC-001          |
| SEC-001 | Click chứng khoán | SEC-002 (Detail) |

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

## 5. Trường & control

| Mã                        | Nhãn     | Kiểu       | BB | Nguồn |
|---------------------------|----------|------------|:--:|-------|
| searchQuery               | Tìm kiếm | Text       |    |       |
| exchange                  | Sàn      | Select     |    | API   |
| sector                    | Ngành    | Select     |    | API   |
| assetClass                | Loại     | Select     |    | API   |
| securities                | Kết quả  | Table      |    | API   |
| securities[].symbol       | Mã       | Link       |    |       |
| securities[].name         | Tên      | Text       |    |       |
| securities[].exchange     | Sàn      | Text       |    |       |
| securities[].currentPrice | Giá      | Money      |    |       |
| securities[].dayChange    | Thay đổi | Percentage |    |       |
| securities[].volume       | KLGD     | Number     |    |       |

## 6. Hành động

| Nút           | Kết quả                        | Quyền |
|---------------|--------------------------------|-------|
| **Tìm kiếm**  | Filter data                    | View  |
| **Click row** | Navigate SEC-002               | View  |
| **★**         | Thêm vào watchlist             | Edit  |
| **Lọc**       | Filter by exchange/sector/type | View  |

## 7. API / dữ liệu

| Method | Resource                                         |
|--------|--------------------------------------------------|
| GET    | /api/securities?q=&exchange=&sector=&assetClass= |
| GET    | /api/exchanges                                   |
| GET    | /api/sectors                                     |
| GET    | /api/asset-classes                               |
| POST   | /api/watchlist                                   |
| DELETE | /api/watchlist/:securityId                       |

## 8. Empty / Error

| State          | Copy                             |
|----------------|----------------------------------|
| Không tìm thấy | "Không tìm thấy chứng khoán nào" |
| Lỗi            | "Đã xảy ra lỗi khi tải dữ liệu"  |
| Loading        | "Đang tìm kiếm..."               |

## 9. ENUM

| Field       | Values           |
|-------------|------------------|
| ASSET_CLASS | STOCK, ETF, BOND |

## 10. Liên kết

- Detail: SEC-002
- Watchlist: SEC-003
