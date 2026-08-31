# FIN027 — UX/UI Spec (Screen)

> SPA hash: `SET-CF-01` · Role: `setting` · Spec pack độc lập (R26)  
> Depth-5 notes: W1:inventory-ok · W2:setting-no-fake-position · W3:R5-R17-R18-checked · W4:id-scheme+FIN027 · W5:baseline-consistent

# Screen Overview

- **Mục tiêu màn hình:** Nguồn dữ liệu dòng tiền nào đang nuôi màn thanh khoản? — surface UX để đọc / thao tác theo role `setting`.
- **Người dùng sử dụng khi nào:** Khi điều hướng menu trái tới `SET-CF-01` hoặc deep-link `#SET-CF-01`.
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
- Columns: Ngân hàng · Số TK · TK KT · Trạng thái · Đồng bộ cuối · 
- States: Normal · Empty · Loading · Focus-row · Readonly

### Button
- Vị trí: top-actions · focus · timebar · modal foot
- Kích thước: theo design token btn
- States: Normal · Hover · Primary · Disabled · Loading
- Inventory: 2026-Q2 ✎ · ← Tình hình DN · Input Hub · Sửa · Xóa liên kết · Kiểm tra kết nối · Lưu · Hủy

### Dialog / Modal host
- Vị trí: overlay SPA (không phải document này — xem MxxA–D)
- States: Closed · Open · Size-locked (R19) · Nested


### Text / Note blocks

- Vị trí: dưới Position / Focus
- States: Visible · Hidden (park) · Readonly
- Labels sample: Ngân hàng · Số tài khoản · Tên chủ TK · Mã kết nối API · TK KT ánh xạ · Trạng thái · Đồng bộ cuối

### Inputs (7)

- `setcf01-f-bank` — select/select · default `—` · states Normal/Disabled/Error
- `setcf01-f-account` — input/text · default `0123456789` · states Normal/Disabled/Error
- `setcf01-f-owner` — input/text · default `CÔNG TY TNHH DEMO ABC` · states Normal/Disabled/Error
- `setcf01-f-api` — input/password · default `secret123` · states Normal/Disabled/Error
- `setcf01-f-glacct` — select/select · default `—` · states Normal/Disabled/Error
- `setcf01-f-status` — input/text · default `Hoạt động` · states Normal/Disabled/Error
- `setcf01-f-synced` — input/text · default `15/07/2026 08:30` · states Normal/Disabled/Error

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
| Sidebar | This screen | Click nav item → `#SET-CF-01` |
| This screen | Other MAIN/SET | Sidebar only (R5 — không hash-jump L1 btn) |
| This screen | Modal FIN027A | Action Kết quả |
| This screen | Modal FIN027B | Action Thử giả định (nếu có) |
| This screen | Modal FIN027C | Action Số kiểm chứng |
| This screen | Modal FIN027D | Action Hướng dẫn |
| Modal | This screen | Đóng — quay L1; **không** kế thừa doc modal |

Back: browser hash / sidebar. Refresh: F5 reload SPA; time Apply = data refresh.

---

# User Flow

1. Vào `SET-CF-01` từ sidebar  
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

## SOURCE_CONTRACT · FIELD_PROVENANCE (NUÔI N1–N6)

| Field | Class | WHERE | HOW | WHAT |
|-------|-------|-------|-----|------|
| bankAccount | B | Core banking / Open Banking feed | sync | account id |
| glacct | B/C | CoA map | SET map | GL 1121 |
| lastSync | B | provider | asOf timestamp | datetime |
| link status | D | health check | POST test | enum |

**API shape:** `GET /api/v1/cf/bank-links` · `PUT /api/v1/cf/bank-links/{linkId}` · fixtures `mock/api/cf-bank-links.json` · registry `mock/api/API_REGISTRY.md`.

**Pipeline N1–N6:** Nguồn · Thu thập · Chuẩn hóa · Chất lượng · Hiệu lực kỳ · Nuôi Decision (`links.feedsDecision`).

<!-- screen-detail-pack -->
## Changelog
- 2026-07-26: NURTURE-LIVE — F-feed Decision preview · sync/row→#setcf01-feed-preview
- 2026-07-26: NURTURE-LIVE — sync→asOf+timestamp · period→N5 · row click→form · DATA_FLOW+FEATURE_DETAIL
- 2026-07-26: NUÔI N1–N6 full — N2 Thu thập + N5 4 kỳ · mock cf-bank-links · data-fd-api
- 2026-07-26: NUÔI light — N1–N6 strip · class B · Lưu nháp ≠ CERT
- 2026-07-26: SECONDARY LAYOUT — Setting H1→ctx→form Cell→CTA Lưu/Áp dụng; densify token.
- 2026-07-26: Screen Detail pack — added screen.js/css; data-fin on L1

## Composition — link graph

- **Feeds →** MAIN-CF-01
- **Fed by ←** SET-SYS-03
- **Menu VN:** Thanh khoản → Tiền & thanh khoản

## Global pattern · Local VN

- **Global pattern:** Bank account master / cash concentration map — GL account ↔ bank account; feed health; effective link for as-of cash (treasury SoT for CF-01).
- **Local VN:** Pipeline N1–N6 · badge B · Lưu nháp · nuôi Tiền & thanh khoản.

## DATA_FLOW

```yaml
screen: SET-CF-01
inputs:
  - name: bank account feed
    class: B
    where: Core banking / Open Banking
    how: sync
    what: [bankCode, accountNo, glacct, lastSync] · grain link×period
    freshness_rule: health check before save · sync timestamp asOf
transforms:
  - from: bank link → GL map 1121 · active count per quarter
    grain_out: link×period
    quality_gates: [health OK, no invent account outside feed]
outputs_for_decision:
  - decision: MAIN-CF-01
    consumes: [bankAccount, glacct, lastSync, linkStatus]
    alert_rule: sync stale > SLA
```

## FEATURE_DETAIL

- source_fixture: mock/api/cf-bank-links.json

```yaml
screen: SET-CF-01
features:
  - id: F1
    name: Danh sách TK liên kết + lịch sử N5
    purpose: Xem số TK active theo kỳ trước khi sửa map GL
    data_aggregated: link count × period from cf-bank-links
    representation: table ×2 (links + N5 history)
    why_this_viz: Single link now but 4-kỳ contract — period table + highlight
    layout_slot: main aggregate trước form
    columns_or_series: [Ngân hàng, Số TK, GL, Sync, N5 kỳ]
    encoding:
      highlight: col-current on selected period row
    user_actions:
      - action: click row TK
        control: click-row
        updates: [form fill, dd-row--focus]
        live_effect: row highlight + form nạp bank/account/GL/sync
        api_or_fixture: mock/api/cf-bank-links.json
      - action: đổi kỳ N5
        control: period
        updates: [N5 table col-current + bold current period]
        live_effect: bảng lịch sử highlight kỳ đang xem
        api_or_fixture: GET bank-links
    interaction_loop:
      1) User thấy VCB 0123456789 + N5 4 kỳ
      2) Click row → form + focus
      3) Đổi kỳ Q3 → N5 highlight Q3
      4) Tiền & thanh khoản đọc TK + sync asOf
    feeds_decision: [MAIN-CF-01]
  - id: F2
    name: Kiểm tra kết nối + Lưu nháp
    purpose: N4 health trước publish draft link
    data_aggregated: lastSync timestamp
    representation: form + status chip
    why_this_viz: Ops action on single link after reading aggregate
    layout_slot: form + CTA row
    user_actions:
      - action: Kiểm tra kết nối
        control: sync
        updates: [Đồng bộ cuối column, form synced, #setcf01-asof]
        live_effect: timestamp sync mới + asOf N1 cập nhật + toast OK
        api_or_fixture: POST test · PUT bank-links PublishedDraft
      - action: Lưu nháp
        control: publish-draft
        updates: [status flash]
        live_effect: PublishedDraft mock — không CERT
        api_or_fixture: PUT /cf/bank-links/{linkId}
    interaction_loop:
      1) User nạp TK từ row
      2) Kiểm tra kết nối → sync 08:30→now
      3) Lưu nháp → MAIN-CF-01 tab TK
    feeds_decision: [MAIN-CF-01]
  - id: F-feed
    name: Decision feed preview
    purpose: Live text Tiền & thanh khoản đọc TK + sync
    representation: card `#setcf01-feed-preview` · data-fd-feature=feed-preview
    user_actions:
      - action: sync / row select / save
        updates: [#setcf01-feed-preview text live]
        live_effect: TK VCB… · GL · lastSync timestamp
    feeds_decision: [MAIN-CF-01]
```
