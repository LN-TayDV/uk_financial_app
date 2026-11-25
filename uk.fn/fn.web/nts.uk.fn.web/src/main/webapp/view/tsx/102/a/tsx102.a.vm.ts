/**
 * TSX 102 — A: Period spine & horizon
 *
 * Settings screen — định nghĩa grain (M/Q/Y) và compareSpan (qoq/yoy/none) cho nhóm phân tích.
 * Chỉ ghi 2 trường của mình (BR-TSX-010), không chạm periodId/periodLabel (thuộc SYS-105).
 *
 * Contract: GET/PUT /api/v1/sys/period + POST /api/v1/insight/periods
 *
 * Damodaran BC-3 (Time Spine) — §12.
 */

import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';

// ============ Types (SPEC §7) ============

export type Grain = 'M' | 'Q' | 'Y';
export type CompareSpan = 'qoq' | 'yoy' | 'none';

export interface PeriodSpine {
    periodId: string;
    periodLabel: string;
    asOf: string;
    grain: string;
    compareSpan: string;
    dataStatus: string;
    availablePeriods: string[];
}

export interface InsightPeriodStatus {
    periodId: string;
    readiness: string;        // 'Trống' | 'Đủ' | 'Thiếu'
    certStatus: string;       // 'Đã chốt' | 'Nháp' | 'Mở lại'
    dupontReady: boolean;
    certifiedBy: string | null;
    certifiedAt: string | null;
}

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'DIRTY' | 'SAVING' | 'SAVED' | 'ERROR';

export interface GrainOption {
    value: Grain;
    labelKey: 'TSX102A_GRAIN_M' | 'TSX102A_GRAIN_Q' | 'TSX102A_GRAIN_Y';
}

export interface SpanOption {
    value: CompareSpan;
    labelKey: 'TSX102A_SPAN_NONE' | 'TSX102A_SPAN_QOQ' | 'TSX102A_SPAN_YOY';
}

const GRAIN_OPTIONS: GrainOption[] = [
    {value: 'M', labelKey: 'TSX102A_GRAIN_M'},
    {value: 'Q', labelKey: 'TSX102A_GRAIN_Q'},
    {value: 'Y', labelKey: 'TSX102A_GRAIN_Y'},
];

const SPAN_OPTIONS: SpanOption[] = [
    {value: 'none', labelKey: 'TSX102A_SPAN_NONE'},
    {value: 'qoq', labelKey: 'TSX102A_SPAN_QOQ'},
    {value: 'yoy', labelKey: 'TSX102A_SPAN_YOY'},
];

// ============ i18n keys (vi/en parity, SPEC §13) ============

export const I18N_VI: Record<string, string> = {
    'TSX102A_TITLE': 'Period spine & horizon',
    'TSX102A_SUBTITLE': 'Định nghĩa đơn vị thời gian gốc và kỳ so sánh mặc định cho nhóm phân tích',
    'TSX102A_ACTION_CANCEL': 'Hủy',
    'TSX102A_ACTION_SAVE': 'Lưu',
    'TSX102A_COL_PERIOD': 'Kỳ',
    'TSX102A_COL_READINESS': 'Mức sẵn sàng',
    'TSX102A_COL_CERT': 'Chứng thực',
    'TSX102A_FIELD_GRAIN': 'Đơn vị thời gian gốc',
    'TSX102A_FIELD_COMPARE_SPAN': 'Kỳ so sánh mặc định',
    'TSX102A_GRAIN_M': 'Tháng',
    'TSX102A_GRAIN_Q': 'Quý',
    'TSX102A_GRAIN_Y': 'Năm',
    'TSX102A_SPAN_NONE': 'Không so sánh',
    'TSX102A_SPAN_QOQ': 'Quý so quý trước (QoQ)',
    'TSX102A_SPAN_YOY': 'Cùng kỳ năm trước (YoY)',
    'TSX102A_LOADING': 'Đang tải period spine…',
    'TSX102A_ERROR': 'Không tải được period spine',
    'TSX102A_ERROR_GRAIN': 'Đơn vị thời gian gốc không hợp lệ.',
    'TSX102A_ERROR_SPAN': 'Kỳ so sánh mặc định không hợp lệ.',
    'TSX102A_ERROR_SAVE': 'Không lưu được period spine.',
    'TSX102A_RETRY': 'Thử lại',
    'TSX102A_SAVED': 'Đã lưu đơn vị thời gian gốc và kỳ so sánh',
    'TSX102A_NO_VALUE': '—',
    'TSX102A_SECTION_HORIZON': 'Đơn vị thời gian & kỳ so sánh',
    'TSX102A_SECTION_CURRENT': 'Kỳ hiện hành (thuộc SYS-105)',
    'TSX102A_SECTION_AVAILABLE': 'Các kỳ hiện có',
    'TSX102A_SECTION_OWNERSHIP': 'Phạm vi sở hữu dữ liệu',
    'TSX102A_OWNERSHIP_NOTE': 'Màn này chỉ ghi 2 trường: đơn vị thời gian gốc và kỳ so sánh mặc định. Kỳ hiện hành do SYS-105 quản lý nên không sửa được ở đây.',
    'TSX102A_OWNERSHIP_WARN': 'Hai màn dùng chung một tài nguyên — khi lưu, chỉ 2 trường của TSX-102 được ghi, các trường của SYS-105 được giữ nguyên.',
    'TSX102A_SPINE_MISMATCH': 'Danh sách kỳ của period spine khác danh sách kỳ có dữ liệu chỉ tiêu — màn phân tích dùng hợp nhất hai nguồn.',
    'TSX102A_DETAIL_OPEN': 'Chi tiết chỉ tiêu',
    'TSX102A_DETAIL_HINT': 'Màn định nghĩa spine kỳ không hiển thị giá trị chỉ tiêu — chọn một chỉ tiêu để mở workspace chi tiết.',
    'TSX102A_MOCK_NOTICE': 'Dữ liệu mô phỏng theo contract backend (fixture).',
} as const;

export const I18N_EN: Record<string, string> = {
    'TSX102A_TITLE': 'Period spine & horizon',
    'TSX102A_SUBTITLE': 'Define the base time grain and the default comparison span for the analysis group',
    'TSX102A_ACTION_CANCEL': 'Cancel',
    'TSX102A_ACTION_SAVE': 'Save',
    'TSX102A_COL_PERIOD': 'Period',
    'TSX102A_COL_READINESS': 'Readiness',
    'TSX102A_COL_CERT': 'Certification',
    'TSX102A_FIELD_GRAIN': 'Base time grain',
    'TSX102A_FIELD_COMPARE_SPAN': 'Default comparison span',
    'TSX102A_GRAIN_M': 'Month',
    'TSX102A_GRAIN_Q': 'Quarter',
    'TSX102A_GRAIN_Y': 'Year',
    'TSX102A_SPAN_NONE': 'No comparison',
    'TSX102A_SPAN_QOQ': 'Quarter over quarter (QoQ)',
    'TSX102A_SPAN_YOY': 'Same period last year (YoY)',
    'TSX102A_LOADING': 'Loading the period spine…',
    'TSX102A_ERROR': 'Could not load the period spine',
    'TSX102A_ERROR_GRAIN': 'Invalid base time grain.',
    'TSX102A_ERROR_SPAN': 'Invalid default comparison span.',
    'TSX102A_ERROR_SAVE': 'Could not save the period spine.',
    'TSX102A_RETRY': 'Retry',
    'TSX102A_SAVED': 'Base time grain and comparison span saved',
    'TSX102A_NO_VALUE': '—',
    'TSX102A_SECTION_HORIZON': 'Time grain & comparison span',
    'TSX102A_SECTION_CURRENT': 'Current period (owned by SYS-105)',
    'TSX102A_SECTION_AVAILABLE': 'Available periods',
    'TSX102A_SECTION_OWNERSHIP': 'Data ownership scope',
    'TSX102A_OWNERSHIP_NOTE': 'This screen writes only two fields: the base time grain and the default comparison span. The current period is managed by SYS-105 and cannot be edited here.',
    'TSX102A_OWNERSHIP_WARN': 'Both screens share one resource — on save only the two TSX-102 fields are written and the SYS-105 fields are left untouched.',
    'TSX102A_SPINE_MISMATCH': 'The period spine list differs from the list of periods holding metric data — the analysis screens merge both sources.',
    'TSX102A_DETAIL_OPEN': 'Metric detail',
    'TSX102A_DETAIL_HINT': 'The period-spine screen shows no metric value — pick a metric to open the detail workspace.',
    'TSX102A_MOCK_NOTICE': 'Simulated data following the backend contract (fixture).',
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

const SPINE: PeriodSpine = {
    periodId: '2026-Q2',
    periodLabel: 'Quý II/2026',
    asOf: '2026-06-30',
    grain: 'Q',
    compareSpan: 'qoq',
    dataStatus: 'has_bctc',
    availablePeriods: ['2024-Q4', '2025-Q1', '2025-Q2', '2025-Q3', '2025-Q4', '2026-Q1', '2026-Q2'],
};

const INSIGHT_PERIODS: InsightPeriodStatus[] = [
    {periodId: '2024-Q3', readiness: 'Trống', certStatus: 'Nháp', dupontReady: false, certifiedBy: null, certifiedAt: null},
    {periodId: '2024-Q4', readiness: 'Đủ', certStatus: 'Đã chốt', dupontReady: true, certifiedBy: 'KTT', certifiedAt: '2025-01-15'},
    {periodId: '2025-Q1', readiness: 'Đủ', certStatus: 'Nháp', dupontReady: true, certifiedBy: null, certifiedAt: null},
    {periodId: '2025-Q2', readiness: 'Đủ', certStatus: 'Nháp', dupontReady: true, certifiedBy: null, certifiedAt: null},
    {periodId: '2025-Q3', readiness: 'Đủ', certStatus: 'Nháp', dupontReady: true, certifiedBy: null, certifiedAt: null},
    {periodId: '2025-Q4', readiness: 'Đủ', certStatus: 'Nháp', dupontReady: true, certifiedBy: null, certifiedAt: null},
    {periodId: '2026-Q1', readiness: 'Thiếu', certStatus: 'Nháp', dupontReady: false, certifiedBy: null, certifiedAt: null},
    {periodId: '2026-Q2', readiness: 'Đủ', certStatus: 'Nháp', dupontReady: true, certifiedBy: null, certifiedAt: null},
];

// GAP-09: spine.availablePeriods (7 kỳ) ≠ insight/periods (8 kỳ) → mismatch
// (SPEC says 4 vs 8, but fixture uses 7 vs 8 for demonstration)

// ============ Screen Registration ============

const TSX102_A_REG = defineScreenRegistration({
    path: 'tsx/102/a',
    layout: {screenTitle: 'TSX 102 — Period spine & horizon'},
});

// ============ ViewModel ============

@Bean(TSX102_A_REG)
export class Tsx102A extends ScreenModel {
    // ---- state (§9) ----
    readonly screenState = ref<ScreenState>('INITIAL');
    readonly errorMessage = ref<string>('');
    readonly saveError = ref<string>('');

    readonly spine = ref<PeriodSpine | null>(null);
    readonly insightPeriods = ref<InsightPeriodStatus[]>([]);

    readonly grain = ref<Grain>('Q');
    readonly compareSpan = ref<CompareSpan>('qoq');

    readonly savedGrain = ref<Grain>('Q');
    readonly savedCompareSpan = ref<CompareSpan>('qoq');

    readonly dirty = ref(false);

    // ---- computed ----
    readonly grainOptions = computed(() => GRAIN_OPTIONS);
    readonly spanOptions = computed(() => SPAN_OPTIONS);
    readonly currentPeriodId = computed(() => this.spine.value?.periodId ?? t('TSX102A_NO_VALUE'));
    readonly currentPeriodLabel = computed(() => this.spine.value?.periodLabel ?? t('TSX102A_NO_VALUE'));
    readonly hasPeriodListMismatch = computed(() => {
        const spineSet = new Set(this.spine.value?.availablePeriods ?? []);
        const insightSet = new Set(this.insightPeriods.value.map((p) => p.periodId));
        return spineSet.size !== insightSet.size || [...spineSet].some((p) => !insightSet.has(p));
    });
    readonly canSave = computed(() => {
        if (this.screenState.value === 'SAVING') return false;
        if (!this.validateGrain(this.grain.value)) return false;
        if (!this.validateSpan(this.compareSpan.value)) return false;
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
        this.saveError.value = '';
        try {
            // Mock: resolve from fixture (real app would call 2 APIs in parallel)
            this.spine.value = {...SPINE};
            this.insightPeriods.value = [...INSIGHT_PERIODS];

            // Restore from spine (with fallback for invalid server values)
            this.grain.value = this.validateGrain(SPINE.grain as Grain) ? (SPINE.grain as Grain) : 'Q';
            this.compareSpan.value = this.validateSpan(SPINE.compareSpan as CompareSpan)
                ? (SPINE.compareSpan as CompareSpan)
                : 'qoq';
            this.savedGrain.value = this.grain.value;
            this.savedCompareSpan.value = this.compareSpan.value;

            this.screenState.value = 'LOADED';
            this.dirty.value = false;
        } catch (err: any) {
            this.screenState.value = 'ERROR';
            this.errorMessage.value = err?.message ?? t('TSX102A_ERROR');
        }
    }

    async retry(): Promise<void> {
        await this.loadData();
    }

    setGrain(val: string): void {
        this.grain.value = val as Grain;
        this.dirty.value = this.grain.value !== this.savedGrain.value || this.compareSpan.value !== this.savedCompareSpan.value;
    }

    setCompareSpan(val: string): void {
        this.compareSpan.value = val as CompareSpan;
        this.dirty.value = this.grain.value !== this.savedGrain.value || this.compareSpan.value !== this.savedCompareSpan.value;
    }

    validateGrain(g: string): g is Grain {
        return g === 'M' || g === 'Q' || g === 'Y';
    }

    validateSpan(s: string): s is CompareSpan {
        return s === 'qoq' || s === 'yoy' || s === 'none';
    }

    async save(): Promise<void> {
        if (!this.canSave.value) return;
        this.screenState.value = 'SAVING';
        this.saveError.value = '';
        try {
            // Mock: PUT /api/v1/sys/period with only {grain, compareSpan} (BR-TSX-010)
            // Real app: await api.put('/api/v1/sys/period', {grain: this.grain.value, compareSpan: this.compareSpan.value});
            this.savedGrain.value = this.grain.value;
            this.savedCompareSpan.value = this.compareSpan.value;
            this.screenState.value = 'SAVED';
            this.dirty.value = false;
            void this.showToast(t('TSX102A_SAVED'), false);
            setTimeout(() => {
                this.screenState.value = 'LOADED';
            }, 1500);
        } catch (err: any) {
            this.screenState.value = 'ERROR';
            this.saveError.value = err?.message ?? t('TSX102A_ERROR_SAVE');
        }
    }

    async cancel(): Promise<void> {
        if (!this.hasChanges.value) return;
        this.grain.value = this.savedGrain.value;
        this.compareSpan.value = this.savedCompareSpan.value;
        this.dirty.value = false;
        this.screenState.value = 'LOADED';
    }

    goBack(): void {
        void this.showToast(t('TSX102A_ACTION_CANCEL'), false);
    }

    showToast(message: string, isError = false): void {
        const id = ++this.toastCounter;
        this.toastList.value.push({id, message, isError});
        setTimeout(() => {
            this.toastList.value = this.toastList.value.filter((t) => t.id !== id);
        }, 4000);
    }
}
