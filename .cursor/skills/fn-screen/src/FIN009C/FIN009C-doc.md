# FIN009C — UX/UI Spec (Modal)

> Parent: MAIN-CFO-02 · Modal **Số kiểm chứng** · Độc lập

# Screen Overview

- **Mục tiêu:** Xem evidence packs (chuỗi headroom, bảng covenant chi tiết, nguồn) trong live + vtable.
- **Khi nào:** «Số kiểm chứng».
- **Vai trò:** Evidence modal.

# Layout

1. **Modal Header** — title «Kiểm chứng · số liệu hỗ trợ»
2. **Modal Toolbar (Vùng chức năng)** — Đóng / Xuất* — **tách** khỏi live số liệu
3. **Chrome** — meta kỳ + horizontal pack tabs (Z-Score · Covenant…)
4. **Live (`.fd-mflow__live`)** — **một** border (R20); không card/vtable khung lồng
5. **Pack content** — KPI / cảnh báo / table‖chart / gauge trong stack hug-content
6. **Vtable** (khi ≥2 khối) — nav‖content (R21); pair 50/50 khi đủ chỗ (R4)

## Composition changelog

| Ngày | Trước | Sau |
|------|--------|-----|
| 2026-07-26 | Size-lock luôn ~88vh + `overflow:hidden` live/stack → clip bảng, scrollbar giả, biển trắng; Z″ `.split` lệch | R19: khóa W×H theo nội dung (cap 88vh); cuộn **chỉ** `.fd-mflow__live`; stack/panel `height:auto`; museum badge/dev-note khỏi live; Z″ → `.fd-viz-pair` table‖gauge 50/50 (R4) |

# UI Components

- Vertical tabs (R25 sát panel) — Normal/Selected/Hover  
- Tables/charts in panes — Normal/Empty/Scroll (scroll chỉ khi `data-fd-shell-fit=scroll`)  
- Export button (nếu có) — Normal/Disabled  
- Dialog shell — Open · SizeLocked(`data-fd-lock-h`) · Closing  

# UX Rules

- R19 size lock một lần khi mở; đổi tab **không** refit nhảy  
- R20 no nested board trong live  
- R23 hug-content; cấm min-height 440 cứng trên shell  
- R22/R24 inset token 4 cạnh  
- Scroll in live khi `needH > lockH`

# Navigation

M009 → FIN009C · FIN009C → M009 (Đóng) · optional nested Explain

# User Flow

Open → chọn tab dọc → đọc bảng/chart → Đóng

# Design Principles

Evidence ≠ L1 · một live border · tab sát mép
<!-- screen-detail-pack -->
## Changelog
- 2026-07-26: Screen Detail pack — added section.html + screen.js + screen.css (modal FIN009C)



## DATA_FLOW
role: modal · parent_main: MAIN-CFO-02 · kind: evidence  
inputs: Main Position fields + SET feed thresholds · transforms: filter/sort evidence · outputs: answers L1 question / sim draft

## FEATURE_DETAIL
- **role:** modal · **parent_main:** MAIN-CFO-02
- **name:** Số kiểm chứng — covenant headroom
- **representation:** table|kpi|sim-controls
- **live_effect:** filter rows / sim slider → preview (no TruthStore)
- **interaction_loop:** 1) Open modal 2) Filter or drag 3) Preview updates 4) Close → Main consistent
- **source_fixture:** paired SET/MAIN numbers (asOf stamped)
