# business-analysis — fn-cfo-003 (MAIN-CFO-03 — Thẩm định Dự án Đầu tư)

> Bổ sung [workflow.md](./workflow.md). BA + Coder đọc khi phân tích task.
> SPEC nguồn: [`fn-screen/spa/MAIN-CFO-03/SPEC.md`](../../../../../../skills/fn-screen/spa/MAIN-CFO-03/SPEC.md)
> **Ma trận test thao tác:** [test-matrix.md](./test-matrix.md)

---

## 1. Tổng quan nghiệp vụ

### 1.1 Màn hình làm gì

Thẩm định dự án đầu tư bằng 4 kỹ thuật trên 4 tab: NPV/IRR/MIRR/PI (Tab1), Mô phỏng Monte Carlo
VaR/CVaR (Tab2, `#266–268`), Kịch bản Best/Base/Worst + 3 loại Hòa vốn (Tab3, `#396`), Cây quyết định/
Quyền chọn thực cho đầu tư theo giai đoạn (Tab4, `#240` proxy) — lãi suất chiết khấu từ WACC
(SET-CFO-01) dùng chung cả 4 tab.

Là **CFO**, tôi muốn **nhập dòng tiền dự kiến và xem NPV/IRR**, để **quyết định có nên đầu tư dự án
mới**.

Loại màn: **Main** · Persona chính: CFO · Priority MVP: P1 · Độ chín SPEC: B

### 1.2 Luồng end-to-end (Phase 0 — mock, chưa BE)

```
Mở màn → cfo003.a.vm.ts nạp mock dự án mẫu (CapEx 15,0 tỷ; CF năm 1-5: 3,2/4,8/5,6/4,2/3,1 tỷ)
       → Tab1: Tính toán NPV/IRR/MIRR/PI/Payback tại WACC 11,1% (từ SET-CFO-01)
       → Tab2: Chạy mô phỏng minh hoạ (không phải engine random thật) → NPV kỳ vọng/VaR/CVaR/xác suất lỗ
       → Tab3: chọn kịch bản Worst/Base/Best, xem 3 loại hòa vốn
       → Tab4: nhập xác suất giai đoạn 1 → cây quyết định backward induction, giá trị quyền chọn thực
       → xử lý client-side, KHÔNG gọi API thật
```

---

## 2. Phân tích theo Field/Control

*(Đổi từ "Phân tích theo API" — chưa có API thật, phân tích theo field/control trong SPEC §5.)*

### 2.1 Field/control chính (nguồn: SPEC §5 — chọn lọc, xem SPEC đầy đủ 24 field)

| Mã field | Nhãn VN | Kiểu | BB | Nguồn/Ghi chú |
|---|---|---|---|---|
| TenDuAn / MoTaDuAn | Tên/Mô tả dự án | Text/Textarea | ✓/- | |
| ChiPhiDauTu | Chi phí đầu tư ban đầu (CapEx) | Tiền | ✓ | 15,0 tỷ (mock) |
| LaiSuatChietKhau | Lãi suất chiết khấu | % | ✓ | Mặc định WACC SET-CFO-01 (11,1%), override được |
| DongTienNamN | Dòng tiền từng năm | Grid | ✓ | N≥1 — mock 3,2/4,8/5,6/4,2/3,1 tỷ (năm 1-5) |
| NPV | NPV | Tiền out | | `#62` — +441.000.000₫ (đã sửa 19/07, không phải +3,2 tỷ cũ) |
| IRR | IRR | % out | | `#63` — 12,3% (đã sửa, không phải 22,5% cũ) |
| ThoiGianHoanVon | Thời gian hoàn vốn (Discounted Payback) | Năm out | | `#67` — 4,8 năm |
| MIRR | MIRR (tái đầu tư ở WACC) | % out | | `#64` — 11,7% |
| PI | Chỉ số sinh lời (PI) | Số out | | `#65` — 1,03 |
| KetLuan | Khuyến nghị | Label | | "Nên đầu tư — biên an toàn mỏng" (NPV/IRR dương nhưng sát WACC) |
| SoVongLap / SeedNgauNhien | Số vòng lặp / Seed | Số | ✓/- | Tab2, mặc định 10.000 |
| PhanPhoiDoanhThu / PhanPhoiChiPhi | Phân phối biến | Enum+tham số | ✓ | Tab2 — Normal/Triangular |
| NpvKyVong / VaR95 / CVaR95 / XacSuatNpvAm | Kết quả mô phỏng | Tiền/Tiền/Tiền/% | | Tab2 — `#266/#267/#268`; +0,5 tỷ / −3,8 tỷ / −5,0 tỷ / 35% |
| KichBan | Kịch bản (Tab3) | Enum | ✓ | Worst/Base/Best — `#396`; Base = 441tr/12,3% (đồng bộ Tab1) |
| HoaVonKeToan / HoaVonTienMat / HoaVonTaiChinh | 3 loại hòa vốn | Số out | | Tab3 — thứ tự tăng dần: TaiChinh ≥ KeToan ≥ TienMat |
| SavedProjects[] | Danh sách dự án đã lưu | List | | Pattern chung list+compare với CFO-04/06 |
| XacSuatThanhCong | Xác suất giai đoạn 1 thành công | % | ✓ | Tab4 — GD, dùng backward induction |
| NpvCoQuyenChon | NPV có quyền chọn (giai đoạn hóa) | Tiền out | | Tab4 — +1.861.000.000₫ |
| GiaTriQuyenChonThuc | Giá trị quyền chọn thực | Tiền out | | `#240` proxy — +1.420.000.000₫ = NpvCoQuyenChon − NPV(Tab1) |

**⚠ Ràng buộc pháp lý Tab2:** nếu dự án có giao dịch liên kết và mô phỏng làm EBITDA đổi theo vòng
lặp, trần khấu trừ lãi vay 30% EBITDA (NĐ132, VB-06) phải tính lại MỖI vòng lặp trước khi đưa vào dòng
tiền sau thuế của vòng đó — không cap 1 lần rồi tái sử dụng cho toàn bộ 10.000 vòng lặp.

### 2.2 Quy tắc & validation (nguồn: SPEC §8)

1. NPV>0 và IRR>WACC → "Nên đầu tư" (xanh).
2. Lãi suất chiết khấu mặc định WACC; override được.
3. Grid dòng tiền ít nhất 1 năm.
4. Tab2: SoVongLap tối thiểu 1.000, mặc định 10.000, tối đa 100.000 (giới hạn hiệu năng mock).
5. Tab2: dự án có giao dịch liên kết → bắt buộc tính lại trần NĐ132 mỗi vòng lặp.
6. **Dòng tiền dự án (Tab1/3) không trừ lãi vay** — lãi vay đã nằm trong chiết khấu WACC (VB-05).
7. Tab3: HoaVonTaiChinh ≥ HoaVonKeToan ≥ HoaVonTienMat (thứ tự khắt khe tăng dần).
8. Tab4: GiaTriQuyenChonThuc dương → giai đoạn hóa tạo giá trị hơn cam kết ngay; âm/≈0 → quyết định
   theo Tab1.

### 2.3 Hành động (nguồn: SPEC §7)

| Nút | Kết quả | Quyền |
|---|---|---|
| Tính toán | Tính NPV/IRR/Payback | CFO |
| Lưu dự án | Persist entity (mock) | CFO |
| So sánh dự án | Tab so sánh 2+ dự án | CFO |
| Chạy mô phỏng | Tab2 Monte Carlo | CFO |
| ? Explain | WACC + NPV lineage | CFO |

### 2.4 API dự kiến (nguồn: SPEC §9)

| Method | Resource |
|---|---|
| POST | /cfo/projects/evaluate |
| GET/POST | /cfo/projects |
| GET | /settings/cfo/wacc |

### 2.5 Empty / Error / Stale (nguồn: SPEC §10)

| State | Copy VN |
|---|---|
| Chưa WACC | "Chưa cấu hình WACC. [Tham số WACC]" |
| IRR không hội tụ | "Không tính được IRR — kiểm tra dòng tiền." |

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
- [ ] **Bài học 4 (bắt buộc — riêng module CFO):** dùng đúng số liệu cross-reference ở §10 dưới đây (WACC/thuế suất/TS-NV/spine kỳ/số liệu TCTD/ngưỡng VB-15) — không tự tính lại hoặc bịa số độc lập

---

## 6. Case regression theo loại thay đổi

| Sửa ở | Test bắt buộc | TM (test-matrix §3) |
|-------|---------------|----------------------|
| Đổi field/layout chính | TM-01-*, TM-02-01 | render + filter/tab |
| Đổi copy empty state | TM-07-01 | copy đúng SPEC §10 |
| Đổi logic action (tính toán/export/lưu) | TM-05-01 | field/cột đúng |
| Đổi số liệu cross-reference (§10) | TM-01-02 | đối chiếu lại màn nguồn trước khi đổi |

---

## 7. Ma trận test theo thao tác

> **File đầy đủ:** [test-matrix.md](./test-matrix.md)

| OP | Thao tác | Bug dự đoán chính | TM đại diện |
|----|----------|---------------------|-------------|
| OP-01 | Load màn | Thiếu field/tab / sai giá trị mock | TM-01-01 |
| OP-02 | Đổi tab/bộ lọc/kỳ (nếu có) | Không filter đúng | TM-02-01 |
| OP-05 | Action chính (Tính toán/Lưu/Export) | Thiếu field/không validate | TM-05-01 |
| OP-07 | Empty state | Copy/link sai | TM-07-01 |

**BA §9:** repro → OP → TM regression từ test-matrix §3.


---

## 8. UAT tối thiểu (nguồn SPEC §11)

| ID | Given | When | Then |
|---|---|---|---|
| UAT-CFO03-01 | NPV+ dòng tiền | Tính toán | Khuyến nghị Nên đầu tư |
| UAT-CFO03-02 | WACC 11,1%, IRR 12,3% | Tính | IRR > WACC xanh |
| UAT-CFO03-03 | Lưu dự án | Reload | Giữ grid dòng tiền |
| UAT-CFO03-04 | Tab2, 10.000 vòng lặp | Chạy mô phỏng | Có NpvKyVong/VaR95/CVaR95/XacSuatNpvAm |
| UAT-CFO03-05 | Tab2, dự án có giao dịch liên kết, EBITDA mô phỏng giảm dưới lãi vay thực tế ở 1 số vòng lặp | Chạy mô phỏng | Các vòng lặp đó tính lại trần NĐ132 riêng, không dùng chung 1 trần |
| UAT-CFO03-06 | Tab3, kịch bản Worst | Xem bảng | NPV âm, badge Không khả thi |
| UAT-CFO03-07 | Tab4, xác suất thành công 60% | Xem cây quyết định | Giá trị kỳ vọng + giá trị quyền chọn thực đúng backward induction |

---

## 9. Điểm mơ hồ trong SPEC.md (review khi BA)

- Tab2 Monte Carlo là **minh hoạ theo baseline Tab1**, không phải chạy engine random thật (mock này
  không có engine random) — Coder không cần cài thư viện random/statistics thật, chỉ hard-code kết quả
  đã "chốt" (NpvKyVong +0,5 tỷ, VaR95 −3,8 tỷ, CVaR95 −5,0 tỷ, xác suất lỗ 35%).
- Không còn gap P0/P1 nào chưa đóng theo SPEC §12 (đã Done cả 3 mục liệt kê).

---

## 10. Cross-reference dữ liệu (bắt buộc Coder dùng đúng, không bịa độc lập)

- **WACC = 11,1%** đọc từ `fn-cfo-101` (SET-CFO-01, canonical 11,15%) — KHÔNG dùng số cũ 12,4%.
- **Bộ số dự án đã re-baseline (19/07/2026) — PHẢI dùng đúng, không dùng số cũ đã bị SPEC đánh dấu sai:**
  NPV = +441.000.000₫ (không phải +3,2 tỷ), IRR = 12,3% (không phải 22,5%), Discounted Payback = 4,8
  năm (không phải 3,2 năm), MIRR = 11,7% (`#64`), PI = 1,03 (`#65`).
  Tab2: NPV kỳ vọng +0,5 tỷ, VaR95 −3,8 tỷ, CVaR95 −5,0 tỷ, xác suất lỗ 35%.
  Tab3: hàng Base = 441tr/12,3% (đồng bộ Tab1); Worst/Best là kịch bản CF độc lập, giữ nguyên số cũ
  (không suy ra được từ CF Tab1 nếu không tách doanh thu/chi phí).
  Tab4: PV giá trị kỳ vọng mở rộng ≈4,86 tỷ (5,4/1,111), NPV giai đoạn hóa +1.861.000.000₫, NPV cam kết
  ngay đồng bộ Tab1 (+441.000.000₫), Real Option Value +1.420.000.000₫.
- Thuế suất TNDN 20% (dùng trong tính trần NĐ132 Tab2) phải khớp `fn-sys-102`.

---

*Cập nhật khi phát hiện bug mới — thêm Case + TM tương ứng.*

---

## Kiến thức cần trước khi phát triển BE thật

- **API contract:** `POST /cfo/projects/evaluate`, `GET/POST /cfo/projects`, `GET /settings/cfo/wacc` — cần schema lưu dự án (grid dòng tiền nhiều năm, kịch bản, tham số Monte Carlo/cây quyết định).
- **Công thức tài chính cần xác nhận:** engine Monte Carlo VaR/CVaR thật (Tab2 hiện chỉ hard-code kết quả tĩnh minh hoạ, chưa có random generator/phân phối Normal-Triangular thật); cây quyết định/quyền chọn thực backward induction (Tab4, `#240` proxy) cần xác nhận công thức chiết khấu theo giai đoạn; NPV/IRR/MIRR/PI/Payback (Ross) và 3 loại hòa vốn (KeToan/TienMat/TaiChinh, `#396`) đã "chốt" theo baseline 19/07/2026, cần đối chiếu lại khi có dữ liệu dự án thật.
- **Nguồn dữ liệu thật:** dòng tiền dự án hiện là 1 dự án mẫu cố định (CapEx 15 tỷ, CF 5 năm) — cần input dự án thật từ CFO khi phân tích đầu tư thực tế.
- **Ngưỡng/cấu hình pháp lý:** NĐ132 (trần khấu trừ lãi vay 30% EBITDA) phải tính lại MỖI vòng lặp Monte Carlo khi dự án có giao dịch liên kết — cần xác nhận thuế suất TNDN và cách áp dụng trần đúng theo NĐ132/NĐ20-2025 hiện hành; lãi vay không trừ vào dòng tiền dự án (đã nằm trong chiết khấu WACC, VB-05) cần double-check với kế toán khi có dự án thật.
