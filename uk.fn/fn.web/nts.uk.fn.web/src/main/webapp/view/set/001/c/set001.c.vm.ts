/**
 * SET 001 — C: Tùy chọn Thông báo (Notification preferences tab)
 *
 * Port từ `.claude/screens/prototype/src/views/set/001/c/set001c.vm.ts` sang
 * contract `uk.vue` MVVM (`@Bean` + `ScreenModel` + `getModel('SET001_C')`).
 *
 * 11 toggle chia 3 nhóm (email / push / sms), auto-save từng toggle.
 *
 * Backend: mock — prototype dùng `NotificationPreferencesService` in-memory.
 *   SPEC §7 yêu cầu `GET/PUT /api/notification-preferences` — chưa tồn tại
 *   (GAP-SET001C-01).
 *
 * Business rule:
 *   - BR-SET001C-01 — `smsOtp` luôn bật, không cho tắt (OTP không được gián đoạn).
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {getDialogService} from 'nts.uk.vue.web';
import {computed, ref} from 'vue';

// ============ Types ============

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'TOGGLING' | 'ERROR';

/** `NotificationPreferencesDTO` — SPEC §7.1. */
export interface NotificationPreferencesDTO {
    userId: string;
    emailOrder: boolean;
    emailDividend: boolean;
    emailWeeklyReport: boolean;
    emailMonthlyReport: boolean;
    emailPromotions: boolean;
    pushOrder: boolean;
    pushDividend: boolean;
    pushPriceAlert: boolean;
    pushNews: boolean;
    smsOtp: boolean;
    smsSecurity: boolean;
    updatedAt: string;
}

/** Key toggle — bỏ `userId` / `updatedAt` (chỉ đọc). */
export type ToggleKey = keyof Omit<NotificationPreferencesDTO, 'userId' | 'updatedAt'>;

/** `ToggleNotificationDTO` — payload `PUT`. */
export interface ToggleNotificationDTO {
    key: ToggleKey;
    value: boolean;
}

/** Một dòng toggle để render. */
export interface ToggleRow {
    key: ToggleKey;
    label: string;
    description: string;
    disabled: boolean;
}

// ============ Constants ============

export const SET001C_MSG = {
    loading: 'SET001C_8',
    error: 'SET001C_9',
    retry: 'SET001C_6',
    restoreDefaults: 'SET001C_7',
    success: 'SET001C_10',
    emailGroup: 'SET001C_1',
    pushGroup: 'SET001C_2',
    smsGroup: 'SET001C_3',
    screenName: 'screenName',
} as const;

/** Giá trị mặc định — prototype `DEFAULT_PREFS`. */
export const DEFAULT_PREFS: Omit<NotificationPreferencesDTO, 'userId' | 'updatedAt'> = {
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
    smsSecurity: true,
};

/** Nhãn i18n cho từng toggle — prototype `notificationLabel` map (nested `NOTIFICATIONS`). */
export const TOGGLE_LABEL_KEY: Record<ToggleKey, string> = {
    emailOrder: 'SET001C_14',
    emailDividend: 'SET001C_16',
    emailWeeklyReport: 'SET001C_18',
    emailMonthlyReport: 'SET001C_20',
    emailPromotions: 'SET001C_22',
    pushOrder: 'SET001C_14',
    pushDividend: 'SET001C_16',
    pushPriceAlert: 'SET001C_24',
    pushNews: 'SET001C_26',
    smsOtp: 'SET001C_28',
    smsSecurity: 'SET001C_30',
};

/** Mô tả i18n cho từng toggle — prototype `notificationDesc` map. */
export const TOGGLE_DESC_KEY: Record<ToggleKey, string> = {
    emailOrder: 'SET001C_15',
    emailDividend: 'SET001C_17',
    emailWeeklyReport: 'SET001C_19',
    emailMonthlyReport: 'SET001C_21',
    emailPromotions: 'SET001C_23',
    pushOrder: 'SET001C_15',
    pushDividend: 'SET001C_17',
    pushPriceAlert: 'SET001C_25',
    pushNews: 'SET001C_27',
    smsOtp: 'SET001C_29',
    smsSecurity: 'SET001C_31',
};

export const EMAIL_KEYS: readonly ToggleKey[] = [
    'emailOrder',
    'emailDividend',
    'emailWeeklyReport',
    'emailMonthlyReport',
    'emailPromotions',
];

export const PUSH_KEYS: readonly ToggleKey[] = ['pushOrder', 'pushDividend', 'pushPriceAlert', 'pushNews'];

export const SMS_KEYS: readonly ToggleKey[] = ['smsOtp', 'smsSecurity'];

/** BR-SET001C-01 — toggle luôn bật, không cho tắt. */
export const LOCKED_KEYS: readonly ToggleKey[] = ['smsOtp'];

const MOCK_USER_ID = 'usr-001';

const SET001_C_REG = defineScreenRegistration({
    path: 'set/001/c',
    layout: {screenTitle: 'SET 001'},
});

// ============ ViewModel ============

@Bean(SET001_C_REG)
export class Set001C extends ScreenModel {
    // ---- state ----
    readonly state = ref<ScreenState>('INITIAL');
    readonly prefs = ref<NotificationPreferencesDTO | null>(null);
    readonly errorMessage = ref<string | null>(null);
    readonly lastToggledKey = ref<string | null>(null);

    // ---- options ----
    readonly emailKeys = EMAIL_KEYS;
    readonly pushKeys = PUSH_KEYS;
    readonly smsKeys = SMS_KEYS;

    // ---- computed ----
    readonly isLoading = computed(() => this.state.value === 'LOADING');
    readonly isToggling = computed(() => this.state.value === 'TOGGLING');
    readonly isError = computed(() => this.state.value === 'ERROR');

    readonly emailRows = computed<ToggleRow[]>(() => this.buildRows(EMAIL_KEYS));
    readonly pushRows = computed<ToggleRow[]>(() => this.buildRows(PUSH_KEYS));
    readonly smsRows = computed<ToggleRow[]>(() => this.buildRows(SMS_KEYS));

    /** Số toggle đang bật — dùng cho tóm tắt. */
    readonly enabledCount = computed(() => {
        const current = this.prefs.value;
        if (!current) {
            return 0;
        }
        return this.allKeys().filter((key) => current[key]).length;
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
    /** UC-SET001C-001 — `getNotificationPreferences`. */
    async loadData(): Promise<void> {
        this.state.value = 'LOADING';
        this.errorMessage.value = null;

        try {
            this.prefs.value = await this.fetchPreferences();
            this.state.value = 'LOADED';
        } catch {
            this.state.value = 'ERROR';
            this.errorMessage.value = SET001C_MSG.error;
        }
    }

    async onRetry(): Promise<void> {
        await this.loadData();
    }

    // ---- toggles ----
    /** BR-SET001C-01 — `smsOtp` luôn bật. */
    isToggleDisabled(key: ToggleKey): boolean {
        return LOCKED_KEYS.includes(key);
    }

    isEnabled(key: ToggleKey): boolean {
        return this.prefs.value?.[key] === true;
    }

    labelFor(key: ToggleKey): string {
        return TOGGLE_LABEL_KEY[key];
    }

    descFor(key: ToggleKey): string {
        return TOGGLE_DESC_KEY[key];
    }

    /**
     * UC-SET001C-002 — auto-save từng toggle.
     * `nts-checkbox` phát `unknown` — chỉ `true` mới bật.
     */
    async onToggle(key: ToggleKey, raw: unknown): Promise<void> {
        if (this.isToggleDisabled(key)) {
            return;
        }

        const value = raw === true;
        this.state.value = 'TOGGLING';

        try {
            this.prefs.value = await this.togglePreference({key, value});
            this.lastToggledKey.value = key;
            this.state.value = 'LOADED';

            setTimeout(() => {
                this.lastToggledKey.value = null;
            }, 1500);
        } catch {
            this.state.value = 'ERROR';
            this.errorMessage.value = SET001C_MSG.error;
        }
    }

    /** UC-SET001C-003 — khôi phục mặc định. */
    async onRestoreDefaults(): Promise<void> {
        this.state.value = 'TOGGLING';

        try {
            this.prefs.value = await this.restoreDefaults();
            this.lastToggledKey.value = 'defaults';
            this.state.value = 'LOADED';

            await getDialogService().info({message: SET001C_MSG.success});

            setTimeout(() => {
                this.lastToggledKey.value = null;
            }, 1500);
        } catch {
            this.state.value = 'ERROR';
            this.errorMessage.value = SET001C_MSG.error;
        }
    }

    // ---- helpers ----
    private allKeys(): ToggleKey[] {
        return [...EMAIL_KEYS, ...PUSH_KEYS, ...SMS_KEYS];
    }

    private buildRows(keys: readonly ToggleKey[]): ToggleRow[] {
        return keys.map((key) => ({
            key,
            label: this.labelFor(key),
            description: this.descFor(key),
            disabled: this.isToggleDisabled(key),
        }));
    }

    /**
     * Mock — prototype `NotificationPreferencesService.getPreferences()`.
     * TODO(BE): thay bằng `GET /api/notification-preferences`.
     */
    private async fetchPreferences(): Promise<NotificationPreferencesDTO> {
        await new Promise((resolve) => setTimeout(resolve, 300));
        return {
            userId: MOCK_USER_ID,
            ...DEFAULT_PREFS,
            updatedAt: new Date().toISOString(),
        };
    }

    /**
     * Mock — prototype `NotificationPreferencesService.toggle()`.
     * TODO(BE): thay bằng `PUT /api/notification-preferences/{key}`.
     */
    private async togglePreference(dto: ToggleNotificationDTO): Promise<NotificationPreferencesDTO> {
        await new Promise((resolve) => setTimeout(resolve, 250));

        const current = this.prefs.value ?? {
            userId: MOCK_USER_ID,
            ...DEFAULT_PREFS,
            updatedAt: new Date().toISOString(),
        };

        if (this.isToggleDisabled(dto.key)) {
            return current;
        }

        return {...current, [dto.key]: dto.value, updatedAt: new Date().toISOString()};
    }

    /**
     * Mock — prototype `NotificationPreferencesService.restoreDefaults()`.
     * TODO(BE): thay bằng `POST /api/notification-preferences/restore-defaults`.
     */
    private async restoreDefaults(): Promise<NotificationPreferencesDTO> {
        await new Promise((resolve) => setTimeout(resolve, 300));
        return {
            userId: MOCK_USER_ID,
            ...DEFAULT_PREFS,
            updatedAt: new Date().toISOString(),
        };
    }
}