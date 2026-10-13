import {currentLang} from '@/composables/useLanguage'


// ============================================================
// LAYER 1: I18N
// ============================================================
export const i18n = {
    vi: {
        'ACC002_1': 'ACC-002 — Chi tiết Dòng tiền (Bản A)',
        'ACC002_2': 'Đang phát triển',
        'ACC002_3': 'MOCK DATA'
    },
    en: {
        'ACC002_1': 'ACC-002 — Cash Flow Detail (Variant A)',
        'ACC002_2': 'Under Development',
        'ACC002_3': 'MOCK DATA'
    }
}


export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export function setLang(_lang: 'vi' | 'en') {
    // Language is managed by the shared store in useLanguage.ts
}





