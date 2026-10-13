import {ref} from 'vue'

// ============================================================
// LAYER 1: I18N
// ============================================================
export const i18n = {
    vi: {
        'PFL002D_1': 'PFL-002D — Danh mục (Bản D)',
        'PFL002D_2': 'Đang phát triển',
        'PFL002D_3': 'MOCK DATA'
    },
    en: {
        'PFL002D_1': 'PFL-002D — Portfolio (Variant D)',
        'PFL002D_2': 'Under Development',
        'PFL002D_3': 'MOCK DATA'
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
