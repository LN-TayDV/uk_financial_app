# business-analysis — fn-apar-003 (MAIN-APAR-03 — Phân tích Hàng tồn kho)

> Bổ sung [workflow.md](./workflow.md). BA + Coder đọc khi phân tích task.
> **Nguồn:** không có SPEC.md mock SPA gốc (màn mới, không thuộc bộ ~46 màn mock ban đầu) — nguồn là
> [`docs/excel-analysis/06-aggregate-roots.md`](../../../../../../docs/excel-analysis/06-aggregate-roots.md) §2 (`WorkingCapital`),
> [`07-kpi-registry.md`](../../../../../../docs/excel-analysis/07-kpi-registry.md), [`10-ui-gap-analysis.md`](../../../../../../docs/excel-analysis/10-ui-gap-analysis.md)
> MISSING row, và pattern thật của `fn-apar-001`/`fn-apar-002` (sibling screens).
> **Ma trận test thao tác:** [test-matrix.md](./test-matrix.md)

---

## 1. Tổng quan nghiệp vụ

### 1.1 Màn hình làm gì

Phân tích WC tồn kho: số dư tồn kho theo kỳ + vòng quay + DIO (Days Inventory Outstanding) + xu hướng
8 quý — insight quyết định cho CFO, hoàn thiện bộ ba AR/AP/Inventory mà hệ thống hiện chỉ có 2/3
(`fn-apar-001` AR, `fn-apar-002` AP). Đóng gap CCC ở `fn-apar-001` (hiện hiển thị "N/A" vì thiếu DIO).

Là **CFO**, tôi muốn **xem số dư tồn kho, vòng quay và DIO theo xu hướng 8 quý**, để **đánh giá tồn
kho đang hút hay giải phóng tiền, và hoàn thiện được Chu kỳ tiền mặt (CCC) toàn công ty**.

Loại màn: **Main** · Persona chính: CFO, KTT, GD · Priority MVP: P1 (đóng gap hệ thống, không phải P0
gốc vì không nằm trong bộ SPEC mock ban đầu) · Độ chín thiết kế: **B** (tự thiết kế từ Excel + pattern
AR/AP thật, chưa qua vòng review SPA mock như 001/002)

### 1.2 Luồng end-to-end (Phase 0 — mock, chưa BE)

```
Mở màn → apar003.a.vm.ts nạp mock Tồn kho + GVHB, 2 kỳ THẬT khớp fn-data-002
         (2026-Q1: 38 tỷ / GVHB 199,5 tỷ; 2026-Q2: 40 tỷ / GVHB 210 tỷ) + 6 kỳ lịch sử minh hoạ
         (2024-Q3 → 2025-Q4, tự thiết kế vì data002 chỉ có 2 kỳ canonical — xem §10)
       → tính Turnover = GVHB/AvgTonKho, DIO = AvgTonKho/GVHB×91 (quy ước: dùng đúng số ngày trong quý,
         KHÔNG annualize ×4 — xem §2.3 quy tắc 1 để biết lý do)
       → user thao tác theo bảng "Hành động" (§2.4) → xử lý client-side, KHÔNG gọi API thật
       → điều hướng sang DATA-02 (đã bootstrap thật) / APAR-01 (đã bootstrap thật, xem CCC đã đóng vòng)
(Chưa có bước Save/API thật — toàn bộ FE-only, domain APAR là new-logic)
```

### 1.3 Phạm vi cross-screen (⚠️ khác `fn-apar-001`/`002` — không phải "chỉ 1 màn")

Task này **sửa 3 file đã tồn tại**, không chỉ tạo màn mới — đã xác nhận với user trước khi viết BA:

| File | Thay đổi | Lý do |
|---|---|---|
| `view/data/002/a/data002.a.vm.ts` | Thêm `TON_KHO`, `GVHB` vào `PERIOD_VALUES` (15→17 field flat union) | Tồn kho/GVHB đã có trong `B01_BREAKDOWN`/`B02_ROWS` (dạng label/value tự do) nhưng chưa vào flat union — cần để APAR-03 và các pack khác đọc field ổn định theo `code` thay vì parse label string |
| `view/data/102/a/data102.a.vm.ts` | Thêm 2 dòng mapping `TON_KHO`/`GVHB` vào `Data102MapRow[]`, `batBuocPack: ['WC-Inventory']` | Đồng bộ với cách AR/AP/WC đã được mapping — nếu không thêm, APAR-03 là field "mồ côi" không có dòng mapping như mọi field khác |
| `view/apar/001/a/apar001.a.vm.ts` | Sửa `vm.ccc`/`vm.cccHint`: tính thật `DSO+DIO−DPO` thay vì hard-code "N/A" | User đã xác nhận đóng gap CCC trong cùng task này — cần DIO của APAR-03 (đọc qua `data002` flat field mới, KHÔNG import chéo VM giữa 2 screen — theo đúng pattern hiện tại "mỗi VM tự mock, khớp số bằng tay") |

**KHÔNG đụng:** `data004.a.vm.ts` (AR/AP invoice detail — không liên quan tồn kho), `apar002.a.vm.ts`
(AP — không cần sửa để đóng CCC, DPO đã có sẵn).

---

## 2. Phân tích theo Field/Control

### 2.1 Field/control chính

| Mã field | Nhãn VN | Kiểu | BB | Nguồn/Ghi chú |
|---|---|---|---|---|
| asOf | Kỳ phân tích | Period (Quý) | ✓ | `2026-Q2`, khớp `fn-data-002` |
| TonKhoHienTai | Tồn kho hiện tại | Tiền | | = **40.000.000.000₫** — khớp `data002.a.vm.ts` B01 dòng "Hàng tồn kho" kỳ `2026-Q2` |
| VongQuayTonKho | Vòng quay tồn kho | Lần/quý | | = GVHB / Tồn kho BQ = **5,38 lần/quý** — tính mới (không tồn tại canonical trước đó) |
| DIO | Số ngày tồn kho BQ (DIO) | Ngày | | = Tồn kho BQ / GVHB × 91 = **16,9 ngày** — công thức mới thiết kế (không có canonical, kể cả trong Excel nguồn — xem `07-kpi-registry.md` "Cross-cutting metric NOT found") |
| DeltaTonKhoQoQ | Δ Tồn kho QoQ | Tiền + % | | = 40−38 = **+2 tỷ (+5,3%)** so kỳ trước |
| TuKy/DenKy | Dải xu hướng | Period | ✓ | 8 quý, `2024-Q3`→`2026-Q2` |
| GVHB | Giá vốn hàng bán (kỳ) | Tiền | | Nguồn `data002.a.vm.ts` B02 "Giá vốn hàng bán" — hiển thị trong bảng, không phải KPI card riêng |

### 2.2 Số liệu tồn kho chi tiết (2 kỳ THẬT khớp `fn-data-002`, 6 kỳ MINH HOẠ — KHÔNG bịa số thật)

| Kỳ | Tồn kho | GVHB | Tồn kho BQ | Vòng quay | DIO | Δ QoQ | Nguồn |
|---|---:|---:|---:|---:|---:|---:|---|
| 2024-Q3 | 30,0 tỷ | 165,0 tỷ | 30,0 tỷ | 5,50x | 16,5 ngày | — | Minh hoạ |
| 2024-Q4 | 32,0 tỷ | 172,0 tỷ | 31,0 tỷ | 5,55x | 16,4 ngày | +6,7% | Minh hoạ |
| 2025-Q1 | 33,0 tỷ | 178,0 tỷ | 32,5 tỷ | 5,48x | 16,6 ngày | +3,1% | Minh hoạ |
| 2025-Q2 | 35,0 tỷ | 185,0 tỷ | 34,0 tỷ | 5,44x | 16,7 ngày | +6,1% | Minh hoạ |
| 2025-Q3 | 36,0 tỷ | 190,0 tỷ | 35,5 tỷ | 5,35x | 17,0 ngày | +2,9% | Minh hoạ |
| 2025-Q4 | 37,0 tỷ | 195,0 tỷ | 36,5 tỷ | 5,34x | 17,0 ngày | +2,8% | Minh hoạ |
| **2026-Q1** | **38,0 tỷ** | **199,5 tỷ** | 37,5 tỷ | 5,32x | 17,1 ngày | +2,7% | **THẬT — `data002.a.vm.ts`** |
| **2026-Q2** | **40,0 tỷ** | **210,0 tỷ** | 39,0 tỷ | 5,38x | **16,9 ngày** | +5,3% | **THẬT — `data002.a.vm.ts`** |

**Quy ước ngày/quý = 91** (không annualize ×4 vì `data002` chỉ cho GVHB theo quý, không có TTM/năm —
annualize sẽ giả định mùa vụ phẳng, một giả định không có bằng chứng; xem §2.3 quy tắc 1 và §9).

### 2.3 Quy tắc & validation (tự thiết kế — không có SPEC.md để đối chiếu)

1. **DIO = Tồn kho bình quân 2 điểm / GVHB kỳ × 91 ngày** (91 = số ngày/quý, KHÔNG annualize ×4).
   Kỳ đầu tiên (2024-Q3) không có kỳ trước → dùng tồn kho cuối kỳ thay tồn kho bình quân.
2. **Vòng quay tồn kho = GVHB kỳ / Tồn kho bình quân** — đơn vị "lần/quý", không phải "lần/năm".
3. Δ QoQ = (Tồn kho kỳ này − kỳ trước) / kỳ trước — hiển thị cả số tuyệt đối và %.
4. 2 kỳ `2026-Q1`/`2026-Q2` **bắt buộc khớp `data002.a.vm.ts` sau khi thêm field `TON_KHO`/`GVHB`**
   (±0₫) — đây là ràng buộc cứng giống cách `apar001` khớp `data004`.
5. Đã bỏ: không có khái niệm "quá hạn"/"bucket" cho tồn kho (khác AR/AP) — tồn kho không có ngày đến
   hạn, chỉ có số dư + vòng quay theo kỳ.

### 2.4 Hành động

| Nút | Kết quả | Quyền |
|---|---|---|
| Xuất Excel | Bảng xu hướng 8 quý (client-side CSV mock) | CFO, KTT |
| Mở nguồn dữ liệu | → `fn-data-002` (đã bootstrap thật, `navigateToScreenId('DATA002_A')`) | KTT |
| ? DIO | UI-EXPLAIN công thức DIO (dialog info, ghi rõ "công thức tự thiết kế, không có canonical ngành") | Xem |
| → Xem CCC ở APAR-01 | → `fn-apar-001` (đã bootstrap thật, `navigateToScreenId('APAR001_A')`) — nhấn mạnh CCC đã đóng vòng nhờ màn này | CFO |

### 2.5 API dự kiến (KHÔNG được tạo ở Phase 2, chỉ tham chiếu đặt tên method VM)

| Method | Resource |
|---|---|
| GET | /apar/inventory/analysis?asOf= |
| GET | /analytics/series?series_id=apar.dio&from=&to= |

### 2.6 Empty/Error/Stale

| State | Copy VN |
|---|---|
| Chưa có tồn kho | "Chưa nạp tồn kho. [Nguồn dữ liệu]" |
| Stale snapshot | Badge Stale |
| GVHB = 0 (chia 0) | Ẩn Vòng quay/DIO, hiện "—" thay vì lỗi/Infinity |

---

## 3. FE vs BE validation gap

**N/A — BE chưa tồn tại**, validation chỉ ở FE theo §2.3 trên (tự thiết kế, không có SPEC.md để đối chiếu).

---

## 4. Rủi ro Entity

Xem [risk-matrix.md](./risk-matrix.md) — đặc biệt chú ý risk cross-screen (§1.3 trên) vì đây là điểm
khác biệt lớn nhất so với `fn-apar-001`/`002` (vốn chỉ đọc `data004`, không sửa nó).

---

## 5. Checklist Coder

- [ ] Đọc §1.3 (phạm vi cross-screen) trước khi bắt đầu — **3 file phải sửa, không phải 1**
- [ ] workflow-coder-map 🔒 (không tạo BE)
- [ ] test-matrix TM theo BA §9 dưới
- [ ] **Không tạo API/entity mới — chỉ Vue hoá UI với mock data**
- [ ] Tồn kho/GVHB 2 kỳ thật phải khớp `data002.a.vm.ts` sau khi thêm field — không tự bịa số khác
- [ ] `data102.a.vm.ts` phải có dòng mapping `TON_KHO`/`GVHB` tương ứng
- [ ] `apar001.a.vm.ts` CCC phải tính thật = DSO+DIO−DPO = 52+16,9−36 = **32,9 ngày** (không còn "N/A")
- [ ] Tái dùng component `nts-*`/layout `app-*` theo catalog, không tạo mới
- [ ] Chỉ `.css`, KHÔNG `.scss`; không tự tạo `*.prod-entry.ts`
- [ ] Golden pattern `view/apar/001/a/` hoặc `view/apar/002/a/` (gần nhất, cùng module)

---

## 6. Case regression theo loại thay đổi

| Sửa ở | Test bắt buộc | TM (test-matrix §3) |
|-------|---------------|----------------------|
| Đổi field/layout chính | TM-01-*, TM-02-* | render + KPI đúng |
| Đổi `data002.a.vm.ts` flat union | TM-01-02 + **re-test `data002`/`data102` render** (regression ngoài màn này) | render + khớp số |
| Đổi CCC ở `apar001.a.vm.ts` | **re-test `apar001` TM-01-*** (regression ngoài màn này) | CCC hiển thị số thật |
| Đổi copy empty state | TM-07-01 | copy đúng §2.6 |

---

## 7. Ma trận test theo thao tác

> **File đầy đủ:** [test-matrix.md](./test-matrix.md)

| OP | Thao tác | Bug dự đoán chính | TM đại diện |
|----|----------|---------------------|-------------|
| OP-01 | Load màn | Thiếu field / sai giá trị mock | TM-01-01 |
| OP-02 | Xem bảng xu hướng 8 quý | Turnover/DIO tính sai công thức | TM-02-01 |
| OP-05 | Xuất Excel / mở DATA-02 / APAR-01 | Điều hướng sai / thiếu field | TM-05-01 |
| OP-06 | Regression `data002`/`data102`/`apar001` sau khi sửa | Số liệu 2 màn khác lệch nhau | TM-06-01 |
| OP-07 | Empty state / GVHB=0 | Copy/chia-0 sai | TM-07-01 |

**BA §9 (dưới, tương đương "§9 Điểm mơ hồ"):** repro → OP → TM regression từ test-matrix §3.

---

## 8. UAT tối thiểu (tự thiết kế — không có SPEC §11 để tham chiếu)

| ID | Given | When | Then |
|---|---|---|---|
| UAT-APAR03-01 | Tồn kho 2 kỳ thật + 6 kỳ minh hoạ | Mở màn | KPI strip + bảng 8 quý hiển thị đủ |
| UAT-APAR03-02 | Kỳ `2026-Q2` | Xem KPI | Tồn kho=40 tỷ, Vòng quay=5,38x, DIO=16,9 ngày, Δ QoQ=+5,3% |
| UAT-APAR03-03 | `? DIO` | Explain | Dialog ghi rõ công thức + "không có canonical ngành" |
| UAT-APAR03-04 | Sau khi APAR-03 build xong | Mở `fn-apar-001` | CCC hiển thị **32,9 ngày** (không còn "N/A") |
| UAT-APAR03-05 | GVHB kỳ = 0 (edge case thử) | Xem KPI | Vòng quay/DIO hiện "—", không lỗi/Infinity |
| UAT-APAR03-06 | Bấm "→ Xem CCC ở APAR-01" | Điều hướng | Sang đúng `APAR001_A` |

---

## 9. Điểm mơ hồ / quyết định BA cần user xác nhận trước GATE

1. **Công thức DIO hoàn toàn tự thiết kế** — không tồn tại trong Excel nguồn (`07-kpi-registry.md` đã
   xác nhận) lẫn trong codebase hiện tại. Quy ước "91 ngày/quý, không annualize" là lựa chọn BA, không
   phải chuẩn ngành cố định — nếu user muốn dùng chuẩn khác (vd. TTM 365 ngày khi có đủ 4 quý dữ liệu),
   cần nêu rõ trước Coder.
2. **6/8 kỳ trong bảng xu hướng là minh hoạ**, không phải số liệu thật — giống hệt cách `apar001`/`002`
   tự thiết kế chuỗi DSO/DPO 24 tháng khi không có canonical nào khác ngoài kỳ hiện tại. Đã tuân thủ
   luật "không bịa dữ liệu" theo nghĩa: 2 kỳ thật khớp chính xác nguồn, 6 kỳ minh hoạ được **ghi rõ
   nhãn "Minh hoạ"** trong bảng (§2.2), không giả vờ là số liệu thật.
3. **Đơn vị "lần/quý" thay vì "lần/năm"** cho Vòng quay tồn kho — khác quy ước phổ biến (thường theo
   năm) vì nguồn dữ liệu chỉ có theo quý; ghi rõ đơn vị trên UI để tránh hiểu nhầm.
4. **Không có bucket/aging cho tồn kho** — khác hẳn cấu trúc AR/AP (001/002 đều có 5-bucket). Đây là
   khác biệt nghiệp vụ có chủ đích (tồn kho không có "ngày đến hạn"), không phải thiếu sót khi build.

---

## 10. Ghi chú độ đủ dữ liệu (mock)

`data002.a.vm.ts` hiện chỉ có 2 kỳ (`2026-Q1`, `2026-Q2`) — không đủ để vẽ xu hướng nhiều quý một cách
thật. 6 kỳ còn lại trong bảng 8-quý là chuỗi minh hoạ tự thiết kế, tăng dần đều để phản ánh doanh
nghiệp đang tăng trưởng (nhất quán với DT/LNST tăng dần đã thấy ở `data002`), **không phải dự báo**.
Khi `fn-data-006` (nạp lịch sử đa kỳ) mở rộng `data002` lên ≥8 quý thật, bảng này cần thay 6 kỳ minh
hoạ bằng dữ liệu thật — ghi TODO rõ trong code (giống cách `apar001`/`002` đã làm với DSO/DPO).

---

*Cập nhật khi phát hiện bug mới — thêm Case + TM tương ứng.*
