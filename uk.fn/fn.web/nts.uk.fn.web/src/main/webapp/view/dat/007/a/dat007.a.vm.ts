/**
 * DAT 007 — A: Historical Data Explorer (truy vấn dữ liệu lịch sử)
 *
 * Port từ `.claude/screens/prototype/src/views/dat/007/a/dat007.vm.ts` sang
 * contract `uk.vue` MVVM (`@Bean` + `ScreenModel` + `getModel('DAT007_A')`).
 *
 * Explorer read-only trên nền dữ liệu DAT: registry nguồn/dataset, lịch sử
 * ingest, chất lượng & độ phủ, và truy vấn observation có provenance.
 *
 * Backend: fixture trích từ SoT (`dat007.a.fixture.ts`) — BE chưa có
 *   `/data/explorer/*` (GAP-DAT007-01).
 *
 * Business rule (SPEC §"nguyên tắc bất di bất dịch" + §5):
 *   - BR-DAT007-001 — mọi số liệu phải truy xuất được về workbook → sheet → cell.
 *   - BR-DAT007-002 — nhãn phân loại luôn hiển thị cạnh giá trị.
 *   - BR-DAT007-003 — dataset BLOCKED không cho mở chi tiết.
 *   - BR-DAT007-004 — lọc không khớp dòng nào → EMPTY, không phải ERROR.
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';

import {
    classificationClass,
    classificationLabel,
    filterObservations,
    FOUNDATION,
    layerClass,
} from './dat007.a.fixture';
import type {DatFoundation, HistoricalObservation} from './dat007.a.types';

// ============ Types ============

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'ERROR';

/** Hai cách trình bày cùng một nền dữ liệu. */
export type ViewMode = 'matrix' | 'time-series';

/** `nts-combo-box` — `Record<string, string | number | boolean | null>[]`. */
export type SelectOption = Record<string, string | number | boolean | null>;

// ============ Constants ============

export const DAT007_MSG = {
    title: 'DAT007A_1',
    all: 'DAT007A_2',
    layer: 'DAT007A_3',
    sourceDataset: 'DAT007A_4',
    ingestAction: 'DAT007A_5',
    error: 'DAT007A_6',
    provenance: 'DAT007A_7',
    workbook: 'DAT007A_8',
    sheet: 'DAT007A_9',
    cell: 'DAT007A_10',
    classification: 'DAT007A_11',
    obsGroup: 'DAT007A_12',
    status: 'DAT007A_13',
    obsCount: 'DAT007A_14',
    periodsCovered: 'DAT007A_15',
    qualityRule: 'DAT007A_16',
    severity: 'DAT007A_17',
    openObservations: 'DAT007A_18',
    mock: 'DAT007A_19',
    ingested: 'DAT007A_20',
    notIngested: 'DAT007A_21',
    timeSeries: 'DAT007A_22',
    metric: 'DAT007A_23',
    matrix: 'DAT007A_24',
    entity: 'DAT007A_25',
    period: 'DAT007A_26',
    registry: 'DAT007A_27',
    ingestionHistory: 'DAT007A_28',
    qualityCoverage: 'DAT007A_29',
    observationList: 'DAT007A_30',
} as const;

/** Số observation tối đa hiển thị trong một lần render ma trận. */
export const MATRIX_ROW_LIMIT = 50;

/** Tổng số observation trong nền dữ liệu — dùng cho KPI và test. */
export const OBSERVATION_TOTAL = FOUNDATION.observations.length;

const DAT007_REG = defineScreenRegistration({
    path: 'dat/007/a',
    layout: {screenTitle: 'DAT 007'},
});

// ============ ViewModel ============

@Bean(DAT007_REG)
export class Dat007A extends ScreenModel {
    // ---- state ----
    readonly state = ref<ScreenState>('INITIAL');
    readonly activeView = ref<ViewMode>('matrix');
    readonly metricFilter = ref('');
    readonly entityFilter = ref('');
    readonly periodFilter = ref('');
    readonly errorMessage = ref<string | null>(null);

    /** Nền dữ liệu — nạp một lần (fixture, không đổi). */
    readonly foundation = ref<DatFoundation>(FOUNDATION);

    // ---- options ----
    /** Danh sách metric phân biệt, lấy từ dữ liệu thật (SPEC §5). */
    readonly metricOptions = computed<SelectOption[]>(() => {
        const ids = [...new Set(this.foundation.value.metrics.map((m) => m.metricId))].sort();
        return [
            {text: DAT007_MSG.all, value: ''},
            ...ids.map((id) => {
                const metric = this.foundation.value.metrics.find((m) => m.metricId === id);
                return {text: metric ? `${id} — ${metric.canonicalName}` : id, value: id};
            }),
        ];
    });

    /** Entity phân biệt từ observation thật (geographicScope + industryScope). */
    readonly entityOptions = computed<SelectOption[]>(() => {
        const seen = new Set<string>();
        for (const obs of this.foundation.value.observations) {
            if (obs.geographicScope) {
                seen.add(obs.geographicScope);
            }
            if (obs.industryScope && obs.industryScope !== 'ALL') {
                seen.add(obs.industryScope);
            }
        }
        const list = [...seen].sort();
        return [{text: DAT007_MSG.all, value: ''}, ...list.map((e) => ({text: e, value: e}))];
    });

    readonly periodOptions = computed<SelectOption[]>(() => {
        const list = [...new Set(this.foundation.value.observations.map((o) => o.period))].sort();
        return [{text: DAT007_MSG.all, value: ''}, ...list.map((p) => ({text: p, value: p}))];
    });

    // ---- computed: flags ----
    readonly isLoading = computed(() => this.state.value === 'LOADING');
    readonly isError = computed(() => this.state.value === 'ERROR');
    readonly isMatrix = computed(() => this.activeView.value === 'matrix');
    readonly isTimeSeries = computed(() => this.activeView.value === 'time-series');

    // ---- computed: dữ liệu ----
    readonly observations = computed<HistoricalObservation[]>(() =>
        filterObservations({
            metricId: this.metricFilter.value || undefined,
            entity: this.entityFilter.value || undefined,
            period: this.periodFilter.value || undefined,
        }),
    );

    /** Ma trận chỉ render tối đa `MATRIX_ROW_LIMIT` dòng (SPEC §4.3). */
    readonly visibleObservations = computed(() => this.observations.value.slice(0, MATRIX_ROW_LIMIT));

    readonly observationCount = computed(() => this.observations.value.length);

    readonly totalObservations = computed(() => this.foundation.value.observations.length);

    readonly sourceRegistry = computed(() => this.foundation.value.sources);

    readonly ingestedDatasets = computed(() => this.foundation.value.datasets.filter((d) => d.ingested));

    readonly ingestionLog = computed(() => this.foundation.value.ingestion);

    readonly qualityRules = computed(() => this.foundation.value.quality);

    readonly coveragePoints = computed(() => this.foundation.value.coverage);

    readonly failedQualityCount = computed(() => this.foundation.value.quality.filter((q) => !q.pass).length);

    /** `x/y dataset đã ingest` — SPEC §4.3 KPI. */
    readonly registryStatus = computed(() => {
        const datasets = this.foundation.value.datasets;
        const ingested = datasets.filter((d) => d.ingested).length;
        return `${ingested}/${datasets.length}`;
    });

    readonly certClass = computed(() =>
        this.failedQualityCount.value === 0 ? 'cert--certified' : 'cert--draft',
    );

    /**
     * Chuỗi thời gian: trung bình theo kỳ trên tập observation đang lọc
     * (SPEC §5.1). Khi bộ lọc không khớp dòng nào → mảng rỗng (EMPTY, không ERROR).
     */
    readonly seriesByPeriod = computed<Array<{period: string; value: number; count: number}>>(() => {
        const byPeriod = new Map<string, number[]>();
        for (const obs of this.observations.value) {
            const list = byPeriod.get(obs.period) ?? [];
            list.push(obs.value);
            byPeriod.set(obs.period, list);
        }

        return [...byPeriod.entries()]
            .sort((a, b) => a[0].localeCompare(b[0]))
            .map(([period, values]) => ({
                period,
                value: values.reduce((sum, v) => sum + v, 0) / values.length,
                count: values.length,
            }));
    });

    readonly isEmpty = computed(() => !this.isLoading.value && !this.isError.value && this.observationCount.value === 0);

    // ---- lifecycle ----
    init(): void {}

    mount(): void {
        void this.loadData();
    }

    destroy(): void {}

    // ---- data ----
    async loadData(): Promise<void> {
        this.state.value = 'LOADING';
        this.errorMessage.value = null;

        try {
            this.foundation.value = await this.fetchFoundation();
            this.state.value = 'LOADED';
        } catch {
            this.state.value = 'ERROR';
            this.errorMessage.value = DAT007_MSG.error;
        }
    }

    async onRetry(): Promise<void> {
        await this.loadData();
    }

    async onMetricChange(raw: unknown): Promise<void> {
        this.metricFilter.value = typeof raw === 'string' ? raw : '';
    }

    async onEntityChange(raw: unknown): Promise<void> {
        this.entityFilter.value = typeof raw === 'string' ? raw : '';
    }

    async onPeriodChange(raw: unknown): Promise<void> {
        this.periodFilter.value = typeof raw === 'string' ? raw : '';
    }

    // ---- actions ----
    setView(mode: ViewMode): void {
        this.activeView.value = mode;
    }

    /** SPEC §6 — đặt lại toàn bộ filter. */
    onResetFilters(): void {
        this.metricFilter.value = '';
        this.entityFilter.value = '';
        this.periodFilter.value = '';
    }

    /** SPEC §6 — mở observation: set metric + sang view thời gian. */
    openObservations(metricId: string): void {
        this.metricFilter.value = metricId;
        this.activeView.value = 'time-series';
    }

    /** BR-DAT007-003 — dataset BLOCKED không cho mở chi tiết. */
    canOpenDataset(datasetId: string): boolean {
        return this.foundation.value.datasets.some((d) => d.datasetId === datasetId && d.status === 'QUERYABLE');
    }

    // ---- helpers ----
    /** BR-DAT007-002 — nhãn phân loại (luôn hiển thị cạnh giá trị). */
    classificationLabelOf(value: Parameters<typeof classificationLabel>[0]): string {
        return classificationLabel(value);
    }

    classificationClassOf(value: Parameters<typeof classificationClass>[0]): string {
        return classificationClass(value);
    }

    layerClassOf(value: Parameters<typeof layerClass>[0]): string {
        return layerClass(value);
    }

    /** BR-DAT007-001 — chuỗi truy xuất đầy đủ để kiểm chứng. */
    provenanceLabel(obs: HistoricalObservation): string {
        return obs.provenanceChain.join(' → ');
    }

    /** Định dạng observation: `PERCENT`/`RATIO` giữ 4 chữ số, còn lại locale VN. */
    formatValue(obs: HistoricalObservation): string {
        return obs.unit === 'PERCENT' || obs.unit === 'RATIO'
            ? obs.value.toFixed(4)
            : obs.value.toLocaleString('vi-VN');
    }

    /** Điều hướng nội bộ — thay bằng router khi có shell thật. */
    private navigate(target: string): void {
        this.lastNavigation = target;
    }

    /** đích điều hướng gần nhất — phục vụ test. */
    lastNavigation: string | null = null;

    /**
     * Mock — prototype `buildDatFoundation()`.
     * TODO(BE): thay bằng `GET /data/explorer/foundation` (GAP-DAT007-01).
     */
    private async fetchFoundation(): Promise<DatFoundation> {
        await new Promise((resolve) => setTimeout(resolve, 300));
        return FOUNDATION;
    }
}