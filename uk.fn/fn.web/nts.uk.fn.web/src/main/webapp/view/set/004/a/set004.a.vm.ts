/**
 * SET 004 — A: Cài đặt Bảo mật
 *
 * Port từ `.claude/screens/prototype/src/views/set/004/a/set004.vm.ts` sang
 * contract `uk.vue` MVVM (`@Bean` + `ScreenModel` + `getModel('SET004_A')`).
 *
 * Backend: THẬT — `GET /api/security` + `PUT /api/security/:key`
 * qua ffr.ws.security.security_api.
 *
 * Business rule (SPEC §5): `sessionTimeout` và `passwordExpiry` là số nguyên dương;
 * `ipWhitelist` là danh sách IPv4 phân tách bởi dấu phẩy (để trống = không giới hạn).
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {getDialogService} from 'nts.uk.vue.web';
import {computed, reactive, ref} from 'vue';

// ============ Types ============

export type ScreenState =
    | 'INITIAL'
    | 'LOADING'
    | 'LOADED'
    | 'SAVING'
    | 'SUCCESS'
    | 'ERROR';

/** `SecuritySettingDTO` — SPEC §7.2. */
export interface SecuritySettings {
    twoFactorEnabled: boolean;
    activityLogging: boolean;
    sessionTimeout: number;
    passwordExpiry: number;
    ipWhitelist: string;
}

export type FormErrors = Partial<Record<'sessionTimeout' | 'passwordExpiry' | 'ipWhitelist', string>>;

export type FieldName = keyof FormErrors;

// ============ Constants ============

/** Nhãn thông báo — key i18n, không hardcode chuỗi. */
export const SET004_MSG = {
    loading: 'SET004A_14',
    error: 'SET004A_9',
    success: 'SET004A_24',
    discarded: 'SET004A_4',
    retry: 'SET004A_20',
    errSessionTimeout: 'SET004A_12',
    errPasswordExpiry: 'SET004A_12',
    errIpWhitelist: 'SET004A_12',
} as const;

/** Giá trị mặc định — prototype `BASE_SECURITY`. */
export const BASE_SECURITY: SecuritySettings = {
    twoFactorEnabled: false,
    sessionTimeout: 30,
    passwordExpiry: 90,
    ipWhitelist: '',
    activityLogging: true,
};

/** Giới hạn nghiệp vụ — SPEC §5 (phút / ngày). */
export const LIMITS = {
    sessionTimeoutMin: 5,
    sessionTimeoutMax: 1440,
    passwordExpiryMin: 1,
    passwordExpiryMax: 3650,
} as const;

const SET004_A_REG = defineScreenRegistration({
    path: 'set/004/a',
    layout: {screenTitle: 'SET 004'},
});

// ============ ViewModel ============

@Bean(SET004_A_REG)
export class Set004A extends ScreenModel {
    // ---- state ----
    readonly state = ref<ScreenState>('INITIAL');
    readonly form = reactive<SecuritySettings>({...BASE_SECURITY});
    readonly errors = reactive<FormErrors>({});
    readonly isDirty = ref(false);
    readonly activeError = ref<string | null>(null);

    /** Ảnh chụp lần lưu gần nhất — cơ sở so sánh "dirty" + hủy thay đổi. */
    private original: SecuritySettings = {...BASE_SECURITY};

    // ---- computed ----
    readonly isLoading = computed(() => this.state.value === 'LOADING');
    readonly isSaving = computed(() => this.state.value === 'SAVING');
    readonly isError = computed(() => this.state.value === 'ERROR');

    readonly canSave = computed(
        () => this.isDirty.value && !this.isSaving.value && !this.hasErrors.value,
    );

    readonly hasErrors = computed(() => Object.keys(this.errors).length > 0);

    /** Số IP hợp lệ trong whitelist — dùng cho tóm tắt. */
    readonly ipCount = computed(() => this.parseIpWhitelist().length);

    // ---- lifecycle ----
    init(): void {}

    mount(): void {
        void this.loadData();
    }

    destroy(): void {
        // Không có timer/listener để dọn.
    }

    // ---- data ----
    async loadData(): Promise<void> {
        this.state.value = 'LOADING';
        this.activeError.value = null;

        try {
            const loaded = await this.fetchSettings();
            Object.assign(this.form, loaded);
            this.original = {...loaded};
            this.clearErrors();
            this.isDirty.value = false;
            this.state.value = 'LOADED';
        } catch {
            this.activeError.value = SET004_MSG.error;
            this.state.value = 'ERROR';
        }
    }

    async onRetry(): Promise<void> {
        await this.loadData();
    }

    // ---- validation (SPEC §5) ----
    /** Trả về lỗi theo field; rỗng = hợp lệ. */
    validate(): FormErrors {
        const next: FormErrors = {};

        const timeout = Number(this.form.sessionTimeout);
        if (
            !Number.isInteger(timeout) ||
            timeout < LIMITS.sessionTimeoutMin ||
            timeout > LIMITS.sessionTimeoutMax
        ) {
            next.sessionTimeout = SET004_MSG.errSessionTimeout;
        }

        const expiry = Number(this.form.passwordExpiry);
        if (
            !Number.isInteger(expiry) ||
            expiry < LIMITS.passwordExpiryMin ||
            expiry > LIMITS.passwordExpiryMax
        ) {
            next.passwordExpiry = SET004_MSG.errPasswordExpiry;
        }

        const ipError = this.validateIpWhitelist(this.form.ipWhitelist);
        if (ipError) {
            next.ipWhitelist = ipError;
        }

        return next;
    }

    /** IPv4 hợp lệ hoặc rỗng; phân tách bởi dấu phẩy. */
    private validateIpWhitelist(raw: string): string | null {
        const trimmed = raw.trim();
        if (!trimmed) {
            return null;
        }

        for (const part of trimmed.split(',')) {
            if (!this.isIpv4(part.trim())) {
                return SET004_MSG.errIpWhitelist;
            }
        }
        return null;
    }

    private isIpv4(value: string): boolean {
        const match = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(value);
        if (!match) {
            return false;
        }
        return match.slice(1).every((octet) => Number(octet) <= 255);
    }

    /** Tách whitelist thành danh sách IP đã trim (bỏ phần tử rỗng). */
    parseIpWhitelist(): string[] {
        return this.form.ipWhitelist
            .split(',')
            .map((ip) => ip.trim())
            .filter((ip) => ip.length > 0);
    }

    revalidate(): void {
        this.clearErrors();
        Object.assign(this.errors, this.validate());
    }

    onFieldChange(): void {
        this.revalidate();
        this.isDirty.value = true;
    }

    /** `nts-checkbox` phát `unknown` — chỉ `true` mới bật. */
    onToggle(key: 'twoFactorEnabled' | 'activityLogging', raw: unknown): void {
        this.form[key] = raw === true;
        this.onFieldChange();
    }

    errorFor(field: FieldName): string | undefined {
        return this.errors[field];
    }

    // ---- actions ----
    async onSave(): Promise<void> {
        this.clearErrors();
        const nextErrors = this.validate();
        Object.assign(this.errors, nextErrors);

        if (Object.keys(nextErrors).length > 0) {
            this.state.value = 'ERROR';
            return;
        }

        this.state.value = 'SAVING';
        this.activeError.value = null;

        try {
            const payload: SecuritySettings = {
                twoFactorEnabled: this.form.twoFactorEnabled,
                activityLogging: this.form.activityLogging,
                sessionTimeout: Number(this.form.sessionTimeout),
                passwordExpiry: Number(this.form.passwordExpiry),
                ipWhitelist: this.form.ipWhitelist.trim(),
            };

            await this.saveSettings(payload);

            Object.assign(this.form, payload);
            this.original = {...payload};
            this.isDirty.value = false;
            this.state.value = 'SUCCESS';

            await getDialogService().info({message: SET004_MSG.success});

            setTimeout(() => {
                if (this.state.value === 'SUCCESS') {
                    this.state.value = 'LOADED';
                }
            }, 1500);
        } catch {
            this.activeError.value = SET004_MSG.error;
            this.state.value = 'ERROR';
        }
    }

    async onCancel(): Promise<void> {
        Object.assign(this.form, this.original);
        this.clearErrors();
        this.isDirty.value = false;
        this.activeError.value = null;
        this.state.value = 'LOADED';

        await getDialogService().info({message: SET004_MSG.discarded});
    }

    // ---- helpers ----
    private clearErrors(): void {
        for (const key of Object.keys(this.errors) as FieldName[]) {
            delete this.errors[key];
        }
    }

    /**
     * Lấy cài đặt bảo mật — `GET /api/security`.
     */
    private async fetchSettings(): Promise<SecuritySettings> {
        const res = await fetch('/api/security', {
            method: 'GET',
            headers: {'Content-Type': 'application/json'},
            credentials: 'same-origin',
        });
        if (!res.ok) {
            throw new Error(`[SET004] ${res.status} ${res.statusText}`);
        }
        const data = await res.json();
        const settings = (data?.data ?? data) as Record<string, unknown>;
        return {
            twoFactorEnabled: Boolean(settings.twoFactorEnabled),
            activityLogging: Boolean(settings.activityLogging),
            sessionTimeout: Number(settings.sessionTimeout ?? 30),
            passwordExpiry: Number(settings.passwordExpiry ?? 90),
            ipWhitelist: String(settings.ipWhitelist ?? ''),
        };
    }

    /**
     * Lưu cài đặt bảo mật — `PUT /api/security/:key` cho từng phần tử đã đổi.
     */
    private async saveSettings(payload: SecuritySettings): Promise<void> {
        const changes: Array<{key: string; value: boolean | number | string}> = [
            {key: 'twoFactorEnabled', value: payload.twoFactorEnabled},
            {key: 'activityLogging', value: payload.activityLogging},
            {key: 'sessionTimeout', value: payload.sessionTimeout},
            {key: 'passwordExpiry', value: payload.passwordExpiry},
            {key: 'ipWhitelist', value: payload.ipWhitelist},
        ];
        await Promise.all(
            changes.map(({key, value}) =>
                fetch(`/api/security/${key}`, {
                    method: 'PUT',
                    headers: {'Content-Type': 'application/json'},
                    credentials: 'same-origin',
                    body: JSON.stringify({value}),
                }).then((res) => {
                    if (!res.ok) {
                        throw new Error(`[SET004] PUT ${key} ${res.status} ${res.statusText}`);
                    }
                }),
            ),
        );
    }
}