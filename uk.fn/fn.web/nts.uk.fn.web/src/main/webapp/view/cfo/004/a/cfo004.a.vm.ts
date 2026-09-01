/**
 * CFO 004 — A: Buồng Chỉ huy Chiến lược (MAIN-CFO-04)
 *
 * BA: .claude/legacy/agents/projects/financial-app/screens/fn-cfo-004/business-analysis.md
 * Phase 0 — chưa có BE. 4 tab: WC what-if (Tab1: DSO/DPO/tỷ lệ vay → ROE/WACC/FCFE + gợi ý VN),
 * Cơ cấu vốn/APV (Tab2, Phase5 subset — trần NĐ132 tính lại mỗi kịch bản), Thuê vs Mua (Tab3, VAS
 * thuê tài chính/hoạt động, VB-18), Đòn bẩy & Hòa vốn (Tab4: DOL/DFL/DCL).
 *
 * SỐ LIỆU CANONICAL (BA §10, KHÔNG bịa lại): Tab4 dùng đúng chuỗi Extended DuPont từ `fn-cfo-001`
 * — Doanh thu 238,9 tỷ, biên EBIT 11,65% (⇒ EBIT 27,833 tỷ), %CP biến đổi 75% ⇒ CM=59,725 tỷ
 * (ratio 25%), Breakeven Revenue=127,568 tỷ, MoS=46,6%, DOL=2,15, DFL=1,14, DCL=2,44 (UAT-CFO04-07).
 * Tab1 tái dùng Re=12,825%/D-V=35% (SET-CFO-01, `fn-cfo-101`) và Invested Capital 137,37 tỷ/NOPAT
 * 19,6 tỷ (`fn-cfo-001`) làm baseline cho mô phỏng — không phải số canonical riêng của tab này (BA
 * không cho baseline DSO/DPO cụ thể, Coder chọn 45/30 ngày minh hoạ). Thuế suất TNDN 20% khớp
 * `fn-sys-102` dùng cho trần NĐ132 Tab2.
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {getDialogService} from 'nts.uk.vue.web';
import {computed, ref, watch} from 'vue';
import {formatRequestError, postFormulaEvaluate,} from '../../../func/001/a/finance-formulas/utils/finance-formula-api';

export type Cfo004Tab = 'tab1' | 'tab2' | 'tab3' | 'tab4';
export type Cfo004ScenarioId = 'coso' | 'stress_vua' | 'stress_nang';
export type Cfo004LoaiHopDongThue = 'tai_chinh' | 'hoat_dong';

export interface Cfo004SavedPlan {
    id: string;
    ten: string;
    dso: number;
    dpo: number;
    tyLeVay: number;
    roe: number;
    wacc: number;
    fcfe: number;
    createdAt: string;
}

const CFO004_A_REG = defineScreenRegistration({
    path: 'cfo/004/a',
    layout: {screenTitle: 'Buồng Chỉ huy Chiến lược'},
});

const THUE_SUAT_TNDN = 20;

// Cross-ref cfo-101 (SET-CFO-01, canonical) — Re=12,825%, Rd trước thuế=9,8%, D/V baseline=35%
const RE_CANONICAL = 12.825;
const RD_PRE_TAX_CANONICAL = 9.8;
const DV_BASELINE = 35;
const WACC_BASELINE = (1 - DV_BASELINE / 100) * RE_CANONICAL + (DV_BASELINE / 100) * RD_PRE_TAX_CANONICAL * (1 - THUE_SUAT_TNDN / 100);

// Cross-ref cfo-001 (Extended DuPont canonical) — dùng làm baseline mô phỏng Tab1/Tab2
const DOANH_THU_CANONICAL = 238_900_000_000;
const BIEN_EBIT_CANONICAL = 11.65; // %
const EBIT_CANONICAL = DOANH_THU_CANONICAL * (BIEN_EBIT_CANONICAL / 100); // ≈27,833 tỷ
const NOPAT_CANONICAL = 19_600_000_000;
const INVESTED_CAPITAL_CANONICAL = 137_370_000_000;
const ROE_BASELINE = 18.5;

// Tab1 baseline DSO/DPO — SPEC không cho số cụ thể, Coder chọn minh hoạ (comment rõ)
const DSO_BASELINE = 45;
const DPO_BASELINE = 30;
const FCFE_BASELINE = 18_000_000_000;

// Tab2 APV — EBITDA baseline (EBIT + D&A minh hoạ 3,0 tỷ/năm), lãi vay thực tế minh hoạ
const DA_NAM = 3_000_000_000;
const EBITDA_BASELINE = EBIT_CANONICAL + DA_NAM;
const LAI_VAY_THUC_TE_APV = 6_000_000_000;
const SCENARIO_EBIT_STRESS: Record<Cfo004ScenarioId, number> = {coso: 0, stress_vua: -15, stress_nang: -30};

// Tab3 Thuê vs Mua — lịch thanh toán minh hoạ 5 năm, 1,0 tỷ/năm, LS chiết khấu ngụ ý 8%
const LICH_THANH_TOAN_THUE = [1_000_000_000, 1_000_000_000, 1_000_000_000, 1_000_000_000, 1_000_000_000];
const LAI_SUAT_CHIET_KHAU_THUE = 8;

// Tab4 — Interest minh hoạ (tuned để DFL=1,14 khớp UAT-CFO04-07) — SPEC không cho số lãi vay cụ thể
const LAI_VAY_TAB4 = 3_353_000_000;

/** Fallback local Tab1 — charts + khi API lỗi. FCFE path vẫn local (catalog #166 ≠ WC what-if). */
function fallbackSimulateWc(dso: number, dpo: number, tyLeVay: number): {
    wcCash: number;
    netBorrow: number;
    fcfe: number;
    wacc: number;
    roe: number
} {
    const wcCash = (DOANH_THU_CANONICAL / 365) * (dpo - DPO_BASELINE - (dso - DSO_BASELINE));
    const netBorrow = ((tyLeVay - DV_BASELINE) / 100) * INVESTED_CAPITAL_CANONICAL;
    const fcfe = FCFE_BASELINE + wcCash + netBorrow;
    const dv = tyLeVay / 100;
    const rdAfterTax = RD_PRE_TAX_CANONICAL * (1 - THUE_SUAT_TNDN / 100);
    const wacc = (1 - dv) * RE_CANONICAL + dv * rdAfterTax;
    const roe = (ROE_BASELINE * (1 - DV_BASELINE / 100)) / (1 - dv);
    return {wcCash, netBorrow, fcfe, wacc, roe};
}

@Bean(CFO004_A_REG)
export class Cfo004A extends ScreenModel {
    readonly activeTab = ref<Cfo004Tab>('tab1');
    readonly tabs = computed(() => [
        {id: 'tab1', title: 'Vốn lưu động (What-if)'},
        {id: 'tab2', title: 'Cơ cấu vốn / APV'},
        {id: 'tab3', title: 'Thuê vs Mua'},
        {id: 'tab4', title: 'Đòn bẩy & Hòa vốn'},
    ]);
    readonly savedPlans = ref<Cfo004SavedPlan[]>([]);
    readonly thueSuatTNDN = THUE_SUAT_TNDN;

    // Tab1 — WC what-if
    readonly dsoBaseline = DSO_BASELINE;
    readonly dpoBaseline = DPO_BASELINE;
    readonly giaDinhDSO = ref(DSO_BASELINE);
    readonly giaDinhDPO = ref(DPO_BASELINE);
    readonly giaDinhTyLeVay = ref(DV_BASELINE);

    readonly wcSim = computed(() => fallbackSimulateWc(this.giaDinhDSO.value, this.giaDinhDPO.value, this.giaDinhTyLeVay.value));
    readonly wcCashEffect = computed(() => this.wcSim.value.wcCash);
    readonly netBorrowingEffect = computed(() => this.wcSim.value.netBorrow);
    readonly fcfeMoPhong = computed(() => this.wcSim.value.fcfe);
    /** WACC mô phỏng — % thang 0–100 (vd 11,08), không ×100. Override từ #88 khi API OK. */
    readonly beWaccPct = ref<number | null>(null);
    readonly beRoePct = ref<number | null>(null);
    readonly beWcNote = ref('');
    readonly waccMoPhong = computed(() => this.beWaccPct.value ?? this.wcSim.value.wacc);
    readonly roeMoPhong = computed(() => this.beRoePct.value ?? this.wcSim.value.roe);

    readonly deXuatChienLuoc = computed(() => {
        const gap = FCFE_BASELINE - this.fcfeMoPhong.value;
        if (gap <= 0) return 'Dòng tiền cải thiện so với cơ sở — có dư địa giảm vay hoặc đầu tư thêm.';
        const dailyRevenue = DOANH_THU_CANONICAL / 365;
        const suggestDays = Math.ceil(gap / dailyRevenue);
        return `Thiếu hụt CF ước tính ${(gap / 1e9).toFixed(2)} tỷ — tăng DPO thêm ~${suggestDays} ngày hoặc giảm DSO tương ứng để bù đắp.`;
    });

    // Heatmap nhạy — lưới 3×3 DSO offset × Tỷ lệ vay offset, hiển thị ROE mô phỏng
    readonly heatmap = computed(() => {
        const dsoOffsets = [-15, 0, 15];
        const dvOffsets = [-10, 0, 10];
        return dsoOffsets.map((dOff) => ({
            dso: DSO_BASELINE + dOff,
            cells: dvOffsets.map((vOff) => {
                const dv = DV_BASELINE + vOff;
                const roe = (ROE_BASELINE * (1 - DV_BASELINE / 100)) / (1 - dv / 100);
                return {dv, roe};
            }),
        }));
    });
    readonly heatmapDvHeaders = [DV_BASELINE - 10, DV_BASELINE, DV_BASELINE + 10];

    // Tab2 — Cơ cấu vốn / APV (Phase5 subset — 3 preset kịch bản EBIT stress, BA §9)
    readonly scenarioId = ref<Cfo004ScenarioId>('coso');
    readonly scenarioOptions = [
        {value: 'coso', text: 'Cơ sở (0%)'},
        {value: 'stress_vua', text: 'Stress vừa (−15%)'},
        {value: 'stress_nang', text: 'Stress nặng (−30%)'},
    ] as const;
    readonly laiVayThucTeApv = LAI_VAY_THUC_TE_APV;
    readonly ebitStress = computed(() => SCENARIO_EBIT_STRESS[this.scenarioId.value]);
    readonly ebitdaMoPhong = computed(() => EBITDA_BASELINE * (1 + this.ebitStress.value / 100));
    readonly tranLaiVayMoPhong = computed(() => this.ebitdaMoPhong.value * 0.3);
    readonly laiVayDuocLaChanThue = computed(() => Math.min(LAI_VAY_THUC_TE_APV, this.tranLaiVayMoPhong.value));
    readonly laiChanThueNam = computed(() => this.laiVayDuocLaChanThue.value * (THUE_SUAT_TNDN / 100));
    // MaxApv minh hoạ — giá trị DN không đòn bẩy (Cơ sở EBIT×(1−t)/WACC, vốn hoá vĩnh viễn đơn giản) + lá chắn thuế 1 năm
    readonly maxApv = computed(() => (this.ebitdaMoPhong.value * (1 - THUE_SUAT_TNDN / 100)) / (WACC_BASELINE / 100) + this.laiChanThueNam.value);
    readonly deXuatApv = computed(() => {
        const vuot = LAI_VAY_THUC_TE_APV - this.tranLaiVayMoPhong.value;
        if (vuot > 0) {
            return `Kịch bản làm EBITDA giảm — phần lãi vay vượt trần 30% EBITDA (${(vuot / 1e9).toFixed(2)} tỷ) KHÔNG được vào lá chắn thuế.`;
        }
        return 'Toàn bộ lãi vay thực tế nằm trong trần khấu trừ 30% EBITDA (NĐ132/NĐ20-2025).';
    });

    // Tab3 — Thuê vs Mua (VAS thuê tài chính/hoạt động — VB-18)
    readonly loaiHopDongThue = ref<Cfo004LoaiHopDongThue>('tai_chinh');
    readonly lichThanhToanThue = LICH_THANH_TOAN_THUE;
    readonly laiSuatChietKhauThue = ref(LAI_SUAT_CHIET_KHAU_THUE);
    readonly giaMuaNeuTuMua = ref(5_200_000_000);

    readonly noThueGhiNhan = computed(() => {
        if (this.loaiHopDongThue.value !== 'tai_chinh') return 0;
        const r = this.laiSuatChietKhauThue.value / 100;
        return this.lichThanhToanThue.reduce((s, p, i) => s + p / (1 + r) ** (i + 1), 0);
    });
    readonly taiSanQuyenSuDung = computed(() => this.noThueGhiNhan.value);
    readonly tongLaiThoiHanThue = computed(() => {
        if (this.loaiHopDongThue.value !== 'tai_chinh') return 0;
        const tongThanhToan = this.lichThanhToanThue.reduce((s, p) => s + p, 0);
        return tongThanhToan - this.noThueGhiNhan.value;
    });
    readonly chiPhiThueThang = computed(() => (this.loaiHopDongThue.value === 'hoat_dong' ? this.lichThanhToanThue[0] : 0));

    // Tab4 — Đòn bẩy & Hòa vốn (CANONICAL — UAT-CFO04-07)
    readonly doanhThuTab4 = DOANH_THU_CANONICAL;
    readonly ebitTab4 = EBIT_CANONICAL;
    readonly laiVayTab4 = LAI_VAY_TAB4;
    readonly tyLeChiPhiBienDoi = ref(75);

    readonly cmRatio = computed(() => 1 - this.tyLeChiPhiBienDoi.value / 100);
    readonly contributionMargin = computed(() => this.doanhThuTab4 * this.cmRatio.value);
    readonly chiPhiCoDinh = computed(() => this.contributionMargin.value - this.ebitTab4);
    readonly diemHoaVon = computed(() => this.chiPhiCoDinh.value / this.cmRatio.value);
    readonly bienAnToan = computed(() => ((this.doanhThuTab4 - this.diemHoaVon.value) / this.doanhThuTab4) * 100);
    readonly dol = computed(() => this.contributionMargin.value / this.ebitTab4);
    readonly beDfl = ref<number | null>(null);
    readonly beDcl = ref<number | null>(null);
    readonly beLeverageNote = ref('');
    readonly dfl = computed(() => this.beDfl.value ?? this.ebitTab4 / (this.ebitTab4 - this.laiVayTab4));
    readonly dcl = computed(() => this.beDcl.value ?? this.dol.value * this.dfl.value);

    init(): void {
        watch(
            [this.giaDinhDSO, this.giaDinhDPO, this.giaDinhTyLeVay],
            () => {
                void this.refreshWcFromFormulas();
            },
        );
    }

    mount(): void {
        void this.refreshWcFromFormulas();
        void this.refreshLeverageFromFormulas();
    }

    destroy(): void {
    }

    /**
     * Tab1 current point: #88 WACC + #25 ROE (synthetic NI/E khớp đòn bẩy).
     * FCFE giữ fallback local (#166 ≠ WC what-if). Charts vẫn fallback.
     */
    async refreshWcFromFormulas(): Promise<void> {
        const local = fallbackSimulateWc(this.giaDinhDSO.value, this.giaDinhDPO.value, this.giaDinhTyLeVay.value);
        const dv = this.giaDinhTyLeVay.value / 100;
        const notes: string[] = [];
        try {
            const waccRes = await postFormulaEvaluate({
                formulaNumber: 88,
                params: {
                    weightDebt: dv,
                    costDebt: RD_PRE_TAX_CANONICAL / 100,
                    taxRate: THUE_SUAT_TNDN / 100,
                    weightPreferred: 0,
                    costPreferred: 0,
                    weightEquity: 1 - dv,
                    costEquity: RE_CANONICAL / 100,
                },
            });
            const wRaw = waccRes.result ?? (waccRes as { value?: number }).value;
            if (waccRes.supported !== false && typeof wRaw === 'number' && Number.isFinite(wRaw)) {
                this.beWaccPct.value = wRaw * 100;
                notes.push('WACC←#88');
            } else {
                this.beWaccPct.value = null;
                notes.push('WACC local');
            }
        } catch (e) {
            this.beWaccPct.value = null;
            notes.push(formatRequestError(e));
        }
        try {
            const roeDec = local.roe / 100;
            const roeRes = await postFormulaEvaluate({
                formulaNumber: 25,
                params: {netIncome: roeDec, equity: 1},
            });
            const rRaw = roeRes.result ?? (roeRes as { value?: number }).value;
            if (roeRes.supported !== false && typeof rRaw === 'number' && Number.isFinite(rRaw)) {
                this.beRoePct.value = rRaw * 100;
                notes.push('ROE←#25');
            } else {
                this.beRoePct.value = null;
                notes.push('ROE local');
            }
        } catch {
            this.beRoePct.value = null;
            notes.push('ROE local');
        }
        this.beWcNote.value = notes.join('; ') + '; FCFE local (#166 residual)';
    }

    /** Tab4: DFL ← #395 AtPoint; DCL ← #93 (dol×dfl). */
    async refreshLeverageFromFormulas(): Promise<void> {
        const localDfl = this.ebitTab4 / (this.ebitTab4 - this.laiVayTab4);
        const localDol = this.contributionMargin.value / this.ebitTab4;
        try {
            const dflRes = await postFormulaEvaluate({
                formulaNumber: 395,
                params: {ebit: this.ebitTab4, interest: this.laiVayTab4},
            });
            const dRaw = dflRes.result ?? (dflRes as { value?: number }).value;
            if (dflRes.supported !== false && typeof dRaw === 'number' && Number.isFinite(dRaw)) {
                this.beDfl.value = dRaw;
            } else {
                this.beDfl.value = null;
            }
        } catch {
            this.beDfl.value = null;
        }
        const dflVal = this.beDfl.value ?? localDfl;
        try {
            const dclRes = await postFormulaEvaluate({
                formulaNumber: 93,
                params: {dol: localDol, dfl: dflVal},
            });
            const cRaw = dclRes.result ?? (dclRes as { value?: number }).value;
            if (dclRes.supported !== false && typeof cRaw === 'number' && Number.isFinite(cRaw)) {
                this.beDcl.value = cRaw;
                this.beLeverageNote.value = 'DFL←#395; DCL←#93';
                return;
            }
        } catch {
            /* fallback */
        }
        this.beDcl.value = null;
        this.beLeverageNote.value = this.beDfl.value != null ? 'DFL←#395; DCL local' : 'DFL/DCL local';
    }

    setTab(tab: Cfo004Tab): void {
        this.activeTab.value = tab;
    }

    setScenario(id: Cfo004ScenarioId): void {
        this.scenarioId.value = id;
    }

    async savePlan(): Promise<void> {
        this.savedPlans.value.push({
            id: `plan-${Date.now()}`,
            ten: `Kế hoạch ${this.savedPlans.value.length + 1}`,
            dso: this.giaDinhDSO.value,
            dpo: this.giaDinhDPO.value,
            tyLeVay: this.giaDinhTyLeVay.value,
            roe: this.roeMoPhong.value,
            wacc: this.waccMoPhong.value,
            fcfe: this.fcfeMoPhong.value,
            createdAt: new Date().toLocaleString('vi-VN'),
        });
        await getDialogService().info({message: 'Đã lưu kế hoạch (mock — chưa có API persist thật).'});
    }

    removePlan(id: string): void {
        this.savedPlans.value = this.savedPlans.value.filter((p) => p.id !== id);
    }
}
