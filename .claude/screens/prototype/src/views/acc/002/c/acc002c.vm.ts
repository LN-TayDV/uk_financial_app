import {currentLang} from '@/composables/useLanguage'


// ============================================================
// LAYER 1: I18N
// ============================================================
export const i18n = {
    vi: {
        'ACC002C_1': 'ACC-002C — Chi tiết Dòng tiền (Bản C)',
        'ACC002C_2': 'Đang phát triển',
        'ACC002C_3': 'MOCK DATA'
    },
    en: {
        'ACC002C_1': 'ACC-002C — Cash Flow Detail (Variant C)',
        'ACC002C_2': 'Under Development',
        'ACC002C_3': 'MOCK DATA'
    }
}


export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export function setLang(_lang: 'vi' | 'en') {
    // Language is managed by the shared store in useLanguage.ts
}





