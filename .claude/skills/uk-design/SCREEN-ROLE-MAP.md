# SCREEN-ROLE-MAP — Surface role (SoI)

> Mỗi surface = **một** role. Không tạo Main/menu mới chỉ để chỉnh tham số hoặc xem phụ.  
> Luật: U0 `CHECKLIST-vue-edit.md` · Pilot: `CAS/002/a` (CAS-002).  
> **Không** xóa menu/route chỉ vì map — cần user OK sau khi review.

**Roles:** `main` · `set-modal` · `tab-of:{parent}` · `chrome`

| Role | Khi nào | Surface |
|------|---------|---------|
| **main** | Một quyết định; điểm vào hàng ngày | Menu + `app-page-layout` |
| **set-modal** | Cấu hình giả định/ngưỡng/map cho Main | Dialog / ScreenModal từ Main (route sâu OK, không menu-first) |
| **tab-of:{parent}** | Cùng quyết định, góc nhìn khác | Tab/panel trên parent — **không** menu riêng |
| **chrome** | Period, explain, toast | Component / dialog nhỏ |

**Test:** User phải “vào menu khác rồi quay lại” chỉ để chỉnh tham số / xem phụ? → **không** được `main`.

---

## Seed map (path runtime · SPEC · role)

| View path | SPEC id | Role | Parent | Quyết định 1 câu | Ghi chú |
|-----------|---------|------|--------|------------------|---------|
| `HOM/001/a` | HOM-001 | **main** | — | Hub: 1 CTA quyết định + alert CF đã khóa | Hub SoI |
| `CAS/002/a` | CAS-002 | **main** (pilot) | — | Chạy dự báo 13W → thiếu tiền khi nào → khóa phiên bản cho HOME | First viewport = quyết định + 1 chart |
| *(panel trong CAS/002/a)* | CAS-002 · Actual 12M | **tab-of:CAS/002/a** | CAS/002/a | Đối chiếu quá khứ, không trộn Fwd | Không menu riêng |
| *(panel trong CAS/002/a)* | CAS-002 · Phiên bản / so sánh | **tab-of:CAS/002/a** | CAS/002/a | Lưu/so sánh snapshot trước khi khóa | So sánh có thể modal |
| *(dialog trong CAS/002/a)* | UID-001 | **chrome** | CAS/002/a | Giải thích lineage số dư | `app-shell-dialog` — đã đúng |
| `CAS/001/a` | CAS-001 | **main** | — | Vị thế tiền mặt / thanh khoản hiện tại | Ranking + MD; chart progressive |
| `CAS/002/a` | CAS-002 | **main** (pilot) | — | Chạy dự báo 13W → thiếu tiền khi nào → khóa phiên bản cho HOME | First viewport = quyết định + 1 chart |
| *(panel trong CAS/002/a)* | CAS-002 · Actual 12M | **tab-of:CAS/002/a** | CAS/002/a | Đối chiếu quá khứ, không trộn Fwd | Không menu riêng |
| *(panel trong CAS/002/a)* | CAS-002 · Phiên bản / so sánh | **tab-of:CAS/002/a** | CAS/002/a | Lưu/so sánh snapshot trước khi khóa | So sánh có thể modal |
| *(dialog trong CAS/002/a)* | UID-001 | **chrome** | CAS/002/a | Giải thích lineage số dư | `app-shell-dialog` — đã đúng |
| `CAS/102/a` | CAS-102 | **set-modal** | CAS/002/a | Định nghĩa kịch bản + ngưỡng an toàn cho CF-02 | Deep-link từ CF-02; ẩn menu |
| `CAS/003/a` | CAS-003 | **main** | — | Đọc / xuất B03 lưu chuyển tiền | Table-first; chart = switch |
| *(chưa có)* | *(chưa có)* | **main** | — | Quyết định hedge FX còn thiếu | OUT — không có trong 42 màn |
| `CAS/101/a` | CAS-101 | **set-modal** | CAS/001/a | Liên kết TK NH cho CF-01 | MERGE đích của SYS-103; ẩn menu |
| *(chưa có)* | *(chưa có)* | **set-modal** | *(chưa có)* | TCTD cấp phép + biên độ FX cho hedge | OUT — không có trong 42 màn |
| `CFN/001/a` | CFN-001 | **main** | — | ROE / Dupont — quyết định sức khỏe sinh lời | Explain = chrome |
| `CFN/002/a` | CFN-002 | **main** | — | Z-Score / covenant | |
| `CFN/003/a` | CFN-003 | **main** | — | NPV/IRR — nên đầu tư? | WACC params = set-modal/chrome |
| `CFN/004/a` | CFN-004 | **main** | — | What-if WC / cơ cấu vốn | Tab con = tab-of |
| `CFN/101/a`–`104` | SET-CFO-* | **set-modal** / **chrome** | cfo/* | Ngưỡng WACC / tham số | Không menu-first nếu chỉ phục vụ 1 Main |
| *(SPEC)* | TSX-001 | **main** | — | Workspace đa kỳ | Chưa có `view/ts/**` |
| *(SPEC)* | TSX-002 | **tab-of:TS-01** | TS-01 | Heatmap chỉ tiêu × kỳ | MASTER **THIN** |
| *(SPEC)* | TSX-003 | **tab-of:TS-01** | TS-01 | YoY/TTM/CAGR | MASTER **MERGE → TS-01** |
| `TSX/001/a` | FRM-001 | **main** | — | Máy tính / Thư viện Công thức (#1–#510) | SoT Công thức — mega-nav 1 entry |
| `FRM/101/a` | FRM-101 | **set-modal** / secondary | TSX/001/a | Quản lý Biến số Hệ thống | KEEP; menu phụ nhóm Công thức |
| `form/001` | — | **retired** | TSX/001/a | mock Thư viện | DELETED — SoT = `TSX/001/a` |
| `form/002` | — | **retired** | TSX/001/a | Soạn thảo kéo-thả | DELETED |
| `form/102` | — | **retired** | TSX/001/a | Kiểm thử mock | DELETED |
| `SYS/103/a` *(hoặc stub)* | SYS-103 | **set-modal** → merge | CAS-101 | TK ngân hàng | MASTER **MERGE → CAS-101**; stub redirect |
| `DAT/001/a` | DAT-001 | **main** | — | Hub sẵn sàng dữ liệu | Hub |
| `DAT/002/a` | DAT-002 | **main** (drill) | DAT/001/a | Bộ BCTC theo kỳ | Ưu tiên vào từ hub; tránh 6 menu ngang hàng nếu hub đủ |
| `DAT/003/a` | DAT-003 | **main** (drill) | DAT/001/a | Tiền mặt & NH | idem |
| `DAT/004/a` | DAT-004 | **main** (drill) | DAT/001/a | AR/AP mở | idem |
| `DAT/005/a` | DAT-005 | **main** (drill) | DAT/001/a | Drivers dự báo | idem |
| `DAT/006/a` | DAT-006 | **main** (drill) | DAT/001/a | Bulk đa kỳ | idem |
| `DAT/101/a`–`103` | SET-DATA-* | **set-modal** | DAT/001/a | Kết nối / map / stale | |
| `APA/001/a` | APA-001 | **main** | — | Aging / DSO | |
| `APA/002/a` | APA-002 | **main** | — | Lịch AP / DPO | |
| *(component)* | UID-002 | **chrome** | — | Kỳ chung header | |
| *(component)* | UID-001 | **chrome** | — | Explain-the-number | Mọi Main |

---

## Pilot CF-02 — hierarchy (chốt)

**Quyết định:** CFO chạy dự báo 13 tuần → thấy thiếu tiền / khi nào → khóa phiên bản để HOME nhận đúng một cảnh báo.

| Khối | Role / vị trí |
|------|----------------|
| Kỳ · Kịch bản · Chạy · (Xuất) | Criteria — first viewport |
| Alert HOME/APAR badge | First viewport |
| ≤3 KPI: Ngày chạm · Thiếu hụt max · Số dư cuối | First viewport |
| Chart số dư 13W + ngưỡng ‖ bảng tuần | First viewport (`app-pair-layout`) |
| Thu/chi/đầu kỳ · CFaR | **tab-of** “Tóm tắt thêm” |
| Actual 12M | **tab-of** “Quá khứ” |
| Phiên bản / so sánh | **tab-of** “Phiên bản” |
| Explain | **chrome** dialog |
| Cài đặt kịch bản | **set-modal** (dialog tối thiểu + link `CAS/102/a`) |

---

## Changelog

| Ngày | Việc |
|------|------|
| 2026-08-07 | Seed map + pilot CF-02 role; chưa gỡ menu CAS-102 |
| 2026-08-07 | Phase 0 inventory + Wave plan; W0 CF-02 sealed; W1 surgical CAS/001/a · CFN/001/a · APA/001/a · DAT/001/a · GOV/001/a |
| 2026-08-07 | **User OK demote** — ẩn SET khỏi menu (ProgramSubGroup); deep-link từ Main; W1 complete + W2 DATA purpose |
| 2026-08-07 | W3–W6 closed — CFO/CF/APAR/FORM/SYS/FUNC purpose + SoI focus; fleet waves complete |
| 2026-08-07 | **`/fn-ui` group Dòng tiền** — IA families; menu rename; cross-links; CF-103 KEEP as SET of CF-04; CF-001 chart progressive |
| 2026-08-14 | Gộp Công thức → `TSX/001/a` SoT; gỡ form/001·002·102 + DEMO001A khỏi product menu; giữ FRM/101/a |
