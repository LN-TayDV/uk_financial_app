# FIN032 — UX/UI Spec (Screen)

> SPA hash: `SET-CFO-03` · Role: `setting` · Spec pack độc lập (R26)  
> Depth-5 notes: W1:inventory-ok · W2:setting-no-fake-position · W3:R5-R17-R18-checked · W4:id-scheme+FIN032 · W5:baseline-consistent

# Screen Overview

- **Mục tiêu màn hình:** Danh mục TCTD và hạn mức nào đang nuôi dư địa huy động (CFO-05)? — surface UX để đọc / thao tác theo role `setting`.
- **Người dùng sử dụng khi nào:** Khi điều hướng menu trái tới `SET-CFO-03` hoặc deep-link `#SET-CFO-03`.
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
- Columns: TCTD · Vốn tự có (₫) · % hạn mức áp dụng · Hạn mức tối đa (tính) · Ghi chú · 
- States: Normal · Empty · Loading · Focus-row · Readonly

### Button
- Vị trí: top-actions · focus · timebar · modal foot
- Kích thước: theo design token btn
- States: Normal · Hover · Primary · Disabled · Loading
- Inventory: ← Tình hình DN · Input Hub · Thêm TCTD · Sửa · Sửa · Sửa · Sửa · Lưu · Hủy · → Xem MAIN-CFO-05

### Dialog / Modal host
- Vị trí: overlay SPA (không phải document này — xem MxxA–D)
- States: Closed · Open · Size-locked (R19) · Nested


### Text / Note blocks

- Vị trí: dưới Position / Focus
- States: Visible · Hidden (park) · Readonly
- Labels sample: Mức dùng sổ hạn mức · % hạn mức áp dụng hiện tại · Nhóm khách hàng liên quan (%)

### Inputs (3)

- `fac-slider-util` — input/range · default `40` · states Normal/Disabled/Error
- `setcfo03-rate-current` — input/text · default `12` · states Normal/Disabled/Error
- `text` — input/text · default `19` · states Normal/Disabled/Error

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
| Sidebar | This screen | Click nav item → `#SET-CFO-03` |
| This screen | Other MAIN/SET | Sidebar only (R5 — không hash-jump L1 btn) |
| This screen | Modal FIN032A | Action Kết quả |
| This screen | Modal FIN032B | Action Thử giả định (nếu có) |
| This screen | Modal FIN032C | Action Số kiểm chứng |
| This screen | Modal FIN032D | Action Hướng dẫn |
| Modal | This screen | Đóng — quay L1; **không** kế thừa doc modal |

Back: browser hash / sidebar. Refresh: F5 reload SPA; time Apply = data refresh.

---

# User Flow

1. Vào `SET-CFO-03` từ sidebar  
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

- **Global pattern:** Bank facility book / regulatory cap — VB-11/NHNN schedule (class A) × bank equity (class B) → theoretical max limit; Simulation draft ix-panel ≠ TruthStore.
- **Local VN:** Pipeline N1–N6 · cap A schedule · override E · Lưu nháp · nuôi Huy động & hạn mức.

## SOURCE_CONTRACT · FIELD_PROVENANCE

| Field | Class | WHERE | HOW | WHAT |
|-------|-------|-------|-----|------|
| capPct | A | VB-11 · NHNN schedule | regulatory milestone | % |
| bankEquityVnd | B | published bank FS / desk | as-of | VND |
| maxLimitVnd | D | derived cap×equity | calc | VND |
| capOverride | E | CFO | Δ vs A schedule | % |
| sim util slider | — | Simulation draft | what-if only | % |

**API:** `GET /api/v1/cfo/facility-book` · `PUT /api/v1/cfo/facility-book` · fixtures `mock/api/cfo-facility-book.json` · registry `mock/api/API_REGISTRY.md`.

**Pipeline N1–N6:** Nguồn · Thu thập · Chuẩn hóa · Chất lượng · Hiệu lực kỳ · Nuôi Decision (`links.feedsDecision`).

## DATA_FLOW

VB-11 cap schedule A × TCTD equity B → override E cap → util simulation → PUT nháp → nuôi Huy động & hạn mức.

## FEATURE_DETAIL

- source_fixture: mock/api/cfo-facility-book.json

### F1 — Util slider → avail sim + column highlight
- **representation:** ix-panel slider + TCTD table
- **interaction_loop:** (1) kéo util % → (2) `#fac-avail-sim` recalc → (3) cột hạn mức highlight ≥70% → (4) Lưu nháp flash
- **live_effect:** `#fac-slider-util` · `#fac-avail-sim` · `.setcfo03-hanmuc.col-live`

### F2 — Rate override → recalc hạn mức
- **representation:** cap % form + derived limits
- **interaction_loop:** sửa `#setcfo03-rate-current` → all `.setcfo03-hanmuc` recalc · flash Δ vs A 12%
- **live_effect:** row hạn mức cells update live

### F-feed — Decision feed preview
- **representation:** card `#setcfo03-feed-preview` · data-fd-feature=feed-preview
- **interaction_loop:** (1) kéo util slider → (2) sửa cap % → (3) feed CFO-05 dư địa live → (4) Lưu nháp
- **live_effect:** `#setcfo03-feed-preview` — util X% · hạn mức max · avail simulation

<!-- screen-detail-pack -->
## Changelog
- 2026-07-26: NURTURE-LIVE — F-feed Decision preview · util/rate→#setcfo03-feed-preview
- 2026-07-26: Screen Detail pack — added screen.js/css; data-fin on L1

## Composition — link graph

- **Feeds →** MAIN-CFO-05
- **Fed by ←** —
- **Menu VN:** Tín dụng → Huy động & hạn mức

