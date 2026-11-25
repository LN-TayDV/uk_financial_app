/**
 * TSX 001 — C: Xuất dữ liệu (Data export)
 *
 * Child của TSX-001a. Tạo job xuất chuỗi chỉ tiêu theo kỳ ra CSV (bản cục bộ).
 *
 * ⚠ DOMAIN_GAP-TSX-04: backend không sinh file — chỉ echo job. Tệp được tạo client-side từ Blob.
 * localStorage khoá `finora.tsx.exportHistory` (tối đa 20 bản ghi).
 *
 * Contract (5 song song): GET /api/v1/sys/period + POST /api/v1/insight/{dupont,roic,zscore}
 * Job: POST /api/v1/jobs/enqueue → GET /api/v1/jobs/{job_id} (poll 1500 ms).
 *
 * Damodaran BC-3 (Time Spine) · BC-5 (Performance KPIs) — §12.
 */

import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';

// ============ Types (SPEC §7) ============

export interface DupontPoint {
    periodId: string;
    missing: boolean;
    profitMargin: number | null;
    assetTurnover: number | null;
    equityMultiplier: number | null;
    roe: number | null;
    certStatus: string;
}

export interface RoicPoint {
    periodId: string;
    missing: boolean;
    nopat: number | null;
    investedCapital: number | null;
    roicPct: number | null;
    spreadPct: number | null;
    eva: number | null;
    waccPct: number | null;
    certStatus: string;
}

export interface ZScorePoint {
    periodId: string;
    missing: boolean;
    x1: number | null;
    x2: number | null;
    x3: number | null;
    x4: number | null;
    x5: number | null;
    z: number | null;
    vung: string | null;
    certStatus: string;
}

export interface InsightPeriodStatus {
    periodId: string;
    readiness: string;
    certStatus: string;
    dupontReady: boolean;
    certifiedBy: string | null;
    certifiedAt: string | null;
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

export interface JobDto {
    id: string;
    jobType: string;
    status: 'QUEUED' | 'RUNNING' | 'DONE' | 'FAILED';
    payload: Record<string, unknown>;
    result: Record<string, unknown>;
    error: string | null;
    createdAt: string | null;
    updatedAt: string | null;
    taskId: string;
    state: string;
    progress: number;
}

export interface EnqueueJobRequest {
    jobType: string;
    payload: {
        format: string;
        metricCodes: string[];
        from: string;
        to: string;
    };
}

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'SAVING' | 'SAVED' | 'ERROR';

export const EXPORT_COLUMNS: Array<{code: string; label: string; checked: boolean}> = [
    {code: 'roe', label: 'ROE (%)', checked: true},
    {code: 'roic', label: 'ROIC (%)', checked: true},
    {code: 'spread', label: 'Spread ROIC−WACC (%)', checked: true},
    {code: 'eva', label: 'EVA (VND)', checked: false},
    {code: 'zscore', label: 'Altman Z″', checked: false},
];

// ============ i18n keys (vi/en parity, SPEC §13) ============

export const I18N_VI: Record<string, string> = {
    'TSX001C_TITLE': 'Xuất dữ liệu',
    'TSX001C_SUBTITLE': 'Tạo job xuất chuỗi chỉ tiêu theo kỳ và tải về bản cục bộ',
    'TSX001C_ACTION_BACK': '← Quay lại Workspace đa kỳ',
    'TSX001C_SECTION_CONFIG': 'Cấu hình xuất',
    'TSX001C_SECTION_JOB': 'Trạng thái job',
    'TSX001C_SECTION_HISTORY': 'Lịch sử xuất',
    'TSX001C_LABEL_FORMAT': 'Định dạng tệp',
    'TSX001C_LABEL_COLUMNS': 'Cột dữ liệu',
    'TSX001C_LABEL_FROM': 'Từ kỳ',
    'TSX001C_LABEL_TO': 'Đến kỳ',
    'TSX001C_LABEL_JOB_ID': 'Mã job',
    'TSX001C_LABEL_JOB_STATUS': 'Trạng thái',
    'TSX001C_LABEL_JOB_PROGRESS': 'Tiến độ',
    'TSX001C_LABEL_JOB_CREATED': 'Tạo lúc',
    'TSX001C_FORMAT_CSV': 'CSV',
    'TSX001C_JOB_QUEUED': 'Đang chờ',
    'TSX001C_JOB_RUNNING': 'Đang chạy',
    'TSX001C_JOB_DONE': 'Hoàn tất',
    'TSX001C_JOB_FAILED': 'Thất bại',
    'TSX001C_LOADING': 'Đang tải dữ liệu nguồn…',
    'TSX001C_ERROR': 'Không tải được dữ liệu nguồn',
    'TSX001C_ERROR_COLUMNS': 'Chọn ít nhất một cột dữ liệu.',
    'TSX001C_ERROR_RANGE': 'Dải kỳ không hợp lệ — kỳ bắt đầu phải trước kỳ kết thúc.',
    'TSX001C_ERROR_FORMAT': 'Định dạng tệp không hợp lệ.',
    'TSX001C_SAVED': 'Đã tạo job xuất',
    'TSX001C_JOB_POLLING': 'Đang theo dõi job…',
    'TSX001C_JOB_FAILED_MSG': 'Job thất bại — {error}',
    'TSX001C_NO_HISTORY': 'Chưa có job xuất nào trên máy này.',
    'TSX001C_NO_VALUE': '—',
    'TSX001C_RETRY': 'Thử lại',
    'TSX001C_ACTION_CREATE': 'Tạo job xuất',
    'TSX001C_ACTION_DOWNLOAD': 'Tải xuống (bản cục bộ)',
    'TSX001C_ACTION_DOWNLOAD_DISABLED': 'Chỉ tải được khi job DONE và có dữ liệu.',
    'TSX001C_ACTION_DETAIL': 'Mở chi tiết chỉ tiêu',
    'TSX001C_TABLE_JOB_ID': 'Mã job',
    'TSX001C_TABLE_STATUS': 'Trạng thái',
    'TSX001C_TABLE_RANGE': 'Khoảng kỳ',
    'TSX001C_TABLE_CREATED': 'Tạo lúc',
    'TSX001C_WARN_NO_SERIES': 'Backend chưa sinh tệp — tệp được tạo từ dữ liệu đang có trên máy này.',
} as const;

export const I18N_EN: Record<string, string> = {
    'TSX001C_TITLE': 'Data Export',
    'TSX001C_SUBTITLE': 'Create export job for metric series and download local copy',
    'TSX001C_ACTION_BACK': '← Back to Multi-period Workspace',
    'TSX001C_SECTION_CONFIG': 'Export Configuration',
    'TSX001C_SECTION_JOB': 'Job Status',
    'TSX001C_SECTION_HISTORY': 'Export History',
    'TSX001C_LABEL_FORMAT': 'File Format',
    'TSX001C_LABEL_COLUMNS': 'Data Columns',
    'TSX001C_LABEL_FROM': 'From Period',
    'TSX001C_LABEL_TO': 'To Period',
    'TSX001C_LABEL_JOB_ID': 'Job ID',
    'TSX001C_LABEL_JOB_STATUS': 'Status',
    'TSX001C_LABEL_JOB_PROGRESS': 'Progress',
    'TSX001C_LABEL_JOB_CREATED': 'Created At',
    'TSX001C_FORMAT_CSV': 'CSV',
    'TSX001C_JOB_QUEUED': 'Queued',
    'TSX001C_JOB_RUNNING': 'Running',
    'TSX001C_JOB_DONE': 'Done',
    'TSX001C_JOB_FAILED': 'Failed',
    'TSX001C_LOADING': 'Loading source data…',
    'TSX001C_ERROR': 'Cannot load source data',
    'TSX001C_ERROR_COLUMNS': 'Select at least one data column.',
    'TSX001C_ERROR_RANGE': 'Invalid period range — from must be before to.',
    'TSX001C_ERROR_FORMAT': 'Invalid file format.',
    'TSX001C_SAVED': 'Export job created',
    'TSX001C_JOB_POLLING': 'Polling job…',
    'TSX001C_JOB_FAILED_MSG': 'Job failed — {error}',
    'TSX001C_NO_HISTORY': 'No export jobs on this machine yet.',
    'TSX001C_NO_VALUE': '—',
    'TSX001C_RETRY': 'Retry',
    'TSX001C_ACTION_CREATE': 'Create Export Job',
    'TSX001C_ACTION_DOWNLOAD': 'Download (local copy)',
    'TSX001C_ACTION_DOWNLOAD_DISABLED': 'Download only when job is DONE and has data.',
    'TSX001C_ACTION_DETAIL': 'Open Metric Detail',
    'TSX001C_TABLE_JOB_ID': 'Job ID',
    'TSX001C_TABLE_STATUS': 'Status',
    'TSX001C_TABLE_RANGE': 'Period Range',
    'TSX001C_TABLE_CREATED': 'Created At',
    'TSX001C_WARN_NO_SERIES': 'Backend does not generate files — file created from data on this machine.',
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

const PERIODS: string[] = ['2024-Q4', '2025-Q1', '2025-Q2', '2025-Q3', '2025-Q4', '2026-Q1', '2026-Q2'];

const DUPONT_POINTS: DupontPoint[] = PERIODS.map((p, i) => ({
    periodId: p,
    missing: p === '2026-Q1',
    profitMargin: i % 2 === 0 ? 0.1067 + i * 0.001 : null,
    assetTurnover: i % 2 === 0 ? 0.85 + i * 0.01 : null,
    equityMultiplier: i % 2 === 0 ? 1.8 + i * 0.02 : null,
    roe: i % 2 === 0 ? 0.185 - i * 0.01 : null,
    certStatus: i === PERIODS.length - 1 ? 'Đã chốt' : 'Nháp',
}));

const ROIC_POINTS: RoicPoint[] = PERIODS.map((p, i) => ({
    periodId: p,
    missing: p === '2026-Q1',
    nopat: i % 2 === 0 ? 1_200_000_000 + i * 100_000_000 : null,
    investedCapital: i % 2 === 0 ? 8_000_000_000 + i * 200_000_000 : null,
    roicPct: i % 2 === 0 ? 14.27 - i * 0.5 : null,
    spreadPct: i % 2 === 0 ? 3.12 - i * 0.3 : null,
    eva: i % 2 === 0 ? 250_000_000 - i * 20_000_000 : null,
    waccPct: i % 2 === 0 ? 11.15 + i * 0.2 : null,
    certStatus: i === PERIODS.length - 1 ? 'Đã chốt' : 'Nháp',
}));

const ZSCORE_POINTS: ZScorePoint[] = PERIODS.map((p, i) => ({
    periodId: p,
    missing: p === '2026-Q1',
    x1: i % 2 === 0 ? 1.5 : null,
    x2: i % 2 === 0 ? 0.8 : null,
    x3: i % 2 === 0 ? 2.1 : null,
    x4: i % 2 === 0 ? 0.9 : null,
    x5: i % 2 === 0 ? 1.2 : null,
    z: i % 2 === 0 ? 2.33 - i * 0.05 : null,
    vung: i % 2 === 0 ? 'An toàn' : null,
    certStatus: i === PERIODS.length - 1 ? 'Đã chốt' : 'Nháp',
}));

const PERIOD_SPINE: PeriodSpine = {
    periodId: '2026-Q2',
    periodLabel: 'Q2-2026',
    asOf: '2026-06-30',
    grain: 'Q',
    compareSpan: 'qoq',
    dataStatus: 'OK',
    availablePeriods: PERIODS,
};

const INSIGHT_PERIODS: InsightPeriodStatus[] = PERIODS.map((p) => ({
    periodId: p,
    readiness: p === '2026-Q1' ? 'Thiếu' : 'Đủ',
    certStatus: p === '2026-Q2' ? 'Đã chốt' : 'Nháp',
    dupontReady: p !== '2026-Q1',
    certifiedBy: p === '2026-Q2' ? 'Nguyen Van A' : null,
    certifiedAt: p === '2026-Q2' ? '2026-06-30T14:23:00Z' : null,
}));

const MOCK_JOB: JobDto = {
    id: 'job-tsx-export-0001',
    jobType: 'tsx.export',
    status: 'DONE',
    payload: {},
    result: {},
    error: null,
    createdAt: '2026-07-15T10:00:00+07:00',
    updatedAt: '2026-07-15T10:00:05+07:00',
    taskId: 'task-tsx-export-0001',
    state: 'completed',
    progress: 100,
};

// ============ Domain Operations ============

function getPeriodSpine(): Promise<PeriodSpine> {
    return Promise.resolve(PERIOD_SPINE);
}

function getInsightPeriods(): Promise<InsightPeriodStatus[]> {
    return Promise.resolve(INSIGHT_PERIODS);
}

function getDupontRange(): Promise<DupontPoint[]> {
    return Promise.resolve([...DUPONT_POINTS]);
}

function getRoicRange(): Promise<RoicPoint[]> {
    return Promise.resolve([...ROIC_POINTS]);
}

function getZScoreRange(): Promise<ZScorePoint[]> {
    return Promise.resolve([...ZSCORE_POINTS]);
}

function enqueueJob(request: EnqueueJobRequest): Promise<JobDto> {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({...MOCK_JOB, payload: request.payload, status: 'DONE', progress: 100});
        }, 800);
    });
}

function getJob(jobId: string): Promise<JobDto> {
    return Promise.resolve({...MOCK_JOB, id: jobId});
}

// localStorage helpers (GAP-04)
const LS_KEY = 'finora.tsx.exportHistory';

function loadHistory(): Array<{id: string; status: string; range: string; createdAt: string}> {
    try {
        const raw = localStorage.getItem(LS_KEY);
        if (!raw) return [];
        return JSON.parse(raw);
    } catch {
        return [];
    }
}

function saveHistory(entry: {id: string; status: string; range: string; createdAt: string}): void {
    try {
        const history = loadHistory();
        history.unshift(entry);
        if (history.length > 20) history.pop();
        localStorage.setItem(LS_KEY, JSON.stringify(history));
    } catch {
        // silent — private mode / policy
    }
}

// ============ Screen Registration ============

const TSX001_C_REG = defineScreenRegistration({
    path: 'tsx/001/c',
    layout: {screenTitle: 'TSX 001 — Xuất dữ liệu'},
});

// ============ ViewModel ============

@Bean(TSX001_C_REG)
export class Tsx001C extends ScreenModel {
    // ---- state (§9) ----
    readonly screenState = ref<ScreenState>('INITIAL');
    readonly errorMessage = ref<string>('');
    readonly periodSpine = ref<PeriodSpine | null>(null);
    readonly insightPeriods = ref<InsightPeriodStatus[]>([]);
    readonly dupontPoints = ref<DupontPoint[]>([]);
    readonly roicPoints = ref<RoicPoint[]>([]);
    readonly zScorePoints = ref<ZScorePoint[]>([]);

    // form
    readonly format = ref<string>('csv');
    readonly selectedColumns = ref<string[]>(['roe', 'roic', 'spread']);
    readonly fromPeriod = ref<string>('2025-Q1');
    readonly toPeriod = ref<string>('2026-Q2');

    // job
    readonly job = ref<JobDto | null>(null);
    readonly isPolling = ref<boolean>(false);
    private pollTimer: number | null = null;

    // computed
    readonly canCreate = computed(() => {
        if (this.screenState.value !== 'LOADED' && this.screenState.value !== 'SAVED') return false;
        if (this.selectedColumns.value.length === 0) return false;
        if (this.fromPeriod.value > this.toPeriod.value) return false;
        if (this.format.value !== 'csv') return false;
        return true;
    });

    readonly exportDataAvailable = computed(() => {
        return this.dupontPoints.value.length > 0 || this.roicPoints.value.length > 0 || this.zScorePoints.value.length > 0;
    });

    readonly jobStatusLabel = computed(() => {
        const map: Record<string, string> = {
            QUEUED: t('TSX001C_JOB_QUEUED'),
            RUNNING: t('TSX001C_JOB_RUNNING'),
            DONE: t('TSX001C_JOB_DONE'),
            FAILED: t('TSX001C_JOB_FAILED'),
        };
        return map[this.job.value?.status ?? ''] ?? t('TSX001C_NO_VALUE');
    });

    // history from localStorage
    readonly history = ref<Array<{id: string; status: string; range: string; createdAt: string}>>(
        loadHistory()
    );

    // Toast
    readonly toastList = ref<Array<{id: number; message: string; isError: boolean}>>([]);
    private toastCounter = 0;

    // ---- lifecycle ----
    init(): void {}

    mount(): void {
        void this.loadData();
    }

    destroy(): void {
        this.stopPolling();
    }

    // ---- data ----
    async loadData(): Promise<void> {
        this.screenState.value = 'LOADING';
        this.errorMessage.value = '';
        try {
            const [spine, periods, dupont, roic, zscore] = await Promise.all([
                getPeriodSpine(),
                getInsightPeriods(),
                getDupontRange(),
                getRoicRange(),
                getZScoreRange(),
            ]);
            this.periodSpine.value = spine;
            this.insightPeriods.value = periods;
            this.dupontPoints.value = dupont;
            this.roicPoints.value = roic;
            this.zScorePoints.value = zscore;
            this.screenState.value = 'LOADED';
        } catch (err: any) {
            this.screenState.value = 'ERROR';
            this.errorMessage.value = err?.message ?? t('TSX001C_ERROR');
        }
    }

    async retry(): Promise<void> {
        await this.loadData();
    }

    setFormat(value: string): void {
        this.format.value = value;
    }

    toggleColumn(code: string): void {
        const idx = this.selectedColumns.value.indexOf(code);
        if (idx >= 0) {
            this.selectedColumns.value = this.selectedColumns.value.filter((c) => c !== code);
        } else {
            this.selectedColumns.value = [...this.selectedColumns.value, code];
        }
    }

    setRange(from: string, to: string): void {
        this.fromPeriod.value = from;
        this.toPeriod.value = to;
    }

    async createJob(): Promise<void> {
        if (!this.canCreate.value) return;

        this.screenState.value = 'SAVING';
        try {
            const request: EnqueueJobRequest = {
                jobType: 'tsx.export',
                payload: {
                    format: this.format.value,
                    metricCodes: this.selectedColumns.value,
                    from: this.fromPeriod.value,
                    to: this.toPeriod.value,
                },
            };
            const job = await enqueueJob(request);
            this.job.value = job;
            this.screenState.value = 'SAVED';
            saveHistory({
                id: job.id,
                status: job.status,
                range: `${this.fromPeriod.value} → ${this.toPeriod.value}`,
                createdAt: job.createdAt ?? '',
            });
            this.history.value = loadHistory();
            this.startPolling(job.id);
        } catch (err: any) {
            this.screenState.value = 'ERROR';
            this.errorMessage.value = err?.message ?? t('TSX001C_ERROR');
        }
    }

    private startPolling(jobId: string): void {
        this.isPolling.value = true;
        this.pollTimer = window.setInterval(async () => {
            try {
                const job = await getJob(jobId);
                this.job.value = job;
                if (job.status === 'DONE' || job.status === 'FAILED') {
                    this.stopPolling();
                    if (job.status === 'FAILED' && job.error) {
                        void this.showToast(formatTemplate(t('TSX001C_JOB_FAILED_MSG'), {error: job.error}), true);
                    }
                }
            } catch {
                // ignore poll errors, keep polling
            }
        }, 1500);
    }

    private stopPolling(): void {
        this.isPolling.value = false;
        if (this.pollTimer !== null) {
            window.clearInterval(this.pollTimer);
            this.pollTimer = null;
        }
    }

    downloadCsv(): void {
        if (this.job.value?.status !== 'DONE' || !this.exportDataAvailable.value) return;

        const lines: string[] = [];
        lines.push('Period,Metric,Value,CertStatus');

        const rows: Array<{period: string; code: string; value: string; cert: string}> = [];

        for (const p of this.visiblePeriods) {
            for (const code of this.selectedColumns.value) {
                let value: number | null = null;
                let cert = '';
                if (code === 'roe') {
                    const pt = this.dupontPoints.value.find((d) => d.periodId === p);
                    value = pt?.roe ?? null;
                    cert = pt?.certStatus ?? '';
                } else if (code === 'roic') {
                    const pt = this.roicPoints.value.find((d) => d.periodId === p);
                    value = pt?.roicPct ?? null;
                    cert = pt?.certStatus ?? '';
                } else if (code === 'spread') {
                    const pt = this.roicPoints.value.find((d) => d.periodId === p);
                    value = pt?.spreadPct ?? null;
                    cert = pt?.certStatus ?? '';
                } else if (code === 'eva') {
                    const pt = this.roicPoints.value.find((d) => d.periodId === p);
                    value = pt?.eva ?? null;
                    cert = pt?.certStatus ?? '';
                } else if (code === 'zscore') {
                    const pt = this.zScorePoints.value.find((d) => d.periodId === p);
                    value = pt?.z ?? null;
                    cert = pt?.certStatus ?? '';
                }
                rows.push({period: p, code, value: value === null ? '' : String(value), cert});
            }
        }

        for (const row of rows) {
            lines.push(`${row.period},${row.code},${row.value},${row.cert}`);
        }

        const csvContent = lines.join('\n');
        const blob = new Blob([csvContent], {type: 'text/csv;charset=utf-8'});
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `tsx-export-${this.fromPeriod.value}-to-${this.toPeriod.value}.csv`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        void this.showToast(t('TSX001C_ACTION_DOWNLOAD'), false);
    }

    get visiblePeriods(): string[] {
        return this.periodSpine.value?.availablePeriods ?? PERIODS;
    }

    formatVnd(value: number | null): string {
        if (value === null) return t('TSX001C_NO_VALUE');
        return new Intl.NumberFormat('vi-VN', {style: 'currency', currency: 'VND', maximumFractionDigits: 0}).format(value);
    }

    showToast(message: string, isError = false): void {
        const id = ++this.toastCounter;
        this.toastList.value.push({id, message, isError});
        setTimeout(() => {
            this.toastList.value = this.toastList.value.filter((t) => t.id !== id);
        }, 4000);
    }
}
