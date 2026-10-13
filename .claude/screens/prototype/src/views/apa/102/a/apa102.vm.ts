import {currentLang} from '@/composables/useLanguage'


// ============================================================
// LAYER 1: I18N
// ============================================================
export const i18n = {
    vi: {
        'APA102_1': 'APA-102 — Cấu hình Quy trình Phê duyệt',
        'APA102_2': 'Đang phát triển',
        'APA102_3': 'MOCK DATA'
    },
    en: {
        'APA102_1': 'APA-102 — Approval Workflow Configuration',
        'APA102_2': 'Under Development',
        'APA102_3': 'MOCK DATA'
    }
}


export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export function setLang(_lang: 'vi' | 'en') {
    // Language is managed by the shared store in useLanguage.ts
}





