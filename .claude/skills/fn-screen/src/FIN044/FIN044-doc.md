# FIN044 — UX/UI Spec (Screen)

> SPA hash: `SET-FORM-01` · Role: `setting` · Spec pack độc lập (R26)  
> Depth-5 notes: W1:inventory-ok · W2:setting-no-fake-position · W3:R5-R17-R18-checked · W4:id-scheme+FIN044 · W5:baseline-consistent

# Screen Overview

- **Mục tiêu màn hình:** Biến hệ thống nào được phép dùng trong công thức tham chiếu? — surface UX để đọc / thao tác theo role `setting`.
- **Người dùng sử dụng khi nào:** Khi điều hướng menu trái tới `SET-FORM-01` hoặc deep-link `#SET-FORM-01`.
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
- Columns: Mã biến · Tên hiển thị · Kiểu · Nguồn · Chỉ tiêu BCTC · Mô tả · 
- States: Normal · Empty · Loading · Focus-row · Readonly

### Button
- Vị trí: top-actions · focus · timebar · modal foot
- Kích thước: theo design token btn
- States: Normal · Hover · Primary · Disabled · Loading
- Inventory: ← Tình hình &amp; rủi ro · Giải thích chỉ số · ← Tình hình DN · Input Hub · Sửa · Sửa · Sửa · Sửa · Thêm biến · Lưu · Hủy

### Dialog / Modal host
- Vị trí: overlay SPA (không phải document này — xem MxxA–D)
- States: Closed · Open · Size-locked (R19) · Nested


### Text / Note blocks

- Vị trí: dưới Position / Focus
- States: Visible · Hidden (park) · Readonly
- Labels sample: Mã biến · Tên hiển thị · Kiểu · Nguồn · Chỉ tiêu BCTC · Mô tả

### Inputs (6)

- `text` — input/text · default `{DoanhThu}` · states Normal/Disabled/Error
- `text` — input/text · default `Doanh thu` · states Normal/Disabled/Error
- `select` — select/select · default `—` · states Normal/Disabled/Error
- `select` — select/select · default `—` · states Normal/Disabled/Error
- `text` — input/text · default `B02 dòng 01` · states Normal/Disabled/Error
- `textarea` — textarea/textarea · default `—` · states Normal/Disabled/Error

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
| Sidebar | This screen | Click nav item → `#SET-FORM-01` |
| This screen | Other MAIN/SET | Sidebar only (R5 — không hash-jump L1 btn) |
| This screen | Modal FIN044A | Action Kết quả |
| This screen | Modal FIN044B | Action Thử giả định (nếu có) |
| This screen | Modal FIN044C | Action Số kiểm chứng |
| This screen | Modal FIN044D | Action Hướng dẫn |
| Modal | This screen | Đóng — quay L1; **không** kế thừa doc modal |

Back: browser hash / sidebar. Refresh: F5 reload SPA; time Apply = data refresh.

---

# User Flow

1. Vào `SET-FORM-01` từ sidebar  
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

- **Global pattern:** Formula variable registry — BCTC field whitelist for expression engine.
- **Local VN:** N1–N6 strip · class C BCTC map · Lưu nháp ≠ CERT · N6 MAIN-FORM-01/02.

## SOURCE_CONTRACT · FIELD_PROVENANCE

| Field | Class | WHERE | HOW | WHAT |
|-------|-------|-------|-----|------|
| code / displayName | C | BCTC map | GET variables | {DoanhThu} |
| bctcRef | C | B01/B02 line | line key | provenance |
| type / source | C | Registry | money · BCTC | validation |

**API:** `GET/PUT /api/v1/form/variables` · fixture `mock/api/form-variables.json`.

**Pipeline N1–N6:** Nguồn · Thu thập · Chuẩn hóa · Chất lượng · Hiệu lực kỳ · Nuôi Decision.

## DATA_FLOW

BCTC map C → variable whitelist → override E bctcRef Δ → MAIN-FORM-02 editor gate.

## FEATURE_DETAIL

### F1 — Row → form + search filter
- **representation:** variable table + form
- **interaction_loop:** click/Sửa row → form fill · search `#setform01-search` count
- **live_effect:** `dd-row--focus` · filter rows

### F2 — Save Δ badge
- **representation:** Override column
- **interaction_loop:** sửa bctcRef ≠ baseline → Lưu nháp → E·Δ badge on row
- **live_effect:** `.setform01-delta` · `#setform01-status` flash

### F-feed — Decision feed preview
- **representation:** card `#setform01-feed-preview` · data-fd-feature=feed-preview
- **interaction_loop:** (1) chọn biến row → (2) sửa bctcRef → (3) feed whitelist live → (4) Lưu nháp
- **live_effect:** `#setform01-feed-preview` — biến → BCTC map · feeds Dupont/explain · E·Δ

<!-- screen-detail-pack -->
## Changelog
- 2026-07-26: NURTURE-LIVE — F-feed Decision preview · variable row→#setform01-feed-preview

