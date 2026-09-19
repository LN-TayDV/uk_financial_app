# business-analysis — fn-sys-106 (SET-SYS-07 — Ngôn ngữ & định dạng)

> SPEC nguồn: [`fn-screen/spa/SET-SYS-07/SPEC.md`](../../../../../../skills/fn-screen/spa/SET-SYS-07/SPEC.md)
> **Ma trận test thao tác:** [test-matrix.md](./test-matrix.md)

---

## 1. Tổng quan nghiệp vụ

### 1.1 Màn hình làm gì

Khóa locale VN cho MVP: tiếng Việt, ngày `dd/MM/yyyy`, tiền `#.### ₫` — chỉ đơn vị tiền mặc định
(`DonViTienMacDinh`) là chỉnh được. Đây là bước triển khai đầu tiên (Bước 1) trong luồng Setting.

### 1.2 Luồng end-to-end (Phase 0 — mock, chưa BE)

```
Mở màn → mock 3 label readonly (Ngôn ngữ/Định dạng ngày/Định dạng tiền) + dropdown DonViTienMacDinh
       → user chọn đơn vị tiền (mặc định VND)
       → user Lưu → cập nhật mock state cục bộ
       → user Hủy → khôi phục lựa chọn ban đầu
(Chưa có API /settings/sys/locale thật — chỉ mock UI)
```

---

## 2. Phân tích theo Field/Control

| Mã field | Nhãn VN | Kiểu | Nguồn/công thức | Case hiển thị sai có thể xảy ra |
|----------|---------|------|-------------------|-----------------------------------|
| `NgonNgu` | Ngôn ngữ | Label readonly (BB) | "Tiếng Việt" — MVP lock | Vô tình dựng thành input cho sửa |
| `DinhDangNgay` | Định dạng ngày | Label readonly | "dd/MM/yyyy" | Vô tình dựng thành input cho sửa |
| `DinhDangTien` | Định dạng tiền | Label readonly | "#.### ₫" | Vô tình dựng thành input cho sửa |
| `DonViTienMacDinh` | Đơn vị tiền | Dropdown (BB) | VND mặc định | Option mock thiếu, không mặc định VND |

---

## 3. FE vs BE validation gap

**N/A — BE chưa tồn tại**, validation FE theo SPEC §8: không cho đổi 3 label MVP-lock sang giá trị
khác (không dựng input cho các field này).

---

## 4. Rủi ro Entity

**N/A — chưa có entity thật**, xem [risk-matrix.md](./risk-matrix.md).

---

## 5. Checklist Coder

- [ ] Đọc SPEC.md §5 trước khi đặt tên field
- [ ] workflow-coder-map 🔒 (không tạo BE)
- [ ] test-matrix TM theo BA §7
- [ ] **Không tạo API/entity mới — chỉ Vue hoá UI với mock data**
- [ ] 3 field MVP-lock (`NgonNgu`/`DinhDangNgay`/`DinhDangTien`) render **label readonly**, KHÔNG phải input
- [ ] `DonViTienMacDinh` mặc định VND, dropdown chỉnh được

---

## 6. Case regression theo loại thay đổi

| Sửa ở | Test bắt buộc | TM (test-matrix §2) |
|-------|---------------|----------------------|
| Đổi label MVP-lock | TM-01-01 | vẫn readonly, không cho sửa |
| Đổi DonViTienMacDinh | TM-02-01, TM-02-02 | render + mặc định VND |

---

## 7. Ma trận test theo thao tác

| OP | Thao tác | Bug dự đoán chính | TM đại diện |
|----|----------|---------------------|-------------|
| OP-01 | Xem 3 label | Vô tình cho sửa (regression MVP lock) | TM-01-01 |
| OP-02 | Đổi đơn vị tiền | Không mặc định VND / option thiếu | TM-02-01 |
| OP-03 | Lưu | Không lưu đúng lựa chọn | TM-02-02 |

---

## 8. Lỗi tiềm ẩn — ưu tiên

| Mức | ID | Mô tả |
|-----|-----|-------|
| 🟠 | E-SYS106-01 | 3 label MVP-lock bị dựng thành input có thể sửa (vi phạm SPEC §8 mục 1) |
| 🟡 | E-SYS106-02 | Chưa lưu → không hiển thị mặc định factory VN/dd-MM-yyyy/VND |

---

*Cập nhật khi phát hiện bug mới — thêm Case + TM tương ứng.*

---

## Kiến thức cần trước khi phát triển BE thật

- (a) API contract: `GET/PUT /settings/sys/locale` — chỉ `DonViTienMacDinh` thật sự ghi được; 3 field MVP-lock (`NgonNgu`/`DinhDangNgay`/`DinhDangTien`) cần chốt BE có trả về (để FE hiển thị) hay FE tiếp tục hardcode hằng số.
- (b) Đổi `DonViTienMacDinh` khác VND (USD/EUR) — cần user xác nhận phạm vi ảnh hưởng: chỉ là nhãn hiển thị hay kéo theo rule quy đổi tỷ giá áp dụng số liệu toàn hệ thống.
- (d) Roadmap mở khóa đa ngôn ngữ/đa định dạng (EN UI, định dạng ngày kiểu Mỹ) — có thuộc scope MVP hiện tại không, khi nào tính tới.
