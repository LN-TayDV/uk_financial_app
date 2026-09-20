import type {DataSourceKind} from '@view/demo/001/a/pages/finance-formulas/data/formula-data-source-taxonomy';

/** Gợi ý upstream khi param cần tính trước — heuristic catalog-wide */
export type ParamUpstreamHint = {
    pattern: RegExp;
    kind: DataSourceKind;
    dataOrigin: string;
    /** Hướng dẫn user biết đi lấy — hiển thị tab Lộ trình / modal */
    userFetch?: string;
    upstreamFormulas: number[];
    devAction: string;
};

export const PARAM_UPSTREAM_HINTS: ParamUpstreamHint[] = [
    {
        pattern: /^(riskFree|riskFreeRate|Rf|rate)$/i,
        kind: 'market',
        dataOrigin: 'Trái phiếu CP cùng kỳ / curve — Bloomberg, Fed, BOJ',
        userFetch:
            'Lấy lãi suất trái phiếu CP cùng kỳ (vd. UST 10Y) từ Bloomberg/Reuters hoặc website ngân hàng trung ương. Hoặc chạy công thức bond yield #45–46.',
        upstreamFormulas: [45, 46],
        devAction: 'Lấy YTM bond gov hoặc #45–46 TVM yield',
    },
    {
        pattern: /^(marketReturn|marketRiskPremium|Rm|erp)$/i,
        kind: 'market',
        dataOrigin: 'Chỉ số cổ phiếu lịch sử hoặc ERP Damodaran/CFA',
        upstreamFormulas: [72, 81, 87],
        devAction: 'Rm − Rf hoặc CAPM implied #81',
    },
    {
        pattern: /^(beta|portfolioBeta|unleveredBeta|leveredBeta|β)/i,
        kind: 'calculate',
        dataOrigin: 'Regression lịch sử hoặc chuỗi CAPM',
        upstreamFormulas: [80, 89, 90, 206],
        devAction: 'β ← #80 (Cov/Var) hoặc Hamada #89–90',
    },
    {
        pattern: /^(covariance|cov|correlation|variance|stdDev|sigma|σ)/i,
        kind: 'statistical',
        dataOrigin: 'Sample returns — Pi[], Ri[], Rm[] hoặc ma trận cov',
        upstreamFormulas: [73, 74, 76, 77, 79],
        devAction: 'Ước lượng từ chuỗi lợi suất #73–77 hoặc portfolio #79',
    },
    {
        pattern: /^(Pi|prob|probability)/i,
        kind: 'statistical',
        dataOrigin: 'Phân phối scenario / Monte Carlo / historical freq',
        userFetch:
            'Lập bảng kịch bản: mỗi dòng = một trạng thái kinh tế. Cột Pi = xác suất (%) — tổng Pi = 100%. Nguồn: dự báo vĩ mô, lịch sử, hoặc Monte Carlo.',
        upstreamFormulas: [72],
        devAction: 'Xác suất trạng thái → E(R) #72',
    },
    {
        pattern: /^(taxRate|T|effectiveTax)/i,
        kind: 'calculate',
        dataOrigin: 'Thuế suất hiệu dụng từ BCTC',
        upstreamFormulas: [186, 187, 188],
        devAction: 'T ← #186 effective tax hoặc statutory assumption',
    },
    {
        pattern: /^(ebit|Ebit|EBITDA|nopat|NOPAT)/i,
        kind: 'bctc',
        dataOrigin: 'Income Statement — hoặc tính #118 EBITDA − D&A',
        upstreamFormulas: [118, 122, 188],
        devAction: 'BCTC P&L hoặc NOPAT #122/#188',
    },
    {
        pattern: /^(wacc|WACC|costOfEquity|Ke|Kd|costOfDebt)/i,
        kind: 'calculate',
        dataOrigin: 'Chuỗi chi phí vốn',
        upstreamFormulas: [83, 84, 87, 88, 193],
        devAction: 'WACC stack #83→#88 hoặc tax module #193',
    },
    {
        pattern: /^(capex|CapEx|capitalExpenditure)/i,
        kind: 'bctc',
        dataOrigin: 'Cash flow investing (CFI) — mua TSCĐ',
        upstreamFormulas: [176, 8],
        devAction: 'CapEx từ BCTC hoặc #8 net capital spending',
    },
    {
        pattern: /^(nwc|NWC|workingCapital|deltaNwc|ΔNWC)/i,
        kind: 'calculate',
        dataOrigin: 'Vốn lưu động từ Balance sheet',
        upstreamFormulas: [1, 2, 101],
        devAction: 'NWC #1/#101 → ΔNWC #2',
    },
    {
        pattern: /^(fcff|FCFF|ufcf|UFCF|cashFlow)/i,
        kind: 'assumption',
        dataOrigin: 'Dự báo dòng tiền — model forecast',
        upstreamFormulas: [119, 165, 10],
        devAction: 'FCFF bridge #165 hoặc forecast ASSUMP[]',
    },
    {
        pattern: /^(weight|Wi|weights)/i,
        kind: 'flow_array',
        dataOrigin: 'Trọng số danh mục — ΣWi=1',
        upstreamFormulas: [78, 206],
        devAction: 'Wi[] trong cashFlows — cùng semantics #206/#78',
    },
    {
        pattern: /^(expectedReturn|Ri|return)/i,
        kind: 'market',
        dataOrigin: 'CAPM E(R) hoặc historical mean',
        userFetch:
            'Cùng bảng với Pi[]: cột Ri = lợi suất tài sản (%) trong từng scenario. Nguồn: lịch sử cổ phiếu/trái phiếu theo trạng thái, hoặc implied CAPM.',
        upstreamFormulas: [72, 81, 78],
        devAction: 'Ri ← CAPM #81 hoặc E(R) #72',
    },
    {
        pattern: /^(terminal|growth|g)$/i,
        kind: 'assumption',
        dataOrigin: 'Giả định tăng trưởng dài hạn — Gordon TV',
        upstreamFormulas: [53, 134],
        devAction: 'g từ sustainable growth #146 hoặc analyst ASSUMP',
    },
    {
        pattern: /^(volatility|vol)/i,
        kind: 'statistical',
        dataOrigin: 'Historical σ hoặc implied vol options',
        upstreamFormulas: [74, 112],
        devAction: 'σ ← #74 hoặc BSM implied #112',
    },
    {
        pattern: /^(interest|interestExpense|intExp|coupon)/i,
        kind: 'bctc',
        dataOrigin: 'Income Statement — chi phí lãi vay hoặc coupon bond',
        upstreamFormulas: [186],
        devAction: 'Interest expense từ P&L — feed tax shield / Kd',
    },
    {
        pattern: /^(debt|D|totalDebt|netDebt|baselineDebt|targetDebt)/i,
        kind: 'bctc',
        dataOrigin: 'Balance sheet — nợ vay ngắn/dài hạn',
        upstreamFormulas: [88, 193],
        devAction: 'D/V weights cho WACC hoặc debt sweep P5',
    },
    {
        pattern: /^(equity|E|marketCap|shares|sharePrice)/i,
        kind: 'market',
        dataOrigin: 'Thị trường CP — price × shares hoặc book equity BCTC',
        upstreamFormulas: [59, 60, 88],
        devAction: 'E/V cho WACC hoặc Gordon #59',
    },
    {
        pattern: /^(price|spot|S0|stockPrice|presentValue|pv)/i,
        kind: 'market',
        dataOrigin: 'Giá giao dịch / PV từ TVM',
        upstreamFormulas: [45, 59, 112],
        devAction: 'Spot price hoặc PV #45',
    },
    {
        pattern: /^(strike|K|exercise)/i,
        kind: 'market',
        dataOrigin: 'Điều khoản hợp đồng quyền chọn',
        upstreamFormulas: [112, 113],
        devAction: 'Strike từ option contract',
    },
    {
        pattern: /^(dividend|D1|D0|payout)/i,
        kind: 'bctc',
        dataOrigin: 'Cash flow financing — cổ tức trả hoặc dividend yield',
        upstreamFormulas: [59, 146],
        devAction: 'Dividend từ BCTC hoặc Gordon #59',
    },
    {
        pattern: /^(discount|rate|requiredReturn|hurdle|ku|costOfUnlevered)/i,
        kind: 'calculate',
        dataOrigin: 'TVM / APV unlevered cost',
        upstreamFormulas: [45, 88, 228],
        devAction: 'Discount rate ← WACC #88 hoặc Ku APV',
    },
    {
        pattern: /^(npv|netPresentValue)/i,
        kind: 'calculate',
        dataOrigin: 'DCF chiết khấu dòng tiền',
        upstreamFormulas: [47, 228],
        devAction: 'NPV ← #47 hoặc enterprise DCF',
    },
    {
        pattern: /^(irr|internalRate)/i,
        kind: 'calculate',
        dataOrigin: 'IRR từ dòng tiền dự án',
        upstreamFormulas: [48],
        devAction: 'IRR ← #48 trên project CF[]',
    },
    {
        pattern: /^(depreciation|dep|amortization|da|D&A)/i,
        kind: 'bctc',
        dataOrigin: 'P&L / CF add-back — khấu hao & phân bổ',
        upstreamFormulas: [118, 176],
        devAction: 'Dep từ BCTC — OCF bridge #3',
    },
    {
        pattern: /^(currentAssets|CA|currentLiabilities|CL|inventory|receivable|payable)/i,
        kind: 'bctc',
        dataOrigin: 'Balance sheet — vòng quay vốn lưu động',
        upstreamFormulas: [101, 1],
        devAction: 'CA, CL → NWC #101/#1',
    },
    {
        pattern: /^(enterpriseValue|ev|firmValue|equityValue)/i,
        kind: 'calculate',
        dataOrigin: 'DCF / multiples định giá',
        upstreamFormulas: [228, 229, 53],
        devAction: 'EV ← DCF #228 hoặc Gordon TV #53',
    },
    {
        pattern: /^(apv|adjustedPresentValue|taxShield)/i,
        kind: 'calculate',
        dataOrigin: 'APV = NPV unlevered + PV tax shield',
        upstreamFormulas: [229, 230, 491],
        devAction: 'APV stack #229–230 hoặc scenario #491',
    },
    {
        pattern: /^(roic|ROIC|roe|ROE|roa|ROA|margin)/i,
        kind: 'calculate',
        dataOrigin: 'Tỷ số hiệu suất từ BCTC',
        upstreamFormulas: [15, 16, 17, 122],
        devAction: 'Ratio module #15–17 hoặc NOPAT #122',
    },
    {
        pattern: /^(alpha|jensen|treynor|informationRatio)/i,
        kind: 'calculate',
        dataOrigin: 'Hiệu suất risk-adjusted vs benchmark',
        upstreamFormulas: [82, 81, 206],
        devAction: 'Alpha ← CAPM residual #206',
    },
    {
        pattern: /^(burn|burnRate|runway|cashBalance)/i,
        kind: 'bctc',
        dataOrigin: 'Cash runway — tiền mặt & chi tiêu HĐKD',
        upstreamFormulas: [175, 177],
        devAction: 'Burn ← P&L/CF; runway #175',
    },
    {
        pattern: /^(eva|economicValueAdded|investedCapital)/i,
        kind: 'calculate',
        dataOrigin: 'EVA = NOPAT − WACC×Invested capital',
        upstreamFormulas: [122, 88, 170],
        devAction: 'EVA ← NOPAT #122 − charge WACC',
    },
    {
        pattern: /^(dol|dfl|dtl|operatingLeverage|financialLeverage)/i,
        kind: 'calculate',
        dataOrigin: 'Đòn bẩy hoạt động / tài chính / tổng hợp',
        upstreamFormulas: [91, 92, 93],
        devAction: 'DOL/DFL/DTL #91–93',
    },
    {
        pattern: /^(creditSpread|rating|defaultProb|pd|lgd)/i,
        kind: 'reference',
        dataOrigin: 'Credit rating agency / CDS spread / historical default',
        upstreamFormulas: [256, 257],
        devAction: 'Spread từ Moody/S&P hoặc #256 credit module',
    },
    {
        pattern: /^(lease|rouAsset|leaseLiability|ifrs16)/i,
        kind: 'bctc',
        dataOrigin: 'IFRS 16 lease schedule — ROU & liability',
        upstreamFormulas: [246, 247],
        devAction: 'Lease module #246–247',
    },
    {
        pattern: /^(periods|n|t|maturity|timeToMaturity|T)/i,
        kind: 'assumption',
        dataOrigin: 'Horizon dự án / đáo hạn instrument',
        upstreamFormulas: [45],
        devAction: 'Periods n cho TVM / options',
    },
    {
        pattern: /^(zScore|z|confidence|var|valueAtRisk)/i,
        kind: 'statistical',
        dataOrigin: 'Phân phối chuẩn — VaR parametric',
        upstreamFormulas: [110, 111],
        devAction: 'z ← confidence level; VaR #110–111',
    },
    {
        pattern: /^(sharpe|sortino|calmar|information)/i,
        kind: 'calculate',
        dataOrigin: 'Risk-adjusted performance ratios',
        upstreamFormulas: [82, 206],
        devAction: 'Sharpe #82 sau Rp & σp',
    },
    {
        pattern: /^(covMatrix|sigmaMatrix|correlationMatrix)/i,
        kind: 'statistical',
        dataOrigin: 'Ma trận cov/corr ước lượng từ returns',
        upstreamFormulas: [76, 77, 79],
        devAction: 'Σ từ pairwise #76 hoặc portfolio #79',
    },
];

export function hintForParamKey(key: string): ParamUpstreamHint | undefined {
    return PARAM_UPSTREAM_HINTS.find((h) => h.pattern.test(key));
}
