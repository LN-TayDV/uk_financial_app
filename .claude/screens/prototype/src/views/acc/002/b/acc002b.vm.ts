import {currentLang} from '@/composables/useLanguage'


// ============================================================
// LAYER 1: I18N
// ============================================================
export const i18n = {
    vi: {
        'ACC002B_1': 'ACC-002B — Chi tiết Dòng tiền (Bản B)',
        'ACC002B_2': 'Đang phát triển',
        'ACC002B_3': 'MOCK DATA'
    },
    en: {
        'ACC002B_1': 'ACC-002B — Cash Flow Detail (Variant B)',
        'ACC002B_2': 'Under Development',
        'ACC002B_3': 'MOCK DATA'
    }
}


export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export function setLang(_lang: 'vi' | 'en') {
    // Language is managed by the shared store in useLanguage.ts
}





