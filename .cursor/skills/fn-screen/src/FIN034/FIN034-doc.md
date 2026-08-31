# FIN034 — UX/UI Spec (Screen)

> SPA hash: `SET-APAR-01` · Role: `setting` · Spec pack độc lập (R26)  
> Depth-5 notes: W1:inventory-ok · W2:setting-no-fake-position · W3:R5-R17-R18-checked · W4:id-scheme+FIN034 · W5:baseline-consistent

# Screen Overview

- **Mục tiêu màn hình:** Ngưỡng hạn mức khách nào đang nuôi cảnh báo công nợ (R4)? — surface UX để đọc / thao tác theo role `setting`.
- **Người dùng sử dụng khi nào:** Khi điều hướng menu trái tới `SET-APAR-01` hoặc deep-link `#SET-APAR-01`.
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
- Columns: Đối tác · Loại · Hạn mức · Số ngày nợ · % CK sớm · % cảnh báo · 
- States: Normal · Empty · Loading · Focus-row · Readonly

### Grid / Table #2 (data)
- Vị trí: Content Area / Position hoặc evidence
- Kích thước: 100% cột content; rows theo R23
- Columns: Đối tác · 2025-Q3 · 2025-Q4 · 2026-Q1 · 2026-Q2 (hiện tại) · Xu hướng
- States: Normal · Empty · Loading · Focus-row · Readonly

### Grid / Table #3 (data)
- Vị trí: Content Area / Position hoặc evidence
- Kích thước: 100% cột content; rows theo R23
- Columns: Mã nhóm tuổi nợ · Nhãn VN · Số ngày quá hạn · Áp dụng
- States: Normal · Empty · Loading · Focus-row · Readonly

### Button
- Vị trí: top-actions · focus · timebar · modal foot
- Kích thước: theo design token btn
- States: Normal · Hover · Primary · Disabled · Loading
- Inventory: 2026-Q2 ✎ · ← Tình hình DN · Input Hub · Hạn mức đối tác · Chuẩn phân tuổi nợ (chỉ đọc) · Thêm đối tác · Nhập dữ liệu gốc · Sửa · Sửa · Sửa · Lưu · Hủy

### Dialog / Modal host
- Vị trí: overlay SPA (không phải document này — xem MxxA–D)
- States: Closed · Open · Size-locked (R19) · Nested


### Text / Note blocks

- Vị trí: dưới Position / Focus
- States: Visible · Hidden (park) · Readonly
- Labels sample: Đối tác · KH / NCC · Hạn mức · Số ngày nợ · % CK sớm · % cảnh báo

### Inputs (6)

- `setapar01-f-name` — input/text · default `Công ty TNHH Khách hàng A` · states Normal/Disabled/Error
- `setapar01-f-loai` — select/select · default `—` · states Normal/Disabled/Error
- `setapar01-f-hanmuc` — input/text · default `500.000.000` · states Normal/Disabled/Error
- `setapar01-f-songay` — input/text · default `30` · states Normal/Disabled/Error
- `setapar01-f-ck` — input/text · default `2` · states Normal/Disabled/Error
- `setapar01-f-canhbao` — input/text · default `80` · states Normal/Disabled/Error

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
| Sidebar | This screen | Click nav item → `#SET-APAR-01` |
| This screen | Other MAIN/SET | Sidebar only (R5 — không hash-jump L1 btn) |
| This screen | Modal FIN034A | Action Kết quả |
| This screen | Modal FIN034B | Action Thử giả định (nếu có) |
| This screen | Modal FIN034C | Action Số kiểm chứng |
| This screen | Modal FIN034D | Action Hướng dẫn |
| Modal | This screen | Đóng — quay L1; **không** kế thừa doc modal |

Back: browser hash / sidebar. Refresh: F5 reload SPA; time Apply = data refresh.

---

# User Flow

1. Vào `SET-APAR-01` từ sidebar  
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

- **Global pattern:** Credit-master / collections desk — partner limit + utilization warn + concentration Top-N (IFRS7); baseline from master/subledger then **override E = Δ** only.
- **Local VN:** N1–N6 strip · Baseline B DATA-04 · Policy D 80%/Top5≤50% · Override E chip · N5 4 kỳ · N6 nuôi Công nợ KH/NCC · Lưu nháp ≠ CERT.

## SOURCE_CONTRACT · FIELD_PROVENANCE

| Field | Class | WHERE | HOW | WHAT |
|-------|-------|-------|-----|------|
| partnerId / name | B | DATA-04 master | import/sync | partner key |
| baselineLimitVnd | B | AR/AP credit master | GET baselines | VND |
| warnUtilPct / Top5 | D | Collections policy | desk rule | % |
| effectiveLimitVnd | E | CFO form | Δ vs baseline | VND |
| termsDays | B/D | master / policy | as-of period | days |
| aging buckets | D | G3 fixed | system policy | PD0–90+ |

**API:** `GET /api/v1/apar/credit-limits/baselines` · `PUT /api/v1/apar/credit-limits/{partnerId}` · fixtures `mock/api/apar-credit-limits-*.json` · registry `mock/api/API_REGISTRY.md`.

**Pipeline N1–N6:** Nguồn · Thu thập · Chuẩn hóa · Chất lượng · Hiệu lực kỳ · Nuôi Decision (`links.feedsDecision`).

<!-- screen-detail-pack -->
## Changelog
- 2026-07-26: NURTURE-LIVE — F-feed Decision preview · period/warn/save → #setapar01-feed-preview
- 2026-07-26: NURTURE-LIVE — period→N5+limits · warn→recolor · sync asOf · chart util · DATA_FLOW+FEATURE_DETAIL
- 2026-07-26: NUÔI N1–N6 — baseline B+D · E=Δ · mock API · cấm form không provenance
- 2026-07-26: SECONDARY LAYOUT — Setting H1→ctx→form Cell→CTA Lưu/Áp dụng; densify token.
- 2026-07-26: Screen Detail pack — added screen.js/css; data-fin on L1

## Composition — link graph

- **Feeds →** MAIN-APAR-01 · MAIN-APAR-02
- **Fed by ←** MAIN-DATA-04 (partner master)
- **Menu VN:** Công nợ → Khách hàng / Nhà cung cấp

## DATA_FLOW

```yaml
screen: SET-APAR-01
inputs:
  - name: partner master + open AR/AP
    class: B
    where: DATA-04 master · open items
    how: import/sync
    what: [partnerId, baselineLimitVnd, utilPct, termsDays] · grain partner×period · asOf quarter-end
    freshness_rule: sync ≤7d · periodId 2025-Q3..2026-Q2
  - name: collections policy warn
    class: D
    where: desk policy
    how: calc
    what: [warnUtilPct, Top5≤50%]
transforms:
  - from: baseline B + override E → effectiveLimitVnd per partner×period
    grain_out: partner×period
    quality_gates: [util≥warnPct → watch, flat limit + overdue↑ → N4 watch]
outputs_for_decision:
  - decision: MAIN-APAR-01 · MAIN-APAR-02
    consumes: [effectiveLimitVnd, utilPct, concentrationTop5]
    alert_rule: util≥warnPct OR Top5>50%
```

## FEATURE_DETAIL

- source_fixture: mock/api/apar-credit-limits-baselines.json

```yaml
screen: SET-APAR-01
features:
  - id: F1
    name: Bảng hạn mức đối tác theo kỳ
    purpose: So baseline B vs hiệu lực E theo kỳ N5 trước khi override
    data_aggregated: partner×period effective limits from DATA-04 + E Δ
    representation: table + ECharts bar util
    why_this_viz: Multi-partner × 4 kỳ — table aggregate + util bar phân bố R4
    layout_slot: main · dưới period selector
    columns_or_series: [Đối tác, Baseline B, Hiệu lực, Override E, util%, Quality]
    encoding:
      sort_default: util desc
      highlight: util≥warnPct → badge-warn Quality
      threshold_from: form #setapar01-f-canhbao
    user_actions:
      - action: đổi kỳ N5
        control: period
        updates: [N5 col-current, baseline Hiệu lực từ data-q*, #setapar01-asof]
        live_effect: cột kỳ highlight + số hiệu lực bảng baseline đổi theo kỳ
        api_or_fixture: mock/api/apar-credit-limits-baselines.json
      - action: sync DATA-04
        control: sync
        updates: [#setapar01-asof timestamp flash]
        live_effect: asOf badge cập nhật + toast N2 sync
        api_or_fixture: GET baselines
    interaction_loop:
      1) User thấy bảng 3 đối tác + chart util + kỳ 2026-Q2
      2) User đổi kỳ → cột N5 highlight + hạn hiệu lực refresh
      3) User click row/chart bar → form nạp baseline + E Δ
      4) Mở Công nợ KH → util/limit khớp warn threshold vừa chỉnh
    empty_error_states: chưa import → toolbar sync DATA-04
    feeds_decision: [MAIN-APAR-01, MAIN-APAR-02]
  - id: F2
    name: Override hạn mức + cảnh báo util
    purpose: CFO chỉnh E=Δ vs baseline B; policy warn % nuôi R4
    data_aggregated: effectiveLimit − baseline → E chip
    representation: form + live Δ chip + row recolor
    why_this_viz: Single-partner edit sau khi đọc aggregate
    layout_slot: form dưới bảng
    columns_or_series: [baseline readonly, hiệu lực override, warn%, Δ chip]
    encoding:
      highlight: util≥warnPct on Quality cell
      threshold_from: #setapar01-f-canhbao
    user_actions:
      - action: đổi % cảnh báo util
        control: override
        updates: [Quality badges all rows, chart threshold line]
        live_effect: rows util≥warnPct recolor badge-warn ngay
        api_or_fixture: PUT credit-limits/{id} PublishedDraft
      - action: sửa hạn hiệu lực
        control: override
        updates: [#setapar01-f-delta live Δ chip]
        live_effect: chip E · Δ cập nhật khi gõ — baseline B readonly
        api_or_fixture: PUT PublishedDraft · không CERT
    interaction_loop:
      1) User chọn row Khách hàng A (util 92%)
      2) User hạ warn 80→70 → Quality vẫn warn (92≥70)
      3) User chỉnh hạn → Δ chip live
      4) Lưu nháp → bảng + APAR-01 đọc draft
    empty_error_states: đối tác ngoài master → chặn invent
    feeds_decision: [MAIN-APAR-01]
  - id: F-feed
    name: Decision feed preview (live)
    purpose: N6 contract — APAR-01 đọc warn/limit/util/concentration sau mỗi thay đổi aggregate
    data_aggregated: warnPct + selected partner limit/util + Top5 policy
    representation: card `#setapar01-feed-preview` · data-fd-feature=feed-preview
    why_this_viz: Probe nuôi — user thấy chính xác Decision sẽ đọc trước Lưu nháp
    layout_slot: trên CTA Lưu nháp
    user_actions:
      - action: đổi kỳ / warn% / lưu nháp
        control: period|override|save
        updates: [#setapar01-feed-preview text live]
        live_effect: APAR-01 util warn=X% · KH-A limit=Y · util Z% → WARN/OK · Top5 ≤50%
        api_or_fixture: PUT credit-limits/{id} PublishedDraft
    interaction_loop:
      1) User đổi kỳ hoặc % cảnh báo
      2) Feed preview cập nhật util/limit/warn ngay
      3) Lưu nháp → preview khóa draft aggregate
      4) APAR-01 đọc cùng chuỗi trên menu Công nợ
    feeds_decision: [MAIN-APAR-01, MAIN-APAR-02]
```

