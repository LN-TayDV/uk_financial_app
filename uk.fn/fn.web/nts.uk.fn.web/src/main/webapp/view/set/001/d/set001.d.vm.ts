/**
 * SET 001 — D: Bảo mật (Mật khẩu / 2FA / Phiên đăng nhập / Vùng nguy hiểm)
 *
 * Port từ `.claude/screens/prototype/src/views/set/001/d/set001d.vm.ts` sang
 * contract `uk.vue` MVVM (`@Bean` + `ScreenModel` + `getModel('SET001_D')`).
 *
 * Backend: mock — prototype dùng các `ALGO_*` in-memory. SPEC §7.2 yêu cầu
 *   `POST /api/auth/change-password`, `POST /api/auth/2fa/*`,
 *   `GET|DELETE /api/sessions` — chưa tồn tại (GAP-SET001D-01).
 *
 * Business rule:
 *   - BR-SET001D-01 — mật khẩu mới tối thiểu 8 ký tự, có hoa + thường + số.
 *   - BR-SET001D-02 — `newPassword` phải khớp `confirmPassword`.
 *   - BR-SET001D-03 — OTP đúng 6 chữ số, hết hạn 5 phút.
 *   - BR-SET001D-04 — không thu hồi được phiên hiện tại.
 *   - BR-SET001D-05 — đổi mật khẩu thành công → đăng xuất mọi phiên khác.
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';

// ============ Types ============

export type ScreenState =
    | 'INITIAL'
    | 'LOADING'
    | 'LOADED'
    | 'PASSWORD_DIRTY'
    | 'CHANGING_PASSWORD'
    | 'PASSWORD_CHANGED'
    | 'ENABLING_2FA'
    | 'DISABLING_2FA'
    | 'REVOKING_SESSION'
    | 'ERROR';

export interface ChangePasswordDTO {
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
}

export type TwoFactorMethod = 'SMS' | 'APP';

export interface TwoFactorSettingsDTO {
    enabled: boolean;
    method: TwoFactorMethod;
    phone?: string;
    lastEnabledAt?: string;
}

export type OtpPurpose = 'ENABLE_2FA' | 'DISABLE_2FA' | 'PASSWORD_CHANGE';

export interface SessionDTO {
    id: string;
    device: string;
    browser: string;
    os: string;
    ipAddress: string;
    isCurrent: boolean;
    createdAt: string;
    expiresAt: string;
    lastActiveAt: string;
}

// ============ Constants ============

export const SET001D_MSG = {
    loading: 'SET001D_24',
    error: 'SET001D_23',
    retry: 'SET001D_21',
    success: 'SET001D_35',
    passwordHint: 'SET001D_28',
    passwordMismatch: 'SET001D_29',
    passwordReused: 'SET001D_30',
    wrongCurrentPwd: 'SET001D_37',
    otpInvalid: 'SET001D_27',
    otpExpired: 'SET001D_26',
    cannotRevokeCurrent: 'SET001D_15',
    changePassword: 'SET001D_16',
    changePhone: 'SET001D_17',
    enable2FA: 'SET001D_22',
    disable2FA: 'SET001D_21',
    verifyOtp: 'SET001D_36',
    revokeSession: 'SET001D_32',
    revokeAll: 'SET001D_31',
    deleteAccount: 'SET001D_20',
    dangerZone: 'SET001D_19',
    currentSession: 'SET001D_18',
    sessionsInvalidated: 'SET001D_34',
    maxSessions: 'SET001D_25',
    save: 'SET001D_33',
    cancel: 'SET001D_14',
} as const;

/** BR-SET001D-01 — độ dài tối thiểu mật khẩu. */
export const PASSWORD_MIN = 8;

/** BR-SET001D-03 — độ dài OTP. */
export const OTP_LENGTH = 6;

/** BR-SET001D-03 — thời gian sống OTP (5 phút). */
export const OTP_TTL_MS = 5 * 60 * 1000;

/** Tối đa số phiên hoạt động — prototype `SET001D_25`. */
export const MAX_SESSIONS = 5;

const MOCK_USER_ID = 'usr-001';

/** Mã OTP mock — gửi đi và dùng để xác thực (prototype không có SMS thật). */
export const MOCK_OTP = '123456';

const SET001_D_REG = defineScreenRegistration({
    path: 'set/001/d',
    layout: {screenTitle: 'SET 001'},
});

// ============ ViewModel ============

@Bean(SET001_D_REG)
export class Set001D extends ScreenModel {
    // ---- state ----
    readonly state = ref<ScreenState>('INITIAL');
    readonly password = ref<ChangePasswordDTO>({currentPassword: '', newPassword: '', confirmPassword: ''});
    readonly twoFactor = ref<TwoFactorSettingsDTO>({enabled: false, method: 'SMS'});
    readonly otp = ref('');
    readonly otpSentAt = ref<number | null>(null);
    readonly sessions = ref<SessionDTO[]>([]);
    readonly errorMessage = ref<string | null>(null);
    readonly successMessage = ref<string | null>(null);

    /** Mật khẩu mới nhất đã đổi — phục vụ kiểm tra tái sử dụng (BR-SET001D). */
    lastChangedPassword = '';
    /** Mục đích OTP gần nhất — phục vụ debug/test. */
    lastOtpPurpose: OtpPurpose | null = null;
    /** Danh sách phiên đã thu hồi — phục vụ debug/test. */
    revokedIds: string[] = [];
    /** Mã OTP gửi gần nhất — phục vụ debug/test. */
    lastSentOtp: string | null = null;
    /** Timer thông báo thành công — cần dọn ở `destroy()`. */
    private successTimer: ReturnType<typeof setTimeout> | null = null;

    // ---- computed: section flags ----
    readonly isLoading = computed(() => this.state.value === 'LOADING');
    readonly isLoaded = computed(() => this.state.value === 'LOADED');
    readonly isError = computed(() => this.state.value === 'ERROR');
    readonly isPasswordDirty = computed(() => this.state.value === 'PASSWORD_DIRTY');
    readonly isChangingPassword = computed(() => this.state.value === 'CHANGING_PASSWORD');
    readonly isPasswordChanged = computed(() => this.state.value === 'PASSWORD_CHANGED');
    readonly isEnabling2Fa = computed(() => this.state.value === 'ENABLING_2FA');
    readonly isDisabling2Fa = computed(() => this.state.value === 'DISABLING_2FA');
    readonly isRevokingSession = computed(() => this.state.value === 'REVOKING_SESSION');
    readonly isBusy = computed(() => this.state.value !== 'LOADED' && this.state.value !== 'PASSWORD_DIRTY');

    // ---- computed: password ----
    /** BR-SET001D-02. */
    readonly passwordMismatch = computed(() => {
        const {newPassword, confirmPassword} = this.password.value;
        return newPassword !== '' && confirmPassword !== '' && newPassword !== confirmPassword;
    });

    /** BR-SET001D-01 — rỗng tính là yếu. */
    readonly weakPassword = computed(() => this.isWeak(this.password.value.newPassword));

    readonly canChangePassword = computed(() => {
        const {currentPassword, newPassword} = this.password.value;
        return (
            currentPassword.length > 0 &&
            newPassword.length > 0 &&
            !this.passwordMismatch.value &&
            !this.weakPassword.value
        );
    });

    // ---- computed: 2FA ----
    readonly twoFactorStatusKey = computed(() =>
        this.twoFactor.value.enabled ? 'SET001D_13' : 'SET001D_12',
    );

    readonly canSendOtp = computed(() => (this.twoFactor.value.phone ?? '').length > 0);

    /** BR-SET001D-03. */
    readonly otpInvalid = computed(() => !/^\d{6}$/.test(this.otp.value));

    readonly otpExpired = computed(() => {
        if (this.otpSentAt.value === null) {
            return false;
        }
        return Date.now() - this.otpSentAt.value > OTP_TTL_MS;
    });

    readonly canVerifyOtp = computed(() => !this.otpInvalid.value && !this.otpExpired.value);

    readonly canDisable2Fa = computed(() => this.twoFactor.value.enabled && this.password.value.currentPassword.length > 0);

    // ---- computed: sessions ----
    readonly otherSessions = computed(() => this.sessions.value.filter((s) => !s.isCurrent));
    readonly currentSession = computed(() => this.sessions.value.find((s) => s.isCurrent) ?? null);
    readonly canRevokeAll = computed(() => this.otherSessions.value.length > 0);
    readonly sessionsFull = computed(() => this.sessions.value.length >= MAX_SESSIONS);

    // ---- lifecycle ----
    init(): void {}

    mount(): void {
        this.initialize();
    }

    destroy(): void {
        this.clearSuccessTimer();
    }

    /** Prototype `initialize()` — nạp song song settings + sessions. */
    initialize(): void {
        this.state.value = 'LOADING';
        this.errorMessage.value = null;
        void this.loadData();
    }

    async loadData(): Promise<void> {
        this.state.value = 'LOADING';
        this.errorMessage.value = null;

        try {
            const [settings, list] = await Promise.all([this.fetchSecuritySettings(), this.fetchSessions()]);
            this.twoFactor.value = settings;
            this.sessions.value = list;
            this.state.value = 'LOADED';
        } catch {
            this.state.value = 'ERROR';
            this.errorMessage.value = SET001D_MSG.error;
        }
    }

    async onRetry(): Promise<void> {
        await this.loadData();
    }

    // ---- password ----
    setField(field: keyof ChangePasswordDTO, value: unknown): void {
        this.password.value = {...this.password.value, [field]: typeof value === 'string' ? value : ''};

        if (this.state.value === 'LOADED' || this.state.value === 'PASSWORD_CHANGED') {
            this.state.value = 'PASSWORD_DIRTY';
        }
    }

    async onChangePassword(): Promise<void> {
        if (!this.canChangePassword.value) {
            return;
        }

        this.state.value = 'CHANGING_PASSWORD';
        this.errorMessage.value = null;

        try {
            await this.changePassword(this.password.value);
            this.password.value = {currentPassword: '', newPassword: '', confirmPassword: ''};

            // BR-SET001D-05 — đổi mật khẩu đăng xuất các phiên khác.
            this.sessions.value = this.sessions.value.filter((s) => s.isCurrent);

            this.state.value = 'PASSWORD_CHANGED';
            this.showSuccess(SET001D_MSG.sessionsInvalidated);

            this.resetToLoadedSoon();
        } catch {
            this.state.value = 'ERROR';
            this.errorMessage.value = SET001D_MSG.error;
        }
    }

    onCancelPassword(): void {
        this.password.value = {currentPassword: '', newPassword: '', confirmPassword: ''};
        this.state.value = 'LOADED';
    }

    // ---- 2FA ----
    setOtp(raw: unknown): void {
        this.otp.value = typeof raw === 'string' ? raw.replace(/\D/g, '').slice(0, OTP_LENGTH) : '';
    }

    /** Prototype `onSendOtpClick()`. */
    async onSendOtp(): Promise<void> {
        if (!this.canSendOtp.value || this.isEnabling2Fa.value) {
            return;
        }

        this.state.value = 'ENABLING_2FA';

        try {
            await this.sendOtp({phone: this.twoFactor.value.phone ?? '', purpose: 'ENABLE_2FA'});
            this.otpSentAt.value = Date.now();
            this.otp.value = '';
            this.state.value = 'LOADED';
        } catch {
            this.state.value = 'ERROR';
            this.errorMessage.value = SET001D_MSG.error;
        }
    }

    async onVerifyOtp(): Promise<void> {
        if (!this.canVerifyOtp.value || this.isEnabling2Fa.value) {
            return;
        }

        this.state.value = 'ENABLING_2FA';

        try {
            this.twoFactor.value = await this.verifyAndEnable2FA({otp: this.otp.value});
            this.otp.value = '';
            this.otpSentAt.value = null;
            this.state.value = 'LOADED';
            this.showSuccess(SET001D_MSG.success);
        } catch {
            this.state.value = 'ERROR';
            this.errorMessage.value = SET001D_MSG.error;
        }
    }

    async onDisable2Fa(): Promise<void> {
        if (!this.canDisable2Fa.value) {
            return;
        }

        this.state.value = 'DISABLING_2FA';

        try {
            await this.disable2FA(this.password.value.currentPassword);
            this.twoFactor.value = {enabled: false, method: this.twoFactor.value.method};
            this.password.value = {currentPassword: '', newPassword: '', confirmPassword: ''};
            this.state.value = 'LOADED';
            this.showSuccess(SET001D_MSG.success);
        } catch {
            this.state.value = 'ERROR';
            this.errorMessage.value = SET001D_MSG.error;
        }
    }

    async onChangePhone(): Promise<void> {
        // Không triển khai ở prototype — SPEC yêu cầu màn riêng.
        this.showSuccess(SET001D_MSG.changePhone);
    }

    // ---- sessions ----
    /** BR-SET001D-04. */
    isSessionCurrent(id: string): boolean {
        return this.sessions.value.find((s) => s.id === id)?.isCurrent === true;
    }

    canRevoke(id: string): boolean {
        return !this.isSessionCurrent(id);
    }

    async onRevokeSession(id: string): Promise<void> {
        if (!this.canRevoke(id)) {
            this.errorMessage.value = SET001D_MSG.cannotRevokeCurrent;
            return;
        }

        this.state.value = 'REVOKING_SESSION';

        try {
            await this.revokeSession(id);
            this.sessions.value = this.sessions.value.filter((s) => s.id !== id);
            this.state.value = 'LOADED';
            this.showSuccess(SET001D_MSG.success);
        } catch {
            this.state.value = 'ERROR';
            this.errorMessage.value = SET001D_MSG.error;
        }
    }

    async onRevokeAllSessions(): Promise<void> {
        const currentId = this.currentSession.value?.id;
        if (!currentId) {
            return;
        }

        this.state.value = 'REVOKING_SESSION';

        try {
            await this.revokeAllSessions(currentId);
            this.sessions.value = this.sessions.value.filter((s) => s.isCurrent);
            this.state.value = 'LOADED';
            this.showSuccess(SET001D_MSG.success);
        } catch {
            this.state.value = 'ERROR';
            this.errorMessage.value = SET001D_MSG.error;
        }
    }

    // ---- danger zone ----
    onDeleteAccount(): void {
        // Chưa triển khai — SPEC yêu cầu xác nhận + grace period.
        this.errorMessage.value = SET001D_MSG.error;
        this.state.value = 'ERROR';
    }

    // ---- formatters ----
    /** Prototype `formatDate()` — ISO → dd/MM/yy. */
    formatDate(dateString: string): string {
        const date = new Date(dateString);

        if (Number.isNaN(date.getTime())) {
            return dateString;
        }

        const dd = String(date.getDate()).padStart(2, '0');
        const mm = String(date.getMonth() + 1).padStart(2, '0');
        const yy = String(date.getFullYear()).slice(-2);
        return `${dd}/${mm}/${yy}`;
    }

    /** Prototype `formatTime()` — ISO → HH:mm. */
    formatTime(dateString: string): string {
        const date = new Date(dateString);

        if (Number.isNaN(date.getTime())) {
            return dateString;
        }

        return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
    }

    // ---- helpers ----
    /** BR-SET001D-01. */
    private isWeak(pw: string): boolean {
        return pw.length < PASSWORD_MIN || !/[A-Z]/.test(pw) || !/[a-z]/.test(pw) || !/\d/.test(pw);
    }

    private showSuccess(key: string): void {
        this.successMessage.value = key;
        this.clearSuccessTimer();
        this.successTimer = setTimeout(() => {
            this.successMessage.value = null;
            this.successTimer = null;
        }, 2000);
    }

    private clearSuccessTimer(): void {
        if (this.successTimer !== null) {
            clearTimeout(this.successTimer);
            this.successTimer = null;
        }
    }

    private resetToLoadedSoon(): void {
        setTimeout(() => {
            if (this.state.value === 'PASSWORD_CHANGED') {
                this.state.value = 'LOADED';
                this.successMessage.value = null;
            }
        }, 2000);
    }

    /**
     * Mock — prototype `ALGO_GET_SECURITY_SETTINGS()`.
     * TODO(BE): thay bằng `GET /api/auth/2fa`.
     */
    private async fetchSecuritySettings(): Promise<TwoFactorSettingsDTO> {
        await new Promise((resolve) => setTimeout(resolve, 300));
        return {
            enabled: true,
            method: 'SMS',
            phone: '090****567',
            lastEnabledAt: '2026-09-10',
        };
    }

    /**
     * Mock — prototype `ALGO_GET_SESSIONS()`.
     * TODO(BE): thay bằng `GET /api/sessions`.
     */
    private async fetchSessions(): Promise<SessionDTO[]> {
        await new Promise((resolve) => setTimeout(resolve, 300));
        return [
            {
                id: 'sess001',
                device: 'Chrome - Windows',
                browser: 'Chrome',
                os: 'Windows 10',
                ipAddress: '192.168.1.1',
                isCurrent: true,
                createdAt: '2026-09-19T10:30:00Z',
                expiresAt: '2026-09-26T10:30:00Z',
                lastActiveAt: '2026-09-19T10:30:00Z',
            },
            {
                id: 'sess002',
                device: 'Safari - macOS',
                browser: 'Safari',
                os: 'macOS Ventura',
                ipAddress: '192.168.1.2',
                isCurrent: false,
                createdAt: '2026-09-18T15:00:00Z',
                expiresAt: '2026-09-25T15:00:00Z',
                lastActiveAt: '2026-09-18T15:00:00Z',
            },
        ];
    }

    /**
     * Mock — prototype `ALGO_CHANGE_PASSWORD()`.
     * TODO(BE): thay bằng `POST /api/auth/change-password`.
     */
    private async changePassword(dto: ChangePasswordDTO): Promise<void> {
        await new Promise((resolve) => setTimeout(resolve, 300));
        this.lastChangedPassword = dto.newPassword;
    }

    /**
     * Mock — prototype `ALGO_SEND_OTP()`.
     * TODO(BE): thay bằng `POST /api/auth/2fa/otp/request`.
     */
    private async sendOtp(dto: {phone: string; purpose: OtpPurpose}): Promise<void> {
        await new Promise((resolve) => setTimeout(resolve, 250));
        this.lastOtpPurpose = dto.purpose;
        this.lastSentOtp = MOCK_OTP;
    }

    /**
     * Mock — prototype `ALGO_VERIFY_AND_ENABLE_2FA()`.
     * TODO(BE): thay bằng `POST /api/auth/2fa/verify`.
     */
    private async verifyAndEnable2FA(dto: {otp: string}): Promise<TwoFactorSettingsDTO> {
        await new Promise((resolve) => setTimeout(resolve, 250));

        if (!/^\d{6}$/.test(dto.otp) || dto.otp !== this.lastSentOtp) {
            throw new Error(SET001D_MSG.otpInvalid);
        }

        return {
            enabled: true,
            method: this.twoFactor.value.method,
            phone: this.twoFactor.value.phone,
            lastEnabledAt: new Date().toISOString().slice(0, 10),
        };
    }

    /**
     * Mock — prototype `ALGO_DISABLE_2FA()`.
     * TODO(BE): thay bằng `POST /api/auth/2fa/disable`.
     */
    private async disable2FA(currentPassword: string): Promise<void> {
        await new Promise((resolve) => setTimeout(resolve, 250));

        if (currentPassword.length === 0) {
            throw new Error(SET001D_MSG.wrongCurrentPwd);
        }
    }

    /**
     * Mock — prototype `ALGO_REVOKE_SESSION()`.
     * TODO(BE): thay bằng `DELETE /api/sessions/{id}`.
     */
    private async revokeSession(id: string): Promise<void> {
        await new Promise((resolve) => setTimeout(resolve, 250));
        this.revokedIds.push(id);
    }

    /**
     * Mock — prototype `ALGO_REVOKE_ALL_SESSIONS()`.
     * TODO(BE): thay bằng `DELETE /api/sessions?except={id}`.
     */
    private async revokeAllSessions(exceptSessionId: string): Promise<void> {
        await new Promise((resolve) => setTimeout(resolve, 250));
        this.revokedIds.push(...this.sessions.value.filter((s) => s.id !== exceptSessionId).map((s) => s.id));
    }

    /** userId hiện tại — dùng cho API thật. */
    protected readonly userId = MOCK_USER_ID;
}