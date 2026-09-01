"""adf_test_v1 — real Augmented Dickey-Fuller unit-root test (drift, no trend).

Regression: Δy_t = alpha + beta*y_{t-1} + sum_i phi_i * Δy_{t-i} + e_t
Test statistic = t-stat on beta. Reuses ols_engine's closed-form OLS (Section 1's Registry/Engine
split — this engine is a thin composition over ols_multivariate_v1, not a reimplementation).

Critical values are the standard asymptotic Dickey-Fuller (constant, no trend) approximations
(-3.43 / -2.86 / -2.57 at 1%/5%/10%). These are approximations, not finite-sample MacKinnon
adjustments — the caller (func/002/a) is required to show the "small-sample, interpret cautiously"
disclosure alongside this result per the approved spec (Section 6), since the panels this system
currently has (8-24 quarterly observations) are well below the asymptotic regime these values
assume. This is disclosed, not hidden.
"""
from __future__ import annotations

from dataclasses import dataclass

import numpy as np

from func.dom.econometrics.engines.ols_engine import OlsEngineError, estimateOls

ASYMPTOTIC_CRITICAL_VALUES = {"1%": -3.43, "5%": -2.86, "10%": -2.57}


class AdfEngineError(ValueError):
    pass


@dataclass(frozen=True, slots=True)
class AdfResult:
    statistic: float
    lags_used: int
    n_used: int
    critical_values: dict[str, float]
    verdict_vi: str


def _defaultLags(n: int) -> int:
    # Schwert (1989) rule of thumb, capped for small samples typical of this system's data.
    return max(0, min(4, int(round(12.0 * (n / 100.0) ** 0.25))))


def estimateAdf(series: list[float], lags: int | None = None) -> AdfResult:
    y = np.asarray(series, dtype=np.float64)
    n_raw = y.shape[0]
    if n_raw < 6:
        raise AdfEngineError("Kiểm định ADF yêu cầu ít nhất 6 quan sát.")
    p = _defaultLags(n_raw) if lags is None else max(0, int(lags))

    dy = np.diff(y)  # length n_raw - 1
    # usable rows start after we can form p lagged-diff terms
    start = p
    y_lag1 = y[start:-1]  # y_{t-1} aligned to dy[start:]
    dy_t = dy[start:]
    if dy_t.shape[0] < 4:
        raise AdfEngineError("Không đủ quan sát sau khi trừ số trễ để ước lượng ADF.")

    x_named: dict[str, list[float]] = {"y_lag1": y_lag1.tolist()}
    for i in range(1, p + 1):
        lagged_diff = dy[start - i: start - i + dy_t.shape[0]]
        x_named[f"dlag_{i}"] = lagged_diff.tolist()

    try:
        result = estimateOls(dy_t.tolist(), x_named)
    except OlsEngineError as ex:
        raise AdfEngineError(f"Hồi quy ADF thất bại: {ex}") from ex

    beta_row = next(c for c in result.coefficients if c.name == "y_lag1")
    return AdfResult(
        statistic=beta_row.t_stat,
        lags_used=p,
        n_used=result.n,
        critical_values=dict(ASYMPTOTIC_CRITICAL_VALUES),
        verdict_vi=(
                       "Bác bỏ giả thuyết gốc (có nghiệm đơn vị) ở mức 5% — chuỗi có khả năng dừng."
                       if beta_row.t_stat < ASYMPTOTIC_CRITICAL_VALUES["5%"]
                       else "Không bác bỏ giả thuyết gốc — chuỗi có khả năng không dừng (I(1))."
                   )
                   + " Lưu ý: giá trị tới hạn dùng xấp xỉ tiệm cận, độ tin cậy giảm với mẫu nhỏ (n hiện tại = "
                   + str(result.n)
                   + ").",
    )
