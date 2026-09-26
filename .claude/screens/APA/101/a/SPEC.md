# APA-101 — Hạn mức tín dụng & kỳ hạn

|                   |                                                      |
|-------------------|------------------------------------------------------|
| **Loại**          | Setting                                              |
| **Phân hệ**       | APAR                                                 |
| **Parent**        | [03-phan-he-cong-no.md](../../03-phan-he-cong-no.md) |
| **Menu**          | Công nợ → Cài đặt → Hạn mức & kỳ hạn                 |
| **Persona chính** | KTT, CFO, QTV                                        |
| **Priority MVP**  | P1                                                   |
| **Độ chín**       | B                                                    |

---

## 1. Mục đích (1–2 câu)

Master hạn mức tín dụng, số ngày nợ và % CK sớm theo đối tác — dùng cảnh báo analytics APAR. Hiển thị **chuẩn bucket
aging** (readonly) — không chặn giao dịch.

## 2. User story

> Là **KTT**, tôi muốn **đặt hạn mức 500 triệu cho KH A**, để **APAR-01 báo đỏ khi vượt 80%**.

## 3. Điều kiện vào / Deep-link

| Từ              | Điều kiện | Đến tiếp            |
|-----------------|-----------|---------------------|
| APAR settings   | —         | APA-101             |
| APAR-01 vượt HM | Banner    | APA-101 sửa đối tác |

## 4. Bố cục (wire)

```
┌─ Tab: [Hạn mức đối tác] [Chuẩn aging (readonly)] ────────────────────────────────┐
│ Lọc: [KH ▼] [NCC ▼]  [Thêm đối tác] [Import master P1]                          │
│ Grid: Đối tác | Loại | Hạn mức | Số ngày nợ | % CK sớm | % cảnh báo | [Sửa]     │
├─ Form thêm/sửa (drawer/panel) ───────────────────────────────────────────────────┤
│ [Lưu] [Hủy]                                                                      │
├─ Tab aging: bảng 5 bucket cố định + copy dpd ───────────────────────────────────┤
└─ (Không cho sửa cutoffs trên MVP)                                                │
```

## 5. Trường & control

| Mã                      | Nhãn VN    | Kiểu          | BB | Nguồn / Ghi chú                                               |
|-------------------------|------------|---------------|:--:|---------------------------------------------------------------|
| `DoiTac`                | Đối tác    | Search/lookup | ✓  |                                                               |
| `LoaiDoiTac`            | KH / NCC   | Dropdown      | ✓  |                                                               |
| `HanMucTinDung`         | Hạn mức    | Tiền          | ✓  | Analytics                                                     |
| `SoNgayChoNo`           | Số ngày nợ | Số            |    | Mặc định 30 — tham chiếu tenor, **không** thay cutoffs bucket |
| `ChietKhauThanhToanSom` | % CK sớm   | %             |    | Mô phỏng APAR-02                                              |
| `CanhBaoDatPhanTram`    | % cảnh báo | %             |    | Mặc định 80%                                                  |

### 5.1 Chuẩn aging (readonly — SSOT G3)

Hiển thị bảng giống APAR-01 §5.1. MVP **không** cho QTV sửa biên; Out P2 nếu cần theo ngành.

## 6. Table · Chart · Đa kỳ

N/A (master CRUD).

## 7. Hành động

| Nút               | Kết quả   | Quyền         |
|-------------------|-----------|---------------|
| **Lưu**           | Persist   | KTT, CFO, QTV |
| **Hủy**           | Discard   |               |
| **Thêm đối tác**  | Form mới  | KTT           |
| **Import master** | Bulk (P1) | QTV           |

## 8. Quy tắc & validation

1. HanMuc > 0; CanhBao 1–100%.
2. Đối tác unique per loại.
3. Vượt HM trên aging → màu đỏ APAR-01.
4. Bucket aging lấy từ chuẩn hệ thống — không nhập tay.

## 9. API / dữ liệu

| Method  | Resource                                       |
|---------|------------------------------------------------|
| GET/PUT | `/settings/apar/credit-limits`                 |
| GET     | `/settings/apar/aging-buckets` → fixed catalog |

## 10. Empty / Error / Stale

| State         | Copy VN                    |
|---------------|----------------------------|
| Chưa HM       | APAR không tô đỏ % HM      |
| Không đối tác | *"Chưa cấu hình hạn mức."* |

## 11. UAT tối thiểu

| ID               | Given                    | When    | Then                               |
|------------------|--------------------------|---------|------------------------------------|
| UAT-SETAPAR01-01 | HM 500M, nợ 450M, CB 80% | APAR-01 | Cảnh báo vàng/đỏ                   |
| UAT-SETAPAR01-02 | Lưu CK 2%                | APAR-02 | Tiết kiệm mô phỏng dùng 2%         |
| UAT-SETAPAR01-03 | Tab aging                | Xem     | 5 bucket đúng copy; không sửa được |

## 12. Cần bổ sung? (review)

| # | Thiếu                | Mức | Đề xuất         |
|---|----------------------|:---:|-----------------|
| 1 | Import master từ ERP | P1  | DATA / tích hợp |
| 2 | Sửa cutoffs bucket   | Out | P2              |

**Đã đóng:** Form Lưu/Hủy + tab chuẩn aging readonly (G3).

## 13. Liên kết

- Parent: [03-phan-he-cong-no.md](../../03-phan-he-cong-no.md)
- APAR-01: [MAIN-APAR-01](../MAIN-APAR-01/)
