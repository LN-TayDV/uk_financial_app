"""FormulaPathParamHints — Java port."""
from __future__ import annotations

import re
from dataclasses import dataclass
from typing import List, Optional, Pattern, Sequence, Tuple

from func.dom.formula.path.formula_data_source_kind import FormulaDataSourceKind


class FormulaPathParamHints:
    @dataclass(frozen=True, slots=True)
    class HintMatch:
        kind: FormulaDataSourceKind
        dataOrigin: str
        upstreamFormulas: Tuple[int, ...]
        devAction: str

    @dataclass(frozen=True, slots=True)
    class _Hint:
        pattern: Pattern[str]
        kind: FormulaDataSourceKind
        dataOrigin: str
        upstreamFormulas: Tuple[int, ...]
        devAction: str

    @staticmethod
    def _h(
        regex: str,
        kind: FormulaDataSourceKind,
        origin: str,
        devAction: str,
        *upstream: int,
    ) -> "FormulaPathParamHints._Hint":
        return FormulaPathParamHints._Hint(
            re.compile(regex, re.IGNORECASE),
            kind,
            origin,
            upstream,
            devAction,
        )

    _HINTS: List["FormulaPathParamHints._Hint"] = []

    @staticmethod
    def match(paramKey: Optional[str]) -> Optional["FormulaPathParamHints.HintMatch"]:
        if paramKey is None or not str(paramKey).strip():
            return None
        for hint in FormulaPathParamHints._HINTS:
            if hint.pattern.search(paramKey):
                return FormulaPathParamHints.HintMatch(
                    hint.kind, hint.dataOrigin, hint.upstreamFormulas, hint.devAction
                )
        return None


FormulaPathParamHints._HINTS = [
    FormulaPathParamHints._h(
        "^(riskFree|riskFreeRate|Rf|rate)$",
        FormulaDataSourceKind.MARKET,
        "Trái phiếu CP công kỳ / curve",
        "Rf → bond YTM #45–46",
        45,
        46,
    ),
    FormulaPathParamHints._h(
        "^(marketReturn|marketRiskPremium|Rm|erp)$",
        FormulaDataSourceKind.MARKET,
        "Chỉ số CP lịch sử hoặc ERP Damodaran",
        "Rm − Rf hoặc CAPM #81",
        72,
        81,
        87,
    ),
    FormulaPathParamHints._h(
        "^(beta|portfolioBeta|unleveredBeta|leveredBeta)",
        FormulaDataSourceKind.CALCULATE,
        "Regression hoặc CAPM",
        "β → #80 Cov/Var",
        80,
        89,
        90,
        206,
    ),
    FormulaPathParamHints._h(
        "^(covariance|cov|correlation|variance|stdDev|sigma)",
        FormulaDataSourceKind.STATISTICAL,
        "Sample returns / ma trận cov",
        "Cov/Var từ chuỗi lợi suất",
        73,
        74,
        76,
        77,
        79,
    ),
    FormulaPathParamHints._h(
        "^(Pi|prob|probability)",
        FormulaDataSourceKind.STATISTICAL,
        "Phân phối scenario",
        "Pi[] → E(R) #72",
        72,
    ),
    FormulaPathParamHints._h(
        "^(taxRate|T|effectiveTax)",
        FormulaDataSourceKind.CALCULATE,
        "Thuế hiệu dụng BCTC",
        "T → #186",
        186,
        187,
        188,
    ),
    FormulaPathParamHints._h(
        "^(ebit|Ebit|EBITDA|nopat|NOPAT)",
        FormulaDataSourceKind.BCTC,
        "Income Statement",
        "EBIT/NOPAT BCTC hoặc #122",
        118,
        122,
        188,
    ),
    FormulaPathParamHints._h(
        "^(wacc|WACC|costOfEquity|Ke|Kd|costOfDebt)",
        FormulaDataSourceKind.CALCULATE,
        "Chuỗi chi phí vốn",
        "WACC stack #83–88",
        83,
        84,
        87,
        88,
        193,
    ),
    FormulaPathParamHints._h(
        "^(capex|CapEx|capitalExpenditure)",
        FormulaDataSourceKind.BCTC,
        "CFI — mua TSCĐ",
        "CapEx từ BCTC",
        176,
        8,
    ),
    FormulaPathParamHints._h(
        "^(nwc|NWC|workingCapital|deltaNwc)",
        FormulaDataSourceKind.CALCULATE,
        "Balance sheet NWC",
        "NWC #1 → ΔNWC #2",
        1,
        2,
        101,
    ),
    FormulaPathParamHints._h(
        "^(fcff|FCFF|ufcf|UFCF|cashFlow)",
        FormulaDataSourceKind.ASSUMPTION,
        "Dự báo dòng tiền",
        "FCFF bridge #165",
        119,
        165,
        10,
    ),
    FormulaPathParamHints._h(
        "^(weight|Wi|weights)",
        FormulaDataSourceKind.FLOW_ARRAY,
        "Trọng số danh mục ΣWi=1",
        "Wi[] cashFlows",
        78,
        206,
    ),
    FormulaPathParamHints._h(
        "^(expectedReturn|Ri|return)",
        FormulaDataSourceKind.MARKET,
        "CAPM E(R) hoặc historical",
        "Ri → CAPM #81",
        72,
        81,
        78,
    ),
    FormulaPathParamHints._h(
        "^(terminal|growth|g)$",
        FormulaDataSourceKind.ASSUMPTION,
        "Gordon TV growth",
        "g sustainable #146",
        53,
        134,
    ),
    FormulaPathParamHints._h(
        "^(volatility|vol)",
        FormulaDataSourceKind.STATISTICAL,
        "Historical σ / implied vol",
        "σ → #74",
        74,
        112,
    ),
    FormulaPathParamHints._h(
        "^(interest|interestExpense|intExp|coupon)",
        FormulaDataSourceKind.BCTC,
        "P&L interest expense",
        "Interest → tax shield",
        186,
    ),
    FormulaPathParamHints._h(
        "^(debt|D|totalDebt|netDebt|baselineDebt|targetDebt)",
        FormulaDataSourceKind.BCTC,
        "Balance sheet debt",
        "D/V WACC",
        88,
        193,
    ),
    FormulaPathParamHints._h(
        "^(equity|E|marketCap|shares|sharePrice)",
        FormulaDataSourceKind.MARKET,
        "Market cap / book equity",
        "E/V WACC",
        59,
        60,
        88,
    ),
    FormulaPathParamHints._h(
        "^(price|spot|S0|stockPrice|presentValue|pv)",
        FormulaDataSourceKind.MARKET,
        "Giá giao dịch / PV",
        "Spot / PV #45",
        45,
        59,
        112,
    ),
    FormulaPathParamHints._h(
        "^(discount|requiredReturn|hurdle|ku|costOfUnlevered)",
        FormulaDataSourceKind.CALCULATE,
        "Discount / Ku",
        "WACC #88 hoặc Ku APV",
        45,
        88,
        228,
    ),
    FormulaPathParamHints._h(
        "^(npv|netPresentValue)",
        FormulaDataSourceKind.CALCULATE,
        "DCF NPV",
        "NPV #47",
        47,
        228,
    ),
    FormulaPathParamHints._h(
        "^(depreciation|dep|amortization|da)",
        FormulaDataSourceKind.BCTC,
        "P&L depreciation",
        "Dep add-back OCF",
        118,
        176,
    ),
    FormulaPathParamHints._h(
        "^(sharpe|sortino|calmar)",
        FormulaDataSourceKind.CALCULATE,
        "Risk-adjusted ratio",
        "Sharpe #82",
        82,
        206,
    ),
    FormulaPathParamHints._h(
        "^(covMatrix|sigmaMatrix|correlationMatrix)",
        FormulaDataSourceKind.STATISTICAL,
        "Cov/corr matrix",
        "Σ portfolio #79",
        76,
        77,
        79,
    ),
]
