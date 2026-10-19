import {currentLang} from '@/composables/useLanguage'

import {computed, ref} from 'vue'

// ============================================================
// GOV001 — Chốt kỳ báo cáo
// ViewModel — Logic & State
// Data Source: .claude/screens/GOV/001/a/SPEC.md
// ============================================================

// ============================================================
// LAYER 1: I18N
// ============================================================
export const i18n = {
    vi: {
        GOV001_1: 'Chốt kỳ báo cáo',
        GOV001_2: 'Chốt một kỳ',
        GOV001_3: 'Wizard dải kỳ',
        GOV001_4: 'Chốt kỳ',
        GOV001_5: 'Mở lại kỳ',
        GOV001_6: 'Mở lại kỳ',
        GOV001_7: 'Xuất báo cáo',
        GOV001_8: 'Xuất wizard',
        GOV001_9: 'Chốt dải',
        GOV001_10: 'Mở lại dải',
        GOV001_11: 'Kỳ',
        GOV001_12: 'Đang tải...',
        GOV001_13: 'Không có dữ liệu',
        GOV001_14: 'Đã chốt',
        GOV001_15: 'Đã mở lại',
        GOV001_16: 'Có blocker',
        GOV001_17: 'Tất cả OK',
        GOV001_18: 'Đang tải...',
        GOV001_19: 'Có blocker — không thể chốt',
        GOV001_20: 'Đã chốt kỳ {period} lúc {time} bởi {user}',
        GOV001_21: 'Đã mở lại kỳ {period}',
        GOV001_22: 'Có blocker trong dải kỳ — không thể chốt dải',
        GOV001_23: 'Kỳ từ phải trước kỳ đến',
        GOV001_24: 'Không thể chốt/mở lại kỳ',
        GOV001_25: 'Thử lại',
        GOV001_26: 'Đóng',
    },
    en: {
        GOV001_1: 'Certify Reporting Period',
        GOV001_2: 'Certify Single Period',
        GOV001_3: 'Period Range Wizard',
        GOV001_4: 'Certify Period',
        GOV001_5: 'Reopen Period',
        GOV001_6: 'Reopen Period',
        GOV001_7: 'Export Report',
        GOV001_8: 'Export Wizard',
        GOV001_9: 'Certify Range',
        GOV001_10: 'Reopen Range',
        GOV001_11: 'Period',
        GOV001_12: 'Loading...',
        GOV001_13: 'No data',
        GOV001_14: 'Certified',
        GOV001_15: 'Reopened',
        GOV001_16: 'Has blocker',
        GOV001_17: 'All OK',
        GOV001_18: 'Loading...',
        GOV001_19: 'Has blocker — cannot certify',
        GOV001_20: 'Certified {period} at {time} by {user}',
        GOV001_21: 'Reopened {period}',
        GOV001_22: 'Blocker in range — cannot certify range',
        GOV001_23: 'From period must be before to period',
        GOV001_24: 'Cannot certify/reopen period',
        GOV001_25: 'Retry',
        GOV001_26: 'Close',
    },
}

export type I18nKey = keyof typeof i18n.vi

export function t(key: I18nKey): string {
    return (i18n[currentLang.value as keyof typeof i18n] as Record<string, string>)[key] || key
}

// ============================================================
// LAYER 2: DOMAIN TYPES
// ============================================================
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
    | 'WIZARD_STEP3'

export type Mode = 'single' | 'wizard'

export type ReadinessStatus = 'OK' | 'WARNING' | 'BLOCKER'

export interface ReadinessItem {
    id: string
    label: string
    status: ReadinessStatus
    detail: string
    relatedScreen?: string
    icon: 'OK' | 'WARNING' | 'BLOCKER'
}

export interface PeriodChip {
    id: string
    label: string
    selected: boolean
    certified: boolean
}

export interface CertificationPanel {
    certificationId: string | null
    periodId: string | null
    companyName: string
    accountingStandard: string
    certifiedAt: string | null
    certifiedBy: string | null
    paramHash: string | null
    status: 'DRAFT' | 'CERTIFIED' | 'REOPENED'
}

export interface WizardRange {
    fromPeriod: string | null
    toPeriod: string | null
    valid: boolean
}

// ============================================================
// LAYER 3: MOCK DATA
// ============================================================
export const periodChips = ref<PeriodChip[]>([
    {id: 'Q1-24', label: 'Q1-24', selected: false, certified: true},
    {id: 'Q2-24', label: 'Q2-24', selected: false, certified: true},
    {id: 'Q3-24', label: 'Q3-24', selected: false, certified: true},
    {id: 'Q4-24', label: 'Q4-24', selected: false, certified: true},
    {id: 'Q1-25', label: 'Q1-25', selected: false, certified: true},
    {id: 'Q2-25', label: 'Q2-25', selected: true, certified: false},
])

export const readinessItems = ref<ReadinessItem[]>([
    {
        id: 'RI-01',
        label: 'BCTC Q2-2025 (B01/B02/B03)',
        status: 'WARNING',
        detail: 'Present · Draft · Missing',
        relatedScreen: '/view/dat/001/a',
        icon: 'WARNING',
    },
    {
        id: 'RI-02',
        label: 'BCTC chưa CERT kỳ khác',
        status: 'WARNING',
        detail: '1 kỳ (Q1-25) pending',
        relatedScreen: '/view/gov/001/a',
        icon: 'WARNING',
    },
    {
        id: 'RI-03',
        label: 'Ngưỡng stale',
        status: 'OK',
        detail: 'OK',
        relatedScreen: '/view/dat/103/a',
        icon: 'OK',
    },
    {
        id: 'RI-04',
        label: 'Nguồn dữ liệu',
        status: 'OK',
        detail: 'OK',
        relatedScreen: '/view/dat/101/a',
        icon: 'OK',
    },
    {
        id: 'RI-05',
        label: 'WACC (CFN-101)',
        status: 'OK',
        detail: '12.05% certified',
        relatedScreen: '/view/cfn/101/a',
        icon: 'OK',
    },
    {
        id: 'RI-06',
        label: 'Tỷ giá',
        status: 'OK',
        detail: '1 USD = 24,500 VND',
        relatedScreen: '/view/sys/105/a',
        icon: 'OK',
    },
])

export const wizardPeriods = ref<string[]>(['Q1-25', 'Q2-25', 'Q3-25', 'Q4-25', 'Q1-26'])

export const certificationPanel = ref<CertificationPanel>({
    certificationId: null,
    periodId: null,
    companyName: 'Cty TNHH ABC',
    accountingStandard: 'TT 99/2025',
    certifiedAt: null,
    certifiedBy: null,
    paramHash: null,
    status: 'DRAFT',
})

// ============================================================
// LAYER 4: SCREEN STATE & ACTIONS
// ============================================================
export const screenState = ref<ScreenState>('INITIAL')
export const errorMessage = ref('')
export const mode = ref<Mode>('single')
export const selectedPeriodId = ref(periodChips.value.find(p => p.selected)?.id || 'Q2-25')
export const wizardRange = ref<WizardRange>({
    fromPeriod: null,
    toPeriod: null,
    valid: false,
})
export const wizardStep = ref(1)
export const showConfirmModal = ref(false)
export const confirmType = ref<'certify' | 'reopen'>('certify')

export const allOK = computed(() => readinessItems.value.every(item => item.status === 'OK'))
export const blockers = computed(() => readinessItems.value.filter(item => item.status === 'BLOCKER'))
export const hasBlocker = computed(() => blockers.value.length > 0)
export const canCertify = computed(() => allOK.value && !hasBlocker.value)

export const loading = ref(false)

export async function loadData() {
    screenState.value = 'LOADING'
    loading.value = true
    await new Promise(r => setTimeout(r, 500))
    loading.value = false
    screenState.value = 'LOADED'
}

export function selectPeriod(chip: PeriodChip) {
    periodChips.value.forEach(p => (p.selected = false))
    chip.selected = true
    selectedPeriodId.value = chip.id
    loadData()
}

export function setMode(m: Mode) {
    mode.value = m
    if (m === 'wizard') {
        screenState.value = 'WIZARD_STEP1'
        wizardStep.value = 1
    } else {
        screenState.value = 'LOADED'
    }
}

export function setWizardStep(step: 1 | 2 | 3) {
    wizardStep.value = step
    screenState.value = `WIZARD_STEP${step}` as ScreenState
}

export function setWizardRange(fromPeriod: string, toPeriod: string) {
    wizardRange.value = { fromPeriod, toPeriod, valid: fromPeriod <= toPeriod }
}

export async function certifySingle() {
    if (!canCertify.value) {
        screenState.value = 'BLOCKED'
        return
    }
    screenState.value = 'CERTIFYING'
    loading.value = true
    await new Promise(r => setTimeout(r, 800))
    loading.value = false
    const now = new Date()
    certificationPanel.value = {
        certificationId: `CERT-${now.getFullYear()}-${selectedPeriodId.value}-001`,
        periodId: selectedPeriodId.value,
        companyName: 'Cty TNHH ABC',
        accountingStandard: 'TT 99/2025',
        certifiedAt: now.toLocaleString('vi-VN'),
        certifiedBy: 'Nguyễn Văn A (KTT)',
        paramHash: 'sha256(a1b2c3d4e5f6...)',
        status: 'CERTIFIED',
    }
    // Mark period chip as certified
    const chip = periodChips.value.find(p => p.id === selectedPeriodId.value)
    if (chip) chip.certified = true
    screenState.value = 'CERTIFIED'
    showToastMsg(t('GOV001_20').replace('{period}', selectedPeriodId.value).replace('{time}', certificationPanel.value.certifiedAt!).replace('{user}', certificationPanel.value.certifiedBy!), 'success')
}

export async function reopenSingle() {
    screenState.value = 'REOPENING'
    loading.value = true
    await new Promise(r => setTimeout(r, 600))
    loading.value = false
    certificationPanel.value = {
        ...certificationPanel.value,
        certificationId: null,
        certifiedAt: null,
        certifiedBy: null,
        paramHash: null,
        status: 'DRAFT',
    }
    const chip = periodChips.value.find(p => p.id === selectedPeriodId.value)
    if (chip) chip.certified = false
    screenState.value = 'LOADED'
    showToastMsg(t('GOV001_21').replace('{period}', selectedPeriodId.value), 'success')
}

export async function certifyWizard() {
    if (!wizardRange.value.valid || !wizardRange.value.fromPeriod || !wizardRange.value.toPeriod) {
        screenState.value = 'BLOCKED'
        return
    }
    screenState.value = 'CERTIFYING'
    loading.value = true
    await new Promise(r => setTimeout(r, 1000))
    loading.value = false
    screenState.value = 'CERTIFIED'
    showToastMsg(t('GOV001_22'), 'success')
}

export async function reopenWizard() {
    screenState.value = 'REOPENING'
    loading.value = true
    await new Promise(r => setTimeout(r, 600))
    loading.value = false
    screenState.value = 'LOADED'
    showToastMsg(t('GOV001_21').replace('{period}', 'dải kỳ'), 'success')
}

export function setError(msg: string) {
    screenState.value = 'ERROR'
    errorMessage.value = msg
}

export function showToastMsg(msg: string, type: 'success' | 'error' = 'success') {
    // handled in component via local toast state
    console.log(`[${type.toUpperCase()}] ${msg}`)
}

export function getReadinessIcon(status: ReadinessStatus): string {
    return status === 'OK' ? '✅' : status === 'WARNING' ? '⏳' : '🔴'
}

export function getReadinessLabel(status: ReadinessStatus): string {
    return status === 'OK' ? 'OK' : status === 'WARNING' ? 'Warning' : 'Blocker'
}

export function getStatusClass(status: ReadinessStatus): string {
    return `readiness--${status.toLowerCase()}`
}
