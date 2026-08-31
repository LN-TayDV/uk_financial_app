# FIN024 — UX/UI Spec (Screen)

> SPA hash: `MAIN-FORM-01` · Role: `setting` · Spec pack độc lập (R26)  
> Depth-5 notes: W1:inventory-ok · W2:setting-no-fake-position · W3:R5-R17-R18-checked · W4:id-scheme+FIN024 · W5:baseline-consistent

# Screen Overview

- **Mục tiêu màn hình:** Công thức nào giải thích chỉ số đang xem trên màn quyết định? — surface UX để đọc / thao tác theo role `setting`.
- **Người dùng sử dụng khi nào:** Khi điều hướng menu trái tới `MAIN-FORM-01` hoặc deep-link `#MAIN-FORM-01`.
- **Vai trò trong hệ thống:** setting surface trong taxonomy SPA (Role Map). Không thay modal; modal là surface riêng.

---

# Layout

## Shell (app)

- Left Sidebar navigation (spa chrome)
- Top demo banner (illustration warning)
- Main content panel (white board)

## Screen regions

1. **Header (dd-header)** — câu hỏi / kicker / meta kỳ·phạm vi·nguồn
2. **Toolbar / Top actions** — Kết quả · Sim · Số kiểm chứng · Hướng dẫn (runtime)
3. **Timebar (nếu có)** — hàng 2 dưới flow (R18)
4. **Content Area** — Position / Focus / trend keep / forms theo role
5. **Parked evidence** — ẩn L1; chỉ vào modal Số kiểm chứng (không nằm trong layout L1 active)
6. **Footer** — không footer screen riêng; modal có foot riêng

---

# UI Components

### Tab (top actions)
- Vị trí: dưới header / thanh top-actions runtime
- Kích thước: hàng ngang full width content
- Chức năng: mở Kết quả / Sim / Số kiểm chứng / Hướng dẫn
- States: Normal · Selected (active tab) · Disabled (không có pack)

### Grid / Table #1 (data)
- Vị trí: Content Area / Position hoặc evidence
- Kích thước: 100% cột content; rows theo R23
- Columns: # · Tên (VN) · Nhóm · Pha · Trạng thái · Phiên bản · 
- States: Normal · Empty · Loading · Focus-row · Readonly

### Grid / Table #2 (data)
- Vị trí: Content Area / Position hoặc evidence
- Kích thước: 100% cột content; rows theo R23
- Columns: # · Tên (VN) · Nhóm · Trạng thái · Dùng ở màn
- States: Normal · Empty · Loading · Focus-row · Readonly

### Grid / Table #3 (data)
- Vị trí: Content Area / Position hoặc evidence
- Kích thước: 100% cột content; rows theo R23
- Columns: # · Tên (VN) · Nhóm · Trạng thái · Dùng ở màn
- States: Normal · Empty · Loading · Focus-row · Readonly

### Grid / Table #4 (data)
- Vị trí: Content Area / Position hoặc evidence
- Kích thước: 100% cột content; rows theo R23
- Columns: # · Tên (VN) · Nhóm · Trạng thái · Dùng ở màn
- States: Normal · Empty · Loading · Focus-row · Readonly

### Grid / Table #5 (data)
- Vị trí: Content Area / Position hoặc evidence
- Kích thước: 100% cột content; rows theo R23
- Columns: # · Tên (VN) · Nhóm · Trạng thái · Ghi chú
- States: Normal · Empty · Loading · Focus-row · Readonly

### Grid / Table #6 (data)
- Vị trí: Content Area / Position hoặc evidence
- Kích thước: 100% cột content; rows theo R23
- Columns: # · Tên (VN) · Nhóm · Trạng thái · Dùng ở màn
- States: Normal · Empty · Loading · Focus-row · Readonly

### Button
- Vị trí: top-actions · focus · timebar · modal foot
- Kích thước: theo design token btn
- States: Normal · Hover · Primary · Disabled · Loading
- Inventory: 2026-Q2 ✎ · ← Tình hình &amp; rủi ro · Giải thích chỉ số · Danh mục đầy đủ · Báo cáo &amp; Ross cơ bản #1–70 · Rủi ro, vốn &amp; thuế #71–205 · Danh mục &amp; định giá #206–405 · Tài chính học thuật #406–455 · Cơ cấu vốn &amp; kịch bản #456–510 · Lộ trình · Xem lộ trình · Tính

### Dialog / Modal host
- Vị trí: overlay SPA (không phải document này — xem MxxA–D)
- States: Closed · Open · Size-locked (R19) · Nested


### Text / Note blocks

- Vị trí: dưới Position / Focus
- States: Visible · Hidden (park) · Readonly
- Labels sample: —

### Inputs (2)

- `form01-search` — input/search · default `—` · states Normal/Disabled/Error
- `form01-status-filter` — select/select · default `—` · states Normal/Disabled/Error

---

# UX Rules

| Rule | Behavior |
|------|----------|
| Tab Switching | Top action / modal tabs đổi pack; L1 không reload hash |
| Loading | Áp dụng timebar → status live; bảng/chart refresh |
| Empty State | Bảng không dòng → toolbar-note; chart empty host |
| Scroll | L1 main scroll; modal scroll trong `.fd-mflow__live` |
| Responsive | table‖chart 50/50 ≥640px; stack khi hẹp (R4) |
| Focus | Focus row Position (`dd-row--focus`) |
| Keyboard | Tab order header→actions→timebar→table; Esc đóng modal |
| Accessibility | aria-label tables/timebar; status `aria-live` |
| Animation | Tab active underline/background; modal open lock size |
| Confirmation | Không confirm đóng L1; modal Đóng = discard sim draft (modal state) |
| Error Display | Time range invalid → status error text |
| Permission | Demo: all visible; production: role gate trên action |
| R20 Panel | Border chỉ khi chia nhiều vùng dữ liệu |
| R21 Vtable | ≥2 khối số → nav‖content |
| R25 Tab flush | Nav sát panel border trong modal vtable |

---

# Navigation

| From | To | How |
|------|----|-----|
| Sidebar | This screen | Click nav item → `#MAIN-FORM-01` |
| This screen | Other MAIN/SET | Sidebar only (R5 — không hash-jump L1 btn) |
| This screen | Modal FIN024A | Action Kết quả |
| This screen | Modal FIN024B | Action Thử giả định (nếu có) |
| This screen | Modal FIN024C | Action Số kiểm chứng |
| This screen | Modal FIN024D | Action Hướng dẫn |
| Modal | This screen | Đóng — quay L1; **không** kế thừa doc modal |

Back: browser hash / sidebar. Refresh: F5 reload SPA; time Apply = data refresh.

---

# User Flow

1. Vào `MAIN-FORM-01` từ sidebar  
2. Đọc Header (câu hỏi)  
3. (Nếu có) chỉnh Timebar → Áp dụng  
4. Đọc Position / primary content  
5. Chọn action top: Kết quả / Sim / Số kiểm chứng / Hướng dẫn  
6. Làm việc trong **modal độc lập** → Đóng về L1  
7. (Optional) đổi màn bằng sidebar  

---

# Design Principles

- R3 Composition: Main · Tab · Modal · Table · Chart · Button  
- R5 Không hash-jump L1  
- R16 L1 tiếng người dùng  
- R17 Main xương · dư → modal  
- R18–R25 layout/control/gap/vtable  
- R26 Spec pack độc lập (file này)

## Global pattern · Local VN

- **Global pattern:** OpenBB-style metric catalog — phased formula registry #1–510.
- **Local VN:** N1–N6 strip · class D registry · version/freeze · N6 Dupont/explain.

## SOURCE_CONTRACT · FIELD_PROVENANCE

| Field | Class | WHERE | HOW | WHAT |
|-------|-------|-------|-----|------|
| metricId / code #n | D | Formula registry | GET metrics | slot key |
| phase / status / version | D | Catalog desk | P1–P5 · active/frozen | lifecycle |
| variablesUsed | C | SET-FORM-01 | whitelist map | inputs |
| feedsDecision[] | D | links | #30 ROE · explain | Decision |

**API:** `GET /api/v1/form/metrics` · fixture `mock/api/form-metric-catalog.json`.

**Pipeline N1–N6:** Nguồn · Thu thập · Chuẩn hóa · Chất lượng · Hiệu lực kỳ · Nuôi Decision.

## DATA_FLOW

Formula registry D #1–510 → catalog aggregate → click metric → Decision feed map → explain/Dupont.

## FEATURE_DETAIL

### F1 — Click row → detail panel + Decision tip
- **representation:** catalog table + `#form01-detail-panel`
- **interaction_loop:** click row → `#form01-detail-title` · `#form01-detail-feed` · `#form01-detail-expr` · focus row
- **live_effect:** side panel updates · `dd-row--focus`

### F2 — Status filter live count
- **representation:** search + status filter toolbar
- **interaction_loop:** filter → `#form01-search-note` «N/18 công thức khớp»
- **live_effect:** row visibility + count badge

### F-feed — Decision feed preview
- **representation:** card `#form01-feed-preview` · data-fd-feature=feed-preview
- **interaction_loop:** (1) click catalog row → (2) feed metric #n version · feeds Dupont/explain live
- **live_effect:** `#form01-feed-preview` — metric · version · Decision feed target

<!-- screen-detail-pack -->
## Changelog
- 2026-07-26: NURTURE-LIVE — F-feed Decision preview · row select→#form01-feed-preview

