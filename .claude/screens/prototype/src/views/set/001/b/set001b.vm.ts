/**
 * SET-001.b — Profile Tab (Hồ sơ)
 * ViewModel — Logic & State
 *
 * SPEC:   .claude/screens/SET/001/b/SPEC.md
 * DOMAIN: .claude/screens/SET/001/b/domain/design.md
 *   - Bounded Context: User Management (Supporting — Generic)
 *   - Use cases: UC-SET001B-001 (getProfile) · UC-SET001B-002 (updateProfile) · UC-SET001B-003 (uploadAvatar) · UC-SET001B-004/005 (verify)
 *   - ALGO: ALGO-SET001B-001 (read), ALGO-SET001B-002 (update), ALGO-SET001B-003 (avatar)
 * ENTITY: .claude/screens/SET/001/b/entity/design.md — User AR with UserProfileVO
 *
 * Pattern: SDL-G — Form with Sections
 * Zone: Z-CMD + Z-WORK
 * State: INITIAL → LOADING → LOADED → DIRTY → SAVING → SAVED · UPLOADING · ERROR
 *
 * NOTE: This screen uses legacy dot-namespace i18n (fields.*, messages.*, sections.*, ENUM.*)
 * per the existing vi.json — preserved as-is to match the actual i18n SoT.
 */

import {computed, ref} from 'vue'
import {currentLang, setLanguage} from '@/composables/useLanguage'

// ============================================================
// LAYER 1: I18N — vi.json (legacy dot-namespace — 22 keys)
// ============================================================
export const i18n = {
    vi: {
        screenName: 'Hồ sơ',
        fields: {
            fullName: 'Họ tên',
            email: 'Email',
            phone: 'Số điện thoại',
            dateOfBirth: 'Ngày sinh',
            address: 'Địa chỉ',
            avatar: 'Ảnh đại diện',
            joinDate: 'Ngày tham gia',
            status: 'Trạng thái'
        },
        messages: {
            changeAvatar: 'Thay đổi ảnh',
            removeAvatar: 'Xóa ảnh',
            save: 'Lưu thay đổi',
            cancel: 'Hủy',
            loading: 'Đang tải...',
            error: 'Đã xảy ra lỗi',
            success: 'Cập nhật thành công'
        },
        sections: {
            personalInfo: 'Thông tin cá nhân',
            address: 'Địa chỉ',
            accountInfo: 'Thông tin tài khoản'
        },
        ENUM: {
            USER_STATUS: {
                ACTIVE: 'Hoạt động',
                SUSPENDED: 'Bị khóa',
                DELETED: 'Đã xóa'
            }
        }
    },
    en: {
        screenName: 'Profile',
        fields: {
            fullName: 'Full Name',
            email: 'Email',
            phone: 'Phone',
            dateOfBirth: 'Date of Birth',
            address: 'Address',
            avatar: 'Avatar',
            joinDate: 'Join Date',
            status: 'Status'
        },
        messages: {
            changeAvatar: 'Change Photo',
            removeAvatar: 'Remove Photo',
            save: 'Save Changes',
            cancel: 'Cancel',
            loading: 'Loading...',
            error: 'Error occurred',
            success: 'Updated successfully'
        },
        sections: {
            personalInfo: 'Personal Information',
            address: 'Address',
            accountInfo: 'Account Information'
        },
        ENUM: {
            USER_STATUS: {
                ACTIVE: 'Active',
                SUSPENDED: 'Suspended',
                DELETED: 'Deleted'
            }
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

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'DIRTY' | 'SAVING' | 'SAVED' | 'UPLOADING' | 'ERROR'
export type UserStatus = 'ACTIVE' | 'SUSPENDED' | 'DELETED'

/** UserProfileDTO — per SPEC §7.1 */
export interface UserProfileDTO {
    id: string
    email: string
    fullName: string
    phone?: string
    dateOfBirth?: string
    address?: string
    avatarUrl?: string
    emailVerified: boolean
    phoneVerified: boolean
    status: UserStatus
    createdAt: string
    updatedAt: string
}

/** ProfileUpdateDTO — per SPEC §7.1 */
export interface ProfileUpdateDTO {
    fullName?: string
    phone?: string
    dateOfBirth?: string
    address?: string
}

// ============================================================
// LAYER 3: DOMAIN SERVICE — UC-SET001B-001/002/003
// ============================================================

export class UserProfileService {

    /**
     * UC-SET001B-001: getProfile
     */
    static getProfile(_userId: string): UserProfileDTO {
        return {
            id: _userId || 'usr-001',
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
            updatedAt: '2026-09-30T10:00:00Z'
        }
    }

    /**
     * UC-SET001B-002: updateProfile
     */
    static updateProfile(_userId: string, dto: ProfileUpdateDTO): UserProfileDTO {
        const current = this.getProfile(_userId)
        return {
            ...current,
            fullName: dto.fullName || current.fullName,
            phone: dto.phone || current.phone,
            dateOfBirth: dto.dateOfBirth || current.dateOfBirth,
            address: dto.address || current.address,
            updatedAt: new Date().toISOString()
        }
    }

    /**
     * UC-SET001B-003: uploadAvatar
     */
    static uploadAvatar(_userId: string, _file: File): { avatarUrl: string } {
        return {avatarUrl: `https://cdn.example.com/avatars/${_userId}-${Date.now()}.jpg`}
    }
}

// ============================================================
// LAYER 4: STATE
// ============================================================

const screenState = ref<ScreenState>('INITIAL')
const profile = ref<UserProfileDTO | null>(null)
const draft = ref<ProfileUpdateDTO>({})
const errorMessage = ref('')
const savedIndicator = ref(false)
const fullNameError = ref('')

// ============================================================
// LAYER 5: COMPUTED
// ============================================================

const isDirty = computed(() =>
    draft.value.fullName !== undefined ||
    draft.value.phone !== undefined ||
    draft.value.dateOfBirth !== undefined ||
    draft.value.address !== undefined
)
const canSave = computed(() => screenState.value !== 'SAVING' && screenState.value !== 'UPLOADING' && !fullNameError.value)

// ============================================================
// LAYER 6: ACTIONS
// ============================================================

async function loadData() {
    screenState.value = 'LOADING'
    errorMessage.value = ''
    try {
        const data = UserProfileService.getProfile('usr-001')
        profile.value = data
        draft.value = {}
        screenState.value = 'LOADED'
    } catch (_e) {
        screenState.value = 'ERROR'
        errorMessage.value = (i18n[currentLang.value].messages.error as string)
    }
}

function setField<K extends keyof ProfileUpdateDTO>(field: K, value: ProfileUpdateDTO[K]) {
    draft.value = {...draft.value, [field]: value}
    if (field === 'fullName') validateFullName(String(value || ''))
    if (screenState.value === 'LOADED' || screenState.value === 'SAVED') {
        screenState.value = 'DIRTY'
    }
}

function validateFullName(name: string) {
    if (!name.trim()) {
        fullNameError.value = 'Họ tên là bắt buộc'
    } else if (name.length < 2 || name.length > 100) {
        fullNameError.value = 'Họ tên phải từ 2 đến 100 ký tự'
    } else {
        fullNameError.value = ''
    }
}

function getField<K extends keyof ProfileUpdateDTO>(field: K): ProfileUpdateDTO[K] | undefined {
    if (draft.value[field] !== undefined) return draft.value[field]
    return profile.value ? profile.value[field] as ProfileUpdateDTO[K] : undefined
}

function save() {
    if (!canSave.value) return
    screenState.value = 'SAVING'
    try {
        const updated = UserProfileService.updateProfile(profile.value?.id || '', draft.value)
        profile.value = updated
        draft.value = {}
        savedIndicator.value = true
        screenState.value = 'SAVED'
        setTimeout(() => { savedIndicator.value = false }, 3000)
    } catch (_e) {
        screenState.value = 'ERROR'
        errorMessage.value = (i18n[currentLang.value].messages.error as string)
    }
}

function cancel() {
    draft.value = {}
    fullNameError.value = ''
    savedIndicator.value = false
    screenState.value = 'LOADED'
}

function changeAvatar() {
    // Open file picker — in real impl: file input + upload
    screenState.value = 'UPLOADING'
    setTimeout(() => {
        if (profile.value) {
            const result = UserProfileService.uploadAvatar(profile.value.id, new File([], 'avatar.jpg'))
            profile.value = {...profile.value, avatarUrl: result.avatarUrl}
        }
        screenState.value = 'LOADED'
    }, 800)
}

function removeAvatar() {
    if (profile.value) {
        profile.value = {...profile.value, avatarUrl: undefined}
        screenState.value = 'DIRTY'
    }
}

function retry() {
    loadData()
}

function formatDate(iso: string): string {
    return iso.substring(0, 10).split('-').reverse().join('/')
}

// ============================================================
// EXPORTS
// ============================================================

export {
    screenState,
    profile,
    draft,
    errorMessage,
    savedIndicator,
    fullNameError,
    isDirty,
    canSave,
    loadData,
    setField,
    getField,
    save,
    cancel,
    changeAvatar,
    removeAvatar,
    retry,
    formatDate
}
