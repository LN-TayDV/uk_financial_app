import {ref} from 'vue'

// ============================================================
// LAYER 1: I18N
// ============================================================
export const i18n = {
    vi: {
        'SET001C_1': 'SET-001C — Cài đặt (Bản C)',
        'SET001C_2': 'Đang phát triển',
        'SET001C_3': 'MOCK DATA'
    },
    en: {
        'SET001C_1': 'SET-001C — Settings (Variant C)',
        'SET001C_2': 'Under Development',
        'SET001C_3': 'MOCK DATA'
    }
}

const currentLang = ref<'vi' | 'en'>('vi')

export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export function setLang(lang: 'vi' | 'en') {
    currentLang.value = lang
}
