# FIN002 — UX/UI Spec (Screen)

> SPA hash: `MAIN-CF-01` · Role: `decision` · Spec pack độc lập (R26)  
> Depth-5 notes: W1:inventory-ok · W2:decision-position-focus · W3:R5-R17-R18-checked · W4:id-scheme+FIN002 · W5:baseline-consistent

# Screen Overview

- **Mục tiêu màn hình:** Doanh nghiệp có đủ tiền để chi trả các cam kết trong kỳ tới không? — surface UX để đọc / thao tác theo role `decision`.
- **Người dùng sử dụng khi nào:** Khi điều hướng menu trái tới `MAIN-CF-01` hoặc deep-link `#MAIN-CF-01`.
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

### Grid / Table #2 (data)
- Vị trí: Content Area / Position hoặc evidence
- Kích thước: 100% cột content; rows theo R23
- Columns: Kỳ · Thu · Chi · Số dư · Thay đổi
- States: Normal · Empty · Loading · Focus-row · Readonly

### Grid / Table #3 (impact)
- Vị trí: Content Area / Position hoặc evidence
- Kích thước: 100% cột content; rows theo R23
- Columns: Chỉ số · Trước · Sau · Thay đổi
- States: Normal · Empty · Loading · Focus-row · Readonly

### Grid / Table #4 (data)
- Vị trí: Content Area / Position hoặc evidence
- Kích thước: 100% cột content; rows theo R23
- Columns: Tuần · VCB · TCB · BIDV · Quỹ TM · Tổng số dư · TT nhanh · TM
- States: Normal · Empty · Loading · Focus-row · Readonly

### Grid / Table #5 (data)
- Vị trí: Content Area / Position hoặc evidence
- Kích thước: 100% cột content; rows theo R23
- Columns: Ngày GD · TK · Nội dung · Thu · Chi · Số dư · ĐC · 
- States: Normal · Empty · Loading · Focus-row · Readonly

### Grid / Table #6 (data)
- Vị trí: Content Area / Position hoặc evidence
- Kích thước: 100% cột content; rows theo R23
- Columns: Ngày GD · Nội dung · Thu · Chi · Số dư sau GD · Đối chiếu · Nguồn
- States: Normal · Empty · Loading · Focus-row · Readonly

### Grid / Table #7 (data)
- Vị trí: Content Area / Position hoặc evidence
- Kích thước: 100% cột content; rows theo R23
- Columns: Ngày GD · Nội dung · Thu · Chi · Số dư sau GD · Đối chiếu · Nguồn
- States: Normal · Empty · Loading · Focus-row · Readonly

### Grid / Table #8 (data)
- Vị trí: Content Area / Position hoặc evidence
- Kích thước: 100% cột content; rows theo R23
- Columns: Ngày GD · Nội dung · Thu · Chi · Số dư sau GD · Đối chiếu · Nguồn
- States: Normal · Empty · Loading · Focus-row · Readonly

### Grid / Table #9 (data)
- Vị trí: Content Area / Position hoặc evidence
- Kích thước: 100% cột content; rows theo R23
- Columns: Ngày · Nội dung phiếu · Thu · Chi · Số dư sau GD · Đối chiếu
- States: Normal · Empty · Loading · Focus-row · Readonly

### Chart (ECharts)
- Vị trí: cặp table‖chart hoặc pane vtable
- Kích thước: 50% pair (R4) khi ≥640px
- States: Normal · Empty · Loading · Resize

### Button
- Vị trí: top-actions · focus · timebar · modal foot
- Kích thước: theo design token btn
- States: Normal · Hover · Primary · Disabled · Loading
- Inventory: 2026-Q2 ✎ · 4 tuần · 13 tuần · 90 ngày · Áp dụng · Đồng bộ lại ngay · Kiểm tra lịch nạp · Lưu và bắt đầu đồng bộ · Cấu hình đầy đủ tại màn nguồn tiền · Làm mới số dư · Giải thích chỉ số · ✕

### Dialog / Modal host
- Vị trí: overlay SPA (không phải document này — xem MxxA–D)
- States: Closed · Open · Size-locked (R19) · Nested


### Text / Note blocks

- Vị trí: dưới Position / Focus
- States: Visible · Hidden (park) · Readonly
- Labels sample: Theo · Cách xem · Số tại ngày · Mốc A · Mốc B · Tiền vào chậm thêm · Chi phí tăng · Ngân hàng

### Inputs (22)

- `grain` — select/select · default `—` · states Normal/Disabled/Error
- `mode` — select/select · default `—` · states Normal/Disabled/Error
- `asOf` — input/date · default `2026-06-30` · states Normal/Disabled/Error
- `from` — input/date · default `2026-03-31` · states Normal/Disabled/Error
- `to` — input/date · default `2026-06-30` · states Normal/Disabled/Error
- `compareA` — input/date · default `2026-06-30` · states Normal/Disabled/Error
- `compareB` — input/date · default `2025-06-30` · states Normal/Disabled/Error
- `cf01-slider-inflow` — input/range · default `0` · states Normal/Disabled/Error
- `cf01-slider-expense` — input/range · default `0` · states Normal/Disabled/Error
- `select` — select/select · default `—` · states Normal/Disabled/Error
- `text` — input/text · default `—` · states Normal/Disabled/Error
- `text` — input/text · default `—` · states Normal/Disabled/Error
- `select` — select/select · default `—` · states Normal/Disabled/Error
- `select` — select/select · default `—` · states Normal/Disabled/Error
- `cf01-detail-account` — input/text · default `—` · states Normal/Disabled/Error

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
| Sidebar | This screen | Click nav item → `#MAIN-CF-01` |
| This screen | Other MAIN/SET | Sidebar only (R5 — không hash-jump L1 btn) |
| This screen | Modal FIN002A | Action Kết quả |
| This screen | Modal FIN002B | Action Thử giả định (nếu có) |
| This screen | Modal FIN002C | Action Số kiểm chứng |
| This screen | Modal FIN002D | Action Hướng dẫn |
| Modal | This screen | Đóng — quay L1; **không** kế thừa doc modal |

Back: browser hash / sidebar. Refresh: F5 reload SPA; time Apply = data refresh.

---

# User Flow

1. Vào `MAIN-CF-01` từ sidebar  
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
- 2026-07-26: Depth M3/M4 — GL↔bank variance + materiality trên Position/Focus (treasury reconcile)
- 2026-07-26: UX+content+link — Fed by SET-CF-01 · Focus tip tham số
- 2026-07-26: Screen Detail pack — added screen.js/css; data-fin on L1
- 2026-07-26: Fix unclosed `#cf01-detail-modal` — nested following screens inside `display:none` modal (white screens CF-02+).
- 2026-07-26: L1 densify — V1 after `.fd-flow` (H1); gap inter=`--fd-gap-sm`; park=support collapse; flow flex `0 0 auto`.

## Composition — link graph

- **Feeds →** (Decision surface)
- **Fed by ←** SET-CF-01 · MAIN-DATA-03 · SET-DATA-03 (materiality lệch)
- **Focus tip:** Nếu lệch TK / lệch TIEN BCTC↔NH ≥ materiality → Nguồn dữ liệu CF hoặc nạp Tiền mặt & NH.

## Global pattern · Local VN

- **Global pattern:** Liquidity / cash concentration — as-of available cash; GL↔bank reconcile variance vs materiality; stale feed gate before trusting buffer (treasury desk). Neo: **#12 Quick · #13 Cash ratio** (+ optional #173 Runway).
- **Local VN:** H1 đủ tiền cam kết kỳ tới · Position có dòng «Lệch TIEN BCTC ↔ NH» · Focus nêu quy tắc tin số khi hết Stale và lệch ≤ ngưỡng · tip trỏ menu Cài đặt CF / Nguồn & ký.

## DATA_FLOW

role: main · spa: MAIN-CF-01 · kind: decision  
inputs: MAIN-DATA-03 recon-queue (B · `data-bank-recon-queue.json`) + SET-DATA-03 materiality baseline 2% (D · `data-quality-thresholds.json`) · transforms: as-of Position aggregate `data-fd-recon=gl-bank` · outputs: treasury trust gate trên tiền khả dụng · live 2,4% vs ngưỡng 2%.

## FEATURE_DETAIL

- **role:** main · **spa:** MAIN-CF-01
- **name:** GL↔NH reconcile variance vs materiality
- **representation:** Position row «Lệch TIEN BCTC ↔ NH» + Focus `fd-primary-focus`
- **live_effect:** fixture `glBankVariancePct` 2,4% vs `materialityPct` 2% · badge materiality SET-DATA-03 · stale BIDV gate
- **interaction_loop:** 1) Đọc Position lệch row 2) Focus cites SET-DATA-03 (2%) + live 2,4% 3) Mở Tiền mặt & NH hoặc Ngưỡng số chưa cập nhật 4) Sau queue sạch → recon row ≤2% OK
- **source_fixture:** `mock/api/data-bank-recon-queue.json` · `mock/api/data-quality-thresholds.json`

