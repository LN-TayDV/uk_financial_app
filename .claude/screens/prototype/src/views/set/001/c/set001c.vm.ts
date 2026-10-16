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
import {currentLang, setLanguage} from '@/composables/useLanguage'

// ============================================================
// LAYER 1: I18N — vi.json (legacy dot-namespace — 31 keys)
// ============================================================
export const i18n = {
    vi: {
        screenName: 'Thông báo',
        fields: {
            emailNotifications: 'Email Notifications',
            pushNotifications: 'Push Notifications',
            smsNotifications: 'SMS Notifications'
        },
        messages: {
            save: 'Lưu thay đổi',
            cancel: 'Hủy',
            restoreDefaults: 'Khôi phục mặc định',
            loading: 'Đang tải...',
            error: 'Đã xảy ra lỗi',
            success: 'Cập nhật thành công'
        },
        sections: {
            email: 'Email',
            push: 'Push',
            sms: 'SMS'
        },
        NOTIFICATIONS: {
            order: 'Thông báo đơn hàng',
            orderDesc: 'Nhận email khi có cập nhật về đơn hàng',
            dividend: 'Thông báo cổ tức',
            dividendDesc: 'Nhận email khi có cổ tức được thanh toán',
            weeklyReport: 'Báo cáo hàng tuần',
            weeklyReportDesc: 'Nhận báo cáo tổng hợp hàng tuần qua email',
            monthlyReport: 'Báo cáo hàng tháng',
            monthlyReportDesc: 'Nhận báo cáo chi tiết hàng tháng',
            promotions: 'Khuyến mãi',
            promotionsDesc: 'Nhận thông tin về ưu đãi và khuyến mãi',
            priceAlert: 'Thông báo giá',
            priceAlertDesc: 'Nhận cảnh báo khi giá đạt ngưỡng',
            news: 'Tin tức thị trường',
            newsDesc: 'Nhận tin tức và cập nhật thị trường',
            otp: 'Thông báo OTP',
            otpDesc: 'Nhận mã xác thực qua SMS',
            security: 'Cảnh báo bảo mật',
            securityDesc: 'Nhận cảnh báo khi có hoạt động bất thường'
        }
    },
    en: {
        screenName: 'Notifications',
        fields: {
            emailNotifications: 'Email Notifications',
            pushNotifications: 'Push Notifications',
            smsNotifications: 'SMS Notifications'
        },
        messages: {
            save: 'Save Changes',
            cancel: 'Cancel',
            restoreDefaults: 'Restore Defaults',
            loading: 'Loading...',
            error: 'Error occurred',
            success: 'Updated successfully'
        },
        sections: {
            email: 'Email',
            push: 'Push',
            sms: 'SMS'
        },
        NOTIFICATIONS: {
            order: 'Order Notifications',
            orderDesc: 'Receive updates about your orders',
            dividend: 'Dividend Notifications',
            dividendDesc: 'Receive notification when dividend is paid',
            weeklyReport: 'Weekly Reports',
            weeklyReportDesc: 'Receive weekly summary report',
            monthlyReport: 'Monthly Reports',
            monthlyReportDesc: 'Receive detailed monthly report',
            promotions: 'Promotions',
            promotionsDesc: 'Receive offers and promotions',
            priceAlert: 'Price Alerts',
            priceAlertDesc: 'Receive alerts when price reaches threshold',
            news: 'Market News',
            newsDesc: 'Receive market news and updates',
            otp: 'OTP Notifications',
            otpDesc: 'Receive verification codes via SMS',
            security: 'Security Alerts',
            securityDesc: 'Receive alerts on unusual activity'
        }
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

export function setLang(lang: 'vi' | 'en') {
    // Delegate to shared language store (singleton in useLanguage.ts).
    setLanguage(lang)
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
        emailOrder: 'orderDesc', emailDividend: 'dividendDesc',
        emailWeeklyReport: 'weeklyReportDesc', emailMonthlyReport: 'monthlyReportDesc', emailPromotions: 'promotionsDesc',
        pushOrder: 'orderDesc', pushDividend: 'dividendDesc',
        pushPriceAlert: 'priceAlertDesc', pushNews: 'newsDesc',
        smsOtp: 'otpDesc', smsSecurity: 'securityDesc'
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
        setTimeout(() => { lastToggledKey.value = null }, 1500)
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
        setTimeout(() => { lastToggledKey.value = null }, 1500)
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
