# FIN007 — UX/UI Spec (Screen)

> SPA hash: `MAIN-APAR-02` · Role: `decision` · Spec pack độc lập (R26)  
> Depth-5 notes: W1:inventory-ok · W2:decision-position-focus · W3:R5-R17-R18-checked · W4:id-scheme+FIN007 · W5:baseline-consistent

# Screen Overview

- **Mục tiêu màn hình:** Lịch phải trả có làm dồn áp lực tiền trong các tuần gần không? — surface UX để đọc / thao tác theo role `decision`.
- **Người dùng sử dụng khi nào:** Khi điều hướng menu trái tới `MAIN-APAR-02` hoặc deep-link `#MAIN-APAR-02`.
- **Vai trò trong hệ thống:** decision surface trong taxonomy SPA (Role Map). Không thay modal; modal là surface riêng.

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

### Timebar
- Vị trí: hàng 2 ngay dưới flow (R18)
- Kích thước: full content width · 2 rows controls+presets
- Chức năng: grain / asOf / range / preset / Áp dụng
- States: Normal · Applying · Applied · Error (invalid range)

### Grid / Table #1 (position)
- Vị trí: Content Area / Position hoặc evidence
- Kích thước: 100% cột content; rows theo R23
- Columns: Chỉ số · Giá trị · Ngưỡng · Khoảng lệch · Trạng thái
- States: Normal · Empty · Loading · Focus-row · Readonly

### Grid / Table #2 (impact)
- Vị trí: Content Area / Position hoặc evidence
- Kích thước: 100% cột content; rows theo R23
- Columns: Chỉ số · Trước · Sau · Thay đổi
- States: Normal · Empty · Loading · Focus-row · Readonly

### Grid / Table #3 (data)
- Vị trí: Content Area / Position hoặc evidence
- Kích thước: 100% cột content; rows theo R23
- Columns: Tuần · Chi gốc · Chi sau kéo · Δ
- States: Normal · Empty · Loading · Focus-row · Readonly

### Grid / Table #4 (data)
- Vị trí: Content Area / Position hoặc evidence
- Kích thước: 100% cột content; rows theo R23
- Columns: NCC · Số HĐ · Ngày PH · Hạn TT · Còn nợ · dpd · % hạn mức · Nhóm
- States: Normal · Empty · Loading · Focus-row · Readonly

### Grid / Table #5 (data)
- Vị trí: Content Area / Position hoặc evidence
- Kích thước: 100% cột content; rows theo R23
- Columns: NCC · Số HĐ · Hạn TT · Số tiền · CK sớm · Tiết kiệm · Đưa vào dự báo dòng tiền
- States: Normal · Empty · Loading · Focus-row · Readonly

### Grid / Table #6 (data)
- Vị trí: Content Area / Position hoặc evidence
- Kích thước: 100% cột content; rows theo R23
- Columns: Tháng · DPO · Δ · YoY · Phải trả · CK sớm · Chốt
- States: Normal · Empty · Loading · Focus-row · Readonly

### Chart (ECharts)
- Vị trí: cặp table‖chart hoặc pane vtable
- Kích thước: 50% pair (R4) khi ≥640px
- States: Normal · Empty · Loading · Resize

### Button
- Vị trí: top-actions · focus · timebar · modal foot
- Kích thước: theo design token btn
- States: Normal · Hover · Primary · Disabled · Loading
- Inventory: 2026-Q2 ✎ · 12 tháng · 24 tháng · Áp dụng · Thử kéo lịch trả sớm · Kết quả · Hướng dẫn · Xuất lịch TT · Đưa vào giả định dòng tiền · Xuất lịch TT · Aging AP · Lịch đến hạn

### Dialog / Modal host
- Vị trí: overlay SPA (không phải document này — xem MxxA–D)
- States: Closed · Open · Size-locked (R19) · Nested


### Text / Note blocks

- Vị trí: dưới Position / Focus
- States: Visible · Hidden (park) · Readonly
- Labels sample: Theo · Cách xem · Số tại ngày · Kéo lịch trả sớm · Ngày cắt số

### Inputs (12)

- `grain` — select/select · default `—` · states Normal/Disabled/Error
- `mode` — select/select · default `—` · states Normal/Disabled/Error
- `asOf` — input/date · default `2026-06-30` · states Normal/Disabled/Error
- `from` — input/month · default `2024-07` · states Normal/Disabled/Error
- `to` — input/month · default `2026-06` · states Normal/Disabled/Error
- `apar02-slider-pull` — input/range · default `0` · states Normal/Disabled/Error
- `date` — input/date · default `2026-06-30` · states Normal/Disabled/Error
- `checkbox` — input/checkbox · default `—` · states Normal/Disabled/Error
- `checkbox` — input/checkbox · default `—` · states Normal/Disabled/Error
- `checkbox` — input/checkbox · default `—` · states Normal/Disabled/Error
- `checkbox` — input/checkbox · default `—` · states Normal/Disabled/Error
- `checkbox` — input/checkbox · default `—` · states Normal/Disabled/Error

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
| Sidebar | This screen | Click nav item → `#MAIN-APAR-02` |
| This screen | Other MAIN/SET | Sidebar only (R5 — không hash-jump L1 btn) |
| This screen | Modal FIN007A | Action Kết quả |
| This screen | Modal FIN007B | Action Thử giả định (nếu có) |
| This screen | Modal FIN007C | Action Số kiểm chứng |
| This screen | Modal FIN007D | Action Hướng dẫn |
| Modal | This screen | Đóng — quay L1; **không** kế thừa doc modal |

Back: browser hash / sidebar. Refresh: F5 reload SPA; time Apply = data refresh.

---

# User Flow

1. Vào `MAIN-APAR-02` từ sidebar  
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

---

## Composition · L1 visible when active (2026-07-26)

| Region | Khi `#MAIN-APAR-02` + `.active` |
|--------|--------------------------------|
| Header H1 | Hiện |
| Vùng 1 Chức năng màn | `.fd-top-actions` — Sim / Số kiểm chứng / Kết quả / Guide |
| Vùng 2 timebar | `data-fd-timebar` grain M · preset 12M/24M |
| Position + Focus | `table.dd-position` · `.fd-primary-focus` |
| Evidence/Sim packs | `data-fd-park` — chỉ modal |

**Root cause màn trắng (đã xử lý SSOT):** thiếu `.active` khi `spa.html` không load đủ (serve lỗi / path lệch) → CSS `.screen-section{display:none}` · chỉ còn banner «đang chờ bằng chứng…». Không phải thiếu markup FIN007.

**SSOT URL:** `fn-screen/spa/spa.html` via `_tools/serve-spa.ps1` — không thiên vị CF-01.

## Global pattern · Local VN

- **Global pattern:** AP schedule / payment calendar — DPO as outcome of pay-on-due-date discipline; measure **payment bunching** = peak-week AP due ÷ AP due in 28-day window; alert when bunching exceeds policy (e.g. ≤35%); match near-term due cash to treasury before pulling early (early pay worsens peak week). Neo: **#19 DPO · #97 CCC**.
- **Local VN:** H1 dồn áp lực tuần gần · Position `Dồn chi tuần đỉnh / cửa sổ 28 ngày` (45% vs ≤35%) + Đến hạn 7 ngày · Focus calendar + khớp CF · tip SET-APAR-01 / Tiền & thanh khoản.

<!-- screen-detail-pack -->
## Changelog
- 2026-07-26: Mode D APAR-02 — Position bunching M3+M4 + Focus payment calendar; Global pattern
- 2026-07-26: Screen Detail pack — added screen.js/css; data-fin on L1

