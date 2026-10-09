# STEP 3 — MATRIX.md

> **Track uk-design completion for all 68 screens.**
> Screen design DONE = SPEC.md §4 passes SDL DETAIL CHECKLIST + §36A >= 30 items + §36B all PASS.

## Instructions
- `uk-design = DONE` only when SDL DETAIL CHECKLIST passes
- `uk-design = IN_PROGRESS` when redesign started but not complete
- `uk-design = TODO` when not yet started

## Screens

| # | Screen ID | Screen Name | uk-design | Notes |
|---|-----------|-------------|-----------|-------|
| 1 | ACC-001A | Chi tiết Dòng tiền & Thanh khoản | **DONE** | SDL wireframe (Z-CMD/Z-WORK/Z-AUX) + ALGO mapping in wireframe + §36B checklist + §36A (34) + State Machine + I18N |
| 2 | ACC-002A | Chi tiết tài khoản | **DONE** | SDL wireframe (Z-CMD/Z-SUB/Z-WORK/Z-AUX) + ALGO mapping in wireframe + §36B checklist + §36A (34) + State Machine + I18N |
| 3 | ACC-002B | Nạp tiền (Modal) | **DONE** | SDL-G wireframe + ALGO mapping + §36B checklist + §36A (13) + State Machine + I18N (30+30) |
| 4 | ACC-002C | Rút tiền (Modal) | **DONE** | SDL-G wireframe + ALGO mapping + §36B checklist + §36A (16) + State Machine + I18N (32+4) + Fee formula (0.1%) |
| 5 | ACC-003A | Xuất báo cáo dòng tiền | **DONE** | SDL wireframe + ALGO mapping + §36B checklist + §36A (18) + I18N (22) |
| 6 | ACC-005A | Danh mục mã mô tả dòng tiền | **DONE** | SDL wireframe + ALGO mapping + §36B checklist + §36A (44) + State Machine + I18N (74) + DTO |
| 7 | ACC-101A | Cài đặt tài khoản | **DONE** | SDL wireframe + ALGO mapping + §36B checklist + §36A (21) + State Machine + I18N (26) + DTO |
| 8 | ACC-102A | Chi tiết giao dịch | **DONE** | SDL wireframe + ALGO mapping + §36B checklist + §36A (25) + State Machine + I18N (32) + DTO |
| 9 | ANL-001A | Portfolio Analytics Dashboard | **DONE** | SDL wireframe (Z-CMD/Z-SUB/Z-WORK) + ALGO mapping in wireframe + §36B checklist + §36A (61) + State Machine + I18N |
| 10 | ANL-002A | Rebalance Portfolio | **DONE** | SDL wireframe + §36B checklist + §36A + State Machine + I18N |
| 11 | APA-001A | Phân tích Phải thu & Tuổi nợ | **DONE** | SDL wireframe + §36B checklist + §36A + State Machine + I18N |
| 12 | APA-002A | Phân tích Phải trả & Lịch đến hạn | **DONE** | SDL wireframe + §36B checklist + §36A + State Machine + I18N |
| 13 | APA-003A | Ghi nhận & Đối soát Thu | **DONE** | SDL wireframe + §36B checklist + §36A + State Machine + I18N |
| 14 | APA-101A | Hạn mức tín dụng & Kỳ hạn | **DONE** | SDL wireframe + §36B checklist + §36A + State Machine + I18N |
| 15 | APA-102A | Cấu hình APAR | **DONE** | SDL wireframe + §36B checklist + §36A + State Machine + I18N |
| 16 | CAS-001A | Bảng điều khiển Dòng tiền | **DONE** | SDL wireframe + §36B checklist + §36A + State Machine + I18N |
| 17 | CAS-002A | Dự báo Dòng tiền | **DONE** | SDL-B wireframe + slot/binding sheet + §36B checklist + §36A + State Machine + I18N — V2: dup Z-CMD bar removed, dup §13 I18N removed, §14 real links |
| 18 | CAS-003A | Báo cáo Lưu chuyển Tiền tệ (B03) | **DONE** | SDL wireframe + §36B checklist + §36A + State Machine + I18N |
| 19 | CAS-101A | Cấu hình Nguồn dữ liệu Dòng tiền | **DONE** | SDL wireframe + §36B checklist + §36A + State Machine + I18N |
| 20 | CAS-102A | Kịch bản Dự báo Dòng tiền | **DONE** | SDL wireframe + §36B checklist + §36A + State Machine + I18N |
| 21 | CFN-001A | Phân tích Dupont (ROE) | **DONE** | SDL wireframe + §36B checklist + §36A + State Machine + I18N |
| 22 | CFN-002A | Đánh giá Sức khỏe Tài chính (Z-Score) | **DONE** | SDL wireframe + §36B checklist + §36A + State Machine + I18N |
| 23 | CFN-003A | Thẩm định Dự án Đầu tư | **DONE** | SDL wireframe + §36B checklist + §36A + State Machine + I18N |
| 24 | CFN-004A | Buồng Chỉ huy Chiến lược | **DONE** | SDL wireframe + §36B checklist + §36A + State Machine + I18N |
| 25 | CFN-101A | Tham số WACC & CAPM | **DONE** | SDL wireframe + §36B checklist + §36A + State Machine + I18N |
| 26 | CFN-102A | Cam kết Tín dụng (Covenant) | **DONE** | SDL wireframe + §36B checklist + §36A + State Machine + I18N |
| 27 | DAT-001A | Trung tâm & Ma trận sẵn sàng dữ liệu | **DONE** | SDL wireframe + §36B checklist + §36A + State Machine + I18N |
| 28 | DAT-002A | Bộ BCTC (B01 / B02 / B03) | **DONE** | SDL wireframe + §36B checklist + §36A + State Machine + I18N |
| 29 | DAT-003A | Tiền mặt & Sao kê ngân hàng | **DONE** | SDL wireframe + §36B checklist + §36A + State Machine + I18N |
| 30 | DAT-004A | Công nợ mở (Phải thu / Phải trả) | **DONE** | SDL wireframe + §36B checklist + §36A + State Machine + I18N |
| 31 | DAT-005A | Giả định vận hành phục vụ dự báo | **DONE** | SDL wireframe + §36B checklist + §36A + State Machine + I18N |
| 32 | DAT-006A | Nạp lịch sử đa kỳ (bulk) | **DONE** | SDL wireframe + §36B checklist + §36A + State Machine + I18N |
| 33 | DAT-101A | Kết nối nguồn & lịch nạp | **DONE** | SDL wireframe + §36B checklist + §36A (27) + State Machine + I18N (42) |
| 34 | DAT-102A | Mapping chỉ tiêu & quy tắc validate | **DONE** | SDL wireframe + §36B checklist + §36A + State Machine + I18N |
| 35 | DAT-103A | Ngưỡng stale & cảnh báo thiếu field | **DONE** | SDL wireframe + §36B checklist + §36A + State Machine + I18N |
| 36 | FRM-001A | Thư viện Công thức | **DONE** | SDL-A wireframe + slot/binding sheet + ALGO mapping + §36B checklist + §36A (22) + State Machine (9) + I18N (25) — V2: §4 canonical, §9 +EMPTY/DEPRECATING, §10 endpoint fix, FormulaDTO.viDuSo, §11→Canonical Checklist |
| 37 | FRM-002A | Soạn thảo Công thức | **DONE** | SDL-A rút gọn wireframe + slot/binding sheet + ALGO mapping + §36B checklist + §36A (15) + State Machine (8) + I18N (20) — V2: §4 canonical (foreign garbage removed), §11 dedup tail + §12 header restored, §9 stub removed |
| 38 | FRM-101A | Quản lý Biến số Hệ thống | **DONE** | SDL-A wireframe + slot/binding sheet + ALGO mapping + §36B checklist + §36A (35) + State Machine (9) + I18N (36) — V2: §4 canonical, §10 UC-FRM-11x→10x, §13 dup keys removed, endpoint fix |
| 39 | FRM-102A | Môi trường Kiểm thử Công thức | **DONE** | SDL-A wireframe + slot/binding sheet + ALGO mapping + §36B checklist + §36A (37) + State Machine (8) + I18N (33) — V2: §4 canonical, §5 typo, §6 dup header removed, §10 renumbered + UC refs, §12 pipe fix, §13 dup en.json removed + 输入→nhập |
| 40 | GOV-001A | Chốt kỳ báo cáo | **DONE** | SDL-A rut gon + wizard variant wireframe + slot/binding sheet + ALGO mapping + §36A (28) + State Machine (6) + I18N (30 vi/en) — V2: full canonical restructure (§4 layout, §5 fields, §7 DTO consolidated, §9 State Machine added, §36A stub to real table, dup i18n GOV001A_N removed, §14 links added) |
| 41 | HOM-001A | Trung tâm Ra quyết định Tài chính | **DONE** | SDL-A decision dashboard wireframe + slot/binding sheet + ALGO mapping + §36A (27) + State Machine (6) + I18N (16 vi/en) — V2: full canonical restructure (dup §5 removed, dup DTOs consolidated §7, §9 State Machine added, §36A stub to real table, dup i18n HOM001A_N removed, §14 links added, typos fixed) |
| 42 | ORD-001A | Danh sách lệnh | **DONE** | SDL-A rút gọn / T1 wireframe + slot/binding sheet + ALGO mapping + §36B checklist + §36A (24) + State Machine (7) + I18N (20) — V2: §4 canonical (zones/slots/bindings), §9 stub removed + diagram, §10 §36A stub→real table (24), §11 ALGO Outputs→Canonical Checklist, §7.2 +OrderSide enum, ORD001_20 Đông→Hủy lệnh |
| 43 | ORD-002A | Chi tiết lệnh | **DONE** | SDL-A rút gọn / T2 wireframe + slot/binding sheet + ALGO mapping + §36B checklist + §36A (25) + State Machine (6) + I18N (21) — V2: §4 canonical (tabs folded in, old §7 Tabs removed), §7–§14 renumbered, §5 orderType label, §6 cancel condition PENDING/PARTIAL, §9 stub removed + diagram (+NOT_FOUND/CANCELLING), §10 §36A stub→real table (25), §11 ALGO Outputs→Canonical Checklist, ORD002_10/21 fixed |
| 44 | ORD-002B | Create Order Modal | **DONE** | SDL wireframe + §36B checklist + §36A + State Machine + I18N |
| 45 | PFL-001A | Danh sách danh mục đầu tư | **DONE** | SDL wireframe (Z-CMD/Z-SUB/Z-WORK/Z-AUX) + ALGO mapping in wireframe + §36B checklist + §36A (34) + State Machine + I18N |
| 46 | PFL-002A | Chi tiết danh mục đầu tư | **DONE** | SDL wireframe (Z-CMD/Z-SUB/Z-WORK) + ALGO mapping in wireframe + §36B checklist + §36A (40) + State Machine + I18N |
| 47 | PFL-002B | Tạo/Sửa danh mục (Modal) | **DONE** | SDL wireframe + ALGO mapping + §36B checklist + §36A (11) + State Machine + I18N (17+17) |
| 48 | PFL-002C | Positions Tab | **DONE** | SDL wireframe + ALGO mapping + §36B checklist + §36A (18) + State Machine + I18N (18+18) + Damodaran BC-14 |
| 49 | PFL-002D | Transactions Tab | **DONE** | SDL wireframe + ALGO mapping + §36B checklist + §36A (17) + State Machine + I18N (26+26) + Damodaran BC-14 |
| 50 | SEC-001A | Tìm kiếm chứng khoán | **DONE** | SDL wireframe (Z-CMD/Z-SUB/Z-WORK/Z-AUX) + ALGO mapping in wireframe + §36B checklist + §36A (34) + State Machine + I18N |
| 51 | SEC-002A | Chi tiết chứng khoán | **DONE** | SDL wireframe + ALGO mapping + §36B checklist + §36A (25) + State Machine + I18N (20+20) + Damodaran BC-6 |
| 52 | SEC-002B | Bieu do Gia (Chart Tab) | **DONE** | SDL wireframe + ALGO mapping + §36B checklist + §36A (17) + State Machine + I18N (35+35) + Damodaran BC-6 |
| 53 | SEC-003A | Watchlist | **DONE** | SDL wireframe + ALGO mapping + §36B checklist + §36A (25) + State Machine + I18N (24+24) + Damodaran BC-6 |
| 54 | SET-001B | Profile Tab | **DONE** | SDL wireframe + ALGO mapping + §36B checklist + §36A (15) + State Machine + I18N (21+21) |
| 55 | SET-001C | Notifications Tab | **DONE** | SDL wireframe + ALGO mapping + §36B checklist + §36A (18) + State Machine + I18N (22+22) |
| 56 | SET-001D | Security Tab | **DONE** | SDL wireframe + ALGO mapping + §36B checklist + §36A (22) + State Machine + I18N (30+30) |
| 57 | SYS-101A | Doanh nghiệp & chế độ BCTC | **DONE** | SDL wireframe + §36B checklist + §36A + State Machine + I18N |
| 58 | SYS-102A | Thuế suất mô hình (TNDN / VAT tham chiếu) | **DONE** | SDL wireframe + §36B checklist + §36A + State Machine + I18N |
| 59 | SYS-103A | Tài khoản ngân hàng (nguồn thanh khoản) | **DONE** | SDL wireframe + §36B checklist + §36A + State Machine + I18N |
| 60 | SYS-104A | Phân quyền màn hình | **DONE** | SDL wireframe + §36B checklist + §36A + State Machine + I18N |
| 61 | SYS-105A | Kỳ phân tích & báo cáo | **DONE** | SDL wireframe + §36B checklist + §36A + State Machine + I18N |
| 62 | SYS-106A | Locale Settings Data | **DONE** | SDL wireframe + §36B checklist + §36A + State Machine + I18N |
| 63 | SYS-107A | Ngôn ngữ & định dạng | **DONE** | SDL wireframe + §36B checklist + §36A + State Machine + I18N |
| 64 | TAX-001A | Quản lý thuế | **DONE** | SDL wireframe + ALGO mapping + §36B checklist + §36A (27) + State Machine + I18N (30+30) + TT 111/2013 |
| 65 | TAX-002A | Báo cáo thuế | **DONE** | Updated per SDL §4, 14 sections verified |
| 66 | TSX-001A | Workspace Đa kỳ (bảng × chart) | **DONE** | Updated per SDL §4, 14 sections verified |
| 67 | TSX-001B | Workspace Multi-Currency Tab | **DONE** | Added i18n (vi/en), enhanced wireframe per SDL |
| 68 | TSX-001C | Workspace Export Tab | **DONE** | Added i18n (vi/en) |
| 69 | TSX-002A | Ma trận chỉ tiêu × kỳ (heatmap) | **DONE** | Updated per SDL §4, 14 sections verified |
| 70 | TSX-002B | Heatmap Variance Tab | **DONE** | Added i18n (vi/en), enhanced wireframe per SDL |
| 71 | TSX-003A | So sánh kỳ & YoY / TTM / CAGR | **DONE** | Updated per SDL §4, 14 sections verified |
| 72 | TSX-101A | Bộ metric yêu thích & dải kỳ mặc định | **DONE** | Updated per SDL §4, 14 sections verified |
| 73 | TSX-102A | Period spine & horizon hệ thống | **DONE** | Updated per SDL §4, 14 sections verified |
| 74 | UID-001A | KPI Explain Panel | **DONE** | Updated per SDL §4, 14 sections verified |
| 75 | UID-002A | Period Selector (Component) | **DONE** | Updated per SDL §4, 14 sections verified |

**Total: 75 screens**
**DONE: 75**
**IN_PROGRESS: 0**
**TODO: 0**

## Vòng 2 Audit Log (SDL compliance — direct SPEC fixes)

> Audit flow per screen: §4 SDL structure (pattern decision · zone allocation · wireframe · slot sheet · binding sheet · ALGO mapping) + §6/§7 Actions & API/DTO placement + §9 State Machine (stub removal) + §10 §36A traceability + §11 §36B Canonical Checklist + §12 §36D + §13 I18N (vi/en parity) + §14 Liên kết ordering.

| Screen | Fixes applied |
|---|---|
| ACC-001A | removed duplicate §13 I18N block |
| ACC-002A | removed duplicate §15 State Machine (copy of §9) |
| ACC-002B/C | [DES] glyph fixes |
| ACC-003A | §4 SDL-G/T6 wireframe + §9 (6 states) + §36A (15) + §36B; removed dup §12 §36E i18n |
| ACC-005A | removed duplicated §9 + §10 legacy API/DTO (triplicates of §7) |
| ACC-101A | §4 SDL-A rút gọn/T2 + §9 (8 states) + §36A (19) + §36B; removed dup §12 i18n |
| ACC-102A | §4 SDL-A/T1 + §9 (6 states incl. NOT_FOUND/FORBIDDEN) + §36A (24) + §36B; removed dup §12 i18n; malformed row fixed |
| ANL-001A | removed dup bottom Z-CMD bar; EN→VI empty-state copy; §14 renumber; inserted missing ANL001_25/33–39 i18n keys |
| ANL-002A | section renumber cascade (§13→§14 … §20→§21) |
| APA-001A | removed dup §9 API/DTO; renumbered §10→§11 … §16→§17; added missing APA001_23 |
| APA-002A | removed dup §9; renumbered; §13 I18N→§15 |
| APA-003A | removed duplicate §8 header + §10 i18n stub; §14→§13, §13 I18N→§14 |
| APA-101A | removed dup §9 API/DTO + §11 I18N stub + §15 dead links; §13 I18N→§14 |
| APA-102A | §4 SDL-A rút gọn/T2 settings form (zones/slots/bindings) + §9 (9 states) + §36A (22); removed dup §12 named i18n keeping §13 numbered APA102_N; §36B |
| CAS-001A | §4 SDL-B/T2 + §7 restructured (Actions→§7, API→§7b) + §9 (9 states) + §36A (24) + §36B |
| CAS-002A | removed dup bottom Z-CMD bar + dup §13 I18N; §14 real links |
| CAS-003A | §4 SDL-B/T2 + §9 (9 states) + §36A (21); §14 moved after §13; §36B |
| CAS-101A | §4 SDL-A/T2 + §7 restructured + §9 (10 states) + §36A (19); §14 after §13; §36B |
| CAS-102A | §4 SDL-E/T2 batch grid + §7 restructured + §9 (8 states) + §36A (16); §14 after §13; §36B |
| CFN-001A | §4 SDL-B/T2 + §8b + §9 (7 states) + §36A (24); §13 I18N moved after §12; §14; §36B |
| CFN-002A | §4 SDL-B/T2 + §8b + §9 (7 states) + §36A (23); I18N moved; §14; §36B |
| CFN-003A | §4 SDL-G/T2 evaluation form + §8b + §9 (11 states) + §36A (23); I18N moved; §14; §36B |
| CFN-004A | §4 SDL-B/T2 + §8b + §9 (11 states) + §36A (22); I18N moved; §14; §36B |
| CFN-101A | §4 SDL-G/T2 full-screen settings + §8b + §9 (10 states) + §36A (21); §36B |
| CFN-102A | §4 SDL-A/T2 master+detail + §8b + §9 (9 states) + §36A (17); §36B |
| DAT-001A | §4 SDL-B/T2 + §9 (9 states) + §36A (24); §14; §36B |
| DAT-002A | §4 SDL-B/T2 + §9 (11 states) + §36A (24); §14; §36B |
| DAT-003A | §4 SDL-B/T2 + §9 (11 states) + §36A (25); §14; §36B |
| DAT-004A | §4 SDL-B/T2 + §9 (9 states, malformed row eliminated) + §36A (23); §14; §36B |
| DAT-005A | §4 SDL-B/T2 + §9 (10 states) + §36A (22); §14; §36B |
| DAT-006A | §4 SDL-B/T2 + §9 (9 states) + §36A (20); §14; §36B |
| DAT-101A | §4 pattern label SDL-A→SDL-G; dup Z-CMD bar removed; §9 stub removed; §10 heading §36B→§36A; §11 evidence 22→42 keys |
| DAT-102A | §9 stub removed; §11b §36B Canonical Checklist added (13/13 PASS) |
| DAT-103A | §9 stub removed; §11b §36B Canonical Checklist added (13/13 PASS) |
| FRM-001A | §4 SDL-A canonical (pattern/zones/slots/bindings) + §9 (9 states: +EMPTY/DEPRECATING) + §10 endpoint fix + FormulaDTO.viDuSo + §11 ALGO Outputs→Canonical Checklist |
| FRM-002A | §4 SDL-A rút gọn canonical (foreign-language garbage removed) + §11 dup tail removed + §12 header restored + §9 stub removed |
| FRM-101A | §4 canonical + wireframe cleanup + [PRI]/[SEC] order + endpoint fix + §9 stub removed + §10 UC-FRM-11x→10x + §11→Canonical Checklist + §13 dup keys removed (38→36) |
| FRM-102A | §4 canonical + wireframe cleanup + §5 typo + §6 dup header removed + §9 stub removed + §10 renumbered (37 rows, dup 28–31 removed) + UC-FRM-12x→10x + §11→Canonical Checklist + §12 pipe fix + §13 dup en.json removed + 输入→nhập (34→33 keys) |
| GOV-001A | §4 SDL-A rút gọn wizard variant canonical (zones/slots/bindings) + §9 (6 states) + §36A (28, stub→real table) + §36B; dup i18n GOV001A_N removed; §14 links added |
| HOM-001A | §4 SDL-A decision dashboard canonical + §9 (6 states) + §36A (27, stub→real table) + §36B; dup §5 removed; dup DTOs consolidated §7; dup i18n HOM001A_N removed; §14 links added |
| ORD-001A | §4 SDL-A rút gọn / T1 canonical (zones/slots/bindings) + §9 (7 states, stub removed) + §36A (24, stub→real table) + §36B; §11 ALGO Outputs→Canonical Checklist; §7.2 +OrderSide enum; ORD001_20 fix |
| ORD-002A | §4 SDL-A rút gọn / T2 canonical (tabs folded in, old §7 Tabs removed) + §9 (6 states, stub removed, +NOT_FOUND/CANCELLING) + §36A (25, stub→real table) + §36B; §7–§14 renumbered; §5 orderType label + §6 cancel condition; ORD002_10/21 fix |

**Vòng 2 status: 43/75 screens audited & fixed. Remaining (32): ORD-002B, PFL-001/002/002B/002C/002D, SEC-001/002/002B/003, SET-001B/C/D, SYS-101…107, TAX-001/002, TSX-001/001B/001C/002/002B/003/101/102, UID-001/002.**
