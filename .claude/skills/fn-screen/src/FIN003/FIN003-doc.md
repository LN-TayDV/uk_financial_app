# FIN003 — UX/UI Spec (Screen)

> SPA hash: `MAIN-CF-02` · Role: `decision` · Spec pack độc lập (R26)  
> Depth-5 notes: W1:inventory-ok · W2:decision-position-focus · W3:R5-R17-R18-checked · W4:id-scheme+FIN003 · W5:baseline-consistent

# Screen Overview

- **Mục tiêu màn hình:** Doanh nghiệp có đủ dòng tiền để đáp ứng nghĩa vụ trong 13 tuần tới không? — surface UX để đọc / thao tác theo role `decision`.
- **Người dùng sử dụng khi nào:** Khi điều hướng menu trái tới `MAIN-CF-02` hoặc deep-link `#MAIN-CF-02`.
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
- Columns: Tuần · Thu dự kiến · Chi dự kiến · Số dư cuối · Δ tuần
- States: Normal · Empty · Loading · Focus-row · Readonly

### Grid / Table #4 (data)
- Vị trí: Content Area / Position hoặc evidence
- Kích thước: 100% cột content; rows theo R23
- Columns: Tháng · Số dư TB · Thiếu hụt xấu nhất ước lượng
- States: Normal · Empty · Loading · Focus-row · Readonly

### Grid / Table #5 (data)
- Vị trí: Content Area / Position hoặc evidence
- Kích thước: 100% cột content; rows theo R23
- Columns: Tuần · Thu dự kiến · Chi dự kiến · Số dư cuối · Δ tuần
- States: Normal · Empty · Loading · Focus-row · Readonly

### Grid / Table #6 (data)
- Vị trí: Content Area / Position hoặc evidence
- Kích thước: 100% cột content; rows theo R23
- Columns: Tuần · Thu dự kiến · Chi dự kiến · Số dư cuối · Δ tuần
- States: Normal · Empty · Loading · Focus-row · Readonly

### Grid / Table #7 (data)
- Vị trí: Content Area / Position hoặc evidence
- Kích thước: 100% cột content; rows theo R23
- Columns: Tuần · Thu dự kiến · Chi dự kiến · Số dư cuối · Δ tuần
- States: Normal · Empty · Loading · Focus-row · Readonly

### Grid / Table #8 (data)
- Vị trí: Content Area / Position hoặc evidence
- Kích thước: 100% cột content; rows theo R23
- Columns: Chỉ tiêu · Cơ sở · Thận trọng · Δ
- States: Normal · Empty · Loading · Focus-row · Readonly

### Chart (ECharts)
- Vị trí: cặp table‖chart hoặc pane vtable
- Kích thước: 50% pair (R4) khi ≥640px
- States: Normal · Empty · Loading · Resize

### Button
- Vị trí: top-actions · focus · timebar · modal foot
- Kích thước: theo design token btn
- States: Normal · Hover · Primary · Disabled · Loading
- Inventory: 2026-Q2 ✎ · 4 tuần · 13 tuần · 90 ngày · Áp dụng · Đặt làm phiên bản mô phỏng chính · Điều chỉnh giả định · Lưu thành kịch bản dùng lại · Điều chỉnh giả định kịch bản · Lưu thành kịch bản dùng lại · So sánh 2 phiên bản · Giải thích chỉ số đóng kỳ

### Dialog / Modal host
- Vị trí: overlay SPA (không phải document này — xem MxxA–D)
- States: Closed · Open · Size-locked (R19) · Nested


### Text / Note blocks

- Vị trí: dưới Position / Focus
- States: Visible · Hidden (park) · Readonly
- Labels sample: Theo · Cách xem · Số tại ngày

### Inputs (5)

- `grain` — select/select · default `—` · states Normal/Disabled/Error
- `mode` — select/select · default `—` · states Normal/Disabled/Error
- `asOf` — input/date · default `2026-06-30` · states Normal/Disabled/Error
- `from` — input/date · default `2026-03-31` · states Normal/Disabled/Error
- `to` — input/date · default `2026-06-30` · states Normal/Disabled/Error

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
| Sidebar | This screen | Click nav item → `#MAIN-CF-02` |
| This screen | Other MAIN/SET | Sidebar only (R5 — không hash-jump L1 btn) |
| This screen | Modal FIN003A | Action Kết quả |
| This screen | Modal FIN003B | Action Thử giả định (nếu có) |
| This screen | Modal FIN003C | Action Số kiểm chứng |
| This screen | Modal FIN003D | Action Hướng dẫn |
| Modal | This screen | Đóng — quay L1; **không** kế thừa doc modal |

Back: browser hash / sidebar. Refresh: F5 reload SPA; time Apply = data refresh.

---

# User Flow

1. Vào `MAIN-CF-02` từ sidebar  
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
<!-- screen-detail-pack -->
## Changelog
- 2026-07-26: Nâng tầm — `data-fd-twcf=driver` (DSO slip ~80% variance) · Focus TWCF roll+decompose
- 2026-07-26: Mode D CF-02 SEAL — Position `data-fd-twcf=variance|min-cash` M3+M4; adapter preserve sealed rows
- 2026-07-26: Learned TWCF (Palm/WSP) → Upgraded Focus variance + Fed by SET-CF-02 · Global pattern 13W
- 2026-07-26: Screen Detail pack — added screen.js/css; data-fin on L1

## Composition — link graph

- **Feeds →** (Decision 13W)
- **Fed by ←** SET-CF-02 · MAIN-DATA-04 · MAIN-DATA-05
- **Focus tip:** Nếu driver thu/chi lệch → chỉnh tại Kịch bản dự báo CF (menu Cài đặt CF) hoặc nạp Drivers.

## Global pattern · Local VN

- **Global pattern:** Rolling 13-week cash forecast (TWCF / direct method) — weekly receipts vs disbursements, ending cash, variance vs prior forecast week; drivers from DSO/DPO timing (Palm, Wall Street Prep). Neo optional: #12 Quick · #173 Runway.
- **Local VN:** H1 hỏi đủ tiền 13 tuần · nhãn «Kỳ dự báo» / «Ngày tham chiếu» · Focus nhắc đối chiếu dự báo↔thực · Sim kịch bản thu chậm — không lộ path CT trên L1.

