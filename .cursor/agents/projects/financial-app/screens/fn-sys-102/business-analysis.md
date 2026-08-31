# business-analysis — fn-sys-102 (SET-SYS-02 — Thuế suất mô hình)

> SPEC nguồn: [`fn-screen/spa/SET-SYS-02/SPEC.md`](../../../../../../skills/fn-screen/spa/SET-SYS-02/SPEC.md)
> **Ma trận test thao tác:** [test-matrix.md](./test-matrix.md)

---

## 1. Tổng quan nghiệp vụ

### 1.1 Màn hình làm gì

Đặt thuế suất TNDN dùng cho mô hình WACC `(1−T)` theo lộ trình nhiều năm, và lưu meta VAT tham
chiếu (phương pháp, kỳ kê khai) — **không** phải màn build tờ khai thuế thật.

### 1.2 Luồng end-to-end (Phase 0 — mock, chưa BE)

```
Mở màn → mock bảng thuế TNDN theo năm hard-code (mặc định 20% mọi năm)
       → user sửa % năm hiện tại/2 năm tới (2 năm quá khứ readonly)
       → user chọn PhuongPhapVAT/KyKeKhaiVAT (meta, không bắt buộc)
       → user Lưu → cập nhật mock state cục bộ
       → user Hủy → khôi phục bảng ban đầu
(Chưa có API /settings/sys/tax-model thật — chỉ mock UI, KHÔNG nối SET-CFO-01)
```

---

## 2. Phân tích theo Field/Control

| Mã field | Nhãn VN | Kiểu | Nguồn/công thức | Case hiển thị sai có thể xảy ra |
|----------|---------|------|-------------------|-----------------------------------|
| `ThueSuatTNDN[year]` | Thuế TNDN theo năm | Bảng %, 2 năm quá khứ readonly + hiện tại + 2 năm tới editable | Mặc định 20% mọi năm | Cho sửa năm quá khứ; không chặn ngoài 0–50% |
| `PhuongPhapVAT` | PP VAT | Dropdown (meta) | Không bắt buộc | Option mock thiếu |
| `KyKeKhaiVAT` | Kỳ kê khai VAT | Dropdown (meta) | Không bắt buộc | — |

---

## 3. FE vs BE validation gap

**N/A — BE chưa tồn tại**, validation FE theo SPEC §8: `ThueSuatTNDN` hợp lý trong khoảng 0–50%.

---

## 4. Rủi ro Entity

**N/A — chưa có entity thật**, xem [risk-matrix.md](./risk-matrix.md).

---

## 5. Checklist Coder

- [ ] Đọc SPEC.md §5–§6 trước khi đặt tên field/cột bảng
- [ ] workflow-coder-map 🔒 (không tạo BE)
- [ ] test-matrix TM theo BA §7
- [ ] **Không tạo API/entity mới — chỉ Vue hoá UI với mock data**
- [ ] Bảng thuế TNDN: khóa (readonly) đúng 2 năm quá khứ, cho sửa năm hiện tại + 2 năm tới
- [ ] **Không** implement kết nối/feed thật tới `SET-CFO-01` (module CFO chưa bootstrap)

---

## 6. Case regression theo loại thay đổi

| Sửa ở | Test bắt buộc | TM (test-matrix §2) |
|-------|---------------|----------------------|
| Đổi bảng thuế TNDN | TM-01-01, TM-01-02 | render + validate % |
| Đổi readonly năm quá khứ | TM-01-03 | chặn sửa quá khứ |
| Đổi PP VAT/kỳ kê khai | TM-02-01 | render dropdown meta |

---

## 7. Ma trận test theo thao tác

| OP | Thao tác | Bug dự đoán chính | TM đại diện |
|----|----------|---------------------|-------------|
| OP-01 | Lưu | Không chặn % ngoài 0–50 | TM-01-01 |
| OP-02 | Sửa năm quá khứ | Cho sửa dù phải readonly | TM-01-03 |
| OP-03 | Đổi PP VAT | Option mock thiếu | TM-02-01 |

---

## 8. Lỗi tiềm ẩn — ưu tiên

| Mức | ID | Mô tả |
|-----|-----|-------|
| 🟠 | E-SYS102-01 | Chưa lưu → hiển thị mặc định *"20%"* mọi năm (đúng SPEC §10) |
| 🟡 | E-SYS102-02 | Nhập % âm hoặc >50% vẫn cho Lưu |

---

*Cập nhật khi phát hiện bug mới — thêm Case + TM tương ứng.*

---

## Kiến thức cần trước khi phát triển BE thật

- (a) API contract: thiết kế `GET/PUT /settings/sys/tax-model` — bảng nhiều năm, PUT full replace cả bảng hay patch từng năm; optimistic locking khi `SET-CFO-01` đọc đồng thời lúc tính WACC.
- (b) Quy tắc nối thật vào công thức WACC `(1−T)` tại `SET-CFO-01`: đọc thuế suất theo năm nào (năm của kỳ phân tích SYS-105 hay năm hệ thống thời điểm chạy); rule rollover danh sách năm (khi sang năm mới, tự thêm năm +2 và khóa readonly năm cũ nhất thế nào).
- (d) Chốt thuế suất TNDN chuẩn theo luật hiện hành (phổ thông 20%, có ưu đãi theo ngành/khu vực không) — cần xác nhận màn chỉ hỗ trợ 1 mức chung hay nhiều mức ưu đãi song song.
