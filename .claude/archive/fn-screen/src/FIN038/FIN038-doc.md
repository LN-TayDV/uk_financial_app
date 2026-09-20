# FIN038 — UX/UI Spec (Screen)

> SPA hash: `SET-SYS-01` · Role: `setting` · Spec pack độc lập (R26)  
> Depth-5 notes: W1:inventory-ok · W2:setting-no-fake-position · W3:R5-R17-R18-checked · W4:id-scheme+FIN038 · W5:baseline-consistent

# Screen Overview

- **Mục tiêu màn hình:** Hồ sơ DN và chế độ BCTC đang áp dụng là gì? — surface UX để đọc / thao tác theo role `setting`.
- **Người dùng sử dụng khi nào:** Khi điều hướng menu trái tới `SET-SYS-01` hoặc deep-link `#SET-SYS-01`.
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
- Inventory: ← Tình hình DN · Input Hub · Lưu · Hủy

### Dialog / Modal host
- Vị trí: overlay SPA (không phải document này — xem MxxA–D)
- States: Closed · Open · Size-locked (R19) · Nested


### Text / Note blocks

- Vị trí: dưới Position / Focus
- States: Visible · Hidden (park) · Readonly
- Labels sample: Tên DN · MST · Địa chỉ · Ngành / mã · Loại hình · Thông tư · Tháng NT

### Inputs (7)

- `text` — input/text · default `Công ty TNHH Demo ABC` · states Normal/Disabled/Error
- `text` — input/text · default `0123456789` · states Normal/Disabled/Error
- `text` — input/text · default `123 Nguyễn Huệ, Q.1, TP.HCM` · states Normal/Disabled/Error
- `text` — input/text · default `6201 — Lập trình máy vi tính` · states Normal/Disabled/Error
- `select` — select/select · default `—` · states Normal/Disabled/Error
- `select` — select/select · default `—` · states Normal/Disabled/Error
- `text` — input/text · default `1` · states Normal/Disabled/Error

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
| Sidebar | This screen | Click nav item → `#SET-SYS-01` |
| This screen | Other MAIN/SET | Sidebar only (R5 — không hash-jump L1 btn) |
| This screen | Modal FIN038A | Action Kết quả |
| This screen | Modal FIN038B | Action Thử giả định (nếu có) |
| This screen | Modal FIN038C | Action Số kiểm chứng |
| This screen | Modal FIN038D | Action Hướng dẫn |
| Modal | This screen | Đóng — quay L1; **không** kế thừa doc modal |

Back: browser hash / sidebar. Refresh: F5 reload SPA; time Apply = data refresh.

---

# User Flow

1. Vào `SET-SYS-01` từ sidebar  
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

- **Global pattern:** Enterprise registry + statutory reporting mode (IFRS/local GAAP profile).
- **Local VN:** N1–N6 strip · class C TT99 · Lưu nháp ≠ CERT · N6 nuôi nhãn mọi Decision.

## SOURCE_CONTRACT · FIELD_PROVENANCE

| Field | Class | WHERE | HOW | WHAT |
|-------|-------|-------|-----|------|
| name / taxId / address | C | Enterprise registry | GET profile | DN identity |
| bctcCircular | C | TT99/TT200/TT133 | statutory map | BCTC mode |
| fiscalYearStartMonth | C | Fiscal calendar | month 1–12 | NT spine |
| entityType / industryCode | C | Registry | SME/large | labels |

**API:** `GET/PUT /api/v1/sys/enterprise` · fixture `mock/api/sys-enterprise-profile.json` · registry `mock/api/API_REGISTRY.md`.

**Pipeline N1–N6:** Nguồn · Thu thập · Chuẩn hóa · Chất lượng · Hiệu lực kỳ · Nuôi Decision (`links.feedsDecision`).

## DATA_FLOW

Enterprise registry C → TT99/TT200 mode → remap warn DATA-02 → PUT nháp → nhãn HOME/DATA.

## FEATURE_DETAIL

### F1 — TT99 select → remap banner
- **representation:** form + dual banner
- **interaction_loop:** đổi `#setsys01-tt` → show/hide `#setsys01-tt-remap` vs default banner
- **live_effect:** banner toggle live

### F2 — Lưu nháp flash
- **representation:** CTA row
- **interaction_loop:** Lưu nháp → `#setsys01-status` flash PublishedDraft · Hủy restore
- **live_effect:** status badge 3.5s

<!-- screen-detail-pack -->
## Changelog
- 2026-07-26: NUÔI N1–N6 — class C TT99 · mock sys-enterprise · Lưu nháp ≠ CERT
- 2026-07-26: Screen Detail pack — added screen.js/css; data-fin on L1
- 2026-07-26: PARITY-PHỤ — Setting bone: ctx · form Cell · CTA Lưu/Áp dụng/Hủy; densify no white sea.

## Composition — link graph

- **Feeds →** HOME-00, MAIN-DATA-01
- **Fed by ←** —
- **Menu VN:** Toàn sản phẩm (hồ sơ DN)
