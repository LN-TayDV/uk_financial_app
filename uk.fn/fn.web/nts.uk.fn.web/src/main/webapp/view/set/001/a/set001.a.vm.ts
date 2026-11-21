/**
 * SET 001 — A: Cài đặt Người dùng
 *
 * Port từ `.claude/screens/prototype/src/views/set/001/a/set001.vm.ts` sang
 * contract `uk.vue` MVVM (`@Bean` + `ScreenModel` + `getModel('SET001_A')`).
 *
 * 4 tab độc lập (profile / preferences / notifications / security), 1 lần lưu chung.
 *
 * Backend: CÓ THẬT một phần.
 *   - `GET /api/v1/auth/me` → danh tính đang đăng nhập (`username`)
 *   - `GET /api/v1/sys/locale` → `dateFormat`, `language`, `currencyCode`
 *   - `PUT /api/v1/sys/locale` → lưu `language` (SPEC §3.3: `PUT /api/preferences/language`)
 *   - `theme` / `timezone` / `notifications` / `security` chưa có field BE → GAP-SET001-01
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {getDialogService} from 'nts.uk.vue.web';
import {computed, reactive, ref} from 'vue';

// ============ Types ============

export type TabId = 'profile' | 'preferences' | 'notifications' | 'security';

export type ScreenState =
    | 'INITIAL'
    | 'LOADING'
    | 'LOADED'
    | 'DIRTY'
    | 'SAVING'
    | 'SUCCESS'
    | 'ERROR';

export type Language = 'vi' | 'en';
export type Theme = 'light' | 'dark';

/** Tab "Hồ sơ" — SPEC §5. */
export interface UserProfile {
    name: string;
    email: string;
    phone: string;
    department: string;
    role: string;
}

/** Tab "Tùy chọn" — SPEC §5. */
export interface Preferences {
    language: Language;
    theme: Theme;
    timezone: string;
    dateFormat: string;
}

/** Tab "Thông báo" — SPEC §5. */
export interface Notifications {
    emailAlerts: boolean;
    pushAlerts: boolean;
    smsEnabled: boolean;
}

/** Tab "Bảo mật" — SPEC §5. */
export interface Security {
    twoFactorEnabled: boolean;
    sessionTimeout: number;
    passwordExpiry: number;
}

export type FormErrors = Partial<Record<'name' | 'email', string>>;

export type FieldName = keyof FormErrors;

/** `GET /api/v1/auth/me`. */
interface AuthMePayload {
    authenticated?: boolean;
    username?: string;
    employeeCode?: string;
}

/** `GET /api/v1/sys/locale` → `data`. */
interface LocalePayload {
    language?: string;
    dateFormat?: string;
}

// ============ Constants ============

export const SYS_API_BASE = '/api/v1/sys';
export const AUTH_API_BASE = '/api/v1/auth';

/** Nhãn thông báo — key i18n, không hardcode chuỗi. */
export const SET001_MSG = {
    loading: 'SET001A_22',
    error: 'SET001A_15',
    success: 'SET001A_39',
    discarded: 'SET001A_3',
    required: 'SET001A_32',
    invalid: 'SET001A_18',
    editProfile: 'SET001A_11',
    changePassword: 'SET001A_5',
    enable2fa: 'SET001A_14',
    errName: 'SET001A_32',
    errEmail: 'SET001A_18',
} as const;

export const EMPTY_PROFILE: UserProfile = {
    name: '',
    email: '',
    phone: '',
    department: '',
    role: '',
};

export const DEFAULT_PREFERENCES: Preferences = {
    language: 'vi',
    theme: 'light',
    timezone: 'Asia/Ho_Chi_Minh',
    dateFormat: 'dd/MM/yyyy',
};

export const DEFAULT_NOTIFICATIONS: Notifications = {
    emailAlerts: true,
    pushAlerts: true,
    smsEnabled: false,
};

export const DEFAULT_SECURITY: Security = {
    twoFactorEnabled: false,
    sessionTimeout: 3600,
    passwordExpiry: 90,
};

/** `nts-combo-box` — `Record<string, string | number | boolean | null>[]`. */
export type SelectOption = Record<string, string | number | boolean | null>;

export const TIMEZONE_OPTIONS: SelectOption[] = [
    {value: 'Asia/Ho_Chi_Minh', text: 'Asia/Ho_Chi_Minh'},
    {value: 'UTC', text: 'UTC'},
];

export const DATE_FORMAT_OPTIONS: SelectOption[] = [
    {value: 'dd/MM/yyyy', text: 'DD/MM/YYYY'},
    {value: 'MM/dd/yyyy', text: 'MM/DD/YYYY'},
    {value: 'yyyy-MM-dd', text: 'YYYY-MM-DD'},
];

/** Nhãn theme — prototype hardcode "Sáng"/"Tối" (bundle không có key tương ứng). */
export const THEME_OPTIONS: SelectOption[] = [
    {value: 'light', text: 'Sáng'},
    {value: 'dark', text: 'Tối'},
];

export const LANGUAGE_OPTIONS: SelectOption[] = [
    {value: 'vi', text: 'SET001A_21'},
    {value: 'en', text: 'SET001A_20'},
];

/** Metadata tab — `labelKey` là key i18n, không hardcode chuỗi. */
export const TABS: ReadonlyArray<{id: TabId; labelKey: string}> = [
    {id: 'profile', labelKey: 'SET001A_29'},
    {id: 'preferences', labelKey: 'SET001A_28'},
    {id: 'notifications', labelKey: 'SET001A_24'},
    {id: 'security', labelKey: 'SET001A_36'},
];

const SET001_A_REG = defineScreenRegistration({
    path: 'set/001/a',
    layout: {screenTitle: 'SET 001'},
});

// ============ ViewModel ============

@Bean(SET001_A_REG)
export class Set001A extends ScreenModel {
    // ---- state ----
    readonly state = ref<ScreenState>('INITIAL');
    readonly activeTab = ref<TabId>('profile');
    readonly profile = reactive<UserProfile>({...EMPTY_PROFILE});
    readonly preferences = reactive<Preferences>({...DEFAULT_PREFERENCES});
    readonly notifications = reactive<Notifications>({...DEFAULT_NOTIFICATIONS});
    readonly security = reactive<Security>({...DEFAULT_SECURITY});
    readonly errors = reactive<FormErrors>({});
    readonly isDirty = ref(false);
    readonly loadError = ref<string | null>(null);
    readonly saveError = ref<string | null>(null);

    // ---- options ----
    readonly tabs = TABS;
    readonly themeOptions = THEME_OPTIONS;
    readonly timezoneOptions = TIMEZONE_OPTIONS;
    readonly dateFormatOptions = DATE_FORMAT_OPTIONS;
    readonly languageOptions = LANGUAGE_OPTIONS;

    /** Ảnh chụp lần lưu gần nhất — cơ sở so sánh "dirty" + hủy thay đổi. */
    private snapshot = {
        profile: {...EMPTY_PROFILE},
        preferences: {...DEFAULT_PREFERENCES},
        notifications: {...DEFAULT_NOTIFICATIONS},
        security: {...DEFAULT_SECURITY},
    };

    // ---- computed ----
    readonly isLoading = computed(() => this.state.value === 'LOADING');
    readonly isSaving = computed(() => this.state.value === 'SAVING');
    readonly isError = computed(() => this.state.value === 'ERROR');

    readonly hasErrors = computed(() => Object.keys(this.errors).length > 0);

    readonly canSave = computed(
        () => this.isDirty.value && !this.hasErrors.value && !this.isSaving.value,
    );

    readonly canCancel = computed(() => this.isDirty.value && !this.isSaving.value);

    /** Băng thông báo lỗi hiện hành — load hay save. */
    readonly activeError = computed(() => this.saveError.value ?? this.loadError.value);

    /** Tiêu đề tab đang mở — tra từ `TABS`, không hardcode. */
    readonly activeTabTitle = computed(() => {
        const tab = TABS.find((t) => t.id === this.activeTab.value);
        return tab ? tab.labelKey : '';
    });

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
        this.loadError.value = null;
        this.saveError.value = null;

        try {
            const [me, locale] = await Promise.all([this.fetchMe(), this.fetchLocale()]);

            Object.assign(this.profile, this.composeProfile(me));
            Object.assign(this.preferences, this.composePreferences(locale));
            Object.assign(this.notifications, DEFAULT_NOTIFICATIONS);
            Object.assign(this.security, DEFAULT_SECURITY);

            this.takeSnapshot();
            this.clearErrors();
            this.isDirty.value = false;
            this.state.value = 'LOADED';
        } catch {
            this.loadError.value = SET001_MSG.error;
            this.state.value = 'ERROR';
        }
    }

    async onRetry(): Promise<void> {
        await this.loadData();
    }

    // ---- tabs ----
    setTab(tab: TabId): void {
        this.activeTab.value = tab;
    }

    // ---- validation (SPEC §5: name/email bắt buộc + đúng định dạng) ----
    validate(): FormErrors {
        const next: FormErrors = {};

        if (!this.profile.name.trim()) {
            next.name = SET001_MSG.errName;
        }

        const email = this.profile.email.trim();
        if (!email) {
            next.email = SET001_MSG.errEmail;
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            next.email = SET001_MSG.errEmail;
        }

        return next;
    }

    revalidate(): void {
        this.clearErrors();
        Object.assign(this.errors, this.validate());
    }

    /** Đánh dấu dirty + revalidate; dùng cho mọi input text. */
    onFieldChange(): void {
        this.revalidate();
        this.isDirty.value = true;
        this.state.value = 'DIRTY';
    }

    onThemeChange(raw: string | number | boolean | null): void {
        this.preferences.theme = (raw === 'dark' ? 'dark' : 'light') as Theme;
        this.onFieldChange();
    }

    onTimezoneChange(raw: string | number | boolean | null): void {
        this.preferences.timezone = String(raw ?? DEFAULT_PREFERENCES.timezone);
        this.onFieldChange();
    }

    onDateFormatChange(raw: string | number | boolean | null): void {
        this.preferences.dateFormat = String(raw ?? DEFAULT_PREFERENCES.dateFormat);
        this.onFieldChange();
    }

    onLanguageChange(raw: string | number | boolean | null): void {
        this.preferences.language = (raw === 'en' ? 'en' : 'vi') as Language;
        this.onFieldChange();
    }

    /** `nts-checkbox` phát `unknown` — chỉ `true` mới bật. */
    onToggleNotification(key: keyof Notifications, raw: unknown): void {
        this.notifications[key] = raw === true;
        this.onFieldChange();
    }

    onToggleSecurity(key: 'twoFactorEnabled', raw: unknown): void {
        this.security[key] = raw === true;
        this.onFieldChange();
    }

    errorFor(field: FieldName): string | undefined {
        return this.errors[field];
    }

    /** Sap xep tab: chỉ đổi tab, không ảnh hưởng dirty. */
    isTabActive(tab: TabId): boolean {
        return this.activeTab.value === tab;
    }

    // ---- actions ----
    /**
     * Lưu. SPEC §3.3 chỉ định nghĩa `PUT /api/preferences/language`;
     * các field khác chưa có BE (GAP-SET001-01) nên chỉ giữ local.
     */
    async onSave(): Promise<void> {
        this.clearErrors();
        const nextErrors = this.validate();
        Object.assign(this.errors, nextErrors);

        if (Object.keys(nextErrors).length > 0) {
            this.state.value = 'ERROR';
            return;
        }

        this.state.value = 'SAVING';
        this.saveError.value = null;

        try {
            await this.putLocaleLanguage(this.preferences.language);

            this.takeSnapshot();
            this.isDirty.value = false;
            this.state.value = 'SUCCESS';

            await getDialogService().info({message: SET001_MSG.success});

            setTimeout(() => {
                if (this.state.value === 'SUCCESS') {
                    this.state.value = 'LOADED';
                }
            }, 1500);
        } catch {
            this.saveError.value = SET001_MSG.error;
            this.state.value = 'ERROR';
        }
    }

    async onCancel(): Promise<void> {
        this.restoreSnapshot();
        this.clearErrors();
        this.isDirty.value = false;
        this.state.value = 'LOADED';

        await getDialogService().info({message: SET001_MSG.discarded});
    }

    /** Edit profile — prototype chỉ mở form; giữ nguyên hành vi (toast). */
    async onEditProfile(): Promise<void> {
        await getDialogService().info({message: SET001_MSG.editProfile});
    }

    /** Đổi mật khẩu — chưa có BE; giữ nguyên hành vi prototype (toast). */
    async onChangePassword(): Promise<void> {
        await getDialogService().info({message: SET001_MSG.changePassword});
    }

    /** Bật 2FA — chưa có BE; giữ nguyên hành vi prototype (toast). */
    async onEnable2FA(): Promise<void> {
        await getDialogService().info({message: SET001_MSG.enable2fa});
    }

    // ---- helpers ----
    private clearErrors(): void {
        for (const key of Object.keys(this.errors) as FieldName[]) {
            delete this.errors[key];
        }
    }

    private takeSnapshot(): void {
        this.snapshot = {
            profile: {...this.profile},
            preferences: {...this.preferences},
            notifications: {...this.notifications},
            security: {...this.security},
        };
    }

    private restoreSnapshot(): void {
        Object.assign(this.profile, this.snapshot.profile);
        Object.assign(this.preferences, this.snapshot.preferences);
        Object.assign(this.notifications, this.snapshot.notifications);
        Object.assign(this.security, this.snapshot.security);
    }

    /** `auth/me` chỉ có `username`/`employeeCode` — không phải họ tên thật. */
    private composeProfile(me: AuthMePayload): UserProfile {
        const displayName = me.employeeCode || me.username || '';
        return {
            ...EMPTY_PROFILE,
            name: displayName,
            email: '',
        };
    }

    private composePreferences(locale: LocalePayload): Preferences {
        return {
            ...DEFAULT_PREFERENCES,
            language: locale.language === 'en' ? 'en' : 'vi',
            dateFormat: locale.dateFormat ?? DEFAULT_PREFERENCES.dateFormat,
        };
    }

    private async fetchMe(): Promise<AuthMePayload> {
        const raw = await this.request('GET', AUTH_API_BASE, '/me');
        return (raw ?? {}) as AuthMePayload;
    }

    private async fetchLocale(): Promise<LocalePayload> {
        const raw = await this.request('GET', SYS_API_BASE, '/locale');
        const doc = (raw ?? {}) as Record<string, unknown>;
        const data = (doc.data ?? doc) as Record<string, unknown>;
        return data as LocalePayload;
    }

    private async putLocaleLanguage(language: Language): Promise<void> {
        await this.request('PUT', SYS_API_BASE, '/locale', {language});
    }

    /**
     * Một cửa duy nhất gọi BE — dev-proxy route `/api/v1` về Django :8082.
     * Không dùng `ajax()` của vue-ui vì helper đó luôn POST (không có GET/PUT).
     */
    private async request(
        method: 'GET' | 'PUT',
        base: string,
        pathSuffix: string,
        body?: unknown,
    ): Promise<unknown> {
        const res = await fetch(`${base}${pathSuffix}`, {
            method,
            headers: {'Content-Type': 'application/json'},
            ...(body === undefined ? {} : {body: JSON.stringify(body)}),
        });
        if (!res.ok) {
            throw new Error(`[SET001] ${res.status} ${res.statusText}`);
        }
        const text = await res.text();
        return text ? (JSON.parse(text) as unknown) : {};
    }
}