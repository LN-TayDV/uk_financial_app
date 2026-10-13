# -*- coding: utf-8 -*-
import re

# ANL-001: uses "## \xa75. Fields & Controls"
with open('.claude/screens/ANL/001/a/SPEC.md', 'r', encoding='utf-8') as f:
    content = f.read()

# Try both patterns
for pat in ['## \xa75. Fields', '## §5.', '## §5. Fields']:
    try:
        idx = content.index(pat)
        break
    except ValueError:
        continue

notes = """
### Domain Alignment Notes (\xa7 4.3 --> domain/design.md):
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| KPI: Alpha | Alpha = Rp - (Rf + Beta x ERP) | fn-formula.md \xa71 -- excess return vs CAPM benchmark |
| KPI: Beta | Beta = Cov(Rp,Rm) / Var(Rm) | fn-formula.md \xa71 -- portfolio vs market sensitivity |
| KPI: Total Return | totalReturn | cumulative return from inception to asOf date |
| KPI: YTD | ytdReturn | year-to-date return (Jan 1 to asOf) |
| Holdings Table: Qty | Holding.quantity | Number of shares held |
| Holdings Table: Weight % | Holding.weightPct | marketValue / portfolio total NAV x 100 |
| Holdings Table: Value | Holding.marketValue | qty x current price |
| Holdings Table: Gain/Loss | UnrealizedGain = MkValue - CostBasis | qty x (currentPrice - avgCost) |
| Tab2 Allocation: Current % vs Target % | AllocationComparison | current vs target allocation by sector/security |
| Tab2 Allocation: Drift % | drift = actual_pct - target_pct | per BR-1 (same formula as ANL-002 rebalance) |
| Tab3 Risk: Volatility | Volatility = StdDev(returns) | annualized standard deviation of returns |
| Tab3 Risk: VaR 95% | VaR_95 | Portfolio value at risk at 95% confidence (1-tailed) |
| Tab3 Risk: Sharpe ratio | Sharpe = (Rp - Rf) / StdDev(Rp) | risk-adjusted return per unit risk |
| Tab3 Risk: Sortino ratio | Sortino = (Rp - Rf) / DownsideStdDev | downside risk-adjusted return |
| Tab3 Risk: Max Drawdown | Max Drawdown | worst peak-to-trough decline |
| Tab3 Risk: CVaR 95% | CVaR = E[Loss \| Loss > VaR] | Expected shortfall beyond VaR (tail risk) |
| Tab3 Risk: Tracking Error | Tracking Error = StdDev(Rp - Rb) | active return volatility vs benchmark |
| Tab3 Risk: Info Ratio | IR = Alpha / Tracking Error | skill measure per unit of active risk |
| Tab4 Rebalance: Total drift | max(\|drift\|) across sectors | drives rebalance action |
| Tab4 Rebalance: Positions exceed threshold | count(sectors where \|drift\| > threshold) | drives rebalance action |
| RebalanceBtn -> ANL-002 | RebalanceAnalysis snapshot | ANL-002 consumes ANL-001 holdings + target model |

### \xa7 4.3 --> \xa75 field mapping:
| \xa7 4.3 Zone | \xa75 Field | Domain Source |
|---|---|---|
| Alpha | alpha | PortfolioMetrics.alpha |
| Beta | beta | PortfolioMetrics.beta |
| Total Return | totalReturn | PortfolioMetrics.totalReturn |
| YTD | ytdReturn | PortfolioMetrics.ytdReturn |
| Holdings: Qty | holdings[].quantity | Holding.quantity |
| Holdings: Weight % | holdings[].weightPct | Holding.weightPct |
| Holdings: Value | holdings[].marketValue | Holding.marketValue |
| Holdings: Gain/Loss | holdings[].unrealizedGain | Holding.marketValue - CostBasis |
| Allocation: Current % | allocations[].currentPct | AllocationComparison.currentPct |
| Allocation: Target % | allocations[].targetPct | AllocationComparison.targetPct |
| Allocation: Drift | allocations[].drift | AllocationComparison.drift = actual - target |
| Volatility | volatility | PortfolioMetrics.volatility |
| VaR 95% | var95 | PortfolioMetrics.var95 |
| Sharpe | sharpeRatio | PortfolioMetrics.sharpeRatio |
| Sortino | sortinoRatio | PortfolioMetrics.sortinoRatio |
| Max DD | maxDrawdown | PortfolioMetrics.maxDrawdown |
| CVaR 95% | cvar95 | PortfolioMetrics.cvar95 |
| Tracking Error | trackingError | PortfolioMetrics.trackingError |
| Rebalance drift | maxDrift | max(\|drift\|) across sectors |
| Rebalance count | tradesNeeded | count(\|drift\| > threshold) |

"""

content = content[:idx] + notes + content[idx:]
with open('.claude/screens/ANL/001/a/SPEC.md', 'w', encoding='utf-8') as f:
    f.write(content)
print("ANL-001 domain notes DONE")

# FRM-001: uses "## 5. Truong & control" (no section sign)
with open('.claude/screens/FRM/001/a/SPEC.md', 'r', encoding='utf-8') as f:
    content = f.read()

idx = content.index('## 5. Truong')
notes = """
### Domain Alignment Notes (\xa7 4.3 --> domain/design.md):
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| Tab filter: Danh muc/BCTC/Rui ro... | FormulaQuery.theLoai | 5 formula groups per Ross taxonomy |
| Search box | FormulaQuery.q | Search by formula name or #ID |
| Status filter | FormulaQuery.status | ACTIVE / DRAFT / DEPRECATED |
| Grid: Ma cong thuc (#) | Formula.id | e.g., #30 = ROE, #45 = D/E |
| Grid: Ten cong thuc | Formula.name | Vietnamese name from formula catalog |
| Grid: Nhom | Formula.group | Ross group classification |
| Grid: Trang thai | Formula.status | Hoat dong = ACTIVE; Dong bang = DEPRECATED |
| Grid: Phien ban | Formula.version | Version string, e.g., v1.0 |
| Detail panel: Bieu thuc | Formula.expression | LaTeX expression per fn-formula.md |
| Detail panel: Bien dau vao | Formula.variables | List of required input variables |
| Detail panel: Vi du so | Formula.testCase | Example numeric evaluation |
| Row [Tinh] button | POST /formulas/{id}/evaluate | Real-time formula execution |
| Row [Xem] button | GET /formulas/{id} | Load detail into panel |
| [Xem lich trinh] button | GET /formulas/{id}/dependency-graph | Show formula dependency tree |
| [Nhan ban] -> FRM-002 | UC-FRM-003 | Clone formula to new FRM-002 editor |
| [Dong bang] | UC-FRM-004 | Set formula status = DEPRECATED |
| Formula catalog SSOT | fn-formula.md #1-521 | Python FormulaCatalog is the SSOT |

### \xa7 4.3 --> \xa75 field mapping:
| \xa7 4.3 Zone | \xa75 Field | Domain Source |
|---|---|---|
| Group tabs | FormulaQuery.theLoai | FormulaCatalogDTO group filter |
| Search | FormulaQuery.q | FormulaQuery.q (name or #ID) |
| Status filter | FormulaQuery.status | FormulaQuery.status (ACTIVE/DRAFT/DEPRECATED) |
| Grid rows | formulas[] | FormulaCatalogDTO.formulas[] |
| Ma cong thuc | formula.id | FormulaDTO.id (e.g., #30) |
| Ten cong thuc | formula.name | FormulaDTO.name |
| Nhom | formula.group | FormulaDTO.group |
| Trang thai | formula.status | FormulaDTO.status |
| Phien ban | formula.version | FormulaDTO.version |
| Bieu thuc | formula.expression | FormulaDTO.expression (LaTeX) |
| Bien dau vao | formula.variables | FormulaDTO.variables[] |
| Vi du so | formula.testCase | FormulaDTO.testCase |

"""

content = content[:idx] + notes + content[idx:]
with open('.claude/screens/FRM/001/a/SPEC.md', 'w', encoding='utf-8') as f:
    f.write(content)
print("FRM-001 domain notes DONE")
print("All done")
