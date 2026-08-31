# FIN036 — UX/UI Spec (Screen)

> SPA hash: `SET-DATA-02` · Role: `setting` · Spec pack độc lập (R26)  
> Depth-5 notes: W1:inventory-ok · W2:setting-no-fake-position · W3:R5-R17-R18-checked · W4:id-scheme+FIN036 · W5:baseline-consistent

# Screen Overview

- **Mục tiêu màn hình:** Ánh xạ chỉ tiêu nào đang validate dữ liệu vào mô hình? — surface UX để đọc / thao tác theo role `setting`.
- **Người dùng sử dụng khi nào:** Khi điều hướng menu trái tới `SET-DATA-02` hoặc deep-link `#SET-DATA-02`.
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
- Columns: Mã nội bộ · Cột file · Mã dòng thông tư
- States: Normal · Empty · Loading · Focus-row · Readonly

### Grid / Table #2 (data)
- Vị trí: Content Area / Position hoặc evidence
- Kích thước: 100% cột content; rows theo R23
- Columns: Mã nội bộ · Dupont · Z-Score · TS RANGE · CF-02 · APAR
- States: Normal · Empty · Loading · Focus-row · Readonly

### Button
- Vị trí: top-actions · focus · timebar · modal foot
- Kích thước: theo design token btn
- States: Normal · Hover · Primary · Disabled · Loading
- Inventory: ← Tình hình DN · Input Hub · Bảng map BCTC · Pack field rules · MAIN-DATA-01 · Nhập ánh xạ · Lưu · Hủy

### Dialog / Modal host
- Vị trí: overlay SPA (không phải document này — xem MxxA–D)
- States: Closed · Open · Size-locked (R19) · Nested


### Text / Note blocks

- Vị trí: dưới Position / Focus
- States: Visible · Hidden (park) · Readonly
- Labels sample: Mã nội bộ · Cột file · Mã dòng thông tư · Vốn lưu động (WC)

### Inputs (4)

- `text` — input/text · default `DT` · states Normal/Disabled/Error
- `text` — input/text · default `col_doanh_thu` · states Normal/Disabled/Error
- `text` — input/text · default `B02-01` · states Normal/Disabled/Error
- `checkbox` — input/checkbox · default `—` · states Normal/Disabled/Error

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
| Sidebar | This screen | Click nav item → `#SET-DATA-02` |
| This screen | Other MAIN/SET | Sidebar only (R5 — không hash-jump L1 btn) |
| This screen | Modal FIN036A | Action Kết quả |
| This screen | Modal FIN036B | Action Thử giả định (nếu có) |
| This screen | Modal FIN036C | Action Số kiểm chứng |
| This screen | Modal FIN036D | Action Hướng dẫn |
| Modal | This screen | Đóng — quay L1; **không** kế thừa doc modal |

Back: browser hash / sidebar. Refresh: F5 reload SPA; time Apply = data refresh.

---

# User Flow

1. Vào `SET-DATA-02` từ sidebar  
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

- **Global pattern:** Data dictionary / field map — TT99 line catalog mapped to file columns with pack-required matrix (Great Expectations-style validation).
- **Local VN:** N1–N6 strip · class C TT99 schema · Override E alias cột · N6 nuôi Bộ BCTC · Lưu nháp ≠ CERT.

## SOURCE_CONTRACT · FIELD_PROVENANCE

| Field | Class | WHERE | HOW | WHAT |
|-------|-------|-------|-----|------|
| internalCode | C | pack field key | dictionary | DT/LNST/TS |
| tt99LineId | C | TT99 catalog | regime SET-SYS-01 | B02-01 etc |
| baselineFileColumn | B | import header | file scan | column name |
| effectiveFileColumn | E | QTV alias | Δ vs baseline | column name |
| packRequired | D | pack policy | matrix rules | Dupont/Z-Score |
| wcAutoCalc | D | derived rule | TSH−NSH | boolean |

**API:** `GET /api/v1/data/field-maps` · fixture `mock/api/data-field-maps.json` · registry `mock/api/API_REGISTRY.md`.

**Pipeline N1–N6:** Nguồn · Thu thập · Chuẩn hóa · Chất lượng · Hiệu lực kỳ · Nuôi Decision (`links.feedsDecision`).

## DATA_FLOW

TT99 dictionary (class C) + import header (class B) → aggregate bảng map N1 → override alias cột file (E, Δ only; tt99LineId readonly) → PublishedDraft → nuôi **Bộ BCTC** (MAIN-DATA-02). Pack rules matrix = policy D (tab riêng).

## FEATURE_DETAIL

- source_fixture: mock/api/data-field-maps.json

### F1 — Bảng map → form + tab Pack rules
- **representation:** aggregate `#setdata02-rows` + tabs map/pack
- **live_effect:** `row→form` — click dòng nạp mã/cột/TT99; tab switch Bảng map vs Pack rules
- **interaction_loop:**
  1. Tab «Bảng map BCTC» (mặc định)
  2. Click dòng DT/LNST/TS → form; TT99 readonly (C)
  3. Tab «Pack field rules» → ma trận Dupont/Z-Score
  4. Quay map để override alias

### F2 — Alias cột override + lọc mã
- **representation:** cột Override + filter `#setdata02-filter`
- **live_effect:** `alias→Δ` — đổi cột hiệu lực ≠ baseline → chip E·Δ trên row (input live)
- **interaction_loop:**
  1. Chọn dòng map
  2. Sửa «Cột file hiệu lực» (E)
  3. Badge Δ xuất hiện trên row nếu ≠ baseline B
  4. Lọc mã (VD: DT) thu hẹp bảng

### F3 — Lưu nháp ánh xạ
- **representation:** status `#setdata02-status`
- **live_effect:** `save→Δ` — persist alias + flash PublishedDraft
- **interaction_loop:**
  1. Override alias trên form
  2. Lưu nháp → mock PUT field-maps
  3. Cột file trên row cập nhật
  4. Hủy → khôi phục alias baseline

### F-feed — Decision feed preview
- **representation:** card `#setdata02-feed-preview` · data-fd-feature=feed-preview
- **interaction_loop:** (1) click map row → (2) sửa alias cột → (3) pack OK/Thiếu live → (4) Lưu nháp
- **live_effect:** `#setdata02-feed-preview` — Bộ BCTC validate mã→TT99 · pack Dupont OK/Thiếu

<!-- screen-detail-pack -->
## Changelog
- 2026-07-26: NURTURE-LIVE — F-feed Decision preview · alias/row→#setdata02-feed-preview
- 2026-07-26: NUÔI N1–N6 — TT99 class C · mock API · Lưu nháp ≠ CERT

