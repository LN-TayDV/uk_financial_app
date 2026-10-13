import {currentLang} from '@/composables/useLanguage'


// ============================================================
// LAYER 1: I18N
// ============================================================
export const i18n = {
    vi: {
        'TSX002B_1': 'TSX-002B — Ma trận KPI (Bản B)',
        'TSX002B_2': 'Đang phát triển',
        'TSX002B_3': 'MOCK DATA'
    },
    en: {
        'TSX002B_1': 'TSX-002B — KPI Matrix (Variant B)',
        'TSX002B_2': 'Under Development',
        'TSX002B_3': 'MOCK DATA'
    }
}


export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export function setLang(_lang: 'vi' | 'en') {
    // Language is managed by the shared store in useLanguage.ts
}





