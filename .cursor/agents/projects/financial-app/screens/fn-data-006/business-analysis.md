# business-analysis — fn-data-006 (MAIN-DATA-06 — Nạp lịch sử đa kỳ (bulk))

> Bổ sung [workflow.md](./workflow.md). BA + Coder đọc khi phân tích task.
> SPEC nguồn: [`fn-screen/spa/MAIN-DATA-06/SPEC.md`](../../../../../../skills/fn-screen/spa/MAIN-DATA-06/SPEC.md)
> **Ma trận test thao tác:** [test-matrix.md](./test-matrix.md)

---

## 1. Tổng quan nghiệp vụ

### 1.1 Màn hình làm gì

Nạp đồng bộ nhiều periodId cùng lúc (BCTC bắt buộc) — nền tảng cho CFO/TS RANGE và spine không lỗ kỳ.

Là **KTT**, tôi muốn **upload một file Excel nhiều quý BCTC**, để **phân tích Dupont 8 quý và TS Hub không thiếu cột giữa dải**.

Loại màn: **Main** · Persona chính: KTT, QTV · Priority MVP: P0 · Độ chín SPEC: A

### 1.2 Luồng end-to-end (Phase 0 — mock, chưa BE)

```
Mở màn → data006.a.vm.ts nạp mock data theo field §2 dưới đây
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
| NguonBulk | Loại nguồn | Dropdown | ✓ | Excel / JSON / API |
| Grain | Grain đích | Radio | ✓ | M/Q/Y |
| TuKy / DenKy | Dải spine | Period | ✓ | Max MaxHistory hệ thống (tự quản tại đây) |
| PreviewMatrix | Ma trận kỳ×field | Grid |  |  |
| TrangThaiKy | OK / Thiếu / Trống | Badge |  |  |
| TrungVersion | Trùng CERT? | Badge |  | H-05 |
| GhiDeNhap | Ghi đè nháp | Checkbox |  |  |


### 2.2 Quy tắc & validation (nguồn: SPEC §8 — áp dụng client-side khi mock)

1. H-01: mỗi periods[] = batch con hoặc child period.
2. H-02: CERT theo từng kỳ — bulk ≠ bulk certify.
3. H-03: dải max MaxHistory hệ thống (tự quản tại đây, không còn SET-TS-02).
4. H-04: kỳ trống → flag gap.
5. H-05: trùng periodId đã CERT → chặn; cần GOV reopen.

### 2.3 Hành động (nguồn: SPEC §7)

| Nút | Kết quả | Quyền |
|---|---|---|
| Tải mẫu đa kỳ | Download template | KTT |
| Upload | Parse + preview | KTT, QTV |
| Publish nháp từng kỳ đạt | Partial publish | KTT |
| Publish tất cả OK | Bulk draft | KTT |
| Tạo lỗ kỳ trống | Flag gap trên spine | KTT |


### 2.4 API dự kiến (nguồn: SPEC §9 — KHÔNG được tạo ở Phase 2, chỉ tham chiếu đặt tên method VM)

| Method | Resource |
|---|---|
| POST | /data/bulk/preview |
| POST | /data/bulk/publish |
| GET | /data/bulk/template?grain= |


### 2.5 Empty / Error / Stale (nguồn: SPEC §10)

| State | Copy VN |
|---|---|
| File sai schema | "Không đọc được periods[] — xem mẫu." |
| Toàn bộ kỳ lỗi | "Không có kỳ nào đạt validate." |
| CERT chặn ghi đè | "Kỳ {id} đã chốt — mở lại GOV trước." |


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
| UAT-DATA06-01 | JSON 8 quý OK | Publish all | DATA-01 lịch sử 8/8 BCTC |
| UAT-DATA06-02 | Thiếu 1 quý giữa | Publish + gap | TS hiện — cột đó |
| UAT-DATA06-03 | Kỳ đã CERT | Upload trùng | Chặn ghi đè |
| UAT-DATA06-04 | Dải > max | Upload | Validate từ chối |


---

## 9. Điểm mơ hồ trong SPEC.md (review khi BA)

- 'Wizard GOV chốt dải (bulk certify)' — SPEC §12 ghi 'MAIN-GOV-01 tab G5 — Done', nhưng module GOV **chưa bootstrap** trong registry hiện tại (không có `fn-gov-*`). Coder chỉ mock/no-op cho hành động điều hướng GOV, không tạo route thật; ghi rõ gap này trong workflow-fe-map.md.

---

## 10. Ghi chú độ đủ dữ liệu (mock)

**MÀN QUAN TRỌNG NHẤT VỀ ĐỘ ĐỦ DỮ LIỆU (theo yêu cầu task):** Đây là màn nạp lịch sử đa kỳ — mock BẮT BUỘC dựng dải ≥8 quý (khớp UAT-DATA06-01 'JSON 8 quý OK' + nhu cầu Dupont 8-quý của CFO) và PHẢI có ít nhất 1 kỳ 'Trống'/lỗ giữa dải (khớp UAT-DATA06-02, ví dụ 2024-Q3 theo đúng wireframe SPEC §4) để test H-04 flag gap có ý nghĩa. Preview ma trận kỳ×field trong wireframe mẫu: `2026-Q2` (đủ), `2026-Q1` (thiếu LNST), `2024-Q3` (trống toàn bộ) — Coder nên tái dùng đúng 3 dòng mẫu này làm baseline mock thay vì tự bịa dải khác, để nhất quán với DATA-01 (banner lỗ kỳ) và test case UAT tương ứng.

---

*Cập nhật khi phát hiện bug mới — thêm Case + TM tương ứng.*

---

## Kiến thức cần trước khi phát triển BE thật

- (a) API: `POST /data/bulk/publish` cần chốt "Publish nháp từng kỳ đạt" (partial) và "Publish tất cả OK" (bulk) là 1 endpoint có flag hay 2 endpoint riêng; `POST /data/bulk/preview` cần thiết kế parser thật cho Excel đa sheet / JSON `periods[]` (hiện chỉ đọc tên file, không parse nội dung thật).
- (b) MaxHistory theo grain hiện hard-code trong VM (Q:20, M:60, Y:10, ghi chú "SET-TS-02 đã bỏ, tự quản tại đây") — cần user xác nhận đây có phải giới hạn hệ thống cố định hay cần thành cấu hình (setting) riêng.
- (c) H-05 (trùng periodId đã CERT → chặn, cần GOV reopen) phụ thuộc module GOV (wizard bulk certify G5) hiện chưa bootstrap — cần thiết kế API "reopen kỳ đã chốt" khi GOV có BE thật.
