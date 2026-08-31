# MAIN-CF-01 — Bảng điều khiển Dòng tiền

| | |
|--|--|
| **Loại** | Main |
| **Phân hệ** | CF |
| **Parent** | [CF/README.md](../../CF/README.md) |
| **Menu** | Dòng tiền → Bảng điều khiển |
| **Persona chính** | CFO, KTT, GD |
| **Priority MVP** | P0 |
| **Độ chín** | B |

---

## 1. Mục đích (1–2 câu)

Xem số dư thực tế và biến động thu/chi theo thời gian — thanh khoản phục vụ quyết định.

## 2. User story

> Là **CFO**, tôi muốn **xem số dư từng TK NH và giao dịch 30 ngày**, để **nắm vị thế tiền mặt hôm nay**.

## 3. Điều kiện vào / Deep-link

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| HOME KPI Tiền | Click | CF-01 |
| SET-CF-01 | Sau cấu hình | CF-01 |
| Deep-link | `?accountId=` | Tab TK |

## 4. Bố cục (wire)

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

## 5. Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Ghi chú |
|----|---------|------|:--:|-----------------|
| `TaiKhoanNH` | Tài khoản NH | Tab | ✓ | SET-CF-01 |
| `BoLocTienTe` | Loại tiền | Dropdown | | VND default |
| `TuNgay` / `DenNgay` | Từ/Đến ngày | Date | ✓ | −30 ngày |
| `TongSoDuKhaDung` | Tổng số dư KĐ | Tiền | | readonly |
| `DongTienThuanLuyKe` | DT thuần LK | Tiền | | readonly |
| `HeSoThanhToanNhanh` | HS thanh toán nhanh | Số | | `#12` |
| `HeSoTienMat` | HS tiền mặt | Số | | `#13` |
| `NgayGiaoDich` | Ngày GD | Date | | Grid |
| `NoiDungGD` | Nội dung | Text | | |
| `SoTienThu` / `SoTienChi` | Thu / Chi | Tiền | | |
| `SoDuSauGD` | Số dư sau GD | Tiền | | |
| `NguonSo` | Nguồn số | Badge | | Import/Feed |

## 6. Table · Chart · Đa kỳ

| | Giá trị |
|--|---------|
| AnalysisMode mặc định | RANGE 30–90D (GD grid) |
| Grain · Horizon | D/W · CF-01: 30–90D |
| Bảng | Giao dịch 20/trang |
| Chart | Donut phân bổ + cột Thu/Chi tuần |
| series_id | `cf.balance`, `cf.inout.weekly` |
| TC-01…05 | N/A snapshot liquidity |

## 7. Hành động

| Nút | Kết quả | Quyền |
|-----|---------|-------|
| **Làm mới số dư** | Feed/import DATA | CFO, KTT |
| **Xuất Excel** | Tải .xlsx | CFO, KTT |
| **Nguồn dữ liệu** | DATA-01 / SET-CF-01 | KTT, QTV |
| **Xem dự báo** | → CF-02 | CFO |

## 8. Quy tắc & validation

1. Đồng bộ theo lịch DATA/feed; lỗi → banner vàng.
2. Số dư = khả dụng thanh khoản (không khớp sổ 112 bắt buộc).
3. TuNgay ≤ DenNgay ≤ hôm nay.

## 9. API / dữ liệu

| Method | Resource |
|--------|----------|
| GET | `/cf/position?accountId=&from=&to=` |
| GET | `/cf/position/summary` |
| POST | `/cf/position/refresh` |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| Chưa cấu hình NH | *"Chưa liên kết tài khoản ngân hàng. [Cấu hình ngay]"* |
| Không có GD | *"Không có giao dịch trong khoảng thời gian đã chọn."* |
| Feed lỗi | Banner vàng + chi tiết |

## 11. UAT tối thiểu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-CF01-01 | 2 TK + GD 30 ngày | Mở CF-01 | Tổng = Σ TK; grid có dòng |
| UAT-CF01-02 | Chưa SET-CF-01 | Mở | Empty state + link cấu hình |
| UAT-CF01-03 | Xuất Excel | Bấm | File có cột grid |

## 12. Cần bổ sung? (review)

| # | Thiếu | Mức | Đề xuất |
|---|-------|:---:|---------|
| 1 | ~~**Portfolio: THIN**~~ | ~~P0~~ | ~~Bỏ cảm giác workstation sao kê; KPI + donut + spark đủ~~ — **19/07/2026: đảo quyết định** theo yêu cầu "mỗi Tab = Sub Screen độc lập" (áp dụng toàn hệ thống). Đã dựng đủ nội dung riêng cho từng tab tài khoản (VCB/TCB/BIDV/Quỹ TM: KPI riêng, xu hướng số dư riêng, bảng GD riêng) + tab "Tổng quan danh mục" (donut + KPI portfolio) + tab "+ Thêm tài khoản" (form). BIDV giữ banner cảnh báo đồng bộ trễ trong đúng tab của nó thay vì hiển thị toàn trang. |
| 2 | Grid GD chi tiết | P2 | Giữ ở DATA-03 — tab tài khoản ở CF-01 chỉ hiện 4–6 GD gần nhất/tài khoản, không thay thế grid đầy đủ của DATA-03 |
| 3 | **Terminology, đã sửa 19/07/2026 (Prototype Refactor pass 2)** | ✅ Done | KPI "Hệ số thanh toán nhanh #12"/"Hệ số tiền mặt #13" + cột bảng "Quick #12"/"Cash #13" hiện `#CT` trần trụi cạnh KPI/cột — vi phạm rule `02-khung-thiet-ke-man-hinh-erp.md §5`. Đã bỏ `#12`/`#13` khỏi `index.html` (giữ nguyên trong SPEC §5 cột Ghi chú) |

*DATA-03 = import/sao kê; CF-01 = tóm tắt thanh khoản quyết định theo từng tài khoản.*

**Formula Coverage summary (khung 02 §5c, `formulas-map.md §12`):** Module `CASH_FLOW_MANAGEMENT` (21 #CT) + `FINANCIAL_RATIOS` (Quick/Cash `#12/#13`). Áp dụng & đã hiển thị: Quick ratio, Cash ratio, dòng tiền thuần lũy kế 30N, phân bổ theo NH, Thu/Chi tuần. Không áp dụng (có lý do): Burn rate/Runway (`#173–174`, README từng ghi "optional") — dòng tiền thuần lũy kế 30 ngày đang dương (+12,8 tỷ) và tăng đều 4 tuần liên tiếp, runway chỉ có ý nghĩa diễn giải khi dòng tiền âm kéo dài; không thêm KPI runway giả (sẽ hiển thị "vô cực", không thông tin) — nếu 1 tài khoản cụ thể chuyển âm kéo dài (vd Quỹ TM đang giảm dần 4 tuần), cân nhắc thêm runway riêng cho tab đó khi phát sinh thật.

**Time-series evaluation record (khung 02 §6b):** MoM (#4) — áp dụng, mọi KPI tổng quan đã có chuỗi delta 4 tuần dạng text. Trend (#6) — áp dụng, mỗi tab tài khoản có chart xu hướng số dư riêng. Rolling/CAGR (#3/#5) — không áp dụng, horizon 30–90D quá ngắn để rolling/CAGR có ý nghĩa (đúng quyết định N/A đã ghi ở §6 mục TC-01…05). Budget vs Actual (#9) — không áp dụng, CF-01 là snapshot thực tế không có target riêng (target/ngưỡng thuộc CF-02).

## 13. Liên kết

- Parent: [CF/README.md](../../CF/README.md)
- DATA-03: [MAIN-DATA-03.md](../MAIN-DATA-03/)
- SET-CF-01: [SET-CF-01.md](../SET-CF-01/)
