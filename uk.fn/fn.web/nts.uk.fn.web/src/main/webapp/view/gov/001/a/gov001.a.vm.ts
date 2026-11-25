/**
 * GOV 001 — A: Chốt kỳ báo cáo (Period Certification)
 *
 * Port sang contract `uk.vue` MVVM (`@Bean` + `ScreenModel` + `getModel('GOV001_A')`).
 *
 * Business pattern **SDL-A rút gọn / T2 + wizard variant (S9)** (SPEC §4.1):
 * Z-CMD (tabs + export) + Z-SUB (period chips + readiness checklist) + Z-WORK (certification panel).
 * Wizard mode: Step 1 (chọn dải kỳ) → Step 2 (readiness) → Step 3 (confirm).
 *
 * Backend: mock — SPEC §7 cần GET /api/governance/certification/readiness, POST /certify, etc.
 * Fixture từ SPEC §4.3 wireframe.
 *
 * Business rule (SPEC §4.6):
 *   - Readiness có BLOCKER → chặn chốt, nút [Chốt kỳ] disabled
 *   - Dải kỳ fromPeriod ≥ toPeriod → báo lỗi thứ tự kỳ
 *   - Chốt kỳ đã CERT → từ chối, giữ nguyên
 *   - Mở lại kỳ chưa CERT → từ chối
 *   - paramHash đã khoá sau khi chốt → bắt buộc mở lại kỳ trước khi thay đổi
 */

import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';

// ============ Types (SPEC §7) ============

export interface ReadinessItemDTO {
    id: string;
    label: string;
    status: 'OK' | 'WARNING' | 'BLOCKER';
    detail: string;
    relatedScreen?: string;
}

export interface ReadinessChecklistDTO {
    periodId: string;
    items: ReadinessItemDTO[];
    allOK: boolean;
    blockers: ReadinessItemDTO[];
}

export interface CertificationResult {
    certificationId: string;
    periodId: string;
    certifiedAt: string;
    certifiedBy: string;
    paramHash: string;
    status: 'CERTIFIED' | 'REOPENED';
}

export interface CertificationReportDTO {
    certificationId: string;
    periodId: string;
    companyName: string;
    accountingStandard: string;
    certifiedAt: string;
    certifiedBy: string;
    paramHash: string;
    readinessChecklist: ReadinessItemDTO[];
    kpiSnapshot: Record<string, unknown>;
}

export type CertMode = 'SINGLE' | 'WIZARD';

export type WizardStep = 1 | 2 | 3;

export type ScreenState =
    | 'INITIAL'
    | 'LOADING'
    | 'LOADED'
    | 'CERTIFYING'
    | 'CERTIFIED'
    | 'BLOCKED'
    | 'REOPENING'
    | 'ERROR'
    | 'WIZARD_STEP1'
    | 'WIZARD_STEP2'
    | 'WIZARD_STEP3';

// ============ i18n keys (vi/en parity, SPEC §13) ============

export const I18N_VI: Record<string, string> = {
    'GOV001_1': 'Chốt kỳ báo cáo',
    'GOV001_2': 'Chốt một kỳ',
    'GOV001_3': 'Wizard dải kỳ',
    'GOV001_4': 'Chốt kỳ',
    'GOV001_5': 'Mở lại kỳ',
    'GOV001_6': 'Mở lại kỳ',
    'GOV001_7': 'Xuất báo cáo',
    'GOV001_8': 'Xuất wizard',
    'GOV001_9': 'Chốt dải',
    'GOV001_10': 'Mở lại dải',
    'GOV001_11': 'Kỳ',
    'GOV001_12': 'Đang tải...',
    'GOV001_13': 'Không có dữ liệu',
    'GOV001_14': 'Đã chốt',
    'GOV001_15': 'Đã mở lại',
    'GOV001_16': 'Có blocker',
    'GOV001_17': 'Tất cả OK',
    'GOV001_18': 'Đang tải...',
    'GOV001_19': 'Có blocker — không thể chốt',
    'GOV001_20': 'Đã chốt kỳ {period} lúc {time} bởi {user}',
    'GOV001_21': 'Đã mở lại kỳ {period}',
    'GOV001_22': 'Có blocker trong dải kỳ — không thể chốt dải',
    'GOV001_23': 'Kỳ từ phải trước kỳ đến',
    'GOV001_24': 'Không thể chốt/mở lại kỳ',
    'GOV001_25': 'Thử lại',
    'GOV001_26': 'Đóng',
} as const;

export const I18N_EN: Record<string, string> = {
    'GOV001_1': 'Period Certification',
    'GOV001_2': 'Certify Single Period',
    'GOV001_3': 'Wizard Range Certification',
    'GOV001_4': 'Certify Period',
    'GOV001_5': 'Reopen Period',
    'GOV001_6': 'Reopen Period',
    'GOV001_7': 'Export Report',
    'GOV001_8': 'Export Wizard',
    'GOV001_9': 'Certify Range',
    'GOV001_10': 'Reopen Range',
    'GOV001_11': 'Period',
    'GOV001_12': 'Loading...',
    'GOV001_13': 'No Data',
    'GOV001_14': 'Certified',
    'GOV001_15': 'Reopened',
    'GOV001_16': 'Has Blocker',
    'GOV001_17': 'All OK',
    'GOV001_18': 'Loading...',
    'GOV001_19': 'Has Blocker — Cannot Certify',
    'GOV001_20': 'Certified period {period} at {time} by {user}',
    'GOV001_21': 'Reopened period {period}',
    'GOV001_22': 'Has Blocker in Range — Cannot Certify Range',
    'GOV001_23': 'From period must be before To period',
    'GOV001_24': 'Cannot certify/reopen period',
    'GOV001_25': 'Retry',
    'GOV001_26': 'Close',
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

const PERIODS: Array<{id: string; label: string}> = [
    {id: '2025-Q1', label: 'Q1-2025'},
    {id: '2025-Q2', label: 'Q2-2025'},
    {id: '2025-Q3', label: 'Q3-2025'},
    {id: '2025-Q4', label: 'Q4-2025'},
    {id: '2026-Q1', label: 'Q1-2026'},
    {id: '2026-Q2', label: 'Q2-2026'},
];

const READINESS_ITEMS: ReadinessItemDTO[] = [
    {
        id: 'ri-001',
        label: 'BCTC Q2-2025 (B01/B02/B03)',
        status: 'OK',
        detail: 'Present · ⏳ Draft · 🔴 Missing',
        relatedScreen: 'ACC-001',
    },
    {
        id: 'ri-002',
        label: 'BCTC chưa CERT kỳ khác',
        status: 'WARNING',
        detail: '1 kỳ (Q1-25) pending',
        relatedScreen: 'GOV-001',
    },
    {
        id: 'ri-003',
        label: 'Ngưỡng stale',
        status: 'OK',
        detail: 'DATA-103 OK',
        relatedScreen: 'DAT-103',
    },
    {
        id: 'ri-004',
        label: 'Nguồn dữ liệu',
        status: 'OK',
        detail: 'DAT-101 connected',
        relatedScreen: 'DAT-101',
    },
    {
        id: 'ri-005',
        label: 'WACC (CFN-101)',
        status: 'OK',
        detail: '12.05% certified',
        relatedScreen: 'CFN-101',
    },
    {
        id: 'ri-006',
        label: 'Tỷ giá',
        status: 'OK',
        detail: '1 USD = 24,500 VND',
        relatedScreen: 'SYS-105',
    },
];

const CURRENT_CERTIFICATION: CertificationResult = {
    certificationId: 'CERT-2025-Q2-001',
    periodId: '2025-Q2',
    certifiedAt: '2026-06-30T14:23:00Z',
    certifiedBy: 'Nguyen Van A (KTT)',
    paramHash: 'sha256:abc123def456',
    status: 'CERTIFIED',
};

// ============ Domain Operations ============

function getReadinessChecklist(periodId: string): Promise<ReadinessChecklistDTO> {
    return Promise.resolve({
        periodId,
        items: [...READINESS_ITEMS],
        allOK: READINESS_ITEMS.every((i) => i.status === 'OK'),
        blockers: READINESS_ITEMS.filter((i) => i.status === 'BLOCKER'),
    });
}

function certifyPeriod(periodId: string): Promise<CertificationResult> {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                ...CURRENT_CERTIFICATION,
                periodId,
                certifiedAt: new Date().toISOString(),
                certifiedBy: 'Nguyen Van A (KTT)',
                status: 'CERTIFIED',
            });
        }, 800);
    });
}

function reopenPeriod(periodId: string): Promise<CertificationResult> {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                certificationId: 'CERT-REOPEN-' + Date.now(),
                periodId,
                certifiedAt: new Date().toISOString(),
                certifiedBy: 'Nguyen Van A (KTT)',
                paramHash: '',
                status: 'REOPENED',
            });
        }, 800);
    });
}

function certifyWizardRange(fromPeriod: string, toPeriod: string): Promise<CertificationResult> {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                certificationId: 'CERT-WIZARD-' + Date.now(),
                periodId: fromPeriod + '~' + toPeriod,
                certifiedAt: new Date().toISOString(),
                certifiedBy: 'Nguyen Van A (KTT)',
                paramHash: 'sha256:wizard' + Date.now(),
                status: 'CERTIFIED',
            });
        }, 1000);
    });
}

// ============ Screen Registration ============

const GOV001_A_REG = defineScreenRegistration({
    path: 'gov/001/a',
    layout: {screenTitle: 'GOV 001 — Chốt kỳ báo cáo'},
});

// ============ ViewModel ============

@Bean(GOV001_A_REG)
export class Gov001A extends ScreenModel {
    // ---- state (§9) ----
    readonly screenState = ref<ScreenState>('INITIAL');
    readonly mode = ref<CertMode>('SINGLE');
    readonly selectedPeriod = ref<string>('2025-Q2');
    readonly periods = ref<Array<{id: string; label: string}>>([...PERIODS]);
    readonly readiness = ref<ReadinessChecklistDTO | null>(null);
    readonly certification = ref<CertificationResult | null>(null);
    readonly wizardStep = ref<WizardStep>(1);
    readonly wizardFrom = ref<string>('2025-Q1');
    readonly wizardTo = ref<string>('2025-Q2');
    readonly errorMessage = ref<string>('');

    // ---- computed ----
    readonly allOK = computed(() => this.readiness.value?.allOK ?? false);
    readonly blockers = computed(() => this.readiness.value?.blockers ?? []);
    readonly canCertify = computed(() => this.allOK.value && this.screenState.value !== 'CERTIFYING');
    readonly isCertified = computed(() => this.certification.value?.status === 'CERTIFIED');
    readonly canReopen = computed(() => this.isCertified.value);

    // Toast
    readonly toastList = ref<Array<{id: number; message: string; isError: boolean}>>([]);
    private toastCounter = 0;

    // ---- lifecycle ----
    init(): void {}

    mount(): void {
        void this.loadReadiness();
    }

    destroy(): void {}

    // ---- data ----
    async loadReadiness(): Promise<void> {
        this.screenState.value = 'LOADING';
        this.errorMessage.value = '';
        try {
            const checklist = await getReadinessChecklist(this.selectedPeriod.value);
            this.readiness.value = checklist;
            this.screenState.value = 'LOADED';
        } catch (err: any) {
            this.screenState.value = 'ERROR';
            this.errorMessage.value = err?.message ?? 'Không thể tải checklist.';
        }
    }

    async selectPeriod(periodId: string): Promise<void> {
        this.selectedPeriod.value = periodId;
        this.certification.value = null;
        await this.loadReadiness();
    }

    async certifySingle(): Promise<void> {
        if (!this.allOK.value) {
            this.screenState.value = 'BLOCKED';
            this.showToast(t('GOV001_19'), true);
            return;
        }
        this.screenState.value = 'CERTIFYING';
        try {
            const result = await certifyPeriod(this.selectedPeriod.value);
            this.certification.value = result;
            this.screenState.value = 'CERTIFIED';
            this.showToast(
                formatTemplate(t('GOV001_20'), {
                    period: result.periodId,
                    time: result.certifiedAt,
                    user: result.certifiedBy,
                }),
                false,
            );
        } catch (err: any) {
            this.screenState.value = 'ERROR';
            this.errorMessage.value = err?.message ?? t('GOV001_24');
        }
    }

    async reopenSingle(): Promise<void> {
        if (!this.isCertified.value) {
            this.showToast('Chỉ có thể mở lại kỳ đã chốt', true);
            return;
        }
        this.screenState.value = 'REOPENING';
        try {
            const result = await reopenPeriod(this.selectedPeriod.value);
            this.certification.value = result;
            this.screenState.value = 'LOADED';
            this.showToast(formatTemplate(t('GOV001_21'), {period: result.periodId}), false);
        } catch (err: any) {
            this.screenState.value = 'ERROR';
            this.errorMessage.value = err?.message ?? t('GOV001_24');
        }
    }

    async certifyWizard(): Promise<void> {
        if (this.wizardFrom.value >= this.wizardTo.value) {
            this.showToast(t('GOV001_23'), true);
            return;
        }
        // Check readiness for all periods in range (simplified)
        if (!this.allOK.value) {
            this.screenState.value = 'BLOCKED';
            this.showToast(t('GOV001_22'), true);
            return;
        }
        this.screenState.value = 'CERTIFYING';
        try {
            const result = await certifyWizardRange(this.wizardFrom.value, this.wizardTo.value);
            this.certification.value = result;
            this.screenState.value = 'CERTIFIED';
            this.showToast('Đã chốt dải kỳ ' + result.periodId, false);
        } catch (err: any) {
            this.screenState.value = 'ERROR';
            this.errorMessage.value = err?.message ?? t('GOV001_24');
        }
    }

    async retry(): Promise<void> {
        await this.loadReadiness();
    }

    setMode(mode: CertMode): void {
        this.mode.value = mode;
        this.certification.value = null;
        void this.loadReadiness();
    }

    setWizardStep(step: WizardStep): void {
        this.wizardStep.value = step;
    }

    setWizardRange(from: string, to: string): void {
        this.wizardFrom.value = from;
        this.wizardTo.value = to;
    }

    nextWizardStep(): void {
        if (this.wizardStep.value < 3) {
            this.wizardStep.value = this.wizardStep.value + 1 as WizardStep;
        }
    }

    prevWizardStep(): void {
        if (this.wizardStep.value > 1) {
            this.wizardStep.value = this.wizardStep.value - 1 as WizardStep;
        }
    }

    getReadinessIcon(status: 'OK' | 'WARNING' | 'BLOCKER'): string {
        switch (status) {
            case 'OK':
                return '✅';
            case 'WARNING':
                return '⏳';
            case 'BLOCKER':
                return '🔴';
            default:
                return '';
        }
    }

    getReadinessColor(status: 'OK' | 'WARNING' | 'BLOCKER'): string {
        switch (status) {
            case 'OK':
                return 'text-success';
            case 'WARNING':
                return 'text-warning';
            case 'BLOCKER':
                return 'text-danger';
            default:
                return '';
        }
    }

    showToast(message: string, isError = false): void {
        const id = ++this.toastCounter;
        this.toastList.value.push({id, message, isError});
        setTimeout(() => {
            this.toastList.value = this.toastList.value.filter((t) => t.id !== id);
        }, 4000);
    }
}
