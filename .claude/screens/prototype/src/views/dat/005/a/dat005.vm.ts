import {ref} from 'vue'

// ============================================================
// LAYER 1: I18N
// ============================================================
export const i18n = {
    vi: {
        'DAT005_1': 'DAT-005 — Dữ liệu (Bản A)',
        'DAT005_2': 'Đang phát triển',
        'DAT005_3': 'MOCK DATA'
    },
    en: {
        'DAT005_1': 'DAT-005 — Data (Variant A)',
        'DAT005_2': 'Under Development',
        'DAT005_3': 'MOCK DATA'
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
