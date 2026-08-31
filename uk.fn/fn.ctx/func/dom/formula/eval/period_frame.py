"""Pandas helpers for period / ratio tables — stays in fn.ctx formula (not uk.core)."""
from __future__ import annotations

from typing import Any, Mapping, Sequence

import pandas as pd

from func.dom.formula.native.statements import (
    ratioLast,
    statementFrame,
)


def periodsFrame(
    periods: Sequence[str],
    columns: Mapping[str, Sequence[Any]],
) -> pd.DataFrame:
    """
    Build a period-indexed frame for ratio / assumption series.
    Example: periodsFrame(['2025-Q1','2025-Q2'], {'roe':[0.12,0.13], 'roa':[0.05,0.06]})
    """
    return statementFrame(periods, columns)


def rollingMean(frame: pd.DataFrame, column: str, window: int) -> pd.Series:
    if column not in frame.columns:
        raise KeyError(column)
    return frame[column].astype(float).rolling(window=window, min_periods=1).mean()


def lastRatio(frame: pd.DataFrame, numerator: str, denominator: str) -> float:
    """Last non-null ratio of two columns (e.g. NI / Equity)."""
    return ratioLast(frame, numerator, denominator)
