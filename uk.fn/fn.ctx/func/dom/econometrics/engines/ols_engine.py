"""ols_multivariate_v1 — real multiple OLS regression (closed-form), numpy-backed.

Serves FE-M-001 (OLS) directly, and is the numerical core FE-M-002 (NLS, via linearization)
and FE-M-020 (Engle-Granger step 1, future phase) are designed to reuse — Section 1's
Registry/Engine split, applied concretely.

No mocking: every number here is computed from the caller-supplied series. If the design matrix
is singular or n is too small, this raises — callers must have already passed the eligibility
gate (func.dom.econometrics.eligibility) before calling estimate().
"""
from __future__ import annotations

from dataclasses import dataclass

import numpy as np
from scipy import stats


class OlsEngineError(ValueError):
    pass


@dataclass(frozen=True, slots=True)
class CoefficientRow:
    name: str
    estimate: float
    std_error: float
    t_stat: float
    p_value: float


@dataclass(frozen=True, slots=True)
class OlsResult:
    coefficients: tuple[CoefficientRow, ...]
    n: int
    k: int  # number of parameters incl. intercept
    r_squared: float
    adj_r_squared: float
    f_stat: float
    f_pvalue: float
    residuals: tuple[float, ...]
    fitted: tuple[float, ...]
    durbin_watson: float
    jarque_bera_stat: float
    jarque_bera_pvalue: float
    aic: float
    bic: float


def estimateOls(y: list[float], x_named: dict[str, list[float]]) -> OlsResult:
    yv = np.asarray(y, dtype=np.float64)
    n = yv.shape[0]
    if n < 3:
        raise OlsEngineError("OLS yêu cầu ít nhất 3 quan sát.")
    names = list(x_named.keys())
    if not names:
        raise OlsEngineError("OLS yêu cầu ít nhất 1 biến độc lập.")
    cols = [np.asarray(x_named[nm], dtype=np.float64) for nm in names]
    for c in cols:
        if c.shape[0] != n:
            raise OlsEngineError("Các chuỗi biến độc lập phải có cùng độ dài với biến phụ thuộc.")

    X = np.column_stack([np.ones(n), *cols])  # n x k, k = 1 (intercept) + len(names)
    k = X.shape[1]
    if n <= k:
        raise OlsEngineError(f"Số quan sát ({n}) phải lớn hơn số tham số ({k}).")

    XtX = X.T @ X
    try:
        XtX_inv = np.linalg.inv(XtX)
    except np.linalg.LinAlgError as ex:
        raise OlsEngineError(
            "Ma trận thiết kế suy biến (đa cộng tuyến hoàn hảo giữa các biến độc lập)."
        ) from ex

    beta = XtX_inv @ X.T @ yv
    fitted = X @ beta
    resid = yv - fitted
    rss = float(resid @ resid)
    dof = n - k
    sigma2 = rss / dof

    se = np.sqrt(np.diag(sigma2 * XtX_inv))
    t_stats = beta / se
    p_values = 2.0 * stats.t.sf(np.abs(t_stats), df=dof)

    ybar = float(np.mean(yv))
    tss = float(np.sum((yv - ybar) ** 2))
    r_squared = 1.0 - rss / tss if tss > 0 else 0.0
    n_regressors = k - 1
    adj_r_squared = (
        1.0 - (1.0 - r_squared) * (n - 1) / dof if n_regressors > 0 and dof > 0 else r_squared
    )

    if n_regressors > 0 and rss > 0 and (1.0 - r_squared) > 1e-12:
        f_stat = (r_squared / n_regressors) / ((1.0 - r_squared) / dof)
        f_pvalue = float(stats.f.sf(f_stat, n_regressors, dof))
    elif n_regressors > 0 and rss <= 0:
        # Perfect fit (RSS == 0): F -> infinity, p-value -> 0. Report explicitly rather than NaN
        # or a ZeroDivisionError — this is a real, meaningful (if unusual) result, not a failure.
        f_stat = float("inf")
        f_pvalue = 0.0
    else:
        f_stat = float("nan")
        f_pvalue = float("nan")

    diffs = np.diff(resid)
    durbin_watson = float(np.sum(diffs ** 2) / rss) if rss > 0 else float("nan")

    resid_std = np.std(resid, ddof=0)
    if resid_std > 0:
        skew = float(np.mean(((resid - np.mean(resid)) / resid_std) ** 3))
        kurt = float(np.mean(((resid - np.mean(resid)) / resid_std) ** 4))
        jb_stat = (n / 6.0) * (skew ** 2 + ((kurt - 3.0) ** 2) / 4.0)
        jb_pvalue = float(stats.chi2.sf(jb_stat, df=2))
    else:
        jb_stat = 0.0
        jb_pvalue = 1.0

    aic = n * np.log(rss / n) + 2 * k if rss > 0 else float("-inf")
    bic = n * np.log(rss / n) + k * np.log(n) if rss > 0 else float("-inf")

    coef_names = ["const", *names]
    coefficients = tuple(
        CoefficientRow(coef_names[i], float(beta[i]), float(se[i]), float(t_stats[i]), float(p_values[i]))
        for i in range(k)
    )

    return OlsResult(
        coefficients=coefficients,
        n=n,
        k=k,
        r_squared=r_squared,
        adj_r_squared=adj_r_squared,
        f_stat=float(f_stat),
        f_pvalue=float(f_pvalue),
        residuals=tuple(float(v) for v in resid),
        fitted=tuple(float(v) for v in fitted),
        durbin_watson=durbin_watson,
        jarque_bera_stat=float(jb_stat),
        jarque_bera_pvalue=float(jb_pvalue),
        aic=float(aic),
        bic=float(bic),
    )
