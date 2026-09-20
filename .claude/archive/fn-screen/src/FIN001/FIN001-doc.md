# FIN001 — UX/UI Spec (Screen)

> SPA hash: `HOME-00` · Role: `decision` · Spec pack độc lập (R26)  
> Depth-5 notes: W1:inventory-ok · W2:decision-position-focus · W3:R5-R17-R18-checked · W4:id-scheme+FIN001 · W5:baseline-consistent

# Screen Overview

- **Mục tiêu màn hình:** Doanh nghiệp đang ở đâu — việc nào cần chú ý trước? — surface UX để đọc / thao tác theo role `decision`.
- **Người dùng sử dụng khi nào:** Khi điều hướng menu trái tới `HOME-00` hoặc deep-link `#HOME-00`.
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

### Grid / Table #1 (position)
- Vị trí: Content Area / Position hoặc evidence
- Kích thước: 100% cột content; rows theo R23
- Columns: Chỉ số · Giá trị · Ngưỡng · Khoảng lệch · Trạng thái
- States: Normal · Empty · Loading · Focus-row · Readonly

### Grid / Table #2 (data)
- Vị trí: Content Area / Position hoặc evidence
- Kích thước: 100% cột content; rows theo R23
- Columns: Chỉ tiêu · Kế hoạch Q2 · Thực tế · Δ
- States: Normal · Empty · Loading · Focus-row · Readonly

### Button
- Vị trí: top-actions · focus · timebar · modal foot
- Kích thước: theo design token btn
- States: Normal · Hover · Primary · Disabled · Loading
- Inventory: 2026-Q2 ✎ · BIDV chưa cập nhật 2 ngày · Chốt số kỳ · Xử lý công nợ · Cam kết vay · Thử kịch bản · Doanh thu 98,4 tỷ +8,2% YoY · so kế hoạch −1,6% · Tiền từ HĐKD (OCF) 16,2 tỷ Trên kế hoạch +4,5% · Mở công nợ khách · Giải thích chỉ số · Cam kết vay · Giải thích chỉ số

### Dialog / Modal host
- Vị trí: overlay SPA (không phải document này — xem MxxA–D)
- States: Closed · Open · Size-locked (R19) · Nested


### Text / Note blocks

- Vị trí: dưới Position / Focus
- States: Visible · Hidden (park) · Readonly
- Labels sample: —

### Inputs (0)

- (none detected)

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
| Sidebar | This screen | Click nav item → `#HOME-00` |
| This screen | Other MAIN/SET | Sidebar only (R5 — không hash-jump L1 btn) |
| This screen | Modal FIN001A | Action Kết quả |
| This screen | Modal FIN001B | Action Thử giả định (nếu có) |
| This screen | Modal FIN001C | Action Số kiểm chứng |
| This screen | Modal FIN001D | Action Hướng dẫn |
| Modal | This screen | Đóng — quay L1; **không** kế thừa doc modal |

Back: browser hash / sidebar. Refresh: F5 reload SPA; time Apply = data refresh.

---

# User Flow

1. Vào `HOME-00` từ sidebar  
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

## Package path (2026-07-26 cutover)

| Artifact | Path |
|----------|------|
| Markup | `fn-screen/src/{FIN}/section.html` |
| Screen JS | `fn-screen/src/{FIN}/screen.js` (nếu có) |
| Chrome/build | `fn-screen/spa/` |
| Spec | `*-doc.md` · `*-content.md` (cùng folder) |

**L1 visible when active:** `#HOME-00` + `.active` → H1 · Vùng1 · timebar · Position (SSOT `fn-screen/spa` + `serve-spa.ps1`).
<!-- screen-detail-pack -->
## Changelog
- 2026-07-26: Screen Detail pack — added screen.js/css; data-fin on L1

