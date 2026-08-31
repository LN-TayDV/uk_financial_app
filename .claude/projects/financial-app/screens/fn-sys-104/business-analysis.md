# business-analysis — fn-sys-104 (SET-SYS-04 — Phân quyền màn hình)

> SPEC nguồn: [`fn-screen/spa/SET-SYS-04/SPEC.md`](../../../../../../skills/fn-screen/spa/SET-SYS-04/SPEC.md)
> **Ma trận test thao tác:** [test-matrix.md](./test-matrix.md)

---

## 1. Tổng quan nghiệp vụ

### 1.1 Màn hình làm gì

Ma trận vai trò × màn (Xem / Cấu hình / Không) cho 8 module Core: HOME, CFO-*, FORM, CF, APAR,
DATA, SET-*. QTV cấu hình ai được xem/sửa gì — mock cấp module, chưa xuống chi tiết từng màn thật.

### 1.2 Luồng end-to-end (Phase 0 — mock, chưa BE)

```
Mở màn → mock ma trận 8 dòng × 4 cột (KTT/CFO/GD/QTV) hard-code theo default SPEC §5
       → user đổi ô (Xem/Cấu hình/Không) cho từng vai trò
       → user thử thu hẹp quyền QTV → chặn, hiện lỗi validation
       → user Lưu → ghi mock state cục bộ
       → user Khôi phục mặc định → reset về ma trận factory
       → user Hủy → khôi phục ma trận trước khi sửa
(Chưa có API /settings/sys/permissions thật — chỉ mock UI, không áp dụng RBAC thật)
```

---

## 2. Phân tích theo Field/Control

| Mã field | Nhãn VN | Kiểu | Nguồn/công thức | Case hiển thị sai có thể xảy ra |
|----------|---------|------|-------------------|-----------------------------------|
| `MaTranQuyen` | Ma trận | Grid (BB) | 8 dòng module × 4 cột vai trò | Thiếu dòng module, sai giá trị mặc định |
| `QuyenXem` | Xem | Enum (○) | | Hiển thị sai icon |
| `QuyenCauHinh` | Cấu hình | Enum (●) | | Hiển thị sai icon |
| `VaiTro` | Vai trò | Column (BB) | KTT/CFO/GD/QTV | Thiếu cột vai trò |

**Mặc định mock (theo SPEC §5):** KTT DATA=Full; CFO CFO-*=Full; GD=Xem mọi màn; QTV=Full mọi màn;
APAR: KTT=Xem, CFO=Cấu hình, GD=Xem, QTV=Cấu hình (bổ sung SPEC §12 mục 2).

---

## 3. FE vs BE validation gap

**N/A — BE chưa tồn tại**, validation FE theo SPEC §8: QTV luôn Full — không được tự thu hẹp quyền
của chính vai trò QTV trong ma trận.

---

## 4. Rủi ro Entity

**N/A — chưa có entity thật**, xem [risk-matrix.md](./risk-matrix.md).

---

## 5. Checklist Coder

- [ ] Đọc SPEC.md §5 + §12 mục 2 trước khi dựng ma trận (đủ 8 dòng module, gồm APAR)
- [ ] workflow-coder-map 🔒 (không tạo BE, không đụng RBAC thật của `uk.core`)
- [ ] test-matrix TM theo BA §7
- [ ] **Không tạo API/entity mới — chỉ Vue hoá UI với mock data**
- [ ] QTV không thể bị thu hẹp quyền — validate chặn + thông báo lỗi
- [ ] Nút "Khôi phục mặc định" phải phản hồi thật (reset về ma trận factory)

---

## 6. Case regression theo loại thay đổi

| Sửa ở | Test bắt buộc | TM (test-matrix §2) |
|-------|---------------|----------------------|
| Đổi ma trận | TM-01-01, TM-01-02 | render + validate QTV Full |
| Đổi nút Khôi phục mặc định | TM-02-01 | reset đúng factory |
| Đổi Hủy | TM-03-01 | khôi phục trước khi sửa |

---

## 7. Ma trận test theo thao tác

| OP | Thao tác | Bug dự đoán chính | TM đại diện |
|----|----------|---------------------|-------------|
| OP-01 | Lưu | Cho thu hẹp quyền QTV | TM-01-02 |
| OP-02 | Khôi phục mặc định | Nút chết / reset sai | TM-02-01 |
| OP-03 | Hủy | Không khôi phục đúng | TM-03-01 |

---

## 8. Lỗi tiềm ẩn — ưu tiên

| Mức | ID | Mô tả |
|-----|-----|-------|
| 🟠 | E-SYS104-01 | Cho khóa QTV → phải chặn với *"Không thể thu hẹp QTV"* |
| 🟡 | E-SYS104-02 | Thiếu dòng APAR trong ma trận (regression so với SPEC §12 mục 2) |

---

*Cập nhật khi phát hiện bug mới — thêm Case + TM tương ứng.*

---

## Kiến thức cần trước khi phát triển BE thật

- (a) API contract: `GET/PUT /settings/sys/permissions` — ma trận 8 module × 4 vai trò; PUT gửi full ma trận hay patch từng ô (module, vai trò).
- (b) Permission matrix thật cần user xác nhận mapping xuống 41 màn cụ thể (hiện chỉ mock cấp module — 8 dòng); và cơ chế áp dụng: có tích hợp trực tiếp RBAC thật của `uk.core` (Spring Security roles) hay là lớp permission riêng của app đọc song song.
- (c) Nguồn dữ liệu thật: 4 vai trò KTT/CFO/GD/QTV cần map với user/role management thật của `uk.core` (chưa bootstrap kết nối) — ai gán vai trò cho user, ở đâu.
