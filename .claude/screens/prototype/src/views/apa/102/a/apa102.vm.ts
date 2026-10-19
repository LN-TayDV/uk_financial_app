/**
 * APA-102.a — Cấu hình APAR (APAR Settings)
 * ViewModel — Logic & State
 *
 * SPEC:   .claude/screens/APA/102/a/SPEC.md
 * DOMAIN: .claude/screens/APA/102/a/domain/
 *   - design.md          → APARSettings aggregate root
 *   - service/ALGO-APA-015 → getSettings
 *   - service/ALGO-APA-016 → saveSettings
 *   - service/ALGO-APA-017 → resetToDefaults
 *   - service/ALGO-APA-018 → computeDataFreshness
 *   - service/ALGO-APA-019 → assignAgingBucket
 * ENTITY: entity/design.md → apar_settings
 *
 * Pattern: SDL-A rút gọn / T2 — Settings Form
 * Zone:    Z-CMD (top bar) + Z-WORK (4 sections)
 */

import {computed, ref} from 'vue'
import {currentLang, setLanguage} from '@/composables/useLanguage'

// ============================================================
// LAYER 1: I18N — vi.json keys (40 keys, pattern APA102_{N})
// ============================================================
export const i18n = {
    vi: {
        'APA102_1': 'Cấu hình APAR',
        'APA102_2': 'Lưu',
        'APA102_3': 'Hủy',
        'APA102_4': 'Đặt lại mặc định',
        'APA102_5': 'Ngưỡng cập nhật dữ liệu',
        'APA102_6': 'Dữ liệu FRESH (số ngày làm việc)',
        'APA102_7': 'Dữ liệu WARNING (số ngày làm việc)',
        'APA102_8': 'Dữ liệu STALE (số ngày làm việc)',
        'APA102_9': 'Thứ tự: FRESH < WARNING < STALE phải đúng',
        'APA102_10': 'Số ngày phải >= 0',
        'APA102_11': 'Phân tích tuổi nợ Buckets',
        'APA102_12': 'CURRENT — Trong hạn',
        'APA102_13': 'PD1_30 — 1–30 ngày',
        'APA102_14': 'PD31_60 — 31–60 ngày',
        'APA102_15': 'PD61_90 — 61–90 ngày',
        'APA102_16': 'PD90P — Trên 90 ngày',
        'APA102_17': 'Tối thiểu (ngày)',
        'APA102_18': 'Tối đa (ngày)',
        'APA102_19': 'Khoảng ngày không được chồng lấn',
        'APA102_20': 'Các khoảng phải liên tục',
        'APA102_21': 'Thông báo khi dữ liệu stale',
        'APA102_22': 'Hiển thị badge trên dashboard khi stale',
        'APA102_23': 'Gửi email khi threshold bị vi phạm',
        'APA102_24': 'Người nhận',
        'APA102_25': 'Phải có ít nhất 1 email hợp lệ',
        'APA102_26': 'Giá trị mặc định cho đối tác mới',
        'APA102_27': 'Hạn mức tín dụng mặc định (VND)',
        'APA102_28': 'Kỳ hạn thanh toán mặc định (ngày)',
        'APA102_29': 'Hạn mức tín dụng phải >= 0',
        'APA102_30': 'Kỳ hạn phải từ 1 đến 365 ngày',
        'APA102_31': 'Cấu hình đã được lưu',
        'APA102_32': 'Không thể tải cấu hình',
        'APA102_33': 'Không thể lưu cấu hình',
        'APA102_34': 'Bạn có chắc muốn đặt lại mặc định?',
        'APA102_35': 'Đã đặt lại mặc định',
        'APA102_36': 'FRESH — Dữ liệu mới',
        'APA102_37': 'WARNING — Cần cập nhật',
        'APA102_38': 'STALE — Dữ liệu cũ',
        'APA102_39': 'FAILED — Lỗi',
        'APA102_40': 'Đang tải cấu hình...',
        'APA102_BACK': '← Quay lại',
        'APA102_RETRY': 'Thử lại',
        'APA102_LABEL': 'Nhãn',
    },
    en: {
        'APA102_1': 'APAR Configuration',
        'APA102_2': 'Save',
        'APA102_3': 'Cancel',
        'APA102_4': 'Reset to Defaults',
        'APA102_5': 'Data Freshness Thresholds',
        'APA102_6': 'FRESH Data (business days)',
        'APA102_7': 'WARNING Data (business days)',
        'APA102_8': 'STALE Data (business days)',
        'APA102_9': 'Order: FRESH < WARNING < STALE required',
        'APA102_10': 'Days must be >= 0',
        'APA102_11': 'Aging Analysis Buckets',
        'APA102_12': 'CURRENT — Current',
        'APA102_13': 'PD1_30 — 1–30 days',
        'APA102_14': 'PD31_60 — 31–60 days',
        'APA102_15': 'PD61_90 — 61–90 days',
        'APA102_16': 'PD90P — Over 90 days',
        'APA102_17': 'Min (days)',
        'APA102_18': 'Max (days)',
        'APA102_19': 'Day ranges must not overlap',
        'APA102_20': 'Ranges must be consecutive',
        'APA102_21': 'Notifications on Stale Data',
        'APA102_22': 'Show Badge on Dashboard when Stale',
        'APA102_23': 'Send Email on Threshold Breach',
        'APA102_24': 'Recipients',
        'APA102_25': 'Must have at least 1 valid email',
        'APA102_26': 'Default Values for New Partners',
        'APA102_27': 'Default Credit Limit (VND)',
        'APA102_28': 'Default Payment Days',
        'APA102_29': 'Credit Limit Must Be >= 0',
        'APA102_30': 'Payment Days Must Be 1–365',
        'APA102_31': 'Configuration Saved',
        'APA102_32': 'Failed to Load Configuration',
        'APA102_33': 'Failed to Save Configuration',
        'APA102_34': 'Are you sure you want to reset to defaults?',
        'APA102_35': 'Defaults Reset',
        'APA102_36': 'FRESH — Fresh Data',
        'APA102_37': 'WARNING — Needs Update',
        'APA102_38': 'STALE — Stale Data',
        'APA102_39': 'FAILED — Failed',
        'APA102_40': 'Loading Configuration...',
        'APA102_BACK': '← Back',
        'APA102_RETRY': 'Retry',
        'APA102_LABEL': 'Label',
    }
}

export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export function setLang(lang: 'vi' | 'en') {
    // Delegate to shared language store (singleton in useLanguage.ts).
    setLanguage(lang)
}

// ============================================================
// LAYER 2: DOMAIN TYPES — per entity/design.md
// ============================================================

/** StaleThresholds value object */
export interface StaleThresholds {
    freshMaxDays: number
    warningMaxDays: number
    staleMaxDays: number
}

/** AgingBucketDefinition value object */
export interface AgingBucketDefinition {
    bucketId: 'CURRENT' | 'PD1_30' | 'PD31_60' | 'PD61_90' | 'PD90P'
    label: string
    minDays: number
    maxDays: number
}

/** NotificationSettings value object */
export interface NotificationSettings {
    emailOnBreach: boolean
    recipients: string[]
    dashboardBadge: boolean
}

/** DefaultParameters value object */
export interface DefaultParameters {
    defaultCreditLimit: number
    defaultPaymentDays: number
}

/** APARSettings aggregate root */
export interface APARSettings {
    id: string
    companyId: string
    staleThresholds: StaleThresholds
    agingBuckets: AgingBucketDefinition[]
    notificationSettings: NotificationSettings
    defaultParameters: DefaultParameters
    updatedAt: string
    updatedBy: string
}

/** Form-only notification settings: recipients is a comma-separated string for input display */
export interface FormNotificationSettings extends Omit<NotificationSettings, 'recipients'> {
    recipients: string
}

// ============================================================
// LAYER 3: DOMAIN SERVICE — per ALGO-APA-015 to ALGO-APA-019
// ============================================================

export class APARSettingsService {

    /** ALGO-APA-015: getSettings */
    static getSettings(): APARSettings {
        return {
            id: 'settings-001',
            companyId: 'cmp-001',
            staleThresholds: {freshMaxDays: 1, warningMaxDays: 2, staleMaxDays: 5},
            agingBuckets: [
                {bucketId: 'CURRENT', label: 'Trong hạn', minDays: -1, maxDays: 0},
                {bucketId: 'PD1_30', label: '1–30 ngày', minDays: 1, maxDays: 30},
                {bucketId: 'PD31_60', label: '31–60 ngày', minDays: 31, maxDays: 60},
                {bucketId: 'PD61_90', label: '61–90 ngày', minDays: 61, maxDays: 90},
                {bucketId: 'PD90P', label: 'Trên 90 ngày', minDays: 91, maxDays: -1},
            ],
            notificationSettings: {
                emailOnBreach: false,
                recipients: ['cfo@company.vn'],
                dashboardBadge: true,
            },
            defaultParameters: {defaultCreditLimit: 100_000_000, defaultPaymentDays: 30},
            updatedAt: '2026-09-30T10:00:00Z',
            updatedBy: 'user-001',
        }
    }

    /** ALGO-APA-017: resetToDefaults — system defaults */
    static getDefaults(): APARSettings {
        return {
            id: 'settings-001',
            companyId: 'cmp-001',
            staleThresholds: {freshMaxDays: 1, warningMaxDays: 2, staleMaxDays: 5},
            agingBuckets: [
                {bucketId: 'CURRENT', label: 'Trong hạn', minDays: -1, maxDays: 0},
                {bucketId: 'PD1_30', label: '1–30 ngày', minDays: 1, maxDays: 30},
                {bucketId: 'PD31_60', label: '31–60 ngày', minDays: 31, maxDays: 60},
                {bucketId: 'PD61_90', label: '61–90 ngày', minDays: 61, maxDays: 90},
                {bucketId: 'PD90P', label: 'Trên 90 ngày', minDays: 91, maxDays: -1},
            ],
            notificationSettings: {
                emailOnBreach: false,
                recipients: [],
                dashboardBadge: true,
            },
            defaultParameters: {defaultCreditLimit: 0, defaultPaymentDays: 30},
            updatedAt: new Date().toISOString(),
            updatedBy: 'system',
        }
    }
}

// ============================================================
// LAYER 4: SCREEN STATE — per SPEC §9
// ============================================================

export type ScreenState =
    'INITIAL'
    | 'LOADING'
    | 'LOADED'
    | 'DIRTY'
    | 'SAVING'
    | 'SAVED'
    | 'ERROR'
    | 'CONFIRMING'
    | 'RESETTING'

export const screenState = ref<ScreenState>('INITIAL')
export const settings = ref<APARSettings | null>(null)
export const loading = ref<boolean>(false)
export const errorMessage = ref<string>('')

// Editable form state
export const formStale = ref<StaleThresholds>({freshMaxDays: 1, warningMaxDays: 2, staleMaxDays: 5})
export const formBuckets = ref<AgingBucketDefinition[]>([])
export const formNotifications = ref<FormNotificationSettings>({
    emailOnBreach: false,
    recipients: '',
    dashboardBadge: true,
})
export const formDefaults = ref<DefaultParameters>({defaultCreditLimit: 0, defaultPaymentDays: 30})

export const formErrors = ref<Record<string, string>>({})

// Toast state
export const showToast = ref<boolean>(false)
export const toastMessage = ref<string>('')
export const toastType = ref<'success' | 'error'>('success')

// Reset confirmation
export const showResetConfirm = ref<boolean>(false)

// ============================================================
// LAYER 5: COMPUTED
// ============================================================

export const thresholdsValid = computed((): boolean => {
    return formStale.value.freshMaxDays >= 0
        && formStale.value.warningMaxDays > formStale.value.freshMaxDays
        && formStale.value.staleMaxDays > formStale.value.warningMaxDays
})

export const bucketsValid = computed((): boolean => {
    return formBuckets.value.length === 5
})

export const recipientsArray = computed((): string[] => {
    const recipients = formNotifications.value.recipients
    return recipients.split(/[,;\s]+/).filter((e: string) => e.length > 0)
})

export const recipientsValid = computed((): boolean => {
    if (!formNotifications.value.emailOnBreach) return true
    return recipientsArray.value.length > 0
})

export const canSave = computed((): boolean => {
    return screenState.value === 'DIRTY'
        && thresholdsValid.value && bucketsValid.value && recipientsValid.value
        && formDefaults.value.defaultCreditLimit >= 0
        && formDefaults.value.defaultPaymentDays >= 1
        && formDefaults.value.defaultPaymentDays <= 365
})

export const isDirty = computed((): boolean => {
    return screenState.value === 'DIRTY'
})

// ============================================================
// LAYER 6: ACTIONS
// ============================================================

export async function loadData() {
    screenState.value = 'LOADING'
    loading.value = true
    errorMessage.value = ''
    try {
        await new Promise(r => setTimeout(r, 200))
        const data = APARSettingsService.getSettings()
        settings.value = data
        formStale.value = {...data.staleThresholds}
        formBuckets.value = [...data.agingBuckets]
        formNotifications.value = {
            emailOnBreach: data.notificationSettings.emailOnBreach,
            recipients: data.notificationSettings.recipients.join(', '),
            dashboardBadge: data.notificationSettings.dashboardBadge,
        }
        formDefaults.value = {...data.defaultParameters}
        screenState.value = 'LOADED'
    } catch {
        screenState.value = 'ERROR'
        errorMessage.value = t('APA102_32')
    } finally {
        loading.value = false
    }
}

function markDirty() {
    if (screenState.value === 'LOADED') {
        screenState.value = 'DIRTY'
    }
}

export function onFieldChange() {
    markDirty()
}

function validate(): boolean {
    const errors: Record<string, string> = {}

    if (!thresholdsValid.value) {
        errors['thresholds'] = t('APA102_9')
        if (formStale.value.freshMaxDays < 0) {
            errors['freshMaxDays'] = t('APA102_10')
        }
    }

    if (formDefaults.value.defaultCreditLimit < 0) {
        errors['defaultCreditLimit'] = t('APA102_29')
    }
    if (formDefaults.value.defaultPaymentDays < 1 || formDefaults.value.defaultPaymentDays > 365) {
        errors['defaultPaymentDays'] = t('APA102_30')
    }

    if (!recipientsValid.value) {
        errors['recipients'] = t('APA102_25')
    }

    formErrors.value = errors
    return Object.keys(errors).length === 0
}

export async function save() {
    if (!validate()) {
        screenState.value = 'ERROR'
        errorMessage.value = t('APA102_33')
        return
    }
    screenState.value = 'SAVING'
    try {
        await new Promise(r => setTimeout(r, 400))
        settings.value = {
            id: 'settings-001',
            companyId: 'cmp-001',
            staleThresholds: {...formStale.value},
            agingBuckets: [...formBuckets.value],
            notificationSettings: {
                emailOnBreach: formNotifications.value.emailOnBreach,
                recipients: recipientsArray.value,
                dashboardBadge: formNotifications.value.dashboardBadge,
            },
            defaultParameters: {...formDefaults.value},
            updatedAt: new Date().toISOString(),
            updatedBy: 'user-001',
        }
        showToastMsg(t('APA102_31'), 'success')
        screenState.value = 'SAVED'
        setTimeout(() => {
            screenState.value = 'LOADED'
        }, 1500)
    } catch {
        screenState.value = 'ERROR'
        errorMessage.value = t('APA102_33')
    }
}

export function cancel() {
    if (settings.value) {
        formStale.value = {...settings.value.staleThresholds}
        formBuckets.value = [...settings.value.agingBuckets]
        formNotifications.value = {
            emailOnBreach: settings.value.notificationSettings.emailOnBreach,
            recipients: settings.value.notificationSettings.recipients.join(', '),
            dashboardBadge: settings.value.notificationSettings.dashboardBadge,
        }
        formDefaults.value = {...settings.value.defaultParameters}
    }
    formErrors.value = {}
    screenState.value = 'LOADED'
}

export function askReset() {
    showResetConfirm.value = true
}

export async function confirmReset() {
    showResetConfirm.value = false
    screenState.value = 'RESETTING'
    try {
        await new Promise(r => setTimeout(r, 300))
        const defaults = APARSettingsService.getDefaults()
        settings.value = defaults
        formStale.value = {...defaults.staleThresholds}
        formBuckets.value = [...defaults.agingBuckets]
        formNotifications.value = {
            emailOnBreach: defaults.notificationSettings.emailOnBreach,
            recipients: defaults.notificationSettings.recipients.join(', '),
            dashboardBadge: defaults.notificationSettings.dashboardBadge,
        }
        formDefaults.value = {...defaults.defaultParameters}
        showToastMsg(t('APA102_35'), 'success')
        screenState.value = 'LOADED'
    } catch {
        screenState.value = 'ERROR'
        errorMessage.value = t('APA102_33')
    }
}

export function cancelReset() {
    showResetConfirm.value = false
}

export async function retry() {
    await loadData()
}

export function goBack() {
    if (typeof window !== 'undefined') {
        window.history.back()
    }
}

export function showToastMsg(msg: string, type: 'success' | 'error' = 'success') {
    toastMessage.value = msg
    toastType.value = type
    showToast.value = true
    setTimeout(() => {
        showToast.value = false
    }, 3000)
}

// ============================================================
// LAYER 7: FORMAT HELPERS
// ============================================================

export function formatVND(amount: number): string {
    if (amount >= 1_000_000_000) {
        return (amount / 1_000_000_000).toFixed(1) + ' tỷ'
    }
    if (amount >= 1_000_000) {
        return (amount / 1_000_000).toFixed(1) + ' triệu'
    }
    return amount.toLocaleString('vi-VN') + ' đ'
}

export function bucketLabel(bucket: AgingBucketDefinition['bucketId']): string {
    const map: Record<AgingBucketDefinition['bucketId'], string> = {
        CURRENT: 'CURRENT',
        PD1_30: 'PD1_30',
        PD31_60: 'PD31_60',
        PD61_90: 'PD61_90',
        PD90P: 'PD90P',
    }
    return map[bucket]
}

export function isBucketReadOnly(bucketId: AgingBucketDefinition['bucketId']): boolean {
    return bucketId === 'CURRENT' || bucketId === 'PD90P'
}
