/**
 * SET 001 — B: Hồ sơ người dùng (Profile tab)
 *
 * Port từ `.claude/screens/prototype/src/views/set/001/b/set001b.vm.ts` sang
 * contract `uk.vue` MVVM (`@Bean` + `ScreenModel` + `getModel('SET001_B')`).
 *
 * Khác SET-001/A: màn này chỉ lo phần "Hồ sơ" — 4 field sửa được
 * (`fullName`, `phone`, `dateOfBirth`, `address`) + email, kèm thông tin
 * chỉ đọc (ngày tham gia, trạng thái).
 *
 * Backend: mock — prototype dùng `UserProfileService` in-memory.
 *   `GET /api/v1/auth/me` chỉ có `username`/`employeeCode`, không đủ field hồ sơ.
 *   Cần `GET/PUT /api/v1/users/{id}/profile` — chưa tồn tại (GAP-SET001B-01).
 *
 * Business rule (prototype `validateFullName`):
 *   - BR-SET001B-01 — `fullName` bắt buộc.
 *   - BR-SET001B-02 — `fullName` dài 2–100 ký tự.
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {getDialogService} from 'nts.uk.vue.web';
import {computed, reactive, ref} from 'vue';

// ============ Types ============

export type ScreenState =
    | 'INITIAL'
    | 'LOADING'
    | 'LOADED'
    | 'DIRTY'
    | 'SAVING'
    | 'SAVED'
    | 'UPLOADING'
    | 'ERROR';

export type UserStatus = 'ACTIVE' | 'SUSPENDED' | 'DELETED';

/** `UserProfileDTO` — SPEC §7.1. */
export interface UserProfileDTO {
    id: string;
    email: string;
    fullName: string;
    phone?: string;
    dateOfBirth?: string;
    address?: string;
    avatarUrl?: string;
    emailVerified: boolean;
    phoneVerified: boolean;
    status: UserStatus;
    createdAt: string;
    updatedAt: string;
}

/** `ProfileUpdateDTO` — chỉ 4 field cho phép sửa. */
export interface ProfileUpdateDTO {
    fullName?: string;
    phone?: string;
    dateOfBirth?: string;
    address?: string;
}

/** State của riêng từng field — `undefined` = chưa sửa (kế thừa từ profile). */
export type ProfileDraft = ProfileUpdateDTO;

// ============ Constants ============

/** Nhãn thông báo — key i18n của SET-001b. */
export const SET001B_MSG = {
    changeAvatar: 'SET001B_8',
    removeAvatar: 'SET001B_17',
    save: 'SET001B_18',
    cancel: 'SET001B_7',
    loading: 'SET001B_14',
    error: 'SET001B_11',
    success: 'SET001B_20',
    errFullNameRequired: 'BR-SET001B-01',
    errFullNameLength: 'BR-SET001B-02',
} as const;

export const FULL_NAME_MIN = 2;
export const FULL_NAME_MAX = 100;

/** `ENUM.USER_STATUS` — nhãn trạng thái. */
export const USER_STATUS_LABEL: Record<UserStatus, string> = {
    ACTIVE: 'Hoạt động',
    SUSPENDED: 'Bị khóa',
    DELETED: 'Đã xóa',
};

/** Mock hồ sơ — prototype `UserProfileService.getProfile('usr-001')`. */
export const MOCK_PROFILE_ID = 'usr-001';

const MOCK_PROFILE: UserProfileDTO = {
    id: MOCK_PROFILE_ID,
    email: 'nguyenvana@email.com',
    fullName: 'Nguyễn Văn A',
    phone: '0901234567',
    dateOfBirth: '1990-01-01',
    address: '123 Nguyễn Huệ, Quận 1, TP.HCM',
    avatarUrl: 'https://cdn.example.com/avatars/usr-001.jpg',
    emailVerified: true,
    phoneVerified: true,
    status: 'ACTIVE',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2026-09-30T10:00:00Z',
};

const SET001_B_REG = defineScreenRegistration({
    path: 'set/001/b',
    layout: {screenTitle: 'SET 001'},
});

// ============ ViewModel ============

@Bean(SET001_B_REG)
export class Set001B extends ScreenModel {
    // ---- state ----
    readonly state = ref<ScreenState>('INITIAL');
    readonly profile = ref<UserProfileDTO | null>(null);
    readonly draft = reactive<ProfileDraft>({});
    readonly errorMessage = ref<string | null>(null);
    readonly savedIndicator = ref(false);
    readonly fullNameError = ref<string | null>(null);

    // ---- computed ----
    readonly isLoading = computed(() => this.state.value === 'LOADING');
    readonly isSaving = computed(() => this.state.value === 'SAVING');
    readonly isUploading = computed(() => this.state.value === 'UPLOADING');
    readonly isError = computed(() => this.state.value === 'ERROR');
    readonly isSaved = computed(() => this.state.value === 'SAVED');

    /** Có field nào được sửa khác giá trị gốc. */
    readonly isDirty = computed(() => {
        const base = this.profile.value;
        if (!base) {
            return false;
        }
        return (
            (this.draft.fullName !== undefined && this.draft.fullName !== base.fullName) ||
            (this.draft.phone !== undefined && this.draft.phone !== (base.phone ?? '')) ||
            (this.draft.dateOfBirth !== undefined &&
                this.draft.dateOfBirth !== (base.dateOfBirth ?? '')) ||
            (this.draft.address !== undefined && this.draft.address !== (base.address ?? ''))
        );
    });

    readonly canSave = computed(
        () =>
            this.isDirty.value &&
            !this.isSaving.value &&
            !this.isUploading.value &&
            !this.fullNameError.value,
    );

    readonly canCancel = computed(() => this.isDirty.value || this.savedIndicator.value);

    readonly statusLabel = computed(() => {
        const status = this.profile.value?.status;
        return status ? USER_STATUS_LABEL[status] : '';
    });

    /** Ngày tham gia dạng `dd/MM/yyyy` (prototype `formatDate`). */
    readonly joinDateLabel = computed(() => {
        const iso = this.profile.value?.createdAt;
        return iso ? this.formatDate(iso) : '';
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
    /** UC-SET001B-001 — `getProfile`. */
    async loadData(): Promise<void> {
        this.state.value = 'LOADING';
        this.errorMessage.value = null;

        try {
            this.profile.value = await this.fetchProfile();
            this.resetDraft();
            this.fullNameError.value = null;
            this.state.value = 'LOADED';
        } catch {
            this.state.value = 'ERROR';
            this.errorMessage.value = SET001B_MSG.error;
        }
    }

    async onRetry(): Promise<void> {
        await this.loadData();
    }

    // ---- field access ----
    /** Giá trị hiệu lực: draft nếu đã sửa, ngược lại lấy từ profile. */
    getField<K extends keyof ProfileUpdateDTO>(field: K): string {
        const drafted = this.draft[field];
        if (drafted !== undefined) {
            return drafted;
        }
        const base = this.profile.value;
        if (!base) {
            return '';
        }
        return (base[field] as string | undefined) ?? '';
    }

    /** UC-SET001B-002 — ghi draft + validate + chuyển DIRTY. */
    setField<K extends keyof ProfileUpdateDTO>(field: K, value: string): void {
        this.draft[field] = value as ProfileUpdateDTO[K];

        if (field === 'fullName') {
            this.validateFullName(value);
        }

        if (this.state.value === 'LOADED' || this.state.value === 'SAVED') {
            this.state.value = 'DIRTY';
        }
    }

    // ---- validation (BR-SET001B-01..02) ----
    validateFullName(name: string): void {
        const trimmed = name.trim();

        if (!trimmed) {
            this.fullNameError.value = SET001B_MSG.errFullNameRequired;
        } else if (trimmed.length < FULL_NAME_MIN || trimmed.length > FULL_NAME_MAX) {
            this.fullNameError.value = SET001B_MSG.errFullNameLength;
        } else {
            this.fullNameError.value = null;
        }
    }

    // ---- avatar ----
    /** UC-SET001B-003 — `uploadAvatar`. */
    async changeAvatar(): Promise<void> {
        if (!this.profile.value) {
            return;
        }

        this.state.value = 'UPLOADING';

        try {
            const avatarUrl = await this.uploadAvatar(this.profile.value.id);
            this.profile.value = {...this.profile.value, avatarUrl};
            this.state.value = this.isDirty.value ? 'DIRTY' : 'LOADED';
        } catch {
            this.state.value = 'ERROR';
            this.errorMessage.value = SET001B_MSG.error;
        }
    }

    /** Gỡ avatar — prototype để `undefined`, không xóa field. */
    removeAvatar(): void {
        if (!this.profile.value) {
            return;
        }

        this.profile.value = {...this.profile.value, avatarUrl: undefined};
        this.state.value = 'DIRTY';
    }

    // ---- actions ----
    /** UC-SET001B-002 — lưu hồ sơ. */
    async onSave(): Promise<void> {
        if (!this.canSave.value || !this.profile.value) {
            return;
        }

        this.state.value = 'SAVING';
        this.errorMessage.value = null;

        try {
            const updated = await this.updateProfile(this.profile.value.id, {...this.draft});

            this.profile.value = updated;
            this.resetDraft();
            this.savedIndicator.value = true;
            this.state.value = 'SAVED';

            await getDialogService().info({message: SET001B_MSG.success});

            setTimeout(() => {
                this.savedIndicator.value = false;
                if (this.state.value === 'SAVED') {
                    this.state.value = 'LOADED';
                }
            }, 3000);
        } catch {
            this.state.value = 'ERROR';
            this.errorMessage.value = SET001B_MSG.error;
        }
    }

    async onCancel(): Promise<void> {
        this.resetDraft();
        this.fullNameError.value = null;
        this.savedIndicator.value = false;
        this.state.value = 'LOADED';

        await getDialogService().info({message: SET001B_MSG.cancel});
    }

    // ---- helpers ----
    private resetDraft(): void {
        for (const key of Object.keys(this.draft) as Array<keyof ProfileUpdateDTO>) {
            delete this.draft[key];
        }
    }

    /** `yyyy-MM-dd` → `dd/MM/yyyy` (prototype `formatDate`). */
    formatDate(iso: string): string {
        const datePart = iso.slice(0, 10);
        const [year, month, day] = datePart.split('-');
        if (!year || !month || !day) {
            return iso;
        }
        return `${day}/${month}/${year}`;
    }

    /**
     * Mock — prototype `UserProfileService.getProfile()` trả object tĩnh.
     * TODO(BE): thay bằng `GET /api/v1/users/{id}/profile`.
     */
    private async fetchProfile(): Promise<UserProfileDTO> {
        await new Promise((resolve) => setTimeout(resolve, 300));
        return {...MOCK_PROFILE};
    }

    /**
     * Mock — prototype `UserProfileService.updateProfile()`.
     * TODO(BE): thay bằng `PUT /api/v1/users/{id}/profile`.
     */
    private async updateProfile(
        userId: string,
        dto: ProfileUpdateDTO,
    ): Promise<UserProfileDTO> {
        await new Promise((resolve) => setTimeout(resolve, 400));

        const current = this.profile.value ?? {...MOCK_PROFILE, id: userId};
        const next: UserProfileDTO = {
            ...current,
            ...(dto.fullName !== undefined ? {fullName: dto.fullName} : {}),
            ...(dto.phone !== undefined ? {phone: dto.phone} : {}),
            ...(dto.dateOfBirth !== undefined ? {dateOfBirth: dto.dateOfBirth} : {}),
            ...(dto.address !== undefined ? {address: dto.address} : {}),
            updatedAt: new Date().toISOString(),
        };
        return next;
    }

    /**
     * Mock — prototype `UserProfileService.uploadAvatar()`.
     * TODO(BE): thay bằng `POST /api/v1/users/{id}/avatar`.
     */
    private async uploadAvatar(userId: string): Promise<string> {
        await new Promise((resolve) => setTimeout(resolve, 800));
        return `https://cdn.example.com/avatars/${userId}-${Date.now()}.jpg`;
    }
}