/**
 * SET-001.c — Notifications Tab (Thông báo)
 * ViewModel — Logic & State
 *
 * SPEC:   .claude/screens/SET/001/c/SPEC.md
 * DOMAIN: .claude/screens/SET/001/c/domain/design.md
 *   - Bounded Context: User Management (Supporting — Generic)
 *   - Use cases: UC-SET001C-001 (getNotificationPreferences) · UC-SET001C-002 (toggle) · UC-SET001C-003 (bulk update)
 *   - ALGO: ALGO-SET001C-001 (read), ALGO-SET001C-002 (toggle), ALGO-SET001C-003 (bulk)
 * ENTITY: .claude/screens/SET/001/c/entity/design.md — NotificationPreferences entity
 *
 * Pattern: SDL-G — Form with Sections (toggle list)
 * Zone: Z-CMD + Z-WORK
 * State: INITIAL → LOADING → LOADED → TOGGLING → ERROR
 *
 * NOTE: This screen uses legacy dot-namespace i18n (fields.*, messages.*, sections.*, NOTIFICATIONS.*)
 * per the existing vi.json — preserved as-is to match the actual i18n SoT.
 */

import {ref} from 'vue'
import {currentLang} from '@/composables/useLanguage'

// ============================================================
// LAYER 1: I18N — vi.json (legacy dot-namespace — 31 keys)
// ============================================================
export const i18n = {
    vi: {
        'SET001C_1': 'Thông báo qua Email',
        'SET001C_10': 'Cập nhật thành công',
        'SET001C_11': 'Email',
        'SET001C_12': 'Push',
        'SET001C_13': 'SMS',
        'SET001C_14': 'Thông báo đơn hàng',
        'SET001C_15': 'Nhận email khi có cập nhật về đơn hàng',
        'SET001C_16': 'Thông báo cổ tức',
        'SET001C_17': 'Nhận email khi có cổ tức được thanh toán',
        'SET001C_18': 'Báo cáo hàng tuần',
        'SET001C_19': 'Nhận báo cáo tổng hợp hàng tuần qua email',
        'SET001C_2': 'Thông báo đẩy',
        'SET001C_20': 'Báo cáo hàng tháng',
        'SET001C_21': 'Nhận báo cáo chi tiết hàng tháng',
        'SET001C_22': 'Khuyến mãi',
        'SET001C_23': 'Nhận thông tin về ưu đãi và khuyến mãi',
        'SET001C_24': 'Thông báo giá',
        'SET001C_25': 'Nhận cảnh báo khi giá đạt ngưỡng',
        'SET001C_26': 'Tin tức thị trường',
        'SET001C_27': 'Nhận tin tức và cập nhật thị trường',
        'SET001C_28': 'Thông báo OTP',
        'SET001C_29': 'Nhận mã xác thực qua SMS',
        'SET001C_3': 'Thông báo SMS',
        'SET001C_30': 'Cảnh báo bảo mật',
        'SET001C_31': 'Nhận cảnh báo khi có hoạt động bất thường',
        'SET001C_4': 'Lưu thay đổi',
        'SET001C_5': 'Hủy',
        'SET001C_6': 'Thử lại',
        'SET001C_7': 'Khôi phục mặc định',
        'SET001C_8': 'Đang tải...',
        'SET001C_9': 'Đã xảy ra lỗi'
    },
    en: {
        'SET001C_1': 'Email Notifications',
        'SET001C_10': 'Updated successfully',
        'SET001C_11': 'Email',
        'SET001C_12': 'Push',
        'SET001C_13': 'SMS',
        'SET001C_14': 'Order Notifications',
        'SET001C_15': 'Receive updates about your orders',
        'SET001C_16': 'Dividend Notifications',
        'SET001C_17': 'Receive notification when dividend is paid',
        'SET001C_18': 'Weekly Reports',
        'SET001C_19': 'Receive weekly summary report',
        'SET001C_2': 'Push Notifications',
        'SET001C_20': 'Monthly Reports',
        'SET001C_21': 'Receive detailed monthly report',
        'SET001C_22': 'Promotions',
        'SET001C_23': 'Receive offers and promotions',
        'SET001C_24': 'Price Alerts',
        'SET001C_25': 'Receive alerts when price reaches threshold',
        'SET001C_26': 'Market News',
        'SET001C_27': 'Receive market news and updates',
        'SET001C_28': 'OTP Notifications',
        'SET001C_29': 'Receive verification codes via SMS',
        'SET001C_3': 'SMS Notifications',
        'SET001C_30': 'Security Alerts',
        'SET001C_31': 'Receive alerts on unusual activity',
        'SET001C_4': 'Save Changes',
        'SET001C_5': 'Cancel',
        'SET001C_6': 'Retry',
        'SET001C_7': 'Restore Defaults',
        'SET001C_8': 'Loading...',
        'SET001C_9': 'Error occurred'
    }
}

export function t(key: string): string {
    const langData = i18n[currentLang.value] as any
    if (key.includes('.')) {
        const parts = key.split('.')
        let cur = langData
        for (const p of parts) {
            if (cur && typeof cur === 'object' && p in cur) {
                cur = cur[p]
            } else {
                return key
            }
        }
        return typeof cur === 'string' ? cur : key
    }
    return langData?.[key] || key
}

export function setLang(_lang: 'vi' | 'en') {
}

// ============================================================
// LAYER 2: DOMAIN TYPES
// ============================================================

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'TOGGLING' | 'ERROR'

/** NotificationPreferencesDTO — per SPEC §7.1 */
export interface NotificationPreferencesDTO {
    userId: string
    emailOrder: boolean
    emailDividend: boolean
    emailWeeklyReport: boolean
    emailMonthlyReport: boolean
    emailPromotions: boolean
    pushOrder: boolean
    pushDividend: boolean
    pushPriceAlert: boolean
    pushNews: boolean
    smsOtp: boolean
    smsSecurity: boolean
    updatedAt: string
}

/** ToggleNotificationDTO — per SPEC §7.1 */
export interface ToggleNotificationDTO {
    key: keyof Omit<NotificationPreferencesDTO, 'userId' | 'updatedAt'>
    value: boolean
}

// ============================================================
// LAYER 3: DOMAIN SERVICE — UC-SET001C-001/002/003
// ============================================================

const DEFAULT_PREFS: Omit<NotificationPreferencesDTO, 'userId' | 'updatedAt'> = {
    emailOrder: true,
    emailDividend: true,
    emailWeeklyReport: true,
    emailMonthlyReport: false,
    emailPromotions: false,
    pushOrder: true,
    pushDividend: true,
    pushPriceAlert: false,
    pushNews: false,
    smsOtp: true,
    smsSecurity: true
}

export class NotificationPreferencesService {

    /**
     * UC-SET001C-001: getNotificationPreferences
     */
    static getPreferences(_userId: string): NotificationPreferencesDTO {
        return {
            userId: _userId,
            ...DEFAULT_PREFS,
            updatedAt: '2026-09-30T10:00:00Z'
        }
    }

    /**
     * UC-SET001C-002: toggleNotificationPreference
     */
    static toggle(_userId: string, dto: ToggleNotificationDTO): NotificationPreferencesDTO {
        const current = this.getPreferences(_userId)
        // BR-SET001C-01: smsOtp must always be true
        if (dto.key === 'smsOtp' && !dto.value) {
            return current
        }
        return {
            ...current,
            [dto.key]: dto.value,
            updatedAt: new Date().toISOString()
        }
    }

    /**
     * UC-SET001C-003: updateNotificationPreferences (bulk / restore defaults)
     */
    static restoreDefaults(_userId: string): NotificationPreferencesDTO {
        return {
            userId: _userId,
            ...DEFAULT_PREFS,
            updatedAt: new Date().toISOString()
        }
    }
}

// ============================================================
// LAYER 4: STATE
// ============================================================

const screenState = ref<ScreenState>('INITIAL')
const prefs = ref<NotificationPreferencesDTO | null>(null)
const errorMessage = ref('')
const lastToggledKey = ref<string | null>(null)

// ============================================================
// LAYER 5: COMPUTED
// ============================================================

const toggleKeys: Array<keyof Omit<NotificationPreferencesDTO, 'userId' | 'updatedAt'>> = [
    'emailOrder', 'emailDividend', 'emailWeeklyReport', 'emailMonthlyReport', 'emailPromotions',
    'pushOrder', 'pushDividend', 'pushPriceAlert', 'pushNews',
    'smsOtp', 'smsSecurity'
]

const emailKeys = ['emailOrder', 'emailDividend', 'emailWeeklyReport', 'emailMonthlyReport', 'emailPromotions'] as const
const pushKeys = ['pushOrder', 'pushDividend', 'pushPriceAlert', 'pushNews'] as const
const smsKeys = ['smsOtp', 'smsSecurity'] as const

const notificationLabel = (key: string): string => {
    const map: Record<string, string> = {
        emailOrder: 'order', emailDividend: 'dividend',
        emailWeeklyReport: 'weeklyReport', emailMonthlyReport: 'monthlyReport', emailPromotions: 'promotions',
        pushOrder: 'order', pushDividend: 'dividend',
        pushPriceAlert: 'priceAlert', pushNews: 'news',
        smsOtp: 'otp', smsSecurity: 'security'
    }
    const labelKey = map[key]
    if (!labelKey) return key
    return (i18n[currentLang.value] as any).NOTIFICATIONS[labelKey] as string
}

const notificationDesc = (key: string): string => {
    const map: Record<string, string> = {
        emailOrder: 'orderDesc',
        emailDividend: 'dividendDesc',
        emailWeeklyReport: 'weeklyReportDesc',
        emailMonthlyReport: 'monthlyReportDesc',
        emailPromotions: 'promotionsDesc',
        pushOrder: 'orderDesc',
        pushDividend: 'dividendDesc',
        pushPriceAlert: 'priceAlertDesc',
        pushNews: 'newsDesc',
        smsOtp: 'otpDesc',
        smsSecurity: 'securityDesc'
    }
    const descKey = map[key]
    if (!descKey) return ''
    return (i18n[currentLang.value] as any).NOTIFICATIONS[descKey] as string
}

function isToggleDisabled(key: string): boolean {
    if (key === 'smsOtp') return true  // BR-SET001C-01: always locked ON
    return false
}

// ============================================================
// LAYER 6: ACTIONS
// ============================================================

async function loadData() {
    screenState.value = 'LOADING'
    errorMessage.value = ''
    try {
        const data = NotificationPreferencesService.getPreferences('usr-001')
        prefs.value = data
        screenState.value = 'LOADED'
    } catch (_e) {
        screenState.value = 'ERROR'
        errorMessage.value = (i18n[currentLang.value].messages.error as string)
    }
}

async function toggle(key: keyof Omit<NotificationPreferencesDTO, 'userId' | 'updatedAt'>, value: boolean) {
    if (isToggleDisabled(key)) return
    screenState.value = 'TOGGLING'
    try {
        const updated = NotificationPreferencesService.toggle('usr-001', {key, value})
        prefs.value = updated
        lastToggledKey.value = key
        screenState.value = 'LOADED'
        setTimeout(() => {
            lastToggledKey.value = null
        }, 1500)
    } catch (_e) {
        screenState.value = 'ERROR'
        errorMessage.value = (i18n[currentLang.value].messages.error as string)
    }
}

async function restoreDefaults() {
    screenState.value = 'TOGGLING'
    try {
        const updated = NotificationPreferencesService.restoreDefaults('usr-001')
        prefs.value = updated
        lastToggledKey.value = 'defaults'
        screenState.value = 'LOADED'
        setTimeout(() => {
            lastToggledKey.value = null
        }, 1500)
    } catch (_e) {
        screenState.value = 'ERROR'
        errorMessage.value = (i18n[currentLang.value].messages.error as string)
    }
}

function retry() {
    loadData()
}

// ============================================================
// EXPORTS
// ============================================================

export {
    screenState,
    prefs,
    errorMessage,
    lastToggledKey,
    toggleKeys,
    emailKeys,
    pushKeys,
    smsKeys,
    notificationLabel,
    notificationDesc,
    isToggleDisabled,
    loadData,
    toggle,
    restoreDefaults,
    retry
}
