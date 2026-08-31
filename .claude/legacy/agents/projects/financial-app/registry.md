# Screen Registry — financial-app

**Gate:** [../../framework/README.md](../../framework/README.md)  
**Process:** [../../framework/process/standard-fix-process.md](../../framework/process/standard-fix-process.md)  
**Discovery:** [../../framework/discovery/codebase-scan-method.md](../../framework/discovery/codebase-scan-method.md)

---

## Legend

| Status | Agent MUST |
|--------|------------|
| `ready` | Phase 1–4: BA → ⛔ GATE → Coder → Review → Test |
| `planned` | **Discovery** → **Phase 0** — [new-screen-bootstrap.md](../../framework/process/new-screen-bootstrap.md) |
| `planned-fe-only` | Phase 0 xong + BA đã soạn (dùng mock/simulated data phía FE, chưa có backend — domain logic `new-logic`) — chưa Coder. BE hoãn tới khi user duyệt thiết kế riêng. |
| `fe-built` | Coder (FE, mock data) + Review Phase 3 đã xong, chưa chạy Phase 4 Test. BE vẫn hoãn (`new-logic`, chờ user). Xem cụm 7 màn CF (pilot) dưới. |

**Screen key:** `{webapp}-{module}-{num}` (vd. `com-demo-001` → `uk.com/.../view/demo/001/a/`)

---

## Screens

| Screen key | Mô tả | View path | Status | Agent | Test |
|------------|-------|-----------|--------|-------|------|
| com-demo-001 | UI catalog demo + **Finance Formula Calculator** (#1–#510) — screen key giữ nguyên, view đã chuyển sang `uk.fn` ngày 2026-07-27 | `uk.fn/.../view/demo/001/a/` | ready | [AGENT.md](./screens/com-demo-001/AGENT.md) | datepicker, tgrid, fn-func API |
| fn-func *(module BE, không phải screen — không có `screens/fn-func/`, xem [`PROPOSAL_FN-FUNC.md`](../../../../PROPOSAL_FN-FUNC.md))* | Corporate finance formulas (RWJ/BKM/BMA/Hull, SSOT #1–#510) | `uk.fn/fn.ctx/func/` | ready | DOM + WS + Finance scenario #491–510 | golden benchmarks |
| fn-cf-001 | Bảng điều khiển Dòng tiền (MAIN-CF-01) — số dư đa TK + KPI thanh khoản | `uk.fn/.../view/cf/001/a/` | **fe-built** | [AGENT.md](./screens/fn-cf-001/AGENT.md) | Coder+Review xong (mock data); Phase 4 Test chưa chạy |
| fn-cf-002 | Dự báo Dòng tiền (MAIN-CF-02) — 13W forecast + khóa phiên bản + cơ chế E2 HOME alert | `uk.fn/.../view/cf/002/a/` | **fe-built** | [AGENT.md](./screens/fn-cf-002/AGENT.md) | Coder+Review xong (mock data, breach demo tuần 6); Phase 4 Test chưa chạy |
| fn-cf-003 | Báo cáo Lưu chuyển Tiền tệ B03 (MAIN-CF-03) — dual view RANGE_5Y/FILING_2COL (G4) | `uk.fn/.../view/cf/003/a/` | **fe-built** | [AGENT.md](./screens/fn-cf-003/AGENT.md) | Coder+Review xong (mock data); Phase 4 Test chưa chạy |
| fn-cf-004 | Phòng ngừa Rủi ro Tỷ giá (MAIN-CF-04) — hedge FX + đối chiếu VB-17 | `uk.fn/.../view/cf/004/a/` | **fe-built** | [AGENT.md](./screens/fn-cf-004/AGENT.md) | Coder+Review xong (mock data); Phase 4 Test chưa chạy |
| fn-cf-101 | Cấu hình Nguồn dữ liệu Dòng tiền (SET-CF-01) — CRUD TK NH liên kết | `uk.fn/.../view/cf/101/a/` | **fe-built** | [AGENT.md](./screens/fn-cf-101/AGENT.md) | Coder+Review xong (mock data, CRUD wire thật); Phase 4 Test chưa chạy |
| fn-cf-102 | Kịch bản Dự báo Dòng tiền (SET-CF-02) — grid inline-edit kịch bản + ngưỡng an toàn | `uk.fn/.../view/cf/102/a/` | **fe-built** | [AGENT.md](./screens/fn-cf-102/AGENT.md) | Coder+Review xong (mock data); Phase 4 Test chưa chạy |
| fn-cf-103 | TCTD cấp phép phái sinh ngoại hối (SET-CF-03) — VB-17, feed fn-cf-004 | `uk.fn/.../view/cf/103/a/` | **fe-built** | [AGENT.md](./screens/fn-cf-103/AGENT.md) | Coder+Review xong (mock data); Phase 4 Test chưa chạy |
| fn-sys-101 | Doanh nghiệp & chế độ BCTC (SET-SYS-01) — tên DN, MST, thông tư TT200/133/99 | `uk.fn/.../view/sys/101/a/` | **fe-built** | [AGENT.md](./screens/fn-sys-101/AGENT.md) | Coder+Review+Test xong (mock data); `sys101.a.vm.test.ts` PASS |
| fn-sys-102 | Thuế suất mô hình (SET-SYS-02) — bảng thuế TNDN theo năm cho WACC `(1−T)` + meta VAT | `uk.fn/.../view/sys/102/a/` | **fe-built** | [AGENT.md](./screens/fn-sys-102/AGENT.md) | Coder+Review+Test xong (mock data); `sys102.a.vm.test.ts` PASS |
| fn-sys-103 | Tài khoản ngân hàng (SET-SYS-03) — MERGE stub → `fn-cf-101`, chỉ TK mặc định + link | `uk.fn/.../view/sys/103/a/` | **fe-built** | [AGENT.md](./screens/fn-sys-103/AGENT.md) | Coder+Review+Test xong (mock data); `sys103.a.vm.test.ts` PASS |
| fn-sys-104 | Phân quyền màn hình (SET-SYS-04) — ma trận vai trò × màn (Xem/Cấu hình) | `uk.fn/.../view/sys/104/a/` | **fe-built** | [AGENT.md](./screens/fn-sys-104/AGENT.md) | Coder+Review+Test xong (mock data); `sys104.a.vm.test.ts` PASS |
| fn-sys-105 | Kỳ phân tích & báo cáo (SET-SYS-05) — kỳ hiện tại + badge trạng thái DL | `uk.fn/.../view/sys/105/a/` | **fe-built** | [AGENT.md](./screens/fn-sys-105/AGENT.md) | Coder+Review+Test xong (mock data); `sys105.a.vm.test.ts` PASS |
| fn-sys-106 | Ngôn ngữ & định dạng (SET-SYS-07) — locale VN cố định (MVP lock) + đơn vị tiền | `uk.fn/.../view/sys/106/a/` | **fe-built** | [AGENT.md](./screens/fn-sys-106/AGENT.md) | Coder+Review+Test xong (mock data); `sys106.a.vm.test.ts` PASS |
| fn-data-001 | Trung tâm & Ma trận sẵn sàng dữ liệu (MAIN-DATA-01) — ma trận pack×nguồn + việc cần làm + tab lịch sử đa kỳ | `uk.fn/.../view/data/001/a/` | **fe-built** | [AGENT.md](./screens/fn-data-001/AGENT.md) | Coder+Review+Test xong (mock data); `data001.a.vm.test.ts` PASS; ProgramsManager đăng ký |
| fn-data-002 | Bộ BCTC — B01/B02/B03 (MAIN-DATA-02) — import/validate/publish nháp chỉ tiêu BCTC theo thông tư | `uk.fn/.../view/data/002/a/` | **fe-built** | [AGENT.md](./screens/fn-data-002/AGENT.md) | Coder+Review+Test xong (mock data); `data002.a.vm.test.ts` PASS (TS=NV=420 tỷ, B03 tienCuoiKy khớp field TIEN); ProgramsManager đăng ký |
| fn-data-003 | Tiền mặt & Sao kê ngân hàng (MAIN-DATA-03) — số dư/giao dịch NH, đối chiếu mềm với BCTC | `uk.fn/.../view/data/003/a/` | **fe-built** | [AGENT.md](./screens/fn-data-003/AGENT.md) | Coder+Review+Test xong (mock data); `data003.a.vm.test.ts` PASS (cross-check số liệu thật với `Cf001A.accounts`: tổng khả dụng + 13 giao dịch khớp); ProgramsManager đăng ký |
| fn-data-004 | Công nợ mở — Phải thu/Phải trả (MAIN-DATA-04) — open items AR/AP feed aging + CF-02 | `uk.fn/.../view/data/004/a/` | **fe-built** | [AGENT.md](./screens/fn-data-004/AGENT.md) | Coder+Review+Test xong (mock data); `data004.a.vm.test.ts` PASS (tổng AR/AP khớp field phẳng ở `data002.a.vm.ts`); ProgramsManager đăng ký |
| fn-data-005 | Giả định vận hành phục vụ dự báo (MAIN-DATA-05) — lịch vay + chi định kỳ feed CF-02 13W | `uk.fn/.../view/data/005/a/` | **fe-built** | [AGENT.md](./screens/fn-data-005/AGENT.md) | Coder+Review+Test xong (mock data); `data005.a.vm.test.ts` PASS; ProgramsManager đăng ký |
| fn-data-006 | Nạp lịch sử đa kỳ — bulk (MAIN-DATA-06) — upload nhiều periodId cùng lúc, nền tảng TS/Dupont đa kỳ | `uk.fn/.../view/data/006/a/` | **fe-built** | [AGENT.md](./screens/fn-data-006/AGENT.md) | Coder+Review+Test xong (mock data); `data006.a.vm.test.ts` PASS — **màn trọng yếu về độ đủ dữ liệu (≥8 quý + ≥1 lỗ kỳ), xem business-analysis.md §10**; ProgramsManager đăng ký |
| fn-data-101 | Kết nối nguồn & lịch nạp (SET-DATA-01) — kênh nạp file/API + lịch nhắc + owner cảnh báo | `uk.fn/.../view/data/101/a/` | **fe-built** | [AGENT.md](./screens/fn-data-101/AGENT.md) | Coder+Review+Test xong (mock data, CRUD wire thật); `data101.a.vm.test.ts` PASS; ProgramsManager đăng ký |
| fn-data-102 | Mapping chỉ tiêu & quy tắc validate (SET-DATA-02) — map cột file ↔ mã chỉ tiêu BCTC + pack rules | `uk.fn/.../view/data/102/a/` | **fe-built** | [AGENT.md](./screens/fn-data-102/AGENT.md) | Coder+Review+Test xong (mock data); `data102.a.vm.test.ts` PASS; ProgramsManager đăng ký |
| fn-data-103 | Ngưỡng stale & cảnh báo thiếu field (SET-DATA-03) — số ngày stale theo nguồn + ngưỡng lệch BCTC–NH | `uk.fn/.../view/data/103/a/` | **fe-built** | [AGENT.md](./screens/fn-data-103/AGENT.md) | Coder+Review+Test xong (mock data); `data103.a.vm.test.ts` PASS; ProgramsManager đăng ký |
| fn-gov-001 | Chốt số kỳ phân tích (MAIN-GOV-01) — certify 1 kỳ hoặc wizard G5 chốt hàng loạt dải kỳ | `uk.fn/.../view/gov/001/a/` | **fe-built** | [AGENT.md](./screens/fn-gov-001/AGENT.md) | Coder+Review+Test xong (mock data, ma trận dùng lại spine `fn-data-001`); `gov001.a.vm.test.ts` PASS; ProgramsManager đăng ký |
| fn-home-001 | Trung tâm điều hành & Radar rủi ro (HOME-00, Wave A) — Hero 3 việc ưu tiên + Operating Pulse + Risk Radar R1–R4 + G0 teaser + Plan vs Actual mỏng + Input Hub | `uk.fn/.../view/home/001/a/` | **fe-built** | [AGENT.md](./screens/fn-home-001/AGENT.md) | Coder+Review+Test xong (mock tái tạo từ `fn-cf-002`/`fn-data-001`/`fn-cfo-001`/`fn-cfo-002`/`fn-gov-001`, R4/G0 no-op vì APAR/macro chưa bootstrap); `home001.a.vm.test.ts` PASS; ProgramsManager đăng ký (HOME001A, group "Trang chủ", subgroup "Trung tâm điều hành") |
| fn-form-001 | Thư viện Công thức (MAIN-FORM-01) | `uk.fn/.../view/form/001/a/` | **fe-built** | [AGENT.md](./screens/fn-form-001/AGENT.md) | Coder+Review+Test xong (mock data); `form001.a.vm.test.ts` PASS; ProgramsManager đăng ký |
| fn-form-002 | Soạn thảo Công thức (MAIN-FORM-02) | `uk.fn/.../view/form/002/a/` | **fe-built** | [AGENT.md](./screens/fn-form-002/AGENT.md) | Coder+Review+Test xong (mock data); `form002.a.vm.test.ts` PASS; ProgramsManager đăng ký |
| fn-form-101 | Quản lý Biến số Hệ thống (SET-FORM-01) | `uk.fn/.../view/form/101/a/` | **fe-built** | [AGENT.md](./screens/fn-form-101/AGENT.md) | Coder+Review+Test xong (mock data); `form101.a.vm.test.ts` PASS; ProgramsManager đăng ký |
| fn-form-102 | Môi trường Kiểm thử Công thức (SET-FORM-02) | `uk.fn/.../view/form/102/a/` | **fe-built** | [AGENT.md](./screens/fn-form-102/AGENT.md) | Coder+Review+Test xong (mock data); `form102.a.vm.test.ts` PASS; ProgramsManager đăng ký |
| fn-cfo-001 | Phân tích Dupont/ROE (MAIN-CFO-01) — 3 nhân tố Dupont RANGE 8Q + Extended DuPont 5 nhân tố + tab ROIC/Kinh tế + cảnh báo SGR | `uk.fn/.../view/cfo/001/a/` | **fe-built** | [AGENT.md](./screens/fn-cfo-001/AGENT.md) | Coder+Review+Test xong; 13 file `cfo*.a.vm.test.ts` PASS (40/40 tổng); ProgramsManager đăng ký |
| fn-cfo-002 | Đánh giá Sức khỏe Tài chính/Z-Score (MAIN-CFO-02) — Altman Z″ RANGE 12Q + Covenant headroom + Lớp cảnh báo 2 (VB-14) + Merton/KMV proxy | `uk.fn/.../view/cfo/002/a/` | **fe-built** | [AGENT.md](./screens/fn-cfo-002/AGENT.md) | Coder+Review+Test xong; 13 file `cfo*.a.vm.test.ts` PASS (40/40 tổng); ProgramsManager đăng ký |
| fn-cfo-003 | Thẩm định Dự án Đầu tư (MAIN-CFO-03) — NPV/IRR/MIRR/PI + Monte Carlo VaR/CVaR + Kịch bản&Hòa vốn + Cây quyết định/quyền chọn thực | `uk.fn/.../view/cfo/003/a/` | **fe-built** | [AGENT.md](./screens/fn-cfo-003/AGENT.md) | Coder+Review+Test xong; 13 file `cfo*.a.vm.test.ts` PASS (40/40 tổng); ProgramsManager đăng ký |
| fn-cfo-004 | Buồng Chỉ huy Chiến lược (MAIN-CFO-04) — WC what-if + Cơ cấu vốn/APV + Thuê vs Mua (VB-18) + Đòn bẩy&Hòa vốn (DOL/DFL/DCL) | `uk.fn/.../view/cfo/004/a/` | **fe-built** | [AGENT.md](./screens/fn-cfo-004/AGENT.md) | Coder+Review+Test xong; 13 file `cfo*.a.vm.test.ts` PASS (40/40 tổng); ProgramsManager đăng ký |
| fn-cfo-005 | Huy động vốn & Hạn mức tín dụng NH (MAIN-CFO-05) — dư nợ/hạn mức VB-11 Điều 136 theo TCTD + vay hợp vốn | `uk.fn/.../view/cfo/005/a/` | **fe-built** | [AGENT.md](./screens/fn-cfo-005/AGENT.md) | Coder+Review+Test xong; 13 file `cfo*.a.vm.test.ts` PASS (40/40 tổng); ProgramsManager đăng ký; **BA §9 có quyết định chưa chốt (a)/(b) — xem business-analysis.md §9 để biết Coder đã xử lý theo hướng nào** |
| fn-cfo-006 | Thẩm định M&A (MAIN-CFO-06) — DCF 2 giai đoạn + Synergy NPV 4 cấu phần + ngưỡng tập trung kinh tế (VB-15) + Accretion/Dilution | `uk.fn/.../view/cfo/006/a/` | **fe-built** | [AGENT.md](./screens/fn-cfo-006/AGENT.md) | Coder+Review+Test xong; 13 file `cfo*.a.vm.test.ts` PASS (40/40 tổng); ProgramsManager đăng ký |
| fn-cfo-007 | So sánh ngành & Benchmark đối thủ (MAIN-CFO-07) — percentile ROE/ROIC/Z/DSO vs ngành (VSIC)/peer tự khai | `uk.fn/.../view/cfo/007/a/` | **fe-built** | [AGENT.md](./screens/fn-cfo-007/AGENT.md) | Coder+Review+Test xong; 13 file `cfo*.a.vm.test.ts` PASS (40/40 tổng); ProgramsManager đăng ký; màn invented, tham chiếu APAR-01 chưa bootstrap |
| fn-cfo-008 | Hoạch định tăng trưởng & Dự phóng (MAIN-CFO-08) — EFN (Ross Ch.4) khi tăng trưởng vượt SGR + Dupont dự phóng 1 kỳ | `uk.fn/.../view/cfo/008/a/` | **fe-built** | [AGENT.md](./screens/fn-cfo-008/AGENT.md) | Coder+Review+Test xong; 13 file `cfo*.a.vm.test.ts` PASS (40/40 tổng); ProgramsManager đăng ký |
| fn-cfo-009 | Cổ tức, Mua lại cổ phần & Phát hành (MAIN-CFO-09) — residual dividend + mua lại (VB-16) + điều kiện trái phiếu/IPO + Gordon | `uk.fn/.../view/cfo/009/a/` | **fe-built** | [AGENT.md](./screens/fn-cfo-009/AGENT.md) | Coder+Review+Test xong; 13 file `cfo*.a.vm.test.ts` PASS (40/40 tổng); ProgramsManager đăng ký |
| fn-cfo-101 | Tham số WACC & CAPM (SET-CFO-01) — Re/Rd sau thuế (trần NĐ132)/WACC + Hamada relever Beta — **nguồn WACC cho toàn module CFO** | `uk.fn/.../view/cfo/101/a/` | **fe-built** | [AGENT.md](./screens/fn-cfo-101/AGENT.md) | Coder+Review+Test xong; 13 file `cfo*.a.vm.test.ts` PASS (40/40 tổng); ProgramsManager đăng ký |
| fn-cfo-102 | Cam kết Tín dụng/Covenant (SET-CFO-02) — ICR/Nợ-EBITDA/DSCR/LGD theo NH + ngưỡng pháp lý D/E≤3 (VB-10) | `uk.fn/.../view/cfo/102/a/` | **fe-built** | [AGENT.md](./screens/fn-cfo-102/AGENT.md) | Coder+Review+Test xong; 13 file `cfo*.a.vm.test.ts` PASS (40/40 tổng); ProgramsManager đăng ký |
| fn-cfo-103 | Danh sách TCTD & Hạn mức tín dụng (SET-CFO-03) — lộ trình % hạn mức VB-11 2024-2029 + Vốn tự có NH | `uk.fn/.../view/cfo/103/a/` | **fe-built** | [AGENT.md](./screens/fn-cfo-103/AGENT.md) | Coder+Review+Test xong; 13 file `cfo*.a.vm.test.ts` PASS (40/40 tổng); ProgramsManager đăng ký |
| fn-cfo-104 | Ngưỡng tập trung kinh tế/VB-15 (SET-CFO-04) — thị phần/TTS/TDT kết hợp + chi phí/độ trễ tuân thủ | `uk.fn/.../view/cfo/104/a/` | **fe-built** | [AGENT.md](./screens/fn-cfo-104/AGENT.md) | Coder+Review+Test xong; 13 file `cfo*.a.vm.test.ts` PASS (40/40 tổng); ProgramsManager đăng ký |
| fn-apar-001 | Phân tích Phải thu & Tuổi nợ (MAIN-APAR-01) — aging 5 bucket + DSO 24M bảng+chart, số liệu AR khớp `fn-data-004` | `uk.fn/.../view/apar/001/a/` | **fe-built** | [AGENT.md](./screens/fn-apar-001/AGENT.md) | Coder+Review+Test xong; PASS (44/44 tổng); ProgramsManager đăng ký |
| fn-apar-002 | Phân tích Phải trả & Lịch đến hạn (MAIN-APAR-02) — lịch 7N + DPO 24M + AP aging 5 bucket + tiết kiệm CK sớm, số liệu AP khớp `fn-data-004` | `uk.fn/.../view/apar/002/a/` | **fe-built** | [AGENT.md](./screens/fn-apar-002/AGENT.md) | Coder+Review+Test xong; PASS (44/44 tổng); ProgramsManager đăng ký |
| fn-apar-101 | Hạn mức tín dụng & kỳ hạn (SET-APAR-01) — master hạn mức/SoNgayChoNo/%CK sớm theo đối tác + tab chuẩn aging readonly | `uk.fn/.../view/apar/101/a/` | **fe-built** | [AGENT.md](./screens/fn-apar-101/AGENT.md) | Coder+Review+Test xong; PASS (44/44 tổng); ProgramsManager đăng ký |
| fn-siif-001 | Hub Rủi ro Đầu tư Quốc gia (MAIN-SIIF-00) — hồ sơ Quốc gia×Loại dự án×Khung thời gian, 5 lớp rủi ro không cộng dồn, chuỗi nhân quả 🔶/🔷, biến bottleneck 8 quý, 5 lối vào quyết định (no-op) | `uk.fn/.../view/siif/001/a/` | **fe-built** | [AGENT.md](./screens/fn-siif-001/AGENT.md) | Coder+Review+Test xong; PASS (45/45 file); ProgramsManager đăng ký (SIIF001A, group "Rủi ro Đầu tư Quốc gia (thăm dò)" — module **SIIF, P-Explore ngoài CFO MVP**, chỉ 1/7 màn tồn tại, `MAIN-SIIF-01…05`/`SET-SIIF-01` chưa có SPEC/mock) — **màn cuối cùng, migrate toàn dự án hoàn tất** |

> **Module FORM (4 màn, 2026-07-29):** bootstrap Phase 0 + BA + Coder cho `MAIN-FORM-01/02` + `SET-FORM-01/02`.
> Screen key mới `fn-form-{001,002,101,102}`. **Chưa có backend thật** — `new-logic`, không tự code BE.
> Coder (FE + mock data) xong cho cả 4 màn — **chưa đăng ký ProgramsManager/sync, chưa Review/Test**.

> **Module CFO (13 màn, 2026-07-29):** bootstrap Phase 0 + BA cho toàn bộ 13 màn `MAIN-CFO-01`…`09` +
> `SET-CFO-01`…`04` từ mock SPA `fn-screen/spa/{ID}/SPEC.md`. Screen key mới `fn-cfo-{001..009,101..104}`
> (webapp `fn`, module `cfo`; Main đánh 001–009, Setting đánh 101–104, đúng convention CF/SYS/DATA/FORM).
> **Chưa có backend thật** — phân tích CFO (Dupont/EFN/WACC/M&A/Z-Score/RANGE đa kỳ…) là `new-logic`
> theo luật cứng CLAUDE.md, không tự code BE. **CFO là module tiêu thụ dữ liệu** — dùng lại số liệu đã
> "chốt" xuyên suốt các SPEC qua nhiều vòng "Prototype Refactor CFO first" (19/07/2026): WACC canonical
> 11,15% (Re=12,825%) từ `fn-cfo-101` (SET-CFO-01) là nguồn phát cho CFO-03/04/06/09; thuế suất TNDN 20%
> đọc readonly từ `fn-sys-102`; TCTD VCB (Vốn tự có 142.000 tỷ, hạn mức 17.040 tỷ) dùng chung giữa
> `fn-cfo-005`/`fn-cfo-103`; ngưỡng VB-15 dùng chung giữa `fn-cfo-006`/`fn-cfo-104`; d (tỷ lệ chi trả cổ
> tức) dùng chung giữa `fn-cfo-008`/`fn-cfo-009`. **⚠ Phát hiện quan trọng:** bộ số liệu nội bộ CFO (DT
> 238,9 tỷ, biên LN ròng 8,2%…) KHÔNG khớp với BCTC thật đã bootstrap ở `fn-data-002` (TS/NV 420 tỷ,
> EBIT 60 tỷ, LNST 45 tỷ) — 2 bộ dữ liệu demo độc lập hình thành ở 2 thời điểm khác nhau; khuyến nghị
> Phase 2 giữ nguyên bộ số nội bộ CFO (đã đồng bộ xuyên suốt 6 màn), không tự đổi theo DATA-002 nếu
> chưa hỏi user (xem business-analysis.md §10 từng màn). `fn-cfo-005` còn 1 quyết định BA chưa chốt
> (theo dõi trần VB-11 đúng bản chất pháp lý vs thêm field "hạn mức NH thực cấp") — Coder KHÔNG tự
> chọn hướng, phải hỏi user trước khi code phần đó. Mọi tham chiếu `MAIN-APAR-01`/`HOME-00`/`MAIN-GOV-01`
> trong các SPEC này đều **chưa bootstrap đủ hoặc ngoài batch** — Coder chỉ mock router path, không tạo
> route thật. Phase 0 + BA (bộ 12 file/màn, tất cả link nội bộ đã verify resolve được) đã xong cho cả 13
> màn — **chưa Coder, chưa đăng ký ProgramsManager/sync, chưa Review/Test**.

> **Module CF (pilot, 7 màn, 2026-07-28):** bootstrap Phase 0 + BA cho toàn bộ 7 màn `MAIN-CF-01`…`04` +
> `SET-CF-01`…`03` từ mock SPA `fn-screen/spa/{ID}/SPEC.md`. Screen key mới `fn-cf-{001..004,101..103}`
> (webapp `fn`, module `cf`; Main đánh 001–004, Setting đánh 101–103 để tránh đụng số khi Main có thêm
> màn sau này). **Chưa có backend thật** — domain logic dòng tiền là `new-logic` theo luật cứng CLAUDE.md,
> không tự code BE, không tái sử dụng `uk.fn/fn.ctx/ffr` cũ (đã quyết). Coder (FE + mock data) và Review
> Phase 3 đã xong (đăng ký menu `ProgramsManager`/`ProgramMaster` + `npm run uk -- sync` + compileJava đều
> PASS); còn Phase 4 Test. BE nối API thật vẫn chờ user hướng dẫn thiết kế riêng.

> **Module SYS (6 màn, 2026-07-28):** bootstrap Phase 0 + BA cho 6 màn Setting `SET-SYS-01`…`05`,`07`
> (SPA gốc không có `SET-SYS-06`) từ mock SPA `fn-screen/spa/SET-SYS-0{1,2,3,4,5,7}/SPEC.md`. Screen key
> mới `fn-sys-{101..106}` (webapp `fn`, module `sys`; toàn bộ là Setting nên đánh số liên tục 101–106,
> không có khối Main). Mapping cũ↔mới: `SET-SYS-01→fn-sys-101`, `02→102`, `03→103`, `04→104`, `05→105`,
> `07→106`. **Chưa có backend thật** — mỗi màn là `new-logic` theo luật cứng CLAUDE.md, không tự code BE.
> `fn-sys-103` là **MERGE stub** trỏ CRUD thật sang `fn-cf-101` (đã `fe-built`) — SPEC đã xác nhận
> 16/07/2026. Mọi tham chiếu module `HOME/CFO/DATA` trong các SPEC này đều **chưa bootstrap** — chỉ ghi
> chú thiết kế tương lai, không nối liên kết chéo màn thật ở Phase 2. Coder (FE + mock data), Review
> Phase 3 (đăng ký menu `ProgramGroup.GROUP_SYS`/`SUB_GROUP_SYS` value 10/20 vào `ProgramMaster.FN` +
> `npm run uk -- sync` + compileJava đều PASS) và Phase 4 Test (6 `sys{101..106}.a.vm.test.ts`, chạy qua
> `run-view-vm-tests.cjs` cùng 7 file CF cũ, tất cả PASS) đã xong. BE nối API thật vẫn hoãn, chờ user
> hướng dẫn thiết kế riêng.

> **Module DATA (9 màn, 2026-07-28):** bootstrap Phase 0 + BA cho 9 màn `MAIN-DATA-01`…`06` +
> `SET-DATA-01`…`03` từ mock SPA `fn-screen/spa/{ID}/SPEC.md`. Screen key mới `fn-data-{001..006,101..103}`
> (webapp `fn`, module `data`; Main đánh 001–006, Setting đánh 101–103, đúng convention CF/SYS).
> **Chưa có backend thật** — mỗi màn là `new-logic` theo luật cứng CLAUDE.md, không tự code BE. Module
> DATA là **nguồn dữ liệu cho các module khác** (CFO/CF/APAR/GOV cần DATA "thật" mới có insight) — nhiều
> SPEC ghi rõ yêu cầu khớp số liệu chéo màn (vd DATA-02 B01/B03 phải khớp `fn-cf-001`/DATA-03/APAR;
> DATA-03 giao dịch phải khớp đúng mock đã dùng ở `fn-cf-001`) và độ sâu dữ liệu tối thiểu (DATA-06 cần
> dải ≥8 quý kèm ≥1 lỗ kỳ để test H-04 — xem business-analysis.md §10 từng màn). Mọi tham chiếu module
> `CFO/APAR/GOV` trong các SPEC này đều **chưa bootstrap** trong registry — chỉ ghi chú thiết kế tương
> lai, Coder chỉ mock router path (`navigateToScreenId`), không tạo route thật. Phase 0 + BA (bộ 12
> file/màn, tất cả link nội bộ đã verify resolve được), Coder (FE + mock data, 2026-07-28), Review
> Phase 3 (đăng ký menu `ProgramGroup.GROUP_DATA`/`SUB_GROUP_DATA` value 11/21 vào `ProgramMaster.FN` +
> `npm run uk -- sync` + `:nts.uk.fn.web:compileJava` đều PASS) và Phase 4 Test (9
> `data{001..006,101..103}.a.vm.test.ts`, chạy qua `run-view-vm-tests.cjs` cùng 7 file CF + 6 file SYS
> cũ — 22/22 PASS) đã xong. Cross-check số liệu chéo màn đã xác nhận bằng test thật: DATA-02 B01
> TS=NV=420 tỷ tự cân đối + B03 tienCuoiKy khớp field TIEN phẳng; DATA-03 import trực tiếp `Cf001A`
> (không hardcode lại) để so tổng khả dụng + 13 giao dịch — **không phải 16 như BA §10 ghi (tài liệu
> cũ hơn cf001 hiện tại, xem comment đầu `data003.a.vm.ts`)**; DATA-04 tổng AR/AP khớp field phẳng
> DATA-02. BE nối API thật vẫn hoãn, chờ user hướng dẫn thiết kế riêng.

> **Module GOV (1 màn, 2026-07-29):** bootstrap Phase 0 + BA + Coder gộp 1 lượt cho `MAIN-GOV-01` từ
> mock SPA `fn-screen/spa/MAIN-GOV-01/SPEC.md`. Screen key mới `fn-gov-001` (webapp `fn`, module `gov`).
> **Không có màn `MAIN-GOV-02`** — wizard chốt dải kỳ (G5, 3 bước) là tab trên chính `fn-gov-001`, đã
> chốt theo SPEC §8 rule 8. **Chưa có backend thật** — certification là `new-logic` theo luật cứng
> CLAUDE.md, không tự code BE. Ma trận sẵn sàng theo kỳ (bctc/arAp/nh/wacc) dùng lại đúng spine 10-quý
> của `fn-data-001` (2024-Q1 → 2026-Q2, `2024-Q3` "Trống") — không bịa dải số riêng, khớp domino với
> tab "Lịch sử đa kỳ" ở DATA-01. `data001.a.vm.ts` (`confirmAndCloseCert()`) đã điều hướng
> `navigateToScreenId('GOV001_A')` từ trước khi màn này bootstrap — xác nhận đúng screen ID. Coder
> (FE + mock data, tab "Chốt một kỳ" dùng `app-approval-layout`, tab "Wizard" dùng `nts-wizard`) đã
> xong; còn Phase 4 Test và đăng ký `ProgramsManager` (xử lý riêng theo yêu cầu user). BE nối API thật
> vẫn hoãn, chờ user hướng dẫn thiết kế riêng.

> **Module HOME (1 màn, 2026-07-30):** bootstrap Phase 0 + BA + Coder gộp 1 lượt cho `HOME-00` từ mock
> SPA `fn-screen/spa/HOME-00/SPEC.md`. Screen key mới `fn-home-001` (webapp `fn`, module `home`) — hub
> tổng hợp (Hero 3 việc ưu tiên R4/R2/G0, Operating Pulse 4 thẻ, Risk Radar R1–R4, G0 teaser, Plan vs
> Actual mỏng G6 + Input Hub readiness), **không** sở hữu dữ liệu riêng. **Chưa có backend thật** — hub
> tổng hợp là `new-logic`, không tự code BE. Toàn bộ số liệu tái tạo đúng công thức/hằng số từ 5 màn đã
> bootstrap thật: ROE 18,5% (`fn-cfo-001`), Z-Score 2,71 vùng "Cảnh báo" + DSCR headroom ~13,6%
> (`fn-cfo-002`), đáy dự báo tiền 13 tuần 6,0 tỷ tại Tuần 6 kịch bản Cơ sở (`fn-cf-002`), tỷ lệ sẵn sàng
> dữ liệu 63% (`fn-data-001`), trạng thái chốt số kỳ hiện tại "Nháp" (`fn-gov-001`) — không copy số minh
> hoạ cũ của SPA gốc. R4 (công nợ — module APAR) và G0 (chính sách vĩ mô — module SIIF/macro) **chưa có
> màn bootstrap** → giữ minh hoạ tĩnh, nút disabled, không `navigateToScreenId` giả. Coder (FE + mock
> data, layout `app-dashboard-layout` + `app-metric-strip-layout`/`app-metric-card`, pattern
> `fov001/a`) đã xong; còn Phase 4 Test và đăng ký `ProgramsManager` (xử lý riêng theo yêu cầu user).
> BE nối API thật vẫn hoãn, chờ user hướng dẫn thiết kế riêng.

> **Module APAR (3 màn, 2026-07-30):** bootstrap Phase 0 + BA cho `MAIN-APAR-01`/`02` + `SET-APAR-01`
> từ mock SPA `fn-screen/spa/{ID}/SPEC.md`. Screen key mới `fn-apar-{001,002,101}` (webapp `fn`, module
> `apar`; Main đánh 001–002, Setting đánh 101). **Chưa có backend thật** — phân tích công nợ là
> `new-logic` theo luật cứng CLAUDE.md, không tự code BE. **APAR là module tiêu thụ dữ liệu** — tái
> dùng đúng số liệu AR/AP thật đã bootstrap ở `fn-data-004` (Tổng phải thu 50 tỷ ₫, Tổng phải trả 45
> tỷ ₫, cùng công thức dpd/bucket), không bịa số độc lập. DSO kỳ hiện tại = 52 ngày khớp giá trị đã
> dùng ở `fn-cfo-007` (đóng vòng lặp canonical hai màn đã tham chiếu chéo). CCC (#97) hiển thị "N/A" ở
> `fn-apar-001` vì DIO chưa tồn tại ở bất kỳ màn nào trong hệ thống (gap toàn hệ thống, không riêng
> module này). `fn-apar-101` là nguồn hạn mức/%CK sớm cho 2 màn Main — tên đối tác dùng `<datalist>`
> khớp `fn-data-004`, không cho gõ tự do. Phase 0 + BA + Coder đã xong cho cả 3 màn (vue-tsc sạch,
> force-build PASS) — **chưa đăng ký ProgramsManager/sync, chưa Review/Test**.

---

## Bộ thiết kế màn chưa vào registry (~40 màn)

Ngoài 2 màn `ready` ở trên, có một bộ đặc tả BA/UI riêng — **[`fn-screen/`](../../../../skills/fn-screen/README.md)**
(rebuild 26/07/2026, thay thế `fn-sceen/financial-screens/` cũ đã xoá; ~40 màn `HOME/MAIN-*/SET-*`,
mỗi màn có Screen Detail `src/{FIN}/`) — **chưa màn nào qua Discovery/Bootstrap**, nên **không** có
screen key `{webapp}-{module}-{num}` và **không** xuất hiện trong bảng Screens ở trên. Coi đây là
input cho Phase 0, không phải màn `ready`.

Khi bootstrap 1 màn từ bộ này vào registry: chạy Discovery như bình thường (dưới), dùng
`SPEC.md` tương ứng làm input tham khảo cho BA (không thay thế Phase 1 — vẫn phải xác nhận
scope API/field thật với user). Bảng đối chiếu screen key cũ (`fov/frp/frs/fst/fse`) ↔ mã màn
mới (`MAIN-CFO-01`…) ở [`fn-sceen/MASTER.md`](../../../fn-sceen/MASTER.md) §5.3.

---

## Nền tri thức module tương lai (chưa có màn/mock)

Sớm hơn cả mục "Bộ thiết kế màn chưa vào registry" ở trên — module dưới đây **chưa có SPEC.md
hay mock HTML nào**, chỉ mới có tài liệu domain reference. Task nào nhắc tới module này thì việc
đầu tiên là đọc tài liệu tham chiếu, không nhảy thẳng vào Discovery.

| Module | Mô tả | Tài liệu tham chiếu | Trạng thái |
|--------|-------|---------------------|------------|
| **SIIF** | Rủi ro đầu tư quốc gia (địa chính trị/vĩ mô) cho DN VN outbound FDI — nền tảng hoạch định chiến lược theo biến số vĩ mô/vi mô | [`fn-sceen/siif-country-risk/README.md`](../../../fn-sceen/siif-country-risk/README.md) (domain reference) · [`fn-screen/spa/MAIN-SIIF-00/`](../../../../skills/fn-screen/spa/MAIN-SIIF-00/) (mock Hub) | Hub `MAIN-SIIF-00` **đã bootstrap** → `fn-siif-001` ở bảng Screens trên (Coder+Review+Test xong, `fe-built`). 6 màn còn lại (`MAIN-SIIF-01…05`/`SET-SIIF-01`) **vẫn `planned`** — chưa có SPEC.md/mock, chưa qua Discovery/Phase 0 |

---

## Thêm màn (Phase 0)

1. Discovery: `@.claude/legacy/screen-discovery/SKILL.md` + Screen key
2. Copy templates → `screens/{screenKey}/`
3. Status → `ready`, link `AGENT.md`
4. Gradle/npm test task nếu có (stack guide)

---

## Search hints

```bash
# View + VM
rg -l "demo/001" uk.com --glob "*.{vue,ts}"
# Component hub
rg -l "NtsDatePicker" uk.vue/src/main/webapp/vue-ui
# Backend WS
rg -n "@RestController|WebService" uk.core uk.fn uk.com --glob "*.java"
```
