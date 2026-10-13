import {currentLang} from '@/composables/useLanguage'

// ============================================================
// LAYER 1: I18N
// ============================================================
export const i18n = {
    vi: {
        'SET001B_1': 'SET-001B — Cài đặt (Bản B)',
        'SET001B_2': 'Đang phát triển',
        'SET001B_3': 'MOCK DATA'
    },
    en: {
        'SET001B_1': 'SET-001B — Settings (Variant B)',
        'SET001B_2': 'Under Development',
        'SET001B_3': 'MOCK DATA'
    }
}

// Use shared language store so that changes in AppHeader propagate to screens
export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export function setLang(_lang: 'vi' | 'en') {
    // Language is managed by the shared store in useLanguage.ts
    // This is kept for backward compatibility
}

