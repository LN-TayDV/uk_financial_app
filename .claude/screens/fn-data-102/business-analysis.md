# business-analysis — fn-data-102 (SET-DATA-02 — Mapping chỉ tiêu & quy tắc validate)

> Bổ sung [workflow.md](./workflow.md). BA + Coder đọc khi phân tích task.
> SPEC nguồn: [`fn-screen/spa/SET-DATA-02/SPEC.md`](../../../../../../skills/fn-screen/spa/SET-DATA-02/SPEC.md)
> **Ma trận test thao tác:** [test-matrix.md](./test-matrix.md)

---

## 1. Tổng quan nghiệp vụ

### 1.1 Màn hình làm gì

Ánh xạ mã nội bộ ↔ cột file / mã dòng BCTC theo thông tư; quy tắc field bắt buộc theo pack phân tích.

Là **KTT**, tôi muốn **map cột Excel sang chỉ tiêu DT, LNST…**, để **import BCTC tự validate đúng pack Dupont/Z**.

Loại màn: **Setting** · Persona chính: QTV, KTT · Priority MVP: P1 · Độ chín SPEC: C

### 1.2 Luồng end-to-end (Phase 0 — mock, chưa BE)

```
Mở màn → data102.a.vm.ts nạp mock data theo field §2 dưới đây
       → user thao tác theo bảng "Hành động" (§2.3) → xử lý client-side, KHÔNG gọi API thật
       → (nếu có) điều hướng sang màn DATA khác / module khác → router.push mock, KHÔNG tạo route đích nếu module đó chưa bootstrap
(Chưa có bước Save/API thật — toàn bộ là FE-only cho tới khi user duyệt thiết kế BE riêng — domain DATA là new-logic)
```

---

## 2. Phân tích theo Field/Control

*(Đổi từ "Phân tích theo API" — chưa có API thật, phân tích theo field/control trong SPEC §5.)*

### 2.1 Field/control chính (nguồn: SPEC §5)

| Mã field | Nhãn VN | Kiểu | BB | Nguồn/Ghi chú |
|---|---|---|---|---|
| BangMapBCTC | Bảng map BCTC | Grid | ✓ | Theo CheDoKeToan |
| MaNoiBo | Mã nội bộ | Text | ✓ | DT, LNST… |
| CotFile | Cột file | Text | ✓ |  |
| MaDongTT | Mã dòng thông tư | Text |  |  |
| PackFieldRules | Field theo pack | Grid | ✓ | Copy ma trận §2 |
| ChoPhepTinhWCTuCA_CL | Tính WC từ CA−CL | Checkbox |  | Auto WC |


### 2.2 Quy tắc & validation (nguồn: SPEC §8 — áp dụng client-side khi mock)

1. Mã nội bộ unique per TT.
2. Pack rules sync với ma trận DATA-01 §2.
3. Đổi TT → không xóa map cũ tự động.

### 2.3 Hành động (nguồn: SPEC §7)

| Nút | Kết quả | Quyền |
|---|---|---|
| Lưu | Persist mapping | QTV, KTT |
| Hủy | Discard | QTV |
| Import map | Upload map template | QTV |


### 2.4 API dự kiến (nguồn: SPEC §9 — KHÔNG được tạo ở Phase 2, chỉ tham chiếu đặt tên method VM)

| Method | Resource |
|---|---|
| GET/PUT | /settings/data/mapping?regime= |
| GET | /settings/data/pack-rules |


### 2.5 Empty / Error / Stale (nguồn: SPEC §10)

| State | Copy VN |
|---|---|
| Chưa map | "Chưa có mapping — import có thể lỗi cột." |
| Xung đột cột | "Hai mã trùng cột file." |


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

---

## 6. Case regression theo loại thay đổi

| Sửa ở | Test bắt buộc | TM (test-matrix §3) |
|-------|---------------|----------------------|
| Đổi field/layout chính | TM-01-*, TM-02-01 | render + filter/tab |
| Đổi copy empty state | TM-07-01 | copy đúng SPEC §10 |
| Đổi logic action (import/publish/export) | TM-05-01 | field/cột đúng |

---

## 7. Ma trận test theo thao tác

> **File đầy đủ:** [test-matrix.md](./test-matrix.md)

| OP | Thao tác | Bug dự đoán chính | TM đại diện |
|----|----------|---------------------|-------------|
| OP-01 | Load màn | Thiếu field/tab / sai giá trị mock | TM-01-01 |
| OP-02 | Đổi tab/bộ lọc (nếu có) | Không filter đúng | TM-02-01 |
| OP-05 | Action chính (Import/Publish/Lưu) | Thiếu field/không validate | TM-05-01 |
| OP-07 | Empty state | Copy/link sai | TM-07-01 |

**BA §9:** repro → OP → TM regression từ test-matrix §3.

---

## 8. UAT tối thiểu (nguồn SPEC §11)

| ID | Given | When | Then |
|---|---|---|---|
| UAT-SETDATA02-01 | Map DT → col_A | Import BCTC | Giá trị DT đúng |
| UAT-SETDATA02-02 | Bật WC auto | Thiếu WC field | Tính từ CA−CL |


---

## 9. Điểm mơ hồ trong SPEC.md (review khi BA)

- SPEC §12: 'Wire grid edit inline' đã Done — `index.html` có 2 tab thật (Bảng map BCTC + Pack field rules), grid + form edit. Coder theo đúng 2-tab thật, không tự gộp 1 tab.
- Template map theo TT200/133/99 (P0, mock samples) — cần đối chiếu `IMPORT-SCHEMAS.md` khi Coder dựng mock map mẫu, không tự bịa mã dòng thông tư.

---

## 10. Ghi chú độ đủ dữ liệu (mock)

N/A độ sâu lịch sử — nhưng bảng map cần đủ dòng cho toàn bộ field bắt buộc Dupont+Z đã liệt kê ở DATA-02 (DT, LNST, EBIT, TS, VCSH, NO, TS_NHANH, NO_NHANH, LN_GIU_LAI, WC) để tab 'Pack field rules' có nghĩa, không chỉ mock 2-3 dòng.

---

*Cập nhật khi phát hiện bug mới — thêm Case + TM tương ứng.*

---

## Kiến thức cần trước khi phát triển BE thật

- (a) API: `GET/PUT /settings/data/mapping?regime=` cần thiết kế mapping riêng biệt theo từng chế độ kế toán (TT99/TT200/TT133) — 1 bộ map dùng chung hay mỗi regime 1 bộ; `GET /settings/data/pack-rules` hiện chỉ derive từ bảng map (client-side computed), cần chốt có phải BE cũng tính động tương tự hay lưu riêng.
- (b) Rule 3 "đổi TT → không xóa map cũ tự động" cần thiết kế cơ chế versioning mapping theo từng chế độ kế toán khi user đổi TT (giữ lịch sử map cũ để không mất dữ liệu).
- (d) Mã dòng thông tư (`maDongTT`, ví dụ B01-010, B01-020…) hiện chỉ mock theo IMPORT-SCHEMAS.md — cần đối chiếu văn bản pháp lý chính thức của TT99/2025/TT-BTC (mẫu B01/B02/B03) trước khi chốt schema mapping thật.
