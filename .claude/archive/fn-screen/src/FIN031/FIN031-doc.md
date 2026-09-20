# FIN031 — UX/UI Spec (Screen)

> SPA hash: `SET-CFO-02` · Role: `setting` · Spec pack độc lập (R26)  
> Depth-5 notes: W1:inventory-ok · W2:setting-no-fake-position · W3:R5-R17-R18-checked · W4:id-scheme+FIN031 · W5:baseline-consistent

# Screen Overview

- **Mục tiêu màn hình:** Ngưỡng cam kết vay nào đang nuôi cảnh báo covenant? — surface UX để đọc / thao tác theo role `setting`.
- **Người dùng sử dụng khi nào:** Khi điều hướng menu trái tới `SET-CFO-02` hoặc deep-link `#SET-CFO-02`.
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
- Columns: Ngân hàng · ICR tối thiểu · Nợ/EBITDA tối đa · DSCR tối thiểu · Ngưỡng cảnh báo · LGD · 
- States: Normal · Empty · Loading · Focus-row · Readonly

### Grid / Table #2 (data)
- Vị trí: Content Area / Position hoặc evidence
- Kích thước: 100% cột content; rows theo R23
- Columns: Năm · Nợ/EBITDA tối đa · Trạng thái
- States: Normal · Empty · Loading · Focus-row · Readonly

### Button
- Vị trí: top-actions · focus · timebar · modal foot
- Kích thước: theo design token btn
- States: Normal · Hover · Primary · Disabled · Loading
- Inventory: 2026-Q2 ✎ · ← Tình hình DN · Input Hub · Thêm covenant · Sửa · Sửa · Sửa · Lưu · Hủy

### Dialog / Modal host
- Vị trí: overlay SPA (không phải document này — xem MxxA–D)
- States: Closed · Open · Size-locked (R19) · Nested


### Text / Note blocks

- Vị trí: dưới Position / Focus
- States: Visible · Hidden (park) · Readonly
- Labels sample: Ngân hàng cho vay · Hệ số khả năng trả lãi vay tối thiểu (ICR) · Nợ/EBITDA tối đa · Hệ số khả năng trả nợ tối thiểu (DSCR) · Ngưỡng cảnh báo · Tỷ lệ tổn thất khi vỡ nợ (LGD)

### Inputs (6)

- `setcfo02-f-bank` — select/select · default `—` · states Normal/Disabled/Error
- `setcfo02-f-icr` — input/text · default `3,0` · states Normal/Disabled/Error
- `setcfo02-f-debtebitda` — input/text · default `3,5` · states Normal/Disabled/Error
- `setcfo02-f-dscr` — input/text · default `1,25` · states Normal/Disabled/Error
- `setcfo02-f-canhbao` — input/text · default `90` · states Normal/Disabled/Error
- `setcfo02-f-lgd` — input/text · default `45` · states Normal/Disabled/Error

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
| Sidebar | This screen | Click nav item → `#SET-CFO-02` |
| This screen | Other MAIN/SET | Sidebar only (R5 — không hash-jump L1 btn) |
| This screen | Modal FIN031A | Action Kết quả |
| This screen | Modal FIN031B | Action Thử giả định (nếu có) |
| This screen | Modal FIN031C | Action Số kiểm chứng |
| This screen | Modal FIN031D | Action Hướng dẫn |
| Modal | This screen | Đóng — quay L1; **không** kế thừa doc modal |

Back: browser hash / sidebar. Refresh: F5 reload SPA; time Apply = data refresh.

---

# User Flow

1. Vào `SET-CFO-02` từ sidebar  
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

- **Global pattern:** Covenant parameter SSOT — contract floors (ICR/DSCR/leverage) + **internal headroom watch %** (distance-to-breach early warning) separate from lender floor; LGD from Basel/desk (class D) + optional E Δ.
- **Local VN:** Pipeline N1–N6 · LGD D Basel · headroom watch 15% · Lưu nháp · nuôi Cam kết vay.

## SOURCE_CONTRACT · FIELD_PROVENANCE

| Field | Class | WHERE | HOW | WHAT |
|-------|-------|-------|-----|------|
| icrMin / dscrMin / debtEbitdaMax | B/D | loan contract | per bank | ratio |
| headroomWatchPct | D | credit desk policy | early warning | % |
| lgdBaselinePct | D | Basel IRB desk | secured corporate VN | % |
| lgdEffectivePct | E | CFO | Δ vs D baseline | % |
| deRatioMax ref | A | VB-10 · QĐ 13/2018 | statutory | ratio |

**API:** `GET /api/v1/cfo/covenant-floors` · `PUT /api/v1/cfo/covenant-floors/{bankCode}` · fixtures `mock/api/cfo-covenant-floors.json` · registry `mock/api/API_REGISTRY.md`.

**Pipeline N1–N6:** Nguồn · Thu thập · Chuẩn hóa · Chất lượng · Hiệu lực kỳ · Nuôi Decision (`links.feedsDecision`).

## DATA_FLOW

Hợp đồng covenant B/D → headroom watch D → override E LGD → preview distance-to-breach → PUT nháp → nuôi Cam kết vay.

## FEATURE_DETAIL

- source_fixture: mock/api/cfo-covenant-floors.json

### F1 — Headroom watch live preview
- **representation:** override form + preview panel
- **interaction_loop:** (1) chọn NH row → (2) sửa headroom watch % → (3) preview WATCH/OK vs headroom actual 8% → (4) Lưu nháp
- **live_effect:** `#setcfo02-preview-status` toggles WATCH/OK · `#setcfo02-f-headwatch`

### F2 — LGD Δ vs Basel baseline
- **representation:** LGD baseline readonly + override E
- **interaction_loop:** sửa LGD hiệu lực → chip Δ vs D 45% → save cập nhật row Override E
- **live_effect:** `#setcfo02-lgd-delta` · row `#setcfo02-rows` Δ badge

### F-feed — Decision feed preview (live)
- **representation:** card `#setcfo02-feed-preview` · data-fd-feature=feed-preview
- **interaction_loop:** (1) chọn NH → (2) sửa headroom watch / LGD → (3) feed WATCH/OK + LGD E → (4) Lưu nháp
- **live_effect:** `#setcfo02-feed-preview` — Cam kết vay headroom 8% vs watch Z% → WATCH/OK · LGD E%

<!-- screen-detail-pack -->
## Changelog
- 2026-07-26: NURTURE-LIVE — F-feed Decision preview · headwatch/LGD → #setcfo02-feed-preview
- 2026-07-26: NUÔI N1–N6 full — LGD D Basel + E Δ · mock covenant-floors · Lưu nháp · purge hash L1
- 2026-07-26: Mode D SET-CFO-02 SEAL — headroom watch 15% SSOT + preview + Global pattern
- 2026-07-26: Screen Detail pack — added screen.js/css; data-fin on L1

