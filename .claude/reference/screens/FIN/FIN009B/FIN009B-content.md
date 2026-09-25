# FIN009B — Business / Content Spec (Modal)

> Parent: MAIN-CFO-02 (M009) · **State riêng**  
> Depth-5: copy-on-open · no writeback · conflict với DirtyTime L1

## Screen Metadata

| Field | Value |
|-------|-------|
| Screen ID | FIN009B |
| Screen Name | Thử tăng dùng hạn mức |
| Business Purpose | Mô phỏng utilization → DSCR/headroom giả định |
| Owner | CFO track |
| Permission | viewer+ |

---

## Item Definition

### FIN009B-001 — Modal title

| Field | Value |
|---|---|
| ID | FIN009B-001 |
| Tên | Title |
| Example | Thử mô phỏng: dùng hạn mức nhiều hơn |
| Control Type | heading |
| Source | `data-fd-sim-title` / runtime |
| Editable | No |

### FIN009B-002 — Snapshot.periodId

| Field | Value |
|---|---|
| ID | FIN009B-002 |
| Tên | Kỳ snapshot |
| Source | copy-on-open từ M009-002 |
| Editable | No |
| Business Rule | Không two-way bind |

### FIN009B-003 — Snapshot.DSCR

| Field | Value |
|---|---|
| ID | FIN009B-003 |
| Example | 1,35× |
| Source | copy M009-010 |
| Editable | No |

### FIN009B-004 — Sim.utilization

| Field | Value |
|---|---|
| ID | FIN009B-004 |
| Tên | Mức sử dụng hạn mức |
| Control Type | slider |
| Data Type | number |
| Source | modal local (`#cfo02-slider-util`) |
| Default Value | 72 |
| Validation | 40…98 |
| Editable | Yes |
| Required | Yes |
| Format | percent integer |
| Business Rule | onChange → recalc FIN009B-005…008 |
| Related Items | FIN009B-005, FIN009B-006, FIN009B-007, FIN009B-008 |

### FIN009B-005 — KPI room sim

| Field | Value |
|---|---|
| ID | FIN009B-005 |
| Tên | Dư địa mô phỏng |
| Control Type | kpi |
| Source | computed |
| Editable | No |

### FIN009B-006 — KPI DSCR sim

| Field | Value |
|---|---|
| ID | FIN009B-006 |
| Tên | DSCR mô phỏng |
| Control Type | kpi |
| Source | computed |
| Editable | No |

### FIN009B-007 — KPI headroom sim

| Field | Value |
|---|---|
| ID | FIN009B-007 |
| Tên | Headroom ước lượng |
| Default Value | 8% |
| Source | computed |
| Editable | No |

### FIN009B-008 — Impact table

| Field | Value |
|---|---|
| ID | FIN009B-008 |
| Tên | Trước / sau giả định |
| Control Type | grid |
| Columns | Chỉ số · Trước · Sau · Thay đổi |
| Source | computed |
| Editable | No |

### FIN009B-009 — Chart headroom series

| Field | Value |
|---|---|
| ID | FIN009B-009 |
| Control Type | chart |
| Source | ECharts `#ech-chart-cfo02-sim` |
| Editable | No |

### FIN009B-010 — Series table min headroom

| Field | Value |
|---|---|
| ID | FIN009B-010 |
| Control Type | grid |
| Columns | Kỳ · ICR · Nợ/EBITDA · DSCR · Min headroom · Δ |
| Example | 2025-Q4 14% → 2026-Q1 10% → 2026-Q2 8% → 2026-Q3F ≈6% |
| Source | demo + forecast row |
| Editable | No |

---

## Business Actions

### Open

Trigger: open-sim từ M009  
Input: snapshot Position/period  
Logic: clone → init slider 72 → first recalc → lock size  
Output: Ready  

### RecalcSim

Trigger: FIN009B-004 onChange  
Input: utilization  
Logic: update KPIs + impact + chart + forecast cells  
Output: updated FIN009B-005…010  
Error: ERR_SIM_CALC  

### Close

Trigger: Đóng/Esc  
Input: draft  
Logic: drop modal memory  
Output: M009 unchanged  

---

## Business Workflow

Open → Copy snapshot → Init slider → RecalcSim → Ready  
↓ (user)  
onChange slider → RecalcSim → update view  
↓  
Close → discard → return parent  

---

## Data Interaction

FIN009B-004  
↓  
FIN009B-005, FIN009B-006, FIN009B-007  
↓  
FIN009B-008  
↓  
FIN009B-009  
↓  
FIN009B-010 forecast cells  

- Timing: input/change  
- Condition: modal Ready  
- Rule: demo monotonic — utilization↑ ⇒ headroom↓ / DSCR↓  

### Modal → Main

| Trigger | Data | Chiều | Mapping | Refresh | Conflict | Rollback |
|---------|------|-------|---------|---------|----------|----------|
| Close | none | B→M009 | — | none | Nếu M009 DirtyTime: giữ DirtyTime; bỏ draft B | Draft B hủy |
| Commit (future) | {util, dscrSim, headSim} | B→M009 | map → optional L1 overlay flags | refresh Focus copy only | Chặn nếu DirtyTime | Giữ B open + ERR_CONFLICT |

---

## State Management

Closed · Opening · Ready · DirtySim · SizeLocked · Closing · Failed

DirtySim ⇒ KPI/Impact show updating values.

---

## Validation Rules

utilization ∈ [40,98] · impact numeric · chart host exists

---

## Error Messages

| Code | Message | Recovery |
|------|---------|----------|
| ERR_SIM_CALC | Không tính được mô phỏng | Reset slider |
| ERR_CONFLICT | Kỳ L1 đã đổi | Đóng/reopen |

---

## Business Rules

1. Sim không phê duyệt tín dụng.  
2. Không ghi sổ.  
3. Forecast row italic = illustrative.  
4. Independent từ M009-content.

---

## Data Source

Modal memory · snapshot · screen.js formulas · ECharts

---

## Events

onOpen · onInput slider · onClose · onResize(no refit)

---

## CRUD Matrix

| Item | C | R | U | D | Execute |
|------|---|---|---|---|---------|
| Snapshot | ✓ | ✓ | — | ✓ | — |
| Utilization | ✓ | ✓ | ✓ | ✓ | RecalcSim |
| Impact/Chart | — | ✓ | derived | — | — |

---

## Dependency Matrix

Open→Snapshot→Slider default→RecalcSim→KPI/Impact/Chart/Series  
Close→drop graph
