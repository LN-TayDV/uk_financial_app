# -*- coding: utf-8 -*-
with open('.claude/screens/TSX/001/a/SPEC.md', 'r', encoding='utf-8') as f:
    content = f.read()

idx = content.index('### 4.3 ASCII wireframe')
rest = content[idx+3:]
next_idx = rest.index('### 4.4 Slot Sheet')

old_section = content[idx:idx+3+next_idx]

new_section = """### 4.3 ASCII wireframe (SDL glyphs)

```
FULL SCREEN (SDL-B / T2 -- multi-period analysis workspace, D1 density)
Domain grain: MatrixQuery (metric × period matrix, one value per cell)
BC: Analytics (BC-5/BC-6) -- Time Series Multi-Period Workspace
VPs: MetricRow, SeriesData, PeriodId, Grain, KPIHeadline, DeltaQoQ, DeltaYoY, CAGR
Time spine: DAT.Period (TSX-102) -- grain (M/Q/Y) + from/to bounds

Z-CMD:
  Grain: (o) Thang (●) Quy (o) Nam          (radio, Q default)
  Dai: [2023-Q1] -> [2026-Q2]                (period spine, from TSX-102)
  Mode: [RANGE ▼]                            (RANGE | SINGLE | COMPARE_2)
  Metric: [ROE #CT30 ▼]  [+ Them series]    (max 8 series per BR-TSX-001)
  Scenario: [Actual ▼]                       (Actual | Budget | Forecast)
  Chi CERT: [☑]                              (Only certified periods)

  [Xuat Excel]  [Mo Explain]  [Luu view]  [Gui sang CFO-01]
  Luu view = [SEC] -- save current metric/grain/range config
  Gui sang CFO-01 = [NAV] -- deep-link to CFN-001 with same dải + metric

Z-SUB: KPI tom tat strip
  Ky cuoi    Delta QoQ    Delta YoY    CAGR dai
  15.1%       +0.8%        +2.3%      12.5%
  Ky cuoi = metric value at DenKy (latest selected period)
  Delta QoQ = (current - prev) / |prev| per BC-5 Performance KPIs
  Delta YoY = (current - py_same_period) / |py_same_period| per BC-5 Performance KPIs
  CAGR = (end_value / start_value)^(1/n) - 1, requires n >= 3 periods
  TTM (Trailing 12 Months) shown when grain = M -- sum of last 12 months

Z-WORK:
  TABLE + CHART side by side (Z-WORK split layout)
  ┌─ TABLE (cot = tung ky) ─────────┬─ CHART (line/area da series) ─────────┐
  │                                     │                                                │
  │ Chi tieu │ Q1/23 │ ... │ Q2/26  │   [ROE]   [DSO]   [Quick Ratio]          │
  │ ROE       │ 12.3%  │ ... │ 15.1%  │   ████     ████       ████            │
  │ DSO       │  45 ng │ ... │  38 ng │   ----     ----        ----            │
  │ QR         │   1.2  │ ... │   1.4  │   [brush selection area]              │
  │                                    │                                                │
  │   [BRUSH: kéo chọn để lọc bảng]  │   X-axis: periods  Y-axis: metric values │
  └─────────────────────────────────────┴────────────────────────────────────────┘
  Table: rows=metrics, cols=periods (matching time spine from TSX-102)
  Brush on chart = filter table to selected period range (drag to select)
  Delta columns: Delta QoQ and Delta YoY shown per row
  Chart: line/area, max 8 series, matching table range

  Brush interaction:
  Drag brush on chart -> update table columns to selected subrange
  Double-click brush -> reset to full range
  Click column header in table -> scroll chart to that period

  Null/missing period: "--" in table cell, gap in chart line
  Positive delta: green text; Negative delta: red text

  CERT badge: [●] = certified period, [⏳] = draft, [--] = no data
  Chi CERT filter: when enabled, hide rows/cols without certified data
```

### Domain alignment notes (\xa7 4.3 --> domain/design.md):
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| Grain selector (Q/M/Y) | Grain | Time resolution; Q = quarters, M = months, Y = years |
| Dai: from/to period | PeriodId range | Bounds from time spine (TSX-102); from <= to; from > to invalid |
| Metric selector | kpiCode | KPI metric code (e.g., ROE #CT30); max 8 series per BR-TSX-001 |
| Scenario: Actual/Budget/Forecast | Scenario enum | Data scenario for what-if analysis |
| Chi CERT toggle | MatrixQuery.certifiedOnly | GOV-001 KPI freeze -- only show certified period data |
| Ky cuoi (15.1%) | KPI value at DenKy | Metric value at latest selected period |
| Delta QoQ | DeltaQoQ | (current - previous) / |previous| -- QoQ % change |
| Delta YoY | DeltaYoY | (current - prior_year_same_period) / |prior| -- YoY % change |
| CAGR | CAGR | (end/start)^(1/n) - 1 -- requires n >= 3 periods |
| TTM | TTM | Sum of last 12 months -- grain M only per BC-3 Time Spine |
| Table: rows x cols | MatrixRowDTO.values[] | One value per metric x period cell |
| Brush selection | BrushRangeSelected event | Drag -> filter table cols to selected subrange |
| Null cell (--) | BC-3 Time Spine | Period not in spine -> "--" in table; gap in chart |
| CERT badge [●] | GOV-001 | Certified period from KPI freeze status |
| Luu view | AnalysisWorkspaceConfig | Save current metric/grain/range/scenario as named view |
| Gui sang CFO-01 | Deep-link | cùng dải kỳ + cùng metric -> CFN-001 |

### \xa7 4.3 --> \xa7 5 field mapping:
| \xa7 4.3 Zone | \xa7 5 Field | Domain Source |
|---|---|---|
| Grain selector | Grain | MatrixQuery.grain (Q/M/Y) |
| Dai from/to | TuKy / DenKy | MatrixQuery.from / to |
| Metric selector | metrics[] | MatrixQuery.metrics (kpiCode array) |
| Scenario | scenario | MatrixQuery.scenario (Actual/Budget/Forecast) |
| Chi CERT | certifiedOnly | MatrixQuery.certifiedOnly |
| Ky cuoi KPI | KPI value at to period | MatrixRowDTO.values[last] |
| Delta QoQ | deltaQoQ | MatrixDTO.deltaQoQ[][] |
| Delta YoY | deltaYoY | MatrixDTO.deltaYoY[][] |
| CAGR | cagr | MatrixDTO.cagr[] |
| TTM | TTM | sum(last 12 months), grain M only |
| Table | MatrixDTO.rows[] | MatrixRowDTO.values[] per metric x period |
| Chart | SeriesDTO.values[] | series_id: metric code; same range as table |
| Brush | BrushRangeSelected | drag -> filter table columns |

"""

new_content = content[:idx] + new_section + content[idx+3+next_idx:]
with open('.claude/screens/TSX/001/a/SPEC.md', 'w', encoding='utf-8') as f:
    f.write(new_content)
print("TSX-001 \xa7 4.3 expanded + domain notes DONE")
