# business-analysis — fn-cf-001 (MAIN-CF-01 — Bảng điều khiển Dòng tiền)

> Bổ sung [workflow.md](./workflow.md). BA + Coder đọc khi phân tích task.
> SPEC nguồn: [`fn-screen/spa/MAIN-CF-01/SPEC.md`](../../../../../skills/fn-screen/spa/MAIN-CF-01/SPEC.md)
> **Ma trận test thao tác:** [test-matrix.md](./test-matrix.md)

---

## 1. Tổng quan nghiệp vụ

### 1.1 Màn hình làm gì

Bảng điều khiển dòng tiền: CFO/KTT/GĐ xem số dư khả dụng từng tài khoản ngân hàng/quỹ tiền mặt và
biến động thu/chi 30 ngày gần nhất để nắm vị thế thanh khoản trong ngày. Mỗi tài khoản là 1 tab độc
lập với KPI riêng, xu hướng số dư riêng, và bảng giao dịch gần nhất riêng; có thêm tab "Tổng quan
danh mục" (donut phân bổ theo NH + KPI portfolio tổng) và tab "+ Thêm tài khoản" (deep-link cấu
hình sang `fn-cf-101`).

### 1.2 Luồng end-to-end (Phase 0 — mock, chưa BE)

```
Mở màn → cf001.a.vm.ts nạp mock data (accounts, summary, transactions)
       → user chọn tab tài khoản → filter client-side
       → user áp bộ lọc (loại tiền/khoảng ngày) → filter client-side
       → user bấm Làm mới số dư → mock toast (không gọi API thật)
       → user bấm Xuất Excel → sinh file từ mock data hiện tại
       → user bấm Xem dự báo → điều hướng sang fn-cf-002
(Chưa có bước Save/API thật — toàn bộ là FE-only cho tới khi user duyệt thiết kế BE riêng)
```

---

## 2. Phân tích theo Field/Control

*(Đổi từ "Phân tích theo API" — chưa có API thật, phân tích theo field/control trong SPEC §5.)*

| Mã field | Nhãn VN | Kiểu | Nguồn/công thức | Case hiển thị sai có thể xảy ra |
|----------|---------|------|-------------------|-----------------------------------|
| `TaiKhoanNH` | Tài khoản NH | Tab | SET-CF-01 (chưa nối) | Mock thiếu 1 tài khoản → thiếu tab |
| `BoLocTienTe` | Loại tiền | Dropdown | VND default | Không set default → dropdown rỗng |
| `TuNgay`/`DenNgay` | Từ/Đến ngày | Date | mặc định −30 ngày | Định dạng ngày sai kiểu VN (dd/MM/yyyy hiển thị, model khác) |
| `TongSoDuKhaDung` | Tổng số dư khả dụng | Tiền | readonly, Σ tài khoản | Định dạng số VN sai (thiếu dấu phân cách nghìn) |
| `DongTienThuanLuyKe` | Dòng tiền thuần lũy kế | Tiền | readonly | Rỗng/null khi mock thiếu field |
| `HeSoThanhToanNhanh` | Hệ số thanh toán nhanh | Số | `#12` (ẩn mã CT khỏi UI theo rule) | Hiện nhầm `#12` trần trụi cạnh KPI (đã fix ở SPA gốc — giữ nguyên khi Vue hoá) |
| `HeSoTienMat` | Hệ số tiền mặt | Số | `#13` | Tương tự — không hiện mã CT |
| `NgayGiaoDich` | Ngày GD | Date | Grid | Sai thứ tự sort (mới nhất trước) |
| `SoTienThu`/`SoTienChi` | Thu/Chi | Tiền | Grid | Cột lệch dấu (thu hiện âm) |
| `SoDuSauGD` | Số dư sau GD | Tiền | Grid | Không khớp lũy kế cộng dồn (rủi ro thấp vì mock tĩnh) |
| `NguonSo` | Nguồn số | Badge | Import/Feed | Badge sai màu/label |

---

## 3. FE vs BE validation gap

**N/A — BE chưa tồn tại**, validation hiện chỉ ở FE theo SPEC.md §8 (đồng bộ theo lịch DATA/feed;
`TuNgay ≤ DenNgay ≤ hôm nay`).

---

## 4. Rủi ro Entity

**N/A — chưa có entity thật**, xem [risk-matrix.md](./risk-matrix.md).

---

## 5. Checklist Coder

- [ ] Đọc SPEC.md §5 trước khi đặt tên field trong VM
- [ ] workflow-coder-map 🔒 (không tạo BE)
- [ ] test-matrix TM theo BA §9
- [ ] **Không tạo API/entity mới — chỉ Vue hoá UI với mock data**
- [ ] Tái dùng component `nts-*`/layout `app-*` theo catalog, không tạo mới

---

## 6. Case regression theo loại thay đổi

| Sửa ở | Test bắt buộc | TM (test-matrix §3) |
|-------|---------------|----------------------|
| Đổi field/layout tab tài khoản | TM-01-*, TM-02-01 | render + filter |
| Đổi copy empty state | TM-07-01 | copy đúng SPEC §10 |
| Đổi logic export | TM-05-01 | cột file đúng |

---

## 7. Ma trận test theo thao tác

> **File đầy đủ:** [test-matrix.md](./test-matrix.md)

| OP | Thao tác | Bug dự đoán chính | TM đại diện |
|----|----------|---------------------|-------------|
| OP-01 | Load màn | Thiếu tab / KPI sai field | TM-01-01 |
| OP-02 | Đổi tab | Không filter đúng | TM-02-01 |
| OP-05 | Xuất Excel | Thiếu cột | TM-05-01 |
| OP-07 | Empty state | Copy/link sai | TM-07-01 |

**BA §9:** repro → OP → TM regression từ test-matrix §3.

---

## 8. Lỗi tiềm ẩn — ưu tiên (dựa theo SPEC §10 Empty/Error/Stale)

| Mức | ID | Mô tả |
|-----|-----|-------|
| 🔴 | E-CF001-01 | Feed lỗi (banner vàng) — mock cần mô phỏng đúng trạng thái, không được bỏ qua case này khi Vue hoá |
| 🟠 | E-CF001-02 | Chưa cấu hình NH → empty state phải có link cấu hình (không được để trắng trang) |
| 🟡 | E-CF001-03 | Không có giao dịch trong khoảng ngày đã chọn → copy riêng, không lẫn với empty "chưa cấu hình" |

---

*Cập nhật khi phát hiện bug mới — thêm Case + TM tương ứng.*

---

## Kiến thức cần trước khi phát triển BE thật

- (a) API contract:
  - GET danh sách tài khoản NH/quỹ tiền mặt + KPI (tổng số dư khả dụng, dòng tiền thuần lũy kế,
    hệ số thanh toán nhanh/tiền mặt) theo DN — chưa rõ có pagination cho giao dịch không, định dạng
    ngày trả về (ISO hay dd/MM/yyyy) chưa chốt.
  - POST làm mới số dư (OP-05) — đồng bộ 1 lần tất cả TK hay từng TK riêng; cần xử lý timeout khi
    nguồn NH thật chậm/lỗi.
  - GET export — hiện FE tự build CSV client-side; cần chốt định dạng file thật (xlsx hay csv) và
    có nên trả blob response từ BE không.
- (b) Quy tắc nghiệp vụ:
  - Công thức Hệ số thanh toán nhanh (`#12`) và Hệ số tiền mặt (`#13`) — cần chốt định nghĩa
    tử/mẫu chính xác trước khi BE tính thật (hiện chỉ là số mock).
  - Ngưỡng cảnh báo "feed lỗi" (mock ghi "chưa đồng bộ 2 ngày") — cần chốt số ngày này là cấu hình
    được hay cố định theo hệ thống.
- (c) Nguồn dữ liệu thật:
  - Tích hợp Open Banking/feed dữ liệu ngân hàng thật (nguồn `Import`/`Feed`) — chưa có kết nối,
    phụ thuộc `fn-cf-101` (SET-CF-01) đã có CRUD nhưng chưa nối API Open Banking thật.
  - Đồng bộ danh sách tài khoản giữa `cf-001` và `cf-101` — hiện 2 màn dùng 2 mock độc lập, khi có
    BE danh sách TK ở `cf-001` phải nạp thật từ `cf-101`.
