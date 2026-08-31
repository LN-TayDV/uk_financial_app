"""FormulaPathRegistry — Java port."""
from __future__ import annotations

from typing import List, Optional

from func.dom.formula.path.formula_path_summary import FormulaPathSummary


def _summary(
    id: str,
    name: str,
    phase: int,
    domain: str,
    target: str,
    targetN: int,
    *nums: int,
) -> FormulaPathSummary:
    return FormulaPathSummary(id, name, phase, domain, target, targetN, nums)


class FormulaPathRegistry:
    _PATHS: List[FormulaPathSummary] = [
        _summary("ocf-reinvest", "Tỷ lệ tái đầu tư từ BCTC", 2, "Phân tích BCTC", "Reinvestment rate", 177, 2, 3, 177),
        _summary("capm-wacc", "Chi phí vốn: CAPM → WACC", 2, "CAPM/WACC", "WACC", 88, 76, 80, 81, 88),
        _summary(
            "p2-probability-capm",
            "Xác suất → CAPM → Sharpe",
            2,
            "Ross Ch.10–11",
            "Sharpe ratio",
            82,
            72,
            73,
            74,
            76,
            77,
            80,
            81,
            82,
        ),
        _summary("p2-portfolio-sharpe", "Danh mục Markowitz → Sharpe", 2, "Markowitz", "Sharpe", 82, 78, 79, 82),
        _summary("p2-wacc-stack", "WACC stack đầy đủ", 2, "Chi phí vốn", "WACC", 88, 83, 84, 87, 88),
        _summary("p2-fcff-bridge", "FCFF bridge từ EBIT", 2, "Cash flow", "FCFF", 119, 118, 122, 2, 119),
        _summary("portfolio-sharpe", "Danh mục → Sharpe (P3)", 3, "Portfolio", "Sharpe", 82, 78, 79, 82),
        _summary("dcf-wacc", "DCF enterprise value", 3, "Valuation", "Enterprise Value", 228, 88, 228),
        _summary("apv-chain", "APV chain", 3, "APV", "APV", 229, 228, 229),
        _summary("integrated-p5", "Scenario tích hợp P5", 5, "Scenario", "Integrated", 506, 491, 496, 506),
    ]

    @staticmethod
    def all() -> List[FormulaPathSummary]:
        return list(FormulaPathRegistry._PATHS)

    @staticmethod
    def byId(pathId: Optional[str]) -> Optional[FormulaPathSummary]:
        if pathId is None or not str(pathId).strip():
            return None
        for p in FormulaPathRegistry._PATHS:
            if p.id == pathId:
                return p
        return None

    @staticmethod
    def byTargetFormula(formulaNumber: int) -> Optional[FormulaPathSummary]:
        for p in FormulaPathRegistry._PATHS:
            if p.targetFormulaNumber == formulaNumber:
                return p
        return None
