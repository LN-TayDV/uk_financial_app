# business-analysis — fn-form-001 (MAIN-FORM-01 — Thư viện Công thức)

> Bổ sung [workflow.md](./workflow.md). BA + Coder đọc khi phân tích task.
> SPEC nguồn: [`fn-screen/spa/MAIN-FORM-01/SPEC.md`](../../../../../../skills/fn-screen/spa/MAIN-FORM-01/SPEC.md)
> **Ma trận test thao tác:** [test-matrix.md](./test-matrix.md)

---

## 1. Tổng quan nghiệp vụ

### 1.1 Màn hình làm gì

Tra cứu công thức tài chính (catalog curated 39/510, nhóm theo 5 phase Ross) — xem biểu thức, mô
tả, biến đầu vào, tính thử với số thật, và lộ trình nhân bản/đóng băng.

Là **CFO**, tôi muốn **tìm công thức #30 ROE và tính thử với số BCTC**, để **hiểu và kiểm chứng kết
quả trên màn Dupont**.

Loại màn: **Main** · Persona chính: CFO, KTT, QTV · Priority MVP: P0 · Độ chín SPEC: A

### 1.2 Luồng end-to-end (Phase 0 — mock, chưa BE)

```
Mở màn → form001.a.vm.ts nạp catalog mock (39 công thức, field §2 dưới đây)
       → user lọc theo Nhóm/Tìm kiếm → chọn dòng → Panel chi tiết
       → Tính thử (chỉ P1 + #186/#187 P2 có compute() thật, còn lại báo "chưa hỗ trợ")
       → Nhân bản → navigateToScreenId('FORM002_A') · Đóng băng → toggle trạng thái client-side
(Chưa có bước Save/API thật — toàn bộ là FE-only cho tới khi user duyệt thiết kế BE riêng — domain FORM là new-logic)
```

---

## 2. Phân tích theo Field/Control

*(Đổi từ "Phân tích theo API" — chưa có API thật, phân tích theo field/control trong SPEC §5.)*

### 2.1 Field/control chính (nguồn: SPEC §5)

| Mã field | Nhãn VN | Kiểu | BB | Nguồn/Ghi chú |
|---|---|---|---|---|
| BoLocNhom | Nhóm | Tab/button-toggle | | 5 phase P1–P5 (đúng `formulas-map.md` §1, không phải 7 tab như `index.html` mock cũ) |
| TuKhoa | Tìm kiếm | Text | | Tên hoặc # |
| MaCongThuc | Mã | Số | ✓ | #1–#510 (curated 39 mục — xem §10) |
| TenCongThuc | Tên | Text | ✓ | Tiếng Việt |
| NhomCongThuc | Nhóm | Text | | P1–P5 |
| TrangThai | Trạng thái | Badge | | Hoạt động/Đóng băng |
| PhienBan | Phiên bản | Text | | v1.0 cố định (mock) |
| CongThucToan | Biểu thức | Text (không LaTeX render) | | Panel chi tiết |
| BienDauVao | Biến đầu vào | List link | | → `fn-form-101` |
| ViDuSo / Tính thử | Kết quả + log bước | Số + text | | Chỉ compute() thật cho công thức P1 + #186/#187 |

### 2.2 Quy tắc & validation (nguồn: SPEC §8 — áp dụng client-side khi mock)

1. Chỉ công thức Hoạt động hiển thị đầy đủ; Đóng băng vẫn xem được nhưng không sửa (màn này không có sửa nội dung, chỉ có FORM-02).
2. Tính thử dùng số DATA-02 mock (2026-Q2) hoặc SYS-102 (thuế suất) — không nhập tay tự do (khác chút so SPEC §8 rule 2 "nhập tay" — MVP curated demo dùng số cố định, ghi rõ ở §9).
3. Đóng băng → badge đổi, không cho Nhân bản field nội dung khác (Coder chỉ cần đổi badge, không cần khoá nút Nhân bản vì "Nhân bản" tạo bản sao mới, không sửa bản gốc).

### 2.3 Hành động (nguồn: SPEC §7)

| Nút | Kết quả | Quyền |
|---|---|---|
| Tính thử | Hiện kết quả + log bước (nếu có compute) hoặc thông báo "chưa hỗ trợ" | CFO+ |
| Nhân bản | `navigateToScreenId('FORM002_A')` | QTV (MVP: không chặn theo role — chưa có RBAC thật) |
| Đóng băng | Toggle trạng thái client-side | QTV (như trên) |
| Biến đầu vào (link) | `navigateToScreenId('FORM101_A')` | Tất cả |

### 2.4 API dự kiến (nguồn: SPEC §9 — KHÔNG được tạo ở Phase 2, chỉ tham chiếu đặt tên method VM)

| Method | Resource |
|---|---|
| GET | /formulas?group=&q=&status= |
| GET | /formulas/{id} |
| POST | /formulas/{id}/evaluate |
| GET | /formulas/{id}/dependency-graph |

### 2.5 Empty / Error / Stale (nguồn: SPEC §10)

| State | Copy VN |
|---|---|
| Không kết quả tìm | "Không tìm thấy công thức." |
| Công thức chưa hỗ trợ Tính thử | "Chưa hỗ trợ Tính thử — công thức cần biến nguồn chưa bootstrap (thị trường/CFO)." |

---

## 3. FE vs BE validation gap

**N/A — BE chưa tồn tại**, validation hiện chỉ ở FE theo SPEC.md §8 ở trên.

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
- [ ] **Bài học 1 (bắt buộc):** chỉ dùng file style `.css`, KHÔNG BAO GIỜ tạo `.scss`
- [ ] **Bài học 2 (bắt buộc):** KHÔNG tạo `*.prod-entry.ts` thủ công
- [ ] **Bài học 3 (bắt buộc):** golden pattern `@Bean`/`defineScreenRegistration` + `class extends ScreenModel`, xem `view/cf/101/a/` hoặc `view/gov/001/a/` làm ví dụ thật đã build được
- [ ] Sau code: `npm run uk -- sync` để đăng ký `form/001/a` vào routing catalog trước khi `@Bean` resolve được

---

## 6. Case regression theo loại thay đổi

| Sửa ở | Test bắt buộc | TM (test-matrix §3) |
|-------|---------------|----------------------|
| Đổi catalog/field/layout chính | TM-01-*, TM-02-01 | render + filter/tab |
| Đổi copy empty state | TM-07-01 | copy đúng SPEC §10 |
| Đổi logic Tính thử/Nhân bản/Đóng băng | TM-05-01 | field/kết quả đúng |

---

## 7. Ma trận test theo thao tác

> **File đầy đủ:** [test-matrix.md](./test-matrix.md)

| OP | Thao tác | Bug dự đoán chính | TM đại diện |
|----|----------|---------------------|-------------|
| OP-01 | Load màn | Thiếu field/catalog sai số | TM-01-01 |
| OP-02 | Đổi tab nhóm/tìm kiếm | Không filter đúng | TM-02-01 |
| OP-05 | Tính thử / Nhân bản / Đóng băng | Sai kết quả/không điều hướng | TM-05-01 |
| OP-07 | Empty state (tìm không thấy) | Copy sai | TM-07-01 |

**BA §9:** repro → OP → TM regression từ test-matrix §3.

---

## 8. UAT tối thiểu (nguồn SPEC §11)

| ID | Given | When | Then |
|---|---|---|---|
| UAT-FORM01-01 | Tìm #30 | Mở | Panel Dupont ROE hiện đủ biểu thức/mô tả/biến |
| UAT-FORM01-02 | Bấm Tính thử #30 | Modal/panel | Kết quả = 22.5% (khớp DATA-02 2026-Q2 — xem §9 vì CFO-01 chưa bootstrap) |
| UAT-FORM01-03 | Chọn #88 WACC | Tính thử | Hiện "chưa hỗ trợ" (thiếu biến thị trường) |

---

## 9. Điểm mơ hồ trong SPEC.md (review khi BA)

- **UAT-FORM01-02 gốc ghi "khớp CFO-01"** — module CFO/Dupont **chưa bootstrap** trong registry (không có `fn-cfo-*`). Đổi đối chiếu sang chính số BCTC gốc DATA-02 (2026-Q2): #30 Dupont ROE = 22.5% = #24 ROE trực tiếp (LNST/VCSH = 45/200) — đối xứng nội bộ dùng làm bằng chứng đúng thay vì so với màn chưa tồn tại.
- **"Lộ trình phụ thuộc (graph)" SPEC §6** — không dựng thư viện graph mới (vi phạm "component luôn dùng lại"); MVP hiện tại chỉ có "Biến đầu vào" dạng link sang FORM-101, chưa có sơ đồ phụ thuộc dạng đồ thị. Ghi nhận thiếu, không tự chế component.
- **7 tab theo `index.html` mock cũ** — thay bằng 5 nhóm P1–P5 đúng SSOT `formulas-map.md` §1 (đã lệch khỏi tab cũ, nhưng đúng nguồn dữ liệu chính thức, tránh bịa dải # không có thật).
- **Nhóm P4 "Học thuật" (#406–455) không có mục nào trong `formulas-map.md`** — catalog để trống nhóm này (empty state khi lọc P4), không dựng công thức giả cho đủ số.
- **"Tính thử" SPEC §7 ghi "Modal nhập biến"** — Coder cài đặt bằng panel toggle trong chính trang (không tạo `ScreenModal` riêng vì chỉ hiển thị kết quả/log, không cần input phức tạp cho P1) — đơn giản hoá hợp lý, không đổi hành vi nghiệp vụ.

---

## 10. Ghi chú khớp số liệu (mock, không tự bịa)

**Nguồn số liệu:** toàn bộ `Tính thử` P1 (#1,2,4,10,11,12,13,17,19,22,23,24,25,30) dùng **trực tiếp**
`view/data/002/a/data002.a.vm.ts` `PERIOD_VALUES['2026-Q2']` (và `2026-Q1` cho #2 ΔNWC — field `WC`).
`#186`/`#187` (Thuế TNDN/NOPAT) dùng thêm `view/sys/102/a/sys102.a.vm.ts` `thueSuatTNDN = 20%`.
Catalog nguồn tên/số công thức: `.claude/skills/fn-screen/catalog/formulas-map.md` §1–§2 — không tự
đặt tên/số công thức ngoài danh sách đó. 39 công thức curated, không phải đủ 510 (ghi rõ trong tiêu
đề file VM).

---

*Cập nhật khi phát hiện bug mới — thêm Case + TM tương ứng.*

---

## Kiến thức cần trước khi phát triển BE thật

- **API contract:** `GET /formulas?group=&q=&status=`, `GET /formulas/{id}`, `POST /formulas/{id}/evaluate`, `GET /formulas/{id}/dependency-graph` — cần thiết kế schema catalog thật (39 công thức curated hiện tại chỉ là tập con của 510).
- **Quy tắc nghiệp vụ:** quyết định mở rộng catalog từ 39 lên đủ 510 công thức hay giữ curated; cơ chế "Tính thử" cho các công thức ngoài P1 (hiện chỉ P1 + #186/#187 có `compute()` thật, còn lại báo "chưa hỗ trợ") cần công thức BE thật cho từng nhóm P2-P5.
- **Nguồn dữ liệu thật:** biến đầu vào khi Tính thử hiện chỉ lấy 1 kỳ mock (2026-Q2 từ DATA-002) — cần API BCTC nhiều kỳ/nhiều DN thật; RBAC ai được Nhân bản/Đóng băng công thức (MVP hiện không chặn theo role).
- **Cấu hình/pháp lý:** không có ngưỡng pháp lý; cần chốt sơ đồ phụ thuộc dạng graph (SPEC §6, hiện chỉ có link "Biến đầu vào" đơn giản) nếu cần trực quan hoá đầy đủ.
