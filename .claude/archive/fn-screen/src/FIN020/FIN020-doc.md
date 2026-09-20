# FIN020 — UX/UI Spec (Screen)

> SPA hash: `MAIN-DATA-04` · Role: `intake` · Spec pack độc lập (R26)  
> Depth-5 notes: W1:inventory-ok · W3:R5-R17-R18-checked · W4:id-scheme+FIN020 · W5:baseline-consistent

# Screen Overview

- **Mục tiêu màn hình:** Snapshot công nợ mở đã đủ nuôi phân tích phải thu / phải trả chưa? — surface UX để đọc / thao tác theo role `intake`.
- **Người dùng sử dụng khi nào:** Khi điều hướng menu trái tới `MAIN-DATA-04` hoặc deep-link `#MAIN-DATA-04`.
- **Vai trò trong hệ thống:** intake surface trong taxonomy SPA (Role Map). Không thay modal; modal là surface riêng.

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
- Columns: Ngày cắt số · Tổng mở AR · Lỗi validate AR · Tổng mở AP · Lỗi validate AP
- States: Normal · Empty · Loading · Focus-row · Readonly

### Grid / Table #2 (data)
- Vị trí: Content Area / Position hoặc evidence
- Kích thước: 100% cột content; rows theo R23
- Columns: Mã HĐ · Đối tác · Ngày PH · Hạn TT · Gốc · Còn nợ · Quá hạn (ngày) · Nhóm (xem trước)
- States: Normal · Empty · Loading · Focus-row · Readonly

### Grid / Table #3 (data)
- Vị trí: Content Area / Position hoặc evidence
- Kích thước: 100% cột content; rows theo R23
- Columns: Mã HĐ · Đối tác (NCC) · Ngày PH · Hạn TT · Gốc · Còn nợ · Quá hạn (ngày) · Nhóm (xem trước)
- States: Normal · Empty · Loading · Focus-row · Readonly

### Button
- Vị trí: top-actions · focus · timebar · modal foot
- Kích thước: theo design token btn
- States: Normal · Hover · Primary · Disabled · Loading
- Inventory: 2026-Q2 ✎ · Phải thu · Phải trả · chọn file từ máy tính · Tải file mẫu · Import · Xem trước · Publish nháp AR/AP · xuất lỗi dòng để sửa · Xuất dữ liệu (Excel) · Xuất lỗi dòng

### Dialog / Modal host
- Vị trí: overlay SPA (không phải document này — xem MxxA–D)
- States: Closed · Open · Size-locked (R19) · Nested


### Text / Note blocks

- Vị trí: dưới Position / Focus
- States: Visible · Hidden (park) · Readonly
- Labels sample: Ngày cắt số

### Inputs (1)

- `date` — input/date · default `2026-06-30` · states Normal/Disabled/Error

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
| Sidebar | This screen | Click nav item → `#MAIN-DATA-04` |
| This screen | Other MAIN/SET | Sidebar only (R5 — không hash-jump L1 btn) |
| This screen | Modal FIN020A | Action Kết quả |
| This screen | Modal FIN020B | Action Thử giả định (nếu có) |
| This screen | Modal FIN020C | Action Số kiểm chứng |
| This screen | Modal FIN020D | Action Hướng dẫn |
| Modal | This screen | Đóng — quay L1; **không** kế thừa doc modal |

Back: browser hash / sidebar. Refresh: F5 reload SPA; time Apply = data refresh.

---

# User Flow

1. Vào `MAIN-DATA-04` từ sidebar  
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
- 2026-07-26: SECONDARY LAYOUT — xương phụ Intake H1→ctx→fetch→drop→board→banner→tabs; zero-break token.
- 2026-07-26: Screen Detail pack — added screen.js/css; data-fin on L1

