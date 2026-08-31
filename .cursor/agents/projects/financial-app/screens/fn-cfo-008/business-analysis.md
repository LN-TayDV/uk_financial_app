# business-analysis — fn-cfo-008 (MAIN-CFO-08 — Hoạch định tăng trưởng & Dự phóng)

> Bổ sung [workflow.md](./workflow.md). BA + Coder đọc khi phân tích task.
> SPEC nguồn: [`fn-screen/spa/MAIN-CFO-08/SPEC.md`](../../../../../../skills/fn-screen/spa/MAIN-CFO-08/SPEC.md)
> **Ma trận test thao tác:** [test-matrix.md](./test-matrix.md)

---

## 1. Tổng quan nghiệp vụ

### 1.1 Màn hình làm gì

Tính nhu cầu vốn bổ sung (EFN, Ross Ch.4) khi tăng trưởng doanh thu dự kiến vượt tăng trưởng bền vững
(SGR, đã cảnh báo ở MAIN-CFO-01), và chiếu tiếp bảng Dupont sang kỳ tới — cầu nối định lượng giữa
cảnh báo SGR (CFO-01) và kiểm tra hạn mức tín dụng (CFO-05). **Màn hoàn toàn mới**, đóng gap "fst001
Hoạch định tăng trưởng (Pro forma/EFN/g*)" từ Screen Ecosystem Design 2026-07-18.

Là **CFO**, khi MAIN-CFO-01 cảnh báo tăng trưởng vượt SGR, tôi muốn **biết chính xác cần huy động
thêm bao nhiêu vốn** và **ROE sẽ ra sao ở kỳ tới**, để quyết định có cần vay thêm hay điều chỉnh chính
sách cổ tức.

Loại màn: **Main** · Persona chính: CFO · Priority MVP: P1 · Độ chín SPEC: B

### 1.2 Luồng end-to-end (Phase 0 — mock, chưa BE)

```
Mở màn → cfo008.a.vm.ts nạp mock Tab1 (EFN & Pro forma) + Tab2 (Dupont dự phóng)
       → Tab1: EFN = (A/S)·ΔS − (L/S)·ΔS − PM·S1·(1−d) → banner nếu EFN dương → → MAIN-CFO-05
       → Tab2: bảng Dupont 8 kỳ thực tế (từ CFO-01) + 1 cột "Dự kiến" + chart line nét đứt
       → xử lý client-side, KHÔNG gọi API thật
```

---

## 2. Phân tích theo Field/Control

*(Đổi từ "Phân tích theo API" — chưa có API thật, phân tích theo field/control trong SPEC §5.)*

### 2.1 Field/control chính (nguồn: SPEC §5)

| Mã field | Nhãn VN | Kiểu | BB | Nguồn/Ghi chú |
|---|---|---|---|---|
| DoanhThuNamGoc (S0) | Doanh thu năm gốc | Tiền | | BCTC 4 quý gần nhất (annualized) |
| TangTruongDuKien (Δ%) | Tăng trưởng DT dự kiến | % | ✓ | Mặc định = tăng trưởng DT YoY thực tế từ CFO-01 (8,2%) |
| TySoTaiSanTrenDT (A/S) | Tài sản/Doanh thu | % | | BCTC |
| TySoNoTuPhatSinh (L/S) | Nợ ngắn hạn tự phát sinh/Doanh thu | % | | Phải trả người bán + phải trả khác |
| BienLoiNhuanRong (PM) | Biên LN ròng | % | | = Biên LN ròng, CFO-01 |
| TyLeChiTraCoTuc (d) | Tỷ lệ chi trả cổ tức | % | | Từ chính sách cổ tức — xem MAIN-CFO-09 |
| BienDieuChinh | Biến điều chỉnh (The Plug) | Enum | ✓ | Vay ngắn hạn bổ sung / Giảm tiền mặt |
| EFN | Nhu cầu vốn bổ sung | Tiền | | Auto = (A/S)·ΔS − (L/S)·ΔS − PM·S1·(1−d) |
| SGR | Tăng trưởng bền vững (tham chiếu) | % | | `#146` từ MAIN-CFO-01, không tính lại — 7,4% |
| ROEDuKien | ROE dự kiến kỳ tới | % | | Auto — chiếu Dupont tiếp theo Pro forma — ~19,5% |

### 2.2 Quy tắc & validation (nguồn: SPEC §8)

1. EFN dùng đúng công thức Ross Ch.4: EFN = (A/S)·ΔS − (L/S)·ΔS − PM·S1·(1−d) — không rút gọn.
2. Ở TangTruongDuKien = SGR (#146), EFN phải xấp xỉ 0 (sai số làm tròn chấp nhận được).
3. TyLeChiTraCoTuc (d) phải khớp giá trị dùng để tính SGR ở CFO-01 (SGR=ROE·b/(1−ROE·b), b=1−d) —
   không để 2 màn dùng 2 giả định payout khác nhau.
4. EFN dương → banner "Cần huy động vốn ngoài" + deep-link CFO-05. EFN âm → banner trung tính "Thừa
   vốn — không cần huy động thêm".
5. Tab2 chỉ chiếu 1 kỳ tới, không phải dự báo nhiều kỳ (phạm vi đó thuộc MAIN-CF-02).

### 2.3 Hành động (nguồn: SPEC §7)

| Nút | Kết quả | Quyền |
|---|---|---|
| Xuất Excel | Bảng Pro forma/Dupont dự kiến | CFO |
| ? Explain EFN/ROE dự kiến | UI-EXPLAIN | Tất cả Xem |
| ← MAIN-CFO-01 | Về SGR gốc | CFO |
| → Kiểm tra hạn mức tín dụng | MAIN-CFO-05 | CFO |

### 2.4 API dự kiến (nguồn: SPEC §9)

| Method | Resource |
|---|---|
| GET | /cfo/growth-plan/efn?periodId=&growthRate= |
| GET | /cfo/growth-plan/dupont-forecast?periodId= |

### 2.5 Empty / Error / Stale (nguồn: SPEC §10)

| State | Copy VN |
|---|---|
| Thiếu A/S hoặc L/S | "Chưa đủ dữ liệu BCTC để tính EFN — [Nguồn dữ liệu]" |
| d không khớp CFO-01 | "Tỷ lệ chi trả cổ tức khác giả định SGR ở CFO-01 — kiểm tra lại trước khi dùng EFN" |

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
| UAT-CFO08-01 | Tăng trưởng 8,2% > SGR 7,4% | Mở Tab1 | EFN dương, banner hiện, deep-link CFO-05 đúng |
| UAT-CFO08-02 | Tăng trưởng = SGR | Mở Tab1 | EFN ≈ 0, không banner cảnh báo |
| UAT-CFO08-03 | Mở Tab2 | Xem bảng | Cột "Dự kiến" xuất hiện sau 26Q2, không trộn vào TC baseline |
| UAT-CFO08-04 | Đổi TangTruongDuKien | Nhập lại | EFN + ROE dự kiến tính lại theo đúng công thức §8 |

---

## 9. Điểm mơ hồ trong SPEC.md (review khi BA)

- Semantic Metric Layer chưa tồn tại (P1) — PM/SGR/ROE hiện đọc lại thủ công từ CFO-01, không có tầng
  tính chung.
- Rolling multi-year Pro forma (P2) — chỉ mở nếu user cần dự báo dài hạn hơn, hiện tránh lấn phạm vi
  MAIN-CF-02.
- **SPEC đã tự audit 19/07/2026 và xác nhận màn này KHÔNG có bug** (công thức EFN đúng ở cả 5 dòng độ
  nhạy, Dupont dự phóng khớp, không leak #CT, JS thật đã có) — Coder Phase 2 chỉ cần chuyển đúng các
  con số đã "chốt" sang mock VM, không cần re-derive công thức.

---

## 10. Cross-reference dữ liệu (bắt buộc Coder dùng đúng, không bịa độc lập)

- **Tham chiếu trực tiếp `fn-cfo-001`:** TangTruongDuKien mặc định = 8,2% (tăng trưởng DT YoY thực tế),
  SGR = 7,4% (`#146`, KHÔNG tính lại tại màn này).
- **d (TyLeChiTraCoTuc) PHẢI khớp `fn-cfo-009`** (cùng batch, MAIN-CFO-09 dùng cùng field d cho cổ tức
  phần dư) — không để 2 màn có 2 giá trị d khác nhau cho cùng kỳ.
- Dupont dự phóng đã "chốt": ROE dự kiến ≈ 19,5% = 8,4% × 1,47 × 1,58 (3 nhân tố Dupont dự kiến) — dùng
  đúng số này ở Tab2, cột "Dự kiến" nối tiếp sau chuỗi 8 kỳ thực tế của `fn-cfo-001`.

---

*Cập nhật khi phát hiện bug mới — thêm Case + TM tương ứng.*

---

## Kiến thức cần trước khi phát triển BE thật

- **API contract:** `GET /cfo/growth-plan/efn?periodId=&growthRate=`, `GET /cfo/growth-plan/dupont-forecast?periodId=` — cần schema trả về EFN + Pro forma và bảng Dupont dự phóng nối tiếp chuỗi thực tế.
- **Công thức tài chính cần xác nhận:** EFN Ross Ch.4 (= (A/S)·ΔS − (L/S)·ΔS − PM·S1·(1−d)) — công thức đã được SPEC tự audit xác nhận không có bug (19/07/2026), nhưng cần dữ liệu A/S, L/S, PM thật (không phải suy diễn từ CFO-01) để tính đúng khi go-live.
- **Nguồn dữ liệu thật:** DoanhThuNamGoc (S0) cần BCTC 4 quý gần nhất annualized thật; TySoTaiSanTrenDT (A/S), TySoNoTuPhatSinh (L/S) cần chỉ tiêu BCTC thật thay vì mock; Semantic Metric Layer chưa tồn tại (PM/SGR/ROE đọc thủ công từ CFO-01).
- **Ngưỡng/cấu hình pháp lý:** không có ngưỡng pháp lý riêng; nhưng d (Tỷ lệ chi trả cổ tức) phải khớp chính sách cổ tức thật đang áp dụng và đồng bộ với `fn-cfo-009` — cần 1 nguồn chính sách cổ tức duy nhất khi có BE.
