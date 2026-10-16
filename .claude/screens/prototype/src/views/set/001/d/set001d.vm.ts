import {currentLang, setLanguage} from '@/composables/useLanguage'
import {computed, ref} from 'vue'

// ============================================================
// LAYER 1: I18N
// ============================================================
export const i18n = {
    vi: {
        'screenName': 'Bảo mật',
        'fields.currentPassword': 'Mật khẩu hiện tại',
        'fields.newPassword': 'Mật khẩu mới',
        'fields.confirmPassword': 'Xác nhận mật khẩu',
        'fields.twoFactor': 'Xác thực hai yếu tố',
        'fields.sessions': 'Phiên đăng nhập',
        'fields.device': 'Thiết bị',
        'fields.ip': 'IP',
        'fields.lastActive': 'Hoạt động lần cuối',
        'fields.twoFactorMethod': 'Phương thức',
        'fields.twoFactorPhone': 'Số điện thoại nhận mã',
        'fields.otp': 'Mã xác thực OTP',
        'messages.changePassword': 'Đổi mật khẩu',
        'messages.enable2FA': 'Bật 2FA',
        'messages.disable2FA': 'Tắt 2FA',
        'messages.changePhone': 'Thay đổi số điện thoại',
        'messages.revokeSession': 'Thu hồi',
        'messages.revokeAll': 'Thu hồi tất cả',
        'messages.deleteAccount': 'Xóa tài khoản',
        'messages.save': 'Lưu thay đổi',
        'messages.cancel': 'Hủy',
        'messages.loading': 'Đang tải...',
        'messages.error': 'Đã xảy ra lỗi',
        'messages.success': 'Cập nhật thành công',
        'messages.passwordHint': 'Ít nhất 8 ký tự, bao gồm chữ hoa, chữ thường và số',
        'messages.2FAEnabled': '2FA đã bật',
        'messages.2FADisabled': '2FA chưa bật',
        'messages.currentSession': 'Hiện tại',
        'messages.dangerZone': 'Vùng nguy hiểm',
        'messages.verifyOtp': 'Xác thực',
        'messages.otpExpired': 'Mã OTP đã hết hạn (5 phút). Gửi lại mã.',
        'messages.otpInvalid': 'Mã OTP không đúng (6 chữ số)',
        'messages.wrongCurrentPwd': 'Mật khẩu hiện tại không đúng',
        'messages.passwordReused': 'Mật khẩu đã dùng trong 5 lần gần nhất',
        'messages.sessionsInvalidated': 'Mật khẩu đã thay đổi. Các phiên khác đã bị đăng xuất.',
        'messages.cannotRevokeCurrent': 'Không thể thu hồi phiên hiện tại',
        'messages.maxSessions': 'Tối đa 5 phiên hoạt động',
        'messages.passwordMismatch': 'Mật khẩu mới không khớp',
        'sections.password': 'Mật khẩu',
        'sections.twoFactorAuth': 'Xác thực hai yếu tố',
        'sections.activeSessions': 'Phiên đăng nhập',
        'sections.dangerZone': 'Vùng nguy hiểm'
        'SET001D_CH_A_C_PHI_N_NG_NH_P': 'Chưa có phiên đăng nhập nào',
        'SET001D_KH_NG_TH_THU_H_I_PHI': 'Không thể thu hồi phiên hiện tại',
        'SET001D_M_X_C_TH_C': 'Mã xác thực',
        'SET001D_M_T_KH_U_M_I_KH_NG_K': 'Mật khẩu mới không khớp',
        'SET001D_ANG_G_I': 'Đang gửi...',
        'SET001D_ANG_I': 'Đang đổi...',
    },
    en: {
        'screenName': 'Security',
        'fields.currentPassword': 'Current Password',
        'fields.newPassword': 'New Password',
        'fields.confirmPassword': 'Confirm Password',
        'fields.twoFactor': 'Two-Factor Authentication',
        'fields.sessions': 'Active Sessions',
        'fields.device': 'Device',
        'fields.ip': 'IP',
        'fields.lastActive': 'Last Active',
        'fields.twoFactorMethod': 'Method',
        'fields.twoFactorPhone': 'Phone Number',
        'fields.otp': 'OTP',
        'messages.changePassword': 'Change Password',
        'messages.enable2FA': 'Enable 2FA',
        'messages.disable2FA': 'Disable 2FA',
        'messages.changePhone': 'Change Phone',
        'messages.revokeSession': 'Revoke Session',
        'messages.revokeAll': 'Revoke All',
        'messages.deleteAccount': 'Delete Account',
        'messages.save': 'Save Changes',
        'messages.cancel': 'Cancel',
        'messages.loading': 'Loading...',
        'messages.error': 'Error Occurred',
        'messages.success': 'Updated Successfully',
        'messages.passwordHint': 'At least 8 characters, including uppercase, lowercase and number',
        'messages.2FAEnabled': '2FA Enabled',
        'messages.2FADisabled': '2FA Disabled',
        'messages.currentSession': 'Current',
        'messages.dangerZone': 'Danger Zone',
        'messages.verifyOtp': 'Verify OTP',
        'messages.otpExpired': 'OTP expired (5 minutes). Resend code.',
        'messages.otpInvalid': 'Invalid OTP (6 digits)',
        'messages.wrongCurrentPwd': 'Wrong current password',
        'messages.passwordReused': 'Password reused',
        'messages.sessionsInvalidated': 'Password changed, other sessions logged out',
        'messages.cannotRevokeCurrent': 'Cannot revoke current session',
        'messages.maxSessions': 'Maximum 5 active sessions',
        'messages.passwordMismatch': 'Password mismatch',
        'sections.password': 'Password',
        'sections.twoFactorAuth': 'Two-Factor Authentication',
        'sections.activeSessions': 'Active Sessions',
        'sections.dangerZone': 'Danger Zone'
        'SET001D_CH_A_C_PHI_N_NG_NH_P': 'Chưa có phiên đăng nhập nào',
        'SET001D_KH_NG_TH_THU_H_I_PHI': 'Không thể thu hồi phiên hiện tại',
        'SET001D_M_X_C_TH_C': 'Mã xác thực',
        'SET001D_M_T_KH_U_M_I_KH_NG_K': 'Mật khẩu mới không khớp',
        'SET001D_ANG_G_I': 'Đang gửi...',
        'SET001D_ANG_I': 'Đang đổi...',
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

export function ALGO_CHANGE_PASSWORD(dto: ChangePasswordDTO): void {
    // Mock implementation: just reset the form and show success
    // In reality, this would call an API
    console.log('Change password called with:', dto)
}

export function ALGO_SEND_OTP(dto: OtpRequestDTO): void {
    console.log('Send OTP called with:', dto)
}

export function ALGO_VERIFY_AND_ENABLE_2FA(_dto: VerifyOTPRequestDTO): TwoFactorSettingsDTO {
    // Mock: after verifying OTP, return updated settings with enabled true
    const settings = getMockSecuritySettings()
    settings.enabled = true
    return settings
}

export function ALGO_DISABLE_2FA(currentPassword: string): void {
    console.log('Disable 2FA called with password:', currentPassword)
}

export function ALGO_REVOKE_SESSION(sessionId: string): void {
    console.log('Revoke session called with id:', sessionId)
}

export function ALGO_REVOKE_ALL_SESSIONS(exceptSessionId: string): void {
    console.log('Revoke all sessions except:', exceptSessionId)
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
        password.value = { currentPassword: '', newPassword: '', confirmPassword: '' }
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
    // In a real app, this would open a phone-change flow (OTP verification, etc.).
    // For this prototype, surface a clear "not implemented" state to the user
    // rather than silently doing nothing.
    errorMessage.value = 'Phone change is not implemented in this prototype'
    state.value = 'ERROR'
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
    const options: Intl.DateTimeFormatOptions = { day: '2-digit', month: '2-digit', year: '2-digit' }
    return new Date(dateString).toLocaleDateString('vi-VN', options)
}

export function formatTime(dateString: string): string {
    return new Date(dateString).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
}