import {currentLang} from '@/composables/useLanguage'

/**
 * SYS104 ViewModel — Phân quyền màn hình
 */
import {ref} from 'vue'

// ============ Types ============
export type Role = 'KTT' | 'CFO' | 'GD' | 'QTV'
export type PermLevel = 'edit' | 'view' | 'none'

export const ROLES: Role[] = ['KTT', 'CFO', 'GD', 'QTV']

export interface PermCell {
    role: Role
    level: PermLevel
}

export interface ScreenRow {
    screen: string
    perms: Record<Role, PermLevel>
}

// ============ i18n ============
export const i18n = {
    vi: {
        SYS104_1: 'Phân quyền màn hình',
        SYS104_2: 'Ma trận quyền: Vai trò × Màn hình',
        SYS104_3: 'Khôi phục mặc định',
        SYS104_4: '● = Cấu hình | ○ = Xem | ✗ = Không có quyền',
        SYS104_5: 'Lưu thay đổi',
        SYS104_6: 'Hủy',
    },
    en: {
        SYS104_1: 'Screen Permissions',
        SYS104_2: 'Permission Matrix: Role × Screen',
        SYS104_3: 'Restore defaults',
        SYS104_4: '● = Configure | ○ = View | ✗ = No access',
        SYS104_5: 'Save Changes',
        SYS104_6: 'Cancel',
    },
} as const

export type I18nKey = keyof typeof i18n.vi

export function t(key: I18nKey): string {
    return (i18n[currentLang.value as keyof typeof i18n] as Record<string, string>)[key] || key
}

// ============ State ============
const defaultPerms: ScreenRow[] = [
    {screen: 'HOME', perms: {KTT: 'edit', CFO: 'edit', GD: 'view', QTV: 'edit'}},
    {screen: 'CFO-*', perms: {KTT: 'view', CFO: 'edit', GD: 'none', QTV: 'edit'}},
    {screen: 'FORM', perms: {KTT: 'edit', CFO: 'edit', GD: 'none', QTV: 'edit'}},
    {screen: 'CF-*', perms: {KTT: 'view', CFO: 'edit', GD: 'none', QTV: 'edit'}},
    {screen: 'APAR-*', perms: {KTT: 'view', CFO: 'edit', GD: 'none', QTV: 'edit'}},
    {screen: 'DATA-*', perms: {KTT: 'edit', CFO: 'edit', GD: 'none', QTV: 'edit'}},
    {screen: 'SET-*', perms: {KTT: 'none', CFO: 'view', GD: 'none', QTV: 'edit'}},
]

export const permRows = ref<ScreenRow[]>(JSON.parse(JSON.stringify(defaultPerms)))
export const originalPerms = JSON.parse(JSON.stringify(defaultPerms))
export const hasChanges = ref(false)

// ============ Actions ============
export function cyclePermission(row: ScreenRow, role: Role) {
    const current = row.perms[role]
    const cycle: PermLevel[] = ['edit', 'view', 'none']
    const idx = cycle.indexOf(current)
    row.perms[role] = cycle[(idx + 1) % 3]
    hasChanges.value = true
}

export function getPermIcon(level: PermLevel): string {
    switch (level) {
        case 'edit':
            return '●'
        case 'view':
            return '○'
        case 'none':
            return '✗'
    }
}

export function onSave(): boolean {
    hasChanges.value = false
    return true
}

export function restoreOriginal() {
    Object.assign(permRows.value, JSON.parse(JSON.stringify(defaultPerms)))
    hasChanges.value = false
}


