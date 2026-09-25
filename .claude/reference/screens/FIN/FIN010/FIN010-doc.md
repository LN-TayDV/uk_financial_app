# FIN010 — UX/UI Spec (Screen)

> SPA hash: `MAIN-CFO-03` · Role: `defer` · Spec pack độc lập (R26)  
> Depth-5 notes: W1:inventory-ok · W3:R5-R17-R18-checked · W4:id-scheme+FIN010 · W5:baseline-consistent

# Screen Overview

- **Mục tiêu màn hình:** Dự án này có tạo giá trị (NPV/IRR) sau khi đã rõ rủi ro ưu tiên không? — surface UX để đọc / thao tác theo role `defer`.
- **Người dùng sử dụng khi nào:** Khi điều hướng menu trái tới `MAIN-CFO-03` hoặc deep-link `#MAIN-CFO-03`.
- **Vai trò trong hệ thống:** defer surface trong taxonomy SPA (Role Map). Không thay modal; modal là surface riêng.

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

### Grid / Table #1 (position)
- Vị trí: Content Area / Position hoặc evidence
- Kích thước: 100% cột content; rows theo R23
- Columns: Chỉ số · Giá trị · Ngưỡng · Khoảng lệch · Trạng thái
- States: Normal · Empty · Loading · Focus-row · Readonly

### Grid / Table #2 (impact)
- Vị trí: Content Area / Position hoặc evidence
- Kích thước: 100% cột content; rows theo R23
- Columns: Chỉ số · Trước · Sau · Ý nghĩa
- States: Normal · Empty · Loading · Focus-row · Readonly

### Grid / Table #3 (data)
- Vị trí: Content Area / Position hoặc evidence
- Kích thước: 100% cột content; rows theo R23
- Columns: Năm · Dòng tiền ròng (₫) · 
- States: Normal · Empty · Loading · Focus-row · Readonly

### Grid / Table #4 (data)
- Vị trí: Content Area / Position hoặc evidence
- Kích thước: 100% cột content; rows theo R23
- Columns:  · Tên dự án · CapEx · NPV · IRR · Trạng thái
- States: Normal · Empty · Loading · Focus-row · Readonly

### Grid / Table #5 (data)
- Vị trí: Content Area / Position hoặc evidence
- Kích thước: 100% cột content; rows theo R23
- Columns: Chỉ tiêu · — · —
- States: Normal · Empty · Loading · Focus-row · Readonly

### Grid / Table #6 (data)
- Vị trí: Content Area / Position hoặc evidence
- Kích thước: 100% cột content; rows theo R23
- Columns: Kịch bản · Giả định · NPV · IRR · Kết luận
- States: Normal · Empty · Loading · Focus-row · Readonly

### Grid / Table #7 (data)
- Vị trí: Content Area / Position hoặc evidence
- Kích thước: 100% cột content; rows theo R23
- Columns: Loại hòa vốn · Sản lượng/năm · Diễn giải
- States: Normal · Empty · Loading · Focus-row · Readonly

### Chart (ECharts)
- Vị trí: cặp table‖chart hoặc pane vtable
- Kích thước: 50% pair (R4) khi ≥640px
- States: Normal · Empty · Loading · Resize

### Button
- Vị trí: top-actions · focus · timebar · modal foot
- Kích thước: theo design token btn
- States: Normal · Hover · Primary · Disabled · Loading
- Inventory: 2026-Q2 ✎ · → Tham số chi phí vốn · Xuất Excel · Xuất Excel · Giải thích quyền chọn thực

### Dialog / Modal host
- Vị trí: overlay SPA (không phải document này — xem MxxA–D)
- States: Closed · Open · Size-locked (R19) · Nested


### Text / Note blocks

- Vị trí: dưới Position / Focus
- States: Visible · Hidden (park) · Readonly
- Labels sample: Tên dự án · Chi phí đầu tư ban đầu · Lãi suất chiết khấu · Mô tả · Số vòng lặp · Seed · Phân phối Doanh thu · Phân phối Chi phí

### Inputs (16)

- `text` — input/text · default `Mở rộng nhà máy Bình Dương` · states Normal/Disabled/Error
- `text` — input/text · default `15.000.000.000 ₫` · states Normal/Disabled/Error
- `select` — select/select · default `—` · states Normal/Disabled/Error
- `textarea` — textarea/textarea · default `—` · states Normal/Disabled/Error
- `text` — input/text · default `3.200.000.000` · states Normal/Disabled/Error
- `text` — input/text · default `4.800.000.000` · states Normal/Disabled/Error
- `text` — input/text · default `5.600.000.000` · states Normal/Disabled/Error
- `text` — input/text · default `4.200.000.000` · states Normal/Disabled/Error
- `text` — input/text · default `3.100.000.000` · states Normal/Disabled/Error
- `checkbox` — input/checkbox · default `—` · states Normal/Disabled/Error
- `checkbox` — input/checkbox · default `—` · states Normal/Disabled/Error
- `checkbox` — input/checkbox · default `—` · states Normal/Disabled/Error
- `text` — input/text · default `10.000` · states Normal/Disabled/Error
- `text` — input/text · default `42` · states Normal/Disabled/Error
- `select` — select/select · default `—` · states Normal/Disabled/Error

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
| Sidebar | This screen | Click nav item → `#MAIN-CFO-03` |
| This screen | Other MAIN/SET | Sidebar only (R5 — không hash-jump L1 btn) |
| This screen | Modal FIN010A | Action Kết quả |
| This screen | Modal FIN010B | Action Thử giả định (nếu có) |
| This screen | Modal FIN010C | Action Số kiểm chứng |
| This screen | Modal FIN010D | Action Hướng dẫn |
| Modal | This screen | Đóng — quay L1; **không** kế thừa doc modal |

Back: browser hash / sidebar. Refresh: F5 reload SPA; time Apply = data refresh.

---

# User Flow

1. Vào `MAIN-CFO-03` từ sidebar  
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
<!-- screen-detail-pack -->
## Changelog
- 2026-07-26: Screen Detail pack — added screen.js/css; data-fin on L1

