# FIN029 — UX/UI Spec (Screen)

> SPA hash: `SET-CF-03` · Role: `setting` · Spec pack độc lập (R26)  
> Depth-5 notes: W1:inventory-ok · W2:setting-no-fake-position · W3:R5-R17-R18-checked · W4:id-scheme+FIN029 · W5:baseline-consistent

# Screen Overview

- **Mục tiêu màn hình:** Tham số TCTD / FX phái sinh nào đang gắn với rủi ro tỷ giá? — surface UX để đọc / thao tác theo role `setting`.
- **Người dùng sử dụng khi nào:** Khi điều hướng menu trái tới `SET-CF-03` hoặc deep-link `#SET-CF-03`.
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
- Columns: TCTD · Loại hình được phép · Ghi chú · 
- States: Normal · Empty · Loading · Focus-row · Readonly

### Grid / Table #2 (data)
- Vị trí: Content Area / Position hoặc evidence
- Kích thước: 100% cột content; rows theo R23
- Columns: Kỳ hiệu lực · Biên độ · Ghi chú
- States: Normal · Empty · Loading · Focus-row · Readonly

### Button
- Vị trí: top-actions · focus · timebar · modal foot
- Kích thước: theo design token btn
- States: Normal · Hover · Primary · Disabled · Loading
- Inventory: 2026-Q2 ✎ · ← Tình hình DN · Input Hub · Thêm TCTD · Sửa · Sửa · Sửa · Sửa · MAIN-CF-04 · Lưu · Hủy · → Xem MAIN-CF-04

### Dialog / Modal host
- Vị trí: overlay SPA (không phải document này — xem MxxA–D)
- States: Closed · Open · Size-locked (R19) · Nested


### Text / Note blocks

- Vị trí: dưới Position / Focus
- States: Visible · Hidden (park) · Readonly
- Labels sample: Nguồn tỷ giá trung tâm · Biên độ giao dịch (%) · TCTD · Loại hình được phép · Ghi chú

### Inputs (7)

- `text` — input/text · default `NHNN — công bố hàng ngày` · states Normal/Disabled/Error
- `setcf03-f-biendo` — input/text · default `±5` · states Normal/Disabled/Error
- `setcf03-m-name` — input/text · default `—` · states Normal/Disabled/Error
- `setcf03-m-forward` — input/checkbox · default `—` · states Normal/Disabled/Error
- `setcf03-m-swap` — input/checkbox · default `—` · states Normal/Disabled/Error
- `setcf03-m-option` — input/checkbox · default `—` · states Normal/Disabled/Error
- `setcf03-m-note` — input/text · default `—` · states Normal/Disabled/Error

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
| Sidebar | This screen | Click nav item → `#SET-CF-03` |
| This screen | Other MAIN/SET | Sidebar only (R5 — không hash-jump L1 btn) |
| This screen | Modal FIN029A | Action Kết quả |
| This screen | Modal FIN029B | Action Thử giả định (nếu có) |
| This screen | Modal FIN029C | Action Số kiểm chứng |
| This screen | Modal FIN029D | Action Hướng dẫn |
| Modal | This screen | Đóng — quay L1; **không** kế thừa doc modal |

Back: browser hash / sidebar. Refresh: F5 reload SPA; time Apply = data refresh.

---

# User Flow

1. Vào `SET-CF-03` từ sidebar  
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

- **Global pattern:** FX treasury policy SSOT — licensed counterparties; instrument whitelist; rate band vs NHNN ref (class A); unhedged exposure limit; min hedge ratio (class D).
- **Local VN:** Pipeline N1–N6 · NHNN A mid · policy D · override E · Lưu nháp · nuôi Rủi ro tỷ giá.

## SOURCE_CONTRACT · FIELD_PROVENANCE

| Field | Class | WHERE | HOW | WHAT |
|-------|-------|-------|-----|------|
| fxMidRate | A | NHNN daily board | public ref | USD/VND |
| tradeBandPct | D | Treasury desk policy | board-approved | ±% |
| unhedgedLimitUsd | D | Treasury desk | limit vs open FX | USD |
| minHedgeRatioPct | D | Treasury desk | min target | % |
| counterparty whitelist | B/D | licensed TCTD list | CRUD modal | enum |
| policy override | E | CFO | Δ vs A/D baseline | band/limit/ratio |

**API:** `GET /api/v1/cf/fx-policy` · `PUT /api/v1/cf/fx-policy` · fixtures `mock/api/cf-fx-policy.json` · registry `mock/api/API_REGISTRY.md`.

**Pipeline N1–N6:** Nguồn · Thu thập · Chuẩn hóa · Chất lượng · Hiệu lực kỳ · Nuôi Decision (`links.feedsDecision`).

<!-- screen-detail-pack -->
## Changelog
- 2026-07-26: NURTURE-LIVE — F-feed Decision preview · limit/band→#setcf03-feed-preview
- 2026-07-26: NURTURE-LIVE — limit→breach preview · save→N5+E Δ · TCTD click→modal · DATA_FLOW+FEATURE_DETAIL
- 2026-07-26: NUÔI N1–N6 full — NHNN A · policy D · Lưu nháp · mock cf-fx-policy · baseline block
- 2026-07-26: Mode D SET-CF-03 SEAL — unhedged limit + hedge min SSOT + Global pattern
- 2026-07-26: UX+content+link — 4 câu brief · Feeds→MAIN-CF-04 · purge meta/hash L1
- 2026-07-26: Screen Detail pack — added screen.js/css; data-fin on L1

## Composition — link graph

- **Feeds →** MAIN-CF-04
- **Fed by ←** —
- **Menu VN:** Thanh khoản → Rủi ro tỷ giá

## DATA_FLOW

```yaml
screen: SET-CF-03
inputs:
  - name: NHNN mid rate
    class: A
    where: NHNN daily board
    how: sync
    what: [fxMid USD/VND] · asOf daily
  - name: treasury policy
    class: D
    where: desk board-approved
    how: calc
    what: [tradeBand±%, unhedgedLimitUsd=500k, minHedgeRatio=60%]
  - name: open FX exposure
    class: B
    where: CF-04 position (fixed demo 720k)
    how: sync
    what: [openExposureUsd=720000]
transforms:
  - from: openExposure vs unhedgedLimit → breach preview
    grain_out: policy×asOf
    quality_gates: [open>limit → N4 watch · forward rate vs ±band]
outputs_for_decision:
  - decision: MAIN-CF-04
    consumes: [tradeBandPct, unhedgedLimitUsd, minHedgeRatio, counterparty whitelist]
    alert_rule: open>limit OR rate outside ±band
```

## FEATURE_DETAIL

- source_fixture: mock/api/cf-fx-policy.json

```yaml
screen: SET-CF-03
features:
  - id: F1
    name: Preview breach unhedged vs open FX
    purpose: CFO thấy ngay vượt hạn trước Lưu nháp
    data_aggregated: open 720k vs limit policy (baseline 500k + E Δ)
    representation: form + breach preview banner
    why_this_viz: Limit compare — live preview không cần mở CF-04
    layout_slot: override form + #setcf03-breach-preview
    columns_or_series: [band ±%, unhedged USD, open 720k fixed]
    encoding:
      highlight: over limit → badge-warn · OK → badge-ok
      threshold_from: #setcf03-f-unhedged
    user_actions:
      - action: đổi hạn unhedged hoặc biên
        control: override
        updates: [#setcf03-breach-preview, E Δ chips]
        live_effect: preview breach/OK + Δ vs baseline 500k/±5% live
        api_or_fixture: mock/api/cf-fx-policy.json
    interaction_loop:
      1) User thấy open 720k > limit 500k → warn
      2) User tăng limit 800k → preview OK headroom
      3) User siết band ±3 → Δ band chip
      4) CF-04 unhedged row khớp limit mới
    feeds_decision: [MAIN-CF-04]
  - id: F2
    name: TCTD whitelist + Lưu N5
    purpose: CRUD đối tác phái sinh + ghi hiệu lực kỳ
    data_aggregated: counterparty list + N5 policy row 2026-Q2
    representation: table + modal + N5 history
    why_this_viz: Whitelist queue + period effective row update on save
    layout_slot: TCTD table + N5 card
    user_actions:
      - action: click TCTD row
        control: click-row
        updates: [modal open, dd-row--focus]
        live_effect: modal sửa whitelist · row highlight
        api_or_fixture: GET fx-policy counterpartyId[]
      - action: Lưu nháp chính sách
        control: publish-draft
        updates: [#setcf03-n5-current band/unhedged/override, flash E Δ]
        live_effect: N5 row 2026-Q2 cập nhật + flash Δ nếu ≠ baseline
        api_or_fixture: PUT /cf/fx-policy PublishedDraft · không CERT
    interaction_loop:
      1) User click Techcombank → modal
      2) Chỉnh limit + band → preview live
      3) Lưu nháp → N5 current row + E Δ flash
      4) Rủi ro tỷ giá đọc band/unhedged
    feeds_decision: [MAIN-CF-04]
  - id: F-feed
    name: Decision feed preview
    purpose: CF-04 unhedged/limit/band live for Decision
    representation: card `#setcf03-feed-preview` · data-fd-feature=feed-preview
    user_actions:
      - action: limit/band input · save
        updates: [#setcf03-feed-preview text live]
        live_effect: open 720k vs limit · breach · band ±Z%
    feeds_decision: [MAIN-CF-04]
```

