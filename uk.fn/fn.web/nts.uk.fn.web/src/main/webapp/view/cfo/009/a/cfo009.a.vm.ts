/**
 * CFO 009 — A: Cổ tức, Mua lại cổ phần & Phát hành chứng khoán (MAIN-CFO-09)
 *
 * BA: .claude/legacy/agents/projects/financial-app/screens/fn-cfo-009/business-analysis.md
 * Phase 0 — chưa có BE/API `/cfo/dividend/*`, `/cfo/issuance/*` thật. Tab1: cổ tức phần dư
 * (residual) + so sánh Mua lại vs Cổ tức + popup checklist VB-16 (4 điều kiện). Tab2: checklist
 * trái phiếu (VB-12)/IPO (VB-13) + Gordon (giới hạn có chủ đích, KHÔNG mở rộng công cụ định giá
 * khác — đã xác nhận với user 18/07/2026).
 *
 * SỐ LIỆU CANONICAL (BA §10):
 * - **k (chi phí vốn cổ phần) = Re = 12,825% từ `fn-cfo-101` (SET-CFO-01) — KHÔNG phải WACC
 *   (11,15%)** và KHÔNG phải số cũ 14,8% (bug đã sửa trong SPEC — không lặp lại nhầm Re/WACC).
 * - Gordon: D1 = 3.200 ₫/CP, g = 5% ⇒ P0 = 3.200/(0,12825−0,05) = **40.895 ₫/CP**.
 * - **d (TyLeChiTraCoTuc) = 60% — PHẢI khớp `fn-cfo-008`** (cùng batch, dùng chung field d).
 */
import {Bean, defineScreenRegistration, navigateToScreenId, ScreenModel} from '@common/screen';
import {getDialogService} from 'nts.uk.vue.web';
import {computed, ref, watch} from 'vue';
import {formatRequestError, postFormulaEvaluate,} from '../../../func/001/a/finance-formulas/utils/finance-formula-api';

export interface Cfo009Checklist {
    label: string;
    checked: boolean;
}

const CFO009_A_REG = defineScreenRegistration({
    path: 'cfo/009/a',
    layout: {screenTitle: 'Cổ tức, Mua lại cổ phần & Phát hành'},
});

// d (TyLeChiTraCoTuc) — PHẢI khớp fn-cfo-008 (cùng batch, dùng chung cho SGR/EFN — BA §10)
const D_TY_LE_CHI_TRA_CO_TUC = 60; // %

// LNST kỳ này — khớp CFO canonical (238,9 tỷ × 8,2% ≈ 19,6 tỷ, đồng bộ fn-cfo-008)
const LNST_KY_NAY = 19_600_000_000;

// Vốn điều lệ — số CP hiện tại, khớp mock fn-cfo-006 (cùng 1 DN đang phân tích xuyên suốt CFO)
const SO_LUONG_CP_VON_DIEU_LE = 19_600_000;
const GIA_THI_TRUONG_CP = 15_000; // ₫/CP — khớp mock fn-cfo-006

// k = Re (SET-CFO-01), KHÔNG phải WACC — bug lịch sử đã sửa, ghi rõ để Coder không lặp lại
const K_CHI_PHI_VON_CO_PHAN = 12.825; // % — Re từ fn-cfo-101

function buildVB16(): Cfo009Checklist[] {
    return [
        {label: 'Đã thanh toán đủ các khoản nợ và nghĩa vụ tài sản khác đến hạn', checked: false},
        {label: 'Không thuộc trường hợp mất khả năng thanh toán sau khi mua lại', checked: false},
        {label: 'Đã được ĐHĐCĐ/HĐQT thông qua theo đúng thẩm quyền', checked: false},
        {label: 'Vốn điều lệ sau khi mua lại không thấp hơn mức tối thiểu theo quy định', checked: false},
    ];
}

function buildTraiPhieu(): Cfo009Checklist[] {
    return [
        {label: 'Đã hoạt động ≥ 1 năm kể từ ngày thành lập', checked: true},
        {label: 'BCTC năm liền trước đã được kiểm toán', checked: true},
        {
            label: 'Thanh toán đủ gốc, lãi trái phiếu đã phát hành (nếu có) trong 3 năm liên tiếp trước đó',
            checked: false
        },
    ];
}

function buildIPO(): Cfo009Checklist[] {
    return [
        {label: 'Vốn điều lệ đã góp ≥ 30 tỷ đồng', checked: true},
        {label: 'Hoạt động kinh doanh 2 năm liên tục có lãi', checked: true},
        {label: 'Có phương án phát hành và phương án sử dụng vốn thu được', checked: false},
        {label: 'Tối thiểu 15% vốn cổ phần cho ≥ 100 nhà đầu tư không phải cổ đông lớn', checked: false},
    ];
}

@Bean(CFO009_A_REG)
export class Cfo009A extends ScreenModel {
    readonly activeTab = ref<'co-tuc' | 'phat-hanh'>('co-tuc');
    readonly tabs = [
        {id: 'co-tuc', title: 'Cổ tức & Mua lại'},
        {id: 'phat-hanh', title: 'Điều kiện phát hành'},
    ];

    readonly lnst = LNST_KY_NAY;
    readonly d = D_TY_LE_CHI_TRA_CO_TUC;
    readonly nhuCauVCSHDuAn = ref(12_000_000_000);

    readonly soLuongCPMuaLai = ref(1_000_000);
    readonly giaMuaLai = ref(GIA_THI_TRUONG_CP);
    readonly tyLeMuaLaiToiDa = 30; // % — VB-16, khoá cứng
    readonly soLuongCPVonDieuLe = SO_LUONG_CP_VON_DIEU_LE;
    readonly errorMessage = ref<string | null>(null);

    readonly modalOpen = ref(false);
    readonly dieuKienVB16 = ref<Cfo009Checklist[]>(buildVB16());
    readonly dieuKienDaXacNhan = ref(false);

    readonly dieuKienTraiPhieu = ref<Cfo009Checklist[]>(buildTraiPhieu());
    readonly dieuKienIPO = ref<Cfo009Checklist[]>(buildIPO());

    readonly d1 = ref(3_200);
    readonly k = K_CHI_PHI_VON_CO_PHAN;
    readonly g = ref(5);
    /** Gordon #53 — null ⇒ fallback local BA. */
    readonly beGordonP0 = ref<number | null>(null);
    readonly beGordonNote = ref('');

    readonly loiNhuanGiuLai = computed(() => this.lnst * (1 - this.d / 100));

    // CoTucPhanDu = max(0, LNST − NhuCauVCSHDuAn) — residual dividend (SPEC §5/§8)
    readonly coTucPhanDu = computed(() => Math.max(0, this.lnst - this.nhuCauVCSHDuAn.value));

    // Cổ tức theo chính sách hiện hành (d) — so sánh để phát hiện lệch chính sách
    readonly coTucTheoChinhSach = computed(() => this.lnst * (this.d / 100));
    readonly khacChinhSach = computed(() => Math.abs(this.coTucPhanDu.value - this.coTucTheoChinhSach.value) > 1);

    readonly tyLeMuaLaiNhap = computed(() =>
        this.soLuongCPVonDieuLe > 0 ? (this.soLuongCPMuaLai.value / this.soLuongCPVonDieuLe) * 100 : 0,
    );
    readonly vuotTranMuaLai = computed(() => this.tyLeMuaLaiNhap.value > this.tyLeMuaLaiToiDa);

    readonly tongChiMuaLai = computed(() => this.soLuongCPMuaLai.value * this.giaMuaLai.value);

    readonly duDieuKienVB16 = computed(() => this.dieuKienVB16.value.every((c) => c.checked));

    // Gordon: P0 = D1/(k−g) — #53; k=Re 12.825% KHÔNG phải WACC
    readonly gordonHopLe = computed(() => this.k > this.g.value);
    readonly giaThamChieu = computed(() => {
        if (!this.gordonHopLe.value) return null;
        if (this.beGordonP0.value != null) return this.beGordonP0.value;
        return this.d1.value / (this.k / 100 - this.g.value / 100);
    });

    init(): void {
        watch([this.d1, this.g], () => {
            void this.refreshGordonFromFormula53();
        });
    }

    mount(): void {
        void this.refreshGordonFromFormula53();
    }

    destroy(): void {
    }

    async refreshGordonFromFormula53(): Promise<void> {
        if (!this.gordonHopLe.value) {
            this.beGordonP0.value = null;
            return;
        }
        try {
            const res = await postFormulaEvaluate({
                formulaNumber: 53,
                params: {
                    dividend1: this.d1.value,
                    requiredReturn: this.k / 100,
                    growth: this.g.value / 100,
                },
            });
            const raw = res.result ?? (res as { value?: number }).value;
            if (res.supported !== false && typeof raw === 'number' && Number.isFinite(raw)) {
                this.beGordonP0.value = raw;
                this.beGordonNote.value = 'Gordon P0 ← tính theo công thức #53 (k=Re)';
                return;
            }
            this.beGordonP0.value = null;
            this.beGordonNote.value = res.message || 'tính theo công thức #53 lỗi — dùng local';
        } catch (e) {
            this.beGordonP0.value = null;
            this.beGordonNote.value = formatRequestError(e);
        }
    }

    openVB16Modal(): void {
        this.modalOpen.value = true;
    }

    closeVB16Modal(): void {
        this.modalOpen.value = false;
    }

    /** Xác nhận đủ điều kiện — chỉ cho phép khi cả 4 điều kiện VB-16 đã tick (rule §8.2) */
    xacNhanDuDieuKien(): void {
        if (!this.duDieuKienVB16.value) return;
        this.dieuKienDaXacNhan.value = true;
        this.modalOpen.value = false;
    }

    /** Chặn nhập tỷ lệ mua lại > 30% vốn điều lệ (khoá cứng theo Luật DN 2020) */
    validateSoLuongMuaLai(): void {
        if (this.vuotTranMuaLai.value) {
            const max = Math.floor((this.tyLeMuaLaiToiDa / 100) * this.soLuongCPVonDieuLe);
            this.errorMessage.value = `Số lượng CP mua lại vượt trần ${this.tyLeMuaLaiToiDa}% vốn điều lệ (tối đa ${max.toLocaleString('vi-VN')} CP).`;
            this.soLuongCPMuaLai.value = max;
        } else {
            this.errorMessage.value = null;
        }
    }

    /** OP-03: xuất Excel client-side từ mock hiện tại — chưa phải blob BE thật */
    exportExcel(): void {
        // TODO BE: thay bằng gọi API export Excel thật (blob response) khi có backend
        const header = 'Chỉ tiêu,Giá trị\n';
        const rows = [
            `LNST kỳ này,${this.lnst}`,
            `Lợi nhuận giữ lại,${this.loiNhuanGiuLai.value}`,
            `Cổ tức phần dư,${this.coTucPhanDu.value}`,
            `Giá tham chiếu Gordon (P0),${this.giaThamChieu.value ?? 'N/A'}`,
        ].join('\n');
        const blob = new Blob([header + rows], {type: 'text/csv;charset=utf-8;'});
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'co-tuc-mua-lai-phat-hanh.csv';
        link.click();
        URL.revokeObjectURL(url);
    }

    /** ? Explain — giải thích bằng lời, không hiện ký hiệu công thức trên UI */
    async explain(): Promise<void> {
        await getDialogService().info({
            message:
                'Cổ tức đề xuất = phần lợi nhuận sau thuế còn lại sau khi đã giữ đủ vốn cho các dự án đã duyệt. ' +
                'Giá tham chiếu Gordon chỉ dùng làm 1 điểm neo khi so sánh giá mua lại/phát hành, không thay thế định giá đầy đủ.',
        });
    }

    /** ↔ MAIN-CFO-08 — đã bootstrap cùng batch, dùng chung field d */
    goToGrowthPlan(): void {
        navigateToScreenId('CFO008_A');
    }
}
