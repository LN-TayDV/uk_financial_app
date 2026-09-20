# FIN009C — UX Critical Review (Modal Số kiểm chứng)

> Evidence + vtable · Độc lập

## Recursive Rounds

| Round | Câu hỏi ngược | Phát hiện mới |
|-------|---------------|---------------|
| 1 | User tìm gì trước? | Tab dọc — nếu >4 tab, phải đoán tên |
| 2 | Tab vs search? | Chưa search; scroll nav nếu nhiều pack |
| 3 | Export đâu? | «Xuất» không luôn có / không rõ scope tab |
| 4 | Full screen? | Screen size có thể cần cho bảng rộng |
| 5 | Lazy load pane? | Tất cả pack hydrate — chậm nếu nhiều chart |
| 6 | Mới? | Không |
| 7 | Mới? | Không → **STOP** |

---

## UX Problems

| ID | Problem | Root Cause | Impact | Priority |
|----|---------|------------|--------|----------|
| C-P01 | Nhãn tab kỹ thuật / dài | derive từ card-h | Khó quét | **High** |
| C-P02 | Không search trong evidence | Chưa có | >5 pack khó | **Medium** |
| C-P03 | Export scope mơ hồ | Action chung toolbar | Xuất nhầm pack | **High** |
| C-P04 | Horizontal + vertical tabs đôi khi chồng | Shell multi-pack + vtable | IA kép | **High** |
| C-P05 | Lazy load thiếu | Open gắn hết pack | API/chart chậm | **Medium** |

---

## Business Problems

| ID | Problem | Root Cause | Impact | Priority |
|----|---------|------------|--------|----------|
| C-B01 | Evidence không gắn CT neo rõ từng pane | Thiếu caption #n | Audit yếu | **High** |
| C-B02 | Không “đủ tín hiệu chưa?” bridge sang DATA | Evidence ≠ intake status | Lỗ hổng nguồn | **Medium** |

---

## Cognitive Load Analysis

Vtable giảm stack museum (tốt) nhưng **double tab** (ngang+dọc) tăng load. Một chiều tab thôi.

---

## Redundant Components

- Horizontal pack tabs nếu chỉ 1 pack support  
- Title pack trùng tab dọc  

---

## Missing Components

- Search tabs  
- Export per pane  
- CT badge per pane  
- Empty pack illustration  
- Lazy mount chart on tab select  

---

## Missing Business Rules

- Pane không có table/chart → ẩn khỏi nav  
- Export chỉ active pane  

---

## Missing Validation

- Nav rỗng → ERR_EMPTY_EVIDENCE (có)  
- Export fail message  

---

## Workflow Optimization

Open → land đúng pane liên quan Focus (DSCR/headroom) — **deep-link tab**, đỡ 1 click.

---

## UI Simplification

1. Một chiều tab (dọc).  
2. Auto-select pane “Min headroom”.  
3. Export gắn pane.

---

## Information Architecture

```
Live
  Nav: Headroom · Covenant detail · Nguồn
  Content: một pane
```

---

## Priority

High: C-P01, C-P03, C-P04, C-B01 · Medium: còn lại

---

## Improvement Proposal

| ID | Proposal |
|----|----------|
| C-IP01 | `data-fd-vtable-label` ngắn ≤24 ký tự |
| C-IP02 | OpenSupport({pane:"headroom"}) |
| C-IP03 | Bỏ horizontal tabs khi 1 pack |
| C-IP04 | Export `data-fd-export-pane` |
| C-IP05 | Lazy chart on tab activate |

---

## Persona Simulation

- **Tín dụng hỗ trợ:** Cần export đúng bảng — sợ xuất nhầm  
- **CFO:** Chỉ muốn headroom — chán tab nhiều  
- **QA:** Double tab khó viết selector  
- **Mobile:** Nav dọc hẹp — OK hơn horizontal kép  

---

## Challenge Log

| Decision | Challenge |
|----------|-----------|
| Vtable | Bỏ? Quay museum — không. Search thay tab? Khi >7 pane. Full screen? Optional button. |

---

## Visual Quality Issues

### Visual Rounds
V1: nav\|content — kiểm tra pad tab (R25) · V2: double tab ngang+dọc = mật độ chrome · V3: scrollbar live vs pane · V4: nav hẹp / label wrap · V5: 1366 width content table ngang · V6–V7: không mới → **STOP Visual**

### V-FIN009C-01
| Field | Value |
|-------|-------|
| Issue ID | V-FIN009C-01 |
| Severity | **High** |
| Location | Horizontal packs + `.fd-vtable` nav |
| Current Behavior | Hai hàng/cột tab — chrome dày, content bị ăn |
| Expected Behavior | Một chiều tab |
| Root Cause | Shell multi-pack + R21 |
| UX Impact | Hierarchy rối; ít chỗ bảng |
| Improvement Proposal | C-IP03 |

### V-FIN009C-02
| Field | Value |
|-------|-------|
| Issue ID | V-FIN009C-02 |
| Severity | **High → Mitigated 2026-07-26** |
| Location | `.fd-mflow__live` + `.fd-vtable__pane` table |
| Current Behavior (cũ) | Size-lock 88vh + `overflow:hidden` live/stack → **clip bảng**, scrollbar giả, biển trắng |
| Expected Behavior | Scroll **một** cấp = live; H dialog = hug nội dung (cap 88vh); shell vtable hug / scroll chỉ khi tràn |
| Root Cause | CSS size-locked + stack `height:100%; overflow:hidden` |
| Fix | `measureDialogLockHeight` / `relockSupportDialogHeight` · live `overflow-y:auto` · stack/panel `height:auto` · `data-fd-shell-fit` |
| UX Impact | Hết clip đáy Z″ / covenant |
| Status | **Mitigated** — còn theo dõi double-tab (V-01) |

### V-FIN009C-03
| Field | Value |
|-------|-------|
| Issue ID | V-FIN009C-03 |
| Severity | **Medium** |
| Location | Vtable nav labels |
| Current Behavior | Label dài wrap 2–3 dòng → nav cao không đều |
| Expected Behavior | ≤24 ký tự / ellipsis + tooltip |
| Root Cause | derive card-h dài |
| UX Impact | Lệch hàng tab, nhìn rối |
| Improvement Proposal | C-IP01 |

### V-FIN009C-04
| Field | Value |
|-------|-------|
| Issue ID | V-FIN009C-04 |
| Severity | **Medium** |
| Location | Table rộng (nhiều cột) trong pane |
| Current Behavior | Horizontal scroll trong pane trên laptop nhỏ |
| Expected Behavior | Ưu tiên cột chính; còn lại disclosure / sticky first col |
| Root Cause | Full column dump |
| UX Impact | Đọc đứt, scroll 2 chiều |
| Improvement Proposal | Column priority / hide secondary |

---

## Stop Record

Critical R6–7 · Visual V6–V7 sạch · STOP.
