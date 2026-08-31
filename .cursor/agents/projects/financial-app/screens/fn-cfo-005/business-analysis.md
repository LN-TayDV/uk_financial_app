# business-analysis — fn-cfo-005 (MAIN-CFO-05 — Huy động vốn & Hạn mức tín dụng Ngân hàng)

> Bổ sung [workflow.md](./workflow.md). BA + Coder đọc khi phân tích task.
> SPEC nguồn: [`fn-screen/spa/MAIN-CFO-05/SPEC.md`](../../../../../../skills/fn-screen/spa/MAIN-CFO-05/SPEC.md)
> **Ma trận test thao tác:** [test-matrix.md](./test-matrix.md)

---

## 1. Tổng quan nghiệp vụ

### 1.1 Màn hình làm gì

Theo dõi dư nợ và hạn mức cấp tín dụng cho 1 khách hàng (DN) tại từng TCTD theo Luật Các TCTD 2024
Điều 136, cảnh báo khi gần chạm trần, hỗ trợ vay hợp vốn (Syndicated Loan) — trả lời "còn vay thêm
được ngân hàng nào, bao nhiêu".

Là **CFO**, tôi muốn **xem dư nợ và hạn mức còn lại tại từng ngân hàng**, để **quyết định huy động vốn
thêm từ NH nào mà không vi phạm trần tín dụng 1 khách hàng**.

Loại màn: **Main** · Persona chính: CFO · Priority MVP: P1 · Độ chín SPEC: B

### 1.2 Luồng end-to-end (Phase 0 — mock, chưa BE)

```
Mở màn → cfo005.a.vm.ts nạp mock 4 TCTD (dùng chung data với SET-CFO-03/fn-cfo-103)
       → hiển thị KPI tổng dư nợ/hạn mức/% sử dụng + banner NH gần chạm (nếu có)
       → bấm "Đề xuất phương án huy động thêm" → panel xếp hạng NH theo Dư địa còn lại (kèm cảnh báo
         đây là trần lý thuyết, không phải khả năng duyệt thực tế)
       → xử lý client-side, KHÔNG gọi API thật
```

---

## 2. Phân tích theo Field/Control

*(Đổi từ "Phân tích theo API" — chưa có API thật, phân tích theo field/control trong SPEC §5.)*

### 2.1 Field/control chính (nguồn: SPEC §5)

| Mã field | Nhãn VN | Kiểu | BB | Nguồn/Ghi chú |
|---|---|---|---|---|
| TongDuNo | Tổng dư nợ hiện tại | Tiền | | Σ dư nợ mọi TCTD |
| TongHanMucKhaDung | Tổng hạn mức khả dụng | Tiền | | Auto |
| TyLeSuDungBQ | % sử dụng bình quân | % | | Auto |
| TenNganHang | Ngân hàng | Text | ✓ | Danh mục từ SET-CFO-03 (`fn-cfo-103`) |
| DuNoHienTai | Dư nợ hiện tại | Tiền | ✓ | Nguồn: BCTC/NH |
| VonTuCoNH | Vốn tự có của TCTD | Tiền | | Tham chiếu công bố NHNN/BCTC NH |
| TyLeHanMucApDung | % hạn mức áp dụng | % | | Từ SET-CFO-03 — lộ trình VB-11 |
| HanMucToiDa | Hạn mức tối đa | Tiền | | Auto = VonTuCoNH × TyLeHanMucApDung |
| DuDiaConLai | Dư địa còn lại | Tiền | | Auto = HanMucToiDa − DuNoHienTai |
| SGR | Tăng trưởng bền vững (deep-link) | % | | `#146` từ MAIN-CFO-01 |
| LoaiKhoanVay | Loại khoản vay | Enum | ✓ | Song phương / Hợp vốn (Syndicated) |
| TyLeThamGiaTCTD[] | Tỷ lệ tham gia từng TCTD (hợp vốn) | %[] | ✓* | *khi Hợp vốn; Σ=100% |

### 2.2 Quy tắc & validation (nguồn: SPEC §8)

1. HanMucToiDa = VonTuCoNH × TyLeHanMucApDung — trần lý thuyết, KHÔNG phải hạn mức DN chắc chắn được
   cấp (còn phụ thuộc thẩm định tín dụng riêng của từng NH).
2. TyLeHanMucApDung mặc định 12% (giữa lộ trình 14%→10% theo VB-11 Điều 136).
3. DuDiaConLai < 10% HanMucToiDa → badge cảnh báo NH đó "gần hạn mức".
4. Deep-link 2 chiều với MAIN-CFO-01: khi RevGrowth YoY > SGR (#146), CFO-01 hiện banner trỏ sang đây
   (qua MAIN-CFO-08).
5. **Vay hợp vốn:** hạn mức VB-11 áp dụng theo TỪNG TCTD tham gia riêng lẻ — dư nợ hợp vốn phải phân
   bổ theo TyLeThamGiaTCTD[] vào đúng dòng DuNoHienTai từng TCTD trước khi tính HanMucToiDa/DuDiaConLai
   — không cộng dồn 2 lần.

### 2.3 Hành động (nguồn: SPEC §7)

| Nút | Kết quả | Quyền |
|---|---|---|
| Đề xuất phương án huy động thêm | Gợi ý NH còn dư địa nhiều nhất | CFO |
| Xuất Excel | Bảng dư nợ/hạn mức | CFO |
| → SET-CFO-03 | Sửa tham số % hạn mức | CFO, QTV |
| → MAIN-CFO-04 | Xem cơ cấu vốn/APV | CFO |

### 2.4 API dự kiến (nguồn: SPEC §9)

| Method | Resource |
|---|---|
| GET | /cfo/credit-limits?periodId= |
| GET | /settings/cfo/credit-limit-params |

### 2.5 Empty / Error / Stale (nguồn: SPEC §10)

| State | Copy VN |
|---|---|
| Chưa cấu hình TCTD | "Chưa có danh sách TCTD. [Cấu hình SET-CFO-03]" |
| Vượt hạn mức | "Dư nợ vượt hạn mức tính toán — rà soát với NH trước khi vay thêm." |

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
| UAT-CFO05-01 | 4 TCTD, 1 NH ≥ 90% hạn mức | Mở màn | Banner cảnh báo NH đó |
| UAT-CFO05-02 | Đổi % hạn mức ở SET-CFO-03 | Reload | HanMucToiDa mọi NH tính lại |
| UAT-CFO05-03 | RevGrowth > SGR ở CFO-01 | Click banner | Điều hướng đúng MAIN-CFO-05 |

---

## 9. Điểm mơ hồ trong SPEC.md (review khi BA) — ⚠ CẦN USER QUYẾT ĐỊNH

- **Chart dư nợ theo kỳ (P2)** — chưa cần Phase 2.
- **Quyết định BA chưa chốt (P0 — nâng mức, phát hiện Enterprise UI Refactor 19/07/2026):** với dư nợ
  thật của DN (186,5 tỷ) và Tổng tài sản 420 tỷ (`fn-data-002`), tỷ lệ dùng trần VB-11 Điều 136 thực tế
  chỉ ~0,4% ở mọi NH — KHÔNG có NH nào thực sự "gần chạm hạn mức" như thiết kế gốc kỳ vọng. Trần Điều
  136 (giới hạn rủi ro tập trung 1 KH của NGÂN HÀNG, tính theo vốn tự có NH hàng chục nghìn tỷ) không
  phải ràng buộc thực tế với DN quy mô vừa/nhỏ. **2 hướng chưa chốt:**
  (a) giữ màn theo dõi trần VB-11 đúng bản chất pháp lý (ít khi kích hoạt với DN quy mô này, vẫn có giá
      trị nếu DN tăng trưởng lớn/vay hợp vốn nhiều NH), hoặc
  (b) bổ sung field mới "Hạn mức tín dụng NH thực tế đã cấp/thoả thuận" (khác trần lý thuyết) làm chỉ
      số chính cho quyết định "còn vay thêm được bao nhiêu".
  **Coder Phase 2 KHÔNG được tự thêm field (b)** nếu chưa hỏi user — đây là field mới ngoài SPEC §5
  hiện tại, phải dừng và hỏi trước khi code nếu user muốn hướng (b).

---

## 10. Cross-reference dữ liệu (bắt buộc Coder dùng đúng, không bịa độc lập)

- **PHẢI khớp chính xác với `fn-cfo-103` (SET-CFO-03, cùng batch)** — đây là 2 màn dùng chung 1 bộ mock
  TCTD, không tạo 2 bộ số độc lập: VCB VonTuCoNH = 142.000 tỷ ₫ (không phải 670 tỷ — số cũ đã sai và
  sửa), TyLeHanMucApDung = 12%, HanMucToiDa VCB = 142.000 × 12% = **17.040 tỷ ₫** (không phải 80,4 tỷ
  như bug cũ).
- Tổng dư nợ DN thật = 186,5 tỷ ₫; Tổng tài sản = 420 tỷ ₫ (khớp `fn-data-002`) → tỷ lệ dùng trần thực
  tế ~0,4% mọi NH — banner KHÔNG được hiển thị "Vietcombank 88%" (số cũ đã sai và sửa).
- SGR (`#146`) tham chiếu từ `fn-cfo-001` — không tính lại độc lập tại màn này.

---

*Cập nhật khi phát hiện bug mới — thêm Case + TM tương ứng.*

---

## Kiến thức cần trước khi phát triển BE thật

- **API contract:** `GET /cfo/credit-limits?periodId=`, `GET /settings/cfo/credit-limit-params` — cần schema dư nợ/hạn mức theo từng TCTD, kể cả trường hợp vay hợp vốn (phân bổ theo tỷ lệ tham gia).
- **⚠ Quyết định BA chưa chốt (P0, ưu tiên cao nhất màn này):** với dư nợ thật của DN (186,5 tỷ) và Tổng tài sản 420 tỷ, tỷ lệ dùng trần VB-11 Điều 136 chỉ ~0,4% — không NH nào thực sự "gần chạm hạn mức" như thiết kế gốc kỳ vọng. Cần user chọn 1 trong 2 hướng trước khi code BE: (a) giữ màn theo dõi đúng bản chất pháp lý trần Điều 136 (ít khi kích hoạt với DN quy mô vừa/nhỏ), hoặc (b) bổ sung field mới "Hạn mức tín dụng NH thực tế đã cấp/thoả thuận" làm chỉ số chính cho quyết định "còn vay thêm được bao nhiêu" — đây là field ngoài SPEC §5 hiện tại.
- **Nguồn dữ liệu thật:** Vốn tự có từng TCTD (hiện tham chiếu công bố NHNN/BCTC ngân hàng, nhập tay) — cần nguồn cập nhật định kỳ thật; SGR tham chiếu từ CFO-01 (phụ thuộc quyết định hợp nhất bộ số ở `fn-cfo-001`).
- **Ngưỡng/cấu hình pháp lý:** VB-11 (Luật Các TCTD 2024, Điều 136) — % hạn mức áp dụng 1 khách hàng theo lộ trình (mock 12%, giữa 14%→10%) cần xác nhận đúng mốc năm hiện hành; xử lý vay hợp vốn (Syndicated Loan) theo từng TCTD tham gia riêng lẻ cần quy trình phân bổ thật.
