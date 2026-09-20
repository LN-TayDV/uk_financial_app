# FIN009A — UX/UI Spec (Modal)

> Parent: MAIN-CFO-02 (M009) · Modal **Kết quả** · Độc lập R26

# Screen Overview

- **Mục tiêu:** Đọc kết luận quyết định (Focus-level) trong overlay — không chỉnh giả định.
- **Khi nào:** Tab/action «Kết quả».
- **Vai trò:** Result modal readonly.

# Layout

Header · Toolbar+Đóng · Live frame · Result text/blocks · Footer Đóng

# UI Components

- Result paragraphs / status callout — States: Normal · Empty  
- Button Đóng — Normal · Hover  
- Optional link-to-guide (opens M009D as nested or replace — product: close A then open D)

# UX Rules

Readonly · Size lock · Esc closes · No edit controls

# Navigation

M009 → FIN009A (result) · FIN009A → M009 (Đóng)

# User Flow

Open → đọc kết luận → Đóng

# Design Principles

Một việc: đọc kết quả · không sim · không evidence museum
<!-- screen-detail-pack -->
## Changelog
- 2026-07-26: Screen Detail pack — added section.html + screen.js + screen.css (modal FIN009A)



## DATA_FLOW
role: modal · parent_main: MAIN-CFO-02 · kind: result  
inputs: Main Position fields + SET feed thresholds · transforms: filter/sort evidence · outputs: answers L1 question / sim draft

## FEATURE_DETAIL
- **role:** modal · **parent_main:** MAIN-CFO-02
- **name:** Kết quả — cam kết vay
- **representation:** table|kpi|sim-controls
- **live_effect:** filter rows / sim slider → preview (no TruthStore)
- **interaction_loop:** 1) Open modal 2) Filter or drag 3) Preview updates 4) Close → Main consistent
- **source_fixture:** paired SET/MAIN numbers (asOf stamped)
