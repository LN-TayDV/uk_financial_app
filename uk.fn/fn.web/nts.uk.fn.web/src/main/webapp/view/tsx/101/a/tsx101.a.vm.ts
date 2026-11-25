/**
 * TSX 101 — A: Metric yêu thích & dải kỳ mặc định (Favourite metrics & default range)
 *
 * Settings screen — chọn tối đa 8 chỉ tiêu active + dải kỳ mặc định cho TSX-001a.
 * Lưu client-side (localStorage, khoá finora.tsx.views) — KHÔNG có endpoint saved view.
 *
 * Contract: POST /api/v1/formulas/catalog + GET /api/v1/sys/period
 *
 * Damodaran BC-3 (Time Spine) · BC-5 (Performance KPIs) — §12.
 */

import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';

// ============ Types (SPEC §7) ============

export interface MetricDef {
    id: number;
    code: string;         // '#30'
    name: string;
    group: string;
    phase: string;        // 'P1'
    status: string;       // 'active' | 'frozen' | 'draft'
    version: string;
    feeds?: string[];
}

export interface MetricCatalog {
    totalSlots: number;
    activeCount: number;
    metrics: MetricDef[];
}

export interface PeriodSpine {
    periodId: string;
    periodLabel: string;
    asOf: string;
    grain: string;
    compareSpan: string;
    dataStatus: string;
    availablePeriods: string[];
}

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'DIRTY' | 'SAVING' | 'SAVED' | 'ERROR';

export interface SavedView {
    metricCodes: string[];   // tối đa 8
    from: string;
    to: string;
    savedAt: string;         // ISO 8601
}

const MAX_METRICS = 8;
const STORAGE_KEY = 'finora.tsx.views';

// ============ i18n keys (vi/en parity, SPEC §13) ============

export const I18N_VI: Record<string, string> = {
    'TSX101A_TITLE': 'Metric yêu thích & dải kỳ mặc định',
    'TSX101A_SUBTITLE': 'Chọn chỉ tiêu và khoảng kỳ mặc định cho Workspace đa kỳ',
    'TSX101A_ACTION_RESET': 'Đặt lại',
    'TSX101A_ACTION_SAVE': 'Lưu',
    'TSX101A_ACTION_CANCEL': 'Hủy',
    'TSX101A_COL_CODE': 'Mã',
    'TSX101A_COL_GROUP': 'Nhóm',
    'TSX101A_COL_NAME': 'Tên chỉ tiêu',
    'TSX101A_COL_PHASE': 'Phase',
    'TSX101A_COL_STATUS': 'Trạng thái',
    'TSX101A_COUNT': 'Đã chọn {count}/{max} chỉ tiêu',
    'TSX101A_SECTION_METRICS': 'Chỉ tiêu khả dụng',
    'TSX101A_SECTION_RANGE': 'Dải kỳ mặc định',
    'TSX101A_SECTION_STORAGE': 'Nơi lưu',
    'TSX101A_FIELD_FROM': 'Từ kỳ',
    'TSX101A_FIELD_TO': 'Đến kỳ',
    'TSX101A_STATUS_ACTIVE': 'Đang dùng',
    'TSX101A_STATUS_DRAFT': 'Bản nháp',
    'TSX101A_STATUS_FROZEN': 'Đã khoá',
    'TSX101A_STATUS_REASON_DRAFT': 'Chỉ tiêu còn bản nháp — chưa dùng được cho phân tích.',
    'TSX101A_STATUS_REASON_FROZEN': 'Chỉ tiêu đã khoá — không dùng được cho phân tích.',
    'TSX101A_LOADING': 'Đang tải catalog chỉ tiêu…',
    'TSX101A_ERROR': 'Không tải được catalog chỉ tiêu',
    'TSX101A_ERROR_EMPTY': 'Chọn ít nhất một chỉ tiêu.',
    'TSX101A_ERROR_MAX': 'Chỉ chọn tối đa {max} chỉ tiêu.',
    'TSX101A_ERROR_RANGE': 'Dải kỳ không hợp lệ — kỳ bắt đầu phải trước kỳ kết thúc.',
    'TSX101A_ERROR_FORMAT': 'Dữ liệu lưu trên máy bị lỗi — đã đặt lại về mặc định.',
    'TSX101A_RETRY': 'Thử lại',
    'TSX101A_SAVED': 'Đã lưu lựa chọn trên máy này',
    'TSX101A_RESET_DONE': 'Đã đặt lại về mặc định',
    'TSX101A_NO_VALUE': '—',
    'TSX101A_STORAGE_KEY': 'Khoá lưu trên máy: finora.tsx.views',
    'TSX101A_STORAGE_NOTE': 'Lưu trên máy này (không có máy chủ lưu view).',
    'TSX101A_DETAIL_OPEN': 'Chi tiết chỉ tiêu',
    'TSX101A_DETAIL_HINT': 'Mở workspace chi tiết của chỉ tiêu này tại kỳ cuối của dải mặc định.',
    'TSX101A_MOCK_NOTICE': 'Dữ liệu mô phỏng theo contract backend (fixture).',
} as const;

export const I18N_EN: Record<string, string> = {
    'TSX101A_TITLE': 'Favourite metrics & default range',
    'TSX101A_SUBTITLE': 'Pick the metrics and the default period range for the multi-period workspace',
    'TSX101A_ACTION_RESET': 'Reset',
    'TSX101A_ACTION_SAVE': 'Save',
    'TSX101A_ACTION_CANCEL': 'Cancel',
    'TSX101A_COL_CODE': 'Code',
    'TSX101A_COL_GROUP': 'Group',
    'TSX101A_COL_NAME': 'Metric name',
    'TSX101A_COL_PHASE': 'Phase',
    'TSX101A_COL_STATUS': 'Status',
    'TSX101A_COUNT': '{count}/{max} metrics selected',
    'TSX101A_SECTION_METRICS': 'Available metrics',
    'TSX101A_SECTION_RANGE': 'Default range',
    'TSX101A_SECTION_STORAGE': 'Where it is stored',
    'TSX101A_FIELD_FROM': 'From period',
    'TSX101A_FIELD_TO': 'To period',
    'TSX101A_STATUS_ACTIVE': 'In use',
    'TSX101A_STATUS_DRAFT': 'Draft',
    'TSX101A_STATUS_FROZEN': 'Frozen',
    'TSX101A_STATUS_REASON_DRAFT': 'Draft metric — not available for analysis yet.',
    'TSX101A_STATUS_REASON_FROZEN': 'Frozen metric — not available for analysis.',
    'TSX101A_LOADING': 'Loading the metric catalog…',
    'TSX101A_ERROR': 'Could not load the metric catalog',
    'TSX101A_ERROR_EMPTY': 'Select at least one metric.',
    'TSX101A_ERROR_MAX': 'Select at most {max} metrics.',
    'TSX101A_ERROR_RANGE': 'Invalid period range — the start period must come before the end period.',
    'TSX101A_ERROR_FORMAT': 'The locally stored data was malformed — it has been reset to defaults.',
    'TSX101A_RETRY': 'Retry',
    'TSX101A_SAVED': 'Selection saved on this machine',
    'TSX101A_RESET_DONE': 'Reset to defaults',
    'TSX101A_NO_VALUE': '—',
    'TSX101A_STORAGE_KEY': 'Local storage key: finora.tsx.views',
    'TSX101A_STORAGE_NOTE': 'Stored on this machine (there is no server-side saved view).',
    'TSX101A_DETAIL_OPEN': 'Metric detail',
    'TSX101A_DETAIL_HINT': 'Open the detail workspace of this metric at the last period of the default range.',
    'TSX101A_MOCK_NOTICE': 'Simulated data following the backend contract (fixture).',
} as const;

export type I18nKey = keyof typeof I18N_VI;

let currentLang = 'vi';

export function setLang(lang: 'vi' | 'en'): void {
    currentLang = lang;
}

export function t(key: I18nKey): string {
    return (currentLang === 'en' ? I18N_EN : I18N_VI)[key] ?? key;
}

export function formatTemplate(str: string, vars: Record<string, string | number>): string {
    let out = str;
    Object.keys(vars).forEach((k) => {
        out = out.split(`{${k}}`).join(String(vars[k]));
    });
    return out;
}

// ============ Mock Data Store (fixture from SPEC §4.3) ============

const CATALOG: MetricCatalog = {
    totalSlots: 12,
    activeCount: 8,
    metrics: [
        {id: 30, code: '#30', name: 'ROE (DuPont)', group: 'BCTC & Ross', phase: 'P1', status: 'active', version: 'v1.0'},
        {id: 234, code: '#234', name: 'ROIC', group: 'Vốn', phase: 'P1', status: 'active', version: 'v1.0'},
        {id: 233, code: '#233', name: 'Spread ROIC−WACC', group: 'Vốn', phase: 'P1', status: 'active', version: 'v1.0'},
        {id: 141, code: '#141', name: 'EVA', group: 'Vốn', phase: 'P1', status: 'active', version: 'v1.0'},
        {id: 1, code: '#1', name: 'NWC — Vốn lưu động ròng', group: 'Vốn lưu động', phase: 'P1', status: 'active', version: 'v1.0'},
        {id: 77, code: '#77', name: 'Chỉ số đang khoá', group: 'Vốn', phase: 'P1', status: 'frozen', version: 'v1.0'},
        {id: 88, code: '#88', name: 'Chỉ số bản nháp', group: 'Vốn', phase: 'P1', status: 'draft', version: 'v1.0'},
        {id: 31, code: '#31', name: 'Doanh thu thuần', group: 'BCTC & Ross', phase: 'P1', status: 'active', version: 'v1.0'},
        {id: 50, code: '#50', name: 'Vốn chủ sở hữu', group: 'BCTC & Ross', phase: 'P1', status: 'active', version: 'v1.0'},
    ],
};

const SPINE: PeriodSpine = {
    periodId: '2026-Q2',
    periodLabel: 'Quý II/2026',
    asOf: '2026-06-30',
    grain: 'Q',
    compareSpan: 'qoq',
    dataStatus: 'has_bctc',
    availablePeriods: ['2024-Q4', '2025-Q1', '2025-Q2', '2025-Q3', '2025-Q4', '2026-Q1', '2026-Q2'],
};

// ============ Client-side Storage ============

function readSavedView(): SavedView | null {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw) as SavedView;
        if (!parsed.metricCodes || !Array.isArray(parsed.metricCodes)) return null;
        return parsed;
    } catch {
        return null;
    }
}

function writeSavedView(view: SavedView): void {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(view));
    } catch {
        // silent — private mode / policy
    }
}

function clearSavedView(): void {
    try {
        localStorage.removeItem(STORAGE_KEY);
    } catch {
        // silent
    }
}

function defaultMetricCodes(): string[] {
    return CATALOG.metrics
        .filter((m) => m.status === 'active')
        .slice(0, 3)
        .map((m) => m.code);
}

// ============ Screen Registration ============

const TSX101_A_REG = defineScreenRegistration({
    path: 'tsx/101/a',
    layout: {screenTitle: 'TSX 101 — Metric yêu thích & dải kỳ mặc định'},
});

// ============ ViewModel ============

@Bean(TSX101_A_REG)
export class Tsx101A extends ScreenModel {
    // ---- state (§9) ----
    readonly screenState = ref<ScreenState>('INITIAL');
    readonly errorMessage = ref<string>('');

    readonly catalog = ref<MetricDef[]>([]);
    readonly spine = ref<PeriodSpine | null>(null);

    readonly selectedCodes = ref<string[]>([]);
    readonly fromPeriod = ref<string>('');
    readonly toPeriod = ref<string>('');

    readonly savedFromPeriod = ref<string>('');
    readonly savedToPeriod = ref<string>('');
    readonly savedCodes = ref<string[]>([]);

    readonly dirty = ref(false);

    // ---- computed ----
    readonly activeMetrics = computed(() => this.catalog.value.filter((m) => m.status === 'active'));
    readonly countLabel = computed(() => formatTemplate(t('TSX101A_COUNT'), {count: this.selectedCodes.value.length, max: MAX_METRICS}));
    readonly canSave = computed(() => {
        if (this.screenState.value === 'SAVING') return false;
        if (this.selectedCodes.value.length === 0) return false;
        if (this.selectedCodes.value.length > MAX_METRICS) return false;
        if (this.fromPeriod.value > this.toPeriod.value) return false;
        return this.dirty.value;
    });
    readonly hasChanges = computed(() => this.dirty.value);

    // Toast
    readonly toastList = ref<Array<{id: number; message: string; isError: boolean}>>([]);
    private toastCounter = 0;

    // ---- lifecycle ----
    init(): void {}

    mount(): void {
        void this.loadData();
    }

    destroy(): void {}

    // ---- data ----
    async loadData(): Promise<void> {
        this.screenState.value = 'LOADING';
        this.errorMessage.value = '';
        try {
            // Mock: resolve from fixture (real app would call 2 APIs in parallel)
            this.catalog.value = [...CATALOG.metrics];
            this.spine.value = {...SPINE};

            const saved = readSavedView();
            if (saved) {
                // Filter out metrics no longer active
                const activeCodes = new Set(this.activeMetrics.value.map((m) => m.code));
                const validCodes = saved.metricCodes.filter((c) => activeCodes.has(c));
                this.selectedCodes.value = validCodes;
                this.savedCodes.value = [...validCodes];
                this.fromPeriod.value = saved.from;
                this.toPeriod.value = saved.to;
                this.savedFromPeriod.value = saved.from;
                this.savedToPeriod.value = saved.to;
            } else {
                // Default: 3 active đầu tiên + toàn bộ dải kỳ
                const defaults = defaultMetricCodes();
                this.selectedCodes.value = [...defaults];
                this.savedCodes.value = [...defaults];
                const periods = this.spine.value!.availablePeriods;
                this.fromPeriod.value = periods[0];
                this.toPeriod.value = periods[periods.length - 1];
                this.savedFromPeriod.value = periods[0];
                this.savedToPeriod.value = periods[periods.length - 1];
            }

            this.screenState.value = 'LOADED';
            this.dirty.value = false;
        } catch (err: any) {
            this.screenState.value = 'ERROR';
            this.errorMessage.value = err?.message ?? t('TSX101A_ERROR');
        }
    }

    async retry(): Promise<void> {
        await this.loadData();
    }

    toggleMetric(code: string, checked: boolean): void {
        if (checked) {
            if (this.selectedCodes.value.includes(code)) return;
            if (this.selectedCodes.value.length >= MAX_METRICS) {
                void this.showToast(formatTemplate(t('TSX101A_ERROR_MAX'), {max: MAX_METRICS}), true);
                return;
            }
            this.selectedCodes.value = [...this.selectedCodes.value, code];
        } else {
            this.selectedCodes.value = this.selectedCodes.value.filter((c) => c !== code);
        }
        this.dirty.value = true;
    }

    setFromPeriod(pid: string): void {
        this.fromPeriod.value = pid;
        this.dirty.value = true;
    }

    setToPeriod(pid: string): void {
        this.toPeriod.value = pid;
        this.dirty.value = true;
    }

    async save(): Promise<void> {
        if (!this.canSave.value) return;
        this.screenState.value = 'SAVING';
        try {
            writeSavedView({
                metricCodes: [...this.selectedCodes.value],
                from: this.fromPeriod.value,
                to: this.toPeriod.value,
                savedAt: new Date().toISOString(),
            });
            this.savedCodes.value = [...this.selectedCodes.value];
            this.savedFromPeriod.value = this.fromPeriod.value;
            this.savedToPeriod.value = this.toPeriod.value;
            this.screenState.value = 'SAVED';
            this.dirty.value = false;
            void this.showToast(t('TSX101A_SAVED'), false);
            setTimeout(() => {
                this.screenState.value = 'LOADED';
            }, 1500);
        } catch (err: any) {
            this.screenState.value = 'ERROR';
            this.errorMessage.value = err?.message ?? t('TSX101A_ERROR');
        }
    }

    async cancel(): Promise<void> {
        if (!this.hasChanges.value) return;
        this.selectedCodes.value = [...this.savedCodes.value];
        this.fromPeriod.value = this.savedFromPeriod.value;
        this.toPeriod.value = this.savedToPeriod.value;
        this.dirty.value = false;
        this.screenState.value = 'LOADED';
    }

    async reset(): Promise<void> {
        this.selectedCodes.value = [...defaultMetricCodes()];
        this.savedCodes.value = [...defaultMetricCodes()];
        const periods = this.spine.value?.availablePeriods ?? [];
        this.fromPeriod.value = periods[0];
        this.toPeriod.value = periods[periods.length - 1];
        this.savedFromPeriod.value = periods[0];
        this.savedToPeriod.value = periods[periods.length - 1];
        clearSavedView();
        this.dirty.value = false;
        this.screenState.value = 'LOADED';
        void this.showToast(t('TSX101A_RESET_DONE'), false);
    }

    isDisabled(metric: MetricDef): boolean {
        return metric.status !== 'active';
    }

    statusBadge(metric: MetricDef): string {
        if (metric.status === 'active') return t('TSX101A_STATUS_ACTIVE');
        if (metric.status === 'frozen') return t('TSX101A_STATUS_FROZEN');
        return t('TSX101A_STATUS_DRAFT');
    }

    statusReason(metric: MetricDef): string | null {
        if (metric.status === 'draft') return t('TSX101A_STATUS_REASON_DRAFT');
        if (metric.status === 'frozen') return t('TSX101A_STATUS_REASON_FROZEN');
        return null;
    }

    isSelected(code: string): boolean {
        return this.selectedCodes.value.includes(code);
    }

    rangeValid(): boolean {
        return this.fromPeriod.value <= this.toPeriod.value;
    }

    goBack(): void {
        void this.showToast(t('TSX101A_ACTION_CANCEL'), false);
    }

    showToast(message: string, isError = false): void {
        const id = ++this.toastCounter;
        this.toastList.value.push({id, message, isError});
        setTimeout(() => {
            this.toastList.value = this.toastList.value.filter((t) => t.id !== id);
        }, 4000);
    }
}
