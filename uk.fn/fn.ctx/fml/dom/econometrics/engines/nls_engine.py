"""nls_fixed_form_v1 — real nonlinear least squares over a small, fixed set of functional forms.

Deliberately does NOT accept an arbitrary user-supplied expression: evaluating free-text formulas
would be a code-injection risk. Instead the user picks one of 3 well-defined nonlinear forms
(power, exponential, logarithmic) and scipy.optimize.curve_fit does a real numerical fit — this is
genuine NLS estimation (FE-M-002), not a fake/mocked result, just safely bounded in scope.
"""
from __future__ import annotations

from dataclasses import dataclass
from typing import Callable

import numpy as np
from scipy.optimize import curve_fit


class NlsEngineError(ValueError):
    pass


def _powerForm(x: np.ndarray, a: float, b: float) -> np.ndarray:
    return a * np.power(x, b)


def _exponentialForm(x: np.ndarray, a: float, b: float) -> np.ndarray:
    return a * np.exp(b * x)


def _logarithmicForm(x: np.ndarray, a: float, b: float) -> np.ndarray:
    return a + b * np.log(x)


_FORMS: dict[str, Callable[..., np.ndarray]] = {
    "power": _powerForm,
    "exponential": _exponentialForm,
    "logarithmic": _logarithmicForm,
}

FORM_IDS = tuple(_FORMS.keys())


@dataclass(frozen=True, slots=True)
class NlsResult:
    form: str
    parameters: tuple[tuple[str, float], ...]
    r_squared: float
    fitted: tuple[float, ...]
    residuals: tuple[float, ...]
    durbin_watson: float


def estimateNls(y: list[float], x: list[float], form: str) -> NlsResult:
    if form not in _FORMS:
        raise NlsEngineError(f'Dạng hàm "{form}" không được hỗ trợ. Chỉ chấp nhận: {", ".join(FORM_IDS)}.')
    xv = np.asarray(x, dtype=np.float64)
    yv = np.asarray(y, dtype=np.float64)
    if xv.shape[0] != yv.shape[0]:
        raise NlsEngineError("Chuỗi X và Y phải có cùng độ dài.")
    n = xv.shape[0]
    if n < 4:
        raise NlsEngineError("NLS yêu cầu ít nhất 4 quan sát.")
    if form in ("power", "logarithmic") and np.any(xv <= 0):
        raise NlsEngineError(f'Dạng hàm "{form}" yêu cầu toàn bộ giá trị X dương.')

    fn = _FORMS[form]
    try:
        popt, _pcov = curve_fit(fn, xv, yv, p0=[1.0, 1.0], maxfev=5000)
    except RuntimeError as ex:
        raise NlsEngineError(
            f'Tối ưu không hội tụ cho dạng hàm "{form}" — thử dạng hàm khác hoặc kiểm tra lại dữ liệu.'
        ) from ex

    fitted = fn(xv, *popt)
    resid = yv - fitted
    rss = float(np.sum(resid ** 2))
    tss = float(np.sum((yv - np.mean(yv)) ** 2))
    r_squared = 1.0 - rss / tss if tss > 0 else 0.0
    diffs = np.diff(resid)
    dw = float(np.sum(diffs ** 2) / rss) if rss > 0 else float("nan")

    return NlsResult(
        form=form,
        parameters=(("a", float(popt[0])), ("b", float(popt[1]))),
        r_squared=r_squared,
        fitted=tuple(float(v) for v in fitted),
        residuals=tuple(float(v) for v in resid),
        durbin_watson=dw,
    )
