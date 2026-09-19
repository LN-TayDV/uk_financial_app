# business-analysis — fn-apar-101 (SET-APAR-01 — Hạn mức tín dụng & kỳ hạn)

> Bổ sung [workflow.md](./workflow.md). BA + Coder đọc khi phân tích task.
> SPEC nguồn: [`fn-screen/spa/SET-APAR-01/SPEC.md`](../../../../../../skills/fn-screen/spa/SET-APAR-01/SPEC.md)
> **Ma trận test thao tác:** [test-matrix.md](./test-matrix.md)

---

## 1. Tổng quan nghiệp vụ

### 1.1 Màn hình làm gì

Master hạn mức tín dụng, số ngày nợ và % CK sớm theo đối tác — dùng cảnh báo analytics
`fn-apar-001`/`fn-apar-002`. Hiển thị chuẩn bucket aging (readonly) — không chặn giao dịch.

Là **KTT**, tôi muốn **đặt hạn mức 500 triệu cho KH A**, để **APAR-01 báo đỏ khi vượt 80%**.

Loại màn: **Setting** · Persona chính: KTT, CFO, QTV · Priority MVP: P1 · Độ chín SPEC: B

### 1.2 Luồng end-to-end (Phase 0 — mock, chưa BE)

```
Mở màn → apar101.a.vm.ts nạp master 9 đối tác (5 KH + 4 NCC, tên khớp fn-data-004)
       → tab 1 "Hạn mức đối tác": grid + form Sửa/Thêm/Lưu/Hủy (CRUD local, giống cf101.a.vm.ts)
       → tab 2 "Chuẩn aging (readonly)": copy bảng 5 bucket cố định, không cho sửa
       → user Lưu → cập nhật local state → fn-apar-001/002 (đọc riêng cùng hằng số minh hoạ) phản ánh khi mở lại
(Chưa có bước Save/API thật — toàn bộ FE-only, domain APAR là new-logic)
```

---

## 2. Phân tích theo Field/Control

### 2.1 Field/control chính (nguồn: SPEC §5)

| Mã field | Nhãn VN | Kiểu | BB | Nguồn/Ghi chú |
|---|---|---|---|---|
| DoiTac | Đối tác | `<input list>`+`<datalist>` | ✓ | Danh sách khớp `fn-data-004` (không gõ tự do) |
| LoaiDoiTac | KH / NCC | Dropdown | ✓ | `KH` (AR) / `NCC` (AP) |
| HanMucTinDung | Hạn mức | Tiền | ✓ | Dùng cảnh báo `fn-apar-001` |
| SoNgayChoNo | Số ngày nợ | Số | | Mặc định 30 — tham chiếu tenor, không đổi cutoffs bucket |
| ChietKhauThanhToanSom | % CK sớm | % | | Mô phỏng `fn-apar-002` |
| CanhBaoDatPhanTram | % cảnh báo | % | | Mặc định 80% |

### 2.2 Master 9 đối tác (BA §10 — số minh hoạ Coder chọn, ghi rõ trong code, KHÔNG canonical catalog #1–510)

**Tab KH (nguồn AR — `fn-data-004`):**

| Đối tác | Còn nợ (asOf) | Hạn mức tín dụng | % hạn mức | Cảnh báo 80% | Số ngày nợ | %CK sớm |
|---|---|---|---|---|---|---|
| Cty CP ABC | 20.000.000.000 | 25.000.000.000 | 80,0% | Đỏ (= ngưỡng) | 30 | 0% |
| Cty TNHH XYZ | 15.000.000.000 | 30.000.000.000 | 50,0% | Xanh | 30 | 0% |
| Cty CP Đại Nam | 8.000.000.000 | 8.500.000.000 | 94,1% | Đỏ | 30 | 0% |
| Cty TNHH Miền Đông | 5.000.000.000 | 6.000.000.000 | 83,3% | Đỏ | 30 | 0% |
| Cty CP Sao Mai | 2.000.000.000 | 10.000.000.000 | 20,0% | Xanh | 30 | 0% |

**Tab NCC (nguồn AP — `fn-data-004`):**

| Đối tác | Còn nợ (asOf) | Hạn mức tín dụng | Số ngày nợ | %CK sớm |
|---|---|---|---|---|
| NCC Vật tư Miền Bắc | 18.000.000.000 | 40.000.000.000 | 30 | 2,0% |
| NCC Thép Miền Trung | 12.000.000.000 | 30.000.000.000 | 30 | 1,5% |
| NCC Bao bì ABC | 9.000.000.000 | 20.000.000.000 | 45 | 1,0% |
| NCC Vận tải Miền Nam | 6.000.000.000 | 15.000.000.000 | 30 | 0,0% |

3 KH (ABC/Đại Nam/Miền Đông) ≥ 80% → đỏ ở `fn-apar-001` (khớp UAT-APAR01-02). %CK sớm NCC dùng đúng
ở `fn-apar-002` (khớp UAT-APAR02-03, tổng tiết kiệm 630 triệu ₫).

### 2.3 Chuẩn aging (readonly — tab 2, SSOT G3)

| bucket_id | Nhãn VN | days_past_due |
|-----------|---------|----------------|
| CURRENT | Trong hạn | ≤ 0 |
| PD1_30 | Quá hạn 1–30 ngày | 1–30 |
| PD31_60 | Quá hạn 31–60 ngày | 31–60 |
| PD61_90 | Quá hạn 61–90 ngày | 61–90 |
| PD90P | Quá hạn >90 ngày | > 90 |

Copy y hệt `fn-apar-001`/`fn-apar-002` §5.1 SPEC — không cho sửa cutoffs trên MVP.

### 2.4 Quy tắc & validation (nguồn: SPEC §8)

1. `HanMucTinDung` > 0; `CanhBaoDatPhanTram` 1–100%.
2. Đối tác unique per loại (`LoaiDoiTac`).
3. Vượt HM trên aging → màu đỏ ở `fn-apar-001`.
4. Bucket aging lấy từ chuẩn hệ thống — không nhập tay (tab 2 readonly).

### 2.5 Hành động (nguồn: SPEC §7)

| Nút | Kết quả | Quyền |
|---|---|---|
| Lưu | Persist local state (mock) | KTT, CFO, QTV |
| Hủy | Discard, khôi phục dòng gốc | |
| Thêm đối tác | Form mới trống | KTT |
| Import master | Flash ghi chú P1 (chưa có bulk import thật) | QTV |

### 2.6 API dự kiến (nguồn: SPEC §9 — KHÔNG được tạo ở Phase 2)

| Method | Resource |
|---|---|
| GET/PUT | /settings/apar/credit-limits |
| GET | /settings/apar/aging-buckets → fixed catalog |

### 2.7 Empty/Error/Stale (nguồn: SPEC §10)

| State | Copy VN |
|---|---|
| Chưa HM | APAR không tô đỏ % HM |
| Không đối tác | "Chưa cấu hình hạn mức." |

---

## 3. FE vs BE validation gap

**N/A — BE chưa tồn tại**, validation hiện chỉ ở FE theo SPEC.md §8.

---

## 4. Rủi ro Entity

**N/A — chưa có entity thật**, xem [risk-matrix.md](./risk-matrix.md).

---

## 5. Checklist Coder

- [ ] Đọc SPEC.md §5 trước khi đặt tên field trong VM
- [ ] workflow-coder-map 🔒 (không tạo BE)
- [ ] test-matrix TM theo BA §9
- [ ] Danh sách đối tác dùng `<datalist>` khớp tên `fn-data-004` — không cho gõ tự do
- [ ] 2 tab tách panel riêng (không lặp bug "Tier 0" của SPA mock gốc)
- [ ] Tái dùng component `nts-*`/layout `app-*` theo catalog, không tạo mới
- [ ] Chỉ `.css`, KHÔNG `.scss`; không tự tạo `*.prod-entry.ts`
- [ ] Golden pattern CRUD `view/cf/101/a/`

---

## 6. Case regression theo loại thay đổi

| Sửa ở | Test bắt buộc | TM (test-matrix §3) |
|-------|---------------|----------------------|
| Đổi field/layout chính | TM-01-*, TM-02-01 | render + tab switch |
| Đổi copy empty state | TM-07-01 | copy đúng SPEC §10 |
| Đổi logic CRUD (Sửa/Thêm/Lưu/Hủy) | TM-05-01 | field/cột đúng |

---

## 7. Ma trận test theo thao tác

> **File đầy đủ:** [test-matrix.md](./test-matrix.md)

| OP | Thao tác | Bug dự đoán chính | TM đại diện |
|----|----------|---------------------|-------------|
| OP-01 | Load màn | Thiếu field/tab / sai giá trị mock | TM-01-01 |
| OP-02 | Đổi tab (Hạn mức / Chuẩn aging) | Cả 2 panel hiện cùng lúc | TM-02-01 |
| OP-05 | Sửa/Thêm/Lưu/Hủy | Không wire / sai field | TM-05-01 |
| OP-07 | Empty state | Copy/link sai | TM-07-01 |

---

## 8. UAT tối thiểu (nguồn SPEC §11)

| ID | Given | When | Then |
|---|---|---|---|
| UAT-SETAPAR01-01 | HM 25 tỷ, nợ 20 tỷ (Cty CP ABC), CB 80% | `fn-apar-001` | Cảnh báo đỏ (= ngưỡng) |
| UAT-SETAPAR01-02 | Lưu CK 2% (NCC Vật tư Miền Bắc) | `fn-apar-002` | Tiết kiệm mô phỏng dùng 2% |
| UAT-SETAPAR01-03 | Tab aging | Xem | 5 bucket đúng copy; không sửa được |

---

## 9. Điểm mơ hồ trong SPEC.md (review khi BA)

- Import master từ ERP (SPEC §12 mục 1, P1) — Out phạm vi FE-only hiện tại.
- Sửa cutoffs bucket (SPEC §12 mục 2, Out P2) — giữ nguyên cố định.
- `HanMucTinDung`/`SoNgayChoNo`/`ChietKhauThanhToanSom` là số Coder tự chọn minh hoạ (không có
  catalog #1–510, không có nguồn thật khác) — đã ghi rõ ở §2.2, nhất quán để `fn-apar-001`/`002` tham
  chiếu đúng (không lệch số giữa 3 màn).

---

## 10. Ghi chú độ đủ dữ liệu (mock)

9 đối tác (5 KH + 4 NCC) khớp chính xác tên trong `data004.a.vm.ts`. 3/5 KH vượt ngưỡng cảnh báo 80%
(đủ để test UAT-APAR01-02 với nhiều mức độ: đúng ngưỡng/vượt nhẹ/vượt cao), 4/4 NCC có %CK sớm khác
nhau (kể cả 0%) để test đúng UAT-APAR02-03.

---

## Kiến thức cần trước khi phát triển BE thật

- Cần dựng thật `GET/POST /settings/apar/credit-limits` (CRUD) — đồng thời là **nguồn cross-module
  read** cho cả `fn-apar-001` và `fn-apar-002`, nên API contract phải chốt trước, đổi sau sẽ vỡ cả 3 màn.
- Master đối tác (9 KH/NCC) hiện là **danh sách khớp tên tay** với `fn-data-004`, không phải join
  bằng khoá thật — cần quyết định bảng master đối tác dùng chung (partner master) trước khi có BE,
  nếu không AR/AP/APAR-101 sẽ tiếp tục lệch dữ liệu khi mở rộng.
- Import master từ ERP (SPEC §12 mục 1, P1) — cần thiết kế tích hợp riêng (nguồn ERP nào, tần suất).
- Quyết định bucket cutoffs có mở thành cấu hình được ở màn này trong tương lai hay giữ cố định.

---

*Cập nhật khi phát hiện bug mới — thêm Case + TM tương ứng.*
