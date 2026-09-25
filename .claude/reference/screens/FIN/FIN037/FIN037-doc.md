# FIN037 — UX/UI Spec (Screen)

> SPA hash: `SET-DATA-03` · Role: `setting` · Spec pack độc lập (R26)  
> Depth-5 notes: W1:inventory-ok · W2:setting-no-fake-position · W3:R5-R17-R18-checked · W4:id-scheme+FIN037 · W5:baseline-consistent

# Screen Overview

- **Mục tiêu màn hình:** Ngưỡng số chưa cập nhật nào khóa niềm tin trên board? — surface UX để đọc / thao tác theo role `setting`.
- **Người dùng sử dụng khi nào:** Khi điều hướng menu trái tới `SET-DATA-03` hoặc deep-link `#SET-DATA-03`.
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
- Inventory: ← Tình hình DN · Input Hub · Gửi email thử · Lưu · Hủy

### Dialog / Modal host
- Vị trí: overlay SPA (không phải document này — xem MxxA–D)
- States: Closed · Open · Size-locked (R19) · Nested


### Text / Note blocks

- Vị trí: dưới Position / Focus
- States: Visible · Hidden (park) · Readonly
- Labels sample: Ngưỡng dữ liệu cũ — BCTC (ngày) · Ngưỡng dữ liệu cũ — Ngân hàng (ngày) · Ngưỡng dữ liệu cũ — Phải thu/Phải trả (ngày) · Lệch BCTC–NH · Email cảnh báo

### Inputs (5)

- `text` — input/text · default `30` · states Normal/Disabled/Error
- `text` — input/text · default `2` · states Normal/Disabled/Error
- `text` — input/text · default `3` · states Normal/Disabled/Error
- `text` — input/text · default `2` · states Normal/Disabled/Error
- `email` — input/email · default `ktt@demoabc.vn` · states Normal/Disabled/Error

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
| Sidebar | This screen | Click nav item → `#SET-DATA-03` |
| This screen | Other MAIN/SET | Sidebar only (R5 — không hash-jump L1 btn) |
| This screen | Modal FIN037A | Action Kết quả |
| This screen | Modal FIN037B | Action Thử giả định (nếu có) |
| This screen | Modal FIN037C | Action Số kiểm chứng |
| This screen | Modal FIN037D | Action Hướng dẫn |
| Modal | This screen | Đóng — quay L1; **không** kế thừa doc modal |

Back: browser hash / sidebar. Refresh: F5 reload SPA; time Apply = data refresh.

---

# User Flow

1. Vào `SET-DATA-03` từ sidebar  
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

- **Global pattern:** Treasury data materiality — GL↔bank variance threshold + stale-age gates before trusting cash buffer.
- **Local VN:** N1–N6 strip · class D policy + B bank SLA · live 2,4% VƯỢT · N6 nuôi Tiền mặt & NH / Tiền & thanh khoản · Lưu nháp ≠ CERT.

## SOURCE_CONTRACT · FIELD_PROVENANCE

| Field | Class | WHERE | HOW | WHAT |
|-------|-------|-------|-----|------|
| staleBctcDays | D | treasury desk policy | baseline | days |
| staleBankDays | B | TT47 bank SLA | feed SLA | days |
| staleAparDays | B | subledger sync | AP/AR import | days |
| glBankMaterialityPct | D | materiality policy | baseline | % |
| effective thresholds | E | KTT override | Δ vs baseline | days/% |
| live.glBankVariancePct | B | recon-queue | GET live | % |
| publishGate | D | GE gate | blocked/pass | enum |

**API:** `GET /api/v1/data/quality/thresholds` · `GET /api/v1/data/bank/recon-queue` · fixture `mock/api/data-quality-thresholds.json` · registry `mock/api/API_REGISTRY.md`.

**Pipeline N1–N6:** Nguồn · Thu thập · Chuẩn hóa · Chất lượng · Hiệu lực kỳ · Nuôi Decision (`links.feedsDecision`).

## DATA_FLOW

Policy desk (D) + bank SLA TT47 (B) → live recon-queue (stale days, GL↔NH %) → aggregate queue N2/N4 **trước** baseline/override form → override ngưỡng desk (E, Δ) → PublishedDraft → nuôi **Tiền mặt & NH** / **Tiền & thanh khoản** (MAIN-CF-01). GL live 2,4% vs materiality baseline 2%.

## FEATURE_DETAIL

- source_fixture: mock/api/data-quality-thresholds.json

### F1 — Hàng đợi chất lượng live (aggregate)
- **representation:** queue `#setdata03-queue` + optional chart `#setdata03-chart`
- **live_effect:** `threshold→recolor` — GL row `data-live-gl="2.4"`; row class `neg` khi VƯỢT
- **interaction_loop:**
  1. Mở SET-DATA-03 — queue hiển thị trước form
  2. Đọc 4 feed: BCTC/NH/APAR/GL
  3. GL 2,4% vs ngưỡng 2% → VƯỢT (highlight)
  4. Chart bar OK/WATCH/VƯỢT (nếu echarts) — click lọc queue

### F2 — Materiality override → recalc status
- **representation:** `#setdata03-f-mat` + preview `#setdata03-preview`
- **live_effect:** `mat-input→status` — đổi ngưỡng % → GL status OK/VƯỢT + preview text live
- **interaction_loop:**
  1. Sửa «Lệch BCTC–NH hiệu lực (%)»
  2. Queue GL row recalc (2,4 ≤ new → OK)
  3. Preview cập nhật cổng Publish
  4. Chart counts refresh

### F3 — Lưu nháp ngưỡng + E·Δ chip
- **representation:** `#setdata03-delta-chip` + status badge
- **live_effect:** `save→Δ` — mat ≠ baseline 2 → chip E·Δ; flash PublishedDraft ≠ CERT
- **interaction_loop:**
  1. Override ngưỡng desk (E)
  2. Live preview + queue sync
  3. Lưu nháp → mock PUT thresholds
  4. CF-01 đọc materiality draft — không CERT

### F-feed — Decision feed preview
- **representation:** card `#setdata03-feed-preview` · data-fd-feature=feed-preview
- **interaction_loop:** (1) sửa ngưỡng materiality → (2) queue recalc → (3) feed CF-01 recon live → (4) Lưu nháp
- **live_effect:** `#setdata03-feed-preview` — CF-01 recon materiality ≤X% · live 2,4% → VƯỢT/OK · Publish gate

<!-- screen-detail-pack -->
## Changelog
- 2026-07-26: NURTURE-LIVE — F-feed Decision preview · threshold→#setdata03-feed-preview
- 2026-07-26: NUÔI N1–N6 full table — D/B baseline · mock thresholds JSON · data-fd-feed N6
- 2026-07-26: Mode D SET-DATA-03 SEAL — live recon preview + materiality Global pattern
- 2026-07-26: Screen Detail pack — added screen.js/css; data-fin on L1

