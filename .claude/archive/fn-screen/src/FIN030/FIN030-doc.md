# FIN030 — UX/UI Spec (Screen)

> SPA hash: `SET-CFO-01` · Role: `setting` · Spec pack độc lập (R26)  
> Depth-5 notes: W1:inventory-ok · W2:setting-no-fake-position · W3:R5-R17-R18-checked · W4:id-scheme+FIN030 · W5:baseline-consistent

# Screen Overview

- **Mục tiêu màn hình:** Tham số WACC / thuế mô hình đang dùng cho định giá là gì? — surface UX để đọc / thao tác theo role `setting`.
- **Người dùng sử dụng khi nào:** Khi điều hướng menu trái tới `SET-CFO-01` hoặc deep-link `#SET-CFO-01`.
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
- Columns: Tham số · 2025-Q3 · 2025-Q4 · 2026-Q1 · 2026-Q2 (hiện tại)
- States: Normal · Empty · Loading · Focus-row · Readonly

### Grid / Table #2 (data)
- Vị trí: Content Area / Position hoặc evidence
- Kích thước: 100% cột content; rows theo R23
- Columns: Kết quả · 2024-Q3 · 2024-Q4 · 2025-Q1 · 2025-Q2 · 2025-Q3 · 2025-Q4 · 2026-Q1 · 2026-Q2 (hiện tại) · 2026-Q3F
- States: Normal · Empty · Loading · Focus-row · Readonly

### Button
- Vị trí: top-actions · focus · timebar · modal foot
- Kích thước: theo design token btn
- States: Normal · Hover · Primary · Disabled · Loading
- Inventory: 2026-Q2 ✎ · ← Tình hình DN · Input Hub · Lấy Rf từ thị trường · Áp dụng vào Beta ở bảng trên · Lưu · Hủy · → Xem xu hướng chi phí vốn (bảng 8Q phía trên đã có sẵn)

### Dialog / Modal host
- Vị trí: overlay SPA (không phải document này — xem MxxA–D)
- States: Closed · Open · Size-locked (R19) · Nested


### Text / Note blocks

- Vị trí: dưới Position / Focus
- States: Visible · Hidden (park) · Readonly
- Labels sample: Beta ngành (peer, chưa unlever) · D/E bình quân ngành (peer) · Beta unlevered ngành (tự động) · D/E của chính DN (từ D/V ở trên) · Beta relever theo D/E của DN (tự động) · EBITDA kỳ (₫) · Chi phí lãi vay thực tế (₫) · Trần khấu trừ 30% EBITDA (₫)

### Inputs (33)

- `input` — input/input · default `3,9` · states Normal/Disabled/Error
- `input` — input/input · default `4,0` · states Normal/Disabled/Error
- `input` — input/input · default `4,1` · states Normal/Disabled/Error
- `setcfo01-rf` — input/input · default `4,2` · states Normal/Disabled/Error
- `input` — input/input · default `7,2` · states Normal/Disabled/Error
- `input` — input/input · default `7,3` · states Normal/Disabled/Error
- `input` — input/input · default `7,4` · states Normal/Disabled/Error
- `setcfo01-erm` — input/input · default `7,5` · states Normal/Disabled/Error
- `input` — input/input · default `1,08` · states Normal/Disabled/Error
- `input` — input/input · default `1,10` · states Normal/Disabled/Error
- `input` — input/input · default `1,12` · states Normal/Disabled/Error
- `setcfo01-beta` — input/input · default `1,15` · states Normal/Disabled/Error
- `input` — input/input · default `32` · states Normal/Disabled/Error
- `input` — input/input · default `33` · states Normal/Disabled/Error
- `input` — input/input · default `34` · states Normal/Disabled/Error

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
| Sidebar | This screen | Click nav item → `#SET-CFO-01` |
| This screen | Other MAIN/SET | Sidebar only (R5 — không hash-jump L1 btn) |
| This screen | Modal FIN030A | Action Kết quả |
| This screen | Modal FIN030B | Action Thử giả định (nếu có) |
| This screen | Modal FIN030C | Action Số kiểm chứng |
| This screen | Modal FIN030D | Action Hướng dẫn |
| Modal | This screen | Đóng — quay L1; **không** kế thừa doc modal |

Back: browser hash / sidebar. Refresh: F5 reload SPA; time Apply = data refresh.

---

# User Flow

1. Vào `SET-CFO-01` từ sidebar  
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

- **Global pattern:** CAPM / WACC desk — Rf · ERP · β · Rd · tax; period-effective params; baseline from market/desk (A/D) then override E = Δ.
- **Local VN:** N1–N6 strip · Desk D + 10Y P1 · N5 cột kỳ · N6 Dupont/NPV · Lưu nháp ≠ CERT.

## SOURCE_CONTRACT · FIELD_PROVENANCE

| Field | Class | WHERE | HOW | WHAT |
|-------|-------|-------|-----|------|
| Rf | A/D | 10Y VN (P1) / desk | board / entry | % |
| Rm−Rf | D | equity risk premium desk | CAPM | % |
| β | D | industry unlevered | relever D/E | ratio |
| Rd / T / D/E | B/D | loan book / tax / BS | as-of | % |
| WACC preview | D | #81/#88 | derived | % |
| cell override Q2 | E | CFO | Δ vs prior/baseline | % |

**API:** `GET /api/v1/cfo/wacc-params` · `PUT /api/v1/cfo/wacc-params` · fixtures `mock/api/cfo-wacc-params.json` · registry `mock/api/API_REGISTRY.md`.

**Pipeline N1–N6:** Nguồn · Thu thập · Chuẩn hóa · Chất lượng · Hiệu lực kỳ · Nuôi Decision (`links.feedsDecision`).

## DATA_FLOW

CAPM desk (D) + 10Y ref (A) → normalize Q2 params → live WACC preview (Re/Rd/WACC) → PUT nháp → nuôi Dupont/NPV (#81/#88).

## FEATURE_DETAIL

- source_fixture: mock/api/cfo-wacc-params.json

### F1 — WACC live recompute + Rf Δ chip
- **representation:** period grid · result row 2026-Q2
- **interaction_loop:** (1) sửa Rf/ERP/β/D/V/Rd → (2) Re/WACC cập nhật + preview flag → (3) chip Δ vs baseline Rf 4,2% → (4) Lưu nháp → (5) flash `#setcfo01-status`
- **live_effect:** `#setcfo01-re` · `#setcfo01-wacc` · `#setcfo01-rf-delta` · `.col-live` on col-current

### F2 — Period column highlight
- **representation:** editable col 2026-Q2
- **interaction_loop:** focus/input param → highlight cột hiện tại → Hủy khôi phục Rf 4,2
- **live_effect:** `.col-current.col-live` while preview active

### F-feed — Decision feed preview (live)
- **representation:** card `#setcfo01-feed-preview` · data-fd-feature=feed-preview
- **interaction_loop:** (1) sửa Rf/ERP/β/D/V/Rd → (2) WACC/Re recompute → (3) feed cập nhật WACC + Re + Rf Δ → (4) Lưu nháp
- **live_effect:** `#setcfo01-feed-preview` — Dupont/NPV đọc WACC = X% · Re=Y% · Rf Δ vs 4,2

<!-- screen-detail-pack -->
## Changelog
- 2026-07-26: NURTURE-LIVE — F-feed Decision preview · WACC recompute → #setcfo01-feed-preview
- 2026-07-26: NURTURE-LIVE — DATA_FLOW+FEATURE_DETAIL · WACC Δ chip · col-live · ≥2 live_effect
- 2026-07-26: NUÔI N1–N6 — N2–N4 fill · mock GET wacc-params · data-fd-api · Lưu nháp flash
- 2026-07-26: NUÔI light — N1 CAPM D · N5 · N6 Dupont/NPV · Lưu nháp
- 2026-07-26: SECONDARY LAYOUT — Setting H1→ctx→form Cell→CTA Lưu/Áp dụng; densify token.
- 2026-07-26: Screen Detail pack — added screen.js/css; data-fin on L1

