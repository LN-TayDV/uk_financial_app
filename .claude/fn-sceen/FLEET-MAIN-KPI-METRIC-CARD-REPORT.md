# FLEET Main — KPI = metric-card đỏ·xanh

**Date:** 2026-08-09 · **Commit:** không

## Rule
- KPI quyết định → `app-metric-strip-layout` + `app-metric-card` (`tone`: up=xanh / down=đỏ / warn / neutral)
- CẤM `app-fin-meta-row` cho KPI đầu trang; explain chỉ modal
- CAGR: `cagrAnnualPercent` + `fmtCagr` (`@common/screen`) — chặn |CAGR| > 500

## Report

| screenId | đổi | residual |
|----------|-----|----------|
| APAR001_A | meta→card (Tổng / quá hạn / DSO + MoM/YoY/CAGR); CAGR SoT | — |
| APAR002_A | meta→card (Tổng / DPO / đến hạn 7N / CK sớm + xu hướng) | — |
| APAR003_A | meta→card (Tồn / vòng quay / DIO / Δ QoQ) | — |
| DATA005_A | preview meta→card; past-due warn→card đỏ | import lỗi vẫn `ui-notification` (ops) |
| GOV001_A | — | meta-row = approval metadata (không KPI) — giữ |
| CF/CFO Main | đã metric-card | — |

## Validate
APAR-001: card đỏ/xanh; không meta text KPI; CAGR ~`+14,7%/năm` (40→52 / ~2 năm); desk dưới.
