# business-analysis — fn-cfo-101 (SET-CFO-01 — Tham số WACC & CAPM)

> Bổ sung [workflow.md](./workflow.md). BA + Coder đọc khi phân tích task.
> SPEC nguồn: [`fn-screen/spa/SET-CFO-01/SPEC.md`](../../../../../../skills/fn-screen/spa/SET-CFO-01/SPEC.md)
> **Ma trận test thao tác:** [test-matrix.md](./test-matrix.md)

---

## 1. Tổng quan nghiệp vụ

### 1.1 Màn hình làm gì

Cấu hình Rf, β, cơ cấu vốn và chi phí vay để tính WACC (CAPM: Re=Rf+β×(Rm−Rf); WACC=E/V×Re+D/V×Rd
sau thuế) — feed CFO-03/04/06/09 và GOV paramHash. Bao gồm: trần khấu trừ lãi vay 30% EBITDA (NĐ132)
tách riêng phần vượt trần khỏi lá chắn thuế; panel Hamada relever Beta (unlever theo beta ngành, relever
theo đòn bẩy thật của DN) làm giá trị tham khảo cạnh Beta đang cấu hình.

Là **CFO**, tôi muốn **nhập tham số CAPM và cơ cấu nợ/vốn**, để **NPV và mô phỏng chiến lược dùng cùng
một WACC**.

Loại màn: **Setting** · Persona chính: CFO, QTV · Priority MVP: P1 · Độ chín SPEC: B

### 1.2 Luồng end-to-end (Phase 0 — mock, chưa BE)

```
Mở màn → cfo101.a.vm.ts nạp mock 3 card (CAPM / Cơ cấu & nợ / Kết quả) + panel Hamada
       → user sửa Rf/Rm-Rf/Beta/D-V/Rd → card "Kết quả" tính live (badge "Xem trước — chưa Lưu")
       → bấm Lưu → persist (mock) + cập nhật paramHash draft; bấm Hủy → discard, confirm nếu dirty
       → xử lý client-side, KHÔNG gọi API thật
```

---

## 2. Phân tích theo Field/Control

*(Đổi từ "Phân tích theo API" — chưa có API thật, phân tích theo field/control trong SPEC §5.)*

### 2.1 Field/control chính (nguồn: SPEC §5)

| Mã field | Nhãn VN | Kiểu | BB | Nguồn/Ghi chú |
|---|---|---|---|---|
| LaiSuatPhiiRuiRo | Rf | % | ✓ | Trái CP VN 10Y |
| PhanBuRuiRoTM | Rm−Rf | % | ✓ | VN-Index equity premium |
| Beta | Beta | Số | ✓ | ≥0, warn nếu >3 |
| TyLeNoVCSH | Nợ/(nợ+VCSH) (D/V) | % | ✓ | E/V = 1−D/V; mock 35% |
| ChiPhiVayTruocThue | Chi phí vay TT (Rd trước thuế) | % | ✓ | Mock 9,8% |
| ThueSuatTNDN | Thuế TNDN | % | | **SET-SYS-02 readonly** — đọc từ `fn-sys-102` (20%) |
| ChiPhiVonCoPhan (Re) | Re | % | | Auto: Rf + β×(Rm−Rf) = 12,825% |
| EBITDA / LaiVayThucTe | EBITDA kỳ / Chi phí lãi vay thực tế | Tiền | | BCTC — feed trần lãi vay `#189` |
| TranLaiVay30 | Trần khấu trừ 30% EBITDA | Tiền | | Auto: 30%×EBITDA — NĐ132/2020 |
| PhanLaiVayVuotTran | Phần vượt trần | Tiền | | Auto: max(0, LaiVayThucTe−Tran), không có lá chắn thuế |
| ChiPhiVaySauThue (Rd sau thuế) | Rd sau thuế — điều chỉnh trần | % | | Auto: Rd×(1−T) trên phần ≤trần + Rd gộp trên phần vượt |
| WACC | WACC | % | | Auto readonly — **11,15%** |
| BetaNganh / DENganh | Beta ngành / D-E bình quân ngành (peer) | Số | ✓ | GD/Tham chiếu ngành |
| BetaUnleveredNganh | Beta unlevered ngành | Số | | Auto `#89`: BetaNganh/(1+(1−T)×DENganh) |
| DEDoanhNghiep | D/E của chính DN | Số | | Auto từ TyLeNoVCSH (D/V) |
| BetaRelever | Beta relever theo D/E DN | Số | | Auto `#90`/`#232` — **tham khảo**, không tự ghi đè Beta |

### 2.2 Quy tắc & validation (nguồn: SPEC §8)

1. % nhập: Rf, Rm−Rf, Rd, D/V ∈ [0,100]; Beta ∈ [0,5] (warn nếu >3).
2. WACC/Re/Rd sau thuế tính auto — không sửa tay.
3. Thay đổi sau CERT → banner: cần reopen GOV để chốt lại paramHash.
4. Dirty form: Hủy hỏi confirm nếu đã sửa.
5. BetaRelever chỉ là giá trị tham khảo — nút "Áp dụng vào Beta ở bảng trên" phải copy giá trị sang
   Beta tường minh qua thao tác người dùng, không tự động ghi đè khi 2 giá trị lệch nhau.

### 2.3 Hành động (nguồn: SPEC §7)

| Nút | Kết quả | Quyền |
|---|---|---|
| Lưu | Persist + cập nhật paramHash draft | CFO, QTV |
| Hủy | Discard về giá trị đã lưu | CFO |
| Lấy Rf từ thị trường | Prefill Rf (P1 SET-MKT, chưa có) | CFO |

### 2.4 API dự kiến (nguồn: SPEC §9)

| Method | Resource |
|---|---|
| GET/PUT | /settings/cfo/wacc |
| GET | /settings/cfo/wacc/preview |

### 2.5 Empty / Error / Stale (nguồn: SPEC §10)

| State | Copy VN |
|---|---|
| Chưa cấu hình | "Chưa có WACC — bắt buộc cho NPV." |
| Sau CERT | "Đã CERT — đổi WACC sẽ mở lại kiểm soát tham số trên GOV." |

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
| UAT-SETCFO01-01 | Nhập đủ field | Lưu | WACC = công thức đúng (±0,01%) |
| UAT-SETCFO01-02 | Đổi beta | Preview | WACC đổi realtime trước Lưu |
| UAT-SETCFO01-03 | Beta = −1 | Lưu | Lỗi validation |
| UAT-SETCFO01-04 | Sau CERT đổi Rf | Lưu | Banner GOV paramHash |
| UAT-SETCFO01-05 | Lãi vay thực tế > 30% EBITDA | Xem Kết quả | Rd sau thuế tính tách phần vượt (không lá chắn thuế) — WACC tăng so với công thức đơn thuần Rd×(1−T) |

---

## 9. Điểm mơ hồ trong SPEC.md (review khi BA)

- SET-MKT feed Rf live (P1) — chưa có module SET-MKT, nút "Lấy Rf từ thị trường" chỉ mock disabled/
  placeholder ở Phase 2.
- Time-series lưu Rf/ERP/Beta theo ngày (P2) — hiện chỉ có cột đa kỳ (3 kỳ trước + hiện tại) trong bảng
  CAPM, đủ cho xu hướng ngắn, chưa phải kho lưu trữ dài hạn.

---

## 10. Cross-reference dữ liệu (bắt buộc Coder dùng đúng, không bịa độc lập) — MÀN NGUỒN QUAN TRỌNG NHẤT MODULE CFO

- **ThueSuatTNDN PHẢI đọc readonly từ `fn-sys-102`** (`thueSuatTNDN: 20`, mặc định 20% mọi năm nếu chưa
  lưu) — không hard-code lại số riêng trong `cfo101.a.vm.ts`.
- **Canonical WACC = 11,15%** (hiển thị "11,1–11,2%" tuỳ chỗ), Re = 12,825% (Rf+β×(Rm−Rf), không đổi),
  Rd sau thuế = 8,04% (hệ số hiệu dụng = (13,5/15)×0,8 + (1,5/15)×1 = **0,82**, áp dụng thống nhất vì
  không có EBITDA/Lãi vay lịch sử theo quý), WACC = 0,65×12,825% + 0,35×8,04% = **11,15%**.
  D/V=35%, E/V=65%, LaiVayThucTe=15 tỷ, TranLaiVay30=13,5 tỷ (30%×EBITDA), PhanLaiVayVuotTran=1,5 tỷ.
  3 kỳ lịch sử: Rd sau thuế 7,71/7,87/7,95%, WACC 10,41/10,66/10,88%.
- **Mọi màn CFO khác trích dẫn WACC/Re đều PHẢI khớp số này** — đây là nguồn phát (source of truth) cho
  `fn-cfo-003` (WACC 11,1%), `fn-cfo-004` (WACC mô phỏng 11,1→11,7%), `fn-cfo-006` (WACC), `fn-cfo-009`
  (k=Re=12,825%, KHÔNG dùng WACC). `fn-cfo-005`/`fn-cfo-009` phần hạn mức TCTD dùng tham số riêng của
  `fn-cfo-103`, không trích dẫn WACC trực tiếp.

---

*Cập nhật khi phát hiện bug mới — thêm Case + TM tương ứng.*

---

## Kiến thức cần trước khi phát triển BE thật

- **API contract:** `GET/PUT /settings/cfo/wacc`, `GET /settings/cfo/wacc/preview` — đây là màn nguồn quan trọng nhất module CFO (WACC feed CFO-03/04/06/09), cần schema ổn định trước khi các màn khác build API thật.
- **Công thức tài chính cần xác nhận:** CAPM (Re=Rf+β×(Rm−Rf)), WACC (E/V×Re+D/V×Rd sau thuế); hệ số hiệu dụng Rd sau thuế = 0,82 hiện áp dụng thống nhất do KHÔNG có dữ liệu EBITDA/lãi vay lịch sử theo quý — cần dữ liệu quý thật để tính chính xác từng kỳ thay vì 1 hệ số cố định; panel Hamada relever Beta (unlever theo beta ngành, relever theo đòn bẩy DN, `#89/90/232`) chỉ là giá trị tham khảo, cần xác nhận công thức và nguồn beta ngành.
- **Nguồn dữ liệu thật:** Rf (lãi suất phi rủi ro) và Rm−Rf (phần bù rủi ro thị trường) cần nguồn thị trường live (SET-MKT chưa tồn tại, nút "Lấy Rf từ thị trường" hiện chỉ placeholder); Beta ngành/D-E ngành bình quân cần nguồn benchmark ngành thật (liên quan quyết định nguồn dữ liệu ngành ở `fn-cfo-007`); EBITDA/Chi phí lãi vay thực tế cần lấy từ BCTC thật.
- **Ngưỡng/cấu hình pháp lý:** thuế suất TNDN phải đọc readonly từ `fn-sys-102`, không hard-code; NĐ132 trần khấu trừ lãi vay 30% EBITDA — cần xác nhận đúng ngưỡng và cách tách phần vượt trần khỏi lá chắn thuế theo văn bản hiện hành (NĐ132/2020, NĐ20-2025).
