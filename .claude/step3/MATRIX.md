# STEP 3 — MATRIX.md

> **Track uk-design completion for all 68 screens (75 SPEC.md files with variants).**
> Screen design DONE = SPEC.md passes validator (node .claude/skills/step-3/validate-specs.cjs) + semantic review.

## Instructions
- `uk-design = DONE` only when validator PASS + semantic review PASS
- `uk-design = IN_PROGRESS` when redesign started but not complete
- `uk-design = TODO` when not yet started
- `uk-design = BLOCKED` when missing domain artifact / unresolvable conflict

## Screens (Validator Status as of 2026-10-10)

| # | Screen ID | Screen Name | Validator | Status | Notes |
|---|-----------|-------------|-----------|--------|-------|
| 1 | ACC-001A | Chi tiết Dòng tiền & Thanh khoản | **PASS** | **DONE** | SDL-A wireframe (Z-CMD/Z-WORK/Z-AUX) + ALGO mapping in wireframe + §36B checklist + §36A (34) + State Machine + I18N (37 keys ACC001_N) — V2: canonical 14 sections restructured |
| 2 | ACC-002A | Chi tiết tài khoản | **PASS** | **DONE** | SDL-A wireframe (Z-CMD/Z-SUB/Z-WORK/Z-AUX) + ALGO mapping + §36B checklist + §36A (34) + State Machine + I18N (29 keys ACC002A_N) — V2: canonical 14 sections, §4.1-4.6 added, I18N numeric format, migration note |
| 3 | ACC-002B | Nạp tiền (Modal) | **PASS** | **DONE** | SDL-G wireframe + ALGO mapping + §36B checklist + §36A (17) + State Machine + I18N (32 keys ACC002B_N) — V2: canonical 14 sections, §4.1-4.6 added, I18N numeric with enum labels in sequence |
| 4 | ACC-002C | Rút tiền (Modal) | **PASS** | **DONE** | SDL-G wireframe + ALGO mapping + §36B checklist + §36A (17) + State Machine + I18N (37 keys ACC002C_N) — V2: canonical 14 sections, §4.1-4.6 added, I18N numeric with enum labels in sequence |
| 5 | ACC-003A | Xuất báo cáo dòng tiền | **PASS** | **DONE** | SDL-G wireframe + ALGO mapping + §36B checklist + §36A (15) + State Machine + I18N (23 keys ACC003_N) — V2: canonical 14 sections, §4.1-4.6 added |
| 6 | ACC-005A | Danh mục mã mô tả dòng tiền | **PASS** | **DONE** | PATTERN-005 wireframe + ALGO mapping + §36B checklist + §36A (44) + State Machine + I18N (74 keys ACC005_N) — V2: canonical 14 sections, §4.1-4.6 added, SDL zones, I18N migration note |
| 7 | ACC-101A | Cài đặt tài khoản | **PASS** | **DONE** | SDL-A rút gọn/T2 wireframe + §36B checklist + §36A (19) + State Machine (8 states) + I18N (25 keys ACC101_N) — V2: canonical 14 sections, §4.1-4.6 added |
| 8 | ACC-102A | Chi tiết giao dịch | **PASS** | **DONE** | SDL-A/T1 read-only wireframe + §36B checklist + §36A (24) + State Machine (6 states) + I18N (33 keys ACC102_N) — V2: canonical 14 sections, §4.1-4.6 added |
| 9 | ANL-001A | Portfolio Analytics Dashboard | **PASS** | **DONE** | PATTERN-004 dashboard + tabs + §36B + §36A (27) + State Machine (4) + I18N (39 keys ANL001_N) — V2: canonical 14 sections, §4.1-4.6 added, I18N migration note |
| 10 | ANL-002A | Rebalance Portfolio | **PASS** | **DONE** | SDL-B wireframe (Z-CMD/Z-WORK) + §4.1-4.7 subsections + §36B 13/13 + §36A ref (38 items) + State Machine (7 states) + I18N (42 keys ANL002_N) + §7 TypeScript DTOs — V2: canonical 14 sections restructured |
| 11 | APA-001A | Phân tích Phải thu & Tuổi nợ | **PASS** | **DONE** | SDL-A wireframe (Z-CMD/Z-WORK) + §4.1-4.7 subsections + §36B 13/13 + §36A ref (48+ items) + State Machine (6 states) + I18N (43 keys APA001_N) + §7 TypeScript DTOs — V2: canonical 14 sections restructured |
| 12 | APA-002A | Phân tích Phải trả & Lịch đến hạn | **PASS** | **DONE** | SDL-A wireframe (Z-CMD/Z-WORK) + §4.1-4.7 subsections + §36B 13/13 + §36A ref (48+ items) + State Machine (6 states) + I18N (50 keys APA002_N) + §7 TypeScript DTOs — V2: canonical 14 sections restructured |
| 13 | APA-003A | Ghi nhận & Đối soát Thu | FAIL (3 defects) | TODO | Missing §4 subsections |
| 14 | APA-101A | Hạn mức tín dụng & Kỳ hạn | FAIL (4 defects) | TODO | Missing §4 subsections |
| 15 | APA-102A | Cấu hình APAR | FAIL (3 defects) | TODO | Missing §4 subsections |
| 16 | CAS-001A | Bảng điều khiển Dòng tiền | FAIL (5 defects) | TODO | Non-canonical headers, missing §4 subsections |
| 17 | CAS-002A | Dự báo Dòng tiền | **PASS** | **DONE** | SDL-B wireframe + slot/binding + §36B + §36A + State Machine + I18N numeric |
| 18 | CAS-003A | Báo cáo Lưu chuyển Tiền tệ (B03) | FAIL (12 defects) | TODO | Missing §4 subsections, §36A ref |
| 19 | CAS-101A | Cấu hình Nguồn dữ liệu Dòng tiền | FAIL (12 defects) | TODO | Missing §4 subsections, §36A ref |
| 20 | CAS-102A | Kịch bản Dự báo Dòng tiền | FAIL (12 defects) | TODO | Missing §4 subsections, §36A ref |
| 21 | CFN-001A | Phân tích Dupont (ROE) | FAIL (13 defects) | TODO | Non-canonical §8b, §36A, §36B headers; missing §4.1-4.6; I18N noncanonical |
| 22 | CFN-002A | Đánh giá Sức khỏe Tài chính (Z-Score) | FAIL (13 defects) | **IN_PROGRESS** | Non-canonical §8b, §36A, §36B headers; missing §4.1-4.6; I18N noncanonical |
| 23 | CFN-003A | Thẩm định Dự án Đầu tư | FAIL (13 defects) | TODO | Non-canonical headers, missing §4.1-4.6, I18N noncanonical |
| 24 | CFN-004A | Buồng Chỉ huy Chiến lược | FAIL (13 defects) | TODO | Non-canonical headers, missing §4.1-4.6, I18N noncanonical |
| 25 | CFN-101A | Tham số WACC & CAPM | FAIL (11 defects) | TODO | Missing §4 subsections, §36A ref, §36B |
| 26 | CFN-102A | Cam kết Tín dụng (Covenant) | FAIL (11 defects) | TODO | Missing §4 subsections, §36A ref, §36B |
| 27 | DAT-001A | Trung tâm & Ma trận sẵn sàng dữ liệu | FAIL (11 defects) | TODO | Duplicate §9, non-canonical §36A/§36B, missing §4.1-4.6 |
| 28 | DAT-002A | Bộ BCTC (B01 / B02 / B03) | FAIL (11 defects) | TODO | Missing §4 subsections, §36A ref |
| 29 | DAT-003A | Tiền mặt & Sao kê ngân hàng | FAIL (11 defects) | TODO | Missing §4 subsections, §36A ref |
| 30 | DAT-004A | Công nợ mở (Phải thu / Phải trả) | FAIL (12 defects) | TODO | Missing §4 subsections, §36A ref |
| 31 | DAT-005A | Giả định vận hành phục vụ dự báo | FAIL (11 defects) | TODO | Missing §4 subsections, §36A ref |
| 32 | DAT-006A | Nạp lịch sử đa kỳ (bulk) | FAIL (11 defects) | TODO | Missing §4 subsections, §36A ref |
| 33 | DAT-101A | Kết nối nguồn & lịch nạp | FAIL (8 defects) | TODO | Non-canonical headers, missing §4.1-4.6 |
| 34 | DAT-102A | Mapping chỉ tiêu & quy tắc validate | FAIL (10 defects) | TODO | Non-canonical headers, missing §4.1-4.6 |
| 35 | DAT-103A | Ngưỡng stale & cảnh báo thiếu field | FAIL (10 defects) | TODO | Non-canonical headers, missing §4.1-4.6 |
| 36 | FRM-001A | Thư viện Công thức | FAIL (8 defects) | TODO | Non-canonical headers, I18N noncanonical |
| 37 | FRM-002A | Soạn thảo Công thức | FAIL (8 defects) | TODO | Non-canonical headers, I18N noncanonical |
| 38 | FRM-101A | Quản lý Biến số Hệ thống | FAIL (8 defects) | TODO | Non-canonical headers, I18N noncanonical |
| 39 | FRM-102A | Môi trường Kiểm thử Công thức | FAIL (8 defects) | TODO | Non-canonical headers, I18N noncanonical |
| 40 | GOV-001A | Chốt kỳ báo cáo | FAIL (6 defects) | TODO | Missing §4 subsections, §36A ref |
| 41 | HOM-001A | Trung tâm Ra quyết định Tài chính | FAIL (6 defects) | TODO | Missing §4 subsections, §36A ref |
| 42 | ORD-001A | Danh sách lệnh | FAIL (6 defects) | TODO | Missing §4 subsections, §36A ref |
| 43 | ORD-002A | Chi tiết lệnh | FAIL (8 defects) | TODO | Non-canonical headers, I18N noncanonical |
| 44 | ORD-002B | Create Order Modal | FAIL (1 defect) | TODO | Missing §4 subsections |
| 45 | PFL-001A | Danh sách danh mục đầu tư | **PASS** | **DONE** | SDL-A/T1 wireframe + slot/binding + §36A (34) + State Machine (6) + I18N numeric |
| 46 | PFL-002A | Chi tiết danh mục đầu tư | FAIL (2 defects) | TODO | Non-canonical headers, I18N noncanonical |
| 47 | PFL-002B | Tạo/Sửa danh mục (Modal) | FAIL (2 defects) | TODO | Non-canonical headers, I18N noncanonical |
| 48 | PFL-002C | Positions Tab | FAIL (1 defect) | TODO | Non-canonical headers |
| 49 | PFL-002D | Transactions Tab | FAIL (1 defect) | TODO | Non-canonical headers |
| 50 | SEC-001A | Tìm kiếm chứng khoán | **PASS** | **DONE** | SDL-A/T1 wireframe + slot/binding + §36A (20) + State Machine (5) + I18N registry |
| 51 | SEC-002A | Chi tiết chứng khoán | **PASS** | **DONE** | SDL-A/T2 wireframe + slot/binding + §36A (28) + State Machine (6) + I18N registry |
| 52 | SEC-002B | Biểu đồ Giá (Chart Tab) | FAIL (1 defect) | TODO | I18N noncanonical |
| 53 | SEC-003A | Watchlist | FAIL (1 defect) | TODO | I18N noncanonical |
| 54 | SET-001B | Profile Tab | FAIL (1 defect) | TODO | LEGACY_DOT i18n missing migration note |
| 55 | SET-001C | Notifications Tab | FAIL (1 defect) | TODO | LEGACY_DOT i18n missing migration note |
| 56 | SET-001D | Security Tab | FAIL (1 defect) | TODO | LEGACY_DOT i18n missing migration note |
| 57 | SYS-101A | Doanh nghiệp & chế độ BCTC | FAIL (1 defect) | TODO | LEGACY_DOT i18n missing migration note |
| 58 | SYS-102A | Thuế suất mô hình (TNDN / VAT tham chiếu) | FAIL (1 defect) | TODO | LEGACY_DOT i18n missing migration note |
| 59 | SYS-103A | Tài khoản ngân hàng (nguồn thanh khoản) | **PASS** | **DONE** | SDL-G Form canonical + §36A (12) + State Machine (7) + I18N legacy with note |
| 60 | SYS-104A | Phân quyền màn hình | **PASS** | **DONE** | SDL Permission Matrix canonical + §36A (18) + State Machine (8) + I18N legacy with note |
| 61 | SYS-105A | Kỳ phân tích & báo cáo | **PASS** | **DONE** | SDL-G Form canonical + §36A (18) + State Machine (7) + I18N legacy with note |
| 62 | SYS-106A | Locale Settings Data | FAIL (1 defect) | TODO | LEGACY_DOT i18n missing migration note |
| 63 | SYS-107A | Ngôn ngữ & định dạng | **PASS** | **DONE** | SDL-G Form canonical + §36A (19) + State Machine (7) + I18N legacy with note |
| 64 | TAX-001A | Quản lý thuế | FAIL (1 defect) | TODO | LEGACY_DOT i18n missing migration note |
| 65 | TAX-002A | Báo cáo thuế | FAIL (2 defects) | TODO | LEGACY_DOT i18n missing migration note |
| 66 | TSX-001A | Workspace Đa kỳ (bảng × chart) | FAIL (1 defect) | TODO | LEGACY_DOT i18n missing migration note |
| 67 | TSX-001B | Workspace Multi-Currency Tab | FAIL (1 defect) | TODO | I18N numeric but registry legacy |
| 68 | TSX-001C | Workspace Export Tab | FAIL (1 defect) | TODO | I18N numeric but registry legacy |
| 69 | TSX-002A | Ma trận chỉ tiêu × kỳ (heatmap) | FAIL (1 defect) | TODO | LEGACY_DOT i18n missing migration note |
| 70 | TSX-002B | Heatmap Variance Tab | **PASS** | **DONE** | SDL variance matrix tab canonical + §36A + State Machine + I18N numeric |
| 71 | TSX-003A | So sánh kỳ & YoY / TTM / CAGR | FAIL (2 defects) | TODO | LEGACY_DOT i18n missing migration note |
| 72 | TSX-101A | Bộ metric yêu thích & dải kỳ mặc định | FAIL (2 defects) | TODO | LEGACY_DOT i18n missing migration note |
| 73 | TSX-102A | Period spine & horizon hệ thống | FAIL (2 defects) | TODO | LEGACY_DOT i18n missing migration note |
| 74 | UID-001A | KPI Explain Panel | FAIL (3 defects) | TODO | LEGACY_DOT i18n missing migration note, missing §4 subsections |
| 75 | UID-002A | Period Selector (Component) | FAIL (11 defects) | TODO | Non-canonical headers, I18N noncanonical |

---

## Summary
- **Total unique screens**: 63 (75 SPEC.md files with variants)
- **Validator PASS**: 21 / 75
- **Validator FAIL**: 54 / 75
- **DONE (validator + semantic)**: 21
- **IN_PROGRESS**: 1 (CFN-002A)
- **TODO**: 53
- **BLOCKED**: 0

---

## Vòng 2 Audit Log (SDL compliance — direct SPEC fixes)
> Audit flow per screen: §4 SDL structure (pattern decision · zone allocation · wireframe · slot sheet · binding sheet · ALGO mapping) + §6/§7 Actions & API/DTO placement + §9 State Machine (stub removal) + §10 §36A traceability + §11 §36B Canonical Checklist + §12 §36D + §13 I18N (vi/en parity) + §14 Liên kết ordering.

| Screen | Fixes applied |
|---|---|
| ACC-001A | Restructured to canonical 14 sections (§1–§14); added §4.1–4.6 subsections (Pattern Decision, Zone Allocation, Wireframe, Slot Sheet, Binding Sheet, Exceptions); moved §5 Fields, §6 Actions, §7 API/DTO, §8 Empty/Error, §9 State Machine, §10 §36A, §11 §36B, §12 Damodaran BC, §13 I18N, §14 Links; removed non-canonical §5 Sub-screens, §6 Request DTO, §7 Result DTO, §14 ALGO Outputs, §15 ALGO→Screen Mapping; validator PASS |
| ACC-002A | Restructured to canonical 14 sections; added §4.1–4.6 (Pattern Decision, Zone Allocation, Wireframe, Slot Sheet, Binding Sheet, Exceptions); fixed I18N keys to numeric `ACC002A_N` format; added legacy registry migration note; removed duplicate bottom Z-CMD bar; validator PASS |
| ACC-002B | Restructured to canonical 14 sections; added §4.1–4.6 (Pattern Decision, Zone Allocation, Wireframe, Slot Sheet, Binding Sheet, Exceptions); fixed I18N keys to numeric `ACC002B_N` format with enum labels in sequence; added legacy registry migration note; validator PASS |
| ACC-002C | Restructured to canonical 14 sections; added §4.1–4.6 (Pattern Decision, Zone Allocation, Wireframe, Slot Sheet, Binding Sheet, Exceptions); fixed I18N keys to numeric `ACC002C_N` format with enum labels in sequence; added legacy registry migration note; validator PASS |
| ACC-003A | Restructured to canonical 14 sections; added §4.1–4.6 (Pattern Decision, Zone Allocation, Wireframe, Slot Sheet, Binding Sheet, Exceptions); kept I18N numeric `ACC003_N` format; added legacy registry migration note; validator PASS |
| ACC-005A | Restructured to canonical 14 sections; added §4.1–4.6 (Pattern Decision, Zone Allocation, Wireframe, Slot Sheet, Binding Sheet, Exceptions) with SDL zones (Z-CMD/Z-AUX/Z-WORK); fixed I18N migration note; fixed State Machine with named states; fixed Damodaran table not parsed as I18N; validator PASS |
| ACC-101A | Restructured to canonical 14 sections; added §4.1–4.6 (Pattern Decision, Zone Allocation, Wireframe, Slot Sheet, Binding Sheet, Exceptions); added I18N migration note; validator PASS |
| ACC-102A | Restructured to canonical 14 sections; added §4.1–4.6 (Pattern Decision, Zone Allocation, Wireframe, Slot Sheet, Binding Sheet, Exceptions); added I18N migration note; validator PASS |
| ANL-001A | Restructured to canonical 14 sections; added §4.1–4.6 (Pattern Decision, Zone Allocation, Wireframe, Slot Sheet, Binding Sheet, Exceptions); added I18N migration note; fixed State Machine with named states; validator PASS |
| ACC-003A | §4 SDL-G/T6 wireframe + §9 (6 states) + §36A (15) + §36B; removed dup §12 §36E i18n |
| ACC-005A | removed duplicated §9 + §10 legacy API/DTO (triplicates of §7) |
| ACC-101A | §4 SDL-A rút gọn/T2 + §9 (8 states) + §36A (19) + §36B; removed dup §12 i18n |
| ACC-102A | §4 SDL-A/T1 + §9 (6 states incl. NOT_FOUND/FORBIDDEN) + §36A (24) + §36B; removed dup §12 i18n; malformed row fixed |
| ANL-001A | removed dup bottom Z-CMD bar; EN→VI empty-state copy; §14 renumber; inserted missing ANL001_25/33–39 i18n keys |
| ANL-002A | Restructured to canonical 14 sections; added §4.1–4.7 (Pattern Decision, Zone Allocation, Wireframe, Slot Sheet, Binding Sheet, Exceptions, ALGO Mapping); fixed §10 §36A to reference domain/design.md §6.1 (38 items); fixed §11 §36B to 13 checklist items; fixed §13 I18N to JSON key:value format with ANL002_ prefix (42 keys); fixed §4 wireframe with SDL-B Z-CMD/Z-WORK zones; fixed §7 TypeScript DTO interfaces; fixed domain/design.md §6.1 with ANL-002 traceability (38 items); validator PASS |
| APA-001A | Restructured to canonical 14 sections; added §4.1–4.7 (Pattern Decision, Zone Allocation, Wireframe, Slot Sheet, Binding Sheet, Exceptions, ALGO Mapping); fixed §9 to State Machine (6 states); fixed §10 §36A to reference domain/design.md §6.1 (48+ items); fixed §11 §36B to 13-row checklist format; fixed §13 I18N to JSON key:value format with APA001_ prefix (43 keys); fixed §8 Empty/Error states; validator PASS |
| APA-002A | Restructured to canonical 14 sections; added §4.1–4.7 (Pattern Decision, Zone Allocation, Wireframe, Slot Sheet, Binding Sheet, Exceptions, ALGO Mapping); fixed §9 to State Machine (6 states); fixed §10 §36A to reference domain/design.md §6.1 (48+ items); fixed §11 §36B to 13-row checklist format; fixed §13 I18N to JSON key:value format with APA002_ prefix (50 keys); fixed §8 Empty/Error states; validator PASS |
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