import {currentLang} from '@/composables/useLanguage'


// ============================================================
// LAYER 1: I18N
// ============================================================
export const i18n = {
    vi: {
        'PFL002D_1': 'PFL-002D — Danh mục (Bản D)',
        'PFL002D_2': 'Đang phát triển',
        'PFL002D_3': 'MOCK DATA'
    },
    en: {
        'PFL002D_1': 'PFL-002D — Portfolio (Variant D)',
        'PFL002D_2': 'Under Development',
        'PFL002D_3': 'MOCK DATA'
    }
}


export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export function setLang(_lang: 'vi' | 'en') {
    // Language is managed by the shared store in useLanguage.ts
}





