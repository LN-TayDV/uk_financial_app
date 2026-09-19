# business-analysis — fn-form-102 (SET-FORM-02 — Môi trường Kiểm thử Công thức)

> Bổ sung [workflow.md](./workflow.md). BA + Coder đọc khi phân tích task.
> SPEC nguồn: [`fn-screen/spa/SET-FORM-02/SPEC.md`](../../../../../../skills/fn-screen/spa/SET-FORM-02/SPEC.md)
> **Ma trận test thao tác:** [test-matrix.md](./test-matrix.md)

---

## 1. Tổng quan nghiệp vụ

### 1.1 Màn hình làm gì

Chạy thử một công thức mẫu với giá trị biến tuỳ chỉnh — so sánh kết quả thực tế với kỳ vọng
(PASS/FAIL theo epsilon), hiển thị log từng bước tính, và lưu lại thành test case regression.

Là **KTT**, tôi muốn **test #4 OCF với số mẫu và lưu test case**, để **đảm bảo engine khớp Excel
trước go-live**.

Loại màn: **Setting** · Persona chính: KTT, CFO, QTV · Priority MVP: P1 · Độ chín SPEC: B

### 1.2 Luồng end-to-end (Phase 0 — mock, chưa BE)

```
Mở màn → form102.a.vm.ts nạp 5 công thức mẫu (buildFormulas(), tập con công thức compute() thật
       của form001.a.vm.ts) → mặc định chọn #4 OCF → Chọn công thức → nạp giá trị biến mặc định
       (từ data002.a.vm.ts PERIOD_VALUES['2026-Q2']) → Nhập/sửa giá trị biến → [Chạy thử]
       → compute() + buoc() sinh log → so PASS/FAIL với Kỳ vọng → [Lưu test case] → thêm vào
       danh sách test case đã lưu (client-side, chưa persist BE)
```

---

## 2. Phân tích theo Field/Control

### 2.1 Field/control chính (nguồn: SPEC §5)

| Mã field | Nhãn VN | Kiểu | BB | Nguồn/Ghi chú |
|---|---|---|---|---|
| CongThucChon | Công thức | Dropdown | ✓ | `congThucOptions` — 5 công thức, mặc định `#4` OCF |
| GiaTriBien | Giá trị biến | Dynamic form (số) | ✓ | `nts-number-editor` theo `bienList` của công thức đã chọn |
| KetQuaThucTe | Kết quả thực tế | Số out | | Kết quả `compute()` sau khi Chạy thử |
| KetQuaKyVong | Kỳ vọng | Số | | Mặc định lấy bằng kết quả lần Chạy thử đầu, user có thể sửa để test FAIL |
| PassFail | PASS/FAIL | Badge | | So `KetQuaThucTe` với `KetQuaKyVong`, ngưỡng lệch `EPSILON_PERCENT = 0.5%` |
| LogTungBuoc | Nhật ký bước | Text out (list) | | `buoc()` của từng công thức, hiển thị dạng `<ol>` |

**5 công thức mẫu (tập con `form001.a.vm.ts`, chỉ những công thức đã có `compute()` thật):**
`#1` Vốn lưu động ròng (NWC), `#4` Dòng tiền HĐKD (OCF, Ross), `#11` Hệ số thanh toán hiện hành
(Current ratio), `#17` Kỳ thu tiền bình quân (DSO), `#30` Phân tích Dupont (ROE). Giá trị biến mặc
định khớp `data002.a.vm.ts` `PERIOD_VALUES['2026-Q2']` (CA=260 tỷ, CL=200 tỷ, OCF(B03)=35,3 tỷ,
AR=50 tỷ, DoanhThu=300 tỷ, LNST=45 tỷ, TS=420 tỷ, VCSH=200 tỷ).

### 2.2 Quy tắc & validation (nguồn: SPEC §8)

1. PASS khi `|thực tế − kỳ vọng| / kỳ vọng < 0,5%` (hằng số `EPSILON_PERCENT`); nếu kỳ vọng = 0 thì
   PASS chỉ khi thực tế cũng = 0.
2. Log hiển thị từng bước tính (NWC, OCF, Current ratio, DSO, Dupont) — mỗi công thức có `buoc()`
   riêng sinh chuỗi diễn giải bằng tiếng Việt, định dạng số `toLocaleString('vi-VN')`.
3. Thiếu biến đầu vào (`null`/`undefined`) → chặn Chạy thử, báo lỗi "Nhập đủ biến đầu vào."
4. Đổi công thức (`chonCongThuc()`) reset toàn bộ trạng thái chạy thử trước đó (kết quả, log,
   kỳ vọng, cờ đã chạy, lỗi).

### 2.3 Hành động (nguồn: SPEC §7)

| Nút | Kết quả | Quyền |
|---|---|---|
| Chạy thử | `chayThu()` — validate đủ biến, evaluate + sinh log, set PASS/FAIL | KTT, CFO, QTV |
| Lưu test case | `luuTestCase()` — chỉ bật khi `daChayThu = true`, push vào `testCases` (mock, local) | QTV |

### 2.4 API dự kiến (nguồn: SPEC §9 — KHÔNG được tạo ở Phase 2)

| Method | Resource |
|---|---|
| POST | `/formulas/{id}/test-run` |
| GET/POST | `/formulas/test-cases` |

### 2.5 Empty / Error / Stale (nguồn: SPEC §10)

| State | Copy VN |
|---|---|
| Thiếu biến | "Nhập đủ biến đầu vào." |
| FAIL | Badge đỏ (`form102-a-badge--fail`) — chênh lệch số hiển thị qua 2 dòng Thực tế/Kỳ vọng |

---

## 3. FE vs BE validation gap

**N/A — BE chưa tồn tại.**

---

## 4. Rủi ro Entity

**N/A — chưa có entity thật**, xem [risk-matrix.md](./risk-matrix.md).

---

## 5. Checklist Coder

- [ ] Đọc SPEC.md §5 trước khi đặt tên field trong VM
- [ ] workflow-coder-map 🔒 (không tạo BE)
- [ ] test-matrix TM theo BA §9
- [ ] **Không tạo API/entity mới — chỉ Vue hoá UI với mock data**
- [ ] Tái dùng component `nts-*` theo catalog, không tạo mới
- [ ] **Bài học 1 (bắt buộc):** chỉ `.css`, KHÔNG BAO GIỜ `.scss`
- [ ] **Bài học 2 (bắt buộc):** KHÔNG tạo `*.prod-entry.ts` thủ công
- [ ] **Bài học 3 (bắt buộc):** golden pattern `@Bean`/`defineScreenRegistration` + `class extends ScreenModel`
- [ ] 5 công thức + `compute()`/`buoc()` phải khớp logic thật của `form001.a.vm.ts` (không tự chế công thức mới)
- [ ] Sau code: `npm run uk -- sync`

---

## 6. Case regression theo loại thay đổi

| Sửa ở | Test bắt buộc | TM (test-matrix §3) |
|-------|---------------|----------------------|
| Đổi danh mục công thức mẫu | TM-01-*, TM-05-* | render + chạy thử |
| Đổi `EPSILON_PERCENT` hoặc rule PASS/FAIL | TM-05-02, TM-05-03 | PASS/FAIL |
| Đổi validate thiếu biến | TM-05-01 | Chạy thử |

---

## 7. Ma trận test theo thao tác

> **File đầy đủ:** [test-matrix.md](./test-matrix.md)

| OP | Thao tác | Bug dự đoán chính | TM đại diện |
|----|----------|---------------------|-------------|
| OP-01 | Load màn | Mặc định sai công thức/biến | TM-01-01 |
| OP-03 | Chọn công thức khác | Không reset trạng thái cũ | TM-03-01 |
| OP-05 | Chạy thử | Sai compute/log, sai PASS/FAIL | TM-05-01..03 |
| OP-06 | Lưu test case | Lưu khi chưa chạy thử | TM-06-01 |

---

## 8. UAT tối thiểu (nguồn SPEC §11)

| ID | Given | When | Then |
|---|---|---|---|
| UAT-SETFORM02-01 | `#4` OCF sample | Chạy thử | PASS + log bước |
| UAT-SETFORM02-02 | Kỳ vọng sai | Chạy | FAIL hiển thị |

---

## 9. Điểm mơ hồ trong SPEC.md (review khi BA)

- **SPEC §12 mục 1 đề xuất "Portfolio: MERGE → FORM-01"** (gộp panel Tính thử vào FORM-01) — Coder
  đã build màn `fn-form-102` **độc lập** theo đúng screen key registry, không MERGE. Giữ nguyên vì
  registry đã chốt `fn-form-102` là màn riêng — không tự ý gộp lại khi chưa có xác nhận user.
- **SPEC §9 liệt kê API `POST /formulas/{id}/test-run`** — Phase 0 mock không có `{id}` thật, VM dùng
  trực tiếp `maCongThuc` (number) làm khoá chọn công thức trong danh mục nội bộ — không phải bịa API,
  chỉ là mock-hoá tham chiếu.
- **Suite test CI (SPEC §12 mục 2)** — P1/optional, KHÔNG bắt buộc Phase 2; ngoài phạm vi FE hiện tại.

---

*Cập nhật khi phát hiện bug mới — thêm Case + TM tương ứng.*

---

## Kiến thức cần trước khi phát triển BE thật

- **API contract:** `POST /formulas/{id}/test-run`, `GET/POST /formulas/test-cases` — cần `{id}` thật thay vì `maCongThuc` nội bộ hiện dùng làm khóa; schema lưu test case regression (kỳ vọng, biến, log bước) để tái sử dụng cho suite CI (SPEC §12 mục 2, P1/optional).
- **Quy tắc nghiệp vụ:** ngưỡng `EPSILON_PERCENT = 0.5%` để xác định PASS/FAIL cần KTT xác nhận đây có đúng dung sai chấp nhận được khi so khớp Excel/engine thật hay cần điều chỉnh.
- **Nguồn dữ liệu thật:** 5 công thức mẫu (NWC/OCF/Current ratio/DSO/Dupont) và giá trị biến mặc định hiện lấy từ 1 kỳ mock (2026-Q2) — cần mở rộng khi có nhiều kỳ/nhiều công thức có `compute()` thật hơn.
- **Cấu hình/pháp lý:** không có ngưỡng pháp lý riêng.
