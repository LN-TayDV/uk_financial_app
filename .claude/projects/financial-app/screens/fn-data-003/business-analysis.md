# business-analysis — fn-data-003 (MAIN-DATA-03 — Tiền mặt & Sao kê ngân hàng)

> Bổ sung [workflow.md](./workflow.md). BA + Coder đọc khi phân tích task.
> SPEC nguồn: [`fn-screen/spa/MAIN-DATA-03/SPEC.md`](../../../../../../skills/fn-screen/spa/MAIN-DATA-03/SPEC.md)
> **Ma trận test thao tác:** [test-matrix.md](./test-matrix.md)

---

## 1. Tổng quan nghiệp vụ

### 1.1 Màn hình làm gì

Nạp số dư và giao dịch ngân hàng phục vụ thanh khoản thực (CF-01/02) — đối chiếu mềm với TIEN trên BCTC, không bank-rec kế toán.

Là **KTT**, tôi muốn **import sao kê và xem tổng khả dụng theo tài khoản**, để **CF dashboard và dự báo dùng số thực**.

Loại màn: **Main** · Persona chính: KTT, QTV · Priority MVP: P0 · Độ chín SPEC: B

### 1.2 Luồng end-to-end (Phase 0 — mock, chưa BE)

```
Mở màn → data003.a.vm.ts nạp mock data theo field §2 dưới đây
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
| accountId | Mã tài khoản | Text | ✓ |  |
| TenNganHang | Ngân hàng | Text | ✓ | SET-CF-01 |
| SoTaiKhoan | Số tài khoản | Text | ✓ |  |
| SoDu | Số dư | Tiền | ✓ |  |
| asOf | Cập nhật đến | Date | ✓ | Stale rule |
| totalAvailable | Tổng khả dụng | Tiền |  | Σ TK |
| txnDate | Ngày giao dịch | Date |  | Tab GD |
| NoiDung | Nội dung | Text |  |  |
| SoTienThu | Thu | Tiền |  |  |
| SoTienChi | Chi | Tiền |  |  |
| SoDuSauGD | Số dư sau GD | Tiền |  |  |
| NguonSo | Nguồn | Badge |  | Import / Feed |
| LechBctcNh | Lệch BCTC–NH | % |  | SET-DATA-03 |


### 2.2 Quy tắc & validation (nguồn: SPEC §8 — áp dụng client-side khi mock)

1. V-BANK-01: Σ TK = totalAvailable.
2. Lệch |TIEN_BCTC − Tổng NH| > ngưỡng SET-DATA-03 → warn DATA-01 & CF.
3. Stale theo asOf và SET-DATA-03.
4. DATA nạp số; CF-01 xem insight (không sửa nghiệp vụ ở CF-01).

### 2.3 Hành động (nguồn: SPEC §7)

| Nút | Kết quả | Quyền |
|---|---|---|
| Import CSV/JSON | Validate V-BANK-01 | KTT, QTV |
| Feed NH | Đồng bộ API | QTV |
| Publish nháp | Cập nhật DATA-01 | KTT |
| Mở SET-CF-01 | Cấu hình TK | KTT, QTV |
| Mở CF-01 | Xem insight | CFO, KTT |


### 2.4 API dự kiến (nguồn: SPEC §9 — KHÔNG được tạo ở Phase 2, chỉ tham chiếu đặt tên method VM)

| Method | Resource |
|---|---|
| GET | /data/bank/balances?asOf= |
| GET | /data/bank/transactions?from=&to= |
| POST | /data/bank/import |
| POST | /data/bank/sync |
| POST | /data/bank/publish-draft |


### 2.5 Empty / Error / Stale (nguồn: SPEC §10)

| State | Copy VN |
|---|---|
| Chưa liên kết TK | "Chưa cấu hình tài khoản. [Cấu hình ngay]" |
| Stale | "Số dư chưa cập nhật {n} ngày." |
| Import lỗi | "File không đúng schema — xem mẫu." |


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
| UAT-DATA03-01 | Sample bank_cash.json | Import | Tổng = Σ TK |
| UAT-DATA03-02 | Lệch BCTC > ngưỡng | Publish | Warn trên DATA-01 |
| UAT-DATA03-03 | asOf > 2 ngày | Mở ma trận | Ô NH = Stale |


---

## 9. Điểm mơ hồ trong SPEC.md (review khi BA)

- SPEC §12 đã đóng (19/07/2026): cả 3 tab (Danh sách TK / Giao dịch / Lịch sử import) đã có JS chuyển tab + nội dung đầy đủ trong mock HTML — Coder Vue hoá theo đúng 3 tab này, không thiếu tab nào.
- Luồng Feed NH vs Import file (P1, product/14 integrations) — chưa cần phân biệt kỹ ở Phase 2, mock 1 luồng chung là đủ cho MVP.

---

## 10. Ghi chú độ đủ dữ liệu (mock)

**Yêu cầu khớp số liệu chéo màn (quan trọng):** SPEC §12 ghi rõ tab 'Giao dịch' = bảng 16 dòng gộp cả 4 tài khoản, PHẢI khớp đúng số liệu đã dùng ở `fn-cf-001` (đã sửa cùng ngày 19/07/2026) — không tự sinh mock độc lập lệch với CF-01. Tab 'Lịch sử import' cần 5 lần import/feed gần nhất, bao gồm đúng sự cố lỗi kết nối BIDV 09/07 đã nêu ở banner cảnh báo phía trên màn (Coder không được bỏ case lỗi feed này).

---

*Cập nhật khi phát hiện bug mới — thêm Case + TM tương ứng.*

---

## Kiến thức cần trước khi phát triển BE thật

- (a) API: `POST /data/bank/import` cần chốt schema cột file CSV/JSON; `POST /data/bank/sync` (Feed NH thật) cần thiết kế cơ chế xác thực (token/OAuth per ngân hàng) và xử lý lỗi kết nối từng phần (partial sync như case BIDV).
- (b) **Lệch ngưỡng cảnh báo BCTC–NH không nhất quán giữa 2 file mock:** `data003.a.vm.ts` hard-code `LECH_WARN_THRESHOLD_PERCENT = 0.15` (%), trong khi màn cấu hình thật của ngưỡng này (`fn-data-103` — SET-DATA-03, field `NguongLechTienBctcNh`) có giá trị mock mặc định = `2` (%) — 2 con số khác nhau hơn 10 lần. Cần user chốt số ngưỡng chính thức và đảm bảo khi có BE, data-003 đọc ngưỡng từ SET-DATA-03 (1 nguồn duy nhất) thay vì hard-code riêng.
- (c) Cần tích hợp Open Banking/feed ngân hàng thật (Vietcombank/Techcombank/BIDV) thay mock — xác nhận nhà cung cấp feed, format response, SLA đồng bộ; đồng bộ dữ liệu thật giữa `view/cf/001` (CF-01) và DATA-03 — hiện 2 module dùng chung 1 bộ mock accounts/transactions hard-code, cần thiết kế 1 API nguồn chung thay vì 2 module tự fetch riêng dễ lệch khi có BE.
