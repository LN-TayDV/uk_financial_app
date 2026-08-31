# FIN002C — UX/UI Spec (Modal)

> Parent screen SPA: `MAIN-CF-01` (pack M002) · Modal: **Số kiểm chứng**  
> **Độc lập hoàn toàn** với `M002-doc.md` — không kế thừa layout/state.  
> Depth-5: W1:inventory-ok · W2:modal-independent-state · W3:R5-R17-R18-checked · W4:id-scheme+FIN002C · W5:baseline-consistent

# Screen Overview

- **Mục tiêu:** Evidence pack · vtable nav‖content
- **Người dùng dùng khi:** Đang ở `MAIN-CF-01` và kích hoạt «Số kiểm chứng» (data-fd-open-support / tab Số kiểm chứng)
- **Vai trò:** Modal surface — 1 việc; đóng về L1 parent mà không nhập doc parent

---

# Layout

1. **Modal Header** — title bar brand · câu hỏi rút · meta kỳ (copy display)
2. **Modal Toolbar** — primary actions slot · Đóng
3. **Horizontal tabs** (nếu multi-pack) — Chi tiết & bằng chứng / packs
4. **Live frame** (`.fd-mflow__live`) — **một** panel border (R20)
5. **Optional vtable** — tab-nav ‖ content (R21/R25)
6. **Footer / action slot** — Xuất / Đóng / sim actions

Không dùng sidebar app bên trong modal.

---

# UI Components

### Dialog shell
- States: Open · Size-locked (R19) · Closing · Nested-open

### Tab (horizontal packs / vertical vtable)
- States: Normal · Selected · Disabled
- R25: vertical tabs sát mép live

### Grid / Chart / Slider / Button / KPI
- Theo nội dung pack «Số kiểm chứng»
- States: Normal · Empty · Loading · Readonly · Error

### Close control
- Vị trí: toolbar
- States: Normal · Hover

---

# UX Rules

| Rule | Behavior |
|------|----------|
| Open | Lock size after measure (R19) |
| Tab switch | Không refit W×H |
| Scroll | Chỉ trong live |
| Esc / Đóng | Close → focus trả L1 |
| R20 | Không card border lồng trong live |
| Indep. state | Slider/draft chỉ thuộc modal này |

---

# Navigation

| From | To | How |
|------|----|-----|
| M002 L1 | This modal | data-fd-open-support / tab Số kiểm chứng |
| This modal | Nested explain | optional data-fd-explain |
| This modal | M002 L1 | Đóng |
| This modal | Other MAIN | **Cấm** — dùng menu sau khi đóng |

---

# User Flow

1. Open từ L1  
2. Đọc title + live content  
3. Thao tác trong modal (tab / slider / scroll)  
4. Đóng → L1  

---

# Design Principles

- Modal = 1 việc (R3/R17)  
- Size lock (R19) · Border live (R20) · Vtable (R21/R25)  
- Spec độc lập (R26) — không inherit parent doc

## Composition changelog

| Ngày | Trước | Sau |
|------|--------|-----|
| 2026-07-26 | Khung modal chung clip / 88vh trống (SSOT) | Cùng Wave M1: `product-modals.js` + `spa-product.css` R19–R24 — H hug nội dung, cuộn live, không stack overflow:hidden |
<!-- screen-detail-pack -->
## Changelog
- 2026-07-26: Screen Detail pack — added section.html + screen.js + screen.css (modal FIN002C)



## DATA_FLOW
role: modal · parent_main: MAIN-CF-01 · kind: evidence  
inputs: Main Position fields + SET feed thresholds · transforms: filter/sort evidence · outputs: answers L1 question / sim draft

## FEATURE_DETAIL
- **role:** modal · **parent_main:** MAIN-CF-01
- **name:** Số kiểm chứng — GL↔NH recon
- **representation:** table|kpi|sim-controls
- **live_effect:** filter rows / sim slider → preview (no TruthStore)
- **interaction_loop:** 1) Open modal 2) Filter or drag 3) Preview updates 4) Close → Main consistent
- **source_fixture:** paired SET/MAIN numbers (asOf stamped)
