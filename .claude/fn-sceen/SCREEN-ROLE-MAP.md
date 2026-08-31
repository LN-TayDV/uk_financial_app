# SCREEN-ROLE-MAP — Surface role (SoI)

> Mỗi surface = **một** role. Không tạo Main/menu mới chỉ để chỉnh tham số hoặc xem phụ.  
> Luật: U0 `CHECKLIST-vue-edit.md` · Pilot: `cf/002` (MAIN-CF-02).  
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
| `home/001` | HOME-00 | **main** | — | Hub: 1 CTA quyết định + alert CF đã khóa | Hub SoI |
| `cf/002` | MAIN-CF-02 | **main** (pilot) | — | Chạy dự báo 13W → thiếu tiền khi nào → khóa phiên bản cho HOME | First viewport = quyết định + 1 chart |
| *(panel trong cf/002)* | MAIN-CF-02 · Actual 12M | **tab-of:cf/002** | cf/002 | Đối chiếu quá khứ, không trộn Fwd | Không menu riêng |
| *(panel trong cf/002)* | MAIN-CF-02 · Phiên bản / so sánh | **tab-of:cf/002** | cf/002 | Lưu/so sánh snapshot trước khi khóa | So sánh có thể modal |
| *(dialog trong cf/002)* | UI-EXPLAIN | **chrome** | cf/002 | Giải thích lineage số dư | `app-shell-dialog` — đã đúng |
| `cf/001` | MAIN-CF-01 | **main** | — | Vị thế tiền mặt / thanh khoản hiện tại | Ranking + MD; chart progressive |
| `cf/002` | MAIN-CF-02 | **main** (pilot) | — | Chạy dự báo 13W → thiếu tiền khi nào → khóa phiên bản cho HOME | First viewport = quyết định + 1 chart |
| *(panel trong cf/002)* | MAIN-CF-02 · Actual 12M | **tab-of:cf/002** | cf/002 | Đối chiếu quá khứ, không trộn Fwd | Không menu riêng |
| *(panel trong cf/002)* | MAIN-CF-02 · Phiên bản / so sánh | **tab-of:cf/002** | cf/002 | Lưu/so sánh snapshot trước khi khóa | So sánh có thể modal |
| *(dialog trong cf/002)* | UI-EXPLAIN | **chrome** | cf/002 | Giải thích lineage số dư | `app-shell-dialog` — đã đúng |
| `cf/102` | SET-CF-02 | **set-modal** | cf/002 | Định nghĩa kịch bản + ngưỡng an toàn cho CF-02 | Deep-link từ CF-02; ẩn menu |
| `cf/003` | MAIN-CF-03 | **main** | — | Đọc / xuất B03 lưu chuyển tiền | Table-first; chart = switch |
| `cf/004` | MAIN-CF-04 | **main** | — | Quyết định hedge FX còn thiếu | Family Rủi ro |
| `cf/101` | SET-CF-01 | **set-modal** | cf/001 | Liên kết TK NH cho CF-01 | MERGE đích của SET-SYS-03; ẩn menu |
| `cf/103` | SET-CF-03 | **set-modal** | cf/004 | TCTD cấp phép + biên độ FX | **KEEP** trong Dòng tiền (phục vụ CF-04); không MOVE SYS |
| `cfo/001` | MAIN-CFO-01 | **main** | — | ROE / Dupont — quyết định sức khỏe sinh lời | Explain = chrome |
| `cfo/002` | MAIN-CFO-02 | **main** | — | Z-Score / covenant | |
| `cfo/003` | MAIN-CFO-03 | **main** | — | NPV/IRR — nên đầu tư? | WACC params = set-modal/chrome |
| `cfo/004` | MAIN-CFO-04 | **main** | — | What-if WC / cơ cấu vốn | Tab con = tab-of |
| `cfo/101`–`104` | SET-CFO-* | **set-modal** / **chrome** | cfo/* | Ngưỡng WACC / tham số | Không menu-first nếu chỉ phục vụ 1 Main |
| *(SPEC)* | MAIN-TS-01 | **main** | — | Workspace đa kỳ | Chưa có `view/ts/**` |
| *(SPEC)* | MAIN-TS-02 | **tab-of:TS-01** | TS-01 | Heatmap chỉ tiêu × kỳ | MASTER **THIN** |
| *(SPEC)* | MAIN-TS-03 | **tab-of:TS-01** | TS-01 | YoY/TTM/CAGR | MASTER **MERGE → TS-01** |
| `func/001` | MAIN-FORM-01 | **main** | — | Máy tính / Thư viện Công thức (#1–#510) | SoT Công thức — mega-nav 1 entry |
| `form/101` | SET-FORM-01 | **set-modal** / secondary | func/001 | Quản lý Biến số Hệ thống | KEEP; menu phụ nhóm Công thức |
| `form/001` | — | **retired** | func/001 | mock Thư viện | DELETED — SoT = `func/001` |
| `form/002` | — | **retired** | func/001 | Soạn thảo kéo-thả | DELETED |
| `form/102` | — | **retired** | func/001 | Kiểm thử mock | DELETED |
| `sys/103` *(hoặc stub)* | SET-SYS-03 | **set-modal** → merge | SET-CF-01 | TK ngân hàng | MASTER **MERGE → SET-CF-01**; stub redirect |
| `data/001` | MAIN-DATA-01 | **main** | — | Hub sẵn sàng dữ liệu | Hub |
| `data/002` | MAIN-DATA-02 | **main** (drill) | data/001 | Bộ BCTC theo kỳ | Ưu tiên vào từ hub; tránh 6 menu ngang hàng nếu hub đủ |
| `data/003` | MAIN-DATA-03 | **main** (drill) | data/001 | Tiền mặt & NH | idem |
| `data/004` | MAIN-DATA-04 | **main** (drill) | data/001 | AR/AP mở | idem |
| `data/005` | MAIN-DATA-05 | **main** (drill) | data/001 | Drivers dự báo | idem |
| `data/006` | MAIN-DATA-06 | **main** (drill) | data/001 | Bulk đa kỳ | idem |
| `data/101`–`103` | SET-DATA-* | **set-modal** | data/001 | Kết nối / map / stale | |
| `apar/001` | MAIN-APAR-01 | **main** | — | Aging / DSO | |
| `apar/002` | MAIN-APAR-02 | **main** | — | Lịch AP / DPO | |
| *(component)* | UI-PERIOD-BAR | **chrome** | — | Kỳ chung header | |
| *(component)* | UI-EXPLAIN | **chrome** | — | Explain-the-number | Mọi Main |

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
| Cài đặt kịch bản | **set-modal** (dialog tối thiểu + link `cf/102`) |

---

## Changelog

| Ngày | Việc |
|------|------|
| 2026-08-07 | Seed map + pilot CF-02 role; chưa gỡ menu SET-CF-02 |
| 2026-08-07 | Phase 0 inventory + Wave plan; W0 CF-02 sealed; W1 surgical cf/001 · cfo/001 · apar/001 · data/001 · gov/001 |
| 2026-08-07 | **User OK demote** — ẩn SET khỏi menu (ProgramSubGroup); deep-link từ Main; W1 complete + W2 DATA purpose |
| 2026-08-07 | W3–W6 closed — CFO/CF/APAR/FORM/SYS/FUNC purpose + SoI focus; fleet waves complete |
| 2026-08-07 | **`/fn-ui` group Dòng tiền** — IA families; menu rename; cross-links; CF-103 KEEP as SET of CF-04; CF-001 chart progressive |
| 2026-08-14 | Gộp Công thức → `func/001` SoT; gỡ form/001·002·102 + DEMO001A khỏi product menu; giữ form/101 |
