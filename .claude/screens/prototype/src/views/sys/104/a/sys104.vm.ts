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
        SYS104_TITLE: 'Phân quyền màn hình',
        SYS104_SUBTITLE: 'Ma trận vai trò × nhóm màn hình trong hệ thống',
        SYS104_LOADING: 'Đang tải…',
        SYS104_ERROR: 'Đã xảy ra lỗi',
        SYS104_SAVE: 'Lưu',
        SYS104_CANCEL: 'Hủy',
        SYS104_RESTORE: 'Khôi phục mặc định',
        SYS104_SECTION_MATRIX: 'Ma trận quyền',
        SYS104_COL_SCREEN: 'Nhóm màn hình',
        SYS104_COL_ROLE: 'Vai trò',
        SYS104_SAVED: 'Đã lưu ma trận phân quyền',
        SYS104_SESSION_NOTICE: 'Các phiên đang mở cần đăng nhập lại để áp dụng quyền mới.',
        SYS104_ERROR_RETRY: 'Không lưu được ma trận phân quyền.',
        SYS104_CHANGES_DISCARDED: 'Bạn có thay đổi chưa lưu. Hủy bỏ?',
        SYS104_RETRY: 'Thử lại',
        SYS104_HINT: 'Cột QTV luôn ở mức Cấu hình và không thể sửa.',
        SYS104_LOCKED: 'Khoá',
        SYS104_LEVEL_NONE: 'Không có quyền',
        SYS104_LEVEL_VIEW: 'Chỉ xem',
        SYS104_LEVEL_CONFIG: 'Cấu hình',
        SYS104_LEVEL_PARTIAL: 'Cấu hình một phần',
        SYS104_LEVEL_PARTIAL_CFO: 'Cấu hình một phần (CFO)',
        SYS104_ROLE_KTT: 'Kế toán trưởng',
        SYS104_ROLE_CFO: 'CFO',
        SYS104_ROLE_GD: 'Giám đốc',
        SYS104_ROLE_QTV: 'Quản trị viên',
        SYS104_MOCK_NOTICE: 'Dữ liệu mô phỏng theo contract backend (fixture).',
    },
    en: {
        SYS104_TITLE: 'Screen permissions',
        SYS104_SUBTITLE: 'Role × screen-group matrix for the system',
        SYS104_LOADING: 'Loading…',
        SYS104_ERROR: 'Something went wrong',
        SYS104_SAVE: 'Save',
        SYS104_CANCEL: 'Cancel',
        SYS104_RESTORE: 'Restore defaults',
        SYS104_SECTION_MATRIX: 'Permission matrix',
        SYS104_COL_SCREEN: 'Screen group',
        SYS104_COL_ROLE: 'Role',
        SYS104_SAVED: 'Permission matrix saved',
        SYS104_SESSION_NOTICE: 'Open sessions must sign in again for the new permissions to apply.',
        SYS104_ERROR_RETRY: 'Could not save the permission matrix.',
        SYS104_CHANGES_DISCARDED: 'You have unsaved changes. Discard?',
        SYS104_RETRY: 'Retry',
        SYS104_HINT: 'The QTV column is always set to Configure and cannot be edited.',
        SYS104_LOCKED: 'Locked',
        SYS104_LEVEL_NONE: 'No access',
        SYS104_LEVEL_VIEW: 'View only',
        SYS104_LEVEL_CONFIG: 'Configure',
        SYS104_LEVEL_PARTIAL: 'Partial configure',
        SYS104_LEVEL_PARTIAL_CFO: 'Partial configure (CFO)',
        SYS104_ROLE_KTT: 'Chief accountant',
        SYS104_ROLE_CFO: 'CFO',
        SYS104_ROLE_GD: 'Director',
        SYS104_ROLE_QTV: 'Administrator',
        SYS104_MOCK_NOTICE: 'Simulated data following the backend contract (fixture).',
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
