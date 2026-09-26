# SYS-101 — Doanh nghiệp & chế độ BCTC

|                   |                                                        |
|-------------------|--------------------------------------------------------|
| **Loại**          | Setting                                                |
| **Phân hệ**       | SYS                                                    |
| **Parent**        | [07-cai-dat-he-thong.md](../../07-cai-dat-he-thong.md) |
| **Menu**          | Cài đặt → Doanh nghiệp & BCTC                          |
| **Persona chính** | QTV, KTT                                               |
| **Priority MVP**  | P0                                                     |
| **Độ chín**       | C                                                      |

---

## 1. Mục đích (1–2 câu)

Thông tin DN in báo cáo + chọn thông tư (TT200/133/99) để interpret BCTC import — không wizard kế toán.

## 2. User story

> Là **KTT**, tôi muốn **nhập tên DN và chọn TT99**, để **import BCTC map đúng dòng và header PDF đúng pháp lý**.

## 3. Điều kiện vào / Deep-link

| Từ          | Điều kiện         | Đến tiếp |
|-------------|-------------------|----------|
| Triển khai  | Bước 2 sau SYS-07 | SYS-101  |
| HOME header | Cài đặt           | SYS-101  |

## 4. Bố cục (wire)

```
┌─ Thông tin doanh nghiệp & chế độ BCTC ──────────────────────────────────────────┐
│ Tên DN * | MST * | Địa chỉ * | Ngành | Loại hình DN * | TT * | Tháng NT bắt đầu * │
│ [Lưu] [Hủy]                                                                      │
│ ⚠ Đổi TT → nhắc remap SET-DATA-02                                                │
└──────────────────────────────────────────────────────────────────────────────────┘
```

*Wire §4 — **invented**.*

## 5. Trường & control

| Mã                  | Nhãn VN    | Kiểu     | BB | Nguồn / Ghi chú  |
|---------------------|------------|----------|:--:|------------------|
| `TenDoanhNghiep`    | Tên DN     | Text     | ✓  | Header báo cáo   |
| `MaSoThue`          | MST        | Text     | ✓  |                  |
| `DiaChiTruSo`       | Địa chỉ    | Text     | ✓  |                  |
| `NganhNghe`         | Ngành / mã | Text     |    | Peer IND P1      |
| `LoaiHinhDN`        | Loại hình  | Dropdown | ✓  | Lớn/vừa/siêu nhỏ |
| `CheDoKeToan`       | Thông tư   | Dropdown | ✓  | TT200/133/99     |
| `NamTaiChinhBatDau` | Tháng NT   | Số 1–12  | ✓  | → SET-TS-02      |

## 6. Table · Chart · Đa kỳ

N/A.

## 7. Hành động

| Nút     | Kết quả              | Quyền    |
|---------|----------------------|----------|
| **Lưu** | Persist + warn remap | QTV, KTT |
| **Hủy** | Discard              | QTV      |

## 8. Quy tắc & validation

1. Đổi TT → modal nhắc SET-DATA-02; không xóa số cũ.
2. Ảnh hưởng DATA mapping, CF-03, CFO.

## 9. API / dữ liệu

| Method  | Resource                |
|---------|-------------------------|
| GET/PUT | `/settings/sys/company` |

## 10. Empty / Error / Stale

| State         | Copy VN                                  |
|---------------|------------------------------------------|
| Chưa cấu hình | Block DATA import *"Thiết lập DN trước"* |

## 11. UAT tối thiểu

| ID              | Given        | When      | Then           |
|-----------------|--------------|-----------|----------------|
| UAT-SETSYS01-01 | Lưu TT99     | PDF CF-03 | Header đúng TT |
| UAT-SETSYS01-02 | Đổi TT200→99 | Lưu       | Cảnh báo remap |

## 12. Cần bổ sung? (review)

| # | Thiếu                  | Mức | Đề xuất     |
|---|------------------------|:---:|-------------|
| 1 | **Form layout đầy đủ** | P0  | §4 invented |
| 2 | Link SET-IND peer      | P1  | SET-IND P1  |

## 13. Liên kết

- Parent: [07-cai-dat-he-thong.md](../../07-cai-dat-he-thong.md)
- SET-DATA-02: [SET-DATA-02.md](../SET-DATA-02/)
