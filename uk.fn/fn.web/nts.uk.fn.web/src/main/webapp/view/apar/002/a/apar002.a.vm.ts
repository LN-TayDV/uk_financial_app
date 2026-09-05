/**
 * APAR 002 — A: Phân tích Phải trả & Lịch đến hạn (MAIN-APAR-02)
 *
 * BA: .claude/legacy/agents/projects/financial-app/screens/fn-apar-002/business-analysis.md
 * Phase 0 — chưa có BE (module `apar` mới, domain "new-logic"). Toàn bộ dữ liệu mock hard-code.
 *
 * SỐ LIỆU CANONICAL (BA §10, KHÔNG bịa lại):
 * - AP 4 hoá đơn + Tổng phải trả 45.000.000.000₫ — khớp CHÍNH XÁC `data004.a.vm.ts` (`AP_INVOICES`).
 *   Cùng công thức dpd/bucket như `apar001.a.vm.ts`.
 * - "Đến hạn 7 ngày" = 18.000.000.000₫ — chỉ INV-AP-2026-201 (hạn 2026-07-05) rơi vào cửa sổ
 *   [asOf, asOf+7] tính từ asOf 2026-06-30.
 * - %CK sớm mỗi NCC khớp `apar101.a.vm.ts` (SET-APAR-01): 2,0%/1,5%/1,0%/0,0% — tổng tiết kiệm mô
 *   phỏng nếu trả sớm toàn bộ = 630.000.000₫.
 * - DPO không có canonical toàn hệ thống — chuỗi 24 tháng tự thiết kế minh hoạ (giống cách
 *   `cfo004.a.vm.ts` chọn baseline DSO/DPO khi SPEC không cho số cụ thể), tăng nhẹ 30,0 → 36,0 ngày.
 */
import {Bean, defineScreenRegistration, navigateToScreenId, ScreenModel} from '@common/screen';
import {getDialogService} from 'nts.uk.vue.web';
import {computed, ref} from 'vue';
import {formatRequestError, postFormulaEvaluate,} from '../../../func/001/a/finance-formulas/utils/finance-formula-api';

export type Apar002BucketId = 'CURRENT' | 'PD1_30' | 'PD31_60' | 'PD61_90' | 'PD90P';
export type Apar002BucketFilter = 'ALL' | Apar002BucketId;

export interface Apar002ApInvoice {
    invoiceId: string;
    doiTac: string;
    ngayPhatHanh: string; // ISO yyyy-MM-dd
    hanThanhToan: string; // ISO yyyy-MM-dd
    soTienConNo: number;
}

export interface Apar002ApRow extends Apar002ApInvoice {
    quaHanNgay: number;
    bucketId: Apar002BucketId;
    denHan7Ngay: boolean;
    phanTramCkSom: number;
    tietKiemCkSom: number;
}

export interface Apar002DpoPoint {
    period: string; // yyyy-MM
    dpo: number;
}

export interface Apar002DpoTableRow extends Apar002DpoPoint {
    deltaMoM: number | null;
    deltaYoY: number | null;
    cert: 'Nháp' | 'Đã chốt';
}

const APAR002_A_REG = defineScreenRegistration({
    path: 'apar/002/a',
    layout: {screenTitle: 'Phân tích Phải trả & Lịch đến hạn'},
});

const AS_OF = '2026-06-30'; // Khớp wireframe SPEC §4 và asOf của data004.a.vm.ts
const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

// TODO BE: nạp thật từ GET /apar/ap/aging?asOf= khi có backend
// Giữ NGUYÊN 4 dòng từ data004.a.vm.ts (AP_INVOICES) — không tự bịa số liệu AP khác.
const AP_INVOICES: Apar002ApInvoice[] = [
    {
        invoiceId: 'INV-AP-2026-201',
        doiTac: 'NCC Vật tư Miền Bắc',
        ngayPhatHanh: '2026-06-05',
        hanThanhToan: '2026-07-05',
        soTienConNo: 18_000_000_000
    },
    {
        invoiceId: 'INV-AP-2026-188',
        doiTac: 'NCC Thép Miền Trung',
        ngayPhatHanh: '2026-05-01',
        hanThanhToan: '2026-05-31',
        soTienConNo: 12_000_000_000
    },
    {
        invoiceId: 'INV-AP-2026-165',
        doiTac: 'NCC Bao bì ABC',
        ngayPhatHanh: '2026-03-15',
        hanThanhToan: '2026-04-14',
        soTienConNo: 9_000_000_000
    },
    {
        invoiceId: 'INV-AP-2026-140',
        doiTac: 'NCC Vận tải Miền Nam',
        ngayPhatHanh: '2026-02-01',
        hanThanhToan: '2026-03-02',
        soTienConNo: 6_000_000_000
    },
];

// TODO BE: đọc thật từ GET /settings/apar/credit-limits (fn-apar-101) khi có cross-module read API.
// Khớp CHÍNH XÁC bảng ở apar101.a.vm.ts (BA §2.2) — không tự đặt số khác.
const CK_SOM_PERCENT: Record<string, number> = {
    'NCC Vật tư Miền Bắc': 2.0,
    'NCC Thép Miền Trung': 1.5,
    'NCC Bao bì ABC': 1.0,
    'NCC Vận tải Miền Nam': 0.0,
};

const BUCKET_LABEL: Record<Apar002BucketId, string> = {
    CURRENT: 'Trong hạn',
    PD1_30: 'Quá hạn 1–30 ngày',
    PD31_60: 'Quá hạn 31–60 ngày',
    PD61_90: 'Quá hạn 61–90 ngày',
    PD90P: 'Quá hạn >90 ngày',
};

const BUCKET_COLOR: Record<Apar002BucketId, string> = {
    CURRENT: '#12b76a',
    PD1_30: '#f79009',
    PD31_60: '#dc6803',
    PD61_90: '#f04438',
    PD90P: '#b42318',
};

function computeBucket(dpd: number): Apar002BucketId {
    if (dpd <= 0) return 'CURRENT';
    if (dpd <= 30) return 'PD1_30';
    if (dpd <= 60) return 'PD31_60';
    if (dpd <= 90) return 'PD61_90';
    return 'PD90P';
}

function diffDays(asOfIso: string, dueIso: string): number {
    const asOf = new Date(asOfIso).getTime();
    const due = new Date(dueIso).getTime();
    return Math.round((asOf - due) / 86_400_000);
}

function buildApRows(): Apar002ApRow[] {
    const asOfMs = new Date(AS_OF).getTime();
    return AP_INVOICES.map((inv) => {
        const dpd = Math.max(0, diffDays(AS_OF, inv.hanThanhToan));
        const dueMs = new Date(inv.hanThanhToan).getTime();
        const denHan7Ngay = dueMs >= asOfMs && dueMs <= asOfMs + WEEK_MS;
        const phanTramCkSom = CK_SOM_PERCENT[inv.doiTac] ?? 0;
        return {
            ...inv,
            quaHanNgay: dpd,
            bucketId: computeBucket(dpd),
            denHan7Ngay,
            phanTramCkSom,
            tietKiemCkSom: inv.soTienConNo * (phanTramCkSom / 100),
        };
    });
}

// DPO 24 tháng (2024-07 → 2026-06) — chuỗi tự thiết kế minh hoạ (không có canonical toàn hệ thống),
// tăng nhẹ phản ánh công ty giãn kỳ trả chậm hơn (tích cực cho dòng tiền, BA §10).
const DPO_VALUES: number[] = [
    30.0, 30.2, 30.5, 30.8, 31.0, 31.3, 31.6, 31.9, 32.2, 32.5, 32.8, 33.1,
    33.4, 33.7, 34.0, 34.3, 34.6, 34.9, 35.2, 35.5, 35.7, 35.8, 35.9, 36.0,
];

function buildDpo24m(): Apar002DpoPoint[] {
    const start = new Date('2024-07-01T00:00:00');
    return DPO_VALUES.map((dpo, i) => {
        const d = new Date(start.getFullYear(), start.getMonth() + i, 1);
        const period = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
        return {period, dpo};
    });
}

@Bean(APAR002_A_REG)
export class Apar002A extends ScreenModel {
    readonly asOf = ref(AS_OF);
    readonly bucketFilter = ref<Apar002BucketFilter>('ALL');
    readonly bucketTabs = [
        {id: 'ALL', title: 'Tất cả'},
        {id: 'CURRENT', title: 'Trong hạn'},
        {id: 'PD1_30', title: '1–30'},
        {id: 'PD31_60', title: '31–60'},
        {id: 'PD61_90', title: '61–90'},
        {id: 'PD90P', title: '>90'},
    ] as const;
    readonly explainOpen = ref(false);
    readonly bucketLabel = BUCKET_LABEL;
    readonly bucketColor = BUCKET_COLOR;

    readonly apRows = computed<Apar002ApRow[]>(() => buildApRows());
    /** DPO series — seed mock; mount refresh từng kỳ via #19 (không #100). */
    readonly dpo24m = ref<Apar002DpoPoint[]>(buildDpo24m());
    readonly beDpoNote = ref('');

    readonly filteredRows = computed(() => {
        const filter = this.bucketFilter.value;
        if (filter === 'ALL') return this.apRows.value;
        return this.apRows.value.filter((r) => r.bucketId === filter);
    });

    readonly tongPhaiTra = computed(() => this.apRows.value.reduce((sum, r) => sum + r.soTienConNo, 0));

    readonly bucketTotals = computed(() => {
        const totals: Record<Apar002BucketId, number> = {CURRENT: 0, PD1_30: 0, PD31_60: 0, PD61_90: 0, PD90P: 0};
        for (const r of this.apRows.value) totals[r.bucketId] += r.soTienConNo;
        return totals;
    });

    /** SPEC §5 "Lịch tuần" — hoá đơn AP có hạn TT trong [asOf, asOf+7 ngày] */
    readonly lichTuan = computed(() => this.apRows.value.filter((r) => r.denHan7Ngay));
    readonly denHan7Ngay = computed(() => this.lichTuan.value.reduce((sum, r) => sum + r.soTienConNo, 0));

    /** Tiết kiệm CK sớm mô phỏng — Σ (Còn nợ × %CK sớm) theo fn-apar-101 (BA §2.3) */
    readonly tietKiemCkSom = computed(() => this.apRows.value.reduce((sum, r) => sum + r.tietKiemCkSom, 0));

    readonly dpoHienTai = computed(() => this.dpo24m.value.at(-1)!.dpo);
    readonly dpoDeltaMoM = computed(() => {
        const arr = this.dpo24m.value;
        return arr.at(-1)!.dpo - arr.at(-2)!.dpo;
    });
    readonly dpoDeltaYoY = computed(() => {
        const arr = this.dpo24m.value;
        return arr.at(-1)!.dpo - arr.at(-13)!.dpo;
    });
    readonly dpoCagr = computed(() => {
        const arr = this.dpo24m.value;
        const first = arr[0]!.dpo;
        const years = (arr.length - 1) / 12;
        if (first <= 0 || years <= 0) return null;
        return (Math.pow(this.dpoHienTai.value / first, 1 / years) - 1) * 100;
    });

    readonly dpoTableRows = computed<Apar002DpoTableRow[]>(() => {
        const arr = this.dpo24m.value;
        return arr.map((p, i) => ({
            ...p,
            deltaMoM: i > 0 ? p.dpo - arr[i - 1]!.dpo : null,
            deltaYoY: i >= 12 ? p.dpo - arr[i - 12]!.dpo : null,
            cert: i === arr.length - 1 ? 'Nháp' : 'Đã chốt',
        }));
    });

    readonly agingChartOption = computed(() => {
        const totals = this.bucketTotals.value;
        const buckets: Apar002BucketId[] = ['CURRENT', 'PD1_30', 'PD31_60', 'PD61_90', 'PD90P'];
        return {
            grid: {left: 70, right: 16, top: 24, bottom: 32},
            tooltip: {trigger: 'axis' as const},
            xAxis: {type: 'category' as const, data: buckets.map((b) => BUCKET_LABEL[b])},
            yAxis: {type: 'value' as const, name: '₫'},
            series: [
                {
                    name: 'Còn nợ',
                    type: 'bar' as const,
                    data: buckets.map((b) => ({value: totals[b], itemStyle: {color: BUCKET_COLOR[b]}})),
                },
            ],
        };
    });

    readonly dpoChartOption = computed(() => ({
        grid: {left: 48, right: 16, top: 24, bottom: 32},
        tooltip: {trigger: 'axis' as const},
        xAxis: {type: 'category' as const, data: this.dpo24m.value.map((p) => p.period)},
        yAxis: {type: 'value' as const, name: 'ngày'},
        series: [{
            name: 'DPO (#19)',
            type: 'line' as const,
            data: this.dpo24m.value.map((p) => p.dpo),
            smooth: true,
            areaStyle: {opacity: 0.08}
        }],
    }));

    init(): void {
    }

    mount(): void {
        void this.refreshDpoSeriesFromFormula19();
    }

    destroy(): void {
    }

    /**
     * Mỗi kỳ: #19 daysPayableOutstanding(payableTurnover=365/dpoMock).
     * Chọn #19 (ratios) — không #100 working-capital payablePeriod.
     */
    async refreshDpoSeriesFromFormula19(): Promise<void> {
        const seed = buildDpo24m();
        try {
            const evaluated = await Promise.all(
                seed.map(async (p) => {
                    const turnover = 365 / p.dpo;
                    const res = await postFormulaEvaluate({
                        formulaNumber: 19,
                        params: {payableTurnover: turnover},
                    });
                    const raw = res.result ?? (res as { value?: number }).value;
                    if (res.supported !== false && typeof raw === 'number' && Number.isFinite(raw)) {
                        return {period: p.period, dpo: raw};
                    }
                    return p;
                }),
            );
            this.dpo24m.value = evaluated;
            this.beDpoNote.value = 'DPO series ← tính theo công thức #19 từng kỳ';
        } catch (e) {
            this.dpo24m.value = seed;
            this.beDpoNote.value = formatRequestError(e);
        }
    }

    setBucketFilter(filter: Apar002BucketFilter): void {
        this.bucketFilter.value = filter;
    }

    toggleExplain(): void {
        this.explainOpen.value = !this.explainOpen.value;
    }

    /** OP-03: xuất lịch thanh toán — client-side, chưa phải blob BE thật */
    exportSchedule(): void {
        // TODO BE: thay bằng gọi API export Excel/PDF thật khi có backend
        const header = 'Nhà cung cấp,Mã HĐ,Ngày PH,Hạn TT,Còn nợ,Quá hạn (ngày),Bucket,Đến hạn 7N,%CK sớm,Tiết kiệm CK sớm\n';
        const rows = this.filteredRows.value
            .map(
                (r) =>
                    `"${r.doiTac}",${r.invoiceId},${r.ngayPhatHanh},${r.hanThanhToan},${r.soTienConNo},${r.quaHanNgay},${BUCKET_LABEL[r.bucketId]},${r.denHan7Ngay ? 'Có' : 'Không'},${r.phanTramCkSom},${r.tietKiemCkSom}`,
            )
            .join('\n');
        const blob = new Blob([header + rows], {type: 'text/csv;charset=utf-8;'});
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'apar-lich-thanh-toan-phai-tra.csv';
        link.click();
        URL.revokeObjectURL(url);
    }

    /** SPEC §7 "Mở DATA" — fn-data-004 đã bootstrap thật */
    goToDataSource(): void {
        navigateToScreenId('DATA004_A');
    }

    /** SPEC §7 "Đưa vào giả định CF-02" — fn-cf-002 đã bootstrap thật; SPEC §8 rule 1: KHÔNG tạo lệnh chi */
    async goToCf02(): Promise<void> {
        const ok = await getDialogService().confirm({message: 'Đưa lịch phải trả vào giả định dự báo dòng tiền (CF-02)? (Chỉ tham chiếu — không tạo lệnh chi)'});
        if (!ok) return;
        navigateToScreenId('CF002_A');
    }
}
