/**
 * APAR 001 — A: Phân tích Phải thu & Tuổi nợ (MAIN-APAR-01)
 *
 * BA: .claude/legacy/agents/projects/financial-app/screens/fn-apar-001/business-analysis.md
 * T-022 (docs/research/system_audit/FINAL_IMPLEMENTATION_ORDER.md): bảng aging (arRows) nay đọc
 * hoá đơn THẬT từ func.ws.invoice (T-020 InvoiceStore) qua invoiceApi.fetchInvoices() — KHÔNG còn
 * mảng AR_INVOICES hard-code. Chỉ hoá đơn status=OPEN được tính là công nợ còn mở (PAID/VOID không
 * phải phải thu tồn đọng). `asOf` nay là ngày hiện tại thật (trước là hằng số mock 2026-06-30) —
 * bucket/quá hạn phải tính so với "hôm nay" thật để có ý nghĩa với hoá đơn người dùng vừa tạo.
 *
 * T-025 (docs/research/system_audit/T024_GLOBAL_DATA_CONNECTIVITY_AUDIT.md §6): hạn mức tín dụng +
 * ngưỡng cảnh báo mỗi khách hàng nay đọc Customer THẬT từ func.ws.customer (T-025 CustomerStore) qua
 * customerApi.fetchCustomers() — KHÔNG còn hằng số CREDIT_LIMITS/CANH_BAO_DAT_PHAN_TRAM-per-customer
 * hard-code. Khách hàng thật không có Customer record khớp tên vẫn hạn mức=0 (KHÔNG bịa) — hành vi
 * này không đổi so với T-022/T-023, chỉ đổi NGUỒN dữ liệu. `CANH_BAO_DAT_PHAN_TRAM` (const) chỉ còn
 * là NGƯỠNG MẶC ĐỊNH khi Customer chưa có alertThresholdPercent riêng.
 *
 * KHÔNG real (vẫn còn từ T-022/T-023, chưa đổi): APAR002A (Phải trả) và APAR003A (Tồn kho/DIO)
 * KHÔNG có entity thật tương ứng (không có Payable/Inventory entity). Do đó:
 * - DIO_TU_APAR003/DPO_TU_APAR002 (nguồn CCC) vẫn hard-code — CCC vẫn là số lai (DSO thật đã tính
 *   công thức + DIO/DPO minh hoạ), không tự nâng cấp toàn CCC.
 * - Cảnh báo AR_CREDIT_LIMIT_NEAR_THRESHOLD (syncCreditLimitNotifications) NAY ĐÃ NÂNG severity
 *   INFO→WARNING, bỏ nhãn "[Minh hoạ]": vì hanMucTinDung=0 mặc định khi không khớp Customer thật,
 *   vuotNguongCanhBao chỉ có thể true khi CẢ hoá đơn (T-020/T-022) VÀ Customer (T-025) đều thật —
 *   T-023's blocker ("CREDIT_LIMITS has no real backing entity") không còn đúng nữa. Xem comment
 *   đầy đủ tại syncCreditLimitNotifications().
 * - dso24m/DSO_VALUES/refreshDsoSeriesFromFormula17 (chuỗi DSO 24 tháng) không thuộc phạm vi T-022
 *   hay T-025 — giữ nguyên hoàn toàn.
 */
import {Bean, defineScreenRegistration, navigateToScreenId, notificationServiceState, publishNotification, resolveNotification, ScreenModel} from '@common/screen';
import {getDialogService} from 'nts.uk.vue.web';
import {computed, reactive, ref, watch} from 'vue';
import {formatRequestError, postFormulaEvaluate,} from '../../../func/001/a/finance-formulas/utils/finance-formula-api';
import {formatInvoiceError, invoiceApi, type Invoice} from '../../invoice-api';
import {customerApi, formatCustomerError, type Customer} from '../../customer-api';

export type Apar001BucketId = 'CURRENT' | 'PD1_30' | 'PD31_60' | 'PD61_90' | 'PD90P';
export type Apar001BucketFilter = 'ALL' | 'OVERDUE' | Apar001BucketId;

/** Hình chiếu của Invoice thật (T-020) sang tên trường tiếng Việt màn này đã dùng từ trước. */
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

const CANH_BAO_DAT_PHAN_TRAM = 80; // Mặc định SET-APAR-01 (BA §2.2)

// CCC (#97 = DSO+DIO−DPO) — DIO/DPO vẫn hard-code (apar002/003 không có entity thật, T-022 audit —
// xem file header). CCC vẫn là số lai (DSO thật + DIO/DPO minh hoạ), không tự nâng cấp toàn bộ.
const DIO_TU_APAR003 = 16.9; // Nguồn: apar003.a.vm.ts, DIO kỳ 2026-Q2 (BA fn-apar-003 §2.2)
const DPO_TU_APAR002 = 36.0; // Nguồn: apar002.a.vm.ts, dpoHienTai (kỳ hiện tại)

/** Ngày hiện tại thật (local, KHÔNG dùng toISOString() — lệch múi giờ UTC/VN+7 vào cuối ngày). */
function todayIsoVN(): string {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
}

function invoiceToArInvoice(inv: Invoice): Apar001ArInvoice {
    return {
        invoiceId: inv.id,
        doiTac: inv.customerName,
        ngayPhatHanh: inv.issueDate,
        hanThanhToan: inv.dueDate,
        soTienConNo: inv.amount,
    };
}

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

export interface Apar001CustomerLimit {
    creditLimit: number;
    alertThresholdPercent: number;
}

/**
 * Pure — testable without a live fetch. `invoices` phải đã lọc status=OPEN trước khi gọi.
 * T-025: `customersByName` nay dựng từ Customer thật (customerApi.fetchCustomers(), keyed theo tên)
 * — không còn hằng số CREDIT_LIMITS hard-code, và ngưỡng cảnh báo nay đọc TỪNG khách hàng (Customer
 * thật có field alertThresholdPercent riêng) thay vì hằng số toàn cục CANH_BAO_DAT_PHAN_TRAM cũ.
 * Khách hàng không có Customer thật khớp tên vẫn hạn mức=0 (KHÔNG bịa) — hành vi không đổi so với
 * T-022/T-023, chỉ đổi NGUỒN của map và độ chi tiết (per-customer thay vì global).
 */
export function buildArRows(
    invoices: Apar001ArInvoice[],
    asOf: string,
    customersByName: Record<string, Apar001CustomerLimit>,
): Apar001ArRow[] {
    return invoices.map((inv) => {
        const dpd = Math.max(0, diffDays(asOf, inv.hanThanhToan));
        const customer = customersByName[inv.doiTac];
        const hanMucTinDung = customer?.creditLimit ?? 0;
        const nguongCanhBao = customer?.alertThresholdPercent ?? CANH_BAO_DAT_PHAN_TRAM;
        const phanTramHanMuc = hanMucTinDung > 0 ? (inv.soTienConNo / hanMucTinDung) * 100 : 0;
        return {
            ...inv,
            quaHanNgay: dpd,
            bucketId: computeBucket(dpd),
            hanMucTinDung,
            phanTramHanMuc,
            vuotNguongCanhBao: phanTramHanMuc >= nguongCanhBao,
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
    readonly asOf = ref(todayIsoVN());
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

    /** T-022 — hoá đơn thật, status=OPEN, nạp từ invoiceApi.fetchInvoices() trong mount(). */
    readonly invoices = reactive<Invoice[]>([]);
    /** T-025 — khách hàng thật (hạn mức + ngưỡng cảnh báo), nạp từ customerApi.fetchCustomers(). */
    readonly customers = reactive<Customer[]>([]);
    readonly loading = ref(true);
    readonly errorMessage = ref('');

    private readonly customersByName = computed<Record<string, Apar001CustomerLimit>>(() => {
        const map: Record<string, Apar001CustomerLimit> = {};
        for (const c of this.customers) {
            map[c.name] = {creditLimit: c.creditLimit, alertThresholdPercent: c.alertThresholdPercent};
        }
        return map;
    });

    readonly arRows = computed<Apar001ArRow[]>(() =>
        buildArRows(
            this.invoices.filter((i) => i.status === 'OPEN').map(invoiceToArInvoice),
            this.asOf.value,
            this.customersByName.value,
        ),
    );
    /** DSO series — seed mock; mount refresh từng kỳ via #17 (không #99). T-022 không đụng tới. */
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

    async mount(): Promise<void> {
        void this.refreshDsoSeriesFromFormula17();
        watch(this.arRows, (rows) => this.syncCreditLimitNotifications(rows), {immediate: true});
        watch(this.arRows, (rows) => this.syncSeverelyOverdueNotifications(rows), {immediate: true});
        await this.reload();
    }

    destroy(): void {
    }

    /**
     * T-022/T-025 — nạp hoá đơn thật (InvoiceStore, T-020) và khách hàng thật (CustomerStore, T-025)
     * song song. Một trong hai lỗi không chặn cái còn lại — nếu Customer fetch lỗi, arRows vẫn hiện
     * đúng hoá đơn thật với hạn mức=0 (không bịa), thay vì làm cả màn trắng.
     */
    async reload(): Promise<void> {
        this.loading.value = true;
        this.errorMessage.value = '';
        const [invoicesResult, customersResult] = await Promise.allSettled([
            invoiceApi.fetchInvoices(),
            customerApi.fetchCustomers(),
        ]);
        if (invoicesResult.status === 'fulfilled') {
            this.invoices.splice(0, this.invoices.length, ...invoicesResult.value);
        } else {
            this.errorMessage.value = formatInvoiceError(invoicesResult.reason);
        }
        if (customersResult.status === 'fulfilled') {
            this.customers.splice(0, this.customers.length, ...customersResult.value);
        } else if (!this.errorMessage.value) {
            this.errorMessage.value = formatCustomerError(customersResult.reason);
        }
        this.loading.value = false;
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
            // T-025 upgrade (was T-023's permanent-INFO limitation — now resolved):
            // hanMucTinDung defaults to 0 for any customer without a matching real Customer record
            // (buildArRows above), and phanTramHanMuc is 0 whenever hanMucTinDung is 0 — so
            // vuotNguongCanhBao can ONLY be true when a real Customer record with a real creditLimit
            // exists for this exact doiTac. By construction, every notification published in this
            // loop is therefore backed by two real fields: row.soTienConNo (T-020/T-022 Invoice) AND
            // row.hanMucTinDung (T-025 Customer) — the "CREDIT_LIMITS has no real backing entity"
            // blocker T-023 documented no longer applies. Upgraded INFO→WARNING and dropped the
            // "[Minh hoạ]" label accordingly; this is the T-024-recommended payoff of building
            // Customer as the second real entity, not a re-litigation of T-023's original (correct,
            // at the time) reasoning.
            publishNotification({
                code: 'AR_CREDIT_LIMIT_NEAR_THRESHOLD',
                severity: 'WARNING',
                title: 'Hạn mức tín dụng sắp/đã chạm ngưỡng',
                message: `${doiTac} đang sử dụng ${row.phanTramHanMuc.toFixed(1)}% hạn mức tín dụng (${row.soTienConNo.toLocaleString('vi-VN')}₫ / ${row.hanMucTinDung.toLocaleString('vi-VN')}₫). Dữ liệu thật từ InvoiceStore (T-020/T-022) và CustomerStore (T-025).`,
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
     * T-023's "real AR alert" deliverable — still valuable after T-025's credit-limit alert also
     * became real: this one needs no Customer record at all, so it still fires for AR risk even for
     * counterparties apar/101/a hasn't been configured with. Uses only fields real since T-022 —
     * row.bucketId (from row.hanThanhToan, a real Invoice field, against a real "today") and
     * row.soTienConNo (a real Invoice.amount). PD90P (>90 days overdue) is the same bucket boundary
     * already defined for the aging table (computeBucket) — reused, not a new invented threshold.
     * Keyed per invoiceId (not per partner) since a partner can have multiple independently
     * severely-overdue invoices. WARNING, not CRITICAL — conservative for the first real alert.
     */
    private syncSeverelyOverdueNotifications(rows: Apar001ArRow[]): void {
        const severelyOverdue = rows.filter((r) => r.bucketId === 'PD90P');
        for (const row of severelyOverdue) {
            publishNotification({
                code: 'AR_INVOICE_SEVERELY_OVERDUE',
                severity: 'WARNING',
                title: 'Hoá đơn phải thu quá hạn nghiêm trọng (>90 ngày)',
                message: `Hoá đơn ${row.invoiceId} (${row.doiTac}) đã quá hạn ${row.quaHanNgay} ngày — còn nợ ${row.soTienConNo.toLocaleString('vi-VN')}₫. Dữ liệu thật từ InvoiceStore (T-020/T-022).`,
                source: {module: 'apar', screen: 'APAR001_A', rule: 'AR_INVOICE_SEVERELY_OVERDUE', entityId: row.invoiceId},
                persistent: false,
                actionable: true,
                action: {label: 'Xem', screenId: 'APAR001_A'},
            });
        }
        // Resolve against the LIVE notification store, not `rows` membership — a deleted invoice
        // disappears from `rows` entirely, so a "still known, no longer overdue" check (the
        // pattern syncCreditLimitNotifications above uses, keyed by doiTac which usually survives
        // a single invoice's deletion) would silently leave a stale WARNING forever for a deleted
        // invoice. Querying notificationServiceState directly for this code's own un-resolved
        // entries catches both cases: still exists but paid/dates changed, or deleted outright.
        const stillOverdueIds = new Set(severelyOverdue.map((r) => r.invoiceId));
        for (const n of notificationServiceState.notifications) {
            if (n.code === 'AR_INVOICE_SEVERELY_OVERDUE' && !n.resolved && !stillOverdueIds.has(n.source.entityId ?? '')) {
                resolveNotification('AR_INVOICE_SEVERELY_OVERDUE', n.source.entityId);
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

    /** T-022 — empty-state CTA: nơi thật để tạo hoá đơn phải thu (T-021 Invoice Capture). */
    goToInvoiceCapture(): void {
        navigateToScreenId('APAR004_A');
    }

    /** SPEC §7 "→ CF-02 thu" — fn-cf-002 đã bootstrap thật */
    async goToCf02(): Promise<void> {
        const ok = await getDialogService().confirm({message: 'Đưa dữ liệu phải thu sang dự báo dòng tiền (CF-02)?'});
        if (!ok) return;
        navigateToScreenId('CF002_A');
    }
}
