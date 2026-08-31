# FIRDE — D1 Đủ tiền không? / Liquidity explain (DG-A)

- Date: 2026-07-25  
- Engine: **FIRDE**  
- Decision ID: **D1** / **DG-A**  
- Cycle #: **1**  
- Quality gate: **FAIL** (min **5** &lt; 9; no spa)  

## Bind

| Field | Value |
|-------|--------|
| Decision | *Có đủ tiền tới tuần/tháng nào? Vì sao thủng (W+n)? Bù bằng nguồn nào — **không** giả định vay dễ khi G0/D3 cấm?* |
| Owner | CFO / Chủ DN |
| Fear | Bất ngờ thủng quỹ; “vay thêm” khi room/policy siết; không biết driver |
| Frequency | Weekly 13w + daily when red |

## 0. Purpose

**DG-A giải thích chuỗi nhân quả tới lỗ hổng thanh khoản và xếp hạng nguồn bù có ràng buộc chính sách — không phải chỉ plot số dư tiền.**

## 1. Knowledge

| Source | Learn | VN |
|--------|-------|-----|
| 13-week cash model (FP&A standard) | Driver waterfall to gap | Keep; add G0 gate on drawdown |
| Cash waterfall / Sankey | Composition of in/out | Prefer **waterfall + ladder** over heavy Sankey v0 |
| Liquidity ladder | Timing of obligations | Map AP schedule + loan interest |
| Bloomberg treasury | Markets & FX | SME: bank balances + AR/AP ops |
| D3/D4 FIRDE | forbid easy drawdown; facility blocked | **Must remove “rút HM” from top actions when blocked** |

## 2. Decision engine

| Q | A |
|---|---|
| Decision | Which week gaps; which cover source; what to cut |
| Data | Bank cash G5, AR collect plan, AP schedule, debt service, Plan G6, D3/D4 flags |
| Uncertainty | AR collect rate; approval of HM |
| Recs | Ordered cover list with eligibility |
| Actions | Call top KH; stretch DPO; cut opex; **defer** drawdown if policy block |

## 3. Approaches

| Approach | Keep? |
|----------|-------|
| A Balance line only (CF-01 partial) | Entry |
| **B Explain Graph** causal chain → gap → ranked covers | **Chosen** |
| C Monte Carlo liquidity VaR | Defer (model risk) |
| D Single “days cash” gauge | Reject as sole |

## 4. Causal explain model

```
OpeningCash
  + AR_collections(week)
  + Other_in
  − AP_payments
  − Payroll
  − Debt_service
  − Capex_scheduled
  − Tax
= ClosingCash
Gap if Closing < minBuffer
```

Each negative driver on gap week gets `contributionVnd` + `evidenceId`.

**Cover ranking (eligible only):**

1. Accelerate AR (top debtors)  
2. Delay AP (non-critical)  
3. Cut discretionary opex  
4. Defer CAPEX (link D5)  
5. Draw facility — **only if** NOT `forbid_easy_drawdown` AND facility not `blocked_by_policy` AND G5 limit confirmed  

## 5. Visualization

| Question | Viz |
|----------|-----|
| When do we break? | **Liquidity ladder** / 13w bar (red first gap) |
| Why W+3? | **Waterfall** drivers that week |
| What to do? | Ranked action list (not pie) |
| Reject | Gauge “health 72” without drivers |

Layout: F-pattern — gap headline → waterfall → covers → deep links.

## 6. Quality C1

| Axis | Score |
|------|------:|
| Financial correctness | 7 |
| Decision support | 7 |
| Research depth | 7 |
| Knowledge integration | 8 |
| Visualization | 6 |
| UX | 5 |
| IA | 7 |
| AI | 5 |
| Vietnam adaptation | 8 |
| Innovation | 7 |
| Scalability | 6 |
| Maintainability | 6 |
| Explainability | 8 |
| Evidence | 6 |
| **min** | **5** |

## 7. Artifacts

- [`d1-seed/liquidity-explain.schema.json`](./d1-seed/liquidity-explain.schema.json)  
- [`d1-seed/seed-gap-w3-abc.json`](./d1-seed/seed-gap-w3-abc.json)  
- [`d1-seed/wireframe-explain.md`](./d1-seed/wireframe-explain.md)  

**No spa** until min≥9 + field. Cycle 2: bind live numbers from CF-01 mock periods.
