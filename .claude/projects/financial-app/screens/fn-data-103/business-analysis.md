# business-analysis — fn-data-103 (SET-DATA-03 — Ngưỡng stale & cảnh báo thiếu field)

> Bổ sung [workflow.md](./workflow.md). BA + Coder đọc khi phân tích task.
> SPEC nguồn: [`fn-screen/spa/SET-DATA-03/SPEC.md`](../../../../../../skills/fn-screen/spa/SET-DATA-03/SPEC.md)
> **Ma trận test thao tác:** [test-matrix.md](./test-matrix.md)

---

## 1. Tổng quan nghiệp vụ

### 1.1 Màn hình làm gì

Định nghĩa số ngày coi là stale theo loại nguồn và ngưỡng lệch tiền BCTC–NH; email cảnh báo.

Là **KTT**, tôi muốn **nhận cảnh báo khi sao kê quá 2 ngày hoặc lệch BCTC**, để **HOME và CF không hiển thị số cũ im lặng**.

Loại màn: **Setting** · Persona chính: QTV, KTT · Priority MVP: P1 · Độ chín SPEC: C

### 1.2 Luồng end-to-end (Phase 0 — mock, chưa BE)

```
Mở màn → data103.a.vm.ts nạp mock data theo field §2 dưới đây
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
| SoNgayStale_BCTC | Stale BCTC (ngày) | Số | ✓ | Mặc định 30 quý / 7 tháng |
| SoNgayStale_BANK | Stale NH (ngày) | Số | ✓ | Mặc định 2 |
| SoNgayStale_ARAP | Stale AR/AP (ngày) | Số | ✓ | Mặc định 3 |
| NguongLechTienBctcNh | Lệch BCTC–NH | % hoặc tiền | ✓ | Warn |
| EmailCanhBao | Email cảnh báo | Email | ✓ |  |


### 2.2 Quy tắc & validation (nguồn: SPEC §8 — áp dụng client-side khi mock)

1. Số ngày stale ≥ 1.
2. Email hợp lệ format.
3. Thay đổi → re-evaluate ma trận DATA-01.

### 2.3 Hành động (nguồn: SPEC §7)

| Nút | Kết quả | Quyền |
|---|---|---|
| Lưu | Áp dụng ngưỡng | QTV, KTT |
| Hủy | Discard | QTV |
| Gửi email thử | Test notification | QTV |


### 2.4 API dự kiến (nguồn: SPEC §9 — KHÔNG được tạo ở Phase 2, chỉ tham chiếu đặt tên method VM)

| Method | Resource |
|---|---|
| GET/PUT | /settings/data/stale-thresholds |


### 2.5 Empty / Error / Stale (nguồn: SPEC §10)

| State | Copy VN |
|---|---|
| Mặc định hệ thống | Hiển thị gợi ý trong placeholder |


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
| UAT-SETDATA03-01 | NH stale=2, asOf+3 ngày | DATA-01 | Ô NH = Stale |
| UAT-SETDATA03-02 | Lệch 5% > ngưỡng 2% | CF-01 | Banner warn |


---

## 9. Điểm mơ hồ trong SPEC.md (review khi BA)

- SPEC §12: 'Form layout' đã Done — `index.html` đủ 5 field đúng §5, không thiếu field nào.
- Khác biệt stale M vs Q BCTC (P1, logic backend) — chưa cần phân biệt ở Phase 2 FE mock.

---

## 10. Ghi chú độ đủ dữ liệu (mock)

N/A — màn Setting/form đơn giản 5 field, không có bảng/lịch sử. Giá trị mặc định nên khớp đúng số đã nêu trong SPEC §5 (BCTC 30 ngày quý/7 tháng, NH 2 ngày, AR/AP 3 ngày) để nhất quán với UAT-DATA03-03 (fn-data-003) và UAT-SETDATA03-01.

---

*Cập nhật khi phát hiện bug mới — thêm Case + TM tương ứng.*

---

## Kiến thức cần trước khi phát triển BE thật

- (b) **Lệch giá trị ngưỡng cảnh báo:** field `NguongLechTienBctcNh` ở màn này mock mặc định = `2` (%), trong khi `data003.a.vm.ts` (màn dùng ngưỡng này) hard-code riêng `LECH_WARN_THRESHOLD_PERCENT = 0.15` — 2 con số không khớp. Cần user chốt số ngưỡng chính thức và thiết kế BE để data-003 đọc từ đúng 1 nguồn (`GET /settings/data/stale-thresholds`) thay vì mỗi màn tự hard-code; rule "thay đổi → re-evaluate ma trận DATA-01" cần thiết kế cơ chế trigger (event/cache invalidation) khi lưu ngưỡng mới.
- (d) Field `soNgayStaleBctc` gộp chung 1 số cho cả kỳ quý và kỳ tháng (mock ghi chú "30 quý / 7 tháng" nhưng chỉ có 1 field số) — cần chốt thiết kế BE có tách riêng ngưỡng theo grain (Q vs M) hay giữ 1 field dùng chung như hiện tại.
