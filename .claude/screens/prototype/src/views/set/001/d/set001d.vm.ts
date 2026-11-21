import {currentLang} from '@/composables/useLanguage'
import {computed, ref} from 'vue'

// ============================================================
// LAYER 1: I18N
// ============================================================
export const i18n = {
    vi: {
        'SET001D_1': 'Xác nhận mật khẩu',
        'SET001D_10': 'Phương thức',
        'SET001D_11': 'Số điện thoại nhận mã',
        'SET001D_12': '2FA chưa bật',
        'SET001D_13': '2FA đã bật',
        'SET001D_14': 'Hủy',
        'SET001D_15': 'Không thể thu hồi phiên hiện tại',
        'SET001D_16': 'Đổi mật khẩu',
        'SET001D_17': 'Thay đổi số điện thoại',
        'SET001D_18': 'Hiện tại',
        'SET001D_19': 'Vùng nguy hiểm',
        'SET001D_2': 'Mật khẩu hiện tại',
        'SET001D_20': 'Xóa tài khoản',
        'SET001D_21': 'Tắt 2FA',
        'SET001D_22': 'Bật 2FA',
        'SET001D_23': 'Đã xảy ra lỗi',
        'SET001D_24': 'Đang tải...',
        'SET001D_25': 'Tối đa 5 phiên hoạt động',
        'SET001D_26': 'Mã OTP đã hết hạn (5 phút). Gửi lại mã.',
        'SET001D_27': 'Mã OTP không đúng (6 chữ số)',
        'SET001D_28': 'Ít nhất 8 ký tự, bao gồm chữ hoa, chữ thường và số',
        'SET001D_29': 'Mật khẩu mới không khớp',
        'SET001D_3': 'Thiết bị',
        'SET001D_30': 'Mật khẩu đã dùng trong 5 lần gần nhất',
        'SET001D_31': 'Thu hồi tất cả',
        'SET001D_32': 'Thu hồi',
        'SET001D_33': 'Lưu thay đổi',
        'SET001D_34': 'Mật khẩu đã thay đổi. Các phiên khác đã bị đăng xuất.',
        'SET001D_35': 'Cập nhật thành công',
        'SET001D_36': 'Xác thực',
        'SET001D_37': 'Mật khẩu hiện tại không đúng',
        'SET001D_38': 'Phiên đăng nhập',
        'SET001D_39': 'Vùng nguy hiểm',
        'SET001D_4': 'IP',
        'SET001D_40': 'Mật khẩu',
        'SET001D_41': 'Xác thực hai yếu tố',
        'SET001D_5': 'Hoạt động lần cuối',
        'SET001D_6': 'Mật khẩu mới',
        'SET001D_7': 'Mã xác thực OTP',
        'SET001D_8': 'Phiên đăng nhập',
        'SET001D_9': 'Xác thực hai yếu tố'
    },
    en: {
        'SET001D_1': 'Confirm Password',
        'SET001D_10': 'Method',
        'SET001D_11': 'Phone Number',
        'SET001D_12': '2FA Disabled',
        'SET001D_13': '2FA Enabled',
        'SET001D_14': 'Cancel',
        'SET001D_15': 'Cannot revoke current session',
        'SET001D_16': 'Change Password',
        'SET001D_17': 'Change Phone',
        'SET001D_18': 'Current',
        'SET001D_19': 'Danger Zone',
        'SET001D_2': 'Current Password',
        'SET001D_20': 'Delete Account',
        'SET001D_21': 'Disable 2FA',
        'SET001D_22': 'Enable 2FA',
        'SET001D_23': 'Error Occurred',
        'SET001D_24': 'Loading...',
        'SET001D_25': 'Maximum 5 active sessions',
        'SET001D_26': 'OTP expired (5 minutes). Resend code.',
        'SET001D_27': 'Invalid OTP (6 digits)',
        'SET001D_28': 'At least 8 characters, including uppercase, lowercase and number',
        'SET001D_29': 'Password mismatch',
        'SET001D_3': 'Device',
        'SET001D_30': 'Password reused',
        'SET001D_31': 'Revoke All',
        'SET001D_32': 'Revoke Session',
        'SET001D_33': 'Save Changes',
        'SET001D_34': 'Password changed, other sessions logged out',
        'SET001D_35': 'Updated Successfully',
        'SET001D_36': 'Verify OTP',
        'SET001D_37': 'Wrong current password',
        'SET001D_38': 'Active Sessions',
        'SET001D_39': 'Danger Zone',
        'SET001D_4': 'IP',
        'SET001D_40': 'Password',
        'SET001D_41': 'Two-Factor Authentication',
        'SET001D_5': 'Last Active',
        'SET001D_6': 'New Password',
        'SET001D_7': 'OTP',
        'SET001D_8': 'Active Sessions',
        'SET001D_9': 'Two-Factor Authentication'
    }
}

export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export function setLang(_lang: 'vi' | 'en') {
    // Language is managed by the shared store in useLanguage.ts
    // This is kept for backward compatibility
}

// ============================================================
// LAYER 2: DOMAIN TYPES (from SPEC §7.1.2)
// ============================================================
export interface ChangePasswordDTO {
    currentPassword: string
    newPassword: string
    confirmPassword: string
}

export interface TwoFactorSettingsDTO {
    enabled: boolean
    method: 'SMS' | 'APP'
    phone?: string
    lastEnabledAt?: string
}

export interface OtpRequestDTO {
    phone: string
    purpose: 'ENABLE_2FA' | 'DISABLE_2FA' | 'PASSWORD_CHANGE'
}

export interface VerifyOTPRequestDTO {
    otp: string
}

export interface SessionDTO {
    id: string
    userId: string
    device: string
    browser: string
    os: string
    ipAddress: string
    userAgent: string
    isCurrent: boolean
    createdAt: string
    expiresAt: string
    lastActiveAt: string
}

// ============================================================
// LAYER 3: MOCK DATA SOURCE (ALGO functions)
// ============================================================
// Mock data based on SPEC ASCII wireframe
function getMockSecuritySettings(): TwoFactorSettingsDTO {
    return {
        enabled: true,
        method: 'SMS',
        phone: '090****567',
        lastEnabledAt: '2026-09-10'
    }
}

function getMockSessions(): SessionDTO[] {
    return [
        {
            id: 'sess001',
            userId: 'user001',
            device: 'Chrome - Windows',
            browser: 'Chrome',
            os: 'Windows 10',
            ipAddress: '192.168.1.1',
            userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
            isCurrent: true,
            createdAt: '2026-09-19T10:30:00Z',
            expiresAt: '2026-09-26T10:30:00Z',
            lastActiveAt: '2026-09-19T10:30:00Z'
        },
        {
            id: 'sess002',
            userId: 'user001',
            device: 'Safari - macOS',
            browser: 'Safari',
            os: 'macOS Ventura',
            ipAddress: '192.168.1.2',
            userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 13_6) AppleWebKit/605.1.15',
            isCurrent: false,
            createdAt: '2026-09-18T15:00:00Z',
            expiresAt: '2026-09-25T15:00:00Z',
            lastActiveAt: '2026-09-18T15:00:00Z'
        }
    ]
}

// Mock ALGO functions (as per SPEC §10)
// In a real implementation, these would call the domain layer
export function ALGO_GET_SECURITY_SETTINGS(): TwoFactorSettingsDTO {
    return getMockSecuritySettings()
}

export function ALGO_GET_SESSIONS(): SessionDTO[] {
    return getMockSessions()
}

export function ALGO_CHANGE_PASSWORD(_dto: ChangePasswordDTO): void {
    // Mock implementation: domain-layer placeholder, UI flow handled by onChangePasswordClick
}

export function ALGO_SEND_OTP(_dto: OtpRequestDTO): void {
    // Mock implementation: domain-layer placeholder, UI flow handled by onSendOtpClick
}

export function ALGO_VERIFY_AND_ENABLE_2FA(_dto: VerifyOTPRequestDTO): TwoFactorSettingsDTO {
    // Mock: after verifying OTP, return updated settings with enabled true
    const settings = getMockSecuritySettings()
    settings.enabled = true
    return settings
}

export function ALGO_DISABLE_2FA(_currentPassword: string): void {
    // Mock implementation: domain-layer placeholder, UI flow handled by onDisable2FaClick
}

export function ALGO_REVOKE_SESSION(_sessionId: string): void {
    // Mock implementation: domain-layer placeholder, UI flow handled by onRevokeSessionClick
}

export function ALGO_REVOKE_ALL_SESSIONS(_exceptSessionId: string): void {
    // Mock implementation: domain-layer placeholder, UI flow handled by onRevokeAllSessionsClick
}

// ============================================================
// LAYER 4: SCREEN STATE & ACTIONS
// ============================================================
export const state = ref<'LOADING' | 'LOADED' | 'PASSWORD_DIRTY' | 'CHANGING_PASSWORD' | 'PASSWORD_CHANGED' | 'ENABLING_2FA' | 'DISABLING_2FA' | 'REVOKING_SESSION' | 'ERROR'>('LOADING')

export const password = ref<ChangePasswordDTO>({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
})

export const twoFactor = ref<TwoFactorSettingsDTO>({
    enabled: false,
    method: 'SMS',
    phone: undefined
})

export const otp = ref<string>('')

export const sessions = ref<SessionDTO[]>([])

export const errorMessage = ref<string | null>(null)

export const successMessage = ref<string | null>(null)

// Loading state for individual sections
export const loadingSecurity = ref(false)
export const loadingSessions = ref(false)

// Initialize data on mount
export function initialize() {
    loadSecuritySettings()
    loadSessions()
}

export function loadSecuritySettings() {
    loadingSecurity.value = true
    try {
        // In real app: call API via ALGO_GET_SECURITY_SETTINGS
        twoFactor.value = ALGO_GET_SECURITY_SETTINGS()
        loadingSecurity.value = false
        // If both security and sessions are loaded, set state to LOADED
        if (!loadingSessions.value) {
            state.value = 'LOADED'
        }
    } catch (e) {
        loadingSessions.value = false
        errorMessage.value = 'Failed to load sessions'
        state.value = 'ERROR'
    }
}


export function loadSessions() {
    loadingSessions.value = true
    try {
        // In real app: call API via ALGO_GET_SESSIONS
        sessions.value = ALGO_GET_SESSIONS()
        loadingSessions.value = false
        // If both security and sessions are loaded, set state to LOADED
        if (!loadingSecurity.value) {
            state.value = 'LOADED'
        }
    } catch (e) {
        loadingSessions.value = false
        errorMessage.value = 'Failed to load sessions'
        state.value = 'ERROR'
    }
}


// Password change handlers
export function onCurrentPasswordChange(e: Event) {
    const target = e.target as HTMLInputElement
    password.value.currentPassword = target.value
    if (state.value === 'LOADED') {
        state.value = 'PASSWORD_DIRTY'
    }
}

export function onNewPasswordChange(e: Event) {
    const target = e.target as HTMLInputElement
    password.value.newPassword = target.value
    if (state.value === 'LOADED') {
        state.value = 'PASSWORD_DIRTY'
    }
}

export function onConfirmPasswordChange(e: Event) {
    const target = e.target as HTMLInputElement
    password.value.confirmPassword = target.value
    if (state.value === 'LOADED') {
        state.value = 'PASSWORD_DIRTY'
    }
}

export function onChangePasswordClick() {
    state.value = 'CHANGING_PASSWORD'
    // In real app: call API via ALGO_CHANGE_PASSWORD
    ALGO_CHANGE_PASSWORD(password.value)
    // Mock success
    setTimeout(() => {
        password.value = {currentPassword: '', newPassword: '', confirmPassword: ''}
        state.value = 'PASSWORD_CHANGED'
        successMessage.value = 'Password changed successfully'
        // After showing success, reset to LOADED after a short delay
        setTimeout(() => {
            successMessage.value = null
            state.value = 'LOADED'
        }, 2000)
    }, 1000)
}

// 2FA handlers
export function onTwoFactorToggle() {
    if (!twoFactor.value.enabled) {
        // Turning on 2FA: send OTP
        state.value = 'ENABLING_2FA'
        const dto: OtpRequestDTO = {
            phone: twoFactor.value.phone || '',
            purpose: 'ENABLE_2FA'
        }
        ALGO_SEND_OTP(dto)
    } else {
        // Turning off 2FA: requires password confirmation
        // We'll handle this in the disable 2FA button click
    }
}

export function onSendOtpClick() {
    state.value = 'ENABLING_2FA'
    const dto: OtpRequestDTO = {
        phone: twoFactor.value.phone || '',
        purpose: 'ENABLE_2FA'
    }
    ALGO_SEND_OTP(dto)
}

export function onOtpInput(e: Event) {
    const target = e.target as HTMLInputElement
    otp.value = target.value
}

export function onVerifyOtpClick() {
    // In real app: call API via ALGO_VERIFY_AND_ENABLE_2FA
    const dto: VerifyOTPRequestDTO = {
        otp: otp.value
    }
    const result = ALGO_VERIFY_AND_ENABLE_2FA(dto)
    twoFactor.value = result
    otp.value = ''
    state.value = 'LOADED'
    successMessage.value = '2FA enabled successfully'
    setTimeout(() => {
        successMessage.value = null
    }, 2000)
}

export function onDisable2FaClick() {
    state.value = 'DISABLING_2FA'
    // In real app: call API via ALGO_DISABLE_2FA
    ALGO_DISABLE_2FA(password.value.currentPassword)
    // Mock success
    setTimeout(() => {
        twoFactor.value.enabled = false
        twoFactor.value.phone = undefined
        state.value = 'LOADED'
        successMessage.value = '2FA disabled successfully'
        setTimeout(() => {
            successMessage.value = null
        }, 2000)
    }, 1000)
}

// Session handlers
export function onRevokeSessionClick(sessionId: string) {
    state.value = 'REVOKING_SESSION'
    // In real app: call API via ALGO_REVOKE_SESSION
    ALGO_REVOKE_SESSION(sessionId)
    // Mock success: remove session from list
    setTimeout(() => {
        sessions.value = sessions.value.filter(s => s.id !== sessionId)
        state.value = 'LOADED'
        successMessage.value = 'Session revoked successfully'
        setTimeout(() => {
            successMessage.value = null
        }, 2000)
    }, 1000)
}

export function onRevokeAllSessionsClick() {
    // In real app: call API via ALGO_REVOKE_ALL_SESSIONS
    const currentSessionId = sessions.value.find(s => s.isCurrent)?.id
    if (currentSessionId) {
        ALGO_REVOKE_ALL_SESSIONS(currentSessionId)
        // Mock success: keep only current session
        setTimeout(() => {
            sessions.value = sessions.value.filter(s => s.isCurrent)
            state.value = 'LOADED'
            successMessage.value = 'All other sessions revoked successfully'
            setTimeout(() => {
                successMessage.value = null
            }, 2000)
        }, 1000)
    }
}

// Danger zone handler
export function onDeleteAccountClick() {
    // In real app: this would be a serious action requiring confirmation
    // For prototype, we just show an error (as it's i18n-only and not implemented)
    errorMessage.value = 'Account deletion is not implemented in this prototype'
    state.value = 'ERROR'
}

// Placeholder for changing phone number - not implemented in this prototype
export function onChangePhoneClick() {
    // This would navigate to a phone change screen in a real implementation
    alert('Chức năng thay đổi số điện thoại chưa được triển khai trong phiên bản nguyên mẫu')
}

// Retry handler
export function onRetryClick() {
    initialize()
}

// ============================================================
// COMPUTED & HELPERS
// ============================================================
export const isLoading = computed(() => state.value === 'LOADING')
export const isLoaded = computed(() => state.value === 'LOADED')
export const isPasswordDirty = computed(() => state.value === 'PASSWORD_DIRTY')
export const isChangingPassword = computed(() => state.value === 'CHANGING_PASSWORD')
export const isPasswordChanged = computed(() => state.value === 'PASSWORD_CHANGED')
export const isEnabling2Fa = computed(() => state.value === 'ENABLING_2FA')
export const isDisabling2Fa = computed(() => state.value === 'DISABLING_2FA')
export const isRevokingSession = computed(() => state.value === 'REVOKING_SESSION')
export const hasError = computed(() => state.value === 'ERROR')

export const passwordMismatch = computed(() =>
    password.value.newPassword !== password.value.confirmPassword &&
    password.value.newPassword !== '' &&
    password.value.confirmPassword !== ''
)

export const weakPassword = computed(() => {
    const pw = password.value.newPassword
    if (pw.length < 8) return true
    // Check for at least one uppercase, one lowercase, one number
    const hasUpper = /[A-Z]/.test(pw)
    const hasLower = /[a-z]/.test(pw)
    const hasDigit = /[0-9]/.test(pw)
    return !(hasUpper && hasLower && hasDigit)
})

export const passwordReused = computed(() => {
    // Mock: always false for prototype
    return false
})

export const currentPasswordWrong = computed(() => {
    // Mock: always false for prototype (we don't have real validation)
    return false
})

export const otpInvalid = computed(() => {
    const otpVal = otp.value
    return otpVal.length !== 6 || !/^\d+$/.test(otpVal)
})

export const otpExpired = computed(() => {
    // Mock: always false for prototype
    return false
})

export const canChangePassword = computed(() =>
    !passwordMismatch.value && !weakPassword.value && !passwordReused.value && !currentPasswordWrong.value
)

export const canSendOtp = computed(() =>
    !!twoFactor.value.phone && twoFactor.value.phone.length > 0
)

export const canVerifyOtp = computed(() =>
    otp.value.length === 6 && /^\d+$/.test(otp.value) && !otpInvalid.value && !otpExpired.value
)

export const canDisable2Fa = computed(() =>
    twoFactor.value.enabled && !!password.value.currentPassword && password.value.currentPassword.length > 0
)

// ============================================================
// FORMATTERS (if needed)
// ============================================================
export function formatDate(dateString: string): string {
    const options: Intl.DateTimeFormatOptions = {day: '2-digit', month: '2-digit', year: '2-digit'}
    return new Date(dateString).toLocaleDateString('vi-VN', options)
}

export function formatTime(dateString: string): string {
    return new Date(dateString).toLocaleTimeString('vi-VN', {hour: '2-digit', minute: '2-digit'})
}
