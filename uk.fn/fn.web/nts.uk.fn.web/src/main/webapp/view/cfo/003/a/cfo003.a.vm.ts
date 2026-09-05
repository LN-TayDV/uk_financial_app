/**
 * CFO 003 — A: Thẩm định Dự án Đầu tư (MAIN-CFO-03)
 *
 * BA: .claude/legacy/agents/projects/financial-app/screens/fn-cfo-003/business-analysis.md
 * Phase 0 — chưa có BE. 4 tab: NPV/IRR/MIRR/PI (Tab1), Monte Carlo VaR/CVaR (Tab2, minh hoạ theo
 * baseline — không phải engine random thật), Kịch bản Best/Base/Worst + 3 loại hòa vốn (Tab3),
 * Cây quyết định/quyền chọn thực (Tab4). Lãi suất chiết khấu mặc định WACC (SET-CFO-01, 11,1%)
 * dùng chung cả 4 tab.
 *
 * SỐ LIỆU CANONICAL (BA §10, re-baseline 19/07/2026, KHÔNG dùng số cũ đã đánh dấu sai): CapEx 15,0
 * tỷ; CF năm 1-5 = 3,2/4,8/5,6/4,2/3,1 tỷ; r=11,1% (WACC SET-CFO-01 canonical 11,15%) →
 * NPV=+441.000.000₫, IRR=12,3%, MIRR=11,7%, PI=1,03, Discounted Payback=4,8 năm — **tất cả tính
 * LIVE từ grid dòng tiền + lãi suất chiết khấu** (không hard-code) nên tự khớp canonical khi dùng
 * đúng input mặc định. Tab2 Monte Carlo hard-code theo BA (không có engine random thật): NPV kỳ
 * vọng +0,5 tỷ, VaR95 −3,8 tỷ, CVaR95 −5,0 tỷ, xác suất lỗ 35%. Tab4: PV giá trị mở rộng ≈4,86 tỷ
 * (5,4/1,111), NpvCoQuyenChon +1.861.000.000₫, GiaTriQuyenChonThuc +1.420.000.000₫ — tính live qua
 * XacSuatThanhCong (mặc định 60%), giá trị landing gần đúng canonical (BA dùng dấu ≈).
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {getDialogService} from 'nts.uk.vue.web';
import {computed, ref, watch} from 'vue';
import {formatRequestError, postFormulaEvaluate,} from '../../../func/001/a/finance-formulas/utils/finance-formula-api';

export type Cfo003Tab =
    | 'du_an'
    | 'monte_carlo'
    | 'kich_ban'
    | 'hoa_von'
    | 'cay_quyet_dinh'
    | 'da_luu';
export type Cfo003Kichban = 'worst' | 'base' | 'best';

export interface Cfo003SavedProject {
    id: string;
    ma: string;
    ten: string;
    moTa: string;
    capex: number;
    laiSuatChietKhau: number;
    npv: number;
    irr: number | null;
    dongTien: number[];
    createdAt: string;
}

const CFO003_A_REG = defineScreenRegistration({
    path: 'cfo/003/a',
    layout: {screenTitle: 'Thẩm định Dự án Đầu tư'},
});

// Thuế suất TNDN — khớp fn-sys-102, dùng cho trần NĐ132 mô phỏng Tab2
const THUE_SUAT_TNDN = 20;

// TODO BE: đọc từ GET /settings/cfo/wacc (fn-cfo-101) khi có cross-module thật — Phase 0 hard-code
// đúng canonical 11,1% (BA §10, làm tròn từ WACC 11,15%) để khớp NPV/IRR/MIRR/PI/Payback đã "chốt"
const WACC_MAC_DINH = 11.1;

// Mock dự án mẫu — CapEx 15,0 tỷ; CF năm 1-5 (tỷ ₫) — CANONICAL, không đổi nếu không có yêu cầu mới
const CAPEX_MAC_DINH = 15_000_000_000;
const CASHFLOW_MAC_DINH = [3_200_000_000, 4_800_000_000, 5_600_000_000, 4_200_000_000, 3_100_000_000];

// Tab3 — kịch bản Worst/Best độc lập (CF riêng, không suy ra được từ Tab1 nếu không tách DT/CP — BA §10)
const CASHFLOW_WORST = [2_000_000_000, 2_800_000_000, 3_200_000_000, 2_600_000_000, 2_000_000_000];
const CASHFLOW_BEST = [4_200_000_000, 6_200_000_000, 7_000_000_000, 5_400_000_000, 4_000_000_000];

// Tab3 — 3 loại hòa vốn: minh hoạ (SPEC không cho số cụ thể, chỉ ràng buộc thứ tự TaiChinh≥KeToan≥TienMat)
const CHI_PHI_CO_DINH_NAM = 6_000_000_000;
const TY_LE_LAI_GOP = 0.4; // Contribution margin ratio minh hoạ
const KHAU_HAO_NAM = CAPEX_MAC_DINH / 5;
const CHI_PHI_TAI_CHINH_TOI_THIEU = 2_000_000_000; // đại diện chi phí vốn/nợ vay yêu cầu

// Tab4 — cây quyết định giai đoạn hoá (BA §10: giá trị giai đoạn 2 nếu thành công = 5,4 tỷ)
const GIA_TRI_GIAI_DOAN_2_NEU_THANH_CONG = 5_400_000_000;
const CHI_PHI_MO_RONG_GIAI_DOAN_2 = 2_500_000_000;

/** Fallback local — chỉ khi evaluate API lỗi (giữ số BA). */
function fallbackNpv(ratePct: number, capex: number, cashflows: number[]): number {
    const r = ratePct / 100;
    const pv = cashflows.reduce((s, cf, i) => s + cf / (1 + r) ** (i + 1), 0);
    return pv - capex;
}

/** IRR qua tìm nghiệm nhị phân (bisection) trên NPV(r)=0 — trả null nếu không hội tụ (SPEC §10) */
function fallbackIrr(capex: number, cashflows: number[]): number | null {
    const f = (ratePct: number) => fallbackNpv(ratePct, capex, cashflows);
    let lo = -50;
    let hi = 300;
    if (f(lo) * f(hi) > 0) return null; // không đổi dấu trong dải hợp lý → không hội tụ
    for (let i = 0; i < 100; i++) {
        const mid = (lo + hi) / 2;
        const v = f(mid);
        if (Math.abs(v) < 1) return mid;
        if (f(lo) * v <= 0) hi = mid;
        else lo = mid;
    }
    return (lo + hi) / 2;
}

/** MIRR — tái đầu tư dòng vào ở WACC, không có dòng ra giữa kỳ nên finance rate = reinvest rate */
function fallbackMirr(ratePct: number, capex: number, cashflows: number[]): number {
    const r = ratePct / 100;
    const n = cashflows.length;
    const fvInflows = cashflows.reduce((s, cf, i) => s + cf * (1 + r) ** (n - 1 - i), 0);
    return ((fvInflows / capex) ** (1 / n) - 1) * 100;
}

function fallbackPi(ratePct: number, capex: number, cashflows: number[]): number {
    const r = ratePct / 100;
    const pv = cashflows.reduce((s, cf, i) => s + cf / (1 + r) ** (i + 1), 0);
    return pv / capex;
}

/** Discounted payback — nội suy tuyến tính trong năm hoàn đủ vốn; null nếu không hoàn vốn trong dải CF */
function fallbackDiscountedPayback(ratePct: number, capex: number, cashflows: number[]): number | null {
    const r = ratePct / 100;
    let cum = 0;
    for (let i = 0; i < cashflows.length; i++) {
        const dcf = cashflows[i] / (1 + r) ** (i + 1);
        const prevCum = cum;
        cum += dcf;
        if (cum >= capex) {
            const fraction = (capex - prevCum) / dcf;
            return i + fraction;
        }
    }
    return null;
}

function projectCashFlows(capex: number, cashflows: number[]): number[] {
    return [-capex, ...cashflows];
}

/** #67 counts t=0 CapEx; BA UI years start at operating year 1 → subtract 1 when CF0 < 0. */
function paybackUiFromCatalog(raw: number, flows: number[]): number {
    return flows[0]! < 0 && raw >= 1 ? raw - 1 : raw;
}

@Bean(CFO003_A_REG)
export class Cfo003A extends ScreenModel {
    readonly activeTab = ref<Cfo003Tab>('du_an');
    readonly tabs = computed(() => [
        {id: 'du_an', title: 'Dự án'},
        {id: 'monte_carlo', title: 'Monte Carlo'},
        {id: 'kich_ban', title: 'Kịch bản'},
        {id: 'hoa_von', title: 'Hòa vốn'},
        {id: 'cay_quyet_dinh', title: 'Cây quyết định'},
        {id: 'da_luu', title: 'Đã lưu'},
    ]);

    // Tab dự án
    readonly maDuAn = ref('DA-001');
    readonly tenDuAn = ref('Dự án mở rộng nhà máy A');
    readonly moTaDuAn = ref('Mở rộng công suất dây chuyền sản xuất hiện hữu.');
    readonly chiPhiDauTu = ref(CAPEX_MAC_DINH);
    readonly laiSuatChietKhau = ref(WACC_MAC_DINH);
    readonly dongTien = ref<number[]>([...CASHFLOW_MAC_DINH]);
    readonly savedProjects = ref<Cfo003SavedProject[]>([]);
    readonly explainOpen = ref(false);
    /** Master list selection — `'current'` = bản đang sửa trên form */
    readonly selectedProjectId = ref('current');
    readonly selectedSavedProjectId = ref<string | null>(null);

    /** BE evaluate #62–67 — null ⇒ fallback local (giữ BA). */
    readonly beNpv = ref<number | null>(null);
    readonly beIrrPct = ref<number | null>(null);
    readonly beMirrPct = ref<number | null>(null);
    readonly bePi = ref<number | null>(null);
    readonly bePayback = ref<number | null>(null);
    readonly beBudgetNote = ref('');

    readonly npvTab1 = computed(
        () =>
            this.beNpv.value ??
            fallbackNpv(this.laiSuatChietKhau.value, this.chiPhiDauTu.value, this.dongTien.value),
    );
    readonly irrTab1 = computed(
        () =>
            this.beIrrPct.value ??
            fallbackIrr(this.chiPhiDauTu.value, this.dongTien.value),
    );
    readonly mirrTab1 = computed(
        () =>
            this.beMirrPct.value ??
            fallbackMirr(this.laiSuatChietKhau.value, this.chiPhiDauTu.value, this.dongTien.value),
    );
    readonly piTab1 = computed(
        () =>
            this.bePi.value ??
            fallbackPi(this.laiSuatChietKhau.value, this.chiPhiDauTu.value, this.dongTien.value),
    );
    readonly paybackTab1 = computed(
        () =>
            this.bePayback.value ??
            fallbackDiscountedPayback(this.laiSuatChietKhau.value, this.chiPhiDauTu.value, this.dongTien.value),
    );

    /** Grid DCF (cashflowGrid) — năm / CF / DCF / lũy kế */
    readonly cashflowYearRows = computed(() => {
        const r = this.laiSuatChietKhau.value / 100;
        let cum = -this.chiPhiDauTu.value;
        return this.dongTien.value.map((cf, i) => {
            const dcf = cf / (1 + r) ** (i + 1);
            cum += dcf;
            return {nam: i + 1, nhan: `N${i + 1}`, cf, dcf, luyKe: cum};
        });
    });

    /** Master pane — bản đang sửa + các dự án đã lưu */
    readonly projectMasterRows = computed(() => [
        {
            id: 'current',
            ma: this.maDuAn.value,
            ten: this.tenDuAn.value || '(Đang soạn)',
            npv: this.npvTab1.value,
        },
        ...this.savedProjects.value.map((p) => ({
            id: p.id,
            ma: p.ma,
            ten: p.ten,
            npv: p.npv,
        })),
    ]);

    readonly selectedSavedProject = computed(
        () => this.savedProjects.value.find((p) => p.id === this.selectedSavedProjectId.value) ?? null,
    );

    /** Pattern A — chart→Modal (index.vue binds these options) */
    readonly cashflowChartOption = computed(() => {
        const r = this.laiSuatChietKhau.value / 100;
        const labels = this.dongTien.value.map((_, i) => `N${i + 1}`);
        const cfTy = this.dongTien.value.map((v) => Math.round(v / 1e7) / 100);
        let cum = -this.chiPhiDauTu.value;
        const luyKeTy = this.dongTien.value.map((cf, i) => {
            cum += cf / (1 + r) ** (i + 1);
            return Math.round(cum / 1e7) / 100;
        });
        return {
            tooltip: {trigger: 'axis'},
            legend: {bottom: 0},
            xAxis: {type: 'category', data: labels},
            yAxis: {type: 'value', name: 'tỷ ₫'},
            series: [
                {name: 'CF', type: 'bar', data: cfTy},
                {name: 'Lũy kế DCF', type: 'line', data: luyKeTy},
            ],
        };
    });
    readonly ketLuan = computed(() => {
        const irrV = this.irrTab1.value;
        if (this.npvTab1.value > 0 && irrV !== null && irrV > this.laiSuatChietKhau.value) {
            const bienAnToan = irrV - this.laiSuatChietKhau.value;
            return bienAnToan < 2 ? 'Nên đầu tư — biên an toàn mỏng' : 'Nên đầu tư';
        }
        return 'Không nên đầu tư ở giả định hiện tại';
    });
    // Tab2 — Monte Carlo (minh hoạ theo baseline, KHÔNG phải engine random thật — BA §9)
    readonly soVongLap = ref(10_000);
    readonly seedNgauNhien = ref(42);
    readonly phanPhoiDoanhThu = ref<'normal' | 'triangular'>('normal');
    readonly phanPhoiChiPhi = ref<'normal' | 'triangular'>('triangular');
    readonly coGiaoDichLienKet = ref(true);
    readonly daChayMoPhong = ref(false);
    readonly npvKyVong = ref(0);
    readonly var95 = ref(0);
    readonly cvar95 = ref(0);
    readonly xacSuatNpvAm = ref(0);
    readonly thueSuatTNDN = THUE_SUAT_TNDN;
    // toàn bộ soVongLap thật, chỉ 3 dòng ví dụ để review thấy trần được tính lại độc lập từng vòng
    readonly mauVongLapTranNd132 = computed(() => {
        const ebitdaMo = [7.5e9, 6.1e9, 5.4e9];
        const laiVayThucTe = 6.0e9;
        return ebitdaMo.map((ebitda, i) => {
            const tran = ebitda * 0.3;
            const vuotTran = Math.max(0, laiVayThucTe - tran);
            return {vongLap: i + 1, ebitdaMo: ebitda, tran, laiVayThucTe, vuotTran};
        });
    });

    // 3 vòng lặp minh hoạ demo rule "tính lại trần NĐ132 mỗi vòng lặp" (UAT-CFO03-05) — không phải
    // Tab3
    readonly kichBan = ref<Cfo003Kichban>('base');
    readonly capexKichBan: Record<Cfo003Kichban, number> = {
        worst: CAPEX_MAC_DINH,
        base: CAPEX_MAC_DINH,
        best: CAPEX_MAC_DINH
    };
    readonly cashflowKichBan: Record<Cfo003Kichban, number[]> = {
        worst: CASHFLOW_WORST,
        base: CASHFLOW_MAC_DINH,
        best: CASHFLOW_BEST
    };
    readonly npvKichBan = computed(() =>
        this.kichBan.value === 'base'
            ? this.npvTab1.value
            : fallbackNpv(this.laiSuatChietKhau.value, this.capexKichBan[this.kichBan.value], this.cashflowKichBan[this.kichBan.value]),
    );
    readonly irrKichBan = computed(() =>
        this.kichBan.value === 'base'
            ? this.irrTab1.value
            : fallbackIrr(this.capexKichBan[this.kichBan.value], this.cashflowKichBan[this.kichBan.value]),
    );
    readonly khaThi = computed(() => this.npvKichBan.value > 0);
    readonly hoaVonKeToan = computed(() => CHI_PHI_CO_DINH_NAM / TY_LE_LAI_GOP);
    readonly hoaVonTienMat = computed(() => (CHI_PHI_CO_DINH_NAM - KHAU_HAO_NAM) / TY_LE_LAI_GOP);
    readonly hoaVonTaiChinh = computed(() => (CHI_PHI_CO_DINH_NAM + CHI_PHI_TAI_CHINH_TOI_THIEU) / TY_LE_LAI_GOP);
    readonly hoaVonChartOption = computed(() => ({
        tooltip: {trigger: 'axis'},
        legend: {show: false},
        xAxis: {
            type: 'category',
            data: ['Tiền mặt', 'Kế toán', 'Tài chính'],
            axisLabel: {rotate: 20},
        },
        yAxis: {type: 'value', name: 'tỷ ₫'},
        series: [
            {
                name: 'Doanh thu hòa vốn',
                type: 'bar',
                data: [
                    Math.round(this.hoaVonTienMat.value / 1e7) / 100,
                    Math.round(this.hoaVonKeToan.value / 1e7) / 100,
                    Math.round(this.hoaVonTaiChinh.value / 1e7) / 100,
                ],
            },
        ],
    }));
    // Tab4 — cây quyết định backward induction (đơn giản hoá 2 giai đoạn)
    readonly xacSuatThanhCong = ref(60);
    readonly giaTriGiaiDoan2 = GIA_TRI_GIAI_DOAN_2_NEU_THANH_CONG;
    readonly chiPhiMoRong = CHI_PHI_MO_RONG_GIAI_DOAN_2;

    readonly pvGiaTriMoRong = computed(() => this.giaTriGiaiDoan2 / (1 + this.laiSuatChietKhau.value / 100));
    readonly giaTriQuyenChonThuc = computed(
        () => (this.xacSuatThanhCong.value / 100) * Math.max(this.pvGiaTriMoRong.value - this.chiPhiMoRong, 0),
    );
    readonly npvCoQuyenChon = computed(() => this.npvTab1.value + this.giaTriQuyenChonThuc.value);
    readonly quyetDinhTab4 = computed(() =>
        this.giaTriQuyenChonThuc.value > 0 ? 'Giai đoạn hóa tạo giá trị hơn cam kết ngay' : 'Quyết định theo Tab1 (cam kết ngay/không đầu tư)',
    );

    init(): void {
        watch(
            [this.laiSuatChietKhau, this.chiPhiDauTu, this.dongTien],
            () => {
                void this.refreshBudgetFromFormula();
            },
            {deep: true},
        );
    }

    mount(): void {
        void this.refreshBudgetFromFormula();
    }

    destroy(): void {
    }

    /** Tab1 KPIs ← evaluate #62 #63 #64 #65 #67; fallback local nếu API lỗi. */
    async refreshBudgetFromFormula(): Promise<void> {
        const rate = this.laiSuatChietKhau.value / 100;
        const flows = projectCashFlows(this.chiPhiDauTu.value, this.dongTien.value);
        const periods = Math.max(flows.length - 1, 1);
        try {
            const [npvRes, irrRes, mirrRes, piRes, pbRes] = await Promise.all([
                postFormulaEvaluate({formulaNumber: 62, params: {rate}, cashFlows: flows}),
                postFormulaEvaluate({formulaNumber: 63, cashFlows: flows}),
                postFormulaEvaluate({
                    formulaNumber: 64,
                    params: {financeRate: rate, reinvestRate: rate, periods},
                    cashFlows: flows,
                }),
                postFormulaEvaluate({formulaNumber: 65, params: {rate}, cashFlows: flows}),
                postFormulaEvaluate({formulaNumber: 67, params: {rate}, cashFlows: flows}),
            ]);
            const n = (r: { supported?: boolean; result?: number | null; value?: number }) => {
                const raw = r.result ?? r.value;
                return r.supported !== false && typeof raw === 'number' && Number.isFinite(raw) ? raw : null;
            };
            const npvV = n(npvRes);
            const irrV = n(irrRes);
            const mirrV = n(mirrRes);
            const piV = n(piRes);
            const pbV = n(pbRes);
            if (npvV == null || irrV == null || mirrV == null || piV == null || pbV == null) {
                this.clearBudgetBe('evaluate budgeting thiếu result — dùng local');
                return;
            }
            this.beNpv.value = npvV;
            this.beIrrPct.value = irrV * 100;
            this.beMirrPct.value = mirrV * 100;
            this.bePi.value = piV;
            this.bePayback.value = paybackUiFromCatalog(pbV, flows);
            this.beBudgetNote.value = 'NPV/IRR/MIRR/PI ← tính theo công thức #62 #63 #64 #65 #67';
        } catch (e) {
            this.clearBudgetBe(formatRequestError(e));
        }
    }

    setTab(tab: Cfo003Tab): void {
        this.activeTab.value = tab;
    }

    toggleExplain(): void {
        this.explainOpen.value = !this.explainOpen.value;
    }

    setCashflowYear(index: number, value: number): void {
        this.dongTien.value[index] = value;
    }

    addYear(): void {
        this.dongTien.value.push(0);
    }

    removeYear(index: number): void {
        if (this.dongTien.value.length <= 1) return;
        this.dongTien.value.splice(index, 1);
    }

    /** Master: chọn bản đang soạn hoặc nạp dự án đã lưu vào form */
    selectProject(id: string): void {
        this.selectedProjectId.value = id;
        if (id === 'current') return;
        const p = this.savedProjects.value.find((x) => x.id === id);
        if (!p) return;
        this.maDuAn.value = p.ma;
        this.tenDuAn.value = p.ten;
        this.moTaDuAn.value = p.moTa;
        this.chiPhiDauTu.value = p.capex;
        this.laiSuatChietKhau.value = p.laiSuatChietKhau;
        this.dongTien.value = [...p.dongTien];
        this.selectedProjectId.value = 'current';
    }

    /** Reset form về dự án mới (giữ CapEx/CF canonical làm mặc định) */
    newProject(): void {
        this.maDuAn.value = `DA-${String(this.savedProjects.value.length + 1).padStart(3, '0')}`;
        this.tenDuAn.value = '';
        this.moTaDuAn.value = '';
        this.chiPhiDauTu.value = CAPEX_MAC_DINH;
        this.laiSuatChietKhau.value = WACC_MAC_DINH;
        this.dongTien.value = [...CASHFLOW_MAC_DINH];
        this.selectedProjectId.value = 'current';
        this.activeTab.value = 'du_an';
    }

    selectSavedProject(id: string): void {
        this.selectedSavedProjectId.value = id;
    }

    /** Tab2: "Chạy mô phỏng" — hard-code kết quả canonical (BA §9, không có engine random thật) */
    runMonteCarlo(): void {
        this.npvKyVong.value = 500_000_000;
        this.var95.value = -3_800_000_000;
        this.cvar95.value = -5_000_000_000;
        this.xacSuatNpvAm.value = 35;
        this.daChayMoPhong.value = true;
    }

    setKichBan(k: Cfo003Kichban): void {
        this.kichBan.value = k;
    }

    async saveProject(): Promise<void> {
        if (!this.tenDuAn.value || this.dongTien.value.length === 0) {
            await getDialogService().info({message: 'Vui lòng nhập Tên dự án và ít nhất 1 năm dòng tiền.'});
            return;
        }
        const id = `proj-${Date.now()}`;
        this.savedProjects.value.push({
            id,
            ma: this.maDuAn.value || 'DA-?',
            ten: this.tenDuAn.value,
            moTa: this.moTaDuAn.value,
            capex: this.chiPhiDauTu.value,
            laiSuatChietKhau: this.laiSuatChietKhau.value,
            npv: this.npvTab1.value,
            irr: this.irrTab1.value,
            dongTien: [...this.dongTien.value],
            createdAt: new Date().toLocaleString('vi-VN'),
        });
        this.selectedSavedProjectId.value = id;
        await getDialogService().info({message: 'Đã lưu dự án (mock — chưa có API persist thật).'});
    }

    removeProject(id: string): void {
        this.savedProjects.value = this.savedProjects.value.filter((p) => p.id !== id);
        if (this.selectedSavedProjectId.value === id) {
            this.selectedSavedProjectId.value = null;
        }
    }

    private clearBudgetBe(note: string): void {
        this.beNpv.value = null;
        this.beIrrPct.value = null;
        this.beMirrPct.value = null;
        this.bePi.value = null;
        this.bePayback.value = null;
        this.beBudgetNote.value = note;
    }
}
