/**
 * FRP 002 — A: Dòng tiền
 *
 * - Dòng tiền thực tế: API `ctx/ffr/cashflow/actual` — hiện trả fake data (xem TODO ở
 *   FakeCashFlowActualRepository), user có thể ghi đè bằng "Lưu".
 * - Dự báo dòng tiền: time-series thật (bảng hạng mục × kỳ + chart số dư), API
 *   `ctx/ffr/cashflow/series` — hiện fake data (xem TODO ở FakeCashFlowForecastSeriesRepository).
 *   Bảng dạng hạng mục=hàng/kỳ=cột theo đúng mẫu 13-week cash flow forecast của treasury
 *   (không phải kỳ=hàng) — dễ đọc xu hướng từng hạng mục qua thời gian.
 * - FCF / Miller-Orr: công thức thật, gọi trực tiếp `ctx/func/formula/*` (fn-func #10, #180-182)
 *   — cùng webapp `fn`, không cần webAppId.
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {useAjax, type GridColumn} from 'nts.uk.vue.web';
import {computed, ref} from 'vue';

const FRP002_A_REG = defineScreenRegistration({
    path: 'frp/002/a',
    layout: {screenTitle: 'Dòng tiền'},
});

const SERIES_CATEGORIES: {key: string; label: string}[] = [
    {key: 'CUSTOMER_RECEIPTS', label: 'Thu tiền khách hàng'},
    {key: 'OTHER_INCOME', label: 'Thu khác'},
    {key: 'PAYROLL', label: 'Chi lương'},
    {key: 'SUPPLIER_PAYMENTS', label: 'Chi nhà cung cấp'},
    {key: 'TAX_PAYMENTS', label: 'Thuế'},
    {key: 'OTHER_EXPENSE', label: 'Chi khác'},
];

interface CashFlowActualDto {
    period: string;
    cfo: number | null;
    cfi: number | null;
    cff: number | null;
    capex: number | null;
    changeNwc: number | null;
}

interface CashFlowSettingDto {
    transactionCost: number | null;
    cashFlowVariance: number | null;
    opportunityCost: number | null;
    lowerLimit: number | null;
    configured: boolean;
}

interface FormulaEvaluateResponse {
    formulaNumber: number;
    phase: number;
    supported: boolean;
    result: number | null;
    message: string | null;
}

interface CashFlowSeriesPointDto {
    periodLabel: string;
    categoryAmounts: Record<string, number>;
    totalInflow: number;
    totalOutflow: number;
    netChange: number;
    balance: number;
}

interface CashFlowForecastSeriesDto {
    granularity: string;
    points: CashFlowSeriesPointDto[];
}

@Bean(FRP002_A_REG)
export class Frp002A extends ScreenModel {
    readonly activeTab = ref('dong-tien-thuc-te');
    readonly tabs: {id: string; title: string}[] = [
        {id: 'dong-tien-thuc-te', title: 'Dòng tiền thực tế'},
        {id: 'du-bao-dong-tien', title: 'Dự báo dòng tiền'},
        {id: 'fcf', title: 'Dòng tiền tự do (FCF)'},
        {id: 'so-du-toi-uu', title: 'Số dư tiền mặt tối ưu'},
    ];

    readonly period = ref('2026/06');

    // Dòng tiền thực tế (CFO/CFI/CFF — hiện fake data, xem TODO ở BE)
    readonly cfo = ref<number | null>(null);
    readonly cfi = ref<number | null>(null);
    readonly cff = ref<number | null>(null);
    readonly actualNetChange = computed(() => {
        if (this.cfo.value == null || this.cfi.value == null || this.cff.value == null) return null;
        return this.cfo.value + this.cfi.value + this.cff.value;
    });

    // Dự báo dòng tiền — time-series (ngày/tháng/quý/năm × hạng mục, hiện fake data)
    readonly seriesGranularity = ref('DAY');
    readonly seriesBucketCount = ref(13);
    readonly seriesReferenceDate = ref('2026/06/30');
    readonly seriesRows = ref<Record<string, unknown>[]>([]);
    readonly seriesColumns = ref<GridColumn[]>([{key: 'rowLabel', header: 'Hạng mục', width: 170}]);
    readonly seriesChartPoints = ref<{label: string; balance: number}[]>([]);

    // FCF = OCF − Capex − ΔNWC (công thức #10, tính thật qua fn-func)
    readonly capex = ref<number | null>(null);
    readonly changeNwc = ref<number | null>(null);
    readonly fcfResult = ref<number | null>(null);

    // Số dư tiền mặt tối ưu — Miller-Orr (công thức #180-182, tính thật qua fn-func)
    readonly lowerLimit = ref<number | null>(null);
    readonly returnPoint = ref<number | null>(null);
    readonly upperLimit = ref<number | null>(null);
    readonly millerOrrConfigured = ref(false);

    private readonly actualAjax = useAjax<CashFlowActualDto>();
    private readonly settingAjax = useAjax<CashFlowSettingDto>();
    private readonly fcfEvaluateAjax = useAjax<FormulaEvaluateResponse>();
    private readonly returnPointAjax = useAjax<FormulaEvaluateResponse>();
    private readonly upperLimitAjax = useAjax<FormulaEvaluateResponse>();
    private readonly millerOrrSpreadAjax = useAjax<number>();
    private readonly seriesAjax = useAjax<CashFlowForecastSeriesDto>();

    init(): void {
    }

    mount(): void {
        void this.loadActual();
        void this.calculateMillerOrr();
        void this.loadSeries();
    }

    destroy(): void {
    }

    async loadActual(): Promise<void> {
        const dto = await this.actualAjax.execute(
            `ctx/ffr/cashflow/actual?period=${encodeURIComponent(this.period.value)}`,
        );
        this.cfo.value = dto.cfo;
        this.cfi.value = dto.cfi;
        this.cff.value = dto.cff;
        this.capex.value = dto.capex;
        this.changeNwc.value = dto.changeNwc;
    }

    async saveActual(): Promise<void> {
        await this.actualAjax.execute('ctx/ffr/cashflow/actual/save', {
            period: this.period.value,
            cfo: this.cfo.value,
            cfi: this.cfi.value,
            cff: this.cff.value,
            capex: this.capex.value,
            changeNwc: this.changeNwc.value,
        });
    }

    async loadSeries(): Promise<void> {
        const [year, month, day] = this.seriesReferenceDate.value.split('/').map(Number);
        const dto = await this.seriesAjax.execute('ctx/ffr/cashflow/series', {
            granularity: this.seriesGranularity.value,
            year,
            month,
            day,
            bucketCount: this.seriesBucketCount.value,
        });

        this.seriesColumns.value = [
            {key: 'rowLabel', header: 'Hạng mục', width: 170},
            ...dto.points.map((p): GridColumn => ({key: p.periodLabel, header: p.periodLabel, width: 90})),
        ];

        const row = (label: string, pick: (p: CashFlowSeriesPointDto) => number): Record<string, unknown> => {
            const r: Record<string, unknown> = {rowLabel: label};
            dto.points.forEach((p) => {
                r[p.periodLabel] = pick(p);
            });
            return r;
        };

        this.seriesRows.value = [
            ...SERIES_CATEGORIES.map((c) => row(c.label, (p) => p.categoryAmounts[c.key] ?? 0)),
            row('Tổng vào', (p) => p.totalInflow),
            row('Tổng ra', (p) => p.totalOutflow),
            row('Dòng tiền ròng', (p) => p.netChange),
            row('Số dư cuối kỳ', (p) => p.balance),
        ];

        this.seriesChartPoints.value = dto.points.map((p) => ({label: p.periodLabel, balance: p.balance}));
    }

    async calculateFcf(): Promise<void> {
        if (this.cfo.value == null || this.capex.value == null || this.changeNwc.value == null) {
            this.fcfResult.value = null;
            return;
        }
        const res = await this.fcfEvaluateAjax.execute('ctx/func/formula/evaluate', {
            formulaNumber: 10,
            params: {
                ocf: this.cfo.value,
                capitalSpending: this.capex.value,
                changeNwc: this.changeNwc.value,
            },
        });
        this.fcfResult.value = res.supported ? res.result : null;
    }

    async calculateMillerOrr(): Promise<void> {
        const setting = await this.settingAjax.execute('ctx/ffr/cashflow/setting');
        this.millerOrrConfigured.value = setting.configured;
        if (!setting.configured) {
            this.lowerLimit.value = null;
            this.returnPoint.value = null;
            this.upperLimit.value = null;
            return;
        }
        this.lowerLimit.value = setting.lowerLimit;
        const spread = await this.millerOrrSpreadAjax.execute('ctx/func/formula/miller-orr-spread', {
            transactionCost: setting.transactionCost,
            cashFlowVariance: setting.cashFlowVariance,
            opportunityCost: setting.opportunityCost,
        });
        const [returnPointRes, upperLimitRes] = await Promise.all([
            this.returnPointAjax.execute('ctx/func/formula/evaluate', {
                formulaNumber: 181,
                params: {lowerLimit: setting.lowerLimit, spread},
            }),
            this.upperLimitAjax.execute('ctx/func/formula/evaluate', {
                formulaNumber: 182,
                params: {lowerLimit: setting.lowerLimit, spread},
            }),
        ]);
        this.returnPoint.value = returnPointRes.supported ? returnPointRes.result : null;
        this.upperLimit.value = upperLimitRes.supported ? upperLimitRes.result : null;
    }
}
