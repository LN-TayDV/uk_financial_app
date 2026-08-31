# business-analysis — fn-apar-001 (MAIN-APAR-01 — Phân tích Phải thu & Tuổi nợ)

> Bổ sung [workflow.md](./workflow.md). BA + Coder đọc khi phân tích task.
> SPEC nguồn: [`fn-screen/spa/MAIN-APAR-01/SPEC.md`](../../../../../../skills/fn-screen/spa/MAIN-APAR-01/SPEC.md)
> **Ma trận test thao tác:** [test-matrix.md](./test-matrix.md)

---

## 1. Tổng quan nghiệp vụ

### 1.1 Màn hình làm gì

Phân tích WC phải thu: aging snapshot theo 5 bucket chuẩn (days past due) + DSO 24 tháng bảng+line —
insight quyết định cho CFO, không nhắc nợ ops.

Là **CFO**, tôi muốn **xem tuổi nợ theo bucket chuẩn và xu hướng DSO 24 tháng**, để **đánh giá chất
lượng thu và rủi ro tín dụng khách hàng**.

Loại màn: **Main** · Persona chính: CFO, KTT, GD · Priority MVP: P0 · Độ chín SPEC: A

### 1.2 Luồng end-to-end (Phase 0 — mock, chưa BE)

```
Mở màn → apar001.a.vm.ts nạp mock AR y hệt fn-data-004 (AR_INVOICES hợp lệ, loại INV-AR-2026-115 lỗi)
       → tính dpd/bucket theo cùng công thức max(0, asOf−Hạn) + map §5.1
       → user thao tác theo bảng "Hành động" (§2.3) → xử lý client-side, KHÔNG gọi API thật
       → điều hướng sang DATA-04 (đã bootstrap thật) / CF-02 (đã bootstrap thật)
(Chưa có bước Save/API thật — toàn bộ FE-only, domain APAR là new-logic)
```

---

## 2. Phân tích theo Field/Control

### 2.1 Field/control chính (nguồn: SPEC §5)

| Mã field | Nhãn VN | Kiểu | BB | Nguồn/Ghi chú |
|---|---|---|---|---|
| asOf | Ngày snapshot | Date | ✓ | `2026-06-30`, khớp `fn-data-004` |
| TongPhaiThu | Tổng phải thu | Tiền | | Σ còn nợ hợp lệ = **50.000.000.000₫** — khớp `data004.a.vm.ts` `AR_INVOICES` (loại dòng lỗi `INV-AR-2026-115`) |
| TyLeNoXau | Tỷ lệ quá hạn | % | | Σ PD*/Tổng — tính live |
| DSO | Kỳ thu tiền BQ | Ngày | | `#17`. Kỳ hiện tại = **52 ngày** — khớp giá trị đã dùng ở `fn-cfo-007` (`cfo007.a.vm.ts` metric `dso`, ghi chú "nguồn deep-link MAIN-APAR-01 chưa bootstrap"), nay đóng vòng lặp canonical |
| CCC | Chu kỳ tiền mặt | Ngày | | `#97` = DSO+DIO−DPO — **hiển thị "N/A"**, DIO chưa tồn tại trong hệ thống (gap toàn hệ thống, xem AGENT.md) |
| TuKy/DenKy | Dải DSO | Period | ✓ | 24 tháng, `2024-07`→`2026-06` |
| AnalysisMode | Mode | Enum | ✓ | RANGE |
| days_past_due | Quá hạn (ngày) | Số | | max(0, asOf−Hạn); tính động, không hard-code |
| bucket_id | Bucket | Enum | | CURRENT/PD1_30/PD31_60/PD61_90/PD90P |
| PhanTramHanMuc | % hạn mức | % | | Kế thừa `fn-apar-101` (SET-APAR-01) |

### 2.2 Số liệu AR chi tiết tái dùng từ `fn-data-004` (BA §10 — KHÔNG tính lại độc lập)

| Mã HĐ | Đối tác | Hạn TT | Còn nợ | dpd (asOf 2026-06-30) | Bucket |
|---|---|---|---|---|---|
| INV-AR-2026-101 | Cty CP ABC | 2026-06-14 | 20.000.000.000 | 16 | PD1_30 |
| INV-AR-2026-102 | Cty TNHH XYZ | 2026-07-01 | 15.000.000.000 | 0 | CURRENT |
| INV-AR-2026-088 | Cty CP Đại Nam | 2026-04-19 | 8.000.000.000 | 72 | PD61_90 |
| INV-AR-2026-075 | Cty TNHH Miền Đông | 2026-03-11 | 5.000.000.000 | 111 | PD90P |
| INV-AR-2026-110 | Cty CP Sao Mai | 2026-06-25 | 2.000.000.000 | 5 | PD1_30 |

Tổng 5 bucket: CURRENT 15 tỷ · PD1_30 22 tỷ (20+2) · PD31_60 0 · PD61_90 8 tỷ · PD90P 5 tỷ = **50 tỷ**
(khớp `TongPhaiThu`, ±0₫). Dòng lỗi validate `INV-AR-2026-115` (`data004.a.vm.ts`) **không** đưa vào
APAR-01 — APAR chỉ phân tích công nợ đã publish hợp lệ.

### 2.3 Quy tắc & validation (nguồn: SPEC §8 — áp dụng client-side khi mock)

1. `dpd = asOf − HanThanhToan`; map bucket theo bảng cutoffs cố định (§5.1 SPEC).
2. Σ 5 bucket = `TongPhaiThu` (±1₫) — đã verify ở §2.2 trên, khớp đúng ±0₫.
3. Vượt hạn mức `fn-apar-101` (≥ `CanhBaoDatPhanTram`) → hàng đỏ.
4. DSO tooltip `#17`.
5. Đã bỏ: gửi nhắc nợ, ghi nhận thu KT.
6. Cutoffs bucket cố định MVP (không cấu hình UI).

### 2.4 Hành động (nguồn: SPEC §7)

| Nút | Kết quả | Quyền |
|---|---|---|
| Xuất Excel | Aging + cột bucket (client-side CSV mock) | CFO, KTT |
| Lọc quá hạn | Chip = 4 bucket PD* | CFO |
| Chip bucket | Filter 1 bucket | CFO |
| Mở nguồn dữ liệu | → `fn-data-004` (đã bootstrap thật, `navigateToScreenId('DATA004_A')`) | KTT |
| ? DSO | UI-EXPLAIN `#17` (dialog info) | Xem |
| → CF-02 thu | → `fn-cf-002` (đã bootstrap thật, `navigateToScreenId('CF002_A')`) | CFO |

### 2.5 API dự kiến (nguồn: SPEC §9 — KHÔNG được tạo ở Phase 2, chỉ tham chiếu đặt tên method VM)

| Method | Resource |
|---|---|
| GET | /apar/ar/aging?asOf=&bucket= |
| GET | /analytics/series?series_id=apar.dso&from=&to= |
| GET | /analytics/matrix?metrics=DSO&grain=M&... |

### 2.6 Empty/Error/Stale (nguồn: SPEC §10)

| State | Copy VN |
|---|---|
| Chưa AR | "Chưa nạp phải thu mở. [Nguồn dữ liệu]" |
| Stale snapshot | Badge Stale |
| Σ lệch | "Tổng bucket không khớp tổng phải thu — kiểm tra import." |

---

## 3. FE vs BE validation gap

**N/A — BE chưa tồn tại**, validation hiện chỉ ở FE theo SPEC.md §8.

---

## 4. Rủi ro Entity

**N/A — chưa có entity thật**, xem [risk-matrix.md](./risk-matrix.md).

---

## 5. Checklist Coder

- [ ] Đọc SPEC.md §5 trước khi đặt tên field trong VM
- [ ] workflow-coder-map 🔒 (không tạo BE)
- [ ] test-matrix TM theo BA §9
- [ ] **Không tạo API/entity mới — chỉ Vue hoá UI với mock data**
- [ ] AR phải khớp `data004.a.vm.ts` — không tự bịa số khác
- [ ] DSO kỳ hiện tại = 52 ngày (khớp `cfo007.a.vm.ts`)
- [ ] CCC = "N/A" (không bịa DIO)
- [ ] Tái dùng component `nts-*`/layout `app-*` theo catalog, không tạo mới
- [ ] Chỉ `.css`, KHÔNG `.scss`; không tự tạo `*.prod-entry.ts`
- [ ] Golden pattern `view/data/004/a/` hoặc `view/cfo/007/a/`

---

## 6. Case regression theo loại thay đổi

| Sửa ở | Test bắt buộc | TM (test-matrix §3) |
|-------|---------------|----------------------|
| Đổi field/layout chính | TM-01-*, TM-02-01 | render + filter/chip |
| Đổi copy empty state | TM-07-01 | copy đúng SPEC §10 |
| Đổi logic bucket/dpd | TM-05-01 | Σ bucket khớp tổng |

---

## 7. Ma trận test theo thao tác

> **File đầy đủ:** [test-matrix.md](./test-matrix.md)

| OP | Thao tác | Bug dự đoán chính | TM đại diện |
|----|----------|---------------------|-------------|
| OP-01 | Load màn | Thiếu field/tab / sai giá trị mock | TM-01-01 |
| OP-02 | Chip bucket / Lọc quá hạn | Không filter đúng | TM-02-01 |
| OP-05 | Xuất Excel / mở DATA-04 / CF-02 | Điều hướng sai / thiếu field | TM-05-01 |
| OP-07 | Empty state | Copy/link sai | TM-07-01 |

**BA §9:** repro → OP → TM regression từ test-matrix §3.

---

## 8. UAT tối thiểu (nguồn SPEC §11)

| ID | Given | When | Then |
|---|---|---|---|
| UAT-APAR01-01 | AR open + 24M history | Mở | Aging 5 bucket + DSO bảng/chart |
| UAT-APAR01-02 | KH vượt HM (ABC 80%, Đại Nam 94%, Miền Đông 83% — xem `fn-apar-101`) | Grid | Ô đỏ |
| UAT-APAR01-03 | ? DSO | Explain | `#17` lineage |
| UAT-APAR01-04 | Σ bucket | Validate | Khớp tổng ±1₫ (đã verify 50 tỷ) |
| UAT-APAR01-05 | HĐ INV-AR-2026-088 dpd=72 | Map | Badge `61–90` |
| UAT-APAR01-06 | Chip `>90` | Lọc | Chỉ dòng PD90P (INV-AR-2026-075) |

---

## 9. Điểm mơ hồ trong SPEC.md (review khi BA)

- SPEC §5 ghi CCC "#97 strip" nhưng DIO chưa tồn tại toàn hệ thống → quyết định hiển thị "N/A" thay vì
  bịa DIO (xem AGENT.md "Giới hạn cứng"). Ghi rõ TODO BE khi module tồn kho bootstrap.
- Peer IND trên chart (SPEC §12 mục 1) — Out P1, ngoài phạm vi hiện tại.
- Cutoffs bucket cố định MVP — không cho sửa qua UI (SPEC §12 mục 2, Out P2).

---

## 10. Ghi chú độ đủ dữ liệu (mock)

AR dùng đúng 5 hoá đơn hợp lệ của `fn-data-004` (đã có ≥2 bucket khác CURRENT: PD1_30/PD61_90/PD90P —
đủ ý nghĩa cho UAT aging). DSO 24 tháng là chuỗi tự thiết kế (không có nguồn canonical khác ngoài kỳ
hiện tại 52 ngày khớp `fn-cfo-007`), tăng dần từ 40,0 (2024-07) → 52,0 (2026-06) — phản ánh chất lượng
thu xấu đi dần, nhất quán với tỷ lệ quá hạn cao (35/50 tỷ = 70%) quan sát được ở snapshot asOf.

---

## Kiến thức cần trước khi phát triển BE thật

- Cần dựng thật `GET /apar/ar/aging?asOf=` (context BE cho AR/AP hiện chưa tồn tại module riêng,
  khác với `ffr` cashflow cũ) — quyết định dùng lại context `ffr` hay tạo context DDD mới cho AR/AP.
- Cần **API đọc chéo module** thật cho hạn mức tín dụng (`GET /settings/apar/credit-limits`, nguồn
  `fn-apar-101`) — hiện FE chỉ đọc mock cùng file, chưa có hợp đồng cross-module read.
- CCC (#97) hiển thị "N/A" vì **DIO chưa tồn tại ở bất kỳ màn nào trong hệ thống** — đây là gap toàn
  hệ thống (không riêng APAR), cần quyết định module nào sở hữu tồn kho/DIO trước khi hoàn thiện CCC.
- API export Excel dạng Blob response thật (hiện chỉ giả lập phía FE).
- Quyết định bucket cutoffs aging (hiện cố định MVP, không cho sửa qua UI) có chuyển thành cấu hình
  được ở `fn-apar-101` trong tương lai hay giữ cố định vĩnh viễn.

---

*Cập nhật khi phát hiện bug mới — thêm Case + TM tương ứng.*
