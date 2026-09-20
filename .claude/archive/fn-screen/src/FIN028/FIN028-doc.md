# FIN028 — UX/UI Spec (Screen)

> SPA hash: `SET-CF-02` · Role: `setting` · Spec pack độc lập (R26)  
> Depth-5 notes: W1:inventory-ok · W2:setting-no-fake-position · W3:R5-R17-R18-checked · W4:id-scheme+FIN028 · W5:baseline-consistent

# Screen Overview

- **Mục tiêu màn hình:** Kịch bản dự báo CF (base / thận trọng / stress) dùng ở CF-02 là gì? — surface UX để đọc / thao tác theo role `setting`.
- **Người dùng sử dụng khi nào:** Khi điều hướng menu trái tới `SET-CF-02` hoặc deep-link `#SET-CF-02`.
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
- Columns: Kịch bản · Giảm doanh thu · Trễ thu thêm · Biến động lãi vay · Ngưỡng TM an toàn · Mặc định · 
- States: Normal · Empty · Loading · Focus-row · Readonly

### Grid / Table #2 (data)
- Vị trí: Content Area / Position hoặc evidence
- Kích thước: 100% cột content; rows theo R23
- Columns: Kỳ lưu · Giảm doanh thu · Trễ thu thêm · Biến động lãi vay · Ngưỡng TM an toàn
- States: Normal · Empty · Loading · Focus-row · Readonly

### Button
- Vị trí: top-actions · focus · timebar · modal foot
- Kích thước: theo design token btn
- States: Normal · Hover · Primary · Disabled · Loading
- Inventory: 2026-Q2 ✎ · ← Tình hình DN · Input Hub · Thêm kịch bản · Sửa · Sửa · Sửa · MAIN-CF-02 · Lưu · Hủy

### Dialog / Modal host
- Vị trí: overlay SPA (không phải document này — xem MxxA–D)
- States: Closed · Open · Size-locked (R19) · Nested


### Text / Note blocks

- Vị trí: dưới Position / Focus
- States: Visible · Hidden (park) · Readonly
- Labels sample: Tên kịch bản · Giảm doanh thu · Trễ thu thêm · Biến động lãi vay · Ngưỡng TM an toàn · Ngưỡng gợi ý từ mô hình Miller-Orr (#180–182) · Ngưỡng gợi ý từ mô hình Baumol (#105) · Mặc định

### Inputs (8)

- `setcf02-f-name` — input/text · default `Thận trọng Q3` · states Normal/Disabled/Error
- `setcf02-f-giamdt` — input/text · default `15` · states Normal/Disabled/Error
- `setcf02-f-treuthu` — input/text · default `15` · states Normal/Disabled/Error
- `setcf02-f-laivay` — input/text · default `1,5` · states Normal/Disabled/Error
- `setcf02-f-nguong` — input/text · default `2.000.000.000` · states Normal/Disabled/Error
- `text` — input/text · default `2.340.000.000` · states Normal/Disabled/Error
- `text` — input/text · default `1.980.000.000` · states Normal/Disabled/Error
- `setcf02-f-default` — input/checkbox · default `—` · states Normal/Disabled/Error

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
| Sidebar | This screen | Click nav item → `#SET-CF-02` |
| This screen | Other MAIN/SET | Sidebar only (R5 — không hash-jump L1 btn) |
| This screen | Modal FIN028A | Action Kết quả |
| This screen | Modal FIN028B | Action Thử giả định (nếu có) |
| This screen | Modal FIN028C | Action Số kiểm chứng |
| This screen | Modal FIN028D | Action Hướng dẫn |
| Modal | This screen | Đóng — quay L1; **không** kế thừa doc modal |

Back: browser hash / sidebar. Refresh: F5 reload SPA; time Apply = data refresh.

---

# User Flow

1. Vào `SET-CF-02` từ sidebar  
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

- **Global pattern:** TWCF scenario params — Base / Downside / Stress; **baseline from model/policy (class D)** then CFO **override E = Δ**; collection delay, revenue haircut, interest shock, min cash floor (Palm / WSP 13W · Miller-Orr/Baumol).
- **Local VN:** Baseline block Miller-Orr 2,31 tỷ · Override chip Δ · S5 → Dự báo 13 tuần · Lưu nháp ≠ CERT.

## SOURCE_CONTRACT · FIELD_PROVENANCE

| Field | Class | WHERE | HOW | WHAT |
|-------|-------|-------|-----|------|
| minCashSafetyBn baseline | D | Miller-Orr #180–182 | derived model | VND floor |
| minCashSafetyBn alt | D | Baumol #105 | C*=√(2FT/i) | VND |
| cash ref | B | DATA-03 PublishedDraft | bank statement | available cash |
| interest shock ref | A | NHNN điều hành (ref) | public rate board | % |
| scenario overrides | E | CFO | form Δ vs baseline | haircut/DSO/rate/min-cash |

**API:** `GET /api/v1/cf/baselines/min-cash` · `POST /api/v1/cf/scenarios` · fixtures `mock/api/cf-*.json` · registry `mock/api/API_REGISTRY.md`.

<!-- screen-detail-pack -->
## Changelog
- 2026-07-26: NURTURE-LIVE — F-feed Decision preview · nguong/Δ/save → #setcf02-feed-preview
- 2026-07-26: NURTURE-LIVE — scenario filter · live Δ chip · chart min-cash · DATA_FLOW+FEATURE_DETAIL
- 2026-07-26: DATA platform — baseline D + override E · S5 feed · API mock · cấm Giả định đơn độc
- 2026-07-26: Screen Detail pack — added screen.js/css; data-fin on L1
## Composition — link graph

- **Feeds →** MAIN-CF-02
- **Fed by ←** MAIN-DATA-03 (cash ref) · models D
- **Menu VN:** Thanh khoản → Dự báo 13 tuần

## DATA_FLOW

```yaml
screen: SET-CF-02
inputs:
  - name: min-cash baseline Miller-Orr
    class: D
    where: derived model #180–182
    how: calc
    what: [minCashSafetyBn=2.31tỷ] · asOf 2026-06-30
  - name: scenario overrides
    class: E
    where: CFO form
    how: manual-override
    what: [haircut%, DSO delay, rate shock, minCash floor]
transforms:
  - from: baseline D 2.31tỷ + E override → scenario minCash + Δ chip
    grain_out: scenario×period
    quality_gates: [E=Δ only · không thay Miller-Orr readonly]
outputs_for_decision:
  - decision: MAIN-CF-02
    consumes: [scenarioId, baselineRef, minCash, shock params]
    alert_rule: floor breach vs 13W cash path
```

## FEATURE_DETAIL

- source_fixture: mock/api/cf-baselines-min-cash.json

```yaml
screen: SET-CF-02
features:
  - id: F1
    name: So sánh kịch bản Base / Thận trọng / Stress
    purpose: Chọn scenario mặc định nuôi Dự báo 13 tuần
    data_aggregated: 3 scenarios × minCash + shock params
    representation: table + ECharts bar min-cash + filter
    why_this_viz: Multi-scenario compare — bar spark + table filter
    layout_slot: main compare card
    columns_or_series: [Kịch bản, haircut, DSO, lãi, Ngưỡng TM, Override E]
    encoding:
      highlight: col-current default scenario · filter hide non-match
      threshold_from: Miller-Orr 2.31 markLine
    user_actions:
      - action: lọc kịch bản
        control: filter
        updates: [row show/hide, chart series]
        live_effect: chỉ hiện scenario chọn + chart redraw
        api_or_fixture: mock/api/cf-baselines-min-cash.json
      - action: click row/chart
        control: click-row
        updates: [form fill, dd-row--focus]
        live_effect: form nạp shock + ngưỡng override
        api_or_fixture: POST /cf/scenarios
    interaction_loop:
      1) User thấy 3 kịch bản + chart ngưỡng TM
      2) Lọc Thận trọng Q3 → 1 row + 1 bar
      3) Click → form E override 2,00 tỷ
      4) CF-02 13W đọc scenarioId mặc định
    feeds_decision: [MAIN-CF-02]
  - id: F2
    name: Override ngưỡng TM + Apply baseline
    purpose: CFO chỉnh E=Δ vs Miller-Orr 2,31 tỷ
    data_aggregated: minCash override − 2.31tỷ → Δ chip
    representation: form + live Δ chip
    why_this_viz: Single override after reading scenario table
    layout_slot: override form
    user_actions:
      - action: gõ ngưỡng TM
        control: override
        updates: [#setcf02-f-delta live]
        live_effect: chip E · Δ ±tỷ cập nhật khi gõ — baseline Miller-Orr readonly
        api_or_fixture: GET baselines/min-cash
      - action: Áp dụng Miller-Orr
        control: apply-baseline
        updates: [nguong field, Δ chip → 0]
        live_effect: override = baseline D · Δ về 0
        api_or_fixture: D model suggested
    interaction_loop:
      1) User nạp Thận trọng Q3
      2) Gõ 2,5 tỷ → Δ +0,19 live
      3) Apply Miller-Orr → Δ 0
      4) Lưu nháp → CF-02 chip E trên đáy tiền
    feeds_decision: [MAIN-CF-02]
  - id: F-feed
    name: Decision feed preview (live)
    purpose: N6 contract — CF-02 13W đọc min-cash floor + scenario default sau override E
    data_aggregated: ngưỡng TM override − Miller-Orr 2,31 + default scenario row
    representation: card `#setcf02-feed-preview` · data-fd-feature=feed-preview
    why_this_viz: Probe nuôi — user thấy floor tỷ + Δ + scenarioId trước POST nháp
    layout_slot: trên CTA Lưu nháp
    user_actions:
      - action: gõ ngưỡng / Apply baseline / lưu nháp
        control: override|apply-baseline|save
        updates: [#setcf02-feed-preview text live]
        live_effect: CF-02 min-cash floor = X tỷ (E Δ vs Miller-Orr 2,31) · scenario default = …
        api_or_fixture: POST /cf/scenarios PublishedDraft
    interaction_loop:
      1) User nạp kịch bản Thận trọng Q3
      2) Gõ ngưỡng → feed Δ live
      3) Lưu nháp + đặt mặc định → feed cập nhật scenario default
      4) CF-02 đọc cùng chuỗi trên menu Thanh khoản
    feeds_decision: [MAIN-CF-02]
```

