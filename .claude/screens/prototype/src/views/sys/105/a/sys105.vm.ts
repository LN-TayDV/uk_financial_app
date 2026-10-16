import {currentLang} from '@/composables/useLanguage'

/**
 * SYS105 ViewModel — Kỳ phân tích & báo cáo
 */
import {ref} from 'vue'

// ============ i18n ============
export const i18n = {
    vi: {
        SYS105_1: 'SYS-105',
        SYS105_2: 'Kỳ phân tích & báo cáo',
        SYS105_3: 'Xuất Excel',
        SYS105_4: 'Làm mới',
        SYS105_5: 'Draft',
        SYS105_6: 'Kỳ hiện tại',
        SYS105_7: 'Trạng thái',
        SYS105_8: 'Hạn nộp BCTC năm',
        SYS105_9: 'Lưu',
        SYS105_10: 'Hủy',
    },
    en: {
        SYS105_1: 'SYS-105',
        SYS105_2: 'Analysis Period & Reports',
        SYS105_3: 'Export Excel',
        SYS105_4: 'Refresh',
        SYS105_5: 'Draft',
        SYS105_6: 'Current Period',
        SYS105_7: 'Status',
        SYS105_8: 'Annual Report Deadline',
        SYS105_9: 'Save',
        SYS105_10: 'Cancel',
    },
} as const

export type I18nKey = keyof typeof i18n.vi

export function t(key: I18nKey): string {
    return (i18n[currentLang.value as keyof typeof i18n] as Record<string, string>)[key] || key
}

// ============ State ============
export const currentPeriod = ref('2026-Q2')
export const status = ref<'draft' | 'ready'>('draft')
export const deadline = ref('')


