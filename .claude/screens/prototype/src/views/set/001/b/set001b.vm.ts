import {ref} from 'vue'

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

const currentLang = ref<'vi' | 'en'>('vi')

export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export function setLang(lang: 'vi' | 'en') {
    currentLang.value = lang
}
