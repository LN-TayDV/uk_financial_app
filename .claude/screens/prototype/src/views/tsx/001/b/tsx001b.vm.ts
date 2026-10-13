import {ref} from 'vue'

// ============================================================
// LAYER 1: I18N
// ============================================================
export const i18n = {
    vi: {
        'TSX001B_1': 'TSX-001B — Phân tích chuỗi thời gian (Bản B)',
        'TSX001B_2': 'Đang phát triển',
        'TSX001B_3': 'MOCK DATA'
    },
    en: {
        'TSX001B_1': 'TSX-001B — Time Series Analysis (Variant B)',
        'TSX001B_2': 'Under Development',
        'TSX001B_3': 'MOCK DATA'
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
