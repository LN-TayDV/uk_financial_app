---
name: rules-10-07_cf
description: >-
  10 — Domain CF. Numbered rules leaf — single SKILL.md.
  Do not use for Vue CSS/layout polish.
disable-model-invocation: true

---

# 10 — Domain CF

## Mục lục (§1…§1)

1. [Module BA](#module-ba)

## §1 Module BA

# Phân hệ 1 — Quản trị Dòng tiền & Thanh khoản

> **Mã phân hệ:** CF · **Số màn:** 4 Main + 3 Setting
> **Đọc trước:** [00-nguyen-tac-chung.md](../00-nguyen-tac-chung.md) · [00-quy-tac-bang…](../00-quy-tac-bang-time-series-da-ky.md)

---

## Màn thuộc phân hệ này

| Mã | Loại | Tên màn | SPEC | Mock UI |
|----|------|---------|------|---------|
| MAIN-CF-01 | Main | Bảng điều khiển Dòng tiền | [SPEC.md](../../fn-screen/spa/MAIN-CF-01/SPEC.md) | [index.html](../../fn-screen/spa/MAIN-CF-01/index.html) |
| MAIN-CF-02 | Main | Dự báo Dòng tiền | [SPEC.md](../../fn-screen/spa/MAIN-CF-02/SPEC.md) | [index.html](../../fn-screen/spa/MAIN-CF-02/index.html) |
| MAIN-CF-03 | Main | Báo cáo Lưu chuyển Tiền tệ | [SPEC.md](../../fn-screen/spa/MAIN-CF-03/SPEC.md) | [index.html](../../fn-screen/spa/MAIN-CF-03/index.html) |
| MAIN-CF-04 | Main | Phòng ngừa Rủi ro Tỷ giá (VB-17) | [SPEC.md](../../fn-screen/spa/MAIN-CF-04/SPEC.md) | [index.html](../../fn-screen/spa/MAIN-CF-04/index.html) |
| SET-CF-01 | Setting | Cấu hình Nguồn dữ liệu Dòng tiền | [SPEC.md](../../fn-screen/spa/SET-CF-01/SPEC.md) | [index.html](../../fn-screen/spa/SET-CF-01/index.html) |
| SET-CF-02 | Setting | Kịch bản Dự báo Dòng tiền | [SPEC.md](../../fn-screen/spa/SET-CF-02/SPEC.md) | [index.html](../../fn-screen/spa/SET-CF-02/index.html) |
| SET-CF-03 | Setting | TCTD được cấp phép giao dịch phái sinh ngoại hối | [SPEC.md](../../fn-screen/spa/SET-CF-03/SPEC.md) | [index.html](../../fn-screen/spa/SET-CF-03/index.html) |

**2026-07-16:** Bổ sung MAIN-CF-04 + SET-CF-03 — đóng gap "phòng ngừa rủi ro tỷ giá" đã ghi ở `rules/10-domain (legacy MASTER retired)`.

---

## 1. Tổng quan phân hệ

| Hạng mục | Nội dung |
|----------|----------|
| **Tên phân hệ** | Quản trị Dòng tiền & Thanh khoản |
| **Mục tiêu nghiệp vụ** | Theo dõi tiền thực tế, dự báo thiếu hụt, đọc B03 **nhiều năm** — table + time-series |
| **Người dùng chính** | CFO, KTT, GD (xem) |
| **Căn cứ pháp lý VN** | VAS 03; Mẫu B03 (đọc/import); không thay sổ TK 111/112 |
| **Horizon** | CF-01: 30–90D · CF-02: 13W + Actual 12M cạnh · CF-03: **5Y** Q/Y |

### 1.2 Sơ đồ phụ thuộc Setting → Main

```mermaid
flowchart TB
    DATA[MAIN-DATA-01\nImport] --> SET_CF01[SET-CF-01]
    SET_SYS03[SET-SYS-03] --> SET_CF01
    SET_CF01 --> MAIN_CF01[MAIN-CF-01]
    SET_CF02[SET-CF-02] --> MAIN_CF02[MAIN-CF-02]
    MAIN_CF01 --> MAIN_CF02
    DATA --> MAIN_CF03[MAIN-CF-03 B03]
```

**Thứ tự:** SET-SYS-03 → SET-CF-01 → DATA import → CF-01 → SET-CF-02 → CF-02 → CF-03

---

## 2. MAIN-CF-01 — Bảng điều khiển Dòng tiền

### 2.1 Thông tin chung

| Hạng mục | Giá trị |
|----------|---------|
| **Mục đích** | Xem số dư thực tế và biến động thu/chi theo thời gian |
| **Menu** | Dòng tiền → Bảng điều khiển |
| **Setting bắt buộc** | SET-CF-01, SET-SYS-03 |

### 2.2 Bố cục giao diện

```
┌─ Tab tài khoản: [VCB 1234567890] [TCB 9876543210] [Quỹ tiền mặt] [+Thêm] ─┐
│ Tổng số dư khả dụng: 154.230.000.000 ₫    Hệ số thanh toán nhanh: 1,42    │
├────────────────────────────┬───────────────────────────────────────────────┤
│ Donut: Phân bổ theo NH     │ Cột: Thu / Chi theo tuần (4 tuần gần nhất)   │
├────────────────────────────┴───────────────────────────────────────────────┤
│ Bộ lọc: [Loại tiền ▼] [Từ ngày] [Đến ngày]  [Làm mới] [Xuất Excel]         │
├──────────────────────────────────────────────────────────────────────────────┤
│ Bảng giao dịch (20 dòng/trang)                                               │
│ Ngày GD | Nội dung | Thu | Chi | Số dư | Đối chiếu | Thao tác              │
└──────────────────────────────────────────────────────────────────────────────┘
```

### 2.3 Bảng trường dữ liệu

| Mã | Nhãn VN | Kiểu | BB | Validation | Ghi chú |
|----|---------|------|:--:|------------|---------|
| `TaiKhoanNH` | Tài khoản ngân hàng | Tab | ✓ | Phải có trong SET-CF-01 | Số TK + tên NH |
| `BoLocTienTe` | Loại tiền | Dropdown | | VND/USD/EUR | Mặc định VND |
| `TuNgay` | Từ ngày | Date | ✓ | ≤ DenNgay | Mặc định: −30 ngày |
| `DenNgay` | Đến ngày | Date | ✓ | ≤ hôm nay | |
| `TongSoDuKhaDung` | Tổng số dư khả dụng | Tiền | | readonly | |
| `DongTienThuanLuyKe` | Dòng tiền thuần lũy kế | Tiền | | readonly | Thu − Chi |
| `HeSoThanhToanNhanh` | Hệ số thanh toán nhanh | Số | | readonly | Tooltip công thức |
| `NgayGiaoDich` | Ngày giao dịch | Date | | | Cột grid |
| `NoiDungGD` | Nội dung | Text | | | Diễn giải sao kê |
| `SoTienThu` | Thu | Tiền | | ≥ 0 | Màu xanh |
| `SoTienChi` | Chi | Tiền | | ≥ 0 | Màu đỏ |
| `SoDuSauGD` | Số dư sau GD | Tiền | | | |
| `NguonSo` | Nguồn số | Badge | | | Import / Feed NH |

### 2.4 Hành động

| Nút VN | Điều kiện | Kết quả |
|--------|-----------|---------|
| **Làm mới số dư** | CFO/KTT | Feed NH hoặc nhắc import DATA |
| **Xuất Excel** | Có dữ liệu | Tải file `.xlsx` |
| **Nguồn dữ liệu** | KTT, QTV | → MAIN-DATA-01 / SET-CF-01 |

### 2.5 Quy tắc nghiệp vụ

- Đồng bộ theo lịch DATA/feed; lỗi → banner vàng.
- Số dư = **khả dụng thanh khoản** phục vụ quyết định (không yêu cầu khớp sổ 112 trong app).

### 2.6 Thông báo

| Tình huống | Copy |
|------------|------|
| Chưa cấu hình NH | *"Chưa liên kết tài khoản ngân hàng. [Cấu hình ngay]"* |
| Không có GD | *"Không có giao dịch trong khoảng thời gian đã chọn."* |

---

## 3. MAIN-CF-02 — Dự báo Dòng tiền

### 3.1 Thông tin chung

| Hạng mục | Giá trị |
|----------|---------|
| **Mục đích** | Dự phóng tiền vào/ra; cảnh báo thiếu hụt tiền mặt |
| **Setting** | SET-CF-02 (bắt buộc) |
| **Dữ liệu đầu vào** | MAIN-CF-01 (số dư), MAIN-APAR-01/02, DATA-05 |
| **UI đa kỳ** | Bảng **13 tuần** (Fwd) + bảng/chart **Actual 12 tháng** cạnh (không trộn scenario) |

### 3.2 Bố cục

```
┌─ [Kỳ dự báo ▼] [Kịch bản ▼] [Chạy dự báo] [Xuất báo cáo] ─────────────────┐
│ ⚠ Cảnh báo: Dự kiến chạm ngưỡng an toàn ngày 25/08/2026 — thiếu 2,3 tỷ ₫   │
├──────────────────────────────────────────────────────────────────────────────┤
│ Biểu đồ đường: Số dư dự kiến theo ngày (vùng đỏ = dưới ngưỡng an toàn)      │
├──────────────────────────────┬───────────────────────────────────────────────┤
│ Tóm tắt                      │ Bảng chi tiết theo tuần                       │
│ Số dư đầu kỳ: ...            │ Tuần | Thu DK | Chi DK | Số dư cuối          │
│ Tổng thu dự kiến: ...      │                                               │
│ Tổng chi dự kiến: ...        │                                               │
│ Số dư cuối kỳ: ...           │                                               │
└──────────────────────────────┴───────────────────────────────────────────────┘
```

### 3.3 Bảng trường

| Mã | Nhãn VN | Kiểu | BB | Mô tả |
|----|---------|------|:--:|-------|
| `KyDuBao` | Kỳ dự báo | Dropdown | ✓ | 30 / 90 / 180 ngày |
| `KichBan` | Kịch bản | Dropdown | ✓ | Cơ sở / Lạc quan / Thận trọng |
| `SoDuDauKy` | Số dư đầu kỳ | Tiền | | readonly — từ CF-01 |
| `TongThuDuKien` | Tổng thu dự kiến | Tiền | | readonly |
| `TongChiDuKien` | Tổng chi dự kiến | Tiền | | readonly |
| `SoDuCuoiKyDuKien` | Số dư cuối kỳ dự kiến | Tiền | | readonly |
| `NgayChamNguong` | Ngày chạm ngưỡng an toàn | Date | | readonly; null nếu OK |
| `TienThieuHutToiDa` | Thiếu hụt lớn nhất | Tiền | | readonly |
| `NguongAnToan` | Ngưỡng tiền mặt an toàn | Tiền | | Từ SET-CF-02 |

### 3.4 Hành động

| Nút VN | Mô tả |
|--------|-------|
| **Chạy dự báo** | Tính lại theo kịch bản |
| **Lưu phiên bản** | Snapshot immutable — xem [GOV §4](../GOV/README.md) |
| **Khóa phiên bản** | Lock cho HOME/báo cáo |
| **So sánh 2 phiên bản** | Overlay closing |
| **Xuất báo cáo** | PDF/Excel |
| **Cài đặt kịch bản** | → SET-CF-02 |

### 3.5 Quy tắc tính toán (mô tả nghiệp vụ)

| Thành phần | Nguồn |
|------------|-------|
| Thu dự kiến | Lịch thu AR × giả định thu (MAIN-APAR-01) |
| Chi dự kiến | AP đến hạn (MAIN-APAR-02) + vay/định kỳ (Phase 1.1) |
| Kịch bản Thận trọng | Hệ số SET-CF-02 |
| Governance | Chỉ scenario **Đã khóa** feed alert HOME mặc định |

---

## 4. MAIN-CF-03 — Báo cáo Lưu chuyển Tiền tệ

### 4.1 Thông tin chung

| Hạng mục | Giá trị |
|----------|---------|
| **Mục đích** | Lập B03 theo chuẩn VN; xuất nộp / nội bộ |
| **Căn cứ** | VAS 03; Phụ lục B03 TT200 hoặc TT99 |
| **Setting** | SET-SYS-01, SET-SYS-05; nguồn MAIN-DATA-01 |

### 4.2 Bố cục (chốt G4 — dual view)

| ViewMode | Vai trò |
|----------|---------|
| **`RANGE_5Y`** (default mở màn) | Bảng dòng B03 × **5 cột năm** + line tiền cuối kỳ — insight Decision |
| **`FILING_2COL`** | 2 cột năm nay / năm trước — đọc mẫu; **PDF luôn dùng mode này** |

```
┌─ ViewMode [RANGE 5Y ▼] [Kỳ neo] [TT|GT] [Tạo] [PDF→2 cột] ─────────────────────┐
│ Bảng 5 năm (Y) · Line cf.b03.cash_end · Waterfall kỳ neo                         │
└──────────────────────────────────────────────────────────────────────────────────┘
```

Chi tiết field/UAT: [`screens/MAIN-CF-03/SPEC.md`](../../fn-screen/spa/MAIN-CF-03/SPEC.md).

### 4.3 Bảng trường

| Mã | Nhãn VN | Kiểu | BB | Mô tả |
|----|---------|------|:--:|-------|
| `KyBaoCao` | Kỳ báo cáo / kỳ neo | Dropdown | ✓ | Quý / Năm |
| `ViewMode` | Hiển thị | Enum | ✓ | RANGE_5Y · FILING_2COL |
| `PhuongPhap` | Phương pháp lập | Radio | ✓ | Trực tiếp / Gián tiếp |
| `CheDoKeToan` | Chế độ kế toán | Label | | TT200 / TT133 / TT99 |
| `DongTienKD` | I. Hoạt động kinh doanh | Nhóm dòng | | Mã chỉ tiêu B03 |
| `DongTienDT` | II. Hoạt động đầu tư | Nhóm dòng | | |
| `DongTienTC` | III. Hoạt động tài chính | Nhóm dòng | | |
| `TienDauKy` | Tiền đầu kỳ | Tiền | | TK 111+112 |
| `TienCuoiKy` | Tiền cuối kỳ | Tiền | | Phải khớp MAIN-CF-01 |

### 4.4 Hành động

| Nút VN | Mô tả |
|--------|-------|
| **Tạo / tải báo cáo** | Từ BCTC import (DATA) hoặc tính gián tiếp nếu đủ số |
| **Xuất PDF** | Luôn FILING_2COL + header DN (SET-SYS-01) |

### 4.5 Quy tắc

- Tiền cuối kỳ B03 = tổng số dư MAIN-CF-01 (cùng kỳ); lệch → cảnh báo đỏ.
- Nguồn ưu tiên: B03 đã import tại MAIN-DATA-01.

---

## 5. SET-CF-01 — Cấu hình Nguồn dữ liệu Dòng tiền

### 5.1 Thông tin chung

| Hạng mục | Giá trị |
|----------|---------|
| **Ai cấu hình** | KTT, QTV |
| **Khi nào** | Lần đầu triển khai; thêm TK mới |
| **Ảnh hưởng** | MAIN-CF-01 |

### 5.2 Bố cục — Danh sách + Form chi tiết

```
┌─ Danh sách tài khoản liên kết ─────────────────────────────────────────────┐
│ NH      | Số TK        | TK KT | Trạng thái | Đồng bộ cuối    | [Sửa][Xóa] │
│ VCB     | 1234567890   | 1121  | ● Hoạt động | 11/07 09:10     |            │
├──────────────────────────────────────────────────────────────────────────────┤
│ Form thêm / sửa                                                              │
│ Ngân hàng * | Số tài khoản * | Tên chủ TK * | Mã API * | TK kế toán ánh xạ *  │
│ [Kiểm tra kết nối]  [Lưu]  [Hủy]                                             │
└──────────────────────────────────────────────────────────────────────────────┘
```

### 5.3 Bảng trường

| Mã | Nhãn VN | Kiểu | BB | Validation |
|----|---------|------|:--:|------------|
| `TenNganHang` | Ngân hàng | Dropdown | ✓ | VCB, TCB, BIDV, VietinBank, ACB… |
| `SoTaiKhoan` | Số tài khoản | Text | ✓ | 10–20 chữ số |
| `TenChuTK` | Tên chủ tài khoản | Text | ✓ | Khớp sao kê |
| `MaAPI` | Mã kết nối API | Password | ✓ | Token Open Banking |
| `TaiKhoanKeToan` | TK kế toán ánh xạ | Dropdown | ✓ | 1111, 1121, 1122… |
| `TrangThaiKetNoi` | Trạng thái | Badge | | Hoạt động / Lỗi |
| `LanDongBoCuoi` | Lần đồng bộ cuối | Datetime | | readonly |

### 5.4 Hành động

| Nút VN | Mô tả |
|--------|-------|
| **Kiểm tra kết nối** | Gọi API test; hiện ✓ hoặc lỗi chi tiết |
| **Lưu** | Lưu cấu hình |
| **Xóa liên kết** | Xác nhận modal |

---

## 6. SET-CF-02 — Kịch bản Dự báo Dòng tiền

### 6.1 Bảng trường

| Mã | Nhãn VN | Kiểu | BB | Mô tả |
|----|---------|------|:--:|-------|
| `TenKichBan` | Tên kịch bản | Text | ✓ | VD: *Thận trọng Q3* |
| `HeSoGiamDoanhThu` | Giảm doanh thu (%) | Số % | | Kịch bản xấu: 10–30 |
| `SoNgayTreThu` | Trễ thu thêm (ngày) | Số nguyên | | +7, +15, +30 |
| `BienDongLaiSuat` | Biến động lãi vay (%) | Số % | | |
| `NguongTienMatAnToan` | Ngưỡng tiền mặt an toàn | Tiền | ✓ | Cảnh báo CF-02 |
| `MacDinh` | Kịch bản mặc định | Checkbox | | Chỉ 1/DN |

### 6.2 Hành động

| Nút VN | Mô tả |
|--------|-------|
| **Thêm kịch bản** | Dòng mới trong grid |
| **Lưu** | Lưu tất cả |
| **Đặt mặc định** | Bỏ tick các kịch bản khác |

---

## 7. Ma trận phân quyền phân hệ 1

| Màn | NV | KT | KTT | CFO | GD | QTV |
|-----|:--:|:--:|:---:|:---:|:--:|:---:|
| MAIN-CF-01 | — | ✓ | ✓ | ✓ | ✓ | ✓ |
| MAIN-CF-02 | — | — | ✓ | ✓ | ✓ | ✓ |
| MAIN-CF-03 | — | ✓ | ✓ | ✓ | ✓ | ✓ |
| SET-CF-01 | — | — | ✓ | ✓ | — | ✓ |
| SET-CF-02 | — | — | ✓ | ✓ | — | ✓ |

---

## 8. Liên kết tài liệu

| Phân hệ | File |
|---------|------|
| Home | [HOME/README.md](../HOME/README.md) |
| Nguồn dữ liệu (B03/NH) | [DATA/README.md](../DATA/README.md) |
| Công nợ (DSO/DPO) | [APAR/README.md](../APAR/README.md) |
| Cài đặt NH | [SYS/README.md](../SYS/README.md) — SET-SYS-03 |

---

## Ghi chú BA prototype / demo

> Nguồn gốc: `ba-prototype/modules/01-dong-tien.md` (đã gộp vào đây).

**Sprint:** P2 (CF-01) → P5 (CF-02) → CF-03 sau ACC. **Pháp lý:** VAS 03, B03, TK 111/112, TT47.

### Mục tiêu prototype

1. **CF-01:** Thấy tiền thật theo NH + thu/chi tuần + sổ GD.
2. **CF-02:** Dự báo 13 tuần × 3 kịch bản, tuần thiếu hụt tô đỏ.
3. **CF-03:** Waterfall LCTT + dòng FCF (mock từ BCTC).

### Series & charts (CF-01)

| Element | Chart | series_id |
|---------|-------|-----------|
| Phân bổ NH | Donut | derive từ balance theo TK |
| Thu/Chi | Column | `cash.in_out` grain W |
| Số dư | Line | `cash.balance` grain D |

`#CT`: `#12`, `#13` trên KPI; optional `#173–174` runway.

**Exception:** Số dư < `min_cash` (setting stub) → banner vàng; GD chưa đối chiếu → badge trên cột.

### CF-02 — nguồn giả lập thu/chi

| Dòng | Lấy mock từ |
|------|-------------|
| Thu chắc | AR đến hạn (APAR) |
| Thu ước | % collection |
| Chi chắc | AP + **lịch vay** (Phase 1.1) + recurring chắc |
| Chi ước | Giả định bổ sung (payroll Phase 1.1) |

Chi tiết entity `LoanScheduleLine` / `RecurringPayment`: [`../../ba-prototype/product/15-r2r-bctc-and-phase2-modules.md`](../../09-product-ba/product/15-r2r-bctc-and-phase2-modules.md).

Exception: Tuần closing < 0 → hàng đỏ + list "đề xuất: trì hoãn AP / đôn đốc thu AR".

### CF-03 — LCTT

`#4` OCF, `#10` FCF, `#1–2` NWC. Nhãn VN: "Báo cáo lưu chuyển tiền tệ (mẫu B03)" + `CheDoKeToan` đang chọn.

### Seed mock tối thiểu

- 3 TK: VCB 80 tỷ, TCB 70 tỷ, Quỹ 4,23 tỷ → tổng 154,23 tỷ
- 30 ngày GD
- 13 tuần forecast đủ 3 scenario

### Checklist

- [ ] CF-01: donut + column + grid + format VND
- [ ] CF-02: đổi tab scenario → chart/table đổi
- [ ] Σ thu−chi tuần = Net (assert)
- [ ] Tooltip #CT
- [ ] Căn cứ pháp lý 1 dòng footer

### Script demo (CF-01+02)

1. Mở CF-01 — chỉ tổng số dư — drill tab VCB
2. Chỉ tuần có chi lớn
3. Sang CF-02 — Chỉ tuần âm trên Thận trọng
4. Mở SET-CF-02 tăng % chi Pes — giải thích impact

### BA Notes

```
Mock kỳ:
min_cash:
Linked APAR/EXP:
Gaps:
```
