/**
 * UID 002 — A: Thanh kỳ dùng chung (Period Selector Component)
 *
 * Port sang contract `uk.vue` MVVM (`@Bean` + `ScreenModel` + `getModel('UID002_A')`).
 *
 * Business pattern **PATTERN-002 (Form Component)** (SPEC §4.1): Thanh kỳ đơn hàng /
 * đa hàng với grain toggle, period nav, presets, custom range, compare row.
 * Leaf component — không gọi API trực tiếp, chỉ emits PeriodQuery cho màn cha.
 *
 * Emitted events (SPEC §7.2):
 *   - update:modelValue (PeriodQuery) — auto-apply on change
 *   - apply (PeriodQuery) — explicit apply
 *   - periodChange ({from, to})
 *
 * Props (SPEC §4.2):
 *   modelValue, allowedGrains, allowedModes, showScenario, showCertBadge,
 *   scenario, compact, compareEnabled
 *
 * State machine (SPEC §9):
 *   INITIAL → LOADING → LOADED → VALID → APPLYING → APPLIED
 *   → ERROR | CALENDAR_UNAVAILABLE
 *
 * Business rule (SPEC §14.4):
 *   - fromPeriodId ≤ toPeriodId (same grain)
 *   - Dải kỳ nằm trong analyticCalendar spine
 *   - Grain change resets all presets (none selected)
 *   - Compare period defaults to toPeriodId - 1 period
 *   - Custom range row only shown when analysisMode === 'CUSTOM'
 *   - Compare row only shown when compare enabled
 */

import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref, reactive} from 'vue';

// ============ Types (SPEC §4.1, §4.2) ============

export type Grain = 'M' | 'Q' | 'Y';
export type AnalysisMode = 'YTD' | 'QTD' | 'MTD' | 'CUSTOM' | 'CAGR';
export type ScreenState =
    | 'INITIAL'
    | 'LOADING'
    | 'LOADED'
    | 'VALID'
    | 'APPLYING'
    | 'APPLIED'
    | 'ERROR'
    | 'CALENDAR_UNAVAILABLE';

export interface PeriodQuery {
    grain: Grain;
    fromPeriodId: string;
    toPeriodId: string;
    analysisMode: AnalysisMode;
    anchorPeriodId?: string;
    comparePeriodId?: string;
    horizonPreset?: string;
    scenario?: string;
    allowedGrains: Grain[];
    allowedModes: string[];
}

export interface PeriodSelectorProps {
    modelValue: PeriodQuery;
    allowedGrains?: Grain[];
    allowedModes?: string[];
    showScenario?: boolean;
    showCertBadge?: boolean;
    scenario?: 'Actual' | 'Budget' | 'Forecast';
    compact?: boolean;
    compareEnabled?: boolean;
}

export type PeriodScreenState = ScreenState;

export interface PeriodItem {
    id: string;
    label: string;
    grain: Grain;
}

export interface PresetItem {
    id: 'YTD' | 'QTD' | 'MTD' | '1Y' | '3Y' | '5Y' | 'Custom';
    label: string;
    grain?: Grain;
}

// ============ i18n keys (vi/en parity, SPEC §13) ============

export const I18N_VI: Record<string, string> = {
    'UID002A_1': 'Độ mịn kỳ',
    'UID002A_2': 'Tháng',
    'UID002A_3': 'Quý',
    'UID002A_4': 'Năm',
    'UID002A_5': 'Kỳ',
    'UID002A_6': 'Phạm vi',
    'UID002A_7': 'YTD',
    'UID002A_8': 'QTD',
    'UID002A_9': 'MTD',
    'UID002A_10': '1Y',
    'UID002A_11': '3Y',
    'UID002A_12': '5Y',
    'UID002A_13': 'Tùy chỉnh',
    'UID002A_14': 'Dải',
    'UID002A_15': 'Từ',
    'UID002A_16': 'Đến',
    'UID002A_17': 'So sánh',
    'UID002A_18': 'Kịch bản',
    'UID002A_19': 'Thực tế',
    'UID002A_20': 'Ngân sách',
    'UID002A_21': 'Dự báo',
    'UID002A_22': 'Kỳ ngoài lịch phân tích',
    'UID002A_23': 'Từ kỳ phải <= Đến kỳ',
    'UID002A_24': 'Chưa có lịch phân tích',
    'UID002A_25': 'Không đủ dữ liệu',
} as const;

export const I18N_EN: Record<string, string> = {
    'UID002A_1': 'Period granularity',
    'UID002A_2': 'Month',
    'UID002A_3': 'Quarter',
    'UID002A_4': 'Year',
    'UID002A_5': 'Period',
    'UID002A_6': 'Range',
    'UID002A_7': 'YTD',
    'UID002A_8': 'QTD',
    'UID002A_9': 'MTD',
    'UID002A_10': '1Y',
    'UID002A_11': '3Y',
    'UID002A_12': '5Y',
    'UID002A_13': 'Custom',
    'UID002A_14': 'Range',
    'UID002A_15': 'From',
    'UID002A_16': 'To',
    'UID002A_17': 'Compare',
    'UID002A_18': 'Scenario',
    'UID002A_19': 'Actual',
    'UID002A_20': 'Budget',
    'UID002A_21': 'Forecast',
    'UID002A_22': 'Period outside analytics calendar',
    'UID002A_23': 'From period must be <= To period',
    'UID002A_24': 'No analytics calendar available',
    'UID002A_25': 'Insufficient history',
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

// ============ Grain helpers ============

export const ALL_GRAINS: Grain[] = ['M', 'Q', 'Y'];

export const GRAIN_LABELS: Record<Grain, I18nKey> = {
    M: 'UID002A_2',
    Q: 'UID002A_3',
    Y: 'UID002A_4',
};

export function grainLabel(grain: Grain): string {
    return t(GRAIN_LABELS[grain]);
}

// ============ Mock Period Calendar (analyticCalendar spine) ============

const QUARTER_PERIODS: PeriodItem[] = [
    {id: '2025-Q1', label: 'Q1-2025', grain: 'Q'},
    {id: '2025-Q2', label: 'Q2-2025', grain: 'Q'},
    {id: '2025-Q3', label: 'Q3-2025', grain: 'Q'},
    {id: '2025-Q4', label: 'Q4-2025', grain: 'Q'},
    {id: '2026-Q1', label: 'Q1-2026', grain: 'Q'},
    {id: '2026-Q2', label: 'Q2-2026', grain: 'Q'},
    {id: '2026-Q3', label: 'Q3-2026', grain: 'Q'},
    {id: '2026-Q4', label: 'Q4-2026', grain: 'Q'},
];

const MONTH_PERIODS: PeriodItem[] = [
    {id: '2026-01', label: '01/2026', grain: 'M'},
    {id: '2026-02', label: '02/2026', grain: 'M'},
    {id: '2026-03', label: '03/2026', grain: 'M'},
    {id: '2026-04', label: '04/2026', grain: 'M'},
    {id: '2026-05', label: '05/2026', grain: 'M'},
    {id: '2026-06', label: '06/2026', grain: 'M'},
    {id: '2026-07', label: '07/2026', grain: 'M'},
    {id: '2026-08', label: '08/2026', grain: 'M'},
    {id: '2026-09', label: '09/2026', grain: 'M'},
];

const YEAR_PERIODS: PeriodItem[] = [
    {id: '2022', label: '2022', grain: 'Y'},
    {id: '2023', label: '2023', grain: 'Y'},
    {id: '2024', label: '2024', grain: 'Y'},
    {id: '2025', label: '2025', grain: 'Y'},
    {id: '2026', label: '2026', grain: 'Y'},
];

function periodsForGrain(grain: Grain): PeriodItem[] {
    if (grain === 'M') return MONTH_PERIODS;
    if (grain === 'Y') return YEAR_PERIODS;
    return QUARTER_PERIODS;
}

function findPeriod(periods: PeriodItem[], id: string): PeriodItem | undefined {
    return periods.find((p) => p.id === id);
}

function periodIndex(periods: PeriodItem[], id: string): number {
    return periods.findIndex((p) => p.id === id);
}

export function nextPeriod(periods: PeriodItem[], id: string): PeriodItem | undefined {
    const idx = periodIndex(periods, id);
    if (idx < 0 || idx >= periods.length - 1) return undefined;
    return periods[idx + 1];
}

export function prevPeriod(periods: PeriodItem[], id: string): PeriodItem | undefined {
    const idx = periodIndex(periods, id);
    if (idx <= 0) return undefined;
    return periods[idx - 1];
}

function buildDefaultQuery(props: PeriodSelectorProps): PeriodQuery {
    const grains = props.allowedGrains ?? ALL_GRAINS;
    // Default grain = Quý (per SPEC wireframe)
    const grain: Grain = grains.includes('Q') ? 'Q' : grains[0];
    const periods = periodsForGrain(grain);
    const current = periods[periods.length - 1]; // latest period
    const modes = props.allowedModes ?? ['CUSTOM', 'YTD', 'QTD', 'MTD', 'CAGR'];

    return {
        grain,
        fromPeriodId: current.id,
        toPeriodId: current.id,
        analysisMode: 'CUSTOM' as AnalysisMode,
        allowedGrains: grains,
        allowedModes: modes,
        scenario: props.scenario,
    };
}

// ============ Domain Operations ============

interface ValidationError {
    field: string | null;
    key: I18nKey;
    vars: Record<string, string | number>;
}

function validateRange(
    grain: Grain,
    fromId: string,
    toId: string,
    calendar: PeriodItem[],
): ValidationError | null {
    const periods = periodsForGrain(grain);
    const fromIdx = periodIndex(periods, fromId);
    const toIdx = periodIndex(periods, toId);

    if (fromIdx < 0 || toIdx < 0) {
        return {field: null, key: 'UID002A_22', vars: {}};
    }
    if (fromIdx > toIdx) {
        return {field: null, key: 'UID002A_23', vars: {}};
    }
    return null;
}

function computePreset(
    preset: 'YTD' | 'QTD' | 'MTD' | '1Y' | '3Y' | '5Y' | 'Custom',
    grain: Grain,
    calendar: PeriodItem[],
    now: Date = new Date('2026-09-30T00:00:00Z'),
): Partial<PeriodQuery> {
    const periods = periodsForGrain(grain);
    const latest = periods[periods.length - 1];

    switch (preset) {
        case 'YTD':
            // Start of current year → latest
            const yearStart = periods.find((p) => p.id.startsWith('2026'));
            return {
                analysisMode: 'YTD',
                anchorPeriodId: yearStart?.id,
                fromPeriodId: yearStart?.id ?? latest.id,
                toPeriodId: latest.id,
            };
        case 'QTD':
            // Current quarter → current quarter
            return {
                analysisMode: 'QTD',
                anchorPeriodId: latest.id,
                fromPeriodId: latest.id,
                toPeriodId: latest.id,
            };
        case 'MTD':
            // Current month → current month
            return {
                analysisMode: 'MTD',
                anchorPeriodId: latest.id,
                fromPeriodId: latest.id,
                toPeriodId: latest.id,
            };
        case '1Y':
            return {
                analysisMode: 'CUSTOM',
                horizonPreset: '1Y',
                fromPeriodId: periods[Math.max(0, periods.length - 4)]?.id ?? latest.id,
                toPeriodId: latest.id,
            };
        case '3Y':
            return {
                analysisMode: 'CUSTOM',
                horizonPreset: '3Y',
                fromPeriodId: periods[Math.max(0, periods.length - 12)]?.id ?? latest.id,
                toPeriodId: latest.id,
            };
        case '5Y':
            return {
                analysisMode: 'CUSTOM',
                horizonPreset: '5Y',
                fromPeriodId: periods[0]?.id ?? latest.id,
                toPeriodId: latest.id,
            };
        case 'Custom':
            return {analysisMode: 'CUSTOM'};
    }
}

// ============ Screen Registration ============

const UID002_A_REG = defineScreenRegistration({
    path: 'uid/002/a',
    layout: {screenTitle: 'UID 002 — Thanh kỳ dùng chung'},
});

// ============ ViewModel ============

@Bean(UID002_A_REG)
export class Uid002A extends ScreenModel {
    // ---- props (input from parent) ----
    readonly props = reactive<PeriodSelectorProps>({
        modelValue: buildDefaultQuery({} as PeriodSelectorProps),
        allowedGrains: ALL_GRAINS,
        allowedModes: ['CUSTOM', 'YTD', 'QTD', 'MTD', 'CAGR'],
        showScenario: false,
        showCertBadge: false,
        compact: false,
        compareEnabled: false,
    });

    // ---- emit callbacks (set by parent via index.vue) ----
    private emitUpdateModelValue: ((q: PeriodQuery) => void) | null = null;
    private emitApply: ((q: PeriodQuery) => void) | null = null;
    private emitPeriodChange: ((v: {from: string; to: string}) => void) | null = null;

    setEmitHandlers(
        onUpdate: (q: PeriodQuery) => void,
        onApply: (q: PeriodQuery) => void,
        onPeriodChange: (v: {from: string; to: string}) => void,
    ): void {
        this.emitUpdateModelValue = onUpdate;
        this.emitApply = onApply;
        this.emitPeriodChange = onPeriodChange;
    }

    // ---- state (§9) ----
    readonly screenState = ref<ScreenState>('INITIAL');
    readonly calendar = ref<PeriodItem[]>([]);
    readonly calendarError = ref<string | null>(null);

    // Current query (mirrors props.modelValue, editable locally)
    readonly grain = ref<Grain>('Q');
    readonly fromPeriodId = ref<string>('2026-Q3');
    readonly toPeriodId = ref<string>('2026-Q3');
    readonly analysisMode = ref<AnalysisMode>('CUSTOM');
    readonly anchorPeriodId = ref<string | null>(null);
    readonly comparePeriodId = ref<string | null>(null);
    readonly horizonPreset = ref<string | null>(null);
    readonly scenario = ref<string | null>(null);

    // UI state
    readonly activePreset = ref<string | null>(null);
    readonly compareActive = ref(false);
    readonly customRangeVisible = ref(false);
    readonly validationError = ref<ValidationError | null>(null);

    // ---- computed ----
    readonly availablePeriods = computed(() => periodsForGrain(this.grain.value));

    readonly currentPeriodItem = computed(() =>
        findPeriod(this.availablePeriods.value, this.toPeriodId.value),
    );

    readonly isValidRange = computed(() => {
        const err = validateRange(
            this.grain.value,
            this.fromPeriodId.value,
            this.toPeriodId.value,
            this.availablePeriods.value,
        );
        return err === null;
    });

    readonly canApply = computed(() => this.isValidRange.value && this.screenState.value !== 'LOADING');

    readonly showCompareRow = computed(() => this.compareActive.value && this.props.compareEnabled !== false);

    readonly showCustomRow = computed(() => this.analysisMode.value === 'CUSTOM');

    // Validation error message (for template — avoids null access in template)
    readonly validationErrorMessage = computed(() =>
        this.validationError.value ? t(this.validationError.value.key) : '',
    );

    // ---- lifecycle ----
    init(): void {}

    mount(): void {
        void this.loadCalendar();
    }

    destroy(): void {}

    // ---- data ----
    async loadCalendar(): Promise<void> {
        this.screenState.value = 'LOADING';
        await new Promise((resolve) => setTimeout(resolve, 150));

        try {
            // Mock: calendar available (in production, GET /analytics/calendar?orgId=)
            this.calendar.value = QUARTER_PERIODS;
            this.screenState.value = 'LOADED';

            // Sync from props.modelValue
            this.syncFromProps(this.props.modelValue);

            // Initial validation
            await this.initialValidate();
        } catch {
            this.screenState.value = 'CALENDAR_UNAVAILABLE';
            this.calendarError.value = t('UID002A_24');
        }
    }

    private syncFromProps(query: PeriodQuery): void {
        this.grain.value = query.grain;
        this.fromPeriodId.value = query.fromPeriodId;
        this.toPeriodId.value = query.toPeriodId;
        this.analysisMode.value = query.analysisMode;
        this.anchorPeriodId.value = query.anchorPeriodId ?? null;
        this.comparePeriodId.value = query.comparePeriodId ?? null;
        this.horizonPreset.value = query.horizonPreset ?? null;
        this.scenario.value = query.scenario ?? null;
        this.activePreset.value = query.horizonPreset ? query.horizonPreset : null;
        this.compareActive.value = !!query.comparePeriodId;
        this.customRangeVisible.value = query.analysisMode === 'CUSTOM';
    }

    private async initialValidate(): Promise<void> {
        const err = validateRange(
            this.grain.value,
            this.fromPeriodId.value,
            this.toPeriodId.value,
            this.availablePeriods.value,
        );
        this.validationError.value = err;
        this.screenState.value = err ? 'VALID' : 'VALID';
        if (!err) {
            await this.emitQuery();
        }
    }

    // ---- actions ----
    setGrain(grain: Grain): void {
        this.grain.value = grain;
        this.activePreset.value = null; // grain change resets presets (SPEC §14.4 rule 3)
        const periods = periodsForGrain(grain);
        const latest = periods[periods.length - 1];
        this.fromPeriodId.value = latest.id;
        this.toPeriodId.value = latest.id;
        this.comparePeriodId.value = null;
        this.compareActive.value = false;
        this.validationError.value = null;
        void this.emitQuery();
    }

    selectPeriod(periodId: string): void {
        this.toPeriodId.value = periodId;
        this.validationError.value = validateRange(
            this.grain.value,
            this.fromPeriodId.value,
            this.toPeriodId.value,
            this.availablePeriods.value,
        );
        void this.emitQuery();
    }

    setFromPeriod(periodId: string): void {
        this.fromPeriodId.value = periodId;
        this.validationError.value = validateRange(
            this.grain.value,
            this.fromPeriodId.value,
            this.toPeriodId.value,
            this.availablePeriods.value,
        );
        void this.emitQuery();
    }

    setToPeriod(periodId: string): void {
        this.toPeriodId.value = periodId;
        this.validationError.value = validateRange(
            this.grain.value,
            this.fromPeriodId.value,
            this.toPeriodId.value,
            this.availablePeriods.value,
        );
        void this.emitQuery();
    }

    selectPreset(presetId: string): void {
        const preset = presetId as PresetItem['id'];
        const result = computePreset(preset, this.grain.value, this.availablePeriods.value);
        this.activePreset.value = presetId;
        if (result.analysisMode) this.analysisMode.value = result.analysisMode;
        if (result.anchorPeriodId !== undefined) this.anchorPeriodId.value = result.anchorPeriodId;
        if (result.fromPeriodId) this.fromPeriodId.value = result.fromPeriodId;
        if (result.toPeriodId) this.toPeriodId.value = result.toPeriodId;
        if (result.horizonPreset !== undefined) this.horizonPreset.value = result.horizonPreset;
        this.validationError.value = null;
        void this.emitQuery();
    }

    toggleCompare(): void {
        this.compareActive.value = !this.compareActive.value;
        if (this.compareActive.value) {
            // Default compare = toPeriodId - 1 period
            const periods = periodsForGrain(this.grain.value);
            const prev = prevPeriod(periods, this.toPeriodId.value);
            this.comparePeriodId.value = prev?.id ?? null;
        } else {
            this.comparePeriodId.value = null;
        }
        void this.emitQuery();
    }

    setComparePeriod(periodId: string): void {
        this.comparePeriodId.value = periodId;
        void this.emitQuery();
    }

    setScenario(scenario: string): void {
        this.scenario.value = scenario;
        void this.emitQuery();
    }

    async apply(): Promise<void> {
        if (!this.canApply.value) return;
        this.screenState.value = 'APPLYING';
        await new Promise((resolve) => setTimeout(resolve, 100));
        await this.emitQuery();
        this.screenState.value = 'APPLIED';
        setTimeout(() => {
            this.screenState.value = 'VALID';
        }, 800);
    }

    private async emitQuery(): Promise<void> {
        const query: PeriodQuery = {
            grain: this.grain.value,
            fromPeriodId: this.fromPeriodId.value,
            toPeriodId: this.toPeriodId.value,
            analysisMode: this.analysisMode.value,
            anchorPeriodId: this.anchorPeriodId.value ?? undefined,
            comparePeriodId: this.comparePeriodId.value ?? undefined,
            horizonPreset: this.horizonPreset.value ?? undefined,
            scenario: this.scenario.value ?? undefined,
            allowedGrains: this.props.allowedGrains ?? ALL_GRAINS,
            allowedModes: this.props.allowedModes ?? ['CUSTOM', 'YTD', 'QTD', 'MTD', 'CAGR'],
        };

        if (this.emitUpdateModelValue) {
            this.emitUpdateModelValue(query);
        }
        if (this.emitApply) {
            this.emitApply(query);
        }
        if (this.emitPeriodChange) {
            this.emitPeriodChange({from: query.fromPeriodId, to: query.toPeriodId});
        }
    }

    // ---- test helpers ----
    getQuerySnapshot(): PeriodQuery {
        return {
            grain: this.grain.value,
            fromPeriodId: this.fromPeriodId.value,
            toPeriodId: this.toPeriodId.value,
            analysisMode: this.analysisMode.value,
            anchorPeriodId: this.anchorPeriodId.value ?? undefined,
            comparePeriodId: this.comparePeriodId.value ?? undefined,
            horizonPreset: this.horizonPreset.value ?? undefined,
            scenario: this.scenario.value ?? undefined,
            allowedGrains: this.props.allowedGrains ?? ALL_GRAINS,
            allowedModes: this.props.allowedModes ?? ['CUSTOM', 'YTD', 'QTD', 'MTD', 'CAGR'],
        };
    }
}
