# business-analysis — fn-data-005 (MAIN-DATA-05 — Giả định vận hành phục vụ dự báo)

> Bổ sung [workflow.md](./workflow.md). BA + Coder đọc khi phân tích task.
> SPEC nguồn: [`fn-screen/spa/MAIN-DATA-05/SPEC.md`](../../../../../../skills/fn-screen/spa/MAIN-DATA-05/SPEC.md)
> **Ma trận test thao tác:** [test-matrix.md](./test-matrix.md)

---

## 1. Tổng quan nghiệp vụ

### 1.1 Màn hình làm gì

Nguồn Chi chắc / Thu chắc bổ sung ngoài AR/AP: lịch trả nợ vay và chi định kỳ — feed MAIN-CF-02 theo schema import SSOT.

Là **CFO**, tôi muốn **import/nhập lịch vay và chi cố định**, để **dự báo dòng tiền 13 tuần không chỉ dựa trên công nợ mở**.

Loại màn: **Main** · Persona chính: KTT, CFO · Priority MVP: P1 · Độ chín SPEC: B

### 1.2 Luồng end-to-end (Phase 0 — mock, chưa BE)

```
Mở màn → data005.a.vm.ts nạp mock data theo field §2 dưới đây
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
| loanId | Hợp đồng vay | Text | ✓ | Tab A · unique với dueDate |
| bankName | Ngân hàng | Text | ✓ |  |
| dueDate | Ngày đến hạn | Date | ✓ | yyyy-MM-dd |
| principal | Gốc | Tiền | ✓ | VND |
| interest | Lãi | Tiền | ✓ | Có thể 0 |
| status | Trạng thái | Enum | ✓ | Due | Paid |
| name | Tên khoản chi | Text | ✓ | Tab B |
| amount | Số tiền | Tiền | ✓ |  |
| dayOfMonth | Ngày trong tháng | Số | ✓ | 1–28 |
| active | Bật/tắt | Bool | ✓ |  |
| currency | Tiền tệ | Text | ✓ | VND (meta) |


### 2.2 Quy tắc & validation (nguồn: SPEC §8 — áp dụng client-side khi mock)

1. dueDate quá khứ + status=Due → warn (không block publish).
2. dayOfMonth ∈ [1, 28].
3. Unique (loanId, dueDate); unique name trong recurring active.
4. Feed → CF-02 cột Chi chắc (gốc+lãi Due trong horizon + recurring active).
5. Paid không đưa vào preview 13W.

### 2.3 Hành động (nguồn: SPEC §7)

| Nút | Kết quả | Quyền |
|---|---|---|
| Tải mẫu | cf_drivers.json | KTT |
| Import | Validate V-DRV-* | KTT, QTV |
| Thêm dòng | Row mới | KTT, CFO |
| Publish nháp drivers | DATA-01 pack CF-02 | KTT |
| Xem trên CF-02 | Deep-link forecast | CFO |


### 2.4 API dự kiến (nguồn: SPEC §9 — KHÔNG được tạo ở Phase 2, chỉ tham chiếu đặt tên method VM)

| Method | Resource |
|---|---|
| GET | /data/drivers/loans |
| GET | /data/drivers/recurring |
| POST | /data/drivers/import |
| POST | /data/drivers/publish-draft |
| GET | /data/drivers/preview-13w?asOf= |


### 2.5 Empty / Error / Stale (nguồn: SPEC §10)

| State | Copy VN |
|---|---|
| Chưa có driver | "Chưa có lịch vay/chi định kỳ — CF-02 có thể thiếu chi chắc." |
| Import lỗi | "{n} dòng lỗi — [Xuất lỗi] / xem V-DRV." |
| Trùng loanId+dueDate | "Dòng trùng — kiểm tra lại." |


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
| UAT-DATA05-01 | Sample cf_drivers.json | Import + Publish | DATA-01 CF-02 Vay = Đủ |
| UAT-DATA05-02 | Chi lương ngày 5 | CF-02 | Xuất hiện tuần tương ứng |
| UAT-DATA05-03 | status=Paid | Preview 13W | Không cộng vào tổng |
| UAT-DATA05-04 | dayOfMonth=31 | Import | Lỗi V-DRV-03 |


---

## 9. Điểm mơ hồ trong SPEC.md (review khi BA)

- SPEC §12: chỉ mô hình hoá 'Chi chắc' (outflow) — 'Thu chắc'/lịch thu ngoài AR (`inflows[]`) là P1, CHƯA có trong scope Phase 2 hiện tại; đừng tự thêm field thu vào mock nếu chưa có SPEC chốt.
- Multi-currency drivers: Out of scope MVP — chỉ VND.

---

## 10. Ghi chú độ đủ dữ liệu (mock)

series_id đã định danh `cf.forecast.committed_out` (dùng sau publish) — Preview 13W (bar chart) cần đủ dữ liệu để thấy biến động theo tuần; nên mock ≥2 khoản vay với `dueDate` khác tuần nhau + ≥1 chi định kỳ active để bar chart không phẳng. Cân nhắc khớp thời điểm với mock 13 tuần đã build ở `fn-cf-002` (đã có 'breach demo tuần 6' theo registry) nếu muốn số liệu nhất quán khi 2 màn cùng hiển thị.

---

*Cập nhật khi phát hiện bug mới — thêm Case + TM tương ứng.*

---

## Kiến thức cần trước khi phát triển BE thật

- (a) API: `POST /data/drivers/import` cần schema file `cf_drivers.json` (loans[]/recurring[]) đầy đủ; `GET /data/drivers/preview-13w?asOf=` cần chốt tính toán preview 13 tuần ở BE (server-side) hay tiếp tục tính ở FE như hiện tại (weekIndexOf theo ANCHOR_DATE hard-code).
- (b) V-DRV-01/02/03 hiện chỉ demo 1 rule (dayOfMonth ∈ [1,28]) — cần chốt đầy đủ danh sách rule validate lịch vay/chi định kỳ, đặc biệt rule unique (loanId, dueDate) và unique name recurring active khi có nhiều nguồn nhập đồng thời.
