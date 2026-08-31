# business-analysis — fn-form-101 (SET-FORM-01 — Quản lý Biến số Hệ thống)

> Bổ sung [workflow.md](./workflow.md). BA + Coder đọc khi phân tích task.
> SPEC nguồn: [`fn-screen/spa/SET-FORM-01/SPEC.md`](../../../../../../skills/fn-screen/spa/SET-FORM-01/SPEC.md)
> **Ma trận test thao tác:** [test-matrix.md](./test-matrix.md)

---

## 1. Tổng quan nghiệp vụ

### 1.1 Màn hình làm gì

Định nghĩa biến `{DoanhThu}`, `{LNST}`… — kiểu, nguồn BCTC hoặc nhập tay — dùng trong engine công thức FORM-01/02/SET-FORM-02.

Là **QTV**, tôi muốn **map biến DoanhThu tới B02 dòng DT**, để **công thức tự lấy số từ DATA khi evaluate**.

Loại màn: **Setting** · Persona chính: CFO, QTV · Priority MVP: P1 · Độ chín SPEC: C

### 1.2 Luồng end-to-end (Phase 0 — mock, chưa BE)

```
Mở màn → form101.a.vm.ts nạp 14 biến chuẩn (buildDefaultVariables(), map trực tiếp field flat DATA-02)
       → CRUD list+form (pattern cf101.a) → Thêm/Sửa/Xóa client-side
(Chưa có bước Save/API thật — domain FORM là new-logic)
```

---

## 2. Phân tích theo Field/Control

### 2.1 Field/control chính (nguồn: SPEC §5)

| Mã field | Nhãn VN | Kiểu | BB | Nguồn/Ghi chú |
|---|---|---|---|---|
| MaBien | Mã biến | Text | ✓ | `{DoanhThu}` unique, regex `^\{[A-Za-z0-9_]+\}$` |
| TenBien | Tên hiển thị | Text | ✓ | |
| KieuDuLieu | Kiểu | Dropdown | ✓ | Tiền/%/Số/Ngày |
| NguonDuLieu | Nguồn | Dropdown | ✓ | BCTC/Nhập tay/API |
| DuongDanBCTC | Chỉ tiêu BCTC/SYS | Text | BB nếu Nguồn=BCTC | vd `DATA-02 · DT` |
| MoTa | Mô tả | Text | | |
| DungBoiCongThuc | Đang dùng bởi | computed (readonly) | | Mảng mã công thức FORM-01, chặn xoá nếu còn Hoạt động |

**Biến chuẩn (14 biến — map trực tiếp field flat của `data002.a.vm.ts`):** `{DoanhThu}`, `{LNST}`,
`{EBIT}`, `{TS}`, `{VCSH}`, `{CA}`, `{CL}`, `{AR}`, `{AP}`, `{Tien}`, `{WC}`, `{OCF}`, `{FCF}`,
`{ThueSuatTNDN}` (biến duy nhất nguồn `API` → `sys102.a.vm.ts`).

### 2.2 Quy tắc & validation (nguồn: SPEC §8)

1. MaBien format `{Name}` unique.
2. Nguồn BCTC → bắt buộc DuongDanBCTC.
3. Không xóa biến đang dùng công thức Hoạt động (`dungBoiCongThuc.length > 0` → chặn, báo `#n`).

### 2.3 Hành động (nguồn: SPEC §7)

| Nút | Kết quả | Quyền |
|---|---|---|
| Lưu | Persist client-side (validate rule 1/2) | QTV, CFO |
| Hủy | Discard, đóng form | |
| Thêm biến | Form trống mới | QTV |
| Xóa biến | Validate rule 3 trước khi confirm | QTV |

### 2.4 API dự kiến (nguồn: SPEC §9 — KHÔNG được tạo ở Phase 2)

| Method | Resource |
|---|---|
| GET/PUT | /settings/form/variables |

### 2.5 Empty / Error / Stale (nguồn: SPEC §10)

| State | Copy VN |
|---|---|
| Xóa biến in-use | "Biến đang được công thức #n sử dụng." |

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
- [ ] Tái dùng component `nts-*` theo catalog (pattern CRUD list+form của `cf101.a`), không tạo mới
- [ ] **Bài học 1 (bắt buộc):** chỉ `.css`, KHÔNG BAO GIỜ `.scss`
- [ ] **Bài học 2 (bắt buộc):** KHÔNG tạo `*.prod-entry.ts` thủ công
- [ ] **Bài học 3 (bắt buộc):** golden pattern `@Bean`/`defineScreenRegistration` + `class extends ScreenModel`, xem `view/cf/101/a/`
- [ ] Sau code: `npm run uk -- sync`

---

## 6. Case regression theo loại thay đổi

| Sửa ở | Test bắt buộc | TM (test-matrix §3) |
|-------|---------------|----------------------|
| Đổi danh mục biến chuẩn | TM-01-*, TM-05-* | render + CRUD |
| Đổi rule validate | TM-05-01, TM-05-02 | Lưu/Xóa |

---

## 7. Ma trận test theo thao tác

> **File đầy đủ:** [test-matrix.md](./test-matrix.md)

| OP | Thao tác | Bug dự đoán chính | TM đại diện |
|----|----------|---------------------|-------------|
| OP-01 | Load màn | Thiếu biến/sai field | TM-01-01 |
| OP-05 | Thêm/Sửa/Xóa | Validate sai | TM-05-01 |
| OP-07 | Xóa biến in-use | Copy sai | TM-07-01 |

---

## 8. UAT tối thiểu (nguồn SPEC §11)

| ID | Given | When | Then |
|---|---|---|---|
| UAT-SETFORM01-01 | Map `{DoanhThu}`→DT | Evaluate #30 (ở FORM-01) | Lấy đúng BCTC (DT=300B, 2026-Q2) |
| UAT-SETFORM01-02 | Trùng MaBien | Lưu | Lỗi unique |

---

## 9. Điểm mơ hồ trong SPEC.md (review khi BA)

- **Wire §4 SPEC ghi "invented"** — form nằm dưới grid trong cùng trang (giống pattern `cf101.a`),
  không phải modal riêng — nhất quán với golden pattern đã build (CF-101), không cần hỏi lại.
- **`{ThueSuatTNDN}`** không có trong 4 biến chuẩn liệt kê ở SPEC §5 ("DoanhThu, CA, CL, LNST…")
  nhưng **cần thiết** để FORM-01 #186/#187 tính thật (link SYS-102) — bổ sung hợp lý theo yêu cầu
  domino "khớp SYS/DATA đã bootstrap", không phải bịa biến vô căn cứ.
- **Catalog biến seed 510+ (SPEC §12 mục 2)** — P1/optional, KHÔNG bắt buộc Phase 2; MVP chỉ seed
  14 biến đủ dùng cho catalog curated 39 công thức của FORM-01.

---

*Cập nhật khi phát hiện bug mới — thêm Case + TM tương ứng.*

---

## Kiến thức cần trước khi phát triển BE thật

- **API contract:** `GET/PUT /settings/form/variables` — cần schema CRUD biến (mã, tên, kiểu, nguồn, đường dẫn BCTC/SYS, danh sách công thức đang dùng).
- **Quy tắc nghiệp vụ:** rule "không xóa biến đang dùng công thức Hoạt động" cần kiểm tra chéo thật với bảng công thức (FORM-01/02) thay vì mảng `dungBoiCongThuc` mock tĩnh.
- **Nguồn dữ liệu thật:** mapping biến (`{DoanhThu}`, `{LNST}`...) hiện trỏ thẳng field flat của 1 kỳ mock DATA-002 — cần cơ chế mapping thật tới chỉ tiêu BCTC theo từng kỳ/từng DN khi DATA module có BE; quyết định có seed catalog biến đầy đủ 510+ (SPEC §12 mục 2, hiện P1/optional) hay giữ 14 biến chuẩn.
- **Cấu hình/pháp lý:** không có ngưỡng pháp lý; cần chốt RBAC ai được Thêm/Sửa/Xóa biến hệ thống.
