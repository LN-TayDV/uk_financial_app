# -*- coding: utf-8 -*-
import re

# APA-102: detailed wireframe -- add domain alignment notes
with open('.claude/screens/APA/102/a/SPEC.md', 'r', encoding='utf-8') as f:
    content = f.read()

# Find end of wireframe section (### 4.4 Slot Sheet)
idx = content.index('### 4.4 Slot Sheet')
notes = """
### Domain Alignment Notes (\xa7 4.3 --> domain/design.md)
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| freshMaxDays | DataFreshness.FRESH threshold | Số ngày làm việc <= threshold = FRESH per domain \xa74 |
| warningMaxDays | DataFreshness.WARNING threshold | > FRESH threshold but <= WARNING = WARNING |
| staleMaxDays | DataFreshness.STALE threshold | > WARNING = STALE; FAILED on generation error |
| Aging buckets | AgingBucketStandard enum | Read-only catalog -- not editable per BR-102-09/10 |
| CURRENT bucket: Tối đa = 0 | BR-102-11 | CURRENT = days past due <= 0 (not overdue) |
| PD90P: Tối thiểu = 91 | BR-102-11 | PD90P = days past due >= 91 |
| defaultCreditLimit | CreditLimit.amount | Must be > 0 per BR-102-14 |
| defaultPaymentDays | PaymentTerms.days | Must be in [1, 365] per BR-102-15 |
| emailOnBreach | AlertConfig.emailOnStaleBreach | Sends email when stale threshold breached |
| recipients validation | BR-102-12 | At least 1 valid email required when email enabled |

### \xa7 4.3 --> \xa7 5 field mapping:
| \xa7 4.3 Zone | \xa7 5 Field | Domain Source |
|---|---|---|
| freshMaxDays | staleThresholds.freshMaxDays | APARSettings.freshMaxDays |
| warningMaxDays | staleThresholds.warningMaxDays | APARSettings.warningMaxDays |
| staleMaxDays | staleThresholds.staleMaxDays | APARSettings.staleMaxDays |
| agingBucketsTable | agingBuckets[] | AgingBucketStandard (readonly) |
| defaultCreditLimit | defaultCreditLimit | APARSettings.defaultCreditLimit |
| defaultPaymentDays | defaultPaymentDays | APARSettings.defaultPaymentDays |
| emailOnBreach | emailAlertEnabled | APARSettings.emailOnStaleBreach |
| recipients | alertRecipients[] | APARSettings.alertRecipients |

"""

content = content[:idx] + notes + content[idx:]
with open('.claude/screens/APA/102/a/SPEC.md', 'w', encoding='utf-8') as f:
    f.write(content)
print("APA-102 domain notes DONE")

# PFL-001: detailed wireframe -- add domain alignment notes
with open('.claude/screens/PFL/001/a/SPEC.md', 'r', encoding='utf-8') as f:
    content = f.read()

idx = content.index('## 5. Trường & control')
notes = """
### Domain Alignment Notes (\xa7 4.3 --> domain/design.md)
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| KPI: Tong gia tri (NAV) | PortfolioAggregate.totalValue | NAV = sum(qty x price) per holding -- BC-14 |
| KPI: Tong lai/lo (P&L) | PortfolioAggregate.totalGainLoss | Unrealized = NAV - CostBasis -- BC-14 |
| KPI: So danh muc | PortfolioAggregate.portfolioCount | Count of active portfolios |
| KPI: Lenh choi | pendingOrderCount | ORD domain -- pending order count |
| Table: Name | PortfolioSummary.name | Portfolio entity name |
| Table: Gia tri (NAV) | PortfolioSummary.totalValue | NAV of single portfolio |
| Table: Lai/Lo | PortfolioSummary.gainLoss | Unrealized P&L per portfolio |
| Table: % | gainLossPercent | (NAV - CostBasis) / CostBasis x 100 |
| Table: Trang thai | PortfolioSummary.status | ACTIVE / ARCHIVED / PENDING |
| statusFilter | PortfolioFilters.status | Filter by status enum |
| currencyFilter | PortfolioFilters.currency | Filter by currency |
| [PRI + Tao moi] | UC-PFL-001 | Create new portfolio -> PFL-002b modal |
| [Xem] -> PFL-002 | UC-PFL-002 | Portfolio detail navigation |
| [Sua] -> PFL-002b (mode=EDIT) | UC-PFL-003 | Portfolio edit |

### \xa7 4.3 --> \xa7 5 field mapping:
| \xa7 4.3 Zone | \xa7 5 Field | Domain Source |
|---|---|---|
| Tong gia tri (NAV) | totalValue | PortfolioAggregateDTO.totalValue |
| Tong lai/lo (P&L) | totalGainLoss | PortfolioAggregateDTO.totalGainLoss |
| So danh muc | portfolioCount | PortfolioAggregateDTO.portfolioCount |
| Lenh choi | pendingOrderCount | PortfolioAggregateDTO.pendingOrderCount |
| Table rows | portfolios[] | PortfolioSummaryDTO[] |
| Name column | portfolios[].name | PortfolioSummaryDTO.name |
| NAV column | portfolios[].totalValue | PortfolioSummaryDTO.totalValue |
| Lai/Lo column | portfolios[].gainLoss | PortfolioSummaryDTO.gainLoss |
| % column | portfolios[].gainLossPercent | PortfolioSummaryDTO.gainLossPercent |
| Status column | portfolios[].status | PortfolioSummaryDTO.status |

"""

content = content[:idx] + notes + content[idx:]
with open('.claude/screens/PFL/001/a/SPEC.md', 'w', encoding='utf-8') as f:
    f.write(content)
print("PFL-001 domain notes DONE")

# ANL-001: detailed wireframe -- add domain alignment notes
with open('.claude/screens/ANL/001/a/SPEC.md', 'r', encoding='utf-8') as f:
    content = f.read()

idx = content.index('## 5. Trường & control')
notes = """
### Domain Alignment Notes (\xa7 4.3 --> domain/design.md)
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| KPI: Alpha | Alpha = Rp - (Rf + Beta x ERP) | fn-formula.md \xa71 -- excess return vs CAPM |
| KPI: Beta | Beta = Cov(Rp,Rm) / Var(Rm) | fn-formula.md \xa71 -- portfolio vs market sensitivity |
| KPI: Total Return | totalReturn | cumulative return from inception to asOf |
| KPI: YTD | ytdReturn | year-to-date return (Jan 1 to asOf) |
| Tab1: Performance chart | Portfolio vs Benchmark line | Normalized value over time (base=100) |
| Holdings Table: Qty | Holding.quantity | Number of shares held |
| Holdings Table: Avg Cost | Holding.averageCost | Weighted average cost basis |
| Holdings Table: MkValue | Holding.marketValue | qty x current price |
| Holdings Table: Weight | Holding.weightPct | marketValue / portfolio total NAV x 100 |
| Holdings Table: Gain/Loss | UnrealizedGain = MkValue - Cost | qty x (currentPrice - avgCost) |
| Tab2: Allocation pie/bar | Portfolio allocation by sector/asset/security | vs target allocation (for rebalance) |
| Tab3: Risk metrics grid | Volatility, VaR, Sharpe, Sortino, MaxDD, Beta, etc | fn-formula.md \xa76 risk metrics |
| Tab3: VaR 95% | VaR_95 = percentile(returns, 5%) | Portfolio value at risk at 95% confidence |
| Tab3: Sharpe ratio | Sharpe = (Rp - Rf) / StdDev(Rp) | risk-adjusted return per unit risk |
| Tab3: Max Drawdown | Max Drawdown = max(peak - trough) / peak | worst peak-to-trough decline |
| Tab3: CVaR 95% | CVaR = E[Loss | Loss > VaR] | Expected shortfall beyond VaR |
| Tab4: Rebalance CTA | Max drift + trades needed | drives navigation to ANL-002 |
| RebalanceBtn -> ANL-002 | drift analysis | ANL-002 consumes ANL-001 holdings snapshot |

### \xa7 4.3 --> \xa7 5 field mapping:
| \xa7 4.3 Zone | \xa7 5 Field | Domain Source |
|---|---|---|
| Alpha | alpha | PortfolioMetrics.alpha |
| Beta | beta | PortfolioMetrics.beta |
| Total Return | totalReturn | PortfolioMetrics.totalReturn |
| YTD | ytdReturn | PortfolioMetrics.ytdReturn |
| Holdings Qty | holdings[].quantity | Holding.quantity |
| Holdings Avg Cost | holdings[].averageCost | Holding.averageCost |
| Holdings MkValue | holdings[].marketValue | Holding.marketValue |
| Holdings Weight | holdings[].weightPct | Holding.weightPct |
| Holdings Gain/Loss | holdings[].unrealizedGain | Holding.marketValue - CostBasis |
| Volatility | volatility | PortfolioMetrics.volatility |
| VaR 95% | var95 | PortfolioMetrics.var95 |
| Sharpe ratio | sharpeRatio | PortfolioMetrics.sharpeRatio |
| Sortino | sortinoRatio | PortfolioMetrics.sortinoRatio |
| Max DD | maxDrawdown | PortfolioMetrics.maxDrawdown |
| CVaR 95% | cvar95 | PortfolioMetrics.cvar95 |
| Tracking Error | trackingError | PortfolioMetrics.trackingError |
| Rebalance drift | maxDrift | RebalanceSummary.maxDrift |
| Rebalance trades | tradesNeeded | RebalanceSummary.tradesNeeded |

"""

content = content[:idx] + notes + content[idx:]
with open('.claude/screens/ANL/001/a/SPEC.md', 'w', encoding='utf-8') as f:
    f.write(content)
print("ANL-001 domain notes DONE")

# FRM-001: add domain alignment notes
with open('.claude/screens/FRM/001/a/SPEC.md', 'r', encoding='utf-8') as f:
    content = f.read()

idx = content.index('## 5. Trường & control')
notes = """
### Domain Alignment Notes (\xa7 4.3 --> domain/design.md)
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

### \xa7 4.3 --> \xa7 5 field mapping:
| \xa7 4.3 Zone | \xa7 5 Field | Domain Source |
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
print("All 4 screens domain notes DONE")
