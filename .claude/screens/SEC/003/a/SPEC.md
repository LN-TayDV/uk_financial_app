# SEC-003 — Watchlist

|              |                        |
|--------------|------------------------|
| **Loại**     | Main                   |
| **Phân hệ**  | SEC                    |
| **Menu**     | Securities → Watchlist |
| **Priority** | P1                     |
| **Độ chín**  | A                      |

---

## 1. Mục đích (1–2 câu)

Quản lý danh sách theo dõi chứng khoán yêu thích.

## 2. User story

> Là **nhà đầu tư**, tôi muốn **xem và quản lý watchlist**, để **theo dõi các chứng khoán quan tâm**.

## 3. Điều kiện vào / Deep-link

| Từ      | Điều kiện | Đến tiếp |
|---------|-----------|----------|
| Menu    | Có quyền  | SEC-003  |
| SEC-001 | Click ★   | SEC-003  |
| SEC-002 | Click ★   | SEC-003  |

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

## 5. Trường & control

| Mã                  | Nhãn        | Kiểu       | BB | Nguồn |
|---------------------|-------------|------------|:--:|-------|
| watchlists          | Danh sách   | Tabs       |    | API   |
| securities          | Chứng khoán | Grid       |    | API   |
| securities[].symbol | Mã          | Link       |    |       |
| securities[].name   | Tên         | Text       |    |       |
| securities[].price  | Giá         | Money      |    |       |
| securities[].change | Thay đổi    | Percentage |    |       |
| securities[].volume | KLGD        | Number     |    |       |

## 6. Hành động

| Nút               | Kết quả               | Quyền |
|-------------------|-----------------------|-------|
| **Tạo mới**       | Modal tạo watchlist   | Edit  |
| **Thêm**          | Thêm vào watchlist    | Edit  |
| **Xóa khỏi**      | Xóa khỏi watchlist    | Edit  |
| **Xóa watchlist** | Xóa toàn bộ watchlist | Edit  |

## 7. API / dữ liệu

| Method | Resource                               |
|--------|----------------------------------------|
| GET    | /api/watchlists                        |
| POST   | /api/watchlists                        |
| PUT    | /api/watchlists/:id                    |
| DELETE | /api/watchlists/:id                    |
| POST   | /api/watchlists/:id/securities         |
| DELETE | /api/watchlists/:id/securities/:symbol |

## 8. Liên kết

- Parent: [SEC-001a](../001/a/SPEC.md)
- Detail: [SEC-002a](../002/a/SPEC.md)
