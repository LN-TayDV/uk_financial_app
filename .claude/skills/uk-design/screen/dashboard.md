# Dashboard · KPI · metric card · table‖chart

> Nguồn: `/fn-main` + `LAW.md` MUST + `constitution/07-charts`. Canonical rule: [`../RULES.md`](../RULES.md) §2, §3.

---

## 1. Layout desk (bắt buộc)

```text
Criteria B1
  → (nếu có) hàng card
  → content (KPI/B2 · MD · table‖chart)
  → #actions
```

| Hạng mục | Giá trị |
|----------|---------|
| Page width (analysis) | **`max-width: 1400`** — không 2400 |
| Page width (fleet grid rộng) | `2400` — **chỉ** màn grid-list/blotter rộng |
| Card row | 1 hàng ngang · mỗi card = `1/4 calc((100% - 3*gap) / 4)` **kể cả khi chỉ 1 card** |
| ≥5 card | `overflow-x: auto` |
| Pair table‖chart | **luôn 2 pane cùng lúc** — cấm toggle XOR |
| Chart height | = chiều cao bảng viewport khi user/màn đã chốt (APAR-002 DPO) |

**Cấm:** full-width card · stack dọc · stretch cạnh KPI.

---

## 2. B1 — criteria (label trên control)

- Label **trên** control
- **1** chrome box (`border` + `radius` + `padding: var(--uk-app-gap)`)
- `width: fit-content`
- Gap theo `LAW.md` §Gap; `gap: 4px` **chỉ** trong `.uk-app-field`
- Dính = thiếu gap, **không** clamp 9–12rem

---

## 3. B2 — card / value cell

- Label **trái**, control **phải**
- Editor/help/unit bọc `.uk-app-value-cell`
- Host `nts-*` = `display:contents`
- Help: không first-child của value-cell; không trong `.nts-input`. Concept → cạnh label. Value → sau box. `position="right center"` = popup
- Gap `--uk-app-gap` giữa sibling B2 / criteria

---

## 4. Metric card (compact)

| ID | Rule |
|----|------|
| Card height | Compact: padding ~6–10px. **Không** `min-height ≥ 56/72` |
| Nội dung | label + value **chỉ** — **không** delta rỗng |
| Component | `AppMetricCard` + `.app-metric-card` trong `app-layout-patterns.scss` |
| Layout | `app-metric-strip-layout` — **không** dùng meta-row cho decision KPI |
| Nowrap | label/value khi còn chỗ |
| Cấm | `meta-row` cho decision KPI · label dài wrap cắt nghĩa |

> **Cấm** metric card cao — đây là tín hiệu audit của `/fn-audit` (symptom "Tall KPI" `min-height: 56|72px`).

---

## 5. KPI wall — cấm

| ID | Rule | Cấp |
|----|------|-----|
| KPI-001 | ≤3 decision KPI trên một fold | M |
| | Mỗi KPI phải có period + so sánh + ý nghĩa quyết định | M |
| | Có SIMP-003 justification, không phải "vì có dữ liệu" | M |

**Cấm:** 2 metric strip trên một màn (`R-chrome`).
**Ngoại lệ duy nhất:** ADR-FE-06 HOME dual-strip (có tài liệu).

---

## 6. Chart

| ID | Rule |
|----|------|
| CHART-001 (M) | Trước chart: **QUESTION · INSIGHT · ACTION** |
| CHART-002 (M) | Một chart chính = một câu hỏi mỗi fold |
| CHART-003 (R) | trend→line · compare→bar · rank→sorted bar · composition→cẩn thận · detail→table |
| CHART-SCALE-001 (M) | **Cấm** pie/donut/gauge cho composition N lớn → Top-N + "Khác" hoặc bảng xếp hạng |
| CHART-004 (M) | **Cấm** chart trang trí |

**Cấm:** `min-height: 320` mặc định (trừ khi màn hoặc `LAW.md` nói khác).
Chart phải ôm nội dung (`fit-content`) — **không** full-bleed trừ khi BA ghi.

---

## 7. Tabs trên màn analysis

- **Dọc** cho DATA-002/003
- **Giữ ngang** cho CFO-003, CFO-006
- **Cấm** nested tabs
- Parent `.tabs-content` `overflow: hidden` nếu TGrid tự scroll

---

## 8. Encoding

- **Cấm** broken quote / `—` / mojibake làm Vite 500 (đã gặp ở APAR/CFO)
- Verify build sau mọi thay đổi template

---

## 9. Priority khi fix fleet

```text
apar/001–003  →  cfo/001–011  →  cf/001–003  →  các Main còn lại
```

CF-004 có thể giữ hẹp hơn.

---

## 10. Checklist trước khi PASS

- [ ] Page `max-width` đúng loại màn (1400 analysis)
- [ ] Không còn `max-width: 2400` trên analysis desk
- [ ] Criteria B1 đúng chrome/gap
- [ ] Card row ngang, `1/4` cả khi 1 card
- [ ] Metric card compact, label + value, không delta rỗng
- [ ] ≤3 decision KPI, mỗi cái có period + so sánh
- [ ] Không 2 metric strip
- [ ] Không >1 chart cùng fold không switch
- [ ] Pair table‖chart 2 pane cùng lúc, không XOR
- [ ] Chart không `min-height: 320` cứng
- [ ] Không nested tabs
- [ ] Encoding sạch, build OK
