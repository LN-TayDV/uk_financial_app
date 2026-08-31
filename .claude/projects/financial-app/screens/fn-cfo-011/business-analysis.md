# business-analysis — fn-cfo-011 (MAIN-CFO-11 — Lịch sử Gọi vốn & Cơ cấu Sở hữu)

> Bổ sung [workflow.md](./workflow.md). BA + Coder đọc khi phân tích task.
> **Nguồn:** không có SPEC.md mock SPA — nguồn là số liệu **cached thật** trích trực tiếp từ
> `FIN-VALUE_DB`/`FIN-VALUE_CWS` trong file Excel gốc (đọc bằng `data_only=True`, không phải công thức
> suy diễn) + [`docs/excel-analysis/06-aggregate-roots.md`](../../../../../../docs/excel-analysis/06-aggregate-roots.md) §11 (`ValuationCapTable`).
> **Quyết định phạm vi đã đảo ngược:** `10-ui-gap-analysis.md` trước đó xếp Cap Table/Dilution là
> **OUT OF SCOPE** (app phân tích công ty bên ngoài, không phải huy động vốn nội bộ). User đã **chủ
> động yêu cầu đảo ngược quyết định này** — "lấy số liệu của nó làm số liệu công ty đang có, để lên
> UI" — ghi nhận đây là quyết định mới của user, không phải BA tự ý mở rộng phạm vi.
> **Ma trận test thao tác:** [test-matrix.md](./test-matrix.md)

---

## 1. Tổng quan nghiệp vụ

### 1.1 Màn hình làm gì

Trình bày **lịch sử gọi vốn sáng lập** của công ty (Nhà sáng lập → Vòng 1 → Vòng 2 → kịch bản Exit giả
định) và cơ cấu sở hữu qua từng vòng, dùng **nguyên số liệu thật** trích từ Excel nguồn (không suy diễn,
không tự tính — khác hẳn `fn-apar-003`/`fn-cfo-010`, nơi phải tự thiết kế/tách số liệu).

Là **CFO/GD**, tôi muốn **xem lại lịch sử gọi vốn và cơ cấu sở hữu đã hình thành công ty như thế nào**,
để **hiểu mức độ pha loãng của nhà sáng lập và tham chiếu khi cân nhắc huy động vốn mới** (liên kết
`fn-cfo-009` — Cổ tức/Mua lại/Phát hành).

Loại màn: **Main** · Persona chính: CFO, GD, Nhà sáng lập · Priority MVP: P2 (theo yêu cầu trực tiếp
của user, không phải gap tự phát hiện) · Độ chín thiết kế: **B+** (số liệu 100% EVIDENCED từ Excel,
chỉ phần khung kể chuyện "lịch sử sáng lập" là INFERRED).

### 1.2 ⚠️ Điểm mấu chốt cần đọc trước: vì sao khung "lịch sử sáng lập", không phải "định giá hiện tại"

Số liệu gốc trong Excel (USD): Company Value khi sáng lập = **$870.906**, Vòng 1 = **$2.672.187**,
Vòng 2 = **$10.333.757**, Exit giả định = **$25.025.373**. Đây là quy mô một **startup giai đoạn đầu**
— nếu trình bày như "định giá công ty NGAY BÂY GIỜ", sẽ **mâu thuẫn trực tiếp** với công ty VN đang
được phân tích trong toàn bộ hệ thống (DT thuần 300 tỷ₫/quý, TS 420 tỷ₫, đã có BCTC B01/B02/B03,
DuPont ROE, Z-Score, CAPEX register — rõ ràng là doanh nghiệp đã trưởng thành, không phải startup mới
gọi vốn seed).

**Cách xử lý (quyết định BA, dựa trên "lấy số liệu của nó" theo đúng nghĩa đen — không co giãn số)**:
Trình bày toàn bộ 4 mốc định giá này là **hồ sơ lịch sử gọi vốn từ thời sáng lập công ty** (nhãn thời
gian giữ nguyên tương đối theo Excel: "Năm 0", "Năm 1 - Tháng 5", "Năm 1 - Tháng 11", "Năm 2 - Tháng 7",
KHÔNG map sang năm dương lịch cụ thể vì Excel không cho ngày cụ thể) — tức đây là **những gì đã xảy ra
khi công ty còn nhỏ**, trước khi lớn mạnh thành doanh nghiệp hiện tại. Đây là cách diễn giải hợp lý duy
nhất giữ nguyên 100% số liệu Excel mà không tạo mâu thuẫn logic. Đơn vị tiền giữ **USD ($)** nguyên bản
— không tự quy đổi VNĐ (quy đổi cần tỷ giá không có trong Excel, sẽ là bịa số) — kèm ghi chú: gọi vốn
bằng USD tại vòng sáng lập là thông lệ phổ biến của startup Việt Nam.

**"Exit" là kịch bản giả định, không phải sự kiện đã xảy ra** — công ty vẫn đang hoạt động (có BCTC
hàng quý), nên Exit trong Excel chỉ dùng để minh hoạ ROI nhà đầu tư NẾU một sự kiện thoái vốn xảy ra —
UI phải ghi rõ "(giả định)"/"(kịch bản)", không trình bày như đã xảy ra.

### 1.3 Luồng end-to-end (Phase 0 — mock, chưa BE)

```
Mở màn → cfo011.a.vm.ts nạp nguyên số liệu THẬT từ Excel (4 vòng: 2 Founder + Investor 1 + Investor 2)
       → hiển thị bảng lịch sử gọi vốn + biểu đồ pha loãng sở hữu qua từng vòng
       → user xem "? Phương pháp Build-up" → giải thích discount rate 75,5%/48%/25% theo 3 vòng
       → user thao tác theo bảng "Hành động" (§2.4) → xử lý client-side, KHÔNG gọi API thật
       → điều hướng sang CFO-09 (đã bootstrap thật, 1 chiều, không sửa file)
(Chưa có bước Save/API thật — toàn bộ FE-only, domain CapTable là new-logic; màn này KHÔNG sửa file nào khác — tự đứng độc lập, không cross-screen)
```

---

## 2. Phân tích theo Field/Control

### 2.1 Field/control chính

| Mã field | Nhãn VN | Kiểu | BB | Nguồn/Ghi chú |
|---|---|---|---|---|
| TongVonDaHuyDong | Tổng vốn đã huy động | USD | | = $2.580.679 — [EVIDENCED] `FIN-VALUE_CWS!C75` "Total Invested" |
| DinhGiaVongGanNhat | Định giá vòng gần nhất (Vòng 2) | USD | | = $10.333.757 — [EVIDENCED] `FIN-VALUE_CWS!C61` |
| SoHuuNhaSangLap | Sở hữu Nhà sáng lập (sau Vòng 2) | % | | = 27,73%×2 = **55,46%** — [EVIDENCED] `FIN-VALUE_CWS!G42/G43` |
| ROIExitGiaDinh | ROI danh mục tại Exit (giả định) | Lần (x) | | = **9,70x** — [EVIDENCED] `FIN-VALUE_CWS!F75` |

### 2.2 Bảng Lịch sử Gọi vốn (4 dòng — 100% EVIDENCED, trích thẳng từ `FIN-VALUE_CWS`)

| Vòng | Thời điểm (nhãn Excel gốc) | Nhà đầu tư | Số tiền góp | Định giá Cty (post-money) | % Sở hữu (tại vòng) | Giá/cổ phần | Cổ phần phát hành |
|---|---|---|---:|---:|---:|---:|---:|
| Sáng lập | Năm 0 | Nhà sáng lập 1 | $435.453 | $870.906 | 50,00% | $8,71 | 50.000 |
| Sáng lập | Năm 0 | Nhà sáng lập 2 | $435.453 | $870.906 | 50,00% | $8,71 | 50.000 |
| Vòng 1 | Năm 1 - Tháng 5 | Nhà đầu tư 1 | $1.096.803 | $2.672.187 | 41,05% | $15,75 | 69.621 |
| Vòng 2 | Năm 1 - Tháng 11 | Nhà đầu tư 2 | $612.970 | $10.333.757 | 5,93% | $57,31 | 10.696 |

**Nguồn từng ô:** `FIN-VALUE_CWS` rows 42-65 (`Founder 1/2`, `Investor 1/2` — Investment/Valuation/
Ownership%/Shares Issued/Value Per Share), đọc bằng `data_only=True`, không qua công thức suy diễn nào
của BA — khác hẳn cách làm ở `fn-apar-003`/`fn-cfo-010`.

### 2.3 Bảng Cơ cấu sở hữu tại Exit & ROI giả định (5 dòng — `FIN-VALUE_CWS` rows 70-75)

| Cổ đông | Vốn đã góp | % Sở hữu (tại Exit) | Giá trị tại Exit (giả định) | ROI (x) |
|---|---:|---:|---:|---:|
| Nhà sáng lập 1 | $435.453 | 27,73% | $6.939.264 | 15,94x |
| Nhà sáng lập 2 | $435.453 | 27,73% | $6.939.264 | 15,94x |
| Nhà đầu tư 1 | $1.096.803 | 38,61% | $9.662.409 | 8,81x |
| Nhà đầu tư 2 | $612.970 | 5,93% | $1.484.436 | 2,42x |
| **Tổng** | **$2.580.679** | **100%** | **$25.025.373** | **9,70x** |

### 2.4 Phương pháp Build-up (discount rate — hiển thị trong panel "? Phương pháp Build-up", KHÔNG phải bảng chính)

| Vòng | Discount rate | Thành phần chính |
|---|---:|---|
| Vòng 1 | **75,5%** | Rf 6% + Phần bù rủi ro quy mô nhỏ 10% + 12 yếu tố rủi ro riêng công ty (Nhà sáng lập/Vốn/Đội ngũ/Công nghệ/Sản xuất/Nhà cung cấp/Cạnh tranh/Tăng trưởng ngành/Chính sách...) |
| Vòng 2 | **48,0%** | Rủi ro giảm dần khi công ty đã qua giai đoạn chứng minh (POP — Proof of Product) |
| Exit | **25,0%** | Rủi ro thấp nhất — gần với chi phí vốn của DN trưởng thành |

**[EVIDENCED]** trực tiếp `FIN-VALUE_DB` rows 4-6, 12-39. Xu hướng giảm dần theo vòng phản ánh đúng
logic tài chính (rủi ro giảm khi công ty trưởng thành) — nhất quán nội tại, không phải BA tự chọn.

### 2.5 Quy tắc & validation

1. Toàn bộ số liệu §2.2/§2.3 là **EVIDENCED — copy nguyên giá trị cached từ Excel**, không tính lại,
   không làm tròn khác với Excel (giữ 2 chữ số thập phân cho $, 2 chữ số cho %).
2. Tổng % sở hữu mỗi vòng phải = 100% (đã verify: Vòng 2 = 27,73+27,73+38,61+5,93 = 100,00% ✓; Exit
   giống Vòng 2 vì không có vòng nào sau đó).
3. Đơn vị tiền: **USD ($), không quy đổi VNĐ** — ghi rõ trên UI "Số liệu USD (thời điểm gọi vốn sáng
   lập)" để không nhầm với các màn khác (đều VNĐ).
4. "Exit" luôn có nhãn "(giả định)"/"(kịch bản)" đi kèm — không trình bày như sự kiện đã xảy ra.

### 2.6 Hành động

| Nút | Kết quả | Quyền |
|---|---|---|
| Xuất Excel | Bảng lịch sử gọi vốn + Exit scenario (client-side CSV mock) | CFO, GD |
| ? Phương pháp Build-up | UI-EXPLAIN discount rate 3 vòng (dialog/panel, §2.4) | Xem |
| → Xem Cổ tức/Phát hành (CFO-09) | → `fn-cfo-009` (đã bootstrap thật, `navigateToScreenId('CFO009_A')`) — **1 chiều, KHÔNG sửa `cfo009`** | CFO |

### 2.7 API dự kiến (KHÔNG được tạo ở Phase 2)

| Method | Resource |
|---|---|
| GET | /cfo/cap-table/history |

### 2.8 Empty/Error/Stale

| State | Copy VN |
|---|---|
| Chưa có dữ liệu | "Chưa có hồ sơ gọi vốn." |
| Ghi chú cố định trên UI | "Số liệu USD, thời điểm gọi vốn sáng lập — không quy đổi VNĐ, không phản ánh định giá công ty hiện tại." |

---

## 3. FE vs BE validation gap

**N/A — BE chưa tồn tại.**

---

## 4. Rủi ro Entity

Xem [risk-matrix.md](./risk-matrix.md) — rủi ro chính của màn này **không phải regression cross-screen**
(màn này KHÔNG sửa file nào khác, khác hẳn 2 task trước) mà là **rủi ro diễn giải sai ngữ cảnh** — nếu
UI vô tình trình bày $870K như "định giá công ty hôm nay" sẽ gây hiểu nhầm nghiêm trọng cho CFO đọc màn.

---

## 5. Checklist Coder

- [ ] Đọc §1.2 (vì sao khung "lịch sử sáng lập", không phải "định giá hiện tại") trước khi code UI text
- [ ] Không tạo API/entity mới — chỉ Vue hoá UI với mock data
- [ ] Toàn bộ số liệu §2.2/§2.3 copy CHÍNH XÁC từ bảng BA — không làm tròn thêm, không tính lại
- [ ] UI phải có ghi chú cố định "USD, thời điểm sáng lập — không quy đổi VNĐ, không phải định giá hiện tại"
- [ ] "Exit" luôn kèm nhãn "(giả định)"
- [ ] **KHÔNG sửa bất kỳ file nào khác** — `data002`, `data102`, `cfo009`, v.v. đều không được đụng
- [ ] Tái dùng component `nts-*`/layout `app-*` theo catalog, không tạo mới
- [ ] Chỉ `.css`, KHÔNG `.scss`; không tự tạo `*.prod-entry.ts`
- [ ] Golden pattern `view/apar/003/a/` hoặc `view/cfo/010/a/`

---

## 6. Case regression theo loại thay đổi

| Sửa ở | Test bắt buộc |
|-------|---------------|
| Đổi field/layout chính | TM-01-*, TM-02-* |
| Đổi copy cảnh báo USD/giả định | TM-03-01 |

**Không có case regression cross-screen** — màn này tự đứng độc lập.

---

## 7. Ma trận test theo thao tác

> **File đầy đủ:** [test-matrix.md](./test-matrix.md)

| OP | Thao tác | Bug dự đoán chính | TM đại diện |
|----|----------|---------------------|-------------|
| OP-01 | Load màn | Thiếu field / sai giá trị | TM-01-01 |
| OP-02 | Xem bảng lịch sử gọi vốn + Exit scenario | Số liệu lệch Excel gốc | TM-02-01 |
| OP-03 | Ghi chú USD/giả định | Thiếu cảnh báo ngữ cảnh | TM-03-01 |
| OP-05 | Xuất Excel / ? Build-up / → CFO-09 | Điều hướng sai | TM-05-01 |

---

## 8. UAT tối thiểu

| ID | Given | When | Then |
|---|---|---|---|
| UAT-CFO11-01 | 4 vòng gọi vốn thật từ Excel | Mở màn | Bảng + KPI hiển thị đúng §2.2 |
| UAT-CFO11-02 | Kỳ Vòng 2 | Xem KPI | Định giá=$10.333.757, Sở hữu sáng lập=55,46% |
| UAT-CFO11-03 | `? Phương pháp Build-up` | Explain | 3 discount rate 75,5%/48%/25% đúng §2.4 |
| UAT-CFO11-04 | Mọi nơi hiển thị $ | Xem UI | Có ghi chú "USD, thời điểm sáng lập — không phải định giá hiện tại" |
| UAT-CFO11-05 | Mục Exit | Xem UI | Có nhãn "(giả định)" |
| UAT-CFO11-06 | Bấm "→ Xem Cổ tức/Phát hành" | Điều hướng | Sang đúng `CFO009_A`, `cfo009.a.vm.ts` không bị sửa |

---

## 9. Điểm mơ hồ / quyết định BA cần user xác nhận trước GATE

1. **Khung "lịch sử sáng lập" (§1.2) là lựa chọn diễn giải của BA**, không phải điều Excel hay user nói
   rõ ràng — đây là cách duy nhất giữ nguyên 100% số liệu mà không tạo mâu thuẫn logic với phần còn lại
   của app. Nếu user muốn một khung khác (vd. quy đổi VNĐ theo tỷ giá cụ thể, hoặc trình bày như một
   kịch bản "nếu công ty gọi vốn VC" thuần tuý minh hoạ không gắn lịch sử), cần nêu rõ.
2. **Đơn vị USD giữ nguyên, không quy đổi VNĐ** — nếu user muốn quy đổi, cần cho tỷ giá cụ thể (không
   có trong Excel, BA không tự chọn tỷ giá).
3. **Không có ngày dương lịch cụ thể** — chỉ dùng nhãn tương đối "Năm 0/1/2" như Excel gốc.

---

## 10. Ghi chú độ đủ dữ liệu

Khác hẳn `fn-apar-003`/`fn-cfo-010`, **toàn bộ dữ liệu màn này là EVIDENCED 100%** — không có phần nào
tự thiết kế/suy diễn, vì đây chính là yêu cầu của user ("lấy số liệu của nó"). Không có TODO cập nhật dữ
liệu thật trong tương lai vì bản chất đây là dữ liệu lịch sử cố định, không phải kỳ báo cáo định kỳ.

---

*Cập nhật khi phát hiện bug mới — thêm Case + TM tương ứng.*
