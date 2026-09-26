# SYS-104 — Phân quyền màn hình

|                   |                                                        |
|-------------------|--------------------------------------------------------|
| **Loại**          | Setting                                                |
| **Phân hệ**       | SYS                                                    |
| **Parent**        | [07-cai-dat-he-thong.md](../../07-cai-dat-he-thong.md) |
| **Menu**          | Cài đặt → Phân quyền                                   |
| **Persona chính** | QTV                                                    |
| **Priority MVP**  | P0                                                     |
| **Độ chín**       | C                                                      |

---

## 1. Mục đích (1–2 câu)

Ma trận vai trò × màn (Xem / Cấu hình) cho HOME, CFO, FORM, CF, APAR, DATA, SET-*.

## 2. User story

> Là **QTV**, tôi muốn **GD chỉ xem HOME và CFO, không vào SET**, để **bảo mật cấu hình hệ thống**.

## 3. Điều kiện vào / Deep-link

| Từ         | Điều kiện  | Đến tiếp |
|------------|------------|----------|
| Triển khai | Sau SYS-05 | SYS-104  |

## 4. Bố cục (wire)

```
┌─ Ma trận phân quyền ────────────────────────────────────────────────────────────┐
│ Hàng: màn Core (HOME, CFO-*, FORM, CF, APAR, DATA, SET-*)                        │
│ Cột vai trò: KTT | CFO | GD | QTV  — ô: ○ Xem  ● Cấu hình  ✗ Không              │
│ [Lưu] [Hủy] [Khôi phục mặc định]                                                 │
└──────────────────────────────────────────────────────────────────────────────────┘
```

*Wire §4 — **invented** từ parent §5 ma trận.*

## 5. Trường & control

| Mã             | Nhãn VN  | Kiểu   | BB | Nguồn / Ghi chú |
|----------------|----------|--------|:--:|-----------------|
| `MaTranQuyen`  | Ma trận  | Grid   | ✓  | Screen × Role   |
| `QuyenXem`     | Xem      | Enum   |    |                 |
| `QuyenCauHinh` | Cấu hình | Enum   |    |                 |
| `VaiTro`       | Vai trò  | Column | ✓  | KTT/CFO/GD/QTV  |

**Mặc định tham chiếu parent §5:** KTT DATA Full; CFO CFO Full; GD xem; QTV Full.

## 6. Table · Chart · Đa kỳ

N/A.

## 7. Hành động

| Nút                    | Kết quả        | Quyền |
|------------------------|----------------|-------|
| **Lưu**                | Áp dụng RBAC   | QTV   |
| **Hủy**                | Discard        | QTV   |
| **Khôi phục mặc định** | Factory matrix | QTV   |

## 8. Quy tắc & validation

1. QTV luôn Full — không tự khóa.
2. **Đã bỏ:** hạn mức duyệt chi, EXP/ACC.
3. Thay đổi → invalidate session permission cache.

## 9. API / dữ liệu

| Method  | Resource                    |
|---------|-----------------------------|
| GET/PUT | `/settings/sys/permissions` |

## 10. Empty / Error / Stale

| State         | Copy VN                              |
|---------------|--------------------------------------|
| Khóa QTV Full | Validation *"Không thể thu hẹp QTV"* |

## 11. UAT tối thiểu

| ID              | Given           | When      | Then                    |
|-----------------|-----------------|-----------|-------------------------|
| UAT-SETSYS04-01 | GD Xem only CFO | Login GD  | Vào CFO-01 OK; SET deny |
| UAT-SETSYS04-02 | KTT DATA Full   | Login KTT | Publish DATA OK         |

## 12. Cần bổ sung? (review)

| # | Thiếu                          | Mức | Đề xuất      |
|---|--------------------------------|:---:|--------------|
| 1 | Granularity per-screen file 41 | P1  | Map screenId |
| 2 | **Matrix UI wire**             | P0  | §4 invented  |

## 13. Liên kết

- Parent: [07-cai-dat-he-thong.md](../../07-cai-dat-he-thong.md)
- Nguyên tắc vai trò: [00-nguyen-tac-chung.md](../../00-nguyen-tac-chung.md) §4
