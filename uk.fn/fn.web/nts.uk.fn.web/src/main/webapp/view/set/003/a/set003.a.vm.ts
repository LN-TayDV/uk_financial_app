/**
 * SET 003 — A: Cài đặt Thông báo
 *
 * Port từ `.claude/screens/prototype/src/views/set/003/a/set003.vm.ts` sang
 * contract `uk.vue` MVVM (`@Bean` + `ScreenModel` + `getModel('SET003_A')`).
 *
 * Backend: THẬT — `GET /api/preferences` + `PUT /api/preferences/:key`
 * qua ffr.ws.preference.preference_api.
 *
 * Business rule: 6 toggle độc lập, lưu tất cả trong 1 lần bấm [Lưu].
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

/** `NotificationPreferencesVO` — SPEC §7.2. */
export interface NotificationPreferences {
    emailEnabled: boolean;
    smsEnabled: boolean;
    pushEnabled: boolean;
    reportAlert: boolean;
    periodLockReminder: boolean;
    reconciliationReminder: boolean;
}

/** Khoá preference — dùng cho `PUT /api/preferences/:key`. */
export type PreferenceKey = keyof NotificationPreferences;

// ============ Constants ============

/** Nhãn thông báo — key i18n, không hardcode chuỗi. */
export const SET003_MSG = {
    loading: 'SET003A_13',
    error: 'SET003A_9',
    success: 'SET003A_25',
    discarded: 'SET003A_3',
    retry: 'SET003A_21',
} as const;

/** Giá trị mặc định — prototype `BASE_PREFERENCES`. */
export const BASE_PREFERENCES: NotificationPreferences = {
    emailEnabled: true,
    smsEnabled: false,
    pushEnabled: true,
    reportAlert: true,
    periodLockReminder: true,
    reconciliationReminder: true,
};

/** Nhãn từng toggle — SPEC §5. */
export const PREFERENCE_LABELS: Record<PreferenceKey, string> = {
    emailEnabled: 'SET003A_8',
    smsEnabled: 'SET003A_24',
    pushEnabled: 'SET003A_16',
    reportAlert: 'SET003A_19',
    periodLockReminder: 'SET003A_15',
    reconciliationReminder: 'SET003A_17',
};

const SET003_A_REG = defineScreenRegistration({
    path: 'set/003/a',
    layout: {screenTitle: 'SET 003'},
});

// ============ ViewModel ============

@Bean(SET003_A_REG)
export class Set003A extends ScreenModel {
    // ---- state ----
    readonly state = ref<ScreenState>('INITIAL');
    readonly isDirty = ref(false);
    readonly preferences = reactive<NotificationPreferences>({...BASE_PREFERENCES});
    readonly activeError = ref<string | null>(null);

    // ---- options ----
    readonly preferenceKeys = Object.keys(BASE_PREFERENCES) as PreferenceKey[];

    /** Ảnh chụp lần lưu gần nhất — cơ sở so sánh "dirty" + hủy thay đổi. */
    private original: NotificationPreferences = {...BASE_PREFERENCES};

    // ---- computed ----
    readonly isLoading = computed(() => this.state.value === 'LOADING');
    readonly isSaving = computed(() => this.state.value === 'SAVING');
    readonly isError = computed(() => this.state.value === 'ERROR');
    readonly canSave = computed(() => this.isDirty.value && !this.isSaving.value);
    readonly canCancel = computed(() => this.isDirty.value && !this.isSaving.value);

    /** Danh sách toggle đã bật — dùng cho tóm tắt trạng thái. */
    readonly enabledCount = computed(
        () => this.preferenceKeys.filter((key) => this.preferences[key]).length,
    );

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
            const loaded = await this.fetchPreferences();
            Object.assign(this.preferences, loaded);
            this.original = {...loaded};
            this.isDirty.value = false;
            this.state.value = 'LOADED';
        } catch {
            this.activeError.value = SET003_MSG.error;
            this.state.value = 'ERROR';
        }
    }

    async onRetry(): Promise<void> {
        await this.loadData();
    }

    // ---- field change ----
    /**
     * `nts-checkbox` phát `update:modelValue` với `unknown` — ép kiểu tường minh
     * vì `modelValue` của checkbox là `boolean`.
     */
    onToggle(key: PreferenceKey, raw: unknown): void {
        this.preferences[key] = raw === true;
        this.markDirty();
    }

    private markDirty(): void {
        this.isDirty.value = true;
        if (this.state.value === 'LOADED') {
            this.state.value = 'LOADED';
        }
    }

    /** So sánh với ảnh chụp để biết toggle có thực sự đổi. */
    isChanged(key: PreferenceKey): boolean {
        return this.preferences[key] !== this.original[key];
    }

    // ---- actions ----
    async onSave(): Promise<void> {
        if (!this.canSave.value) {
            return;
        }

        this.state.value = 'SAVING';
        this.activeError.value = null;

        try {
            const changed = this.changedKeys();
            await this.savePreferences(changed);

            this.original = {...this.preferences};
            this.isDirty.value = false;
            this.state.value = 'SUCCESS';

            await getDialogService().info({message: SET003_MSG.success});

            // Prototype tự quay về LOADED sau 1.5s — giữ để không kẹt SUCCESS.
            setTimeout(() => {
                if (this.state.value === 'SUCCESS') {
                    this.state.value = 'LOADED';
                }
            }, 1500);
        } catch {
            this.activeError.value = SET003_MSG.error;
            this.state.value = 'ERROR';
        }
    }

    async onCancel(): Promise<void> {
        Object.assign(this.preferences, this.original);
        this.isDirty.value = false;
        this.activeError.value = null;
        this.state.value = 'LOADED';

        await getDialogService().info({message: SET003_MSG.discarded});
    }

    // ---- helpers ----
    /** Các key đã đổi so với ảnh chụp — payload cho `PUT /api/preferences/:key`. */
    changedKeys(): Array<{key: PreferenceKey; value: boolean}> {
        return this.preferenceKeys
            .filter((key) => this.isChanged(key))
            .map((key) => ({key, value: this.preferences[key]}));
    }

    /**
     * Lấy cài đặt thông báo — `GET /api/preferences`.
     */
    private async fetchPreferences(): Promise<NotificationPreferences> {
        const res = await fetch('/api/preferences', {
            method: 'GET',
            headers: {'Content-Type': 'application/json'},
            credentials: 'same-origin',
        });
        if (!res.ok) {
            throw new Error(`[SET003] ${res.status} ${res.statusText}`);
        }
        const data = await res.json();
        const prefs = (data?.data ?? data) as Record<string, boolean>;
        return {
            emailEnabled: !!prefs.emailEnabled,
            smsEnabled: !!prefs.smsEnabled,
            pushEnabled: !!prefs.pushEnabled,
            reportAlert: !!prefs.reportAlert,
            periodLockReminder: !!prefs.periodLockReminder,
            reconciliationReminder: !!prefs.reconciliationReminder,
        };
    }

    /**
     * Lưu các cài đặt đã đổi — `PUT /api/preferences/:key` cho từng phần tử.
     */
    private async savePreferences(
        changes: Array<{key: PreferenceKey; value: boolean}>,
    ): Promise<void> {
        await Promise.all(
            changes.map(({key, value}) =>
                fetch(`/api/preferences/${key}`, {
                    method: 'PUT',
                    headers: {'Content-Type': 'application/json'},
                    credentials: 'same-origin',
                    body: JSON.stringify({value}),
                }).then((res) => {
                    if (!res.ok) {
                        throw new Error(`[SET003] PUT ${key} ${res.status} ${res.statusText}`);
                    }
                }),
            ),
        );
    }
}