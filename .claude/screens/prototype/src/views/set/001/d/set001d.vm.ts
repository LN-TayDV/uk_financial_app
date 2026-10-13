import {ref} from 'vue'

// ============================================================
// LAYER 1: I18N
// ============================================================
export const i18n = {
    vi: {
        'SET001D_1': 'SET-001D — Cài đặt (Bản D)',
        'SET001D_2': 'Đang phát triển',
        'SET001D_3': 'MOCK DATA'
    },
    en: {
        'SET001D_1': 'SET-001D — Settings (Variant D)',
        'SET001D_2': 'Under Development',
        'SET001D_3': 'MOCK DATA'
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
