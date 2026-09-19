# business-analysis — fn-data-004 (MAIN-DATA-04 — Công nợ mở (Phải thu / Phải trả))

> Bổ sung [workflow.md](./workflow.md). BA + Coder đọc khi phân tích task.
> SPEC nguồn: [`fn-screen/spa/MAIN-DATA-04/SPEC.md`](../../../../../../skills/fn-screen/spa/MAIN-DATA-04/SPEC.md)
> **Ma trận test thao tác:** [test-matrix.md](./test-matrix.md)

---

## 1. Tổng quan nghiệp vụ

### 1.1 Màn hình làm gì

Nạp open items AR/AP chi tiết cho aging, DSO/DPO và feed thu/chi chắc vào CF-02 — không ghi nhận thu/chi kế toán.

Là **KTT**, tôi muốn **import danh sách hóa đơn phải thu/trả còn mở**, để **APAR phân tích và CF dự báo dùng lịch thu/chi thực**.

Loại màn: **Main** · Persona chính: KTT, QTV · Priority MVP: P0 · Độ chín SPEC: B

### 1.2 Luồng end-to-end (Phase 0 — mock, chưa BE)

```
Mở màn → data004.a.vm.ts nạp mock data theo field §2 dưới đây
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
| invoiceId | Mã hóa đơn | Text | ✓ |  |
| DoiTac | Đối tác (KH/NCC) | Text | ✓ |  |
| NgayPhatHanh | Ngày phát hành | Date | ✓ |  |
| HanThanhToan | Hạn thanh toán | Date | ✓ |  |
| SoTienGoc | Số tiền gốc | Tiền | ✓ |  |
| SoTienConNo | Còn nợ | Tiền | ✓ |  |
| QuaHanNgay | Quá hạn (ngày) | Số |  | max(0, asOf−Hạn) — preview map bucket G3 |
| bucket_id | Bucket | Enum |  | Preview theo chuẩn APAR (CURRENT…PD90P) |
| Loai | Phải thu / Phải trả | Tab | ✓ | SRC_AR / SRC_AP |
| asOf | Ngày snapshot | Date | ✓ | EOM khuyến nghị |


### 2.2 Quy tắc & validation (nguồn: SPEC §8 — áp dụng client-side khi mock)

1. V-AR-01/02 từ schemas.
2. Không UX ghi nhận thu/chi — chỉ refresh file/API.
3. Hạn mức SET-APAR-01 dùng trên APAR (master có thể setting).

### 2.3 Hành động (nguồn: SPEC §7)

| Nút | Kết quả | Quyền |
|---|---|---|
| Import | Validate V-AR/AP | KTT, QTV |
| Xem trước | Preview | KTT |
| Publish nháp AR/AP | DATA-01 cập nhật | KTT |
| Xuất lỗi dòng | Excel lỗi | KTT |
| Mở APAR insight | → APAR-01/02 | CFO, KTT |


### 2.4 API dự kiến (nguồn: SPEC §9 — KHÔNG được tạo ở Phase 2, chỉ tham chiếu đặt tên method VM)

| Method | Resource |
|---|---|
| GET | /data/arap?type=AR|AP&asOf= |
| POST | /data/arap/import |
| POST | /data/arap/publish-draft |
| GET | /data/arap/validation-errors |


### 2.5 Empty / Error / Stale (nguồn: SPEC §10)

| State | Copy VN |
|---|---|
| Chưa import | "Chưa có dữ liệu công nợ mở. [Import]" |
| Dòng lỗi | "{n} dòng không hợp lệ — [Xuất lỗi]" |
| Stale asOf | Badge Stale theo SET-DATA-03 |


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
| UAT-DATA04-01 | Sample AR hợp lệ | Publish | DATA-01 AR = Đủ |
| UAT-DATA04-02 | Còn nợ > gốc | Import | Lỗi validate |
| UAT-DATA04-03 | Đủ AR | Mở APAR | Link APAR-01 hoạt động |


---

## 9. Điểm mơ hồ trong SPEC.md (review khi BA)

- 'Mở APAR insight' trỏ sang APAR-01/02 — module APAR **chưa bootstrap** trong registry (không có `fn-apar-*`). Coder chỉ mock router path dự kiến, không tạo route thật; ghi rõ N/A trong workflow-fe-map.
- Import master hạn mức đối tác (SET-APAR, P1) — ngoài phạm vi Phase 2 hiện tại.

---

## 10. Ghi chú độ đủ dữ liệu (mock)

Wire đã khóa theo SPEC §4 (2 tab AR/AP + Import → Preview → Publish nháp, cột `dpd` + bucket preview trước khi đẩy APAR). Mock cần ≥2 bucket khác CURRENT (vd PD30, PD90P) để UAT aging có ý nghĩa khi APAR sau này bootstrap; không bắt buộc dải nhiều kỳ (đây là snapshot asOf, không phải time-series).

---

*Cập nhật khi phát hiện bug mới — thêm Case + TM tương ứng.*

---

## Kiến thức cần trước khi phát triển BE thật

- (a) API: `POST /data/arap/import` cần schema file open items AR/AP (invoiceId, đối tác, ngày phát hành/hạn, gốc/còn nợ); nút "Xuất lỗi dòng" hiện tạo CSV client-side (Blob) — cần chốt đây là export blob từ BE thật (endpoint riêng trả file) hay vẫn giữ xử lý client-side.
- (b) V-AR-01/02 hiện chỉ demo 1 rule (còn nợ > gốc) — cần chốt đầy đủ danh sách rule validate; hạn mức đối tác SET-APAR-01 (master data) chưa thiết kế, cần làm khi module APAR bootstrap.
- (c) Cần tích hợp module APAR (APAR001_A/APAR002_A) hiện chưa bootstrap trong registry — nút "Mở APAR insight" hiện chỉ mock router path; đồng bộ số liệu AR/AP giữa data-002 (field phẳng BCTC) và data-004 (chi tiết open items) khi có BE — hiện chỉ khớp tay bằng comment, cần rule đối chiếu tự động (tổng open items = field AR/AP trên BCTC).
