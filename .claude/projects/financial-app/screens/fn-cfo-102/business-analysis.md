# business-analysis — fn-cfo-102 (SET-CFO-02 — Cam kết Tín dụng (Covenant))

> Bổ sung [workflow.md](./workflow.md). BA + Coder đọc khi phân tích task.
> SPEC nguồn: [`fn-screen/spa/SET-CFO-02/SPEC.md`](../../../../../../skills/fn-screen/spa/SET-CFO-02/SPEC.md)
> **Ma trận test thao tác:** [test-matrix.md](./test-matrix.md)

---

## 1. Tổng quan nghiệp vụ

### 1.1 Màn hình làm gì

Nhập ngưỡng covenant hợp đồng vay (ICR, Nợ/EBITDA, DSCR, LGD) theo từng NH — feed cảnh báo HOME và
headroom analytics ở MAIN-CFO-02; hiển thị tách biệt ngưỡng pháp lý D/E≤3 (VB-10 QĐ13/2018, read-only,
KHÔNG phải covenant hợp đồng).

Là **KTT**, tôi muốn **ghi cam kết tín dụng từ hợp đồng vay**, để **HOME cảnh báo khi gần vi phạm**.

Loại màn: **Setting** · Persona chính: KTT, CFO, QTV · Priority MVP: P1 · Độ chín SPEC: C

### 1.2 Luồng end-to-end (Phase 0 — mock, chưa BE)

```
Mở màn → cfo102.a.vm.ts nạp mock danh mục covenant theo NH + khối "Ngưỡng pháp lý tham chiếu" (readonly)
       → bấm "Sửa" 1 hàng → form "Thêm/sửa covenant" nạp đúng giá trị hàng đó (badge tên NH đổi theo)
       → "Lưu" ghi giá trị form ngược lại đúng hàng NH tương ứng trong bảng trên
       → "Thêm covenant" xoá trắng form cho hàng mới
       → xử lý client-side, KHÔNG gọi API thật
```

---

## 2. Phân tích theo Field/Control

*(Đổi từ "Phân tích theo API" — chưa có API thật, phân tích theo field/control trong SPEC §5.)*

### 2.1 Field/control chính (nguồn: SPEC §5)

| Mã field | Nhãn VN | Kiểu | BB | Nguồn/Ghi chú |
|---|---|---|---|---|
| TenNganHangVay | Ngân hàng cho vay | Dropdown | ✓ | |
| ICRToiThieu | ICR tối thiểu | Số | ✓ | VD ≥3,0 — ngưỡng cho `#128` (TIE) — **đồng bộ MAIN-CFO-02** |
| NoTrenEBITDAToiDa | Nợ/EBITDA tối đa | Số | ✓ | VD ≤3,5 — ngưỡng cho `#397` |
| DSCRToiThieu | DSCR tối thiểu | Số | ✓ | VD ≥1,25 — ngưỡng cho `#399` — **đồng bộ MAIN-CFO-02** |
| NguongCanhBao | Ngưỡng cảnh báo | % | | 90% → vàng HOME |
| TyLeTonThatVoNo (LGD) | Tỷ lệ tổn thất khi vỡ nợ | % | | Giả định (benchmark ngành) — feed EL `#262` trên MAIN-CFO-02 |
| NguongPhapLyDE | Ngưỡng pháp lý D/E tham chiếu | Số readonly | | Cố định 3,0 — VB-10 QĐ13/2018, tách biệt khỏi bảng covenant |

### 2.2 Quy tắc & validation (nguồn: SPEC §8)

1. Mỗi NH cho vay tối đa 1 bộ covenant active (hoặc multi-HĐ — P1).
2. NguongCanhBao mặc định 90%.
3. HOME đếm số covenant trong vùng cảnh báo.
4. NguongPhapLyDE luôn readonly, không cho sửa qua form "Thêm/sửa covenant" — chỉ đổi khi văn bản pháp
   luật thay thế QĐ13/2018 (khác hẳn covenant, vốn sửa được tự do theo đàm phán NH).

### 2.3 Hành động (nguồn: SPEC §7)

| Nút | Kết quả | Quyền |
|---|---|---|
| Lưu | Persist | KTT, CFO, QTV |
| Hủy | Discard | |
| Thêm covenant | Row mới | KTT, QTV |
| Xóa | Modal xác nhận | QTV |

### 2.4 API dự kiến (nguồn: SPEC §9)

| Method | Resource |
|---|---|
| GET/PUT | /settings/cfo/covenants |
| GET | /analytics/covenant/headroom?periodId= |

### 2.5 Empty / Error / Stale (nguồn: SPEC §10)

| State | Copy VN |
|---|---|
| Chưa cấu hình | HOME ẩn hoặc "Chưa cấu hình cam kết tín dụng" |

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
| UAT-SETCFO02-01 | ICR min 2, thực tế 1,9 | HOME | Covenant cảnh báo |
| UAT-SETCFO02-02 | Lưu covenant | Reload | Giữ giá trị |
| UAT-SETCFO02-03 | Xem khối ngưỡng pháp lý | Mở màn | D/E≤3 hiển thị readonly, tách biệt khỏi bảng covenant, không lẫn ICR/Nợ-EBITDA/DSCR |

---

## 9. Điểm mơ hồ trong SPEC.md (review khi BA)

- Multi HĐ vay / NH (P1) — hiện mỗi NH 1 bộ covenant active, chưa hỗ trợ nhiều hợp đồng cùng NH.
- Wireframe §4 khớp `index.html` thật hiện tại là **form 1 card** (không phải grid CRUD nhiều dòng như
  1 bản thiết kế cũ đã bị thay thế) — Coder Phase 2 dựng đúng layout form 1 card này, không tự vẽ lại
  thành grid.

---

## 10. Cross-reference dữ liệu (bắt buộc Coder dùng đúng, không bịa độc lập)

- **ICRToiThieu/DSCRToiThieu PHẢI khớp field cùng tên/khái niệm ở `fn-cfo-002`** (MAIN-CFO-02 tab
  Covenant headroom) — cùng batch, dùng chung 1 bộ ngưỡng, không đặt 2 số khác nhau.
- LGD feed Tổn thất kỳ vọng (EL, `#262`) hiển thị ở `fn-cfo-002` — Coder giữ đúng tên field để nối mock
  giữa 2 màn khi cả 2 đều build.

---

*Cập nhật khi phát hiện bug mới — thêm Case + TM tương ứng.*

---

## Kiến thức cần trước khi phát triển BE thật

- **API contract:** `GET/PUT /settings/cfo/covenants`, `GET /analytics/covenant/headroom?periodId=` — cần schema covenant theo từng NH, và hỗ trợ multi hợp đồng vay/NH (P1, hiện mỗi NH chỉ 1 bộ covenant active).
- **Công thức tài chính cần xác nhận:** ICR/Nợ-EBITDA/DSCR ngưỡng phải khớp đúng hợp đồng vay thật từng NH (hiện mock ICR≥3,0/Nợ-EBITDA≤3,5/DSCR≥1,25) — cần đối chiếu với hợp đồng tín dụng thực tế của DN.
- **Nguồn dữ liệu thật:** LGD (Tỷ lệ tổn thất khi vỡ nợ) hiện là giả định benchmark ngành — cần số liệu thật hoặc thỏa thuận với từng NH để tính đúng Tổn thất kỳ vọng (EL, `#262`) hiển thị ở CFO-02.
- **Ngưỡng/cấu hình pháp lý:** VB-10 (QĐ13/2018 NHNN) — ngưỡng pháp lý D/E≤3 là số readonly tham chiếu, cần xác nhận đây là văn bản hiện hành mới nhất trước khi go-live (văn bản có thể đã được thay thế).
