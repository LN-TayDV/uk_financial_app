# FIN009 — UX/UI Spec (Screen)

> SPA hash: `MAIN-CFO-02` · Role: `decision` · Spec pack độc lập (R26)  
> Depth-5: W1 inventory · W2 decision chrome · W3 R5–R25 · W4 ID scheme · W5 no gap vs A–D modals

# Screen Overview

- **Mục tiêu màn hình:** Cho CFO đọc nhanh tình hình cam kết vay / dư địa covenant trên L1 (Position + Focus), rồi mở đúng một việc phụ qua action (không nhồi museum).
- **Người dùng sử dụng khi nào:** Cần trả lời câu hỏi “Có nên vay thêm / xin hạn mức khi cam kết sát ngưỡng?” trong kỳ đang chọn.
- **Vai trò trong hệ thống:** Decision daily path (Tín dụng & hạn mức). Không thay Setting ngưỡng; không thay Intake BCTC. Modal A–D là surface riêng.

---

# Layout

## App shell

| Region | Mô tả |
|--------|--------|
| Left Sidebar | Nhóm TÍN DỤNG & HẠN MỨC · item «Cam kết vay / dư địa» selected |
| Demo banner | Cảnh báo minh họa (chrome app) |
| Main board | Panel trắng bo góc chứa toàn bộ L1 màn |

## Screen regions (L1 only)

1. **Header (`dd-header`)** — kicker «Câu hỏi đang xem» · H1 · meta (kỳ · phạm vi · nguồn)
2. **Top actions (runtime)** — tabs/actions: Kết quả · Thử tăng dùng hạn mức · Số kiểm chứng · Hướng dẫn
3. **Timebar hàng 2** — grain/mode/asOf/range · presets 4Q/8Q/24M · Áp dụng · status
4. **Content — Position block** — title «Tình hình cam kết vay (đo được)» + bảng 5 cột
5. **Content — Focus** — kết luận ngắn + CTA (runtime lift lên top actions)
6. **Parked (không thuộc layout active)** — `dd-sim`, evidence cards, note blocks ẩn/park → chỉ vào modal

**Không có** footer screen riêng · **không** floating button.

---

# UI Components

### Heading / Meta

| Aspect | Spec |
|--------|------|
| Vị trí | Header top of content |
| Size | H1 dominant; meta 3 cột text nhỏ |
| Chức năng | Định vị câu hỏi + ngữ cảnh kỳ |
| States | Normal · (period updating after Apply) |

### Tab / Top actions

| Aspect | Spec |
|--------|------|
| Vị trí | Dưới header / trên Position (runtime `.fd-top-actions`) |
| Size | Full content width · horizontal |
| Chức năng | Mở FIN009A/B/C/D |
| States | Normal · Selected (active) · Hover · Disabled nếu thiếu pack |

### Timebar

| Aspect | Spec |
|--------|------|
| Vị trí | Row 2 dưới flow (R18) |
| Size | Full width · 2 rows |
| Controls | select grain · select mode · date asOf · date from/to · preset buttons · Áp dụng |
| States | Normal · Dirty · Applying · Applied · Error |

### Grid — Position (`table.dd-position`)

| Aspect | Spec |
|--------|------|
| Vị trí | Content Area center |
| Size | 100% width board; 4 data rows |
| Columns | Chỉ số · Giá trị · Ngưỡng · Khoảng lệch · Trạng thái |
| States | Normal · Focus-row (DSCR) · Readonly · Empty (không xảy ra demo) |

### Badge «Ưu tiên»

| Aspect | Spec |
|--------|------|
| Vị trí | Trong cell Chỉ số hàng focus |
| States | Success/brand accent · Readonly |

### Focus block (`.fd-primary-focus`)

| Aspect | Spec |
|--------|------|
| Vị trí | Dưới Position (actions thường lift) |
| Size | Block text + optional buttons |
| States | Visible · Collapsed-actions (lifted) |

### Note blocks (park candidates)

| Aspect | Spec |
|--------|------|
| Vị trí | Dưới Position trong markup; L1 tốt nhất ẩn/park |
| States | Hidden on L1 · Visible in FIN009C nếu được đưa vào evidence |
| Depth-5 note | Wave 3 phát hiện 2 note («Headroom…», «Việc nên xem xét tiếp») dễ thành museum — **không** coi là toolbar; thuộc evidence/copy, không layout action |

### Button

| Aspect | Spec |
|--------|------|
| Inventory L1 | Thử tăng dùng hạn mức · Kết quả · Hướng dẫn · Áp dụng · presets |
| States | Normal · Primary · Hover · Disabled · Loading(Apply) |

### Dialog host

- Không render trong L1 doc — xem **FIN009A–D** độc lập.

### Chart

- Không chart trên L1 active contract (chart nằm sim/evidence → modal).

---

# UX Rules

| Rule | Behavior trên FIN009 |
|------|---------------------|
| Tab Switching | Top action đổi modal; không đổi hash màn |
| Loading | Áp dụng → status `aria-live` |
| Empty | Không áp dụng Position demo |
| Scroll | Main content scroll; Position không lock |
| Responsive | Bảng full width; không pair L1 |
| Focus | Hàng DSCR `dd-row--focus` |
| Keyboard | Tab: header → actions → timebar → table; Enter trên Áp dụng |
| Shortcut | Esc đóng modal đang mở (thuộc modal) |
| A11y | table/timebar labels; status live |
| Animation | Tab active underline brand |
| Confirmation | Không confirm rời L1 |
| Error | Range invalid trên status |
| Permission | Demo open |
| R5 | Không `a.btn` hash-jump L1 |
| R16 | Status VN; CT neo chỉ title/`data-fd-ct` |
| R17 | Sim + evidence park |
| R20 | Board chỉ khi cần chia vùng; Position table đủ tín hiệu |

---

# Navigation

| From | To | How |
|------|----|-----|
| Sidebar «Cam kết vay / dư địa» | FIN009 | `#MAIN-CFO-02` |
| FIN009 | FIN009A | Kết quả |
| FIN009 | FIN009B | Thử tăng dùng hạn mức |
| FIN009 | FIN009C | Số kiểm chứng |
| FIN009 | FIN009D | Hướng dẫn |
| FIN009 | SET-SYS-05 | Badge kỳ ✎ (setting) |
| FIN009 | Other MAIN | Sidebar only |
| Modal * | FIN009 | Đóng |

Back = sidebar/hash. Refresh = F5 hoặc Time Apply.

---

# User Flow

1. Vào `#MAIN-CFO-02`  
2. Đọc H1 + meta  
3. (Optional) đổi kỳ timebar → Áp dụng  
4. Đọc Position (DSCR ưu tiên) + Focus  
5. Chọn đúng 1 action → làm việc trong modal độc lập  
6. Đóng modal → tiếp tục L1 hoặc đổi màn bằng sidebar  

---

# Design Principles

- Một câu hỏi / một Position / một Focus  
- Việc phụ = modal (A–D), không stack L1  
- R18–R25 layout/control  
- R26 tài liệu không gộp với FIN009A–D  

---

## Composition changelog (L1 ↔ modal)

| Ngày | Trước | Sau |
|------|--------|-----|
| 2026-07-26 | Modal Số kiểm chứng (FIN009C) clip + biển trắng; museum VB-14 / MAIN-CFO-05 trong pack | SSOT modal R19–R24 (`product-modals.js` + `spa-product.css`); pack Z-Score copy L1 VN; disclaimer pháp lý → `data-fd-park=explain` |

---

## Package path (2026-07-26 cutover)

| Artifact | Path |
|----------|------|
| Markup | `fn-screen/src/{FIN}/section.html` |
| Screen JS | `fn-screen/src/{FIN}/screen.js` (nếu có) |
| Chrome/build | `fn-screen/spa/` |
| Spec | `*-doc.md` · `*-content.md` (cùng folder) |
## Global pattern · Local VN

- **Global pattern:** Covenant monitoring — recompute DSCR / leverage vs credit-agreement floors; primary output is **headroom%** (distance-to-breach), not Pass/Fail alone; management early-warning buffer (~15%) above lender floor; trajectory across test dates before requesting more facility. Neo: **#399 DSCR · #397 Debt/EBITDA · #236 Z″**.
- **Local VN:** H1 vay thêm khi sát ngưỡng · Position `DSCR headroom %` 8% vs ≥15% (`data-fd-cov=dscr-head`) · Focus cấm xin hạn mức khi headroom &lt;15% · tip SET-CFO-02.

<!-- screen-detail-pack -->
## Changelog
- 2026-07-26: Nâng tầm — `data-fd-cov=trajectory` projected breach ~Q4'26 · Focus slope+util
- 2026-07-26: Mode D CFO-02 — Position DSCR headroom% M3+M4 + Focus distance-to-breach; Global pattern
- 2026-07-26: Screen Detail pack — added screen.js/css; data-fin on L1

