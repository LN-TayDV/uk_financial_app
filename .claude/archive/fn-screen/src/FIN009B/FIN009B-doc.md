# FIN009B — UX/UI Spec (Modal)

> Parent SPA: `MAIN-CFO-02` (M009) · Modal: **Thử giả định**  
> **Độc lập** — không kế thừa M009-doc.md  
> Depth-5: independent sim chrome · R19 lock · R20 live · no L1 chart here

# Screen Overview

- **Mục tiêu:** Cho user kéo mức sử dụng hạn mức và xem Impact + chart + chuỗi headroom **trong modal**.
- **Khi nào:** Từ L1 bấm «Thử tăng dùng hạn mức».
- **Vai trò:** Rehearsal-in-modal; đóng không ghi L1.

---

# Layout

1. Modal title bar (brand)
2. Toolbar: actions slot · Đóng
3. Optional horizontal context tabs (nếu shell multi)
4. **Live frame** (1 border)
5. Body stack: context text · slider · KPI row · Impact‖Chart 50/50 · series table · explain strip
6. Footer actions (sim) nếu lift

---

# UI Components

### Slider «Mức sử dụng hạn mức»
- Vị trí: trên KPI
- Size: full live width
- States: Normal · Active · Disabled

### KPI tiles (3)
- Dư địa mô phỏng · DSCR mô phỏng · Headroom ước lượng
- States: Normal · Updating · Empty(—)

### Grid Impact (Trước/Sau/Δ)
- States: Empty-note · Filled · Readonly

### Chart ECharts headroom
- Pair 50/50 với Impact (R4)
- States: Normal · Loading · Empty

### Series table min headroom
- States: Normal · Highlight current quarter · Forecast italic

### Button Đóng
- States: Normal · Hover

---

# UX Rules

| Rule | Behavior |
|------|----------|
| Open | Measure → size lock |
| Slider | Recalc ngay trong modal |
| Tab | Không refit size |
| Close | Discard draft |
| R20/R25 | Live border; nếu vtable thì tab sát mép |

---

# Navigation

| From | To | How |
|------|----|-----|
| M009 | FIN009B | open-sim |
| FIN009B | M009 | Đóng |
| FIN009B | Nested explain | optional |

---

# User Flow

1. Open  
2. Đọc context  
3. Kéo slider  
4. Đọc Impact/KPI/chart/series  
5. Đóng  

---

# Design Principles

- Một giả định chính (utilization)  
- Mọi số mô phỏng thuộc modal state  
- Không hash-jump
<!-- screen-detail-pack -->
## Changelog
- 2026-07-26: Screen Detail pack — added section.html + screen.js + screen.css (modal FIN009B)



## DATA_FLOW
role: modal · parent_main: MAIN-CFO-02 · kind: sim  
inputs: Main Position fields + SET feed thresholds · transforms: filter/sort evidence · outputs: answers L1 question / sim draft

## FEATURE_DETAIL
- **role:** modal · **parent_main:** MAIN-CFO-02
- **name:** Mô phỏng — headroom
- **representation:** table|kpi|sim-controls
- **live_effect:** filter rows / sim slider → preview (no TruthStore)
- **interaction_loop:** 1) Open modal 2) Filter or drag 3) Preview updates 4) Close → Main consistent
- **source_fixture:** paired SET/MAIN numbers (asOf stamped)
