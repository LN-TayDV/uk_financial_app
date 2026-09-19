# business-analysis — fn-cfo-007 (MAIN-CFO-07 — So sánh ngành & Benchmark đối thủ)

> Bổ sung [workflow.md](./workflow.md). BA + Coder đọc khi phân tích task.
> SPEC nguồn: [`fn-screen/spa/MAIN-CFO-07/SPEC.md`](../../../../../../skills/fn-screen/spa/MAIN-CFO-07/SPEC.md)
> **Ma trận test thao tác:** [test-matrix.md](./test-matrix.md)

---

## 1. Tổng quan nghiệp vụ

### 1.1 Màn hình làm gì

Đối chiếu percentile các chỉ tiêu CFO cốt lõi (ROE, ROIC, Spread, Z-Score, DSO, Current ratio, Đòn
bẩy…) của công ty với phân bố ngành/nhóm đối thủ tự khai — trả lời "chỉ tiêu này tốt hay xấu so với thị
trường, không chỉ so với kỳ trước". **Màn hoàn toàn mới (invented)**, đề xuất từ đánh giá kiến trúc ERP
của MAIN-CFO-01 (2026-07-18), không backport từ bộ 42 màn gốc.

Là **CFO**, tôi muốn **biết ROE/ROIC/DSO của công ty đang đứng ở đâu so với ngành**, để **có căn cứ khi
giải trình với HĐQT rằng con số tốt lên là do thị trường chung tốt lên hay do công ty thực sự vượt
trội**.

Loại màn: **Main** · Persona chính: CFO, GĐ · Priority MVP: P1 · Độ chín SPEC: B

### 1.2 Luồng end-to-end (Phase 0 — mock, chưa BE)

```
Mở màn → cfo007.a.vm.ts nạp mock 8 chỉ tiêu × P25/P50/P75/Percentile
       → user đổi ngành VSIC / nhóm so sánh / nguồn benchmark → toàn bộ bảng/chart tính lại
       → radar (công ty vs P50) + line trend điểm xếp hạng tổng thể 8Q (Δ P52→P68, +16 điểm)
       → deep-link từ CFO-01 (ROE)/CFO-02 (Z-Score)/APAR-01 (DSO, chưa bootstrap) — prefill metric+kỳ
       → xử lý client-side, KHÔNG gọi API thật
```

---

## 2. Phân tích theo Field/Control

*(Đổi từ "Phân tích theo API" — chưa có API thật, phân tích theo field/control trong SPEC §5.)*

### 2.1 Field/control chính (nguồn: SPEC §5)

| Mã field | Nhãn VN | Kiểu | BB | Nguồn/Ghi chú |
|---|---|---|---|---|
| Nganh | Ngành (VSIC) | Text/Enum | ✓ | Mã VSIC cấp 2, ví dụ C10 |
| NhomSoSanh | Nhóm so sánh | Enum | ✓ | INDUSTRY_MEDIAN \| PEER_SET |
| PeerList[] | Danh sách đối thủ tự khai | Text[] | | Chỉ dùng khi NhomSoSanh=PEER_SET |
| NguonDuLieu | Nguồn dữ liệu benchmark | Enum | ✓ | StoxPlus/Vietstock/Tự nhập tay (placeholder) |
| SoDNMauNganh | Số DN trong mẫu ngành | Số | | Cảnh báo "mẫu nhỏ" nếu <10 |
| MetricId | Chỉ tiêu | Enum | | ROE #30, ROIC #234, Spread #233, Biên LN ròng, Đòn bẩy, DSO #17, Current ratio #11, Z″ #256 |
| GiaTriCongTy | Giá trị công ty | Số | | Đọc từ màn nguồn (CFO-01/02) — không tính lại |
| P25 / P50 / P75 | Ngưỡng phân vị ngành | Số | | Từ nguồn benchmark |
| Percentile | Percentile công ty | 0–100 | | Auto; chiều tính đảo ngược cho DSO/Đòn bẩy |
| DiemXepHangTongThe | Điểm xếp hạng tổng thể | 0–100 | | Trung bình percentile các metric có mapping ngành |

### 2.2 Quy tắc & validation (nguồn: SPEC §8)

1. Percentile DSO và Đòn bẩy tính theo chiều ngược (giá trị thấp → percentile cao) — khác chiều với
   ROE/ROIC/Biên LN ròng/Current ratio/Z″. Bảng phải chú thích rõ.
2. SoDNMauNganh < 10 → mọi percentile kèm badge "Tham khảo — mẫu nhỏ".
3. DiemXepHangTongThe chỉ tính trên metric đã có P25/P50/P75 — thiếu ngưỡng ngành cho 1 metric thì
   loại khỏi trung bình, không mặc định 50.
4. Đổi NguonDuLieu hoặc Nganh → toàn bộ bảng/chart tính lại ngay, không giữ số cũ lẫn mới.

### 2.3 Hành động (nguồn: SPEC §7)

| Nút | Kết quả | Quyền |
|---|---|---|
| Xuất Excel | Bảng percentile | CFO, GĐ |
| ← MAIN-CFO-01 | Về chi tiết ROE | CFO |
| → MAIN-CFO-02 | Xem chi tiết Z-Score | CFO |
| → Xem xu hướng đầy đủ (TS Hub) | HOME-00 `#home00-multiseries` (chưa bootstrap) | CFO |
| + Thêm đối thủ tự khai | Mở form nhập vào PeerList[] | CFO |

### 2.4 API dự kiến (nguồn: SPEC §9)

| Method | Resource |
|---|---|
| GET | /cfo/benchmark?industry=&metrics=&periodId= |
| GET | /cfo/benchmark/trend?metric=overall&from=&to= |
| POST | /cfo/benchmark/peers |

### 2.5 Empty / Error / Stale (nguồn: SPEC §10)

| State | Copy VN |
|---|---|
| Chưa cấu hình ngành | "Chưa chọn ngành/nguồn benchmark — [Cấu hình bên dưới]" |
| Mẫu ngành quá nhỏ | "Mẫu ngành < 10 DN — percentile chỉ mang tính tham khảo" |
| Thiếu ngưỡng ngành cho 1 metric | "Chưa có dữ liệu ngành cho chỉ tiêu này — loại khỏi điểm tổng thể" |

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
| UAT-CFO07-01 | ROE 18,5%, ngành P50 13,8% | Mở màn | Percentile ROE > 50, badge "trên trung vị" |
| UAT-CFO07-02 | DSO cao hơn P50 | Xem bảng | Percentile DSO tính theo chiều ngược, đúng nhận định |
| UAT-CFO07-03 | Đổi ngành VSIC | Reload | Toàn bộ P25/P50/P75/percentile cập nhật |
| UAT-CFO07-04 | Mẫu ngành 6 DN | Mở màn | Badge "Tham khảo — mẫu nhỏ" |
| UAT-CFO07-05 | Click "So ngành" từ CFO-01 (ROE) | Điều hướng | Mở CFO-07, cuộn đúng dòng ROE |

---

## 9. Điểm mơ hồ trong SPEC.md (review khi BA)

- Nguồn dữ liệu ngành thật hiện là placeholder (StoxPlus/Vietstock) — P1, cần quyết định mua data
  ngành hay tự thu thập theo VSIC trước khi code thật (ngoài phạm vi FE mock).
- **`MAIN-APAR-01` (nguồn DSO deep-link) CHƯA bootstrap trong registry** — không có screen key
  `fn-apar-*`. Coder Phase 2 chỉ mock giá trị DSO nội bộ trong `cfo007.a.vm.ts`, KHÔNG tạo route thật
  sang APAR và không tạo `navigateToScreenId` trỏ tới key chưa tồn tại.
- Semantic Metric Layer chưa tồn tại (P1) — GiaTriCongTy phải tạm đọc lại thủ công từ CFO-01/02 (mock
  hard-code, không có tầng tính chung).
- Setting riêng cho benchmark (P2) — chỉ tách khi panel cấu hình nhúng tại chỗ không còn đủ; Phase 0/BA
  hiện tại KHÔNG tạo thêm SET-CFO-05, panel cấu hình vẫn nhúng trong chính màn này.

---

## 10. Cross-reference dữ liệu (bắt buộc Coder dùng đúng, không bịa độc lập)

- **GiaTriCongTy phải khớp đúng số đã sync ở màn nguồn:** ROE = 18,5% (`fn-cfo-001`), Z″ kỳ hiện tại =
  2,71 (`fn-cfo-002`) — không tính lại độc lập tại màn này.
- Trend điểm xếp hạng tổng thể 8Q: Δ P52→P68 (+16 điểm) — dùng đúng số này cho dòng chú thích dưới
  chart.
- DSO nguồn deep-link (MAIN-APAR-01) chưa có số liệu thật bootstrap — Coder tự đặt 1 giá trị mock hợp
  lý (ghi rõ trong comment VM là "mock độc lập, chưa nối APAR thật khi module đó bootstrap").

---

*Cập nhật khi phát hiện bug mới — thêm Case + TM tương ứng.*

---

## Kiến thức cần trước khi phát triển BE thật

- **API contract:** `GET /cfo/benchmark?industry=&metrics=&periodId=`, `GET /cfo/benchmark/trend?metric=overall&from=&to=`, `POST /cfo/benchmark/peers` — cần schema percentile theo ngành VSIC và danh sách đối thủ tự khai.
- **Công thức tài chính cần xác nhận:** cách tính "Điểm xếp hạng tổng thể" (trung bình percentile các metric có mapping ngành, loại bỏ metric thiếu ngưỡng thay vì mặc định 50) và chiều tính percentile ngược cho DSO/Đòn bẩy — cần CFO xác nhận phương pháp luận trước khi có engine thật.
- **Nguồn dữ liệu thật — quyết định lớn nhất màn này:** nguồn benchmark ngành hiện là placeholder (StoxPlus/Vietstock) — cần quyết định mua dữ liệu ngành trả phí hay tự thu thập/tổng hợp theo mã VSIC trước khi có BE thật; Semantic Metric Layer chưa tồn tại nên GiaTriCongTy phải đọc thủ công từ CFO-01/02 (cần tầng tính chỉ số chung khi có nhiều màn cùng tham chiếu 1 giá trị); DSO nguồn deep-link MAIN-APAR-01 chưa bootstrap, hiện mock độc lập.
- **Ngưỡng/cấu hình pháp lý:** không có ngưỡng pháp lý riêng cho màn này.
