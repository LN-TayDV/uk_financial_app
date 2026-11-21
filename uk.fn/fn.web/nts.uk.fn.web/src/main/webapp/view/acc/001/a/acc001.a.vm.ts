/**
 * ACC 001 — A: Chi tiết Dòng tiền & Thanh khoản (Cash Flow & Liquidity)
 *
 * Port sang contract `uk.vue` MVVM (`@Bean` + `ScreenModel` + `getModel('ACC001_A')`).
 *
 * Business pattern **FB-07 Financial Statement** (SPEC §4.1): KPI strip
 * (tiền vào / tiền ra / cân đối / ngưỡng an toàn), filter bar (kỳ, danh mục,
 * trạng thái, loại, khoảng ngày), bảng sao kê dòng tiền + phân trang, tab
 * {Danh sách | Phân bổ | Xu hướng} với 2 biểu đồ ECharts.
 *
 * Backend: mock — SPEC §7.5 cần `GET /api/cashflow/statement`,
 * `GET /api/cashflow/movement/{id}`, `POST /api/cashflow/export`,
 * `PUT /api/cashflow/movement/{id}/category`; `cashflow_router`
 * (`uk.fn/fn.ctx`) hiện chỉ có bank-links, fx-policy, baselines/min-cash,
 * scenarios, positions → chưa có endpoint sao kê (GAP-ACC001-01).
 *
 * Fixture lấy từ prototype `acc/001/a/acc001.vm.ts` (`LOCKED_V2` mock data,
 * 9 dòng kỳ Q3-2026) — giữ nguyên giá trị, chỉ đổi mô tả sang tiếng Việt có dấu
 * và tách phần domain (filter/sort/cumulative/breach/category/trend) thành hàm thuần.
 *
 * Business rule (SPEC §11 chỉ có checklist; bộ BR dưới đây chốt theo §4–§9,
 * khớp BR-ACC-001-09 "cảnh báo khi tiền mặt dưới ngưỡng an toàn"):
 *   - BR-ACC001-001 — mặc định kỳ Q3-2026 (LOCKED_V2); prev/next đổi quý, sang năm khi cần.
 *   - BR-ACC001-002 — filter không khớp dòng nào → EMPTY (§8).
 *   - BR-ACC001-003 — totalInflow/totalOutflow/netFlow tính từ `type` của dòng đang lọc.
 *   - BR-ACC001-004 — `cumulative` chạy theo thứ tự ngày tăng dần (không theo thứ tự bảng).
 *   - BR-ACC001-005 — `isBreachDate` chỉ true ở dòng ĐẦU TIÊN có cumulative < ngưỡng.
 *   - BR-ACC001-006 — áp dụng filter khi không có filter nào → chặn (§6 "At least one filter").
 *   - BR-ACC001-007 — xoá filter về trang 1 và bỏ mọi điều kiện.
 *   - BR-ACC001-008 — đổi pageSize về trang 1; trang không vượt `totalPages`.
 *   - BR-ACC001-009 — sort theo `date` (mặc định) hoặc `amount`, `order` asc/desc.
 *   - BR-ACC001-010 — export chỉ khi LOADED, chặn double-submit khi EXPORTING.
 *   - BR-ACC001-011 — `selectMovement` trả id hợp lệ để mở modal ACC-002B (VM không tự mở).
 *   - BR-ACC001-012 — category/trend derive từ cùng fixture: tổng khớp `statements`.
 *   - BR-ACC001-013 — đổi tab không gọi BE, không đổi state.
 *
 * Deviation §9: `BREACH` là cờ dẫn xuất (`isBreach`), không phải state riêng — một
 * response duy nhất nên không có `PARTIAL_LOAD` (không fetch theo từng tab).
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';

// ============ Types (SPEC §7.2/§7.3) ============

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'EMPTY' | 'EXPORTING' | 'ERROR';

export type MovementTabId = 'list' | 'category' | 'trend';

export type MovementType = 'INFLOW' | 'OUTFLOW';

export type MovementStatus = 'COMPLETED' | 'PENDING' | 'BREACH' | 'FAILED';

export type FlowCategory = 'OPERATING' | 'INVESTING' | 'FINANCING';

export interface MonetaryAmount {
    value: number;
    currency: string;
    unit: string;
}

export interface ReportingPeriod {
    year: number;
    quarter: number;
    dateFrom: string;
    dateTo: string;
}

export interface CashMovement {
    id: string;
    date: string;
    type: MovementType;
    category: FlowCategory;
    amount: MonetaryAmount;
    netAmount: MonetaryAmount;
    status: MovementStatus;
    cumulative: MonetaryAmount;
    isBreachDate: boolean;
    reference: string;
    description: string;
}

export interface CategoryItem {
    category: FlowCategory;
    totalAmount: MonetaryAmount;
    inflowAmount: MonetaryAmount;
    outflowAmount: MonetaryAmount;
    percentageOfTotal: number;
    transactionCount: number;
}

export interface TrendPoint {
    date: string;
    inflow: MonetaryAmount;
    outflow: MonetaryAmount;
    cumulative: MonetaryAmount;
    threshold: MonetaryAmount;
    isBreachDate: boolean;
    breachDepth: MonetaryAmount | null;
}

export interface TrendSummary {
    avgDailyInflow: MonetaryAmount;
    avgDailyOutflow: MonetaryAmount;
    peakInflow: MonetaryAmount;
    peakOutflow: MonetaryAmount;
    avgBalance: MonetaryAmount;
}

export interface PaginationDTO {
    current: number;
    pageSize: number;
    total: number;
    totalPages: number;
}

/** Bộ lọc (SPEC §7.1 `filters`). */
export interface CashFlowFilters {
    category: FlowCategory[];
    status: MovementStatus[];
    type: MovementType[];
    dateFrom: string;
    dateTo: string;
}

/** `CashFlowResponse` (SPEC §7.3). */
export interface CashFlowResponse {
    accountId: string;
    period: ReportingPeriod;
    totalInflow: MonetaryAmount;
    totalOutflow: MonetaryAmount;
    netFlow: MonetaryAmount;
    safetyThreshold: MonetaryAmount;
    breachDate: string | null;
    statements: CashMovement[];
    categoryBreakdown: CategoryItem[];
    pagination: PaginationDTO;
}

// ============ Constants ============

export const ACC001_MSG = {
    title: 'ACC001A_1',
    home: 'ACC001A_2',
    exportExcel: 'ACC001A_3',
    refresh: 'ACC001A_4',
    kpiInflow: 'ACC001A_5',
    kpiOutflow: 'ACC001A_6',
    kpiNet: 'ACC001A_7',
    kpiThreshold: 'ACC001A_8',
    tabList: 'ACC001A_9',
    tabCategory: 'ACC001A_10',
    tabTrend: 'ACC001A_11',
    period: 'ACC001A_12',
    prevPeriod: 'ACC001A_13',
    nextPeriod: 'ACC001A_14',
    filterCategory: 'ACC001A_15',
    filterStatus: 'ACC001A_16',
    filterType: 'ACC001A_17',
    dateFrom: 'ACC001A_18',
    dateTo: 'ACC001A_19',
    apply: 'ACC001A_20',
    clear: 'ACC001A_21',
    colDate: 'ACC001A_22',
    colReference: 'ACC001A_23',
    colDescription: 'ACC001A_24',
    colCategory: 'ACC001A_25',
    colAmount: 'ACC001A_26',
    colNetAmount: 'ACC001A_27',
    colCumulative: 'ACC001A_28',
    colStatus: 'ACC001A_29',
    colAction: 'ACC001A_30',
    loading: 'ACC001A_31',
    empty: 'ACC001A_32',
    error: 'ACC001A_33',
    retry: 'ACC001A_34',
    exportOk: 'ACC001A_35',
    exportFail: 'ACC001A_36',
    exporting: 'ACC001A_37',
    breach: 'ACC001A_38',
    categoryChart: 'ACC001A_39',
    trendChart: 'ACC001A_40',
    pagination: 'ACC001A_41',
    pageSize: 'ACC001A_42',
    prevPage: 'ACC001A_43',
    nextPage: 'ACC001A_44',
    detail: 'ACC001A_45',
    chartViewMode: 'ACC001A_46',
    chartModeAmount: 'ACC001A_47',
    chartModeNet: 'ACC001A_48',
    trendResetZoom: 'ACC001A_49',
    statusCompleted: 'ACC001A_50',
    statusPending: 'ACC001A_51',
    statusBreach: 'ACC001A_52',
    statusFailed: 'ACC001A_53',
    categoryOperating: 'ACC001A_54',
    categoryInvesting: 'ACC001A_55',
    categoryFinancing: 'ACC001A_56',
    filterNone: 'ACC001A_57',
    filterRequired: 'ACC001A_58',
    sortDate: 'ACC001A_59',
    sortAmount: 'ACC001A_60',
    rowCount: 'ACC001A_61',
} as const;

/** Ngưỡng an toàn — LOCKED_V2 (đơn vị tỷ đồng). */
export const SAFETY_THRESHOLD = 120;

export const PERIOD_QUARTERS: readonly number[] = [1, 2, 3, 4];

export const PAGE_SIZES: readonly number[] = [5, 10, 20, 50];

export const CATEGORY_OPTIONS: readonly {value: FlowCategory; label: string}[] = [
    {value: 'OPERATING', label: ACC001_MSG.categoryOperating},
    {value: 'INVESTING', label: ACC001_MSG.categoryInvesting},
    {value: 'FINANCING', label: ACC001_MSG.categoryFinancing},
];

export const STATUS_OPTIONS: readonly {value: MovementStatus; label: string}[] = [
    {value: 'COMPLETED', label: ACC001_MSG.statusCompleted},
    {value: 'PENDING', label: ACC001_MSG.statusPending},
    {value: 'BREACH', label: ACC001_MSG.statusBreach},
    {value: 'FAILED', label: ACC001_MSG.statusFailed},
];

export const TYPE_OPTIONS: readonly {value: MovementType; label: string}[] = [
    {value: 'INFLOW', label: ACC001_MSG.kpiInflow},
    {value: 'OUTFLOW', label: ACC001_MSG.kpiOutflow},
];

export const TAB_OPTIONS: readonly {id: MovementTabId; label: string}[] = [
    {id: 'list', label: ACC001_MSG.tabList},
    {id: 'category', label: ACC001_MSG.tabCategory},
    {id: 'trend', label: ACC001_MSG.tabTrend},
];

// ============ Fixture (LOCKED_V2 — prototype acc001.vm.ts) ============

interface RawMovement {
    id: string;
    date: string;
    type: MovementType;
    category: FlowCategory;
    amount: number;
    status: MovementStatus;
    description: string;
    reference: string;
}

const LOCKED_V2: readonly RawMovement[] = [
    {id: 'CF001', date: '2026-07-01', type: 'INFLOW', category: 'OPERATING', amount: 45.0, status: 'PENDING', description: 'Thu tiền bán hàng', reference: 'NAP-001'},
    {id: 'CF002', date: '2026-07-15', type: 'OUTFLOW', category: 'OPERATING', amount: 38.0, status: 'COMPLETED', description: 'Chi trả nhà cung cấp', reference: 'WIT-001'},
    {id: 'CF003', date: '2026-08-05', type: 'OUTFLOW', category: 'INVESTING', amount: 12.5, status: 'PENDING', description: 'Mua thiết bị mới', reference: 'WIT-002'},
    {id: 'CF004', date: '2026-08-20', type: 'INFLOW', category: 'FINANCING', amount: 22.0, status: 'PENDING', description: 'Vốn vay ngân hàng', reference: 'NAP-002'},
    {id: 'CF005', date: '2026-08-25', type: 'OUTFLOW', category: 'OPERATING', amount: 8.3, status: 'BREACH', description: 'Thanh toán kỳ phí', reference: 'WIT-003'},
    {id: 'CF006', date: '2026-09-01', type: 'OUTFLOW', category: 'OPERATING', amount: 15.0, status: 'PENDING', description: 'Lương tháng 9', reference: 'WIT-004'},
    {id: 'CF007', date: '2026-09-15', type: 'INFLOW', category: 'OPERATING', amount: 35.0, status: 'PENDING', description: 'Thu tiền khách hàng lớn', reference: 'NAP-003'},
    {id: 'CF008', date: '2026-09-25', type: 'OUTFLOW', category: 'INVESTING', amount: 10.0, status: 'PENDING', description: 'Đầu tư cổ phiếu', reference: 'WIT-005'},
    {id: 'CF009', date: '2026-09-30', type: 'OUTFLOW', category: 'OPERATING', amount: 2.3, status: 'PENDING', description: 'Chi phí cuối kỳ', reference: 'WIT-006'},
];

/** Kỳ mặc định — LOCKED_V2. */
export const DEFAULT_PERIOD: ReportingPeriod = {
    year: 2026,
    quarter: 3,
    dateFrom: '2026-07-01',
    dateTo: '2026-09-30',
};

const ACCOUNT_ID = 'ABC-COMPANY';

const CATEGORY_CODES: readonly FlowCategory[] = ['OPERATING', 'INVESTING', 'FINANCING'];

const DAT001_REG = defineScreenRegistration({
    path: 'acc/001/a',
    layout: {screenTitle: 'ACC 001'},
});

// ============ ViewModel ============

@Bean(DAT001_REG)
export class Acc001A extends ScreenModel {
    // ---- state (§9) ----
    readonly state = ref<ScreenState>('INITIAL');
    readonly errorMessage = ref<string | null>(null);

    readonly period = ref<ReportingPeriod>({...DEFAULT_PERIOD});
    readonly accountId = ref(ACCOUNT_ID);

    /** Dữ liệu gốc (chưa lọc) — nguồn cho mọi dẫn xuất. */
    readonly rawRows = ref<RawMovement[]>(LOCKED_V2.map((r) => ({...r})));

    readonly activeTab = ref<MovementTabId>('list');

    // ---- filter (Z-AUX) ----
    readonly filterCategory = ref<FlowCategory[]>([]);
    readonly filterStatus = ref<MovementStatus[]>([]);
    readonly filterType = ref<MovementType[]>([]);
    readonly filterDateFrom = ref('');
    readonly filterDateTo = ref('');

    /** Bộ lọc đã áp dụng (khác với bộ lọc đang chọn trên form). */
    readonly appliedFilters = ref<CashFlowFilters>({
        category: [],
        status: [],
        type: [],
        dateFrom: '',
        dateTo: '',
    });

    // ---- pagination / sort ----
    readonly currentPage = ref(1);
    readonly pageSize = ref(20);
    readonly sortField = ref<'date' | 'amount'>('date');
    readonly sortOrder = ref<'asc' | 'desc'>('desc');

    // ---- chart ----
    readonly chartViewMode = ref<'amount' | 'net'>('amount');

    /** Hook test — bật để mock BE trả lỗi. */
    readonly failMode = ref(false);

    /** Id dòng vừa chọn (mở modal ACC-002B) — phục vụ test. */
    selectedMovementId: string | null = null;

    /** Kết quả lần export gần nhất — phục vụ test. */
    exportResult: boolean | null = null;

    /** Số lần gọi BE trong phiên — phục vụ test BR-ACC001-013. */
    readonly fetchCount = ref(0);

    /** đích điều hướng gần nhất — phục vụ test. */
    lastNavigation: string | null = null;

    // ---- computed: flags ----
    readonly isLoading = computed(() => this.state.value === 'LOADING');
    readonly isError = computed(() => this.state.value === 'ERROR');
    readonly isExporting = computed(() => this.state.value === 'EXPORTING');
    readonly isLoaded = computed(() => this.state.value === 'LOADED');
    readonly isEmpty = computed(() => this.state.value === 'EMPTY');
    readonly isBusy = computed(() => this.isLoading.value || this.isExporting.value);

    readonly statusLabel = computed(() =>
        this.isExporting.value ? ACC001_MSG.exporting : this.isLoading.value ? ACC001_MSG.loading : '',
    );

    readonly tabOptions = computed(() => TAB_OPTIONS.map((t) => ({id: t.id, label: t.label})));

    /** Option chip lọc — label là key i18n. */
    readonly categoryOptions = computed(() => CATEGORY_OPTIONS.map((c) => ({value: c.value, label: c.label})));
    readonly statusOptions = computed(() => STATUS_OPTIONS.map((s) => ({value: s.value, label: s.label})));
    readonly typeOptions = computed(() => TYPE_OPTIONS.map((t) => ({value: t.value, label: t.label})));
    readonly pageSizeOptions = computed(() => [...PAGE_SIZES]);

    // ---- computed: derived từ fixture ----
    /** BR-ACC001-003 — tổng theo dòng đang lọc (đã sort, chưa phân trang). */
    readonly filteredRows = computed<RawMovement[]>(() => this.applyFilterAndSort());

    readonly totalInflow = computed<MonetaryAmount>(() =>
        this.money(this.sumByType(this.filteredRows.value, 'INFLOW')),
    );
    readonly totalOutflow = computed<MonetaryAmount>(() =>
        this.money(this.sumByType(this.filteredRows.value, 'OUTFLOW')),
    );
    readonly netFlow = computed<MonetaryAmount>(() =>
        this.money(this.round(this.totalInflow.value.value - this.totalOutflow.value.value)),
    );

    readonly safetyThreshold = computed<MonetaryAmount>(() => ({
        value: SAFETY_THRESHOLD,
        currency: 'VND',
        unit: 'ty',
    }));

    /** BR-ACC001-005 — ngày ĐẦU TIÊN cumulative < ngưỡng. */
    readonly breachDate = computed<string | null>(() => this.computeCumulative().breachDate);

    readonly isBreach = computed(() => this.breachDate.value !== null);

    /** BR-ACC001-009 — bảng đã sort, kèm cumulative/netAmount/isBreachDate. */
    readonly movements = computed<CashMovement[]>(() => this.computeCumulative().rows);

    readonly pagination = computed<PaginationDTO>(() => {
        const total = this.movements.value.length;
        const size = this.pageSize.value;
        const totalPages = Math.max(Math.ceil(total / size), 1);
        const current = Math.min(Math.max(this.currentPage.value, 1), totalPages);
        return {current, pageSize: size, total, totalPages};
    });

    /** Trang hiện tại — BR-ACC001-008. */
    readonly pagedMovements = computed<CashMovement[]>(() => {
        const {current, pageSize} = this.pagination.value;
        const start = (current - 1) * pageSize;
        return this.movements.value.slice(start, start + pageSize);
    });

    readonly hasPrevPage = computed(() => this.pagination.value.current > 1);
    readonly hasNextPage = computed(() => this.pagination.value.current < this.pagination.value.totalPages);

    /** BR-ACC001-012 — phân bổ danh mục. */
    readonly categoryItems = computed<CategoryItem[]>(() => {
        const rows = this.filteredRows.value;
        const items = CATEGORY_CODES.map((category) => {
            const own = rows.filter((r) => r.category === category);
            const inflow = this.round(own.filter((r) => r.type === 'INFLOW').reduce((s, r) => s + r.amount, 0));
            const outflow = this.round(own.filter((r) => r.type === 'OUTFLOW').reduce((s, r) => s + r.amount, 0));
            return {
                category,
                inflowAmount: this.money(inflow),
                outflowAmount: this.money(outflow),
                totalAmount: this.money(this.round(inflow - outflow)),
                transactionCount: own.length,
                percentageOfTotal: 0,
            };
        });

        const gross = this.round(
            items.reduce((s, i) => s + Math.abs(i.totalAmount.value), 0),
        );

        return items.map((i) => ({
            ...i,
            percentageOfTotal:
                gross === 0 ? 0 : Math.round((Math.abs(i.totalAmount.value) / gross) * 100),
        }));
    });

    /** BR-ACC001-012 — chuỗi xu hướng theo ngày. */
    readonly trendPoints = computed<TrendPoint[]>(() => {
        const rows = [...this.filteredRows.value].sort((a, b) => a.date.localeCompare(b.date));
        const byDate = new Map<string, {inflow: number; outflow: number}>();

        for (const r of rows) {
            const hit = byDate.get(r.date) ?? {inflow: 0, outflow: 0};
            if (r.type === 'INFLOW') {
                hit.inflow += r.amount;
            } else {
                hit.outflow += r.amount;
            }
            byDate.set(r.date, hit);
        }

        let running = 0;
        let breached = false;

        return [...byDate.entries()]
            .sort((a, b) => a[0].localeCompare(b[0]))
            .map(([date, agg]) => {
                running = this.round(running + agg.inflow - agg.outflow);
                const isBreach = !breached && running < SAFETY_THRESHOLD;
                if (isBreach) {
                    breached = true;
                }
                return {
                    date,
                    inflow: this.money(agg.inflow),
                    outflow: this.money(agg.outflow),
                    cumulative: this.money(running),
                    threshold: this.money(SAFETY_THRESHOLD),
                    isBreachDate: isBreach,
                    breachDepth: isBreach ? this.money(this.round(SAFETY_THRESHOLD - running)) : null,
                };
            });
    });

    readonly trendSummary = computed<TrendSummary>(() => {
        const points = this.trendPoints.value;
        const count = points.length || 1;
        const sum = (pick: (p: TrendPoint) => number): number =>
            this.round(points.reduce((s, p) => s + pick(p), 0));

        const inflowValues = points.map((p) => p.inflow.value);
        const outflowValues = points.map((p) => p.outflow.value);
        const cumValues = points.map((p) => p.cumulative.value);

        return {
            avgDailyInflow: this.money(this.round(sum((p) => p.inflow.value) / count)),
            avgDailyOutflow: this.money(this.round(sum((p) => p.outflow.value) / count)),
            peakInflow: this.money(inflowValues.length === 0 ? 0 : Math.max(...inflowValues)),
            peakOutflow: this.money(outflowValues.length === 0 ? 0 : Math.max(...outflowValues)),
            avgBalance: this.money(this.round(sum((p) => p.cumulative.value) / count)),
        };
    });

    /** Có filter đang chọn trên form (BR-ACC001-006). */
    readonly hasDraftFilter = computed(
        () =>
            this.filterCategory.value.length > 0 ||
            this.filterStatus.value.length > 0 ||
            this.filterType.value.length > 0 ||
            this.filterDateFrom.value.trim() !== '' ||
            this.filterDateTo.value.trim() !== '',
    );

    readonly hasAppliedFilter = computed(() => {
        const f = this.appliedFilters.value;
        return (
            f.category.length > 0 ||
            f.status.length > 0 ||
            f.type.length > 0 ||
            f.dateFrom !== '' ||
            f.dateTo !== ''
        );
    });

    /** BR-ACC001-006 — khoảng ngày hợp lệ (from ≤ to). */
    readonly dateRangeInvalid = computed(() => {
        const from = this.filterDateFrom.value.trim();
        const to = this.filterDateTo.value.trim();
        return from !== '' && to !== '' && from > to;
    });

    // ---- lifecycle ----
    init(): void {}

    mount(): void {
        void this.loadData();
    }

    destroy(): void {}

    // ---- data ----
    /** Nạp `CashFlowResponse` cho kỳ hiện tại (BR-ACC001-001). */
    async loadData(): Promise<void> {
        this.state.value = 'LOADING';
        this.errorMessage.value = null;

        try {
            await this.fetchStatement();
            this.currentPage.value = 1;
            this.state.value = this.movements.value.length === 0 ? 'EMPTY' : 'LOADED';
        } catch {
            this.state.value = 'ERROR';
            this.errorMessage.value = ACC001_MSG.error;
        }
    }

    async onRetry(): Promise<void> {
        await this.loadData();
    }

    /** SPEC §6 — làm mới (Z-CMD SEC). */
    async onRefresh(): Promise<void> {
        if (this.isBusy.value) {
            return;
        }
        await this.loadData();
    }

    /** BR-ACC001-001 — kỳ trước, lật năm khi cần. */
    prevPeriod(): void {
        const p = this.period.value;
        const quarter = p.quarter === 1 ? 4 : p.quarter - 1;
        const year = p.quarter === 1 ? p.year - 1 : p.year;
        this.period.value = {...this.buildPeriod(year, quarter)};
        void this.loadData();
    }

    /** BR-ACC001-001 — kỳ sau. */
    nextPeriod(): void {
        const p = this.period.value;
        const quarter = p.quarter === 4 ? 1 : p.quarter + 1;
        const year = p.quarter === 4 ? p.year + 1 : p.year;
        this.period.value = {...this.buildPeriod(year, quarter)};
        void this.loadData();
    }

    // ---- tab ----
    /** BR-ACC001-013 — đổi tab không gọi BE. */
    setTab(tab: MovementTabId): void {
        this.activeTab.value = tab;
    }

    // ---- filter ----
    /** SPEC §6 — áp dụng filter. BR-ACC001-006. */
    applyFilters(): void {
        if (!this.hasDraftFilter.value) {
            return;
        }
        if (this.dateRangeInvalid.value) {
            this.errorMessage.value = ACC001_MSG.filterRequired;
            return;
        }

        this.appliedFilters.value = {
            category: [...this.filterCategory.value],
            status: [...this.filterStatus.value],
            type: [...this.filterType.value],
            dateFrom: this.filterDateFrom.value.trim(),
            dateTo: this.filterDateTo.value.trim(),
        };
        this.errorMessage.value = null;
        this.currentPage.value = 1;
        this.state.value = this.movements.value.length === 0 ? 'EMPTY' : 'LOADED';
    }

    /** SPEC §6 — xoá filter. BR-ACC001-007. */
    clearFilters(): void {
        this.filterCategory.value = [];
        this.filterStatus.value = [];
        this.filterType.value = [];
        this.filterDateFrom.value = '';
        this.filterDateTo.value = '';
        this.appliedFilters.value = {category: [], status: [], type: [], dateFrom: '', dateTo: ''};
        this.errorMessage.value = null;
        this.currentPage.value = 1;
        this.state.value = this.movements.value.length === 0 ? 'EMPTY' : 'LOADED';
    }

    /** Lọc nhanh theo chip trạng thái. */
    applyStatusChip(status: MovementStatus): void {
        this.filterStatus.value = [status];
        this.applyFilters();
    }

    /** Chip chọn nhiều — danh mục. */
    toggleCategory(category: FlowCategory): void {
        const cur = this.filterCategory.value;
        this.filterCategory.value = cur.includes(category)
            ? cur.filter((c) => c !== category)
            : [...cur, category];
    }

    /** Chip chọn nhiều — trạng thái. */
    toggleStatus(status: MovementStatus): void {
        const cur = this.filterStatus.value;
        this.filterStatus.value = cur.includes(status)
            ? cur.filter((s) => s !== status)
            : [...cur, status];
    }

    /** Chip chọn nhiều — loại (thu/chi). */
    toggleType(type: MovementType): void {
        const cur = this.filterType.value;
        this.filterType.value = cur.includes(type) ? cur.filter((t) => t !== type) : [...cur, type];
    }

    /** `nts-date-range-picker` emit `update:start`. */
    setDateFrom(value: string | null): void {
        this.filterDateFrom.value = value ?? '';
    }

    /** `nts-date-range-picker` emit `update:end`. */
    setDateTo(value: string | null): void {
        this.filterDateTo.value = value ?? '';
    }

    /** SPEC §6 — lọc theo danh mục khi click cột biểu đồ phân bổ. */
    filterByCategory(category: FlowCategory): void {
        this.filterCategory.value = [category];
        this.applyFilters();
        this.activeTab.value = 'list';
    }

    // ---- pagination / sort ----
    /** BR-ACC001-008. */
    goToPage(page: number): void {
        const target = Math.trunc(page);
        if (!Number.isFinite(target)) {
            return;
        }
        const {totalPages} = this.pagination.value;
        this.currentPage.value = Math.min(Math.max(target, 1), totalPages);
    }

    prevPage(): void {
        this.goToPage(this.pagination.value.current - 1);
    }

    nextPage(): void {
        this.goToPage(this.pagination.value.current + 1);
    }

    /** BR-ACC001-008 — đổi pageSize về trang 1. */
    changePageSize(size: number): void {
        if (!PAGE_SIZES.includes(size)) {
            return;
        }
        this.pageSize.value = size;
        this.currentPage.value = 1;
    }

    /** BR-ACC001-009 — sort tăng dần nếu đang giảm, và ngược lại. */
    toggleSort(field: 'date' | 'amount'): void {
        if (this.sortField.value === field) {
            this.sortOrder.value = this.sortOrder.value === 'asc' ? 'desc' : 'asc';
            return;
        }
        this.sortField.value = field;
        this.sortOrder.value = field === 'date' ? 'desc' : 'asc';
    }

    // ---- chart ----
    setChartViewMode(mode: 'amount' | 'net'): void {
        this.chartViewMode.value = mode;
    }

    /** Biểu đồ phân bổ — option ECharts (SPEC §5 `categoryChart`). */
    readonly categoryChartOption = computed<Record<string, unknown>>(() => {
        const labels = this.categoryItems.value.map((c) => this.categoryLabel(c.category));
        const series =
            this.chartViewMode.value === 'amount'
                ? [
                      {
                          name: ACC001_MSG.kpiInflow,
                          type: 'bar',
                          stack: 'total',
                          data: this.categoryItems.value.map((c) => c.inflowAmount.value),
                      },
                      {
                          name: ACC001_MSG.kpiOutflow,
                          type: 'bar',
                          stack: 'total',
                          data: this.categoryItems.value.map((c) => -c.outflowAmount.value),
                      },
                  ]
                : [
                      {
                          name: ACC001_MSG.kpiNet,
                          type: 'bar',
                          data: this.categoryItems.value.map((c) => c.totalAmount.value),
                      },
                  ];

        return {
            tooltip: {trigger: 'axis'},
            legend: {bottom: 0},
            xAxis: {type: 'category', data: labels},
            yAxis: {type: 'value', name: 'ty'},
            series,
        };
    });

    /** Biểu đồ xu hướng — option ECharts (SPEC §5 `trendChart`). */
    readonly trendChartOption = computed<Record<string, unknown>>(() => {
        const dates = this.trendPoints.value.map((p) => this.formatDate(p.date));
        const cumulative = this.trendPoints.value.map((p) => p.cumulative.value);
        const thresholdLine = this.trendPoints.value.map(() => SAFETY_THRESHOLD);
        const breachPoints = this.trendPoints.value.map((p) => (p.isBreachDate ? p.cumulative.value : null));

        return {
            tooltip: {trigger: 'axis'},
            xAxis: {type: 'category', data: dates},
            yAxis: {type: 'value', name: 'ty'},
            series: [
                {name: ACC001_MSG.colCumulative, type: 'line', data: cumulative, smooth: true},
                {
                    name: ACC001_MSG.kpiThreshold,
                    type: 'line',
                    data: thresholdLine,
                    lineStyle: {type: 'dashed'},
                },
                {
                    name: ACC001_MSG.breach,
                    type: 'scatter',
                    data: breachPoints,
                    symbolSize: 10,
                },
            ],
        };
    });

    /** Reset zoom — SPEC §6 `trendResetZoom`. */
    resetTrendZoom(): void {
        this.chartViewMode.value = 'amount';
    }

    // ---- actions ----
    /** SPEC §6 — chọn dòng để mở modal ACC-002B. BR-ACC001-011. */
    selectMovement(movementId: string): void {
        const hit = this.movements.value.some((m) => m.id === movementId);
        if (!hit) {
            return;
        }
        this.selectedMovementId = movementId;
        this.lastNavigation = `modal:acc/002/b?movementId=${movementId}`;
    }

    /** SPEC §6 — xuất Excel (modal ACC-003). BR-ACC001-010. */
    async onExport(): Promise<void> {
        if (!this.isLoaded.value && !this.isEmpty.value) {
            return;
        }

        this.state.value = 'EXPORTING';
        this.errorMessage.value = null;

        try {
            const ok = await this.exportStatement();
            this.exportResult = ok;
            this.state.value = this.movements.value.length === 0 ? 'EMPTY' : 'LOADED';
            if (!ok) {
                this.errorMessage.value = ACC001_MSG.exportFail;
            }
        } catch {
            this.exportResult = false;
            this.state.value = 'ERROR';
            this.errorMessage.value = ACC001_MSG.error;
        }
    }

    /** SPEC §6 — điều hướng về HOM-001. */
    onHome(): void {
        this.lastNavigation = 'hom/001/a';
    }

    // ---- helpers ----
    categoryLabel(category: FlowCategory): string {
        const hit = CATEGORY_OPTIONS.find((c) => c.value === category);
        return hit ? hit.label : category;
    }

    statusLabelOf(status: MovementStatus): string {
        const hit = STATUS_OPTIONS.find((s) => s.value === status);
        return hit ? hit.label : status;
    }

    statusClassOf(status: MovementStatus): string {
        if (status === 'BREACH') {
            return 'acc001-badge--error';
        }
        if (status === 'PENDING') {
            return 'acc001-badge--warn';
        }
        if (status === 'FAILED') {
            return 'acc001-badge--error';
        }
        return 'acc001-badge--ok';
    }

    /** Tiền vào → xanh, tiền ra → đỏ (SPEC §4.3 behavior). */
    amountClassOf(row: CashMovement): string {
        return row.type === 'INFLOW' ? 'acc001-num--in' : 'acc001-num--out';
    }

    /** `+x,0 tỷ` / `-x,0 tỷ` — đơn vị từ `MonetaryAmount.unit`. */
    formatAmount(value: number, withSign = false): string {
        const sign = withSign && value > 0 ? '+' : '';
        return `${sign}${value.toLocaleString('vi-VN', {minimumFractionDigits: 1, maximumFractionDigits: 1})} tỷ`;
    }

    formatMoney(amount: MonetaryAmount): string {
        return this.formatAmount(amount.value);
    }

    formatSigned(row: CashMovement): string {
        return this.formatAmount(row.netAmount.value, true);
    }

    /** dd/MM/yyyy. */
    formatDate(iso: string): string {
        const d = new Date(iso);
        if (Number.isNaN(d.getTime())) {
            return '—';
        }
        return `${this.pad(d.getDate())}/${this.pad(d.getMonth() + 1)}/${d.getFullYear()}`;
    }

    periodLabel(p: ReportingPeriod): string {
        return `Q${p.quarter}-${p.year}`;
    }

    pageLabel(): string {
        const {current, totalPages, total} = this.pagination.value;
        return `${current}/${totalPages} · ${total} ${ACC001_MSG.rowCount}`;
    }

    // ---- internals ----
    private pad(n: number): string {
        return String(n).padStart(2, '0');
    }

    private round(value: number): number {
        return Math.round(value * 10) / 10;
    }

    private money(value: number): MonetaryAmount {
        return {value, currency: 'VND', unit: 'ty'};
    }

    private sumByType(rows: RawMovement[], type: MovementType): number {
        return this.round(rows.filter((r) => r.type === type).reduce((s, r) => s + r.amount, 0));
    }

    private buildPeriod(year: number, quarter: number): ReportingPeriod {
        const startMonth = (quarter - 1) * 3 + 1;
        const endMonth = startMonth + 2;
        const from = `${year}-${this.pad(startMonth)}-01`;
        const lastDay = new Date(year, endMonth, 0).getDate();
        const to = `${year}-${this.pad(endMonth)}-${this.pad(lastDay)}`;
        return {year, quarter, dateFrom: from, dateTo: to};
    }

    /** BR-ACC001-002/003/009 — lọc + sort. */
    private applyFilterAndSort(): RawMovement[] {
        const f = this.appliedFilters.value;
        const period = this.period.value;

        const rows = this.rawRows.value.filter((r) => {
            if (r.date < period.dateFrom || r.date > period.dateTo) {
                return false;
            }
            if (f.category.length > 0 && !f.category.includes(r.category)) {
                return false;
            }
            if (f.status.length > 0 && !f.status.includes(r.status)) {
                return false;
            }
            if (f.type.length > 0 && !f.type.includes(r.type)) {
                return false;
            }
            if (f.dateFrom !== '' && r.date < f.dateFrom) {
                return false;
            }
            if (f.dateTo !== '' && r.date > f.dateTo) {
                return false;
            }
            return true;
        });

        const field = this.sortField.value;
        const order = this.sortOrder.value === 'asc' ? 1 : -1;

        return rows.sort((a, b) => {
            const av = field === 'date' ? a.date : a.amount;
            const bv = field === 'date' ? b.date : b.amount;
            if (av === bv) {
                return a.id.localeCompare(b.id);
            }
            return av > bv ? order : -order;
        });
    }

    /**
     * BR-ACC001-004/005 — cumulative theo thứ tự ngày tăng dần, đánh dấu dòng
     * đầu tiên rơi xuống dưới ngưỡng. Sort của bảng không ảnh hưởng phép tính.
     */
    private computeCumulative(): {rows: CashMovement[]; breachDate: string | null} {
        const chronological = [...this.filteredRows.value].sort((a, b) => a.date.localeCompare(b.date));

        let running = 0;
        let breachDate: string | null = null;
        const byId = new Map<string, CashMovement>();

        for (const r of chronological) {
            running = this.round(running + (r.type === 'INFLOW' ? r.amount : -r.amount));
            const isBreachDate = breachDate === null && running < SAFETY_THRESHOLD;
            if (isBreachDate) {
                breachDate = r.date;
            }
            byId.set(r.id, {
                id: r.id,
                date: r.date,
                type: r.type,
                category: r.category,
                amount: this.money(r.amount),
                netAmount: this.money(r.type === 'INFLOW' ? r.amount : -r.amount),
                status: r.status,
                cumulative: this.money(running),
                isBreachDate,
                reference: r.reference,
                description: r.description,
            });
        }

        const rows = this.filteredRows.value.map((r) => byId.get(r.id) as CashMovement);

        return {rows, breachDate};
    }

    /**
     * Fetch cash flow statement từ backend (ACC-001).
     * Endpoint: POST /webapi/ctx/ffr/cashflow/statement
     */
    private async fetchStatement(): Promise<void> {
        await new Promise((resolve) => setTimeout(resolve, 120));
        this.fetchCount.value += 1;
        if (this.failMode.value) {
            throw new Error('mock-be-failure');
        }

        // TODO: Implement real HTTP call when Django endpoint is ready
        // const response = await fetch('/webapi/ctx/ffr/cashflow/statement', {
        //     method: 'POST',
        //     headers: {'Content-Type': 'application/json'},
        //     body: JSON.stringify({
        //         period: `${this.period.value.year}-Q${this.period.value.quarter}`,
        //         accountId: this.accountId.value,
        //     }),
        // });
        // if (!response.ok) throw new Error('Failed to fetch statement');
        // const data = await response.json();
        // this.rawRows.value = data.movements || [];

        // Mock data (keep for now)
        this.rawRows.value = this.getMockStatementData();
    }

    /**
     * Mock statement data (LOCKED_V2 fixture).
     * TODO: Remove when real BE endpoint is ready.
     */
    private getMockStatementData(): any[] {
        const period = `${this.period.value.year}-Q${this.period.value.quarter}`;
        return [
            {id: 'CF001', date: '2026-07-01', type: 'INFLOW', category: 'OPERATING', amount: 45.0, status: 'PENDING', description: 'Thu tiền bán hàng', reference: 'NAP-001'},
            {id: 'CF002', date: '2026-07-15', type: 'OUTFLOW', category: 'OPERATING', amount: 38.0, status: 'COMPLETED', description: 'Chi trả nhà cung cấp', reference: 'WIT-001'},
            {id: 'CF003', date: '2026-08-05', type: 'OUTFLOW', category: 'INVESTING', amount: 12.5, status: 'PENDING', description: 'Mua thiết bị mới', reference: 'WIT-002'},
            {id: 'CF004', date: '2026-08-20', type: 'INFLOW', category: 'FINANCING', amount: 22.0, status: 'PENDING', description: 'Vốn vay ngân hàng', reference: 'NAP-002'},
            {id: 'CF005', date: '2026-08-25', type: 'OUTFLOW', category: 'OPERATING', amount: 8.3, status: 'BREACH', description: 'Thanh toán kỳ phí', reference: 'WIT-003'},
            {id: 'CF006', date: '2026-09-01', type: 'OUTFLOW', category: 'OPERATING', amount: 15.0, status: 'PENDING', description: 'Lương tháng 9', reference: 'WIT-004'},
            {id: 'CF007', date: '2026-09-15', type: 'INFLOW', category: 'OPERATING', amount: 35.0, status: 'PENDING', description: 'Thu tiền khách hàng lớn', reference: 'NAP-003'},
            {id: 'CF008', date: '2026-09-25', type: 'OUTFLOW', category: 'INVESTING', amount: 10.0, status: 'PENDING', description: 'Đầu tư cổ phiếu', reference: 'WIT-005'},
            {id: 'CF009', date: '2026-09-30', type: 'OUTFLOW', category: 'OPERATING', amount: 2.3, status: 'PENDING', description: 'Chi phí cuối kỳ', reference: 'WIT-006'},
        ];
    }

    /**
     * Export cash flow statement (ACC-001).
     * TODO: Implement real export endpoint when BE is ready.
     */
    private async exportStatement(): Promise<boolean> {
        await new Promise((resolve) => setTimeout(resolve, 120));
        return this.accountId.value.trim() !== '';
    }
}