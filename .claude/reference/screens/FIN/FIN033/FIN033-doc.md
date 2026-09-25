# FIN033 — UX/UI Spec (Screen)

> SPA hash: `SET-CFO-04` · Role: `setting` · Spec pack độc lập (R26)  
> Depth-5 notes: W1:inventory-ok · W2:setting-no-fake-position · W3:R5-R17-R18-checked · W4:id-scheme+FIN033 · W5:baseline-consistent

# Screen Overview

- **Mục tiêu màn hình:** Ngưỡng tập trung VB-15 nào đang nuôi cảnh báo ngành / M&A? — surface UX để đọc / thao tác theo role `setting`.
- **Người dùng sử dụng khi nào:** Khi điều hướng menu trái tới `SET-CFO-04` hoặc deep-link `#SET-CFO-04`.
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
- Inventory: ← Tình hình DN · Input Hub · MAIN-CFO-06 · Lưu · Hủy · → Xem MAIN-CFO-06

### Dialog / Modal host
- Vị trí: overlay SPA (không phải document này — xem MxxA–D)
- States: Closed · Open · Size-locked (R19) · Nested


### Text / Note blocks

- Vị trí: dưới Position / Focus
- States: Visible · Hidden (park) · Readonly
- Labels sample: Ngưỡng thị phần kết hợp · Ngưỡng tổng tài sản kết hợp · Ngưỡng tổng doanh thu kết hợp · Độ trễ xin phép ước tính · Chi phí tuân thủ ước tính

### Inputs (5)

- `text` — input/text · default `20` · states Normal/Disabled/Error
- `text` — input/text · default `800.000.000.000` · states Normal/Disabled/Error
- `text` — input/text · default `1.000.000.000.000` · states Normal/Disabled/Error
- `text` — input/text · default `45` · states Normal/Disabled/Error
- `text` — input/text · default `800.000.000` · states Normal/Disabled/Error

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
| Sidebar | This screen | Click nav item → `#SET-CFO-04` |
| This screen | Other MAIN/SET | Sidebar only (R5 — không hash-jump L1 btn) |
| This screen | Modal FIN033A | Action Kết quả |
| This screen | Modal FIN033B | Action Thử giả định (nếu có) |
| This screen | Modal FIN033C | Action Số kiểm chứng |
| This screen | Modal FIN033D | Action Hướng dẫn |
| Modal | This screen | Đóng — quay L1; **không** kế thừa doc modal |

Back: browser hash / sidebar. Refresh: F5 reload SPA; time Apply = data refresh.

---

# User Flow

1. Vào `SET-CFO-04` từ sidebar  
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

- **Global pattern:** Economic concentration notification — Luật Cạnh tranh statutory thresholds (class A); compliance cost/delay as desk estimate (class D) with optional E Δ; feeds M&A NPV CF₀.
- **Local VN:** Pipeline N1–N6 · VB-15 A baseline · D desk cost/delay · Lưu nháp · nuôi VB-15 / M&A.

## SOURCE_CONTRACT · FIELD_PROVENANCE

| Field | Class | WHERE | HOW | WHAT |
|-------|-------|-------|-----|------|
| combinedMarketSharePct | A | Luật Cạnh tranh · VB-15 | statutory | % |
| combinedAssetsVnd / combinedRevenueVnd | A | Luật Cạnh tranh · VB-15 | statutory | VND |
| complianceDelayDays | D | M&A desk estimate | historical filing | days |
| complianceCostVnd | D | M&A desk estimate | advisory/filing | VND |
| threshold/cost override | E | CFO/QTV | Δ vs A/D | mixed |

**API:** `GET /api/v1/cfo/vb15-params` · `PUT /api/v1/cfo/vb15-params` · fixtures `mock/api/cfo-vb15-params.json` · registry `mock/api/API_REGISTRY.md`.

**Pipeline N1–N6:** Nguồn · Thu thập · Chuẩn hóa · Chất lượng · Hiệu lực kỳ · Nuôi Decision (`links.feedsDecision`).

## DATA_FLOW

VB-15 A ngưỡng tập trung → desk D chi phí/độ trễ → override E → history N5 → CF₀ NPV M&A.

## FEATURE_DETAIL

- source_fixture: mock/api/cfo-vb15-params.json

### F1 — Market-share threshold breach preview
- **representation:** ngưỡng form + preview line
- **interaction_loop:** sửa thị phần hiệu lực → `#setcfo04-breach-threshold` updates «breach if combined ≥ X»
- **live_effect:** `#setcfo04-breach-preview` live text

### F2 — Save updates history + Δ badge
- **representation:** lịch sử 4 kỳ table
- **interaction_loop:** Lưu nháp → `#setcfo04-history-current` delay/cost sync · Δ badge if override · Hủy restore baseline
- **live_effect:** `#setcfo04-hist-delta` · `#setcfo04-status` flash

### F-feed — Decision feed preview
- **representation:** card `#setcfo04-feed-preview` · data-fd-feature=feed-preview
- **interaction_loop:** (1) sửa share/delay/cost → (2) feed CFO-06 CF₀ live → (3) Lưu nháp
- **live_effect:** `#setcfo04-feed-preview` — CF₀ delay/cost · threshold share X%

<!-- screen-detail-pack -->
## Changelog
- 2026-07-26: NURTURE-LIVE — F-feed Decision preview · share/delay/cost→#setcfo04-feed-preview
- 2026-07-26: Screen Detail pack — added screen.js/css; data-fin on L1

## Composition — link graph

- **Feeds →** MAIN-CFO-06
- **Fed by ←** —
- **Menu VN:** Tín dụng → VB-15 / M&A

