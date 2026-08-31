# business-analysis — fn-data-001 (MAIN-DATA-01 — Trung tâm & Ma trận sẵn sàng dữ liệu)

> Bổ sung [workflow.md](./workflow.md). BA + Coder đọc khi phân tích task.
> SPEC nguồn: [`fn-screen/spa/MAIN-DATA-01/SPEC.md`](../../../../../../skills/fn-screen/spa/MAIN-DATA-01/SPEC.md)
> **Ma trận test thao tác:** [test-matrix.md](./test-matrix.md)

---

## 1. Tổng quan nghiệp vụ

### 1.1 Màn hình làm gì

Một màn trả lời: "Kỳ này đã đủ dữ liệu để quyết định pack X chưa?" — ma trận pack × nguồn và việc cần làm.

Là **KTT**, tôi muốn **xem ma trận sẵn sàng theo kỳ và dải lịch sử**, để **biết cần nạp gì trước khi CFO phân tích hoặc chốt số**.

Loại màn: **Main** · Persona chính: KTT, CFO (xem), QTV · Priority MVP: P0 · Độ chín SPEC: A

### 1.2 Luồng end-to-end (Phase 0 — mock, chưa BE)

```
Mở màn → data001.a.vm.ts nạp mock data theo field §2 dưới đây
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
| KyPhanTich | Kỳ phân tích | Dropdown | ✓ | SET-SYS-05 |
| TuKy / DenKy | Dải (tab Lịch sử) | Period |  | Spine |
| BangSanSang | Ma trận pack×source | Grid | ✓ | §2 parent |
| TyLeSanSang | % pack Đủ | Số |  | readonly |
| DanhSachViecThieu | Việc cần làm | List |  | Deep-link |
| CertificationBadge | Nháp / Đã chốt | Badge |  | GOV |
| TrangThaiO | Đủ / Thiếu / Stale / Lỗi / Thiếu kỳ | Badge |  | Per cell |
| TabLichSu | Lịch sử đa kỳ | Tab |  | periodId × BCTC |


### 2.2 Quy tắc & validation (nguồn: SPEC §8 — áp dụng client-side khi mock)

1. Pack có ô bắt buộc Thiếu/Lỗi → Chốt disable + tooltip.
2. Stale vẫn chốt được nhưng modal xác nhận.
3. CFO mở Dupont khi Thiếu BCTC → redirect soft về DATA-01.
4. Thiếu ≥1 kỳ trong dải → banner link DATA-06.

### 2.3 Hành động (nguồn: SPEC §7)

| Nút | Kết quả | Quyền |
|---|---|---|
| Làm mới ma trận | Re-validate | KTT, QTV |
| Nạp / mở nguồn… | → DATA-02/03/04/05 | KTT, QTV |
| Nạp lịch sử | → MAIN-DATA-06 | KTT, QTV |
| Publish nháp tổng | Gắn kỳ — chưa CERT | KTT |
| Chốt số kỳ | → MAIN-GOV-01 | KTT (khi Đủ) |
| Tải bộ mẫu | Link mock/samples | Tất cả |


### 2.4 API dự kiến (nguồn: SPEC §9 — KHÔNG được tạo ở Phase 2, chỉ tham chiếu đặt tên method VM)

| Method | Resource |
|---|---|
| GET | /data/readiness/matrix?periodId= |
| GET | /data/readiness/history?from=&to=&grain= |
| POST | /data/readiness/refresh |
| POST | /data/publish-draft?periodId= |


### 2.5 Empty / Error / Stale (nguồn: SPEC §10)

| State | Copy VN |
|---|---|
| Chưa cấu hình SYS | "Chưa thiết lập kỳ và thông tư. [Cài đặt]" |
| 0/8 pack Đủ | "Chưa có dữ liệu kỳ này. Bắt đầu từ BCTC." |
| Stale ô | Badge Stale + màu vàng |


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
| UAT-DATA01-01 | BCTC Q2 đủ Dupont | Mở ma trận | Ô Dupont BCTC = Đủ |
| UAT-DATA01-02 | Thiếu NH cho CF-01 | Xem CF pack | Ô NH = Thiếu; việc cần làm link DATA-03 |
| UAT-DATA01-03 | Lỗ 2024-Q3 trên spine | Tab Lịch sử | Hiện Thiếu kỳ |
| UAT-DATA01-04 | Pack đủ | Chốt số kỳ | Navigate GOV-01 |


---

## 9. Điểm mơ hồ trong SPEC.md (review khi BA)

- Spark chart % sẵn sàng theo thời gian — SPEC §12 đánh dấu P1/optional, KHÔNG bắt buộc Phase 2.
- 'Chốt số kỳ' điều hướng sang MAIN-GOV-01 — module GOV **chưa bootstrap** trong registry (chưa có screen key `fn-gov-*`); Coder chỉ mock router.push tới path dự kiến, không tạo route thật.

---

## 10. Ghi chú độ đủ dữ liệu (mock)

**Quan trọng — độ đủ dữ liệu:** SPEC §4 wireframe mẫu ghi "Lịch sử BCTC: 18/20 quý · 2 lỗ kỳ" — mock cho tab "Lịch sử đa kỳ" cần dựng dải ≥8 kỳ (khớp UAT-DATA01-03 test lỗ kỳ 2024-Q3) và ma trận Pack×Nguồn phải phản chiếu đúng trạng thái mock của DATA-02/03/04/05 (không tự bịa số liệu độc lập — dùng chung 1 bộ mock kỳ giữa các màn DATA để tránh lệch số khi Coder build đồng thời).

---

*Cập nhật khi phát hiện bug mới — thêm Case + TM tương ứng.*

---

## Kiến thức cần trước khi phát triển BE thật

- (a) API: thiết kế response ma trận Pack×Nguồn (`GET /data/readiness/matrix`) dạng nested pack→cells; `POST /data/publish-draft?periodId=` và hành động "Chốt số kỳ" (điều hướng GOV) là 2 semantics khác nhau — cần tách rõ 2 API/state riêng, không gộp chung publish-draft với certify.
- (b) Công thức TyLeSanSang hiện chỉ là readyCells/totalCells đơn giản (đếm ô "Đủ") — cần user xác nhận đây có phải công thức nghiệp vụ thật hay cần trọng số theo pack quan trọng hơn.
- (c) Ma trận DATA-01 hiện tổng hợp trạng thái Đủ/Thiếu/Stale/Lỗi độc lập từng màn DATA-02..06 (không có cơ chế tổng hợp thật) — cần thiết kế event/aggregation khi BE thật để tránh lệch trạng thái giữa màn con và ma trận cha; "Chốt số kỳ" trỏ MAIN-GOV-01 nhưng module GOV chưa bootstrap.
