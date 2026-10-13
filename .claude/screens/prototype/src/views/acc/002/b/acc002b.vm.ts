import {ref} from 'vue'

// ============================================================
// LAYER 1: I18N
// ============================================================
export const i18n = {
    vi: {
        'ACC002B_1': 'ACC-002B — Chi tiết Dòng tiền (Bản B)',
        'ACC002B_2': 'Đang phát triển',
        'ACC002B_3': 'MOCK DATA'
    },
    en: {
        'ACC002B_1': 'ACC-002B — Cash Flow Detail (Variant B)',
        'ACC002B_2': 'Under Development',
        'ACC002B_3': 'MOCK DATA'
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
