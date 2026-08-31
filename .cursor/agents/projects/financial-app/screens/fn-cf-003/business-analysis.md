# business-analysis — fn-cf-003 (MAIN-CF-03 — Báo cáo Lưu chuyển Tiền tệ B03)

> SPEC nguồn: [`fn-screen/spa/MAIN-CF-03/SPEC.md`](../../../../../skills/fn-screen/spa/MAIN-CF-03/SPEC.md)
> **Ma trận test thao tác:** [test-matrix.md](./test-matrix.md)

---

## 1. Tổng quan nghiệp vụ

### 1.1 Màn hình làm gì

Lập/xem báo cáo lưu chuyển tiền tệ B03 (VAS 03, TT200/99) cho KTT/CFO. **Dual view đã chốt (G4,
19/07/2026):** `RANGE_5Y` mặc định (bảng dòng B03 × 5 năm + line tiền cuối kỳ + waterfall kỳ neo —
dùng để phân tích xu hướng) và `FILING_2COL` (Năm nay | Năm trước — layout mẫu nộp chuẩn, PDF luôn
xuất theo view này bất kể UI đang ở đâu).

### 1.2 Luồng end-to-end (Phase 0 — mock, chưa BE)

```
Mở màn → mock 5 năm B03 hard-code, viewMode mặc định RANGE_5Y
       → user đổi Phương pháp (Trực tiếp/Gián tiếp) → mock công thức OCF/CFFA/FCF đơn giản
       → user đổi ViewMode → giữ nguyên kyBaoCao đang chọn
       → user bấm Tạo/tải báo cáo → mock nạp lại, năm thiếu → badge "Thiếu"
       → user bấm Xuất PDF → luôn build FILING_2COL cho kyBaoCao (mock client-side)
       → user bấm Đối chiếu CF-01 → điều hướng sang fn-cf-001
```

---

## 2. Phân tích theo Field/Control

| Mã field | Nhãn VN | Kiểu | Nguồn/công thức | Case hiển thị sai có thể xảy ra |
|----------|---------|------|-------------------|-----------------------------------|
| `KyBaoCao` | Kỳ neo/kỳ nộp | Period | Quý hoặc Năm — neo waterfall + PDF | Đổi ViewMode làm mất giá trị này (bug đã cảnh báo ở risk-matrix) |
| `PhuongPhap` | Phương pháp | Radio | Trực tiếp / **Gián tiếp** (`#4` OCF, `#5` CFFA, `#10` FCF — ẩn mã CT khỏi UI) | Hiện nhầm mã `#4`/`#5`/`#10` trần trụi cạnh nhãn |
| `CheDoKeToan` | Chế độ KT | Label | SET-SYS-01 (mock local, chưa nối) | Rỗng nếu mock không set |
| `TienDauKy`/`TienCuoiKy` | Tiền đầu/cuối | Tiền | 111+112 | Định dạng số VN sai |
| `ViewMode` | Hiển thị | Enum | `RANGE_5Y` (mặc định) / `FILING_2COL` | Đổi mặc định sai (mở lên đã là FILING_2COL — vi phạm G4) |

### 5.1 Chốt G4 — Dual view (không bỏ 5Y, không chỉ 2 cột)

| ViewMode | Dùng khi | Cột bảng | Chart |
|----------|----------|----------|-------|
| `RANGE_5Y` | Insight Decision (default) | Đúng 5 năm | Line 5Y + waterfall kỳ neo |
| `FILING_2COL` | Đọc mẫu nộp / trước PDF | Năm nay \| Năm trước | Waterfall kỳ neo only |

**PDF/Xuất:** luôn render `FILING_2COL` cho `KyBaoCao` đang chọn — kể cả UI đang ở `RANGE_5Y`.

---

## 3. FE vs BE validation gap

**N/A — BE chưa tồn tại**, validation FE theo SPEC.md §8 (tiền cuối kỳ B03 kỳ neo phải khớp tổng
CF-01 cùng kỳ — mock 2 nguồn độc lập nên không đối chiếu thật được, chỉ ghi chú UI là demo).

---

## 4. Rủi ro Entity

**N/A — chưa có entity thật**, xem [risk-matrix.md](./risk-matrix.md).

---

## 5. Checklist Coder

- [ ] Đọc SPEC.md §5.1 (chốt G4) trước khi code — **bắt buộc giữ đủ 2 view**
- [ ] workflow-coder-map 🔒 (không tạo BE)
- [ ] test-matrix TM theo BA §9
- [ ] **Không tạo API/entity mới — chỉ Vue hoá UI với mock data**
- [ ] `RANGE_5Y` luôn đúng 5 cột năm, `exportPdf()` luôn build FILING_2COL

---

## 6. Case regression theo loại thay đổi

| Sửa ở | Test bắt buộc | TM (test-matrix §3) |
|-------|---------------|----------------------|
| Đổi mock 5 năm | TM-01-01, TM-05-01 | render 5 cột + badge thiếu |
| Đổi ViewMode toggle | TM-02-01 | giữ kỳ neo |
| Đổi exportPdf | TM-03-01 | luôn FILING_2COL |

---

## 7. Ma trận test theo thao tác

| OP | Thao tác | Bug dự đoán chính | TM đại diện |
|----|----------|---------------------|-------------|
| OP-01 | Load màn | Rút gọn dual view | TM-01-01 |
| OP-02 | Đổi ViewMode | Mất kỳ neo | TM-02-01 |
| OP-03 | Xuất PDF | Xuất sai view | TM-03-01 |
| OP-05 | Năm thiếu | Thiếu badge | TM-05-01 |

---

## 8. Lỗi tiềm ẩn — ưu tiên

| Mức | ID | Mô tả |
|-----|-----|-------|
| 🔴 | E-CF003-01 | Chưa có B03 → copy "Chưa có B03 — import BCTC hoặc tạo gián tiếp" (SPEC §10) |
| 🟠 | E-CF003-02 | Thiếu năm trong 5Y → "Thiếu B03 năm {yyyy} — [Nạp DATA-06]" |
| 🟡 | E-CF003-03 | Lệch CF-01 → "Tiền cuối kỳ lệch số dư ngân hàng {x} — kiểm tra" |

---

*Cập nhật khi phát hiện bug mới — thêm Case + TM tương ứng.*

---

## Kiến thức cần trước khi phát triển BE thật

- (a) API contract:
  - API tạo/tải báo cáo B03 (Trực tiếp từ DATA-02 import, hoặc Gián tiếp tính toán) — input/output
    chưa được thiết kế chi tiết.
  - Export PDF theo mẫu B03 chuẩn — cần response blob PDF thật thay vì mock text export hiện tại.
- (b) Quy tắc nghiệp vụ/công thức cần xác nhận:
  - Công thức OCF (`#4`), CFFA (`#5`), FCF (`#10`) khi tính Gián tiếp — cần chốt công thức chính
    xác theo VAS/TT trước khi implement thật.
  - Rule đối chiếu tiền cuối kỳ B03 với số dư NH `cf-001` (`lechCf001` hiện hard-code 0.5) — cần
    quy tắc đối chiếu thật khi 2 nguồn dữ liệu hợp nhất.
- (c) Nguồn dữ liệu thật:
  - Tích hợp DATA-02 (nạp B03 trực tiếp) và DATA-06 (nạp báo cáo năm thiếu) — 2 module DATA chưa
    bootstrap, cần API nạp báo cáo thật.
  - Đồng bộ `CheDoKeToan` với SET-SYS-01 — hiện mock local cố định `TT200/2014/TT-BTC`.
- (d) Ngưỡng/cấu hình pháp lý:
  - Mẫu B03 chuẩn theo TT200/2014/TT-BTC hay TT99 (DN nhỏ và vừa) — cần chốt đúng biểu mẫu/số
    dòng theo từng chế độ kế toán trước khi build PDF thật.
