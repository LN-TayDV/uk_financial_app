# business-analysis — fn-home-001 (HOME-00 — Trung tâm điều hành & Radar rủi ro)

> Bổ sung [workflow.md](./workflow.md). BA + Coder đọc khi phân tích task.
> SPEC nguồn: [`fn-screen/spa/HOME-00/SPEC.md`](../../../../../skills/fn-screen/spa/HOME-00/SPEC.md)
> **Ma trận test thao tác:** [test-matrix.md](./test-matrix.md)

---

## 1. Tổng quan nghiệp vụ

### 1.1 Màn hình làm gì

HOME-00 là màn **hub tổng hợp** — không sở hữu dữ liệu riêng, chỉ tổng hợp/đối chiếu số liệu đã có
ở các màn Main khác để CFO/KTT trả lời trong 60 giây: "Doanh nghiệp đang ở đâu — việc nào cần chú ý
trước?". Theo SPEC.md (Wave A), màn có 5 khối nội dung:

1. **Hero 3 việc ưu tiên** (R4 công nợ / R2 cam kết vay / G0 chính sách chỉ huy)
2. **G0 teaser** — chính sách vĩ mô truyền dẫn xuống DN
3. **Operating Pulse** — 4 thẻ KPI vận hành
4. **Risk Radar R1–R4** — đèn tín hiệu rủi ro, xấu nhất lên trước, có deep-link
5. **Plan vs Actual mỏng (G6)** + **Input Hub readiness**

### 1.2 Nguồn số liệu — BẮT BUỘC đọc lại VM thật, không bịa số riêng

Vì 5 màn nguồn **đã bootstrap thật** trước khi HOME-00 được code, mọi số liệu/badge hiển thị ở đây
được đọc lại đúng công thức/hằng số trong các file `.vm.ts` sau (không copy số minh hoạ cũ của SPA
gốc — số đó là placeholder trước khi các màn nguồn có mock thật):

| Khối HOME-00 | Nguồn thật | Số liệu tái tạo |
|---|---|---|
| R2 (Hero) + R2 (Radar) — Cam kết vay | `cfo/002/a/cfo002.a.vm.ts` | `dscrHienTai=1,42` lần, `dscrToiThieu=1,25` lần → headroom `(1,42−1,25)/1,25×100 ≈ 13,6%` |
| R3 (Radar) — Z-Score/Distress | `cfo/002/a/cfo002.a.vm.ts` | `Z_CANONICAL`: 2026-Q1=2,74 → 2026-Q2=2,71 (ΔQoQ=−0,03); `vungOf(2,71)` = "Cảnh báo" (ngưỡng an toàn 2,90) |
| R1 (Radar) — Thanh khoản 13 tuần | `cf/002/a/cf002.a.vm.ts` | Tái tạo `runForecast()` kịch bản mặc định "Cơ sở" (factor=1) trên `BASE_THU`/`BASE_CHI`/`SO_DU_DAU_KY=15,4`/`NGUONG_TIEN_MAT_AN_TOAN=8,0`: đáy **6,0 tỷ ở Tuần 6**, phục hồi **8,1 tỷ ở Tuần 13**. `lockStatus` mặc định `UNLOCKED` → cơ chế E2 (`homeAlertActive`) CHƯA phát chính thức |
| ROE (Operating Pulse) | `cfo/001/a/cfo001.a.vm.ts` | Canonical BA §10: ROE kỳ hiện tại 2026-Q2 = **18,5%**. ΔQoQ tính lại từ driver 2026-Q1 (thueGN 0,8 · laiVayGN 0,88 · bienLNHĐ 11,4% · vqTS 0,91 · đòn bẩy 2,42 → ROE≈17,67%) → **+0,8 đ.%** |
| Sẵn sàng dữ liệu (Operating Pulse + Input Hub) | `data/001/a/data001.a.vm.ts` | `buildMatrix()`: 4 pack, 8 cell, 5 "Đủ" → tỷ lệ **63%** (`round(5/8×100)`); `hasBlockingCell=true` (pack CF-02 · "Vay"=Thiếu); `hasStaleCell=true` (pack Dupont · "Kỳ trước"=Stale); `hasGapPeriod=true` (2024-Q3="Trống") |
| Trạng thái chốt số (header) | `gov/001/a/gov001.a.vm.ts` | `buildCertifications()` mặc định mọi kỳ `'Nháp'`, chỉ override 2025-Q4 → kỳ hiện tại 2026-Q2 = **`'Nháp'`** |
| R4 (Hero + Radar) — Công nợ AR/AP | **Chưa có** — module APAR chưa bootstrap | Giữ số minh hoạ tĩnh (theo SPEC.md gốc: "45% quá hạn"), `targetScreenId=undefined`, `TODO BE` |
| G0 (Hero + teaser) — Chính sách vĩ mô | **Chưa có** — module SIIF/macro chưa bootstrap (0 màn, theo ghi nhận dự án) | Giữ teaser tĩnh theo SPEC.md, `targetScreenId=undefined`, `TODO BE` |
| Plan vs Actual (G6) | **Chưa có** — không có màn Plan/Budget trong 5 nguồn được giao | Giữ bảng minh hoạ mỏng (Doanh thu/OCF/Chi bán hàng), ghi rõ "minh hoạ" trong UI, không publish như KPI chính |

### 1.3 Luồng end-to-end (Phase 0 — mock, chưa BE riêng cho HOME)

```
Mở màn (từ menu HOME hoặc mặc định) → home001.a.vm.ts nạp mock đã tái tạo từ 5 VM nguồn (hard-code
  hằng số, KHÔNG gọi lại API các màn kia — vì bản thân 5 màn đó cũng chỉ có mock, chưa có BE)
Hero 3 ưu tiên → bấm "Xem covenant (CFO-02)" → navigateToScreenId('CFO002_A') thật
Operating Pulse 4 thẻ → bấm thẻ → điều hướng đúng màn nguồn (CFO-01/CFO-02/CF-02/DATA-01)
Risk Radar R1–R4 → mỗi lamp có nút deep-link tới màn nguồn tương ứng (R4 disabled — APAR chưa có)
G0 teaser → không có action (chỉ text minh hoạ, chưa có module macro)
Plan vs Actual + Input Hub → bảng/list tĩnh; Input Hub pack bấm vào → navigateToScreenId('DATA001_A')
(Chưa có BE riêng cho HOME — toàn bộ là FE mock tái tạo lại từ dữ liệu màn khác, không phải BE mới)
```

---

## 2. Phân tích theo Field/Control

*(Chưa có API thật — phân tích theo field/control trong `home001.a.vm.ts`.)*

| Mã field | Nhãn VN | Kiểu | Nguồn/công thức | Case hiển thị sai có thể xảy ra |
|----------|---------|------|-------------------|-----------------------------------|
| `kyHienTai` | Kỳ hiện tại | Text | Hard-code `'2026-Q2'`, khớp spine chung `fn-data-001` | Lệch kỳ so với các màn khác nếu spine đổi |
| `certStatus` | Trạng thái chốt số | Badge | Tái tạo `gov001.a.vm.ts` `certifications['2026-Q2'].status` | Hiện sai badge nếu GOV-01 đổi override kỳ hiện tại mà HOME không đồng bộ lại |
| `priorities[]` | Hero 3 việc ưu tiên | Card list | R2 tái tạo CFO-02; R4/G0 tĩnh (chưa bootstrap) | Bấm R4/G0 vẫn điều hướng được dù chưa có màn (phải no-op/disabled) |
| `pulseCards[]` | Operating Pulse | Metric card × 4 | ROE (CFO-01), Z-Score (CFO-02), đáy CF 13 tuần (CF-02), sẵn sàng dữ liệu (DATA-01) | Tone card không đúng ngưỡng (VD Z-Score "Cảnh báo" hiện tone `up`) |
| `riskRadar[]` | Risk Radar R1–R4 | Lamp card × 4 | R1 (CF-02), R2 (CFO-02 Covenant), R3 (CFO-02 Z-Score), R4 (tĩnh — APAR) | Sai thứ tự "xấu nhất trước" (SPEC yêu cầu DOM order theo mức độ nghiêm trọng) |
| `g0Channel`/`g0Message` | G0 teaser | Text | Tĩnh theo SPEC.md, chưa có nguồn | Vô tình gắn `navigateToScreenId` giả cho mục chưa có màn |
| `planVsActual[]` | Kế hoạch so với thực tế | Table | Minh hoạ mỏng, không phải KPI chính | Hiển thị như KPI chính (to, nổi bật) — vi phạm "Plan vs Actual mỏng, không cạnh tranh hero" |
| `inputHubPacks[]` | Input Hub readiness | List/badge | Tái tạo 4 pack thật của `data001.a.vm.ts` `buildMatrix()` | Bịa thêm pack không có trong DATA-01 (VD G1 Vĩ mô/G2 Ngành cũ của SPA gốc — không có nguồn thật) |
| `goTo(screenId)` | Điều hướng | Method | `navigateToScreenId` thật cho 5 screenId đã bootstrap | Gọi `navigateToScreenId(undefined)` gây lỗi runtime thay vì no-op |

---

## 3. FE vs BE validation gap

**N/A — HOME chưa có BE riêng**, dữ liệu chỉ là FE mock tái tạo lại từ mock của 5 màn khác (bản
thân các màn đó cũng FE-only Phase 0/2).

---

## 4. Rủi ro Entity

**N/A — chưa có entity thật**, xem [risk-matrix.md](./risk-matrix.md).

---

## 5. Checklist Coder

- [ ] Đọc SPEC.md HOME-00 trước khi đặt tên field trong VM
- [ ] workflow-coder-map 🔒 (không tạo BE)
- [ ] test-matrix TM theo BA §9
- [ ] **Không tạo API/entity mới — chỉ Vue hoá UI với mock data tái tạo từ 5 VM nguồn**
- [ ] Đọc đúng `cf002.a.vm.ts`/`data001.a.vm.ts`/`cfo001.a.vm.ts`/`cfo002.a.vm.ts`/`gov001.a.vm.ts`
  để lấy số liệu/công thức — **không sửa** 5 file đó, chỉ đọc lại giá trị
- [ ] Tái dùng component `app-dashboard-layout`/`app-metric-strip-layout`/`app-metric-card` theo
  catalog (pattern `fov001.a.vm.ts`/`fov001/a/index.vue`), không tạo mới
- [ ] R4 (APAR)/G0 (macro) giữ `targetScreenId=undefined` — nút disabled, không giả `navigateToScreenId`
- [ ] Risk Radar sắp DOM theo mức nghiêm trọng (danger trước, warn sau, ok sau cùng — nếu có)

---

## 6. Case regression theo loại thay đổi

| Sửa ở | Test bắt buộc | TM (test-matrix §3) |
|-------|---------------|----------------------|
| Đổi hằng số tái tạo từ 1 trong 5 VM nguồn | TM-01-*, TM-02-* | đối chiếu lại đúng nguồn |
| Đổi rule điều hướng (`goTo`) | TM-03-* | no-op đúng khi `targetScreenId=undefined` |
| Đổi copy Hero/Radar/G0 | TM-04-01 | copy đúng SPEC §nội dung |
| Thêm/bớt Input Hub pack | TM-05-01 | khớp đúng 4 pack thật của DATA-01, không bịa thêm |

---

## 7. Ma trận test theo thao tác

> **File đầy đủ:** [test-matrix.md](./test-matrix.md)

| OP | Thao tác | Bug dự đoán chính | TM đại diện |
|----|----------|---------------------|-------------|
| OP-01 | Load màn | Số liệu lệch so với 5 VM nguồn thật | TM-01-01 |
| OP-02 | Bấm thẻ Operating Pulse | Điều hướng sai screenId | TM-02-01 |
| OP-03 | Bấm nút Risk Radar / Hero | R4/G0 vẫn điều hướng dù chưa bootstrap (phải no-op) | TM-03-01 |
| OP-04 | Bấm Input Hub pack | Điều hướng sai / thiếu pack so với DATA-01 thật | TM-04-01 |
| OP-05 | Xem badge trạng thái chốt số | Sai tone/label so với `gov001.a.vm.ts` | TM-05-01 |

**BA §9:** repro → OP → TM regression từ test-matrix §3.

---

## 8. Lỗi tiềm ẩn — ưu tiên

| Mức | ID | Mô tả |
|-----|-----|-------|
| 🔴 | E-HOME001-01 | Bịa số liệu không khớp 5 VM nguồn (VD copy số minh hoạ SPA gốc thay vì tái tạo thật) |
| 🟠 | E-HOME001-02 | R4/G0 (module chưa bootstrap) vẫn có `navigateToScreenId` thật → lỗi runtime hoặc điều hướng sai |
| 🟠 | E-HOME001-03 | Input Hub bịa thêm pack không có trong `data001.a.vm.ts` `buildMatrix()` |
| 🟡 | E-HOME001-04 | Risk Radar không sắp theo mức nghiêm trọng (SPEC: "xấu nhất trước") |

---

## 9. Không thuộc phạm vi Phase 2 (ghi rõ để tránh scope creep)

- 3 section "ma trận/so sánh đa kỳ" (`#home00-matrix`/`#home00-compare2`/`#home00-multiseries`) từng
  dự kiến gộp vào HOME-00 theo `fn-sceen/MASTER.md` (di sản kế hoạch giải thể TS-01/02/03) — **không**
  thuộc `SPEC.md` Wave A hiện hành, không tự thêm.
- Đăng ký `ProgramsManager` — bước tiếp theo xử lý riêng theo yêu cầu user.
- Cơ chế publish/subscribe thật cho E2 HOME alert (CF-02 → HOME) — hiện chỉ đọc tĩnh giá trị mock
  của CF-02 tại thời điểm code, không có luồng real-time.

---

## Kiến thức cần trước khi phát triển BE thật

- Cần chốt **hợp đồng tổng hợp (aggregation contract)** — HOME không sở hữu dữ liệu riêng, phải đọc
  lại đúng field nào từ 5 màn nguồn thật (`fn-cf-002`, `fn-data-001`, `fn-cfo-001`, `fn-cfo-002`,
  `fn-gov-001`); hiện tại số liệu chỉ là copy tay theo công thức, chưa có API tổng hợp/BFF thật.
- R4 (công nợ) và G0 (chính sách vĩ mô) đang no-op vì `APAR`/`SIIF` **chưa bootstrap tại thời điểm
  code HOME** — nay cả hai module đã có màn thật (`fn-apar-001/002/101`, `fn-siif-001`), nên trước khi
  nối BE cần quyết định lại: nối `navigateToScreenId` thật sang 2 module này, và định nghĩa field nào
  từ `fn-apar-001` (vd tổng phải thu quá hạn) / `fn-siif-001` (điểm rủi ro quốc gia) sẽ hiển thị ở R4/G0.
- Cơ chế push/subscribe thời gian thực cho cảnh báo E2 (CF-02 → HOME) chưa thiết kế — cần quyết định
  polling định kỳ hay event bus trước khi BE hiện thực.
- Plan vs Actual (G6) cần một module Plan/Budget thật — hiện **chưa tồn tại màn nào** trong hệ thống,
  đây là gap lớn nhất để hoàn thiện HOME (không chỉ là vấn đề nối API).
- Input Hub readiness phải đọc trực tiếp ma trận sẵn sàng của `fn-data-001` (API thật, không hardcode
  lại danh sách pack).

---

*Cập nhật khi phát hiện bug mới — thêm Case + TM tương ứng.*
