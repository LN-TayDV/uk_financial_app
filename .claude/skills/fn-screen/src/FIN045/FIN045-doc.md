# FIN045 — UX/UI Spec (Screen)

> SPA hash: `SET-FORM-02` · Role: `setting` · Spec pack độc lập (R26)  
> Depth-5 notes: W1:inventory-ok · W2:setting-no-fake-position · W3:R5-R17-R18-checked · W4:id-scheme+FIN045 · W5:baseline-consistent

# Screen Overview

- **Mục tiêu màn hình:** Môi trường test công thức có tách khỏi dữ liệu quyết định không? — surface UX để đọc / thao tác theo role `setting`.
- **Người dùng sử dụng khi nào:** Khi điều hướng menu trái tới `SET-FORM-02` hoặc deep-link `#SET-FORM-02`.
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
- Columns: Công thức · Kỳ vọng · Kết quả thực tế · Trạng thái · Chạy lúc · 
- States: Normal · Empty · Loading · Focus-row · Readonly

### Button
- Vị trí: top-actions · focus · timebar · modal foot
- Kích thước: theo design token btn
- States: Normal · Hover · Primary · Disabled · Loading
- Inventory: ← Tình hình &amp; rủi ro · Giải thích chỉ số · ← Tình hình DN · Input Hub · Chạy thử · Lưu ca kiểm thử · Chạy lại · Chạy lại · Chạy lại

### Dialog / Modal host
- Vị trí: overlay SPA (không phải document này — xem MxxA–D)
- States: Closed · Open · Size-locked (R19) · Nested


### Text / Note blocks

- Vị trí: dưới Position / Focus
- States: Visible · Hidden (park) · Readonly
- Labels sample: Công thức · Giá trị biến — DoanhThu · Giá trị biến — LNST · Giá trị biến — CA · Kỳ vọng · Kết quả thực tế · Kết quả (ĐẠT/KHÔNG ĐẠT) · Nhật ký bước

### Inputs (7)

- `select` — select/select · default `—` · states Normal/Disabled/Error
- `text` — input/text · default `15000000000` · states Normal/Disabled/Error
- `text` — input/text · default `1200000000` · states Normal/Disabled/Error
- `text` — input/text · default `8000000000` · states Normal/Disabled/Error
- `text` — input/text · default `2500000000` · states Normal/Disabled/Error
- `text` — input/text · default `2.500.000.000` · states Normal/Disabled/Error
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
| Sidebar | This screen | Click nav item → `#SET-FORM-02` |
| This screen | Other MAIN/SET | Sidebar only (R5 — không hash-jump L1 btn) |
| This screen | Modal FIN045A | Action Kết quả |
| This screen | Modal FIN045B | Action Thử giả định (nếu có) |
| This screen | Modal FIN045C | Action Số kiểm chứng |
| This screen | Modal FIN045D | Action Hướng dẫn |
| Modal | This screen | Đóng — quay L1; **không** kế thừa doc modal |

Back: browser hash / sidebar. Refresh: F5 reload SPA; time Apply = data refresh.

---

# User Flow

1. Vào `SET-FORM-02` từ sidebar  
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

- **Global pattern:** Formula sandbox — isolated test harness (OpenBB evaluate pattern).
- **Local VN:** N1–N6 strip · class D sandbox · tách TruthStore · N6 catalog quality gate.

## SOURCE_CONTRACT · FIELD_PROVENANCE

| Field | Class | WHERE | HOW | WHAT |
|-------|-------|-------|-----|------|
| formulaId | D | MAIN-FORM-01/02 | select #CT | test target |
| mock variable values | D | Sandbox only | user input | not Decision data |
| expected / actual | D | Test case | ĐẠT/KHÔNG ĐẠT | quality |

**API:** `GET /api/v1/form/formulas/{id}` · sandbox run (draft fixture) · `mock/api/form-formula-draft.json`.

**Pipeline N1–N6:** Nguồn · Thu thập · Chuẩn hóa · Chất lượng · Hiệu lực kỳ · Nuôi Decision.

## DATA_FLOW

Sandbox mock values → Chạy thử expression → expected vs actual → ca kiểm local → quality MAIN-FORM-01.

## FEATURE_DETAIL

### F1 — Chạy thử → result cell update
- **representation:** sandbox form + `#setform02-result`
- **interaction_loop:** Chạy thử / đổi biến → mock OCF/ROE/DSO calc · `#setform02-pass-badge`
- **live_effect:** result + ĐẠT/KHÔNG ĐẠT live

### F2 — Lưu nháp ca flash
- **representation:** CTA
- **interaction_loop:** Lưu nháp ca → `#setform02-status` flash local sandbox
- **live_effect:** status badge 3.5s

### F-feed — Decision feed preview
- **representation:** card `#setform02-feed-preview` · data-fd-feature=feed-preview
- **interaction_loop:** (1) chọn CT / nhập biến → (2) Chạy thử → (3) feed sandbox ĐẠT/KHÔNG ĐẠT live
- **live_effect:** `#setform02-feed-preview` — formula #n · pass/fail · quality gate MAIN-FORM-01

<!-- screen-detail-pack -->
## Changelog
- 2026-07-26: NURTURE-LIVE — F-feed Decision preview · sandbox run→#setform02-feed-preview

