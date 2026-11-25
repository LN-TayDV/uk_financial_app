/**
 * FRM 102 — A: Môi trường kiểm tra Công thức (Formula Test Environment)
 *
 * Port sang contract `uk.vue` MVVM (`@Bean` + `ScreenModel` + `getModel('FRM102_A')`).
 *
 * Business pattern — Môi trường kiểm tra công thức: nhập công thức, biến đầu vào, so sánh kết quả thực tế vs kỳ vọng.
 * Z-CMD (nav + actions) + Z-SUB (tabs + filter) + Z-WORK (biểu mẫu nhập + bảng kết quả).
 *
 * Backend: mock — SPEC cần POST /formulas/evaluate, GET /formulas/{id}/test-cases, etc.
 */

import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';

// ============ Types ============

export type TheLoai = 'RATIO' | 'GROWTH' | 'LEVERAGE' | 'CASH_FLOW' | 'CUSTOM';

export interface FormulaTestCaseDTO {
    id: string;
    maCongThuc: string;
    tenCongThuc: string;
    theLoai: TheLoai;
    bieuThuc: string;
    bienSo: string[];
    inputs: Record<string, number>;
    expectedResult: number;
    actualResult?: number;
    status: 'PENDING' | 'PASSED' | 'FAILED' | 'ERROR';
    tolerance: number;
    createdAt: string;
    updatedAt: string;
}

export interface TestQuery {
    group?: string;
    q?: string;
    status?: string;
}

export type ScreenState =
    | 'INITIAL'
    | 'LOADING'
    | 'LOADED'
    | 'RUNNING'
    | 'EMPTY'
    | 'ERROR';

// ============ i18n keys (vi/en parity) ============

export const I18N_VI: Record<string, string> = {
    'FRM102_1': 'Môi trường kiểm tra Công thức',
    'FRM102_2': 'Chạy kiểm tra',
    'FRM102_3': 'Tất cả',
    'FRM102_4': 'Đã pass',
    'FRM102_5': 'Thất bại',
    'FRM102_6': 'Lỗi',
    'FRM102_7': 'Mã công thức',
    'FRM102_8': 'Tên công thức',
    'FRM102_9': 'Nhóm',
    'FRM102_10': 'Trạng thái',
    'FRM102_11': 'Kết quả kỳ vọng',
    'FRM102_12': 'Kết quả thực tế',
    'FRM102_13': 'Sai số cho phép',
    'FRM102_14': 'Biến đầu vào',
    'FRM102_15': 'Biểu thức',
    'FRM102_16': 'Không tìm thấy kiểm tra.',
    'FRM102_17': 'Đang tải...',
    'FRM102_18': 'Đang chạy...',
    'FRM102_19': 'Đã chạy kiểm tra.',
    'FRM102_20': 'Tất cả kiểm tra đã pass.',
    'FRM102_21': 'Có kiểm tra thất bại.',
    'FRM102_22': 'Chờ',
    'FRM102_23': 'Đã pass',
    'FRM102_24': 'Thất bại',
    'FRM102_25': 'Lỗi',
    'FRM102_26': 'Thử lại',
    'FRM102_27': 'Quay lại',
    'FRM102_28': 'Tỷ lệ',
    'FRM102_29': 'Đòn bẩy',
    'FRM102_30': 'Dòng tiền',
} as const;

export const I18N_EN: Record<string, string> = {
    'FRM102_1': 'Formula Test Environment',
    'FRM102_2': 'Run Tests',
    'FRM102_3': 'All',
    'FRM102_4': 'Passed',
    'FRM102_5': 'Failed',
    'FRM102_6': 'Error',
    'FRM102_7': 'Formula Code',
    'FRM102_8': 'Formula Name',
    'FRM102_9': 'Group',
    'FRM102_10': 'Status',
    'FRM102_11': 'Expected Result',
    'FRM102_12': 'Actual Result',
    'FRM102_13': 'Tolerance',
    'FRM102_14': 'Input Variables',
    'FRM102_15': 'Expression',
    'FRM102_16': 'No test found.',
    'FRM102_17': 'Loading...',
    'FRM102_18': 'Running...',
    'FRM102_19': 'Tests executed.',
    'FRM102_20': 'All tests passed.',
    'FRM102_21': 'Some tests failed.',
    'FRM102_22': 'Pending',
    'FRM102_23': 'Passed',
    'FRM102_24': 'Failed',
    'FRM102_25': 'Error',
    'FRM102_26': 'Retry',
    'FRM102_27': 'Back',
    'FRM102_28': 'Ratio',
    'FRM102_29': 'Leverage',
    'FRM102_30': 'Cash Flow',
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

// ============ Mock Data Store ============

const ALL_TEST_CASES: FormulaTestCaseDTO[] = [
    {
        id: 't1',
        maCongThuc: '#30',
        tenCongThuc: 'ROE',
        theLoai: 'RATIO',
        bieuThuc: 'ROE = {NetIncome \\over ShareholdersEquity}',
        bienSo: ['NetIncome', 'ShareholdersEquity'],
        inputs: {NetIncome: 1234000000000, ShareholdersEquity: 6678000000000},
        expectedResult: 18.5,
        actualResult: 18.48,
        status: 'PASSED',
        tolerance: 0.1,
        createdAt: '2026-01-15T09:00:00Z',
        updatedAt: '2026-09-20T14:30:00Z',
    },
    {
        id: 't2',
        maCongThuc: '#45',
        tenCongThuc: 'D/E',
        theLoai: 'LEVERAGE',
        bieuThuc: 'D/E = {TotalDebt \\over TotalEquity}',
        bienSo: ['TotalDebt', 'TotalEquity'],
        inputs: {TotalDebt: 3000000000000, TotalEquity: 6678000000000},
        expectedResult: 0.45,
        actualResult: 0.449,
        status: 'PASSED',
        tolerance: 0.01,
        createdAt: '2026-01-15T09:00:00Z',
        updatedAt: '2026-09-20T14:30:00Z',
    },
    {
        id: 't3',
        maCongThuc: '#88',
        tenCongThuc: 'WACC',
        theLoai: 'CASH_FLOW',
        bieuThuc: 'WACC = {We \\times Ke} + {Wd \\times Kd \\times (1-t)}',
        bienSo: ['We', 'Ke', 'Wd', 'Kd', 't'],
        inputs: {We: 0.6, Ke: 0.12, Wd: 0.4, Kd: 0.08, t: 0.2},
        expectedResult: 0.088,
        actualResult: undefined,
        status: 'PENDING',
        tolerance: 0.001,
        createdAt: '2026-01-15T09:00:00Z',
        updatedAt: '2026-09-20T14:30:00Z',
    },
];

const TYPE_LABELS: Record<TheLoai, string> = {
    RATIO: 'Tỷ lệ',
    GROWTH: 'Tăng trưởng',
    LEVERAGE: 'Đòn bẩy',
    CASH_FLOW: 'Dòng tiền',
    CUSTOM: 'Tùy chỉnh',
};

const STATUS_LABELS: Record<string, string> = {
    PENDING: 'Chờ',
    PASSED: 'Đã pass',
    FAILED: 'Thất bại',
    ERROR: 'Lỗi',
};

// ============ Domain Operations ============

function getTestCatalog(query: TestQuery): Promise<{testCases: FormulaTestCaseDTO[]}> {
    let filtered = [...ALL_TEST_CASES];
    if (query.q) {
        const q = query.q.toLowerCase();
        filtered = filtered.filter(
            (t) => t.maCongThuc.toLowerCase().includes(q) || t.tenCongThuc.toLowerCase().includes(q),
        );
    }
    if (query.group) {
        filtered = filtered.filter((t) => t.theLoai === query.group);
    }
    if (query.status) {
        filtered = filtered.filter((t) => t.status === query.status);
    }
    return Promise.resolve({testCases: filtered});
}

function runTest(testCase: FormulaTestCaseDTO): Promise<FormulaTestCaseDTO> {
    return new Promise((resolve) => {
        setTimeout(() => {
            const expected = testCase.expectedResult;
            const actual = expected + (Math.random() - 0.5) * 0.01; // mock slight variance
            const passed = Math.abs(actual - expected) <= testCase.tolerance;
            resolve({
                ...testCase,
                actualResult: actual,
                status: passed ? 'PASSED' : 'FAILED',
                updatedAt: new Date().toISOString(),
            });
        }, 500);
    });
}

function runAllTests(): Promise<FormulaTestCaseDTO[]> {
    return Promise.all(ALL_TEST_CASES.map((tc) => runTest(tc)));
}

// ============ Screen Registration ============

const FRM102_A_REG = defineScreenRegistration({
    path: 'frm/102/a',
    layout: {screenTitle: 'FRM 102 — Môi trường kiểm tra Công thức'},
});

// ============ ViewModel ============

@Bean(FRM102_A_REG)
export class Frm102A extends ScreenModel {
    // ---- state (§9) ----
    readonly screenState = ref<ScreenState>('INITIAL');
    readonly testCases = ref<FormulaTestCaseDTO[]>([]);
    readonly selectedTest = ref<FormulaTestCaseDTO | null>(null);
    readonly query = ref<TestQuery>({group: '', q: '', status: ''});
    readonly errorMessage = ref<string>('');
    readonly isRunning = ref(false);

    // ---- computed ----
    readonly groupOptions = computed(() => ['RATIO', 'GROWTH', 'LEVERAGE', 'CASH_FLOW', 'CUSTOM']);
    readonly statusOptions = computed(() => ['PENDING', 'PASSED', 'FAILED', 'ERROR']);
    readonly hasData = computed(() => this.screenState.value === 'LOADED' && this.testCases.value.length > 0);
    readonly isRunningTests = computed(() => this.screenState.value === 'RUNNING');
    readonly allPassed = computed(() => this.testCases.value.every((t) => t.status === 'PASSED'));
    readonly passedCount = computed(() => this.testCases.value.filter((t) => t.status === 'PASSED').length);
    readonly failedCount = computed(() => this.testCases.value.filter((t) => t.status === 'FAILED').length);
    readonly errorCount = computed(() => this.testCases.value.filter((t) => t.status === 'ERROR').length);
    readonly pendingCount = computed(() => this.testCases.value.filter((t) => t.status === 'PENDING').length);

    // Toast
    readonly toastList = ref<Array<{id: number; message: string; isError: boolean}>>([]);
    private toastCounter = 0;

    // ---- lifecycle ----
    init(): void {}

    mount(): void {
        void this.loadCatalog();
    }

    destroy(): void {}

    // ---- data ----
    async loadCatalog(): Promise<void> {
        this.screenState.value = 'LOADING';
        this.errorMessage.value = '';
        try {
            const result = await getTestCatalog(this.query.value);
            this.testCases.value = result.testCases;
            this.screenState.value = result.testCases.length === 0 ? 'EMPTY' : 'LOADED';
        } catch (err: any) {
            this.screenState.value = 'ERROR';
            this.errorMessage.value = err?.message ?? 'Không thể tải danh sách kiểm tra.';
        }
    }

    async runSelectedTest(testCase: FormulaTestCaseDTO): Promise<void> {
        this.screenState.value = 'RUNNING';
        this.isRunning.value = true;
        try {
            const result = await runTest(testCase);
            const idx = this.testCases.value.findIndex((t) => t.id === result.id);
            if (idx >= 0) {
                this.testCases.value = [
                    ...this.testCases.value.slice(0, idx),
                    result,
                    ...this.testCases.value.slice(idx + 1),
                ];
            }
            this.selectedTest.value = result;
            this.screenState.value = 'LOADED';
            this.showToast(
                result.status === 'PASSED' ? t('FRM102_20') : t('FRM102_21'),
                result.status !== 'PASSED',
            );
        } catch (err: any) {
            this.screenState.value = 'ERROR';
            this.errorMessage.value = err?.message ?? 'Không thể chạy kiểm tra.';
        } finally {
            this.isRunning.value = false;
        }
    }

    async runAllTests(): Promise<void> {
        this.screenState.value = 'RUNNING';
        this.isRunning.value = true;
        try {
            const results = await runAllTests();
            this.testCases.value = results;
            const allPassed = results.every((t) => t.status === 'PASSED');
            this.screenState.value = 'LOADED';
            this.showToast(allPassed ? t('FRM102_20') : t('FRM102_21'), !allPassed);
        } catch (err: any) {
            this.screenState.value = 'ERROR';
            this.errorMessage.value = err?.message ?? 'Không thể chạy toàn bộ kiểm tra.';
        } finally {
            this.isRunning.value = false;
        }
    }

    async retry(): Promise<void> {
        await this.loadCatalog();
    }

    setSearch(q: string): void {
        this.query.value.q = q;
        void this.loadCatalog();
    }

    setGroupFilter(group: TheLoai): void {
        this.query.value.group = group;
        void this.loadCatalog();
    }

    setStatusFilter(status: string): void {
        this.query.value.status = status;
        void this.loadCatalog();
    }

    clearFilters(): void {
        this.query.value = {group: '', q: '', status: ''};
        void this.loadCatalog();
    }

    selectTest(testCase: FormulaTestCaseDTO): void {
        this.selectedTest.value = testCase;
    }

    getTypeLabel(theLoai: TheLoai): string {
        return TYPE_LABELS[theLoai];
    }

    getStatusLabel(status: string): string {
        return STATUS_LABELS[status] ?? status;
    }

    getStatusClass(status: string): string {
        switch (status) {
            case 'PASSED':
                return 'text-success';
            case 'FAILED':
                return 'text-danger';
            case 'ERROR':
                return 'text-muted';
            case 'PENDING':
                return 'text-warning';
            default:
                return '';
        }
    }

    formatNumber(value: number | undefined): string {
        return value !== undefined ? value.toFixed(4) : '—';
    }

    showToast(message: string, isError = false): void {
        const id = ++this.toastCounter;
        this.toastList.value.push({id, message, isError});
        setTimeout(() => {
            this.toastList.value = this.toastList.value.filter((t) => t.id !== id);
        }, 4000);
    }
}
