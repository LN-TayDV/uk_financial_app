import {currentLang} from '@/composables/useLanguage'


// ============================================================
// LAYER 1: I18N
// ============================================================
export const i18n = {
    vi: {
        'APA101_1': 'APA-101 — Cấu hình Phê duyệt',
        'APA101_2': 'Đang phát triển',
        'APA101_3': 'MOCK DATA'
    },
    en: {
        'APA101_1': 'APA-101 — Approval Configuration',
        'APA101_2': 'Under Development',
        'APA101_3': 'MOCK DATA'
    }
}


export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export function setLang(_lang: 'vi' | 'en') {
    // Language is managed by the shared store in useLanguage.ts
}





