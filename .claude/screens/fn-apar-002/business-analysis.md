# business-analysis — fn-apar-002 (MAIN-APAR-02 — Phân tích Phải trả & Lịch đến hạn)

> Bổ sung [workflow.md](./workflow.md). BA + Coder đọc khi phân tích task.
> SPEC nguồn: [`fn-screen/spa/MAIN-APAR-02/SPEC.md`](../../../../../../skills/fn-screen/spa/MAIN-APAR-02/SPEC.md)
> **Ma trận test thao tác:** [test-matrix.md](./test-matrix.md)

---

## 1. Tổng quan nghiệp vụ

### 1.1 Màn hình làm gì

Insight phải trả: lịch đến hạn 7 ngày, DPO 24 tháng, AP aging 5 bucket chuẩn, tiết kiệm chiết khấu
thanh toán sớm mô phỏng — feed CF-02 chi, **không** tạo lệnh chi.

Là **CFO**, tôi muốn **xem AP đến hạn 7 ngày, cấu nợ AP theo bucket, và DPO theo tháng**, để **lên kế
hoạch thanh toán và tối ưu dòng tiền**.

Loại màn: **Main** · Persona chính: CFO, KTT, GD · Priority MVP: P0 · Độ chín SPEC: A

### 1.2 Luồng end-to-end (Phase 0 — mock, chưa BE)

```
Mở màn → apar002.a.vm.ts nạp mock AP y hệt fn-data-004 (AP_INVOICES, tổng 45 tỷ ₫)
       → tính dpd/bucket theo cùng công thức max(0, asOf−Hạn) + map §5.1 (giống fn-apar-001)
       → tính lịch 7 ngày (đến hạn trong [asOf, asOf+7]) + tiết kiệm CK sớm mô phỏng theo % của fn-apar-101
       → user thao tác theo bảng "Hành động" (§2.4) → xử lý client-side, KHÔNG gọi API thật
       → điều hướng sang DATA-04 (đã bootstrap thật) / CF-02 (đã bootstrap thật, "đưa vào giả định")
(Chưa có bước Save/API thật — toàn bộ FE-only, domain APAR là new-logic)
```

---

## 2. Phân tích theo Field/Control

### 2.1 Field/control chính (nguồn: SPEC §5)

| Mã field | Nhãn VN | Kiểu | BB | Nguồn/Ghi chú |
|---|---|---|---|---|
| asOf | Ngày snapshot | Date | ✓ | `2026-06-30`, khớp `fn-data-004` |
| TongPhaiTra | Tổng phải trả | Tiền | | Σ còn nợ = **45.000.000.000₫** — khớp `data004.a.vm.ts` `AP_INVOICES` |
| DPO | Kỳ trả nợ BQ | Ngày | | `#19`. Không có canonical toàn hệ thống — chuỗi 24M tự thiết kế, kỳ hiện tại minh hoạ 36 ngày (comment rõ trong VM, giống baseline `cfo004.a.vm.ts`) |
| TietKiemCKSom | Tiết kiệm CK sớm | Tiền | | Σ (Còn nợ NCC × %CK sớm NCC) nếu trả sớm toàn bộ — dùng % từ `fn-apar-101` |
| LichTuan | Lịch tuần (đến hạn 7 ngày) | Grid | | Invoice AP có hạn TT ∈ [asOf, asOf+7 ngày] |
| TuKy/DenKy | Dải DPO | Period | ✓ | 24 tháng, `2024-07`→`2026-06` |
| days_past_due | Quá hạn (ngày) | Số | | Giống `fn-apar-001` |
| bucket_id | Bucket AP | Enum | | Cùng SSOT §G3/APAR-01 §5.1 |
| NCC grid | Đối tác, HĐ, hạn… | Grid | | Khớp `data004.a.vm.ts` `AP_INVOICES` |

### 2.2 Số liệu AP chi tiết tái dùng từ `fn-data-004` (BA §10 — KHÔNG tính lại độc lập)

| Mã HĐ | Đối tác (NCC) | Hạn TT | Còn nợ | dpd (asOf 2026-06-30) | Bucket |
|---|---|---|---|---|---|
| INV-AP-2026-201 | NCC Vật tư Miền Bắc | 2026-07-05 | 18.000.000.000 | 0 | CURRENT (đến hạn trong 7 ngày → Lịch tuần) |
| INV-AP-2026-188 | NCC Thép Miền Trung | 2026-05-31 | 12.000.000.000 | 30 | PD1_30 |
| INV-AP-2026-165 | NCC Bao bì ABC | 2026-04-14 | 9.000.000.000 | 77 | PD61_90 |
| INV-AP-2026-140 | NCC Vận tải Miền Nam | 2026-03-02 | 6.000.000.000 | 120 | PD90P |

Tổng 5 bucket: CURRENT 18 tỷ · PD1_30 12 tỷ · PD31_60 0 · PD61_90 9 tỷ · PD90P 6 tỷ = **45 tỷ**
(khớp `TongPhaiTra`, ±0₫).

**Lịch 7 ngày (asOf 2026-06-30 → 2026-07-07):** chỉ `INV-AP-2026-201` (hạn 2026-07-05) rơi vào cửa sổ
→ "Đến hạn 7 ngày" = **18.000.000.000₫**.

### 2.3 Tiết kiệm CK sớm mô phỏng (dùng % từ `fn-apar-101`, Coder chọn minh hoạ — ghi rõ trong code)

| NCC | Còn nợ | %CK sớm (SET-APAR-01) | Tiết kiệm nếu trả sớm |
|---|---|---|---|
| NCC Vật tư Miền Bắc | 18.000.000.000 | 2,0% | 360.000.000 |
| NCC Thép Miền Trung | 12.000.000.000 | 1,5% | 180.000.000 |
| NCC Bao bì ABC | 9.000.000.000 | 1,0% | 90.000.000 |
| NCC Vận tải Miền Nam | 6.000.000.000 | 0,0% | 0 |

**Tổng tiết kiệm CK sớm (toàn bộ AP mở, mô phỏng) = 630.000.000₫.**

### 2.4 Quy tắc & validation (nguồn: SPEC §8)

1. Không tạo lệnh chi/đề xuất EXP.
2. Tiết kiệm CK = mô phỏng nếu trả trước (% từ `fn-apar-101`).
3. Mode RANGE 24M; snapshot lịch tuần asOf.
4. Aging AP: cùng công thức dpd + 5 bucket như APAR-01; Σ = `TongPhaiTra` (±1₫) — đã verify ở §2.2.

### 2.5 Hành động (nguồn: SPEC §7)

| Nút | Kết quả | Quyền |
|---|---|---|
| Xuất lịch thanh toán | Excel/CSV client-side (mock) | CFO |
| Đưa vào giả định CF-02 | `navigateToScreenId('CF002_A')` (đã bootstrap thật) | CFO |
| Chip bucket | Lọc aging AP | CFO |
| ? DPO | UI-EXPLAIN (dialog info) | Xem |
| Mở DATA | `navigateToScreenId('DATA004_A')` (đã bootstrap thật) | KTT |

### 2.6 API dự kiến (nguồn: SPEC §9 — KHÔNG được tạo ở Phase 2)

| Method | Resource |
|---|---|
| GET | /apar/ap/schedule?asOf=&week= |
| GET | /apar/ap/aging?asOf=&bucket= |
| GET | /analytics/series?series_id=apar.dpo&... |
| POST | /apar/ap/feed-cf-forecast |

### 2.7 Empty/Error/Stale (nguồn: SPEC §10)

| State | Copy VN |
|---|---|
| Chưa AP | "Chưa nạp phải trả mở." |
| Tuần không có HĐ | "Không có khoản đến hạn tuần này." |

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
- [ ] AP phải khớp `data004.a.vm.ts` — không tự bịa số khác
- [ ] %CK sớm dùng đúng bảng từ `fn-apar-101` (2,0%/1,5%/1,0%/0,0%)
- [ ] Tái dùng component `nts-*`/layout `app-*` theo catalog, không tạo mới
- [ ] Chỉ `.css`, KHÔNG `.scss`; không tự tạo `*.prod-entry.ts`
- [ ] Golden pattern `view/data/004/a/` hoặc `view/cfo/001/a/`

---

## 6. Case regression theo loại thay đổi

| Sửa ở | Test bắt buộc | TM (test-matrix §3) |
|-------|---------------|----------------------|
| Đổi field/layout chính | TM-01-*, TM-02-01 | render + filter/chip |
| Đổi copy empty state | TM-07-01 | copy đúng SPEC §10 |
| Đổi logic bucket/dpd/lịch tuần | TM-05-01 | Σ bucket khớp tổng, lịch 7N đúng |

---

## 7. Ma trận test theo thao tác

> **File đầy đủ:** [test-matrix.md](./test-matrix.md)

| OP | Thao tác | Bug dự đoán chính | TM đại diện |
|----|----------|---------------------|-------------|
| OP-01 | Load màn | Thiếu field/tab / sai giá trị mock | TM-01-01 |
| OP-02 | Chip bucket AP | Không filter đúng | TM-02-01 |
| OP-05 | Xuất lịch / Đưa vào CF-02 / Mở DATA | Điều hướng sai / thiếu field | TM-05-01 |
| OP-07 | Empty state | Copy/link sai | TM-07-01 |

---

## 8. UAT tối thiểu (nguồn SPEC §11)

| ID | Given | When | Then |
|---|---|---|---|
| UAT-APAR02-01 | AP + 24M | Mở | DPO bảng + chart 5 bucket |
| UAT-APAR02-02 | Đưa vào CF-02 | Bấm | Điều hướng `CF002_A` thật |
| UAT-APAR02-03 | CK sớm (2%/1,5%/1%/0%) | Hiển thị | Tiết kiệm mô phỏng = 630 triệu ₫ |
| UAT-APAR02-04 | Xuất lịch | CSV | Có NCC + hạn |
| UAT-APAR02-05 | Σ AP aging | Validate | = 45 tỷ ₫ ±1₫ |

---

## 9. Điểm mơ hồ trong SPEC.md (review khi BA)

- SPEC §12 mục 2 (SPA mock cũ) ghi tổng AP aging = 19,68 tỷ ₫ — task hiện tại chỉ định rõ dùng số
  thật của `fn-data-004` (45 tỷ ₫) thay vì số độc lập của SPA mock. Đã ghi rõ trong AGENT.md "Đối chiếu
  SPA gốc".
- UX confirm "Đưa vào giả định CF-02" (SPEC §12 mục 1, P1) — dùng `getDialogService().confirm()` đơn
  giản, không thêm flow riêng ngoài phạm vi FE-only hiện tại.

---

## 10. Ghi chú độ đủ dữ liệu (mock)

AP dùng đúng 4 hoá đơn của `fn-data-004` (đủ 4/5 bucket: CURRENT/PD1_30/PD61_90/PD90P — đủ ý nghĩa cho
UAT aging AP). DPO 24 tháng là chuỗi tự thiết kế minh hoạ (không có canonical khác), tăng nhẹ từ 30,0
(2024-07) → 36,0 (2026-06) ngày — phản ánh công ty giãn kỳ trả chậm hơn (tích cực cho dòng tiền, CFO
theo dõi để không vượt ngưỡng quan hệ NCC).

---

## Kiến thức cần trước khi phát triển BE thật

- Cần dựng thật `GET /apar/ap/aging?asOf=` — cùng câu hỏi context DDD như `fn-apar-001` (dùng lại
  `ffr` hay context AR/AP riêng), nên quyết định chung cho cả 2 màn Main để tránh lệch kiến trúc.
- Cần API đọc chéo module thật cho hạn mức/%CK sớm (`GET /settings/apar/credit-limits`, nguồn
  `fn-apar-101`) — giống gap của `fn-apar-001`.
- API export CSV/PDF thật cho lịch đến hạn (hiện chỉ giả lập phía FE).
- Flow "Đưa vào giả định CF-02" (SPEC §12 mục 1) mới chỉ là `confirm()` đơn giản — cần thiết kế thật
  đường ghi dữ liệu (write-back contract) từ APAR sang assumption của `fn-cf-002`, hiện chưa có API
  ghi chéo module nào trong hệ thống làm việc này.

---

*Cập nhật khi phát hiện bug mới — thêm Case + TM tương ứng.*
