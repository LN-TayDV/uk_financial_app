/**
 * APAR 001 — A: Phân tích Phải thu & Tuổi nợ (MAIN-APAR-01)
 *
 * BA: .claude/legacy/agents/projects/financial-app/screens/fn-apar-001/business-analysis.md
 * Phase 0 — chưa có BE (module `apar` mới, domain "new-logic"). Toàn bộ dữ liệu mock hard-code.
 *
 * SỐ LIỆU CANONICAL (BA §10, KHÔNG bịa lại):
 * - AR 5 hoá đơn hợp lệ + Tổng phải thu 50.000.000.000₫ — khớp CHÍNH XÁC `data004.a.vm.ts`
 *   (`AR_INVOICES`, loại trừ dòng lỗi validate `INV-AR-2026-115`). Cùng công thức dpd/bucket.
 * - DSO kỳ hiện tại = 52 ngày — khớp giá trị đã dùng ở `cfo007.a.vm.ts` (metric `dso`, ghi chú
 *   "nguồn deep-link MAIN-APAR-01 chưa bootstrap"). Nay đóng vòng lặp canonical, không đặt số khác.
 * - Hạn mức tín dụng/% cảnh báo mỗi KH khớp `apar101.a.vm.ts` (SET-APAR-01) — 3/5 KH vượt ngưỡng 80%.
 * - CCC (#97 = DSO+DIO−DPO) = 52 + 16,9 − 36 = 32,9 ngày (2026-08, đóng gap cùng `fn-apar-003`).
 *   DIO=16,9 ngày là số canonical của `apar003.a.vm.ts` (DIO kỳ 2026-Q2, đọc field `data002`
 *   TON_KHO/GVHB) — hard-code lại ở đây theo đúng pattern hiện có của module (mỗi VM tự mock,
 *   khớp số bằng tay, KHÔNG import chéo VM giữa apar001/apar003). DPO=36 ngày khớp `apar002.a.vm.ts`.
 * - DSO 24 tháng là chuỗi tự thiết kế (không có canonical khác ngoài kỳ hiện tại), tăng dần
 *   40,0 → 52,0 phản ánh chất lượng thu xấu đi, nhất quán tỷ lệ quá hạn quan sát được (35/50 tỷ).
 */
import {Bean, defineScreenRegistration, navigateToScreenId, publishNotification, resolveNotification, ScreenModel} from '@common/screen';
import {getDialogService} from 'nts.uk.vue.web';
import {computed, ref, watch} from 'vue';
import {formatRequestError, postFormulaEvaluate,} from '../../../func/001/a/finance-formulas/utils/finance-formula-api';

export type Apar001BucketId = 'CURRENT' | 'PD1_30' | 'PD31_60' | 'PD61_90' | 'PD90P';
export type Apar001BucketFilter = 'ALL' | 'OVERDUE' | Apar001BucketId;

export interface Apar001ArInvoice {
    invoiceId: string;
    doiTac: string;
    ngayPhatHanh: string; // ISO yyyy-MM-dd
    hanThanhToan: string; // ISO yyyy-MM-dd
    soTienConNo: number;
}

export interface Apar001ArRow extends Apar001ArInvoice {
    quaHanNgay: number;
    bucketId: Apar001BucketId;
    hanMucTinDung: number;
    phanTramHanMuc: number;
    vuotNguongCanhBao: boolean;
}

export interface Apar001DsoPoint {
    period: string; // yyyy-MM
    dso: number;
}

export interface Apar001DsoTableRow extends Apar001DsoPoint {
    deltaMoM: number | null;
    deltaYoY: number | null;
    cert: 'Nháp' | 'Đã chốt';
}

const APAR001_A_REG = defineScreenRegistration({
    path: 'apar/001/a',
    layout: {screenTitle: 'Phân tích Phải thu & Tuổi nợ'},
});

const AS_OF = '2026-06-30'; // Khớp wireframe SPEC §4 "asOf: 30/06/2026" và asOf của data004.a.vm.ts
const CANH_BAO_DAT_PHAN_TRAM = 80; // Mặc định SET-APAR-01 (BA §2.2)

// CCC (#97 = DSO+DIO−DPO) — đóng gap nhờ fn-apar-003 (2026-08). DIO hard-code khớp DIO kỳ 2026-Q2
// của apar003.a.vm.ts (KHÔNG import chéo VM — mỗi VM tự mock, khớp số bằng tay, đúng pattern hiện
// có của module). DPO khớp dpoHienTai (kỳ hiện tại) của apar002.a.vm.ts.
const DIO_TU_APAR003 = 16.9; // Nguồn: apar003.a.vm.ts, DIO kỳ 2026-Q2 (BA fn-apar-003 §2.2)
const DPO_TU_APAR002 = 36.0; // Nguồn: apar002.a.vm.ts, dpoHienTai (kỳ hiện tại)

// TODO BE: nạp thật từ GET /apar/ar/aging?asOf= khi có backend
// Giữ NGUYÊN 5 dòng hợp lệ từ data004.a.vm.ts (AR_INVOICES) — không tự bịa số liệu AR khác.
const AR_INVOICES: Apar001ArInvoice[] = [
    {
        invoiceId: 'INV-AR-2026-101',
        doiTac: 'Cty CP ABC',
        ngayPhatHanh: '2026-05-15',
        hanThanhToan: '2026-06-14',
        soTienConNo: 20_000_000_000
    },
    {
        invoiceId: 'INV-AR-2026-102',
        doiTac: 'Cty TNHH XYZ',
        ngayPhatHanh: '2026-06-01',
        hanThanhToan: '2026-07-01',
        soTienConNo: 15_000_000_000
    },
    {
        invoiceId: 'INV-AR-2026-088',
        doiTac: 'Cty CP Đại Nam',
        ngayPhatHanh: '2026-03-20',
        hanThanhToan: '2026-04-19',
        soTienConNo: 8_000_000_000
    },
    {
        invoiceId: 'INV-AR-2026-075',
        doiTac: 'Cty TNHH Miền Đông',
        ngayPhatHanh: '2026-02-10',
        hanThanhToan: '2026-03-11',
        soTienConNo: 5_000_000_000
    },
    {
        invoiceId: 'INV-AR-2026-110',
        doiTac: 'Cty CP Sao Mai',
        ngayPhatHanh: '2026-06-10',
        hanThanhToan: '2026-06-25',
        soTienConNo: 2_000_000_000
    },
];

// TODO BE: đọc thật từ GET /settings/apar/credit-limits (fn-apar-101) khi có cross-module read API.
// Khớp CHÍNH XÁC bảng ở apar101.a.vm.ts (BA §2.2) — không tự đặt số khác.
const CREDIT_LIMITS: Record<string, number> = {
    'Cty CP ABC': 25_000_000_000,
    'Cty TNHH XYZ': 30_000_000_000,
    'Cty CP Đại Nam': 8_500_000_000,
    'Cty TNHH Miền Đông': 6_000_000_000,
    'Cty CP Sao Mai': 10_000_000_000,
};

const BUCKET_LABEL: Record<Apar001BucketId, string> = {
    CURRENT: 'Trong hạn',
    PD1_30: 'Quá hạn 1–30 ngày',
    PD31_60: 'Quá hạn 31–60 ngày',
    PD61_90: 'Quá hạn 61–90 ngày',
    PD90P: 'Quá hạn >90 ngày',
};

const BUCKET_COLOR: Record<Apar001BucketId, string> = {
    CURRENT: '#12b76a',
    PD1_30: '#f79009',
    PD31_60: '#dc6803',
    PD61_90: '#f04438',
    PD90P: '#b42318',
};

function computeBucket(dpd: number): Apar001BucketId {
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

function buildArRows(): Apar001ArRow[] {
    return AR_INVOICES.map((inv) => {
        const dpd = Math.max(0, diffDays(AS_OF, inv.hanThanhToan));
        const hanMucTinDung = CREDIT_LIMITS[inv.doiTac] ?? 0;
        const phanTramHanMuc = hanMucTinDung > 0 ? (inv.soTienConNo / hanMucTinDung) * 100 : 0;
        return {
            ...inv,
            quaHanNgay: dpd,
            bucketId: computeBucket(dpd),
            hanMucTinDung,
            phanTramHanMuc,
            vuotNguongCanhBao: phanTramHanMuc >= CANH_BAO_DAT_PHAN_TRAM,
        };
    });
}

// DSO 24 tháng (2024-07 → 2026-06) — chuỗi tự thiết kế minh hoạ, kỳ hiện tại = 52 (canonical, khớp
// cfo007.a.vm.ts). Tăng dần phản ánh chất lượng thu xấu đi (BA §10).
const DSO_VALUES: number[] = [
    40.0, 40.5, 41.0, 41.2, 41.8, 42.3, 42.9, 43.4, 44.0, 44.6, 45.1, 45.5,
    46.0, 46.6, 47.2, 47.8, 48.3, 48.9, 49.4, 50.0, 50.5, 51.0, 51.5, 52.0,
];

function buildDso24m(): Apar001DsoPoint[] {
    const start = new Date('2024-07-01T00:00:00');
    return DSO_VALUES.map((dso, i) => {
        const d = new Date(start.getFullYear(), start.getMonth() + i, 1);
        const period = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
        return {period, dso};
    });
}

@Bean(APAR001_A_REG)
export class Apar001A extends ScreenModel {
    readonly asOf = ref(AS_OF);
    readonly bucketFilter = ref<Apar001BucketFilter>('ALL');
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
    readonly canhBaoDatPhanTram = CANH_BAO_DAT_PHAN_TRAM;

    readonly arRows = computed<Apar001ArRow[]>(() => buildArRows());
    /** DSO series — seed mock; mount refresh từng kỳ via #17 (không #99). */
    readonly dso24m = ref<Apar001DsoPoint[]>(buildDso24m());
    readonly beDsoNote = ref('');

    readonly filteredRows = computed(() => {
        const filter = this.bucketFilter.value;
        if (filter === 'ALL') return this.arRows.value;
        if (filter === 'OVERDUE') return this.arRows.value.filter((r) => r.bucketId !== 'CURRENT');
        return this.arRows.value.filter((r) => r.bucketId === filter);
    });

    readonly tongPhaiThu = computed(() => this.arRows.value.reduce((sum, r) => sum + r.soTienConNo, 0));
    readonly soDuQuaHan = computed(() => this.arRows.value.filter((r) => r.bucketId !== 'CURRENT').reduce((sum, r) => sum + r.soTienConNo, 0));
    readonly tyLeNoXau = computed(() => (this.tongPhaiThu.value > 0 ? (this.soDuQuaHan.value / this.tongPhaiThu.value) * 100 : 0));

    readonly bucketTotals = computed(() => {
        const totals: Record<Apar001BucketId, number> = {CURRENT: 0, PD1_30: 0, PD31_60: 0, PD61_90: 0, PD90P: 0};
        for (const r of this.arRows.value) totals[r.bucketId] += r.soTienConNo;
        return totals;
    });

    // DSO kỳ hiện tại + Δ MoM/Δ YoY/CAGR 24M — canonical kỳ hiện tại = 52 (khớp cfo007.a.vm.ts)
    readonly dsoHienTai = computed(() => this.dso24m.value.at(-1)!.dso);
    readonly dsoDeltaMoM = computed(() => {
        const arr = this.dso24m.value;
        return arr.at(-1)!.dso - arr.at(-2)!.dso;
    });
    readonly dsoDeltaYoY = computed(() => {
        const arr = this.dso24m.value;
        return arr.at(-1)!.dso - arr.at(-13)!.dso; // 12 tháng trước kỳ hiện tại
    });
    readonly dsoCagr = computed(() => {
        const arr = this.dso24m.value;
        const first = arr[0]!.dso;
        const years = (arr.length - 1) / 12;
        if (first <= 0 || years <= 0) return null;
        return (Math.pow(this.dsoHienTai.value / first, 1 / years) - 1) * 100;
    });

    // Bảng DSO 24 tháng (Tháng | DSO | Δ MoM | Δ YoY | CERT) — kỳ cuối (hiện tại) chưa chốt = "Nháp"
    readonly dsoTableRows = computed<Apar001DsoTableRow[]>(() => {
        const arr = this.dso24m.value;
        return arr.map((p, i) => ({
            ...p,
            deltaMoM: i > 0 ? p.dso - arr[i - 1]!.dso : null,
            deltaYoY: i >= 12 ? p.dso - arr[i - 12]!.dso : null,
            cert: i === arr.length - 1 ? 'Nháp' : 'Đã chốt',
        }));
    });

    // CCC (#97 = DSO+DIO−DPO) — xem hằng số DIO_TU_APAR003/DPO_TU_APAR002 ở đầu file.
    readonly ccc = computed(() => (this.dsoHienTai.value + DIO_TU_APAR003 - DPO_TU_APAR002).toFixed(1) + ' ngày');
    readonly cccHint = computed(
        () =>
            `CCC = DSO(${this.dsoHienTai.value.toFixed(1)}) + DIO(${DIO_TU_APAR003.toFixed(1)}, nguồn apar003) − DPO(${DPO_TU_APAR002.toFixed(1)}, nguồn apar002).`,
    );

    readonly agingChartOption = computed(() => {
        const totals = this.bucketTotals.value;
        const buckets: Apar001BucketId[] = ['CURRENT', 'PD1_30', 'PD31_60', 'PD61_90', 'PD90P'];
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

    readonly dsoChartOption = computed(() => ({
        grid: {left: 48, right: 16, top: 24, bottom: 32},
        tooltip: {trigger: 'axis' as const},
        xAxis: {type: 'category' as const, data: this.dso24m.value.map((p) => p.period)},
        yAxis: {type: 'value' as const, name: 'ngày'},
        series: [{
            name: 'DSO (#17)',
            type: 'line' as const,
            data: this.dso24m.value.map((p) => p.dso),
            smooth: true,
            areaStyle: {opacity: 0.08}
        }],
    }));

    init(): void {
    }

    mount(): void {
        void this.refreshDsoSeriesFromFormula17();
        watch(this.arRows, (rows) => this.syncCreditLimitNotifications(rows), {immediate: true});
    }

    destroy(): void {
    }

    /**
     * vuotNguongCanhBao đã được tính từ trước (SET-APAR-01's ngưỡng) nhưng chưa từng render ở đâu
     * — publish vào Global Notification Widget thay vì để im lặng trong VM. Mỗi đối tác quá ngưỡng
     * là một notification ổn định theo doiTac (không tạo bản sao mỗi lần recompute); đối tác không
     * còn quá ngưỡng thì resolve.
     */
    private syncCreditLimitNotifications(rows: Apar001ArRow[]): void {
        const overThreshold = new Map<string, Apar001ArRow>();
        for (const row of rows) {
            if (row.vuotNguongCanhBao && !overThreshold.has(row.doiTac)) {
                overThreshold.set(row.doiTac, row);
            }
        }
        for (const [doiTac, row] of overThreshold) {
            // T-001 (docs/research/system_audit/ALERT_TRUST_FINAL.md): AR_INVOICES/CREDIT_LIMITS
            // are hardcoded mock tables (file header: "Phase 0 - chua co BE ... mock hard-code"),
            // not real invoice data. CRITICAL/WARNING is not permitted for fabricated financial
            // data. Downgraded to INFO with explicit disclosure until Transaction Capture
            // (T-020..023) makes this real.
            publishNotification({
                code: 'AR_CREDIT_LIMIT_NEAR_THRESHOLD',
                severity: 'INFO',
                title: '[Minh hoạ] Hạn mức tín dụng sắp/đã chạm ngưỡng',
                message: `${doiTac} đang sử dụng ${row.phanTramHanMuc.toFixed(1)}% hạn mức tín dụng (${row.soTienConNo.toLocaleString('vi-VN')}₫ / ${row.hanMucTinDung.toLocaleString('vi-VN')}₫). Dữ liệu minh hoạ cục bộ (chưa kết nối số liệu hoá đơn thật) — không phải cảnh báo dựa trên dữ liệu thật.`,
                source: {module: 'apar', screen: 'APAR001_A', rule: 'AR_CREDIT_LIMIT_NEAR_THRESHOLD', entityId: doiTac},
                persistent: false,
                actionable: true,
                action: {label: 'Xem', screenId: 'APAR001_A'},
            });
        }
        const knownPartners = new Set(rows.map((r) => r.doiTac));
        for (const doiTac of knownPartners) {
            if (!overThreshold.has(doiTac)) {
                resolveNotification('AR_CREDIT_LIMIT_NEAR_THRESHOLD', doiTac);
            }
        }
    }

    /**
     * Mỗi kỳ: #17 daysSalesOutstanding(receivableTurnover=365/dsoMock).
     * Chọn #17 (ratios) — không #99 working-capital receivablePeriod.
     */
    async refreshDsoSeriesFromFormula17(): Promise<void> {
        const seed = buildDso24m();
        try {
            const evaluated = await Promise.all(
                seed.map(async (p) => {
                    const turnover = 365 / p.dso;
                    const res = await postFormulaEvaluate({
                        formulaNumber: 17,
                        params: {receivableTurnover: turnover},
                    });
                    const raw = res.result ?? (res as { value?: number }).value;
                    if (res.supported !== false && typeof raw === 'number' && Number.isFinite(raw)) {
                        return {period: p.period, dso: raw};
                    }
                    return p;
                }),
            );
            this.dso24m.value = evaluated;
            this.beDsoNote.value = 'DSO series ← tính theo công thức #17 từng kỳ';
        } catch (e) {
            this.dso24m.value = seed;
            this.beDsoNote.value = formatRequestError(e);
        }
    }

    setBucketFilter(filter: Apar001BucketFilter): void {
        this.bucketFilter.value = filter;
    }

    /** SPEC §7 "Lọc quá hạn" — chip = 4 bucket PD* */
    filterOverdue(): void {
        this.bucketFilter.value = 'OVERDUE';
    }

    toggleExplain(): void {
        this.explainOpen.value = !this.explainOpen.value;
    }

    /** OP-03: xuất Excel aging — client-side, chưa phải blob BE thật */
    exportExcel(): void {
        // TODO BE: thay bằng gọi API export Excel thật (blob response) khi có backend
        const header = 'Đối tác,Mã HĐ,Ngày PH,Hạn TT,Còn nợ,Quá hạn (ngày),Bucket,% Hạn mức\n';
        const rows = this.filteredRows.value
            .map(
                (r) =>
                    `"${r.doiTac}",${r.invoiceId},${r.ngayPhatHanh},${r.hanThanhToan},${r.soTienConNo},${r.quaHanNgay},${BUCKET_LABEL[r.bucketId]},${r.phanTramHanMuc.toFixed(1)}`,
            )
            .join('\n');
        const blob = new Blob([header + rows], {type: 'text/csv;charset=utf-8;'});
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'apar-aging-phai-thu.csv';
        link.click();
        URL.revokeObjectURL(url);
    }

    /** SPEC §7 "Mở nguồn dữ liệu" — fn-data-004 đã bootstrap thật */
    goToDataSource(): void {
        navigateToScreenId('DATA004_A');
    }

    /** SPEC §7 "→ CF-02 thu" — fn-cf-002 đã bootstrap thật */
    async goToCf02(): Promise<void> {
        const ok = await getDialogService().confirm({message: 'Đưa dữ liệu phải thu sang dự báo dòng tiền (CF-02)?'});
        if (!ok) return;
        navigateToScreenId('CF002_A');
    }
}
