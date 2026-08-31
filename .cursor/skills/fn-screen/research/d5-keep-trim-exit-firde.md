# FIRDE — D5 Keep / Trim / Exit (DG-E)

- Date: 2026-07-25  
- Engine: **FIRDE**  
- Decision ID: **D5** / **DG-E**  
- Cycle #: **1**  
- Quality gate: **FAIL** (min **5** &lt; 9; no spa)  

## Bind

| Field | Value |
|-------|--------|
| Decision | *Khách hàng / dự án / dòng vốn nào Keep, Trim, Exit hoặc Hoãn — dưới ràng buộc thanh khoản, tập trung, và shock chính sách?* |
| Owner | Chủ DN + CFO (primary); NĐT secondary |
| Fear | Nuôi KH xấu vì doanh thu; CAPEX pet project; bỏ lỡ cắt khi G0 siết ngành |
| Frequency | Quarterly portfolio + event (G0, covenant, AR spike) |

## 0. Purpose

**DG-E biến danh mục KH/dự án thành quyết định vốn rõ ràng (Keep/Trim/Exit/Defer) có bằng chứng LN–rủi ro–tiền–CS — không phải dashboard “top customers”.**

## 1. Knowledge

| Source | Learn | VN adapt |
|--------|-------|----------|
| Umbrex / SK capital allocation | Scorecard + divestiture triggers + heat map | Axes must include **policy stance** + cash, not only IRR |
| Customer concentration research | Revenue≠cash; model shock on receipts | AR aging + top-KH CIC optional |
| PE exit readiness | Concentration kills valuation | SME: Exit KH ≠ sell company — means **stop selling / collect / cut limit** |
| Bloomberg portfolio | Holdings optimize | Wrong unit — we optimize **customers & projects** |
| D3/D4 FIRDE | Policy + facility constraints | KTE must inherit forbid-drawdown & facility block |

## 2. Decision engine

| Q | A |
|---|---|
| Decision | Keep / Trim / Exit / Defer per entity (Customer\|Project) |
| Data | Margin, AR days, concentration %, liquidity link, G0 exposure, facility status |
| Uncertainty | KH intent; policy lag; collateral |
| Recs | Ranked KTE board + because + next action |
| Actions | Cut credit limit KH; raise price; stop CAPEX; collect AR; Defer M&A |

## 3. Approaches

| Approach | Keep? |
|----------|-------|
| A Revenue top-N table (current-ish) | Entry only |
| **B KTE Matrix** (margin × risk × cash × policy) | **Chosen** |
| C Full PE portfolio optimizer | Reject overkill |
| D Single portfolio score | Reject |

## 4. KG delta

```
Enterprise ─has→ PortfolioEntity (Customer|Project)
PortfolioEntity ─has→ Economics {marginBand, arDays, cashReceiptShare}
PortfolioEntity ─exposedTo→ PolicyEvent
PortfolioEntity ─drains→ LiquidityGap (D1)
PortfolioEntity ─decision→ KteAction {Keep|Trim|Exit|Defer, because, confidence}
```

## 5. Visualization

| Question | Viz |
|----------|-----|
| Where is capital stuck? | **Scatter** margin vs risk (size = cash share) + KTE color |
| Who to cut first? | **Ranked table** + sparklines AR |
| Policy shock | Small chain chip on point |
| Reject | Pretty treemap without action |

## 6. Rules v0

| If | Then |
|----|------|
| cashShare ≥ 25% AND arDays worsening AND margin low | **Trim** or **Exit** |
| G0 risk_control on entity industry | Prefer **Trim/Defer** CAPEX |
| Facility blocked_by_policy AND entity needs WC | **Defer** growth; collect AR |
| High margin + low concentration + CERT | **Keep** |
| Insufficient data | **Defer** decision — no invent median |

## 7. Quality (C1)

| Axis | Score |
|------|------:|
| Financial correctness | 6 |
| Decision support | 7 |
| Research depth | 7 |
| Knowledge integration | 7 |
| Visualization quality | 6 |
| UX | 5 |
| IA | 7 |
| AI | 4 |
| Vietnam adaptation | 8 |
| Innovation | 7 |
| Scalability | 6 |
| Maintainability | 6 |
| Explainability | 7 |
| Evidence | 6 |
| **min** | **4** → after seed **5** |

## 8. Artifacts

- [`d5-seed/kte-matrix.schema.json`](./d5-seed/kte-matrix.schema.json)  
- [`d5-seed/seed-kte-abc.json`](./d5-seed/seed-kte-abc.json)  
- [`d5-seed/wireframe-kte.md`](./d5-seed/wireframe-kte.md)  

**No spa.** Cycle 2: surrogate CEO/CFO walkthrough; link R8 lamp.
