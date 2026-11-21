# BR-07 Domain Model Trial — Backtest / Risk

## Evidence Base
- BR-02: Chan Ch1 pp.1–38, Ch8 pp.169–186 (DIRECTLY_VERIFIED)
- BR-03: BR-03-validation-backtest-risk.md (APPLICABLE for standard risk metrics, NEEDS_BUSINESS_DECISION for Kelly/CPPI/stop loss/backtesting engine)
- BR-04: BR-04-impact-backtest-risk.md (DOMAIN_GAP NEEDS_BUSINESS_DECISION)
- BR-05: BR-05-verify-backtest-risk.md (BLOCKED_PENDING_BUSINESS_DECISION)

## Tables
### TM-RISK-001 — Time Series Returns/Equity Curve
- grain: 1 row = 1 time point (date/as-of) for strategy/portfolio
- fields: date, return, equity, drawdown, benchmark — status: DERIVED
- time dimension: required

### TM-RISK-002 — Performance Summary
- grain: 1 row = 1 period/strategy
- metrics: total return, CAGR, Sharpe, max drawdown, etc. — #221,#222,#223 exist in formula context but mapping needs verification

### TM-RISK-003 — Trades/Positions (if applicable)
- grain: 1 row = 1 trade/event — status: NOT_VERIFIED unless evidenced

## Matrices
Generally not required as primary structure; prefer tables/time-series. Nếu cần comparison matrix → phải có evidence.

## Risk Metrics (dictionary)
- VaR, drawdown, downside deviation — APPLICABLE structure (Chan/standard), verify Finora implementation
- Kelly criterion f*= (m/s^2), CPPI, stop loss, backtesting engine — DOMAIN_GAP NEEDS_BUSINESS_DECISION, không mô hình chi tiết để triển khai, chỉ ghi gap

## Lineage
Market data/strategy signals → Backtest engine? → Metrics → Tables/Views — exists_in_impl: unknown; backtesting engine không được khẳng định tồn tại

## Evidence Status
Standard risk metrics: DERIVED/APPLICABLE structure; advanced strategies: DOMAIN_GAP (blocked)
