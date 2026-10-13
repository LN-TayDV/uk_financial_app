import {ref} from 'vue'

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

const currentLang = ref<'vi' | 'en'>('vi')

export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export function setLang(lang: 'vi' | 'en') {
    currentLang.value = lang
}
