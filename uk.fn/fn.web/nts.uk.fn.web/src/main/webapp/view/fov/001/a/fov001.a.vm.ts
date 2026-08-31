/**
 * FOV 001 — A: Dashboard tổng quan
 *
 * 5 đèn tín hiệu — Thanh khoản/Hiệu quả/Đòn bẩy/Sinh lời tính thật qua fn-func
 * (`ctx/func/formula/evaluate` #11/#20/#456/#474), input demo cố định vì chưa có BE
 * lưu BCTC (xem README nhóm fov + scan-report fn-fov-001). "Tuân thủ pháp lý" suy ra
 * từ D/E (#456) so ngưỡng QĐ13/2018 ≤3, không gọi thêm API. Notification NĐ132 (trần
 * lãi vay 30% EBITDA) chưa có formula/input nguồn — giữ mock, TODO khi có BE thật.
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {useAjax} from 'nts.uk.vue.web';
import {ref} from 'vue';

export interface DashboardSignal {
    id: string;
    label: string;
    value: string;
    delta?: string;
    tone: 'neutral' | 'up' | 'down' | 'warn';
}

export interface DashboardNotification {
    id: string;
    message: string;
    level: 'info' | 'warn' | 'danger';
}

interface FormulaEvaluateResponse {
    formulaNumber: number;
    phase: number;
    supported: boolean;
    result: number | null;
    message: string | null;
}

const FOV001_A_REG = defineScreenRegistration({
    path: 'fov/001/a',
    layout: {screenTitle: 'Dashboard tổng quan'},
});

// Input demo cố định (chưa có nguồn BCTC thật) — khớp default trong FormulaEvaluatePhase1/5.java
const DEMO_INPUT = {
    currentAssets: 100,
    currentLiabilities: 40,
    sales: 500,
    totalAssets: 1000,
    debt: 400,
    equity: 600,
    netIncome: 120,
};

function toneByThreshold(value: number | null, upFrom: number, warnFrom: number, higherIsBetter: boolean): DashboardSignal['tone'] {
    if (value == null) return 'neutral';
    if (higherIsBetter) {
        if (value >= upFrom) return 'up';
        if (value >= warnFrom) return 'warn';
        return 'down';
    }
    if (value <= upFrom) return 'up';
    if (value <= warnFrom) return 'warn';
    return 'down';
}

@Bean(FOV001_A_REG)
export class Fov001A extends ScreenModel {
    readonly company = ref('DN001');
    readonly period = ref('2026/06');

    readonly signals = ref<DashboardSignal[]>([
        {id: 'liquidity', label: 'Thanh khoản', value: '—', tone: 'neutral'},
        {id: 'efficiency', label: 'Hiệu quả', value: '—', tone: 'neutral'},
        {id: 'leverage', label: 'Đòn bẩy', value: '—', tone: 'neutral'},
        {id: 'profitability', label: 'Sinh lời', value: '—', tone: 'neutral'},
        {id: 'compliance', label: 'Tuân thủ pháp lý', value: '2 cảnh báo', tone: 'neutral'},
    ]);

    readonly notifications = ref<DashboardNotification[]>([
        {id: 'n1', message: 'Lãi vay đã dùng 82% trần 30% EBITDA (NĐ 132/2020)', level: 'warn'},
        {id: 'n2', message: 'D/E hiện tại 1.4 — chưa vượt ngưỡng tham chiếu 3 (QĐ 13/2018)', level: 'info'},
        {id: 'n3', message: 'Khoản vay NH Á Châu quá hạn 12 ngày', level: 'danger'},
    ]);

    private readonly currentRatioAjax = useAjax<FormulaEvaluateResponse>();
    private readonly assetTurnoverAjax = useAjax<FormulaEvaluateResponse>();
    private readonly debtEquityAjax = useAjax<FormulaEvaluateResponse>();
    private readonly roeAjax = useAjax<FormulaEvaluateResponse>();

    init(): void {
    }

    mount(): void {
        void this.loadSignals();
    }

    destroy(): void {
    }

    private setSignal(id: string, value: string, tone: DashboardSignal['tone']): void {
        const signal = this.signals.value.find((s) => s.id === id);
        if (signal) {
            signal.value = value;
            signal.tone = tone;
        }
    }

    async loadSignals(): Promise<void> {
        const evaluate = async (
            ajax: typeof this.currentRatioAjax,
            formulaNumber: number,
            params: Record<string, number>,
        ): Promise<number | null> => {
            try {
                const res = await ajax.execute('ctx/func/formula/evaluate', {formulaNumber, params});
                return res.supported ? res.result : null;
            } catch {
                return null;
            }
        };

        const [currentRatio, assetTurnover, debtEquity, roe] = await Promise.all([
            evaluate(this.currentRatioAjax, 11, {
                currentAssets: DEMO_INPUT.currentAssets,
                currentLiabilities: DEMO_INPUT.currentLiabilities,
            }),
            evaluate(this.assetTurnoverAjax, 20, {sales: DEMO_INPUT.sales, totalAssets: DEMO_INPUT.totalAssets}),
            evaluate(this.debtEquityAjax, 456, {debt: DEMO_INPUT.debt, equity: DEMO_INPUT.equity}),
            evaluate(this.roeAjax, 474, {netIncome: DEMO_INPUT.netIncome, equity: DEMO_INPUT.equity}),
        ]);

        this.setSignal(
            'liquidity',
            currentRatio != null ? `${currentRatio.toFixed(2)} lần` : '—',
            toneByThreshold(currentRatio, 1.5, 1.0, true),
        );
        this.setSignal(
            'efficiency',
            assetTurnover != null ? `${assetTurnover.toFixed(2)} lần` : '—',
            toneByThreshold(assetTurnover, 1.0, 0.5, true),
        );
        this.setSignal(
            'leverage',
            debtEquity != null ? `D/E ${debtEquity.toFixed(2)}` : '—',
            toneByThreshold(debtEquity, 1.0, 2.0, false),
        );
        this.setSignal(
            'profitability',
            roe != null ? `ROE ${(roe * 100).toFixed(1)}%` : '—',
            toneByThreshold(roe, 0.15, 0.08, true),
        );
        const complianceTone: DashboardSignal['tone'] =
            debtEquity == null ? 'neutral' : debtEquity >= 3 ? 'down' : debtEquity >= 1 ? 'warn' : 'up';
        this.setSignal(
            'compliance',
            this.signals.value.find((s) => s.id === 'compliance')?.value ?? '2 cảnh báo',
            complianceTone,
        );
    }
}
