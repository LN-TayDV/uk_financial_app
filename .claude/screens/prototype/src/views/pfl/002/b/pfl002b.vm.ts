import {currentLang} from '@/composables/useLanguage'


// ============================================================
// LAYER 1: I18N
// ============================================================
export const i18n = {
    vi: {
        'PFL002B_1': 'PFL-002B — Danh mục (Bản B)',
        'PFL002B_2': 'Đang phát triển',
        'PFL002B_3': 'MOCK DATA'
    },
    en: {
        'PFL002B_1': 'PFL-002B — Portfolio (Variant B)',
        'PFL002B_2': 'Under Development',
        'PFL002B_3': 'MOCK DATA'
    }
}


export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export function setLang(_lang: 'vi' | 'en') {
    // Language is managed by the shared store in useLanguage.ts
}





