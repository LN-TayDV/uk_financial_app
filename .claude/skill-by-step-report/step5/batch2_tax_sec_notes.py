# -*- coding: utf-8 -*-

# ===== TAX-001: Tax Management Dashboard =====
with open('.claude/screens/TAX/001/a/SPEC.md', 'r', encoding='utf-8') as f:
    content = f.read()

idx = content.index('## 13. I18N Keys')
notes = """
### Domain Alignment Notes (§4.3 --> domain/design.md):
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| KPI: Thue phai nop | TaxLiabilityVO | Σ(proceeds) × 0.001 -- TNCN 0.1% on gross proceeds (TT 111/2013 Đieu 11.b.2) |
| KPI: Da thuc hien | realizedGains | Σ(realized capital gains) from closed tax lots |
| KPI: Chua thuc hien | unrealizedGains | Σ(unrealized gains) from open tax lots |
| KPI: Thue da nop | paidTax | From TaxPayment entity |
| Tax Lots tab | TaxLot aggregate root | FIFO lot closing per BR-TAX-005; sourced from PFL transactions |
| Lot: Wash? column | WashSale entity | Wash sale detected = disallowed loss per BR-TAX-002/003 |
| Wash Sales tab | WashSale aggregate | BUY within 61 days before/after SELL at loss; disallowed = loss × (replaced qty / sold qty) |
| Harvesting tab | HarvestingOpportunityVO | Unrealized loss positions with estimated tax benefit |
| [Thu hoach] button | UC-TAX-006 | Execute tax-loss harvesting -- replace sold security with similar one |
| Holding term: Ngan han / Dai han | HoldingTerm enum | < 12 months = SHORT_TERM; >= 12 months = LONG_TERM per BR-TAX-001/001b |
| Wash sale window | BR-TAX-002/008 | NOTE: domain inconsistency -- BR says 61 days; WashSale concept says 365 days |
| Lot closing order | BR-TAX-005 | FIFO unless specific lot ID specified |
| Offset ordering | BR-TAX-006 | Short-term losses offset short-term gains first; long-term offsets long-term |

### §4.3 --> §5 field mapping:
| §4.3 Zone | §5 Field | Domain Source |
|---|---|---|
| KPI: Thue phai nop | taxLiabilities | TaxSummaryDTO.taxLiabilities |
| KPI: Da thuc hien | realizedGains | TaxSummaryDTO.realizedGains |
| KPI: Chua thuc hien | unrealizedGains | TaxSummaryDTO.unrealizedGains |
| KPI: Thue da nop | paidTax | TaxSummaryDTO.paidTax |
| Tax Lots table | TaxLotDTO[] | TaxLot AR |
| Lot: Wash? | washStatus | WashSale.detected |
| Wash Sales table | WashSaleDTO[] | WashSale entity |
| Harvesting table | HarvestingOpportunityDTO[] | HarvestingOpportunityVO |

"""
content = content[:idx] + notes + content[idx:]
with open('.claude/screens/TAX/001/a/SPEC.md', 'w', encoding='utf-8') as f:
    f.write(content)
print("TAX-001 domain notes DONE")

# ===== TAX-002: Tax Report Generation =====
with open('.claude/screens/TAX/002/a/SPEC.md', 'r', encoding='utf-8') as f:
    content = f.read()

idx = content.index('## 13.')
notes = """
### Domain Alignment Notes (§4.3 --> domain/design.md):
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| Tong gia ban (totalGrossProceeds) | TaxReportVO.totalGrossProceeds | Σ(gia tri ban) -- gross proceeds per TT 111/2013 |
| Tong gia mua (totalCostBasis) | TaxReportVO.totalCostBasis | Σ(gia tri mua) -- cost basis |
| Thue TNCN | TaxLiabilityVO | Σ(proceeds) × 0.001 -- 0.1% on gross proceeds (NOT gains), TT 111/2013 Đieu 11.b.2 |
| Thue da nop | paidTax | From TaxPayment entity |
| Con phai nop | outstandingTax | taxLiability - paidTax |
| Lot holding term | HoldingTerm enum | SHORT_TERM < 12 months; LONG_TERM >= 12 months |
| Export PDF / Excel | TaxReport aggregate | Generate from closed tax lots for selected year |
| Wash sale disallowed | BR-TAX002A-04 | Losses on wash sale positions are disallowed |
| Scope: listed securities only | BR-TAX002A-02 | Only listed securities subject to TNCN |
| Scope: closed lots only | BR-TAX002A-03/07 | Only lots disposed in the selected year |

### §4.3 --> §5 field mapping:
| §4.3 Zone | §5 Field | Domain Source |
|---|---|---|
| Tong gia ban | totalGrossProceeds | TaxReportDTO.totalGrossProceeds |
| Tong gia mua | totalCostBasis | TaxReportDTO.totalCostBasis |
| Thue TNCN | taxLiability | TaxReportDTO.taxLiability = totalProceeds × 0.001 |
| Thue da nop | paidTax | TaxReportDTO.paidTax |
| Con phai nop | outstandingTax | TaxReportDTO.outstandingTax = taxLiability - paidTax |
| Lot: Ky han | holdingTerm | TaxLotSummaryDTO.holdingTerm |

"""
content = content[:idx] + notes + content[idx:]
with open('.claude/screens/TAX/002/a/SPEC.md', 'w', encoding='utf-8') as f:
    f.write(content)
print("TAX-002 domain notes DONE")

# ===== SEC-001: Security Search =====
with open('.claude/screens/SEC/001/a/SPEC.md', 'r', encoding='utf-8') as f:
    content = f.read()

idx = content.index('### 4.7 ALGO Mapping')
notes = """
### Domain Alignment Notes (§4.3 --> domain/design.md):
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| searchBox | SecurityFilters.query | Case-insensitive search by symbol or name (BR-SEC-008) |
| exchangeFilter | SecurityFilters.exchange | HOSE / HNX / UPCOM |
| sectorFilter | SecurityFilters.sector | Sector classification |
| assetClassFilter | SecurityFilters.assetClass | Stock / Bond / Fund / ETF |
| All/Watchlist scope | SecurityFilters.inWatchlist | Filter by watchlist membership |
| Price column | Security.currentPrice | Must be > 0 (BR-SEC-003) |
| Thay doi column | dayChangePercent | (currentPrice - previousClose) / previousClose × 100; color-coded +/- |
| KLGD column | Security.volume | Shares traded today |
| Watchlist toggle | Watchlist AR | Add/remove security from watchlist (BR-SEC-005: no duplicates) |
| Watchlist is source for SEC-003 | Watchlist AR | ORD, PFL, ANL, TAX domains consume security master data |
| Security uniqueness | BR-SEC-001 | Symbol unique within exchange |

### §4.3 --> §5 field mapping:
| §4.3 Zone | §5 Field | Domain Source |
|---|---|---|
| searchBox | SecurityFilters.query | SecurityDTO[] |
| exchangeFilter | SecurityFilters.exchange | SecurityDTO[] |
| sectorFilter | SecurityFilters.sector | SecurityDTO[] |
| Price | currentPrice | SecurityDTO.currentPrice (BC-6) |
| Thay doi | dayChangePercent | SecurityDTO.dayChangePercent (BC-6) |
| KLGD | volume | SecurityDTO.volume (BC-6) |

"""
content = content[:idx] + notes + content[idx:]
with open('.claude/screens/SEC/001/a/SPEC.md', 'w', encoding='utf-8') as f:
    f.write(content)
print("SEC-001 domain notes DONE")

# ===== SEC-002: Security Detail =====
with open('.claude/screens/SEC/002/a/SPEC.md', 'r', encoding='utf-8') as f:
    content = f.read()

idx = content.index('### 4.7 ALGO Mapping')
notes = """
### Domain Alignment Notes (§4.3 --> domain/design.md):
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| Price | PriceQuoteVO.currentPrice | Must be > 0 (BR-SEC002A-01) |
| Bid/Ask spread | QuoteVO.bid/ask | bid < ask enforced per BR-SEC002A-02 |
| Volume | OHLCVBarVO.volume | Today's trading volume |
| Market Cap | ValuationMetricsVO.marketCap | shares × price |
| P/E ratio | ValuationMetricsVO.peRatio | price / EPS per BC-6 |
| P/B ratio | ValuationMetricsVO.pbRatio | price / bookValue per BC-6 |
| P/S ratio | ValuationMetricsVO.psRatio | price / revenuePerShare per BC-6 |
| EV/EBITDA | ValuationMetricsVO.evEbitda | enterpriseValue / EBITDA per BC-6 |
| EPS | ValuationMetricsVO.eps | earningsPerShare per BC-6 |
| Dividend Yield | ValuationMetricsVO.dividendYield | dividend / price × 100 per BC-6 |
| Beta | SecurityStatisticsVO.beta | Cov(Rp,Rm)/Var(Rm) per BC-15 |
| 52W range | PriceQuoteVO.high52w / low52w | 52-week high/low |
| Watchlist toggle | SEC-003 Watchlist AR | Add/remove from watchlist |
| Corporate actions tab | CorporateActionVO | Dividend, stock split, rights issue, M&A, spin-off |

### §4.3 --> §5 field mapping:
| §4.3 Zone | §5 Field | Domain Source |
|---|---|---|
| Price | currentPrice | SecurityDetailDTO.currentPrice |
| Bid/Ask | bid/ask | QuoteDTO.bid/ask |
| Market Cap | marketCap | ValuationMetricsDTO.marketCap |
| P/E | peRatio | ValuationMetricsDTO.peRatio |
| P/B | pbRatio | ValuationMetricsDTO.pbRatio |
| EV/EBITDA | evEbitda | ValuationMetricsDTO.evEbitda |
| Beta | beta | SecurityDetailDTO.beta |

"""
content = content[:idx] + notes + content[idx:]
with open('.claude/screens/SEC/002/a/SPEC.md', 'w', encoding='utf-8') as f:
    f.write(content)
print("SEC-002 domain notes DONE")

# ===== SEC-003: Watchlist Management =====
with open('.claude/screens/SEC/003/a/SPEC.md', 'r', encoding='utf-8') as f:
    content = f.read()

idx = content.index('### 4.7 ALGO Mapping')
notes = """
### Domain Alignment Notes (§4.3 --> domain/design.md):
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| Watchlist tabs | Watchlist aggregate root | One tab per user watchlist |
| Default watchlist | BR-SEC003A-01 | Default watchlist non-deletable |
| Security count badge | WatchlistItemVO | Count of securities in each watchlist |
| Price/Change columns | Security.currentPrice / dayChange | From SEC domain (BC-6) |
| Create watchlist dialog | Watchlist.name | Unique name per BR-SEC003A-02 |
| Add security dialog | WatchlistItemVO | Search by symbol/name; 50-security limit per BR-SEC003A-03 |
| Max 50 securities | BR-SEC003A-03 | Capacity warning shown when watchlist >= 50 items |
| Remove button | WatchlistItem AR | Remove security from watchlist |
| Delete watchlist | BR-SEC003A-01 | Cannot delete default watchlist |
| Live prices | WatchlistItemVO.currentPrice | From SEC domain -- live subscription |

### §4.3 --> §5 field mapping:
| §4.3 Zone | §5 Field | Domain Source |
|---|---|---|
| Watchlist tabs | Watchlist.name | Watchlist[] |
| Price column | currentPrice | WatchlistItemDTO.currentPrice |
| Change column | dayChange | WatchlistItemDTO.dayChange |
| % Change | dayChangePercent | WatchlistItemDTO.dayChangePercent |
| Security count | itemCount | WatchlistDTO.itemCount |

"""
content = content[:idx] + notes + content[idx:]
with open('.claude/screens/SEC/003/a/SPEC.md', 'w', encoding='utf-8') as f:
    f.write(content)
print("SEC-003 domain notes DONE")

print("TAX + SEC domain notes DONE")
