import {currentLang} from '@/composables/useLanguage'


// ============================================================
// LAYER 1: I18N
// ============================================================
export const i18n = {
    vi: {
        'APA003_1': 'APA-003 — Phê duyệt (Bản A)',
        'APA003_2': 'Đang phát triển',
        'APA003_3': 'MOCK DATA'
    },
    en: {
        'APA003_1': 'APA-003 — Approval (Variant A)',
        'APA003_2': 'Under Development',
        'APA003_3': 'MOCK DATA'
    }
}


export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export function setLang(_lang: 'vi' | 'en') {
    // Language is managed by the shared store in useLanguage.ts
}





