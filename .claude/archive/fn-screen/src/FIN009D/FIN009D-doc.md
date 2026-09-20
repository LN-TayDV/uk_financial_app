# FIN009D — UX/UI Spec (Modal)

> Parent: MAIN-CFO-02 · Modal **Hướng dẫn** · Độc lập

# Screen Overview

- **Mục tiêu:** Hướng dẫn cách đọc L1 Position/Focus/Timebar — không đào số.
- **Khi nào:** «Hướng dẫn».
- **Vai trò:** Howto modal.

# Layout

Header · Live (scroll text/steps) · Đóng

# UI Components

Ordered list steps · Hint paragraph · Button Đóng  
States: Normal

# UX Rules

Readonly · Size sm/md · Esc closes

# Navigation

M009 → FIN009D → M009

# User Flow

Open → đọc steps → Đóng

# Design Principles

Giải thích UX · không nhét CT jargon
<!-- screen-detail-pack -->
## Changelog
- 2026-07-26: Screen Detail pack — added section.html + screen.js + screen.css (modal FIN009D)



## DATA_FLOW
role: modal · parent_main: MAIN-CFO-02 · kind: guide  
inputs: Main Position fields + SET feed thresholds · transforms: filter/sort evidence · outputs: answers L1 question / sim draft

## FEATURE_DETAIL
- **role:** modal · **parent_main:** MAIN-CFO-02
- **name:** Hướng dẫn — cam kết vay
- **representation:** table|kpi|sim-controls
- **live_effect:** filter rows / sim slider → preview (no TruthStore)
- **interaction_loop:** 1) Open modal 2) Filter or drag 3) Preview updates 4) Close → Main consistent
- **source_fixture:** paired SET/MAIN numbers (asOf stamped)
