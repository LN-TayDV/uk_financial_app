# business-analysis — fn-data-002 (MAIN-DATA-02 — Bộ BCTC (B01 / B02 / B03))

> Bổ sung [workflow.md](./workflow.md). BA + Coder đọc khi phân tích task.
> SPEC nguồn: [`fn-screen/spa/MAIN-DATA-02/SPEC.md`](../../../../../../skills/fn-screen/spa/MAIN-DATA-02/SPEC.md)
> **Ma trận test thao tác:** [test-matrix.md](./test-matrix.md)

---

## 1. Tổng quan nghiệp vụ

### 1.1 Màn hình làm gì

Quản lý bộ chỉ tiêu BCTC theo kỳ dùng cho mô hình phân tích — import, validate, publish nháp; không phải UX lập BCTC từ sổ.

Là **KTT**, tôi muốn **import và xem trước BCTC theo thông tư**, để **đảm bảo đủ field cho Dupont, Z-Score và CF-03**.

Loại màn: **Main** · Persona chính: KTT, QTV · Priority MVP: P0 · Độ chín SPEC: A

### 1.2 Luồng end-to-end (Phase 0 — mock, chưa BE)

```
Mở màn → data002.a.vm.ts nạp mock data theo field §2 dưới đây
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
| KyBaoCao | Kỳ báo cáo | Dropdown | ✓ |  |
| CheDoKeToan | Chế độ kế toán | Label |  | SET-SYS-01 |
| MaChiTieu | Mã chỉ tiêu | Text |  | DT, LNST, TS… |
| NhanVN | Nhãn VN | Text |  |  |
| GiaTri | Giá trị | Tiền/Số | ✓* | *theo pack |
| DonVi | Đơn vị | Label |  | ₫ |
| PackBatBuoc | Pack bắt buộc | Badge |  | Dupont, Z… |
| NguonCotFile | Cột file import | Text |  |  |
| LoiValidate | Lỗi | Text |  | V-BCTC-* |
| DeltaKyTruoc | Δ% kỳ trước | % |  | readonly |


### 2.2 Quy tắc & validation (nguồn: SPEC §8 — áp dụng client-side khi mock)

1. V-BCTC-01/02 từ IMPORT-SCHEMAS.
2. Mapping mã ↔ dòng TT theo SET-DATA-02.
3. Đổi TT (SYS-01) → cảnh báo remap; không tự xóa số cũ.
4. Sau publish → cập nhật ma trận DATA-01.

### 2.3 Hành động (nguồn: SPEC §7)

| Nút | Kết quả | Quyền |
|---|---|---|
| Import JSON/Excel | Upload + validate | KTT, QTV |
| Xem trước | Preview trước publish | KTT |
| So với kỳ trước | Hiện Δ% | KTT, CFO |
| Publish nháp BCTC | Cập nhật DATA-01 | KTT |
| Tab Lịch sử version | Xem version/hash | KTT, CFO |


### 2.4 API dự kiến (nguồn: SPEC §9 — KHÔNG được tạo ở Phase 2, chỉ tham chiếu đặt tên method VM)

| Method | Resource |
|---|---|
| GET | /data/bctc/{periodId} |
| POST | /data/bctc/import |
| POST | /data/bctc/{periodId}/publish-draft |
| GET | /data/bctc/{periodId}/versions |
| GET | /data/bctc/{periodId}/compare?prevPeriodId= |


### 2.5 Empty / Error / Stale (nguồn: SPEC §10)

| State | Copy VN |
|---|---|
| Chưa import | "Chưa có BCTC kỳ này. [Import hoặc tải mẫu]" |
| Lỗi validate | "File có {n} lỗi — xem chi tiết từng dòng" |
| CERT đã chốt | "Kỳ đã chốt — cần mở lại GOV để ghi đè" |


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
| UAT-DATA02-01 | File sample hợp lệ | Import + Publish | DATA-01 BCTC = Đủ |
| UAT-DATA02-02 | Thiếu LNST | Import | Lỗi V-BCTC; không publish |
| UAT-DATA02-03 | 2 version | Tab Lịch sử | Hiện hash + thời gian |
| UAT-DATA02-04 | So kỳ trước | Bấm nút | Δ% từng chỉ tiêu |


---

## 9. Điểm mơ hồ trong SPEC.md (review khi BA)

- SPEC §12 ghi rõ đã chốt (19/07/2026): tab 'Bộ chỉ tiêu phẳng' = union 15 field theo IMPORT-SCHEMAS §2.1/§2.1b; tab B01(CĐKT)/B03(LCTT) mở rộng theo TT99/2025 (thay TT200). Không còn mơ hồ, nhưng Coder PHẢI đọc đúng §2.1b khi dựng mock — không tự suy diễn cấu trúc B01/B03.
- Dòng `WC` cố ý giữ trạng thái lỗi `V-BCTC-02` ở cả 2 tab (B02 gốc + Bộ chỉ tiêu phẳng) — đây là case demo lỗi có chủ đích, Coder KHÔNG được tự sửa cho hết lỗi.

---

## 10. Ghi chú độ đủ dữ liệu (mock)

**Yêu cầu khớp số liệu chéo màn (quan trọng):** SPEC §12 ghi rõ mock phải nhất quán 2 chiều — Tổng TS = Tổng NV = 420 tỷ (khớp field `TS`/`VCSH`+`NO`); Tiền cuối kỳ B03 = 154,23 tỷ phải khớp CHÍNH XÁC với mock đã dùng ở `fn-cf-001` (Tổng số dư khả dụng) và MAIN-DATA-03; Phải thu/Phải trả B01 phải khớp APAR-01/02 (module APAR chưa bootstrap — ghi chú tạm, đối chiếu khi APAR có mock). Tab 'Lịch sử version' cần ≥4 dòng version/hash/CERT mẫu (không chỉ 1 dòng) để test UAT-DATA02-03 có ý nghĩa.

---

*Cập nhật khi phát hiện bug mới — thêm Case + TM tương ứng.*

---

## Kiến thức cần trước khi phát triển BE thật

- (a) API: `POST /data/bctc/import` cần chốt format upload (multipart JSON/Excel), response lỗi validate trả về từng dòng (không chỉ 1 message chung như mock); cần chốt schema Import file thật dựa trên IMPORT-SCHEMAS.md (hiện chỉ là tài liệu tham chiếu mock).
- (b) V-BCTC-01/02 hiện chỉ demo 1 rule cố định (dòng WC luôn lỗi) — cần chốt đầy đủ danh sách rule validate thật; rule "mapping mã ↔ dòng TT theo SET-DATA-02" cần liên kết thật giữa data-002 và data-102 (hiện 2 màn độc lập, không đồng bộ).
- (c) TIEN (BCTC) và Tổng khả dụng NH (data-003) hiện dùng 2 số mock hard-code riêng biệt đối chiếu mềm bằng tay trong comment — khi có BE cần cơ chế đồng bộ/đối chiếu thật giữa module CF và DATA thay vì hard-code trùng số; AR/AP trên B01 cần đối chiếu với module APAR (APAR-01/02) hiện chưa bootstrap.
- (d) Cần user chốt chính thức field bắt buộc của mẫu B03 (LCTT gián tiếp) theo TT99/2025/TT-BTC (đã thay TT200) — hiện cấu trúc B01/B03 chỉ dựng theo IMPORT-SCHEMAS §2.1b, chưa đối chiếu văn bản pháp lý gốc.
