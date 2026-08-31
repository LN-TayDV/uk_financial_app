# business-analysis — fn-data-101 (SET-DATA-01 — Kết nối nguồn & lịch nạp)

> Bổ sung [workflow.md](./workflow.md). BA + Coder đọc khi phân tích task.
> SPEC nguồn: [`fn-screen/spa/SET-DATA-01/SPEC.md`](../../../../../../skills/fn-screen/spa/SET-DATA-01/SPEC.md)
> **Ma trận test thao tác:** [test-matrix.md](./test-matrix.md)

---

## 1. Tổng quan nghiệp vụ

### 1.1 Màn hình làm gì

Cấu hình kênh nạp dữ liệu (file/API), lịch nhắc và owner nhận cảnh báo thiếu/stale.

Là **QTV**, tôi muốn **định nghĩa kênh import và lịch nhắc KTT**, để **dữ liệu được nạp đúng hạn mà không phụ thuộc nhớ tay**.

Loại màn: **Setting** · Persona chính: QTV, KTT · Priority MVP: P1 · Độ chín SPEC: C

### 1.2 Luồng end-to-end (Phase 0 — mock, chưa BE)

```
Mở màn → data101.a.vm.ts nạp mock data theo field §2 dưới đây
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
| KenhNap | Kênh nạp | Dropdown | ✓ | File / API / Email inbox |
| LichNhac | Lịch nhắc nạp | Cron text |  | Gợi ý hàng quý |
| OwnerKTT | Người nhận cảnh báo | User picker | ✓ |  |
| AllowedSourceSystems | Hệ thống nguồn | Multi | ✓ | MISA, Excel… |


### 2.2 Quy tắc & validation (nguồn: SPEC §8 — áp dụng client-side khi mock)

1. OwnerKTT bắt buộc khi bật LichNhac.
2. Ít nhất 1 AllowedSourceSystems.

### 2.3 Hành động (nguồn: SPEC §7)

| Nút | Kết quả | Quyền |
|---|---|---|
| Lưu | Persist config | QTV, KTT |
| Hủy | Discard | QTV |
| Kiểm tra kết nối API | Test stub | QTV |


### 2.4 API dự kiến (nguồn: SPEC §9 — KHÔNG được tạo ở Phase 2, chỉ tham chiếu đặt tên method VM)

| Method | Resource |
|---|---|
| GET/PUT | /settings/data/intake |
| POST | /settings/data/intake/test-connection |


### 2.5 Empty / Error / Stale (nguồn: SPEC §10)

| State | Copy VN |
|---|---|
| Chưa cấu hình | "Chưa thiết lập kênh nạp — dùng mặc định File." |
| API lỗi | "Không kết nối được — kiểm tra token." |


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
| UAT-SETDATA01-01 | Form hợp lệ | Lưu | Reload giữ giá trị |
| UAT-SETDATA01-02 | Thiếu Owner | Lưu | Validation lỗi |


---

## 9. Điểm mơ hồ trong SPEC.md (review khi BA)

- SPEC §4 wire là 'invented' (parent chỉ có field list) — nhưng §12 xác nhận `index.html` mock đã có bảng 'Nguồn đã kết nối' (CRUD list) + form thêm/sửa, VƯỢT wire §4 gốc. Coder theo đúng mock HTML thật (CRUD đầy đủ), không theo wire tối giản ở §4.
- Email inbox channel spec — P1, chưa chi tiết (product/14), giữ nguyên option trong dropdown nhưng không cần logic riêng.

---

## 10. Ghi chú độ đủ dữ liệu (mock)

N/A — màn Setting/form đơn giản, không yêu cầu độ sâu dữ liệu lịch sử. Mock CRUD list nên có ≥2 kênh đã kết nối để test hiển thị bảng có ý nghĩa (không chỉ 1 dòng).

---

*Cập nhật khi phát hiện bug mới — thêm Case + TM tương ứng.*

---

## Kiến thức cần trước khi phát triển BE thật

- (a) API: `GET/PUT /settings/data/intake` cần thiết kế lưu trữ an toàn cho token/credential kết nối API (không lưu plaintext); `LichNhac` là cron text tự do — cần validate cú pháp cron thật ở BE (hiện FE không validate format).
- (c) Danh sách `allowedSourceSystems` (MISA, Excel, SAP, Oracle ERP, Fast Accounting) hiện là list tĩnh trong FE — cần xác nhận đây là catalog cố định hay cần API riêng để quản lý; kênh "Email inbox" (P1) chưa có logic thiết kế, cần làm rõ khi triển khai thật.
