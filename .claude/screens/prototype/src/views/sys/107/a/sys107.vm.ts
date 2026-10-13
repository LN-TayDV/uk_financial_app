import {currentLang} from '@/composables/useLanguage'
import {ref} from 'vue'

/**
 * SYS107 ViewModel — Ngôn ngữ & định dạng
 */

// ============ i18n ============
export const i18n = {
    vi: {
        SYS107_1: 'SYS-107',
        SYS107_2: 'Ngôn ngữ & định dạng',
        SYS107_3: 'Xuất Excel',
        SYS107_4: 'Làm mới',
        SYS107_5: 'Draft',
    },
    en: {
        SYS107_1: 'SYS-107',
        SYS107_2: 'Language & Format',
        SYS107_3: 'Export Excel',
        SYS107_4: 'Refresh',
        SYS107_5: 'Draft',
    },
} as const

export type I18nKey = keyof typeof i18n.vi

export function t(key: I18nKey): string {
    return (i18n[currentLang.value as keyof typeof i18n] as Record<string, string>)[key] || key
}

// ============ State ============
export const status = ref<'draft' | 'ready'>('draft')



