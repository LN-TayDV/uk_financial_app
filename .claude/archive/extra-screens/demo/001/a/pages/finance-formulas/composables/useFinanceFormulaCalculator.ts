import {computed, ref} from 'vue';
import {
    fetchFormulaCatalog,
    fmtNum,
    type FormulaCatalogInfo,
    postApvDebtScenarios,
    postBlackScholesCall,
    postDebtScenarios,
    postDollarVar,
    postGordonGrowth,
    postIntegratedAnalysis,
    postMaxApv,
    postMinWacc,
    postNpv,
    postRebalanceTangency,
} from '@view/demo/001/a/pages/finance-formulas/utils/finance-formula-api';

export function useFinanceFormulaCalculator() {
    const activeTab = ref('all-formulas');
    const status = ref('Sẵn sàng — cần fn server + ctx/func/formula WS');
    const loading = ref(false);
    const catalogInfo = ref<FormulaCatalogInfo | null>(null);
    const lastJson = ref('');

    // Quick formulas
    const gordon = ref({dividend1: 2, requiredReturn: 0.1, growth: 0.04});
    const npv = ref({rate: 0.08, cashFlows: '100,-50,-50,-50'});
    const bsm = ref({spot: 42, strike: 40, riskFreeRate: 0.1, timeToMaturity: 0.5, volatility: 0.2, dividendYield: 0});
    const dollarVar = ref({portfolioValue: 100000, meanReturn: 0, stdDev: 0.02, zScore: 1.645});
    const quickResult = ref<Record<string, unknown> | null>(null);

    // Capital structure
    const capital = ref({
        ebit: 200,
        firmValue: 1000,
        sharesOutstanding: 50,
        costOfDebt: 0.06,
        taxRate: 0.3,
        riskFreeRate: 0.03,
        unleveredBeta: 1.0,
        marketReturn: 0.1,
    });
    const baselineDebt = ref(400);
    const debtLevels = ref('0,200,400,600,800');
    const leverageResults = ref<unknown[]>([]);
    const minWaccResult = ref<Record<string, unknown> | null>(null);

    // APV
    const apv = ref({
        ufcf1: 100,
        ufcf2: 110,
        unleveredCost: 0.1,
        discountRate: 0.08,
        directDistressFraction: 0.15,
        indirectDistressPv: 5,
    });
    const maxApvResult = ref<Record<string, unknown> | null>(null);
    const apvSweep = ref<unknown[]>([]);

    // Portfolio
    const portfolio = ref({
        w1: 0.6,
        w2: 0.4,
        r1: 0.12,
        r2: 0.08,
        cov11: 0.04,
        cov12: 0.006,
        cov22: 0.09,
        std1: 0.2,
        std2: 0.3,
        beta1: 1.1,
        beta2: 0.8,
        riskFree: 0.03,
        portfolioValue: 1000000,
    });
    const rebalanceResult = ref<Record<string, unknown> | null>(null);

    const capitalInputPayload = () => ({
        ebit: capital.value.ebit,
        firmValue: capital.value.firmValue,
        sharesOutstanding: capital.value.sharesOutstanding,
        sharePrice: null,
        costOfDebt: capital.value.costOfDebt,
        taxRate: capital.value.taxRate,
        preferredDividends: 0,
        riskFreeRate: capital.value.riskFreeRate,
        unleveredBeta: capital.value.unleveredBeta,
        marketReturn: capital.value.marketReturn,
        ebitda: null,
    });

    const parseDebtLevels = (): number[] =>
        debtLevels.value.split(',').map((s) => Number(s.trim())).filter((n) => !Number.isNaN(n));

    const apvOverlayPayload = () => ({
        unleveredFreeCashFlows: [apv.value.ufcf1, apv.value.ufcf2],
        unleveredCostOfCapital: apv.value.unleveredCost,
        shieldAndDistressDiscountRate: apv.value.discountRate,
        directDistressCostFraction: apv.value.directDistressFraction,
        indirectDistressCostPv: apv.value.indirectDistressPv,
    });

    const portfolioInputPayload = () => ({
        currentWeights: [portfolio.value.w1, portfolio.value.w2],
        expectedReturns: [portfolio.value.r1, portfolio.value.r2],
        covarianceMatrix: [
            [portfolio.value.cov11, portfolio.value.cov12],
            [portfolio.value.cov12, portfolio.value.cov22],
        ],
        assetStdDevs: [portfolio.value.std1, portfolio.value.std2],
        assetBetas: [portfolio.value.beta1, portfolio.value.beta2],
        riskFreeRate: portfolio.value.riskFree,
        portfolioValue: portfolio.value.portfolioValue,
        zScoreForVar: 1.645,
    });

    const run = async (label: string, fn: () => Promise<unknown>): Promise<void> => {
        loading.value = true;
        status.value = `${label}…`;
        try {
            const result = await fn();
            lastJson.value = JSON.stringify(result, null, 2);
            status.value = `${label} —OK`;
        } catch (e) {
            status.value = `${label} — lỗi: ${String(e)}`;
            lastJson.value = '';
        } finally {
            loading.value = false;
        }
    };

    const loadCatalog = async () =>
        run('Tải catalog', async () => {
            const info = await fetchFormulaCatalog();
            catalogInfo.value = info;
            return info;
        });

    const calcGordon = async () =>
        run('Mô hình Gordon', async () => {
            const r = await postGordonGrowth(gordon.value);
            quickResult.value = {price: r};
            return r;
        });

    const calcNpv = async () =>
        run('NPV', async () => {
            const flows = npv.value.cashFlows.split(',').map((s) => Number(s.trim()));
            const r = await postNpv({rate: npv.value.rate, cashFlows: flows});
            quickResult.value = {npv: r};
            return r;
        });

    const calcBsm = async () =>
        run('Quyền mua BSM', async () => {
            const r = await postBlackScholesCall(bsm.value);
            quickResult.value = {callPrice: r};
            return r;
        });

    const calcVar = async () =>
        run('VaR danh mục', async () => {
            const r = await postDollarVar(dollarVar.value);
            quickResult.value = {dollarVar: r};
            return r;
        });

    const runDebtScenarios = async () =>
        run('Kịch bản nợ', async () => {
            const body = {
                input: capitalInputPayload(),
                baselineDebt: baselineDebt.value,
                targetDebtLevels: parseDebtLevels(),
            };
            const r = await postDebtScenarios(body);
            leverageResults.value = r;
            return r;
        });

    const runMinWacc = async () =>
        run('WACC tối thiểu', async () => {
            const body = {
                input: capitalInputPayload(),
                baselineDebt: baselineDebt.value,
                targetDebtLevels: parseDebtLevels(),
            };
            const r = await postMinWacc(body);
            minWaccResult.value = r;
            return r;
        });

    const runMaxApv = async () =>
        run('APV tối đa', async () => {
            const body = {
                input: capitalInputPayload(),
                baselineDebt: baselineDebt.value,
                targetDebtLevels: parseDebtLevels(),
                apvOverlay: apvOverlayPayload(),
            };
            const r = await postMaxApv(body);
            maxApvResult.value = r;
            return r;
        });

    const runApvSweep = async () =>
        run('Quét nợ APV', async () => {
            const body = {
                input: capitalInputPayload(),
                baselineDebt: baselineDebt.value,
                targetDebtLevels: parseDebtLevels(),
                apvOverlay: apvOverlayPayload(),
            };
            const r = await postApvDebtScenarios(body);
            apvSweep.value = r;
            return r;
        });

    const runRebalanceTangency = async () =>
        run('Tái cân bằng tangency', async () => {
            const r = await postRebalanceTangency(portfolioInputPayload());
            rebalanceResult.value = r;
            return r;
        });

    const runIntegrated = async () =>
        run('Phân tích tích hợp', async () => {
            const body = {
                capitalInput: capitalInputPayload(),
                baselineDebt: baselineDebt.value,
                targetDebtLevels: parseDebtLevels(),
                apvOverlay: apvOverlayPayload(),
                portfolioInput: portfolioInputPayload(),
            };
            return postIntegratedAnalysis(body);
        });

    const resultRows = computed(() => [
        {label: 'tab', value: activeTab.value},
        {label: 'status', value: status.value},
        {
            label: 'catalog',
            value: catalogInfo.value ? `#${catalogInfo.value.minFormula}—${catalogInfo.value.maxFormula}` : '—'
        },
        {label: 'loading', value: String(loading.value)},
    ]);

    const leverageTableRows = computed(() =>
        (leverageResults.value as Record<string, unknown>[]).map((row) => ({
            debt: fmtNum(row.debt),
            wacc: fmtNum(row.wacc, 6),
            eps: fmtNum(row.eps, 4),
            dfl: fmtNum(row.dfl, 4),
            distress: fmtNum(row.distressProbability, 4),
        })),
    );

    const apvTableRows = computed(() =>
        (apvSweep.value as Record<string, unknown>[]).map((row) => ({
            debt: fmtNum(row.debt),
            apvFull: fmtNum(row.apvFull, 2),
            wacc: fmtNum(row.wacc, 6),
            pvTaxShield: fmtNum(row.pvTaxShield, 2),
            pvDistress: fmtNum(row.pvDistressCost, 2),
        })),
    );

    const rebalanceTrades = computed(() => {
        const trades = (rebalanceResult.value?.rebalanceTrades ?? []) as Record<string, unknown>[];
        return trades.map((t) => ({
            asset: fmtNum(t.assetIndex, 0),
            from: fmtNum(t.currentWeight, 4),
            to: fmtNum(t.targetWeight, 4),
            trade: fmtNum(t.tradeAmount, 0),
        }));
    });

    return {
        activeTab,
        status,
        loading,
        catalogInfo,
        lastJson,
        gordon,
        npv,
        bsm,
        dollarVar,
        quickResult,
        capital,
        baselineDebt,
        debtLevels,
        leverageResults,
        minWaccResult,
        apv,
        maxApvResult,
        apvSweep,
        portfolio,
        rebalanceResult,
        resultRows,
        leverageTableRows,
        apvTableRows,
        rebalanceTrades,
        fmtNum,
        loadCatalog,
        calcGordon,
        calcNpv,
        calcBsm,
        calcVar,
        runDebtScenarios,
        runMinWacc,
        runMaxApv,
        runApvSweep,
        runRebalanceTangency,
        runIntegrated,
    };
}
