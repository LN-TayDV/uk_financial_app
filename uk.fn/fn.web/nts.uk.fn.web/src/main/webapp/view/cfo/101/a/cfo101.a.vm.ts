/**
 * CFO 101 — A: Tham số WACC & CAPM (SET-CFO-01)
 *
 * BA: .claude/legacy/agents/projects/financial-app/screens/fn-cfo-101/business-analysis.md
 * Phase 0 — chưa có BE/API `/settings/cfo/wacc` thật. Mock 3 card (CAPM / Cơ cấu & nợ / Kết quả)
 * + panel Hamada relever Beta + thẻ trần lãi vay NĐ 132/2020. Card "Kết quả" tính LIVE qua
 * computed — badge "Xem trước — chưa Lưu" khi form dirty (đúng UAT-SETCFO01-02).
 *
 * SỐ LIỆU CANONICAL — dùng chung toàn module CFO, KHÔNG bịa lại: WACC = 11,15%, Re = 12,825%.
 * `ThueSuatTNDN` đọc theo giá trị đã "chốt" ở `fn-sys-102` (20%) — mock độc lập, hard-code lại
 * 20% ở đây vì module CFO chưa có kết nối cross-module thật với SYS.
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {getDialogService} from 'nts.uk.vue.web';
import {computed, ref, watch} from 'vue';
import {formatRequestError, postFormulaEvaluate,} from '../../../func/001/a/finance-formulas/utils/finance-formula-api';

export interface Cfo101CapmForm {
    rf: number; // Lãi suất phi rủi ro (Rf) %
    rmRf: number; // Phần bù rủi ro thị trường (Rm−Rf) %
    beta: number; // Hệ số beta (β)
    dv: number; // Nợ/(Nợ+VCSH) — D/V %
    rdPreTax: number; // Chi phí vay trước thuế (Rd) %
}

export interface Cfo101HistoricalCapm {
    period: string;
    rf: number;
    rmRf: number;
    beta: number;
    dv: number;
    rdPreTax: number;
}

export interface Cfo101HistoricalResult {
    period: string;
    re: number;
    rdAfterTax: number;
    wacc: number;
}

const CFO101_A_REG = defineScreenRegistration({
    path: 'cfo/101/a',
    layout: {screenTitle: 'Tham số WACC & CAPM'},
});

// TODO BE: đọc readonly từ GET /settings/sys/tax-model (fn-sys-102) khi có API cross-module thật
const THUE_SUAT_TNDN = 20;

// TODO BE: nạp từ BCTC thật qua API khi có backend — hiện mock cố định (NĐ 132/2020 trần lãi vay)
const EBITDA_KY = 45_000_000_000;
const LAI_VAY_THUC_TE = 15_000_000_000;

// 3 kỳ lịch sử readonly (BA §9 — cột đa kỳ, chưa phải kho lưu trữ dài hạn)
const HISTORY_CAPM: Cfo101HistoricalCapm[] = [
    {period: '2025-Q3', rf: 3.9, rmRf: 7.2, beta: 1.08, dv: 32, rdPreTax: 9.4},
    {period: '2025-Q4', rf: 4.0, rmRf: 7.3, beta: 1.1, dv: 33, rdPreTax: 9.6},
    {period: '2026-Q1', rf: 4.1, rmRf: 7.4, beta: 1.12, dv: 34, rdPreTax: 9.7},
];

// Kết quả lịch sử — cùng phương pháp hệ số hiệu dụng 0,82 áp dụng thống nhất (BA §10)
const HISTORY_RESULT: Cfo101HistoricalResult[] = [
    {period: '2025-Q3', re: 11.68, rdAfterTax: 7.71, wacc: 10.41},
    {period: '2025-Q4', re: 12.03, rdAfterTax: 7.87, wacc: 10.66},
    {period: '2026-Q1', re: 12.39, rdAfterTax: 7.95, wacc: 10.88},
];

// Giá trị "chốt" hiện tại — CANONICAL: rf=4.2, rmRf=7.5, beta=1.15, dv=35, rdPreTax=9.8
function buildDefaultForm(): Cfo101CapmForm {
    return {rf: 4.2, rmRf: 7.5, beta: 1.15, dv: 35, rdPreTax: 9.8};
}

@Bean(CFO101_A_REG)
export class Cfo101A extends ScreenModel {
    readonly form = ref<Cfo101CapmForm>(buildDefaultForm());
    readonly errorMessage = ref<string | null>(null);
    readonly isCertified = ref(true); // mock: WACC đã CERT qua GOV trước đó

    // Panel Hamada — input ngành (không dùng để tính WACC, chỉ tham khảo)
    readonly betaNganh = ref(1.35);
    readonly deNganh = ref(0.65);
    readonly thueSuatTNDN = THUE_SUAT_TNDN;
    readonly ebitdaKy = EBITDA_KY;
    readonly laiVayThucTe = LAI_VAY_THUC_TE;
    readonly historyCapm = HISTORY_CAPM;
    readonly historyResult = HISTORY_RESULT;
    // Trần khấu trừ lãi vay 30% EBITDA (NĐ 132/2020) — auto
    readonly tranLaiVay30 = computed(() => this.ebitdaKy * 0.3);
    readonly phanLaiVayVuotTran = computed(() => Math.max(0, this.laiVayThucTe - this.tranLaiVay30.value));
    // Hệ số hiệu dụng Rd sau thuế — tách phần vượt trần không có lá chắn thuế (BA §10)
    readonly heSoHieuDungRd = computed(() => {
        const tran = this.tranLaiVay30.value;
        const thucTe = this.laiVayThucTe;
        if (thucTe <= 0) return 1 - this.thueSuatTNDN / 100;
        const tyLeTrongTran = Math.min(1, tran / thucTe);
        const t = this.thueSuatTNDN / 100;
        return tyLeTrongTran * (1 - t) + (1 - tyLeTrongTran) * 1;
    });
    // Card "Kết quả" — tính live theo đúng công thức CAPM/WACC (BA §10)
    readonly re = computed(() => this.form.value.rf + this.form.value.beta * this.form.value.rmRf);
    readonly rdAfterTax = computed(() => this.form.value.rdPreTax * this.heSoHieuDungRd.value);
    readonly wacc = computed(() => {
        const ev = 1 - this.form.value.dv / 100;
        const dv = this.form.value.dv / 100;
        return ev * this.re.value + dv * this.rdAfterTax.value;
    });
    // Hamada relever — evaluate #89 unlever / #90 relever (không #231/#232)
    readonly deDoanhNghiep = computed(() => {
        const dv = this.form.value.dv / 100;
        if (dv >= 1) return Number.POSITIVE_INFINITY;
        return dv / (1 - dv);
    });
    readonly beBetaUnlevered = ref<number | null>(null);
    readonly beBetaRelever = ref<number | null>(null);
    readonly beHamadaNote = ref('');
    readonly betaUnleveredNganh = computed(() => {
        if (this.beBetaUnlevered.value != null) return this.beBetaUnlevered.value;
        const t = this.thueSuatTNDN / 100;
        return this.betaNganh.value / (1 + (1 - t) * this.deNganh.value);
    });
    readonly betaRelever = computed(() => {
        if (this.beBetaRelever.value != null) return this.beBetaRelever.value;
        const t = this.thueSuatTNDN / 100;
        return this.betaUnleveredNganh.value * (1 + (1 - t) * this.deDoanhNghiep.value);
    });
    readonly betaWarning = computed(() => this.form.value.beta > 3);
    private savedForm: Cfo101CapmForm = buildDefaultForm();
    readonly isDirty = computed(() => JSON.stringify(this.form.value) !== JSON.stringify(this.savedForm));

    init(): void {
        watch(
            [this.betaNganh, this.deNganh, () => this.form.value.dv, () => this.thueSuatTNDN],
            () => {
                void this.refreshHamadaFromFormula();
            },
        );
    }

    mount(): void {
        void this.refreshHamadaFromFormula();
    }

    destroy(): void {
    }

    async refreshHamadaFromFormula(): Promise<void> {
        const t = this.thueSuatTNDN / 100;
        const deFirm = this.deDoanhNghiep.value;
        if (!Number.isFinite(deFirm)) {
            this.beBetaUnlevered.value = null;
            this.beBetaRelever.value = null;
            return;
        }
        try {
            const unlev = await postFormulaEvaluate({
                formulaNumber: 89,
                params: {
                    leveredBeta: this.betaNganh.value,
                    taxRate: t,
                    debtToEquity: this.deNganh.value,
                },
            });
            const uRaw = unlev.result ?? (unlev as { value?: number }).value;
            if (unlev.supported === false || typeof uRaw !== 'number' || !Number.isFinite(uRaw)) {
                this.beBetaUnlevered.value = null;
                this.beBetaRelever.value = null;
                this.beHamadaNote.value = unlev.message || 'tính theo công thức #89 lỗi — dùng local';
                return;
            }
            const relev = await postFormulaEvaluate({
                formulaNumber: 90,
                params: {
                    unleveredBeta: uRaw,
                    taxRate: t,
                    debtToEquity: deFirm,
                },
            });
            const rRaw = relev.result ?? (relev as { value?: number }).value;
            if (relev.supported === false || typeof rRaw !== 'number' || !Number.isFinite(rRaw)) {
                this.beBetaUnlevered.value = null;
                this.beBetaRelever.value = null;
                this.beHamadaNote.value = relev.message || 'tính theo công thức #90 lỗi — dùng local';
                return;
            }
            this.beBetaUnlevered.value = uRaw;
            this.beBetaRelever.value = rRaw;
            this.beHamadaNote.value = 'Hamada ← tính theo công thức #89 / #90';
        } catch (e) {
            this.beBetaUnlevered.value = null;
            this.beBetaRelever.value = null;
            this.beHamadaNote.value = formatRequestError(e);
        }
    }

    /** Beta relever chỉ tham khảo — copy tường minh qua thao tác người dùng, không tự ghi đè (SPEC §8.5) */
    applyBetaRelever(): void {
        this.form.value.beta = Math.round(this.betaRelever.value * 1000) / 1000;
    }

    /** OP-05: validate range trước khi Lưu (SPEC §8.1) */
    async save(): Promise<void> {
        const f = this.form.value;
        if (f.rf < 0 || f.rf > 100 || f.rmRf < 0 || f.rmRf > 100 || f.rdPreTax < 0 || f.rdPreTax > 100 || f.dv < 0 || f.dv > 100) {
            this.errorMessage.value = 'Rf, Rm−Rf, Chi phí vay trước thuế, Nợ/(Nợ+VCSH) phải trong khoảng 0–100%.';
            return;
        }
        if (f.beta < 0 || f.beta > 5) {
            this.errorMessage.value = 'Beta phải trong khoảng 0–5.';
            return;
        }
        this.errorMessage.value = null;
        // TODO BE: gọi API PUT /settings/cfo/wacc thật + cập nhật paramHash draft khi có backend
        this.savedForm = {...f};
        if (this.isCertified.value) {
            await getDialogService().info({
                message: 'Đã lưu WACC — đã CERT trước đó nên cần mở lại GOV để chốt lại paramHash.',
            });
        } else {
            await getDialogService().info({message: 'Đã lưu tham số WACC & CAPM.'});
        }
    }

    /** OP-05: Hủy — hỏi confirm nếu form đã sửa (SPEC §8.4) */
    async cancel(): Promise<void> {
        if (this.isDirty.value) {
            const ok = await getDialogService().confirm({message: 'Bỏ các thay đổi chưa lưu trên tham số WACC & CAPM?'});
            if (!ok) return;
        }
        this.form.value = {...this.savedForm};
        this.errorMessage.value = null;
    }
}
