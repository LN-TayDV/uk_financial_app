/**
 * SYS104 — Phân quyền màn hình (Screen Permissions)
 * ViewModel — Logic & State
 * Data Source: .claude/screens/SYS/104/a/sys-104.html
 *
 * Simple static form mock (no i18nData / DomainDataSource script in source).
 * Keys below are derived from visible text; values mirror the HTML defaults.
 */
import { ref, computed } from 'vue'

// ============================================================
// LAYER 1: I18N (derived from visible text — source has no i18nData)
// ============================================================
export const i18n = {
    vi: {
        'SYS104_1': 'Phân quyền màn hình',
        'SYS104_2': 'Ma trận quyền: Vai trò × Màn hình',
        'SYS104_3': 'Khôi phục mặc định',
        'SYS104_4': 'Màn hình',
        'SYS104_5': 'Chú thích:',
        'SYS104_6': '● = Cấu hình',
        'SYS104_7': '○ = Xem',
        'SYS104_8': '✗ = Không có quyền',
        'SYS104_9': 'Hủy',
        'SYS104_10': 'Lưu thay đổi'
    },
    en: {
        'SYS104_1': 'Screen Permissions',
        'SYS104_2': 'Permission Matrix: Role × Screen',
        'SYS104_3': 'Restore Defaults',
        'SYS104_4': 'Screen',
        'SYS104_5': 'Legend:',
        'SYS104_6': '● = Configure',
        'SYS104_7': '○ = View',
        'SYS104_8': '✗ = No Access',
        'SYS104_9': 'Cancel',
        'SYS104_10': 'Save Changes'
    }
}

const currentLang = ref<'vi' | 'en'>('vi')

export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

// ============================================================
// LAYER 2: DOMAIN DATA SOURCE (MOCK)
// ============================================================
export type PermLevel = 'edit' | 'view' | 'none'

export interface PermRow {
    screen: string
    perms: Record<string, PermLevel>
}

const DomainDataSource = {
    getRoles(): string[] {
        return ['KTT', 'CFO', 'GD', 'QTV']
    },

    getPermissionMatrix(): PermRow[] {
        return [
            { screen: 'HOME',   perms: { KTT: 'edit', CFO: 'edit', GD: 'view', QTV: 'edit' } },
            { screen: 'CFO-*',  perms: { KTT: 'view', CFO: 'edit', GD: 'none', QTV: 'edit' } },
            { screen: 'FORM',   perms: { KTT: 'edit', CFO: 'edit', GD: 'none', QTV: 'edit' } },
            { screen: 'CF-*',   perms: { KTT: 'view', CFO: 'edit', GD: 'none', QTV: 'edit' } },
            { screen: 'APAR-*', perms: { KTT: 'view', CFO: 'edit', GD: 'none', QTV: 'edit' } },
            { screen: 'DATA-*', perms: { KTT: 'edit', CFO: 'edit', GD: 'none', QTV: 'edit' } },
            { screen: 'SET-*',  perms: { KTT: 'none', CFO: 'view', GD: 'none', QTV: 'edit' } }
        ]
    }
}

export const roles = computed<string[]>(() => DomainDataSource.getRoles())

// ============================================================
// LAYER 3: STATE & ACTIONS
// ============================================================
let original: PermRow[] = DomainDataSource.getPermissionMatrix()

export const matrix = ref<PermRow[]>(DomainDataSource.getPermissionMatrix())

export function permIcon(level: PermLevel): string {
    switch (level) {
        case 'edit': return '●'
        case 'view': return '○'
        default: return '✗'
    }
}

export function permClass(level: PermLevel): string {
    return `perm-icon--${level}`
}

export function togglePerm(row: PermRow, role: string) {
    // Cycle: none -> view -> edit -> none
    const order: PermLevel[] = ['none', 'view', 'edit']
    const current = row.perms[role]
    const next = order[(order.indexOf(current) + 1) % order.length]
    row.perms[role] = next
}

export function resetDefaults() {
    matrix.value = DomainDataSource.getPermissionMatrix()
    console.log('[Mock] SYS104 permissions restored to defaults')
}

export function save() {
    console.log('[Mock] SYS104 permission matrix saved:', matrix.value)
    original = matrix.value.map(r => ({ screen: r.screen, perms: { ...r.perms } }))
}

export function cancel() {
    matrix.value = original.map(r => ({ screen: r.screen, perms: { ...r.perms } }))
}
