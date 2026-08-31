# business-analysis — fn-cfo-010 (MAIN-CFO-10 — CAPEX & Tài sản cố định)

> Bổ sung [workflow.md](./workflow.md). BA + Coder đọc khi phân tích task.
> **Nguồn:** không có SPEC.md mock SPA gốc (màn mới) — nguồn là
> [`docs/excel-analysis/06-aggregate-roots.md`](../../../../../../docs/excel-analysis/06-aggregate-roots.md) §3 (`CapitalAssets`),
> [`08-table-registry.md`](../../../../../../docs/excel-analysis/08-table-registry.md) TBL-09/TBL-10,
> [`09-chart-registry.md`](../../../../../../docs/excel-analysis/09-chart-registry.md) (`CAPEX_CHART`),
> [`10-ui-gap-analysis.md`](../../../../../../docs/excel-analysis/10-ui-gap-analysis.md) MISSING row.
> **Ma trận test thao tác:** [test-matrix.md](./test-matrix.md)

---

## 1. Tổng quan nghiệp vụ

### 1.1 Màn hình làm gì

Phân tích Tài sản cố định: roll-forward Nguyên giá → Hao mòn lũy kế → Net PP&E theo 8 quý (2 kỳ thật
khớp `fn-data-002` + 6 kỳ minh hoạ tự thiết kế), kết nối CAPEX (Cash Flow đầu tư) — Khấu hao (Income
Statement) — Net PP&E (Balance Sheet) thành một bức tranh, thay vì đứng riêng lẻ. Đóng gap thứ 2
(sau Inventory, `fn-apar-003`) trong `docs/excel-analysis/10-ui-gap-analysis.md`.

Là **CFO**, tôi muốn **xem tài sản cố định đang được đầu tư mở rộng hay chỉ duy trì (CAPEX so với
Khấu hao), và tài sản đã khấu hao bao nhiêu phần trăm**, để **đánh giá chiến lược đầu tư dài hạn và
sức khỏe tài sản của công ty**.

Loại màn: **Main** · Persona chính: CFO, GD · Priority MVP: P1 (đóng gap hệ thống) · Độ chín thiết kế:
**C** (tự thiết kế hoàn toàn từ Excel + phải tự tách dữ liệu Gross/Hao mòn từ 1 dòng ròng có sẵn — xem
§1.3, rủi ro cao hơn cả `fn-apar-003`).

### 1.2 Luồng end-to-end (Phase 0 — mock, chưa BE)

```
Mở màn → cfo010.a.vm.ts nạp mock Gross PP&E/Hao mòn lũy kế/CAPEX/Khấu hao 8 quý
         (2026-Q1/Q2: ràng buộc CỨNG — Net PP&E phải khớp chính xác 135/140 tỷ của data002,
          CAPEX phải khớp chính xác 7,5/8,0 tỷ của investing CF trong data002;
          6 kỳ minh hoạ: tự thiết kế, có nhãn rõ)
       → tính Δ Net PP&E, CAPEX/Khấu hao (hệ số tái đầu tư), % đã khấu hao (HaoMon/Gross)
       → user thao tác theo bảng "Hành động" (§2.4) → xử lý client-side, KHÔNG gọi API thật
       → điều hướng sang DATA-02 (đã bootstrap thật) / CFO-04 Tab3 Thuê-vs-Mua (đã bootstrap thật,
         1 chiều — CFO-04 KHÔNG bị sửa, xem §1.3)
(Chưa có bước Save/API thật — toàn bộ FE-only, domain CFO/CAPEX là new-logic)
```

### 1.3 Phạm vi cross-screen + nguồn gốc số liệu (⚠️ đọc kỹ — rủi ro cao hơn `fn-apar-003`)

**Vấn đề cốt lõi:** `data002.a.vm.ts` trước giờ chỉ có **1 dòng TSCĐ ròng** (`TSCĐ (nguyên giá − hao
mòn)` = 140/135 tỷ) và **1 dòng CF đầu tư gộp** (-8/-7,5 tỷ) — không có Nguyên giá, Hao mòn lũy kế,
CAPEX, hay Khấu hao tách riêng ở bất kỳ đâu trong hệ thống. User đã xác nhận chọn **"bản đầy đủ — thiết
kế roll-forward thật"** (không phải bản mỏng chỉ dùng số có sẵn), nghĩa là BA phải **tự tách** số ròng
140/135 tỷ thành Nguyên giá + Hao mòn lũy kế bằng một chuỗi giả định có kiểm chứng toán học, không phải
đọc lại từ nguồn có sẵn (khác hẳn Inventory, nơi TON_KHO/GVHB đã có sẵn nguyên giá trị, chỉ cần expose).

**Cách tách (toàn bộ transparent, ghi rõ INFERRED — xem §2.2 bảng đầy đủ):**

1. **Khấu hao = 3,0 tỷ/quý cố định** trong toàn bộ 8 quý (giả định đường thẳng — straight-line, không
   đổi theo thời gian). *Lưu ý: khác với con số "D&A minh hoạ 3,0 tỷ/**năm**" đã dùng ở
   `fn-cfo-004` Tab2 APV (`DA_NAM` = 3 tỷ/năm) — đây là 3,0 tỷ/**quý** (~12 tỷ/năm), một baseline độc
   lập, KHÔNG cố ép khớp với `cfo004`. Đây là 1 điểm không nhất quán có chủ đích giữa 2 baseline minh
   hoạ độc lập (giống case đã biết giữa CFO-01 và DATA-002 trong `10-ui-gap-analysis.md`) — ghi rõ,
   không âm thầm giấu.
2. **Thanh lý (Disposals) = 0 trong toàn bộ 8 quý** — giả định đơn giản hoá, không có bằng chứng nào về
   thanh lý tài sản trong dữ liệu hiện có, nên không bịa số thanh lý.
3. **CAPEX 2026-Q1/Q2 = TOÀN BỘ dòng CF đầu tư gộp của `data002`** (7,5/8,0 tỷ) — giả định không có
   hoạt động đầu tư nào khác ngoài mua sắm TSCĐ trong dòng này (không có mua cổ phần/trái phiếu khác).
4. Với 3 giả định trên, **Δ Net PP&E = CAPEX − Khấu hao** mỗi quý — kiểm chứng khớp **CHÍNH XÁC** với
   Net PP&E thật của `data002` (135→140 = +5 tỷ = CAPEX 8,0 − Khấu hao 3,0 = 5,0 ✓; và quý trước tự thiết
   kế khớp 130,5→135,0 = +4,5 = CAPEX 7,5 − Khấu hao 3,0 = 4,5 ✓) — **không phải trùng hợp, đây là cách
   suy ra CAPEX Q1/Q2 phải bằng đúng investing CF, xác nhận giả định #3 tự洽**.
5. 6 kỳ minh hoạ (2024-Q3→2025-Q4): CAPEX tăng dần đều (5,0→7,0 tỷ), Khấu hao vẫn 3,0 tỷ/quý, Nguyên
   giá mở đầu 2024-Q3 = 157,5 tỷ / Hao mòn lũy kế mở đầu = 45,0 tỷ (2 số này **hoàn toàn tự chọn**, chỉ
   ảnh hưởng phần trình bày Gross/Hao mòn, KHÔNG ảnh hưởng Net PP&E hay CAPEX — đã chọn sao cho tỷ lệ
   Hao mòn/Nguyên giá ở điểm bắt đầu ≈ 29%, tức tài sản còn khá mới, hợp lý cho DN đang tăng trưởng).

**File bị sửa (ngoại lệ đã duyệt — user đã xác nhận qua 3 câu hỏi trước Phase 0):**

| File | Thay đổi | Lý do |
|---|---|---|
| `view/data/002/a/data002.a.vm.ts` | Thêm 4 field phẳng mới: `TSCD_NG` (Nguyên giá), `TSCD_HMLK` (Hao mòn luỹ kế), `CAPEX` (CAPEX kỳ), `KHAU_HAO` (Khấu hao kỳ) vào `PERIOD_VALUES`/`FLAT_META`. Thêm 1 dòng memo (không đổi subtotal) "Trong đó: Khấu hao TSCĐ" vào `B02_ROWS`. Thêm 1 dòng memo "Trong đó: Mua sắm TSCĐ (CAPEX)" vào `B03_DATA` rows. **KHÔNG đổi dòng "TSCĐ (nguyên giá − hao mòn)" hiện có trong `B01_BREAKDOWN`** — giữ nguyên 140/135 tỷ, chỉ thêm field mới bên cạnh. |
| `view/data/102/a/data102.a.vm.ts` | Thêm 4 dòng mapping (`TSCD_NG`/`TSCD_HMLK`/`CAPEX`/`KHAU_HAO`) + thêm pack `'CAPEX-PPE'` vào `PACK_OPTIONS` (giống cách `fn-apar-003` đã thêm `'WC-Inventory'`) | Đồng bộ pattern đã dùng cho Inventory |

**KHÔNG đụng:** `fn-cfo-004` (chỉ thêm nút điều hướng 1 chiều TỪ `cfo010` ĐẾN `cfo004` Tab3, không sửa
file `cfo004.a.vm.ts`/`index.vue` — user đã xác nhận không cần liên kết 2 chiều).

---

## 2. Phân tích theo Field/Control

### 2.1 Field/control chính

| Mã field | Nhãn VN | Kiểu | BB | Nguồn/Ghi chú |
|---|---|---|---|---|
| asOf | Kỳ phân tích | Period (Quý) | ✓ | `2026-Q2`, khớp `fn-data-002` |
| CapexHienTai | CAPEX kỳ hiện tại | Tiền | | = **8.000.000.000₫** — khớp CHÍNH XÁC investing CF của `data002.a.vm.ts` (§1.3 giả định #3) |
| NetPPEHienTai | Net PP&E hiện tại | Tiền | | = **140.000.000.000₫** — khớp `data002.a.vm.ts` B01 "TSCĐ (nguyên giá − hao mòn)" |
| HeSoTaiDauTu | Hệ số tái đầu tư (CAPEX/Khấu hao) | Lần | | = 8,0/3,0 = **2,67x** — >1 nghĩa là tài sản đang MỞ RỘNG, không chỉ duy trì |
| DeltaNetPPEQoQ | Δ Net PP&E QoQ | Tiền + % | | = 140−135 = **+5 tỷ (+3,7%)** |
| TuKy/DenKy | Dải xu hướng | Period | ✓ | 8 quý, `2024-Q3`→`2026-Q2` |

### 2.2 Số liệu roll-forward đầy đủ (2 kỳ THẬT khớp `fn-data-002`, 6 kỳ MINH HOẠ — xem §1.3 cách tách)

| Kỳ | Nguyên giá mở | CAPEX | Nguyên giá đóng | Hao mòn LK mở | Khấu hao | Hao mòn LK đóng | Net PP&E | Δ QoQ | Nguồn |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 2024-Q3 | 157,5 | 5,0 | 162,5 | 45,0 | 3,0 | 48,0 | 114,5 | — | Minh hoạ |
| 2024-Q4 | 162,5 | 5,5 | 168,0 | 48,0 | 3,0 | 51,0 | 117,0 | +2,5 | Minh hoạ |
| 2025-Q1 | 168,0 | 5,8 | 173,8 | 51,0 | 3,0 | 54,0 | 119,8 | +2,8 | Minh hoạ |
| 2025-Q2 | 173,8 | 6,2 | 180,0 | 54,0 | 3,0 | 57,0 | 123,0 | +3,2 | Minh hoạ |
| 2025-Q3 | 180,0 | 6,5 | 186,5 | 57,0 | 3,0 | 60,0 | 126,5 | +3,5 | Minh hoạ |
| 2025-Q4 | 186,5 | 7,0 | 193,5 | 60,0 | 3,0 | 63,0 | 130,5 | +4,0 | Minh hoạ |
| **2026-Q1** | 193,5 | **7,5** | 201,0 | 63,0 | 3,0 | 66,0 | **135,0** | +4,5 | **THẬT — CAPEX khớp CF đầu tư, Net PP&E khớp `data002`** |
| **2026-Q2** | 201,0 | **8,0** | 209,0 | 66,0 | 3,0 | 69,0 | **140,0** | +5,0 | **THẬT — CAPEX khớp CF đầu tư, Net PP&E khớp `data002`** |

**Kiểm chứng toán học (bắt buộc đúng, không được lệch dù chỉ 1 dòng):** với mỗi kỳ,
`Nguyên giá đóng = Nguyên giá mở + CAPEX` (không thanh lý), `Hao mòn LK đóng = Hao mòn LK mở + Khấu
hao`, `Net PP&E = Nguyên giá đóng − Hao mòn LK đóng`, `Δ QoQ = CAPEX − Khấu hao`. Các dòng đã verify
khớp — xem chuỗi tính ở §1.3.

### 2.3 Quy tắc & validation (tự thiết kế — không có SPEC.md để đối chiếu)

1. Roll-forward: `Đóng = Mở + CAPEX (− Thanh lý, luôn =0 trong dữ liệu hiện có)`.
2. Net PP&E = Nguyên giá − Hao mòn lũy kế — **phải khớp `data002.a.vm.ts` ±0₫ ở 2 kỳ thật**.
3. Hệ số tái đầu tư = CAPEX / Khấu hao — hiển thị tone cảnh báo nếu <1 (tài sản đang co lại, không tái
   đầu tư đủ để bù khấu hao).
4. % đã khấu hao = Hao mòn lũy kế / Nguyên giá — KPI phụ hiển thị trong bảng, không phải card riêng.
5. Đã bỏ: không có khái niệm thanh lý/impairment thật (giả định =0 xuyên suốt, ghi rõ ở §1.3).

### 2.4 Hành động

| Nút | Kết quả | Quyền |
|---|---|---|
| Xuất Excel | Bảng roll-forward 8 quý (client-side CSV mock) | CFO, KTT |
| Mở nguồn dữ liệu | → `fn-data-002` (đã bootstrap thật, `navigateToScreenId('DATA002_A')`) | KTT |
| ? Khấu hao | UI-EXPLAIN công thức + giả định (dialog info, ghi rõ "3,0 tỷ/quý cố định, tự thiết kế, khác biệt có chủ đích với `fn-cfo-004`") | Xem |
| → Thuê vs Mua tài sản mới | → `fn-cfo-004` Tab3 (đã bootstrap thật, `navigateToScreenId('CFO004_A')`, mở sẵn `activeTab='tab3'` nếu VM hỗ trợ query param, nếu không thì mở màn mặc định) — **1 chiều, KHÔNG sửa `cfo004`** | CFO |

### 2.5 API dự kiến (KHÔNG được tạo ở Phase 2, chỉ tham chiếu đặt tên method VM)

| Method | Resource |
|---|---|
| GET | /cfo/capex/register?asOf= |
| GET | /analytics/series?series_id=cfo.capex-to-depreciation&from=&to= |

### 2.6 Empty/Error/Stale

| State | Copy VN |
|---|---|
| Chưa có dữ liệu TSCĐ | "Chưa nạp dữ liệu tài sản cố định. [Nguồn dữ liệu]" |
| Stale snapshot | Badge Stale |
| Nguyên giá = 0 (chia 0 khi tính % đã khấu hao) | Hiện "—" thay vì lỗi/Infinity |

---

## 3. FE vs BE validation gap

**N/A — BE chưa tồn tại**, validation chỉ ở FE theo §2.3 (tự thiết kế, không có SPEC.md để đối chiếu).

---

## 4. Rủi ro Entity

Xem [risk-matrix.md](./risk-matrix.md) — rủi ro cao nhất của màn này là **giả định tách Gross/Hao mòn
từ 1 số ròng** (§1.3), không phải cross-screen edit (chỉ 2 file, không có màn nào khác cần đổi hành vi
hiển thị như CCC ở `apar001`).

---

## 5. Checklist Coder

- [ ] Đọc §1.3 (cách tách Gross/Hao mòn + 5 giả định) trước khi bắt đầu
- [ ] workflow-coder-map 🔒 (không tạo BE, không sửa `cfo004.a.vm.ts`)
- [ ] test-matrix TM theo BA §9 dưới
- [ ] **Không tạo API/entity mới — chỉ Vue hoá UI với mock data**
- [ ] Net PP&E + CAPEX 2 kỳ thật phải khớp `data002.a.vm.ts` sau khi thêm field — verify công thức
      roll-forward đúng theo §2.2 (Đóng=Mở+CAPEX, Hao mòn LK đóng=Mở+Khấu hao)
- [ ] `data002.a.vm.ts`/`data102.a.vm.ts` chỉ được THÊM — không đổi dòng "TSCĐ (nguyên giá − hao mòn)"
      hiện có trong `B01_BREAKDOWN`, không đổi giá trị `EBIT`/`LNST` khi thêm dòng memo Khấu hao vào B02
- [ ] Tái dùng component `nts-*`/layout `app-*` theo catalog, không tạo mới
- [ ] Chỉ `.css`, KHÔNG `.scss`; không tự tạo `*.prod-entry.ts`
- [ ] Golden pattern `view/apar/003/a/` (gần nhất về cấu trúc bảng roll-forward + badge minh hoạ) hoặc `view/cfo/00X/a/` (cho layout tab/card CFO nếu cần)

---

## 6. Case regression theo loại thay đổi

| Sửa ở | Test bắt buộc | TM (test-matrix §3) |
|-------|---------------|----------------------|
| Đổi field/layout chính | TM-01-*, TM-02-* | render + KPI đúng |
| Đổi `data002.a.vm.ts` flat union + B02/B03 memo rows | **re-test `fn-data-002`** (Bộ chỉ tiêu phẳng + B02 + B03 tab) — EBIT/LNST/TienCuoiKy không được đổi | render + số liệu subtotal không đổi |
| Đổi `data102.a.vm.ts` | **re-test `fn-data-102`** (Bảng map + Pack field rules) | render + đủ dòng cũ |

---

## 7. Ma trận test theo thao tác

> **File đầy đủ:** [test-matrix.md](./test-matrix.md)

| OP | Thao tác | Bug dự đoán chính | TM đại diện |
|----|----------|---------------------|-------------|
| OP-01 | Load màn | Thiếu field / sai giá trị mock | TM-01-01 |
| OP-02 | Xem bảng roll-forward 8 quý | Công thức roll-forward sai (Đóng≠Mở+CAPEX) | TM-02-01 |
| OP-05 | Xuất Excel / mở DATA-02 / → CFO-04 | Điều hướng sai / thiếu field | TM-05-01 |
| OP-06 | Regression `data002`/`data102` sau khi sửa | EBIT/LNST/TienCuoiKy bị đổi do thêm dòng memo | TM-06-01 |
| OP-07 | Empty state / Nguyên giá=0 | Copy/chia-0 sai | TM-07-01 |

---

## 8. UAT tối thiểu (tự thiết kế — không có SPEC §11 để tham chiếu)

| ID | Given | When | Then |
|---|---|---|---|
| UAT-CFO10-01 | Roll-forward 2 kỳ thật + 6 kỳ minh hoạ | Mở màn | KPI strip + bảng 8 quý hiển thị đủ |
| UAT-CFO10-02 | Kỳ `2026-Q2` | Xem KPI | CAPEX=8,0 tỷ, Net PP&E=140,0 tỷ, Hệ số tái đầu tư=2,67x, ΔQoQ=+5,0 tỷ |
| UAT-CFO10-03 | `? Khấu hao` | Explain | Dialog ghi rõ giả định 3,0 tỷ/quý + khác biệt có chủ đích với `cfo004` |
| UAT-CFO10-04 | Mỗi dòng bảng | Validate | Đóng = Mở + CAPEX (Nguyên giá), Đóng = Mở + Khấu hao (Hao mòn LK) — đúng cho cả 8 dòng |
| UAT-CFO10-05 | Nguyên giá kỳ = 0 (thử edge case) | Xem % đã khấu hao | Hiện "—", không lỗi/Infinity |
| UAT-CFO10-06 | Bấm "→ Thuê vs Mua tài sản mới" | Điều hướng | Sang đúng `CFO004_A`, `cfo004.a.vm.ts` không bị sửa |

---

## 9. Điểm mơ hồ / quyết định BA cần user xác nhận trước GATE

1. **Toàn bộ Nguyên giá/Hao mòn lũy kế là SUY DIỄN (INFERRED), không phải EVIDENCED** — kể cả 2 kỳ
   "thật" chỉ có Net PP&E và CAPEX là thật; việc tách net thành gross/hao mòn dựa trên giả định khấu
   hao 3,0 tỷ/quý cố định + không thanh lý (§1.3). Đây là quyết định BA lớn nhất của màn này — nếu user
   muốn một giả định khác (vd. tỷ lệ khấu hao theo % thay vì số tuyệt đối, hoặc có thanh lý), cần nêu
   rõ trước Coder.
2. **Khấu hao 3,0 tỷ/quý KHÔNG khớp với `fn-cfo-004`'s "D&A minh hoạ 3,0 tỷ/NĂM"** — 2 baseline độc lập,
   chênh lệch ~4 lần vì đơn vị thời gian khác nhau. Đã ghi rõ, không âm thầm sửa 1 trong 2 để khớp nhau
   (sửa `cfo004` ngoài phạm vi đã duyệt; sửa số của `cfo010` để khớp `cfo004` sẽ phá roll-forward đã
   verify khớp `data002`). Nếu user muốn 2 số nhất quán, cần quyết định lại toàn bộ §1.3.
3. **CAPEX = toàn bộ dòng CF đầu tư gộp** — giả định không có hoạt động đầu tư nào khác (mua chứng
   khoán, cho vay...) trong dòng này. Nếu thực tế có, CAPEX thật sẽ nhỏ hơn 7,5/8,0 tỷ.
4. **6/8 kỳ minh hoạ + điểm mở đầu Nguyên giá/Hao mòn lũy kế (157,5/45,0 tỷ tại 2024-Q3) hoàn toàn tự
   chọn** — không có canonical nào để đối chiếu, chỉ chọn sao cho tỷ lệ khấu hao/nguyên giá ở điểm đầu
   hợp lý (~29%).

---

## 10. Ghi chú độ đủ dữ liệu (mock)

`data002.a.vm.ts` chỉ có 2 kỳ thật, và 2 kỳ đó cũng chỉ có Net PP&E ròng + CF đầu tư gộp — **không có
nguồn thật nào cho Gross/Hao mòn lũy kế tách riêng** ở đâu trong hệ thống hay trong Excel gốc (Excel có
đủ cấu trúc TBL-09/TBL-10 nhưng là công ty khác, không phải nguồn số liệu cho công ty VN trong app này).
Toàn bộ 8 dòng Gross/Hao mòn là suy diễn có kiểm chứng toán học nội bộ (§1.3), không phải dữ liệu quan
sát được. Khi `fn-data-006` mở rộng `data002` lên nhiều kỳ thật hơn VÀ khi có nguồn thật cho Gross
PP&E/Hao mòn lũy kế (vd. thuyết minh BCTC chi tiết TSCĐ theo TT200), bảng này cần thay toàn bộ bằng dữ
liệu thật — ghi TODO rõ trong code.

---

*Cập nhật khi phát hiện bug mới — thêm Case + TM tương ứng.*
