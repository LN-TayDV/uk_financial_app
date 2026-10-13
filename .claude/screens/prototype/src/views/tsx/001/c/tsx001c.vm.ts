import {currentLang} from '@/composables/useLanguage'


// ============================================================
// LAYER 1: I18N
// ============================================================
export const i18n = {
    vi: {
        'TSX001C_1': 'TSX-001C — Phân tích chuỗi thời gian (Bản C)',
        'TSX001C_2': 'Đang phát triển',
        'TSX001C_3': 'MOCK DATA'
    },
    en: {
        'TSX001C_1': 'TSX-001C — Time Series Analysis (Variant C)',
        'TSX001C_2': 'Under Development',
        'TSX001C_3': 'MOCK DATA'
    }
}


export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export function setLang(_lang: 'vi' | 'en') {
    // Language is managed by the shared store in useLanguage.ts
}





