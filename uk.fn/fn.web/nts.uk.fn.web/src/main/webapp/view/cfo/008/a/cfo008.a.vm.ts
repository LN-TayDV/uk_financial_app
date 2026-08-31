/**
 * CFO 008 — A: Hoạch định tăng trưởng & Dự phóng (MAIN-CFO-08)
 *
 * BA: .claude/legacy/agents/projects/financial-app/screens/fn-cfo-008/business-analysis.md
 * Phase 0 — chưa có BE/API `/cfo/growth-plan/*` thật. Tab1: EFN (Ross Ch.4, công thức đầy đủ,
 * không rút gọn) + bảng độ nhạy 5 dòng. Tab2: Dupont dự phóng 1 kỳ (8 kỳ thực tế + 1 cột Dự kiến).
 *
 * SỐ LIỆU CANONICAL (BA §10) — KHÔNG tính lại độc lập: DoanhThuNamGoc = 238,9 tỷ, TangTruongDuKien
 * mặc định = 8,2% (YoY thực tế `fn-cfo-001`), SGR = 7,4% (`#146`, KHÔNG tính lại tại màn này),
 * ROE dự kiến ≈ 19,5% = 8,4%×1,47×1,58 (3 nhân tố Dupont dự kiến).
 *
 * **d (TyLeChiTraCoTuc) = 60% — PHẢI khớp `fn-cfo-009`** (cùng batch, dùng chung field d cho
 * SGR/EFN và cổ tức phần dư). Suy từ CFO-01: SGR = ROE×b, ROE=18,5%, SGR=7,4% ⇒ b=0,4 ⇒ d=1−b=0,6.
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {getDialogService} from 'nts.uk.vue.web';
import {computed, ref} from 'vue';
import {
    formatRequestError,
    postFormulaEvaluate,
} from '../../../func/001/a/finance-formulas/utils/finance-formula-api';

export type BienDieuChinh = 'Vay ngắn hạn bổ sung' | 'Giảm tiền mặt';

export interface Cfo008DupontKy {
    ky: string;
    pm: number; // Biên LN ròng %
    vongQuayTS: number; // lần
    donBayTC: number; // lần
    roe: number; // % — auto = pm × vongQuayTS × donBayTC / 100 (pm tính theo %)
    duKien: boolean;
}

const CFO008_A_REG = defineScreenRegistration({
    path: 'cfo/008/a',
    layout: {screenTitle: 'Hoạch định tăng trưởng & Dự phóng'},
});

// CANONICAL — khớp fn-cfo-001 (BA §10), KHÔNG tính lại
const S0_DOANH_THU_NAM_GOC = 238_900_000_000;
const SGR = 7.4; // % — #146, tham chiếu, không tính lại

// d (TyLeChiTraCoTuc) — PHẢI khớp fn-cfo-009, suy từ SGR=ROE×b (BA §10 fn-cfo-001: ROE=18,5%, SGR=7,4%⇒b=0,4)
const D_TY_LE_CHI_TRA_CO_TUC = 60; // %

// Tham số BCTC — mock hợp lý (chưa có nguồn thật, TODO BE); tuning để SGR≈EFN=0 đúng định nghĩa
const A_S_TY_SO_TAI_SAN = 65; // %
const L_S_TY_SO_NO_TU_PHAT_SINH = 18; // %
const PM_BIEN_LN_RONG = 8.2; // % — khớp Biên LN ròng CFO-01

// Dupont dự phóng "chốt" — ROE dự kiến ≈ 19,5% = 8,4%×1,47×1,58 (BA §10)
const PM_DU_KIEN = 8.4; // %
const VONG_QUAY_TS_DU_KIEN = 1.47;
const DON_BAY_TC_DU_KIEN = 1.58;

// 8 kỳ thực tế (nối tiếp spine CFO-01) — kỳ cuối 2026-Q2 ≈ ROE 18,5% canonical
const DUPONT_HISTORY: Cfo008DupontKy[] = [
    {ky: '2024-Q3', pm: 7.6, vongQuayTS: 1.32, donBayTC: 1.50, roe: 15.05, duKien: false},
    {ky: '2024-Q4', pm: 7.7, vongQuayTS: 1.34, donBayTC: 1.53, roe: 15.80, duKien: false},
    {ky: '2025-Q1', pm: 7.8, vongQuayTS: 1.36, donBayTC: 1.55, roe: 16.43, duKien: false},
    {ky: '2025-Q2', pm: 7.9, vongQuayTS: 1.37, donBayTC: 1.56, roe: 16.88, duKien: false},
    {ky: '2025-Q3', pm: 8.0, vongQuayTS: 1.38, donBayTC: 1.57, roe: 17.34, duKien: false},
    {ky: '2025-Q4', pm: 8.0, vongQuayTS: 1.40, donBayTC: 1.58, roe: 17.70, duKien: false},
    {ky: '2026-Q1', pm: 8.1, vongQuayTS: 1.41, donBayTC: 1.59, roe: 18.17, duKien: false},
    {ky: '2026-Q2', pm: 8.2, vongQuayTS: 1.42, donBayTC: 1.588, roe: 18.49, duKien: false},
];

@Bean(CFO008_A_REG)
export class Cfo008A extends ScreenModel {
    readonly activeTab = ref<'efn' | 'dupont'>('efn');
    readonly tabs = [
        {id: 'efn', title: 'EFN & Pro forma'},
        {id: 'dupont', title: 'Dự phóng ROE/Dupont'},
    ];

    readonly tangTruongDuKien = ref(8.2);
    // BienDieuChinh (The Plug, BA §5 — BB) — cách cân đối khi EFN ≠ 0: vay ngắn hạn bổ sung hoặc giảm tiền mặt
    readonly bienDieuChinh = ref<BienDieuChinh>('Vay ngắn hạn bổ sung');

    readonly s0 = S0_DOANH_THU_NAM_GOC;
    readonly sgr = SGR;
    readonly d = D_TY_LE_CHI_TRA_CO_TUC;
    readonly aS = A_S_TY_SO_TAI_SAN;
    readonly lS = L_S_TY_SO_NO_TU_PHAT_SINH;
    readonly pm = PM_BIEN_LN_RONG;
    readonly history = DUPONT_HISTORY;
    readonly pmDuKien = PM_DU_KIEN;
    readonly vongQuayTSDuKien = VONG_QUAY_TS_DU_KIEN;
    readonly donBayTCDuKien = DON_BAY_TC_DU_KIEN;
    readonly beRoeDuKienPct = ref<number | null>(null);
    readonly beDupontNote = ref('');

    readonly deltaS = computed(() => this.s0 * (this.tangTruongDuKien.value / 100));
    readonly s1 = computed(() => this.s0 * (1 + this.tangTruongDuKien.value / 100));

    // EFN = (A/S)·ΔS − (L/S)·ΔS − PM·S1·(1−d) — Ross Ch.4, không rút gọn (BA rule §8.1)
    readonly efn = computed(() => {
        const dS = this.deltaS.value;
        const taiSanTang = (this.aS / 100) * dS;
        const noTuPhatSinhTang = (this.lS / 100) * dS;
        const loiNhuanGiuLai = (this.pm / 100) * this.s1.value * (1 - this.d / 100);
        return taiSanTang - noTuPhatSinhTang - loiNhuanGiuLai;
    });

    readonly efnDuong = computed(() => this.efn.value > 0);

    readonly bangDoNhay = computed(() => {
        const dsG = [5, 7.4, 8.2, 10, 15];
        return dsG.map((g) => {
            const dS = this.s0 * (g / 100);
            const s1 = this.s0 * (1 + g / 100);
            const efn = (this.aS / 100) * dS - (this.lS / 100) * dS - (this.pm / 100) * s1 * (1 - this.d / 100);
            return {tangTruong: g, efn};
        });
    });

    readonly roeDuKien = computed(
        () =>
            this.beRoeDuKienPct.value ??
            (this.pmDuKien / 100) * this.vongQuayTSDuKien * this.donBayTCDuKien * 100,
    );

    readonly dupontChartOption = computed(() => ({
        grid: {left: 48, right: 16, top: 24, bottom: 32},
        tooltip: {trigger: 'axis' as const},
        xAxis: {type: 'category' as const, data: [...this.history.map((h) => h.ky), '2026-Q3 (Dự kiến)']},
        yAxis: {type: 'value' as const, name: '%'},
        series: [
            {
                name: 'ROE thực tế',
                type: 'line' as const,
                data: [...this.history.map((h) => h.roe), null],
            },
            {
                name: 'ROE dự kiến',
                type: 'line' as const,
                lineStyle: {type: 'dashed' as const},
                data: [...this.history.map(() => null), this.roeDuKien.value],
            },
        ],
    }));

    init(): void {
    }

    mount(): void {
        void this.refreshDupontRoeFromFormula30();
    }

    destroy(): void {
    }

    /** Dupont dự phóng → #30 (PM×AT×EM); fallback local khi API lỗi. */
    async refreshDupontRoeFromFormula30(): Promise<void> {
        const profitMargin = this.pmDuKien / 100;
        try {
            const res = await postFormulaEvaluate({
                formulaNumber: 30,
                params: {
                    profitMargin,
                    assetTurnover: this.vongQuayTSDuKien,
                    equityMultiplier: this.donBayTCDuKien,
                },
            });
            const raw = res.result ?? (res as {value?: number}).value;
            if (res.supported !== false && typeof raw === 'number' && Number.isFinite(raw)) {
                this.beRoeDuKienPct.value = raw * 100;
                this.beDupontNote.value = 'ROE dự kiến ← evaluate #30';
                return;
            }
            this.beRoeDuKienPct.value = null;
            this.beDupontNote.value = res.message || 'evaluate #30 lỗi — dùng local PM×AT×EM';
        } catch (e) {
            this.beRoeDuKienPct.value = null;
            this.beDupontNote.value = formatRequestError(e);
        }
    }

    /** ? Explain EFN — UI-EXPLAIN, giải thích bằng lời, không hiện ký hiệu công thức trên UI */
    async explainEfn(): Promise<void> {
        const message = this.efnDuong.value
            ? `Doanh thu dự kiến tăng ${this.tangTruongDuKien.value}% (vượt tăng trưởng bền vững ${this.sgr}%) khiến tài sản cần tăng nhiều hơn phần nợ tự phát sinh và lợi nhuận giữ lại có thể bù đắp — cần huy động thêm vốn ngoài khoảng ${this.efn.value.toLocaleString('vi-VN')} ₫.`
            : `Ở mức tăng trưởng ${this.tangTruongDuKien.value}%, nợ tự phát sinh và lợi nhuận giữ lại đã đủ tài trợ tài sản tăng thêm — không cần huy động vốn ngoài.`;
        await getDialogService().info({message});
    }

    /** ? Explain ROE dự kiến — UI-EXPLAIN, giải thích bằng lời */
    async explainRoeDuKien(): Promise<void> {
        await getDialogService().info({
            message: `ROE dự kiến chiếu tiếp bảng Dupont sang kỳ tới bằng 3 nhân tố dự kiến (biên lợi nhuận ròng, vòng quay tài sản, đòn bẩy tài chính) — không phải dự báo nhiều kỳ, chỉ 1 kỳ ngay sau kỳ hiện tại.`,
        });
    }

    /** ← MAIN-CFO-01 — chưa bootstrap, no-op Phase 2 */
    goToRoe(): void {
        // TODO: kích hoạt navigateToScreenId('CFO001_A') khi fn-cfo-001 bootstrap
    }

    /** → Kiểm tra hạn mức tín dụng (MAIN-CFO-05) — chưa bootstrap, no-op Phase 2 */
    goToCreditLimit(): void {
        // TODO: kích hoạt navigateToScreenId('CFO005_A') khi fn-cfo-005 bootstrap
    }

    /** OP-03: xuất Excel client-side từ mock hiện tại — chưa phải blob BE thật */
    exportExcel(): void {
        // TODO BE: thay bằng gọi API export Excel thật (blob response) khi có backend
        const header = 'Tăng trưởng DT,EFN (₫)\n';
        const rows = this.bangDoNhay.value.map((r) => `${r.tangTruong}%,${r.efn.toFixed(0)}`).join('\n');
        const blob = new Blob([header + rows], {type: 'text/csv;charset=utf-8;'});
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'hoach-dinh-tang-truong-efn.csv';
        link.click();
        URL.revokeObjectURL(url);
    }
}
