import {ref} from 'vue'

// ============================================================
// LAYER 1: I18N
// ============================================================
export const i18n = {
    vi: {
        'ACC002C_1': 'ACC-002C — Chi tiết Dòng tiền (Bản C)',
        'ACC002C_2': 'Đang phát triển',
        'ACC002C_3': 'MOCK DATA'
    },
    en: {
        'ACC002C_1': 'ACC-002C — Cash Flow Detail (Variant C)',
        'ACC002C_2': 'Under Development',
        'ACC002C_3': 'MOCK DATA'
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
