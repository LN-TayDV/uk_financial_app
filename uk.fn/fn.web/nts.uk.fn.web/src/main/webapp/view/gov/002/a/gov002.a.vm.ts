/**
 * GOV 002 — A: Trạng thái Hợp nhất (Consolidation Status)
 *
 * Child screen của GOV-001a. Hiển thị trạng thái hợp nhất BCTC theo từng đơn vị.
 * Pattern: SDL-A (Master List).
 *
 * Contract: GET /api/governance/consolidation/status?periodId=
 *
 * Bounded Context: Consolidation Governance.
 */

import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';

// ============ Types (SPEC §7) ============

export interface ConsolidationStatusItemDTO {
    unitId: string;
    unitCode: string;
    unitName: string;
    period: string;
    status: 'DONE' | 'PROCESSING' | 'PENDING';
    progress: number; // 0-100
    lastUpdated: string;
}

export interface ConsolidationStatusDTO {
    periodId: string;
    items: ConsolidationStatusItemDTO[];
    summary: {
        total: number;
        done: number;
        processing: number;
        pending: number;
    };
    lastUpdated: string;
}

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'EXPORTING' | 'ERROR';

export interface ConsolidationQuery {
    periodId: string;
    unitId?: string;
    status?: 'DONE' | 'PROCESSING' | 'PENDING';
}

// ============ i18n keys (vi/en parity, SPEC §13) ============

export const I18N_VI: Record<string, string> = {
    'GOV002_1': 'Trạng thái Hợp nhất',
    'GOV002_2': 'Làm mới',
    'GOV002_3': 'Xuất Excel',
    'GOV002_4': 'Quay lại',
    'GOV002_5': 'Đơn vị',
    'GOV002_6': 'Mã',
    'GOV002_7': 'Kỳ',
    'GOV002_8': 'Trạng thái',
    'GOV002_9': 'Tiến độ',
    'GOV002_10': 'Cập nhật cuối',
    'GOV002_11': 'Hoàn thành',
    'GOV002_12': 'Đang xử lý',
    'GOV002_13': 'Đang chờ',
    'GOV002_14': 'Tiến độ',
    'GOV002_15': 'Cập nhật',
    'GOV002_16': 'Không có dữ liệu',
    'GOV002_17': 'Đang tải...',
    'GOV002_18': 'Lỗi tải dữ liệu',
    'GOV002_19': 'Thử lại',
    'GOV002_20': 'Hợp nhất BCTC',
    'GOV002_21': 'Đơn vị',
    'GOV002_22': 'Trạng thái hợp nhất',
} as const;

export const I18N_EN: Record<string, string> = {
    'GOV002_1': 'Consolidation Status',
    'GOV002_2': 'Refresh',
    'GOV002_3': 'Export Excel',
    'GOV002_4': 'Back',
    'GOV002_5': 'Unit',
    'GOV002_6': 'Code',
    'GOV002_7': 'Period',
    'GOV002_8': 'Status',
    'GOV002_9': 'Progress',
    'GOV002_10': 'Last Updated',
    'GOV002_11': 'Done',
    'GOV002_12': 'Processing',
    'GOV002_13': 'Pending',
    'GOV002_14': 'Progress',
    'GOV002_15': 'Updated',
    'GOV002_16': 'No data',
    'GOV002_17': 'Loading...',
    'GOV002_18': 'Error loading data',
    'GOV002_19': 'Retry',
    'GOV002_20': 'BCTC Consolidation',
    'GOV002_21': 'Unit',
    'GOV002_22': 'Consolidation status',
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

// ============ Mock Data Store (fixture from SPEC §4.3 wireframe) ============

const PERIOD_ID = 'Q3/2024';

const ITEMS: ConsolidationStatusItemDTO[] = [
    {unitId: 'u1', unitCode: 'ABC', unitName: 'Công ty TNHH ABC', period: PERIOD_ID, status: 'DONE', progress: 100, lastUpdated: '30/09/2024'},
    {unitId: 'u2', unitCode: 'XYZ', unitName: 'Công ty CP XYZ', period: PERIOD_ID, status: 'DONE', progress: 100, lastUpdated: '29/09/2024'},
    {unitId: 'u3', unitCode: 'HCM', unitName: 'Chi nhánh HCM', period: PERIOD_ID, status: 'PROCESSING', progress: 65, lastUpdated: '15/10/2024'},
    {unitId: 'u4', unitCode: 'DN', unitName: 'Chi nhánh ĐN', period: PERIOD_ID, status: 'PENDING', progress: 0, lastUpdated: '10/10/2024'},
];

const DTO: ConsolidationStatusDTO = {
    periodId: PERIOD_ID,
    items: [...ITEMS],
    summary: {total: 4, done: 2, processing: 1, pending: 1},
    lastUpdated: '15/10/2024',
};

// ============ Screen Registration ============

const GOV002_A_REG = defineScreenRegistration({
    path: 'gov/002/a',
    layout: {screenTitle: 'GOV 002 — Trạng thái Hợp nhất'},
    parentScreen: 'GOV001A',
});

// ============ ViewModel ============

@Bean(GOV002_A_REG)
export class Gov002A extends ScreenModel {
    // ---- state (§9) ----
    readonly screenState = ref<ScreenState>('INITIAL');
    readonly errorMessage = ref<string>('');

    readonly dto = ref<ConsolidationStatusDTO | null>(null);
    readonly periodId = ref<string>(PERIOD_ID);

    readonly unitFilter = ref<string>('');
    readonly statusFilter = ref<string>('');

    // ---- computed ----
    readonly items = computed(() => {
        const base = this.dto.value?.items ?? [];
        return base.filter((item) => {
            if (this.unitFilter.value && !item.unitName.toLowerCase().includes(this.unitFilter.value.toLowerCase())) return false;
            if (this.statusFilter.value && item.status !== this.statusFilter.value as any) return false;
            return true;
        });
    });
    readonly summary = computed(() => this.dto.value?.summary ?? {total: 0, done: 0, processing: 0, pending: 0});
    readonly hasItems = computed(() => this.items.value.length > 0);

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
            // Mock: GET /api/governance/consolidation/status?periodId=...
            // Real app: const dto = await api.get<ConsolidationStatusDTO>(`/api/governance/consolidation/status?periodId=${this.periodId.value}`);
            this.dto.value = {...DTO};
            this.screenState.value = 'LOADED';
        } catch (err: any) {
            this.screenState.value = 'ERROR';
            this.errorMessage.value = err?.message ?? t('GOV002_18');
        }
    }

    async retry(): Promise<void> {
        await this.loadData();
    }

    setUnitFilter(val: string): void {
        this.unitFilter.value = val;
    }

    setStatusFilter(val: string): void {
        this.statusFilter.value = val;
    }

    async exportExcel(): Promise<void> {
        if (this.screenState.value === 'EXPORTING') return;
        this.screenState.value = 'EXPORTING';
        try {
            // Mock: Excel export
            await new Promise((resolve) => setTimeout(resolve, 800));
            this.screenState.value = 'LOADED';
            void this.showToast('Đã xuất file Excel thành công', false);
        } catch (err: any) {
            this.screenState.value = 'ERROR';
            this.errorMessage.value = err?.message ?? t('GOV002_18');
        }
    }

    goBack(): void {
        void this.showToast(t('GOV002_4'), false);
    }

    statusLabel(status: 'DONE' | 'PROCESSING' | 'PENDING'): string {
        if (status === 'DONE') return t('GOV002_11');
        if (status === 'PROCESSING') return t('GOV002_12');
        return t('GOV002_13');
    }

    statusClass(status: 'DONE' | 'PROCESSING' | 'PENDING'): string {
        if (status === 'DONE') return 'gov002a-status--done';
        if (status === 'PROCESSING') return 'gov002a-status--processing';
        return 'gov002a-status--pending';
    }

    showToast(message: string, isError = false): void {
        const id = ++this.toastCounter;
        this.toastList.value.push({id, message, isError});
        setTimeout(() => {
            this.toastList.value = this.toastList.value.filter((t) => t.id !== id);
        }, 4000);
    }
}
