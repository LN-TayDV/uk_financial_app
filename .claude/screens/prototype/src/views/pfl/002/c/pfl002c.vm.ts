import {currentLang} from '@/composables/useLanguage'


// ============================================================
// LAYER 1: I18N
// ============================================================
export const i18n = {
    vi: {
        'PFL002C_1': 'PFL-002C — Danh mục (Bản C)',
        'PFL002C_2': 'Đang phát triển',
        'PFL002C_3': 'MOCK DATA'
    },
    en: {
        'PFL002C_1': 'PFL-002C — Portfolio (Variant C)',
        'PFL002C_2': 'Under Development',
        'PFL002C_3': 'MOCK DATA'
    }
}


export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export function setLang(_lang: 'vi' | 'en') {
    // Language is managed by the shared store in useLanguage.ts
}





