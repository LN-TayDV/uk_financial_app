# FIN042 — UX/UI Spec (Screen)

> SPA hash: `SET-SYS-05` · Role: `setting` · Spec pack độc lập (R26)  
> Depth-5 notes: W1:inventory-ok · W2:setting-no-fake-position · W3:R5-R17-R18-checked · W4:id-scheme+FIN042 · W5:baseline-consistent

# Screen Overview

- **Mục tiêu màn hình:** Kỳ phân tích đang xem trên toàn sản phẩm là kỳ nào? — surface UX để đọc / thao tác theo role `setting`.
- **Người dùng sử dụng khi nào:** Khi điều hướng menu trái tới `SET-SYS-05` hoặc deep-link `#SET-SYS-05`.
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
- Inventory: ← Tình hình DN · Áp dụng kỳ · Hủy

### Dialog / Modal host
- Vị trí: overlay SPA (không phải document này — xem MxxA–D)
- States: Closed · Open · Size-locked (R19) · Nested


### Text / Note blocks

- Vị trí: dưới Position / Focus
- States: Visible · Hidden (park) · Readonly
- Labels sample: Kỳ đang xem (periodId) · Ảnh số mặc định (as-of) · Grain mặc định chuỗi · Trạng thái dữ liệu · Nhắc lịch nộp

### Inputs (7)

- `period-span-qoq` — input/radio · default `qoq` · states Normal/Disabled/Error
- `period-span-yoy` — input/radio · default `yoy` · states Normal/Disabled/Error
- `period-span-trail` — input/radio · default `trailing` · states Normal/Disabled/Error
- `set-sys05-period` — select/select · default `—` · states Normal/Disabled/Error
- `set-sys05-asof` — input/date · default `2026-06-30` · states Normal/Disabled/Error
- `set-sys05-grain` — select/select · default `—` · states Normal/Disabled/Error
- `text` — input/text · default `31/03/2027` · states Normal/Disabled/Error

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
| Sidebar | This screen | Click nav item → `#SET-SYS-05` |
| This screen | Other MAIN/SET | Sidebar only (R5 — không hash-jump L1 btn) |
| This screen | Modal FIN042A | Action Kết quả |
| This screen | Modal FIN042B | Action Thử giả định (nếu có) |
| This screen | Modal FIN042C | Action Số kiểm chứng |
| This screen | Modal FIN042D | Action Hướng dẫn |
| Modal | This screen | Đóng — quay L1; **không** kế thừa doc modal |

Back: browser hash / sidebar. Refresh: F5 reload SPA; time Apply = data refresh.

---

# User Flow

1. Vào `SET-SYS-05` từ sidebar  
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

- **Global pattern:** Analysis period spine — periodId + asOf + compare span (fiscal calendar).
- **Local VN:** N1–N6 strip · class C calendar · Áp dụng kỳ ≠ GOV · N6 asOf everywhere.

## SOURCE_CONTRACT · FIELD_PROVENANCE

| Field | Class | WHERE | HOW | WHAT |
|-------|-------|-------|-----|------|
| periodId | C | Fiscal calendar | GET period | Q/M spine |
| asOf | C | Snapshot date | ISO date | aging cutoff |
| grain / compareSpan | C | Analysis prefs | Q/M/W/D · QoQ/YoY | compare frame |
| dataStatus | B | Intake | read-only | has_bctc |

**API:** `GET/PUT /api/v1/sys/period` · fixture `mock/api/sys-period.json`.

**Pipeline N1–N6:** Nguồn · Thu thập · Chuẩn hóa · Chất lượng · Hiệu lực kỳ · Nuôi Decision.

## DATA_FLOW

periodId/asOf C → compare span → global FdTimeContext + local preview → mọi Decision snapshot.

## FEATURE_DETAIL

### F1 — Period/asOf preview labels
- **representation:** form selects + preview row
- **interaction_loop:** đổi `#set-sys05-period` / `#set-sys05-asof` → `#setsys05-period-preview` · `#setsys05-asof-preview` update
- **live_effect:** preview labels live

### F2 — Local flash on apply
- **representation:** CTA Áp dụng kỳ
- **interaction_loop:** Áp dụng → `#setsys05-status` flash (≠ GOV CERT) · Hủy restore Q2
- **live_effect:** status badge · `#period-current-label`

### F-feed — Decision feed preview
- **representation:** card `#setsys05-feed-preview` · data-fd-feature=feed-preview
- **interaction_loop:** (1) đổi periodId/asOf/grain → (2) feed Position snapshot live → (3) Áp dụng kỳ
- **live_effect:** `#setsys05-feed-preview` — asOf/periodId/grain → mọi Position & aging

<!-- screen-detail-pack -->
## Changelog
- 2026-07-26: NURTURE-LIVE — F-feed Decision preview · period/asOf→#setsys05-feed-preview

