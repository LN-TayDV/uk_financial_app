import {ref} from 'vue'

// ============================================================
// LAYER 1: I18N
// ============================================================
export const i18n = {
    vi: {
        'SEC002B_1': 'SEC-002B — Chứng khoán (Bản B)',
        'SEC002B_2': 'Đang phát triển',
        'SEC002B_3': 'MOCK DATA'
    },
    en: {
        'SEC002B_1': 'SEC-002B — Securities (Variant B)',
        'SEC002B_2': 'Under Development',
        'SEC002B_3': 'MOCK DATA'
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
