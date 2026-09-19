# business-analysis — fn-cfo-002 (MAIN-CFO-02 — Đánh giá Sức khỏe Tài chính (Z-Score))

> Bổ sung [workflow.md](./workflow.md). BA + Coder đọc khi phân tích task.
> SPEC nguồn: [`fn-screen/spa/MAIN-CFO-02/SPEC.md`](../../../../../../skills/fn-screen/spa/MAIN-CFO-02/SPEC.md)
> **Ma trận test thao tác:** [test-matrix.md](./test-matrix.md)

---

## 1. Tổng quan nghiệp vụ

### 1.1 Màn hình làm gì

Đánh giá rủi ro phá sản Altman Z (Z″ `#256`, mặc định cho DN chưa niêm yết) trên dải quý (RANGE 12Q) —
gauge kỳ chọn + bảng/chart X1–X5; tab phụ Covenant headroom (ICR/Debt-EBITDA/DSCR vs ngưỡng SET-CFO-02);
Lớp cảnh báo 2 độc lập (nợ quá hạn >3 tháng, VB-14 Luật Phá sản 2014) — kích hoạt bất kể vùng Z-Score;
Merton/KMV proxy (MertonDD/MertonPD) dùng độ lệch chuẩn dòng tiền HĐKD thay biến động vốn hoá thị
trường (DN chưa niêm yết không có giá cổ phiếu).

Là **CFO**, tôi muốn **xem Z-Score và vùng rủi ro theo thời gian**, để **phát hiện xu hướng suy giảm
sức khỏe tài chính sớm**.

Loại màn: **Main** · Persona chính: CFO, GD, KTT · Priority MVP: P0 · Độ chín SPEC: B

### 1.2 Luồng end-to-end (Phase 0 — mock, chưa BE)

```
Mở màn → cfo002.a.vm.ts nạp mock data RANGE 12Q (2023-Q3 → 2026-Q2)
       → user click kỳ trên bảng → gauge + bảng X1-X5 sync theo kỳ chọn
       → tab Covenant headroom: so ICR/Debt-EBITDA/DSCR với ngưỡng SET-CFO-02
       → Lớp cảnh báo 2 (nợ quá hạn) hiển thị độc lập, không phụ thuộc vùng Z-Score
       → xử lý client-side, KHÔNG gọi API thật
```

---

## 2. Phân tích theo Field/Control

*(Đổi từ "Phân tích theo API" — chưa có API thật, phân tích theo field/control trong SPEC §5.)*

### 2.1 Field/control chính (nguồn: SPEC §5)

| Mã field | Nhãn VN | Kiểu | BB | Nguồn/Ghi chú |
|---|---|---|---|---|
| TuKy / DenKy | Dải | Period | ✓ | Mặc định 12Q |
| ZScore | Điểm Z | Số | | `#256` (mặc định — Z″, DN chưa niêm yết) |
| VungRuiRo | Vùng rủi ro | Label màu | | An toàn (Z≥2,9) / Cảnh báo / Nguy hiểm |
| X1_WC_TA … X5_DT_TA | Thành phần Altman | Số | | X4 = BVE/TL khi dùng `#256`, khác X4=MVE/TL của `#236` |
| BoTrongSo | Bộ trọng số | Dropdown | | Điều chỉnh DN VN chưa niêm yết (`#256`, mặc định) / Altman gốc (`#236`, chỉ khi DN niêm yết) |
| GaugeZ | Đồng hồ Z | Gauge | | Kỳ chọn |
| ICR | Khả năng trả lãi | Lần | | `#128` · tab headroom |
| DebtEBITDA | Nợ / EBITDA | Lần | | `#397` |
| DSCR | DSCR | Lần | | `#399` |
| HeadroomPct | % còn tới ngưỡng | % | | UI:COV_HEADROOM |
| CoNoQuaHan | Có khoản vay quá hạn >3 tháng | Boolean | | Lớp cảnh báo 2 — độc lập ZScore |
| NguongKichHoatLop2 | Ngưỡng kích hoạt Lớp 2 | Ngày | | Mặc định 90 ngày — VB-14 Điều 4/87 |
| MertonDD | Khoảng cách vỡ nợ (proxy) | Số (σ) out | | `#260` — proxy từ độ lệch chuẩn CF HĐKD 12Q |
| MertonPD | Xác suất vỡ nợ ngụ ý (proxy) | %/năm out | | `#261` — suy từ MertonDD proxy |
| HeSoBetaNganh | Hệ số hiệu chỉnh theo beta ngành | Số | | Hiệu chỉnh proxy biến động tài sản |

### 2.2 Quy tắc & validation (nguồn: SPEC §8)

1. Mặc định trọng số điều chỉnh DN VN chưa niêm yết (`#256`) — KHÔNG dùng `#236` làm mặc định.
2. Chỉ cho chọn "Altman gốc (#236)" khi DN xác nhận có cổ phiếu niêm yết/giao dịch.
3. Tooltip X1–X5 tiếng Việt.
4. Click kỳ sync gauge + bảng thành phần.
5. **Lớp cảnh báo 2 (VB-14) kích hoạt hoàn toàn độc lập với ZScore** — chỉ cần 1 khoản vay quá hạn
   > NguongKichHoatLop2 là kích hoạt, bất kể vùng Z-Score. Không gộp logic với VungRuiRo.

### 2.3 Hành động (nguồn: SPEC §7)

| Nút | Kết quả | Quyền |
|---|---|---|
| Xuất Excel | Export bảng | CFO, GD |
| ? Explain | UI-EXPLAIN Z + Xi | Xem |
| → TS Hub | HOME-00 `#home00-multiseries` (chưa bootstrap) | CFO |

### 2.4 API dự kiến (nguồn: SPEC §9)

| Method | Resource |
|---|---|
| GET | /analytics/matrix?metrics=ZScore,X1,... |
| GET | /explain?kpiCode=ZScore&periodId= |

### 2.5 Empty / Error / Stale (nguồn: SPEC §10)

| State | Copy VN |
|---|---|
| Thiếu EBIT/WC | "Thiếu chỉ tiêu BCTC cho Z-Score." |
| Nháp | Badge Nháp trên bảng |

---

## 3. FE vs BE validation gap

**N/A — BE chưa tồn tại**, validation hiện chỉ ở FE theo SPEC.md §8 ở trên (danh sách rule).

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
- [ ] **Bài học 1 (bắt buộc):** chỉ dùng file style `.css`, KHÔNG BAO GIỜ tạo `.scss` — build pipeline không có scss loader
- [ ] **Bài học 2 (bắt buộc):** KHÔNG tạo `*.prod-entry.ts` thủ công — build tool tự sinh/tự xoá file này
- [ ] **Bài học 3 (bắt buộc):** theo golden pattern `@Bean`/`defineScreenRegistration` + `class extends ScreenModel`, xem `view/cf/101/a/` hoặc `view/sys/101/a/` làm ví dụ thật đã build được
- [ ] **Bài học 4 (bắt buộc — riêng module CFO):** dùng đúng số liệu cross-reference ở §10 dưới đây (WACC/thuế suất/TS-NV/spine kỳ/số liệu TCTD/ngưỡng VB-15) — không tự tính lại hoặc bịa số độc lập

---

## 6. Case regression theo loại thay đổi

| Sửa ở | Test bắt buộc | TM (test-matrix §3) |
|-------|---------------|----------------------|
| Đổi field/layout chính | TM-01-*, TM-02-01 | render + filter/tab |
| Đổi copy empty state | TM-07-01 | copy đúng SPEC §10 |
| Đổi logic action (tính toán/export/lưu) | TM-05-01 | field/cột đúng |
| Đổi số liệu cross-reference (§10) | TM-01-02 | đối chiếu lại màn nguồn trước khi đổi |

---

## 7. Ma trận test theo thao tác

> **File đầy đủ:** [test-matrix.md](./test-matrix.md)

| OP | Thao tác | Bug dự đoán chính | TM đại diện |
|----|----------|---------------------|-------------|
| OP-01 | Load màn | Thiếu field/tab / sai giá trị mock | TM-01-01 |
| OP-02 | Đổi tab/bộ lọc/kỳ (nếu có) | Không filter đúng | TM-02-01 |
| OP-05 | Action chính (Tính toán/Lưu/Export) | Thiếu field/không validate | TM-05-01 |
| OP-07 | Empty state | Copy/link sai | TM-07-01 |

**BA §9:** repro → OP → TM regression từ test-matrix §3.


---

## 8. UAT tối thiểu (nguồn SPEC §11)

| ID | Given | When | Then |
|---|---|---|---|
| UAT-CFO02-01 | 12Q Z đủ | RANGE | Line + bảng 12 cột |
| UAT-CFO02-02 | Click kỳ Q1 | Select row | Gauge cập nhật Z Q1 |
| UAT-CFO02-03 | Z < ngưỡng xám | Hiển thị | Vùng Cảnh báo màu vàng |
| UAT-CFO02-04 | Z ở vùng An toàn nhưng có khoản vay quá hạn 95 ngày | Xem Tab1 | Lớp cảnh báo 2 vẫn kích hoạt dù Z-Score an toàn |

---

## 9. Điểm mơ hồ trong SPEC.md (review khi BA)

- Export PDF one-pager (P1) — chưa xác nhận layout PDF, chỉ Excel là bắt buộc Phase 2.
- Ngưỡng vùng VN chính xác (P1) — SPEC dùng ngưỡng chuẩn Altman Z″ (An toàn≥2,9 / Cảnh báo 1,1–2,9 /
  Nguy hiểm<1,1); nếu BA VN có ngưỡng khác cần sign-off riêng, chưa có trong SPEC hiện tại.

---

## 10. Cross-reference dữ liệu (bắt buộc Coder dùng đúng, không bịa độc lập)

- **Chuỗi Z 12 quý đã "chốt" (Prototype Refactor CFO first, 19/07/2026):** giảm dần từ 3,35 (An toàn,
  2023-Q3) → 2,71 (Cảnh báo, kỳ hiện tại 2026-Q2); CAGR 12Q = −6,8%/năm; điểm chuyển vùng thực tế tại
  2025-Q1 (Z=2,88, quý đầu tiên < 2,9). Riêng 2 dòng 2025-Q3 (Z=2,85) và 2025-Q4 (Z=2,78) PHẢI gắn badge
  "Cảnh báo" (không phải "An toàn" — bug đã sửa, đừng lặp lại).
- **⚠ Spine kỳ vượt phạm vi DATA đã bootstrap:** RANGE 12Q của màn này kéo dài từ 2023-Q3, trong khi
  spine chung `fn-data-001`/`fn-gov-001` chỉ bắt đầu từ 2024-Q1 (10 quý). 2 quý sớm hơn (2023-Q3,
  2023-Q4) phải tự mock cục bộ trong `cfo002.a.vm.ts` theo đúng chuỗi Z đã liệt kê ở trên — không cố
  gắng kéo lùi spine chung của module DATA (ngoài phạm vi Phase 2 hiện tại, đó là việc của module DATA
  nếu cần mở rộng lịch sử).
- **Ngưỡng Covenant (ICR/Debt-EBITDA/DSCR) PHẢI khớp `fn-cfo-102`** (SET-CFO-02, cùng batch): ICR min
  ≥3,0, Nợ/EBITDA max ≤3,5, DSCR min ≥1,25 — dùng đúng field cùng tên, không đặt 2 ngưỡng khác nhau
  cho cùng khái niệm giữa 2 màn.
- LGD (Tỷ lệ tổn thất khi vỡ nợ) từ `fn-cfo-102` feed Tổn thất kỳ vọng (EL) `#262` hiển thị ở màn này
  (tab headroom hoặc panel Merton) — không tự đặt số LGD riêng.

---

*Cập nhật khi phát hiện bug mới — thêm Case + TM tương ứng.*

---

## Kiến thức cần trước khi phát triển BE thật

- **API contract:** `GET /analytics/matrix?metrics=ZScore,X1,...`, `GET /explain?kpiCode=ZScore&periodId=` — cần chuẩn hoá cách trả về gauge + bảng thành phần X1-X5 theo bộ trọng số đang chọn (`#256` vs `#236`).
- **Công thức tài chính cần xác nhận:** ngưỡng vùng Z-Score cho DN Việt Nam (SPEC hiện dùng ngưỡng chuẩn Altman Z″ An toàn≥2,9/Cảnh báo 1,1–2,9/Nguy hiểm<1,1 — cần BA VN sign-off riêng nếu có ngưỡng khác); Merton/KMV proxy dùng độ lệch chuẩn CF HĐKD thay biến động vốn hoá thị trường (do DN chưa niêm yết) — cần thẩm định phương pháp luận proxy này với chuyên gia rủi ro tín dụng; hệ số hiệu chỉnh theo beta ngành cho MertonDD/MertonPD.
- **Nguồn dữ liệu thật:** spine kỳ 12Q của màn này kéo dài từ 2023-Q3, sớm hơn spine chung DATA (2024-Q1) — cần mở rộng lịch sử BCTC thật nếu muốn dải đủ 12 quý; LGD (tỷ lệ tổn thất khi vỡ nợ) hiện là giả định benchmark ngành, cần số liệu thật hoặc thỏa thuận với NH.
- **Ngưỡng/cấu hình pháp lý:** VB-14 (Luật Phá sản 2014, Điều 4/87) — ngưỡng kích hoạt "nợ quá hạn >3 tháng" cho Lớp cảnh báo 2 cần xác nhận đúng số ngày pháp lý hiện hành; ngưỡng Covenant (ICR≥3,0/Nợ-EBITDA≤3,5/DSCR≥1,25) là số mock, cần lấy từ hợp đồng vay thật qua SET-CFO-02.
