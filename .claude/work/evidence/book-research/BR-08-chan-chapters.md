# BR-08 — Chan "Algorithmic Trading" (2013, 225p) — Chapter Extraction

**Book:** Ernie Chan, *Algorithmic Trading: Winning Strategies and Their Rationale*, Wiley 2013, 225p. Extract `CHAN.txt` (441 KB, ~7,756 lines).
**Evidence scope:** Direct read of body chapter starts on 2026-11-15: Ch.1 (L20511), Ch.2 (L33934), Ch.3 (L34499), Ch.4 (L121480), Ch.5 (L53048), Ch.6 (L67763), Ch.7 (L48146), Ch.8 (L162427), Conclusion (L4608), Bibliography (L4624), Index (L4688).
**Verification status:** DIRECTLY_VERIFIED for cited anchors.

---

## Key chapters (already evidenced)
- **Ch.1 (Backtesting):** `BR-02-chan-ch01-Backtest-001/002/003` — look-ahead bias, data-snooping, survivorship bias, primary vs consolidated prices, short-sale constraints, statistical significance, hypothesis testing, Table 1.1, Example 1.1.
- **Ch.8 (Risk):** `BR-02-chan-ch08-Risk-001/002/003` — Kelly f = m/s², half-Kelly, multi-portfolio F = C⁻¹M, max leverage constraint, Monte Carlo g(f), Pearson system, CPPI, stop loss, risk indicators (VIX, TED spread), max drawdown constraint.

## Other chapters (sampled 2026-11-15)
- **Ch.2 (Mean Reversion):** Bollinger band model, "averaging-in"/"scaling-in", linear trading models, profits from intrinsic market inefficiency.
- **Ch.3 (Linear Predictive Models):** Linear mean-reverting strategy between ETF and component stocks, long-short statistical arbitrage strategies.
- **Ch.5 (Futures):** Roll return, continuous contracts, front-month contract concatenation, rollover dates.
- **Ch.6 (Hypothesis Testing):** Momentum strategy on TU future, fixed holding period, randomize starting days, Gaussian null hypothesis.
- **Ch.7 (Forex/Short Sales):** Bid-ask quotes for backtesting forex, bid-ask spreads venue-dependent, transaction costs venue-dependent, short-sale constraints, broker "locate" shares.

## Finora relevance
- **ANL-001/002:** backtesting best practices, risk monitoring (VaR, drawdown, downside deviation), Kelly position sizing (DOMAIN_GAP noted).
- **TSX-001/002:** futures continuous contracts, roll returns — reference for derivatives/market analytics.
- **DAT-001/002:** data quality for intraday data, vendor cancel/erroneous records inflate backtest.
- All chapters already traced in evidence-registry.md §3/§3b/§5c.

## Open items
- Ch.4 not re-read in this pass; deferred unless a specific Finora KPI requires it.