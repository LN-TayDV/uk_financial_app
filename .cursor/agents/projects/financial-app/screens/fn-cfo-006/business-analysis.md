# business-analysis — fn-cfo-006 (MAIN-CFO-06 — Thẩm định M&A)

> Bổ sung [workflow.md](./workflow.md). BA + Coder đọc khi phân tích task.
> SPEC nguồn: [`fn-screen/spa/MAIN-CFO-06/SPEC.md`](../../../../../../skills/fn-screen/spa/MAIN-CFO-06/SPEC.md)
> **Ma trận test thao tác:** [test-matrix.md](./test-matrix.md)

---

## 1. Tổng quan nghiệp vụ

### 1.1 Màn hình làm gì

Thẩm định thương vụ M&A bằng DCF 2 giai đoạn + Synergy NPV (4 cấu phần: doanh thu/chi phí/thuế/tài
chính), Accretion/Dilution EPS (`#237`), banner hiệu ứng đồng bảo hiểm (co-insurance), đồng thời kiểm
tra ngưỡng thông báo tập trung kinh tế theo Luật Cạnh tranh (VB-15, từ SET-CFO-04) trước khi khuyến
nghị thực hiện.

Là **CFO**, tôi muốn **nhập giá đề xuất và các cấu phần synergy để tính NPV thương vụ**, để **quyết
định có nên mua công ty mục tiêu và biết trước có phải nộp hồ sơ tập trung kinh tế hay không**.

Loại màn: **Main** · Persona chính: CFO · Priority MVP: P2 · Độ chín SPEC: B

### 1.2 Luồng end-to-end (Phase 0 — mock, chưa BE)

```
Mở màn → cfo006.a.vm.ts nạp mock thương vụ mẫu (Giá đề xuất 185,0 tỷ, Standalone 163,8 tỷ)
       → nhập/xem 4 cấu phần Synergy (tổng 48,4 tỷ) → NPV thương vụ = Synergy − Premium = 27,2 tỷ
       → kiểm tra 3 tiêu chí ngưỡng VB-15 (đọc từ SET-CFO-04) → badge nếu vượt bất kỳ 1/3
       → xử lý client-side, KHÔNG gọi API thật
```

---

## 2. Phân tích theo Field/Control

*(Đổi từ "Phân tích theo API" — chưa có API thật, phân tích theo field/control trong SPEC §5.)*

### 2.1 Field/control chính (nguồn: SPEC §5)

| Mã field | Nhãn VN | Kiểu | BB | Nguồn/Ghi chú |
|---|---|---|---|---|
| CongTyMucTieu | Công ty mục tiêu | Text | ✓ | |
| GiaDeXuat | Giá đề xuất | Tiền | ✓ | 185,0 tỷ (mock) |
| CauTrucThanhToan | Cấu trúc thanh toán | Dropdown | ✓ | Tiền mặt/Cổ phiếu/hỗn hợp |
| LaiSuatChietKhau | Lãi suất chiết khấu | % | | Mặc định WACC SET-CFO-01 |
| SynergyDoanhThu / SynergyChiPhi / SynergyThue / SynergyTaiChinh | 4 cấu phần Synergy | Tiền | | `#117`(EV)/#196(NOL); tổng 48,4 tỷ |
| NpvThuongVu | NPV thương vụ (gồm synergy) | Tiền out | | Auto = Synergy − Premium = **27,2 tỷ** (KHÔNG cộng Standalone) |
| GiaTriStandalone | Giá trị standalone mục tiêu | Tiền out | | DCF 2 giai đoạn — `#230` — 163,8 tỷ |
| Premium | Premium trả thêm | % out | | Auto = GiaDeXuat/GiaTriStandalone − 1; tuyệt đối 21,2 tỷ |
| ThiPhanKetHop / TongTaiSanKetHop / TongDoanhThuKetHop | 3 tiêu chí VB-15 | %/Tiền/Tiền | ✓ | BCTC + Tham chiếu ngành |
| NguongTapTrungKinhTe | Cảnh báo ngưỡng thông báo | Badge | | Auto — đọc từ SET-CFO-04 (`fn-cfo-104`), KHÔNG hard-code |
| EpsTruoc / EpsSau / AccretionDilutionPct | EPS trước/sau, Accretion/(Dilution) | Tiền/CP/% out | | `#237` |
| SoLuongCPPhatHanhMoi | Số CP phát hành mới | Số | | = phần thanh toán CP / giá thị trường |
| SavedDeals[] | Danh sách thương vụ đã lưu | List | | Pattern chung list+compare với CFO-03/04 |

### 2.2 Quy tắc & validation (nguồn: SPEC §8)

1. **NpvThuongVu = Tổng Synergy NPV − Premium trả thêm** so với giá trị standalone — Standalone
   KHÔNG cộng vào NPV thương vụ (chỉ là mốc nền tính % Premium; cộng thêm là tính trùng giá trị công
   ty mục tiêu đã có sẵn dù không mua). **Đây là bug đã sửa 2 lần trong SPEC — Coder PHẢI giữ đúng
   công thức này, không lặp lại lỗi cộng Standalone vào NPV.**
2. Vượt bất kỳ 1/3 tiêu chí ngưỡng tập trung kinh tế → badge cảnh báo "cần nộp hồ sơ tập trung kinh tế
   trước khi thực hiện" (logic OR).
3. Chi phí tuân thủ + độ trễ (nếu vượt ngưỡng) phải cộng vào dòng tiền ra kỳ 0 trước khi tính NPV — cả
   2 giá trị đọc từ SET-CFO-04, không hard-code.
4. Premium > 20% → cảnh báo mềm.
5. AccretionDilutionPct dương → "Tích lũy (Accretive)"; âm → "Pha loãng (Dilutive)" — không tự động kết
   luận "nên đầu tư" chỉ dựa vào accretive.
6. Hiệu ứng đồng bảo hiểm: đòn bẩy hợp nhất dự kiến thấp hơn đòn bẩy riêng lẻ 2 bên → banner cảnh báo
   giá trị "chuyển" từ cổ đông sang trái chủ, đặc biệt khi Premium gần ngưỡng 20%.

### 2.3 Hành động (nguồn: SPEC §7)

| Nút | Kết quả | Quyền |
|---|---|---|
| Xuất Excel | Bảng synergy + kết quả | CFO |
| → SET-CFO-01 | Xem/đổi WACC | CFO |
| → MAIN-CFO-04 | Xem cơ cấu vốn/APV sau M&A | CFO |

### 2.4 API dự kiến (nguồn: SPEC §9)

| Method | Resource |
|---|---|
| POST | /cfo/ma/evaluate |
| GET | /settings/cfo/wacc |

### 2.5 Empty / Error / Stale (nguồn: SPEC §10)

| State | Copy VN |
|---|---|
| Chưa WACC | "Chưa cấu hình WACC. [Tham số WACC]" |
| Vượt ngưỡng tập trung kinh tế | "Thương vụ vượt ngưỡng thông báo tập trung kinh tế — cần nộp hồ sơ trước khi thực hiện." |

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
| UAT-CFO06-01 | 4 cấu phần synergy nhập đủ | Tính toán | NPV thương vụ = Tổng Synergy − Premium (Standalone chỉ là mốc nền, không cộng vào NPV) |
| UAT-CFO06-02 | Thị phần kết hợp > ngưỡng | Xem kết quả | Badge cảnh báo tập trung kinh tế hiện |
| UAT-CFO06-03 | Premium > 20% | Xem kết quả | Cảnh báo mềm rà soát giả định |

---

## 9. Điểm mơ hồ trong SPEC.md (review khi BA)

- Chart NPV theo kịch bản premium (P2) — chưa cần Phase 2.
- Công thức NPV thương vụ đã bị viết sai bằng lời 2 lần trong lịch sử SPEC (163,8+48,4−21,2 tính ra
  191,0 chứ không phải 27,2) — số hiển thị 27,2 tỷ vốn ĐÚNG (=Synergy 48,4 − Premium 21,2), chỉ phần
  diễn giải bằng lời từng sai. Coder chỉ cần implement đúng công thức tối giản "Synergy − Premium",
  không theo bất kỳ diễn giải "Standalone + Synergy − Premium" nào từng xuất hiện trong lịch sử.

---

## 10. Cross-reference dữ liệu (bắt buộc Coder dùng đúng, không bịa độc lập)

- **WACC** đọc từ `fn-cfo-101` (SET-CFO-01, 11,1%/11,15%).
- **Ngưỡng VB-15 PHẢI đọc từ `fn-cfo-104` (SET-CFO-04, cùng batch), KHÔNG hard-code trong cfo006:**
  Ngưỡng thị phần kết hợp 20%, Tổng tài sản kết hợp 800.000.000.000₫, Tổng doanh thu kết hợp
  1.000.000.000.000₫, Độ trễ xin phép ước tính 45 ngày, Chi phí tuân thủ ước tính 800.000.000₫.
- Bộ số thương vụ mẫu: Giá đề xuất 185,0 tỷ; Standalone 163,8 tỷ; Premium 21,2 tỷ (=185,0−163,8);
  Synergy tổng 48,4 tỷ; NPV thương vụ 27,2 tỷ (=48,4−21,2).

---

*Cập nhật khi phát hiện bug mới — thêm Case + TM tương ứng.*

---

## Kiến thức cần trước khi phát triển BE thật

- **API contract:** `POST /cfo/ma/evaluate`, `GET /settings/cfo/wacc` — cần schema thương vụ M&A (giá đề xuất, cấu trúc thanh toán, 4 cấu phần synergy, kết quả DCF/Accretion-Dilution).
- **Công thức tài chính cần xác nhận:** công thức NPV thương vụ (= Synergy NPV − Premium, KHÔNG cộng Standalone) đã bị diễn giải sai bằng lời 2 lần trong lịch sử SPEC — dù số hiện tại đúng, cần CFO/BA thật xác nhận lại công thức trước khi build BE để tránh lặp lỗi; DCF 2 giai đoạn định giá Standalone công ty mục tiêu (`#230`) hiện là mock tĩnh, chưa dựng model DCF đầy đủ; Accretion/Dilution EPS (`#237`) và hiệu ứng đồng bảo hiểm (co-insurance) cần dữ liệu đòn bẩy thật 2 bên.
- **Nguồn dữ liệu thật:** giá thị trường cổ phiếu, LNST công ty mục tiêu, dữ liệu công ty mẹ hiện toàn bộ là mock đơn giản hoá — cần input thương vụ thật khi có giao dịch cụ thể.
- **Ngưỡng/cấu hình pháp lý:** VB-15 (ngưỡng thông báo tập trung kinh tế, Luật Cạnh tranh) — 3 tiêu chí (thị phần/tổng tài sản/tổng doanh thu kết hợp) phải đọc từ SET-CFO-04, không hard-code; cần xác nhận số liệu ngưỡng đúng theo Nghị định hướng dẫn hiện hành (có thể thay đổi theo ngành/quyết định cơ quan cạnh tranh từng thời kỳ).
