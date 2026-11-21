import {currentLang} from '@/composables/useLanguage'

/**
 * SYS104 ViewModel — Phân quyền màn hình (Screen permission matrix)
 *
 * Capability: C3 — `ScreenPermissionMatrix`.
 * Contract:   `GET/PUT /api/v1/sys/rbac` → `uk.core/fixtures/api_registry/sys-rbac.json`
 *             (`roles[]` + `matrix[{screen, KTT, CFO, GD, QTV}]`)
 * Actor:      QTV (quản trị viên) — entry point độc lập, không phải child của SYS-101.
 *
 * Quy tắc domain áp dụng (`.claude/screens/SYS/SYS_DOMAIN_RESET.md` §5):
 *   - BR-SYS104-01 — cột QTV **luôn** `config`, không khoá được (fixture: `ERR_QTV_SELF_LOCK`).
 *   - BR-SYS104-04 — chu kỳ ô quyền: `none → view → config`.
 *   - BR-SYS104-05 — HOME luôn `view` cho mọi vai trò.
 *   - BR-SYS104-02 — invalidate session cache: **chưa có endpoint** (DOMAIN_GAP-07) → chỉ cảnh báo UI.
 *
 * ⚠ Mức quyền `partial` / `partial-cfo` là mức riêng của contract (màn `SET-*`),
 *   không nằm trong chu kỳ `none → view → config` — giữ nguyên, chỉ cho sửa các mức chuẩn.
 */

import {computed, ref} from 'vue'
import {getRbacMatrix, updateRbacMatrix} from '@/services/sysApi'
import type {RbacLevel, RbacRow} from '@/services/sysFixtures'

// ============ Types ============

export type ScreenState =
    | 'INITIAL'
    | 'LOADING'
    | 'LOADED'
    | 'DIRTY'
    | 'SAVING'
    | 'SAVED'
    | 'ERROR'

export type Role = 'KTT' | 'CFO' | 'GD' | 'QTV'

export const ROLES: Role[] = ['KTT', 'CFO', 'GD', 'QTV']

/** Vai trò không được sửa ô quyền (BR-SYS104-01). */
export const LOCKED_ROLE: Role = 'QTV'

export const LOCKED_LEVEL: RbacLevel = 'config'

/** Chu kỳ ô quyền — BR-SYS104-04. */
export const CYCLE_ORDER: RbacLevel[] = ['none', 'view', 'config']

/** Mức quyền đặc biệt của contract — không thuộc chu kỳ, giữ nguyên khi sửa ô khác. */
export const SPECIAL_LEVELS: RbacLevel[] = ['partial', 'partial-cfo']

// ============ i18n ============

export const i18n = {
    vi: {
        'SYS104A_1': 'Phân quyền màn hình',
        'SYS104A_10': 'Vai trò',
        'SYS104A_11': 'Đã lưu ma trận phân quyền',
        'SYS104A_12': 'Các phiên đang mở cần đăng nhập lại để áp dụng quyền mới.',
        'SYS104A_13': 'Không lưu được ma trận phân quyền.',
        'SYS104A_14': 'Bạn có thay đổi chưa lưu. Hủy bỏ?',
        'SYS104A_15': 'Thử lại',
        'SYS104A_16': 'Cột QTV luôn ở mức Cấu hình và không thể sửa.',
        'SYS104A_17': 'Khoá',
        'SYS104A_18': 'Không có quyền',
        'SYS104A_19': 'Chỉ xem',
        'SYS104A_2': 'Ma trận vai trò × nhóm màn hình trong hệ thống',
        'SYS104A_20': 'Cấu hình',
        'SYS104A_21': 'Cấu hình một phần',
        'SYS104A_22': 'Cấu hình một phần (CFO)',
        'SYS104A_23': 'Kế toán trưởng',
        'SYS104A_24': 'CFO',
        'SYS104A_25': 'Giám đốc',
        'SYS104A_26': 'Quản trị viên',
        'SYS104A_27': 'Dữ liệu mô phỏng theo contract backend (fixture).',
        'SYS104A_3': 'Đang tải…',
        'SYS104A_4': 'Đã xảy ra lỗi',
        'SYS104A_5': 'Lưu',
        'SYS104A_6': 'Hủy',
        'SYS104A_7': 'Khôi phục mặc định',
        'SYS104A_8': 'Ma trận quyền',
        'SYS104A_9': 'Nhóm màn hình'
    },
    en: {
        'SYS104A_1': 'Screen permissions',
        'SYS104A_10': 'Role',
        'SYS104A_11': 'Permission matrix saved',
        'SYS104A_12': 'Open sessions must sign in again for the new permissions to apply.',
        'SYS104A_13': 'Could not save the permission matrix.',
        'SYS104A_14': 'You have unsaved changes. Discard?',
        'SYS104A_15': 'Retry',
        'SYS104A_16': 'The QTV column is always set to Configure and cannot be edited.',
        'SYS104A_17': 'Locked',
        'SYS104A_18': 'No access',
        'SYS104A_19': 'View only',
        'SYS104A_2': 'Role × screen-group matrix for the system',
        'SYS104A_20': 'Configure',
        'SYS104A_21': 'Partial configure',
        'SYS104A_22': 'Partial configure (CFO)',
        'SYS104A_23': 'Chief accountant',
        'SYS104A_24': 'CFO',
        'SYS104A_25': 'Director',
        'SYS104A_26': 'Administrator',
        'SYS104A_27': 'Simulated data following the backend contract (fixture).',
        'SYS104A_3': 'Loading…',
        'SYS104A_4': 'Something went wrong',
        'SYS104A_5': 'Save',
        'SYS104A_6': 'Cancel',
        'SYS104A_7': 'Restore defaults',
        'SYS104A_8': 'Permission matrix',
        'SYS104A_9': 'Screen group'
    },
} as const

export type I18nKey = keyof typeof i18n.vi

export function t(key: I18nKey): string {
    return (i18n[currentLang.value as keyof typeof i18n] as Record<string, string>)[key] || key
}

// ============ State ============

export const state = ref<ScreenState>('INITIAL')
export const matrix = ref<RbacRow[]>([])
export const originalMatrix = ref<RbacRow[]>([])
export const hasChanges = ref(false)
export const saveError = ref<string | null>(null)
export const loadError = ref<string | null>(null)

// ============ Computed ============

export const isLoading = computed((): boolean => state.value === 'LOADING')
export const isSaving = computed((): boolean => state.value === 'SAVING')
export const isError = computed((): boolean => state.value === 'ERROR')
export const isSaved = computed((): boolean => state.value === 'SAVED')

export const canSave = computed((): boolean => {
    return (state.value === 'LOADED' || state.value === 'DIRTY') && hasChanges.value
})

export const showSaveOrCancel = computed((): boolean => hasChanges.value)

export const getStateLabel = computed((): string => {
    switch (state.value) {
        case 'LOADING': return t('SYS104_LOADING')
        case 'ERROR': return saveError.value || loadError.value || t('SYS104_ERROR')
        case 'SAVED': return t('SYS104_SAVED')
        default: return ''
    }
})

// ============ Helpers ============

export function levelLabel(level: RbacLevel): string {
    switch (level) {
        case 'none': return t('SYS104_LEVEL_NONE')
        case 'view': return t('SYS104_LEVEL_VIEW')
        case 'config': return t('SYS104_LEVEL_CONFIG')
        case 'partial': return t('SYS104_LEVEL_PARTIAL')
        case 'partial-cfo': return t('SYS104_LEVEL_PARTIAL_CFO')
    }
}

export function roleLabel(role: Role): string {
    switch (role) {
        case 'KTT': return t('SYS104_ROLE_KTT')
        case 'CFO': return t('SYS104_ROLE_CFO')
        case 'GD': return t('SYS104_ROLE_GD')
        case 'QTV': return t('SYS104_ROLE_QTV')
    }
}

export function isLocked(role: Role): boolean {
    return role === LOCKED_ROLE
}

/** Ô quyền của vai trò QTV luôn ở mức `config` — BR-SYS104-01. */
export function cellLevel(row: RbacRow, role: Role): RbacLevel {
    if (role === LOCKED_ROLE) return LOCKED_LEVEL
    return row[role] as RbacLevel
}

// ============ Actions ============

function cloneMatrix(rows: RbacRow[]): RbacRow[] {
    return rows.map(r => ({...r}))
}

export async function loadData(): Promise<void> {
    state.value = 'LOADING'
    loadError.value = null
    saveError.value = null

    try {
        const res = await getRbacMatrix()
        matrix.value = cloneMatrix(res.matrix)
        originalMatrix.value = cloneMatrix(res.matrix)
        hasChanges.value = false
        state.value = 'LOADED'
    } catch (e) {
        loadError.value = t('SYS104_ERROR')
        state.value = 'ERROR'
    }
}

/** Chu kỳ ô quyền — BR-SYS104-04. Ô đang ở mức đặc biệt (`partial*`) sẽ quay về `none`. */
export function cyclePermission(row: RbacRow, role: Role): void {
    if (isLocked(role)) return
    const current = cellLevel(row, role)
    const idx = CYCLE_ORDER.indexOf(current)
    const next = idx === -1 ? CYCLE_ORDER[0] : CYCLE_ORDER[(idx + 1) % CYCLE_ORDER.length]
    row[role] = next
    hasChanges.value = true
    state.value = 'DIRTY'
}

export function setLevel(row: RbacRow, role: Role, level: RbacLevel): void {
    if (isLocked(role)) return
    row[role] = level
    hasChanges.value = true
    state.value = 'DIRTY'
}

/** Khôi phục ma trận về trạng thái lúc nạp. */
export function restoreOriginal(): void {
    matrix.value = cloneMatrix(originalMatrix.value)
    hasChanges.value = false
    state.value = 'LOADED'
}

export async function onSave(): Promise<boolean> {
    state.value = 'SAVING'
    saveError.value = null

    try {
        const res = await updateRbacMatrix(matrix.value)
        matrix.value = cloneMatrix(res.matrix)
        originalMatrix.value = cloneMatrix(res.matrix)
        hasChanges.value = false
        state.value = 'SAVED'

        setTimeout(() => {
            if (state.value === 'SAVED') {
                state.value = 'LOADED'
            }
        }, 3000)

        return true
    } catch (e) {
        saveError.value = t('SYS104_ERROR_RETRY')
        state.value = 'ERROR'
        return false
    }
}

export function onCancel(): boolean {
    if (hasChanges.value) {
        const confirmed = confirm(t('SYS104_CHANGES_DISCARDED'))
        if (!confirmed) return false
    }
    matrix.value = cloneMatrix(originalMatrix.value)
    hasChanges.value = false
    state.value = 'LOADED'
    return true
}

export async function onRetry(): Promise<void> {
    await loadData()
}
