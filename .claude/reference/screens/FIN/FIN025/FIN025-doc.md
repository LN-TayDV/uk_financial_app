# FIN025 — UX/UI Spec (Screen)

> SPA hash: `MAIN-FORM-02` · Role: `setting` · Spec pack độc lập (R26)  
> Depth-5 notes: W1:inventory-ok · W2:setting-no-fake-position · W3:R5-R17-R18-checked · W4:id-scheme+FIN025 · W5:baseline-consistent

# Screen Overview

- **Mục tiêu màn hình:** Có được phép soạn thảo công thức tham chiếu ngoài journey CFO không? — surface UX để đọc / thao tác theo role `setting`.
- **Người dùng sử dụng khi nào:** Khi điều hướng menu trái tới `MAIN-FORM-02` hoặc deep-link `#MAIN-FORM-02`.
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

### Button
- Vị trí: top-actions · focus · timebar · modal foot
- Kích thước: theo design token btn
- States: Normal · Hover · Primary · Disabled · Loading
- Inventory: 2026-Q2 ✎ · ← Tình hình &amp; rủi ro · Giải thích chỉ số · {DoanhThu} · {LNST} · {TS} · {VCSH} · {EBIT} · {NO} · Quản lý biến → SET-FORM-01 · Kiểm tra cú pháp · Hủy

### Dialog / Modal host
- Vị trí: overlay SPA (không phải document này — xem MxxA–D)
- States: Closed · Open · Size-locked (R19) · Nested


### Text / Note blocks

- Vị trí: dưới Position / Focus
- States: Visible · Hidden (park) · Readonly
- Labels sample: Tên · Mã (auto) · Nhóm · Trạng thái · Biểu thức · Biến đang dùng · Mô tả nghiệp vụ

### Inputs (6)

- `text` — input/text · default `ROE nội bộ (điều chỉnh)` · states Normal/Disabled/Error
- `text` — input/text · default `#530` · states Normal/Disabled/Error
- `select` — select/select · default `—` · states Normal/Disabled/Error
- `select` — select/select · default `—` · states Normal/Disabled/Error
- `form02-expr` — textarea/textarea · default `—` · states Normal/Disabled/Error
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
| Sidebar | This screen | Click nav item → `#MAIN-FORM-02` |
| This screen | Other MAIN/SET | Sidebar only (R5 — không hash-jump L1 btn) |
| This screen | Modal FIN025A | Action Kết quả |
| This screen | Modal FIN025B | Action Thử giả định (nếu có) |
| This screen | Modal FIN025C | Action Số kiểm chứng |
| This screen | Modal FIN025D | Action Hướng dẫn |
| Modal | This screen | Đóng — quay L1; **không** kế thừa doc modal |

Back: browser hash / sidebar. Refresh: F5 reload SPA; time Apply = data refresh.

---

# User Flow

1. Vào `MAIN-FORM-02` từ sidebar  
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

- **Global pattern:** Formula editor draft — versioned expression before catalog publish.
- **Local VN:** N1–N6 strip · class D draft · syntax gate · N6 feed MAIN-FORM-01.

## SOURCE_CONTRACT · FIELD_PROVENANCE

| Field | Class | WHERE | HOW | WHAT |
|-------|-------|-------|-----|------|
| expression | D | Editor draft | PUT formulas/{id} | formula text |
| variablesUsed[] | C | SET-FORM-01 | whitelist only | input keys |
| status / version | D | Draft lifecycle | draft → active | v0.1 |

**API:** `GET/PUT /api/v1/form/formulas/{id}` · fixture `mock/api/form-formula-draft.json`.

**Pipeline N1–N6:** Nguồn · Thu thập · Chuẩn hóa · Chất lượng · Hiệu lực kỳ · Nuôi Decision.

## DATA_FLOW

Draft #530 + whitelist SET-FORM-01 → syntax check → nháp → feed MAIN-FORM-01 catalog.

## FEATURE_DETAIL

### F1 — Live syntax OK/ERR on input
- **representation:** editor textarea + `#form02-check-result`
- **interaction_loop:** gõ biểu thức → live ✓ OK / ✗ ERR (ngoặc · dấu =)
- **live_effect:** `#form02-check-result` color + text on every input

### F2 — Variable whitelist chip
- **representation:** `#form02-var-used` badges
- **interaction_loop:** input/chèn biến → cert badges + warn ngoài whitelist
- **live_effect:** badge row updates live

### F-feed — Decision feed preview
- **representation:** card `#form02-feed-preview` · data-fd-feature=feed-preview
- **interaction_loop:** (1) gõ biểu thức / chèn biến → (2) syntax + feed draft #530 live → (3) Lưu nháp
- **live_effect:** `#form02-feed-preview` — draft #530 syntax OK/ERR · biến whitelist · feeds catalog

<!-- screen-detail-pack -->
## Changelog
- 2026-07-26: NURTURE-LIVE — F-feed Decision preview · syntax/vars→#form02-feed-preview

