import {currentLang, setLanguage} from '@/composables/useLanguage'

import {ref} from 'vue'

// ============================================================
// LAYER 1: I18N
// ============================================================
export const i18n = {
    vi: {
        'AUTH_1': 'UK Financial App',
        'AUTH_2': 'Prototype - MOCK DATA ONLY',
        'AUTH_3': 'Email',
        'AUTH_4': 'nguyenvana@example.com',
        'AUTH_5': 'Mật khẩu',
        'AUTH_6': 'Nhập mật khẩu',
        'AUTH_7': 'Đăng nhập',
        'AUTH_8': 'Đang đăng nhập...',
        'AUTH_9': 'Sử dụng email/password bất kỳ để đăng nhập mock.',
        'AUTH_10': 'Đăng nhập thất bại'
    },
    en: {
        'AUTH_1': 'UK Financial App',
        'AUTH_2': 'Prototype - MOCK DATA ONLY',
        'AUTH_3': 'Email',
        'AUTH_4': 'nguyenvana@example.com',
        'AUTH_5': 'Password',
        'AUTH_6': 'Enter password',
        'AUTH_7': 'Login',
        'AUTH_8': 'Logging in...',
        'AUTH_9': 'Use any email/password to login mock.',
        'AUTH_10': 'Login failed'
    }
}


export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export function setLang(lang: 'vi' | 'en') {
    // Delegate to shared language store (singleton in useLanguage.ts).
    setLanguage(lang)
}

// ============================================================
// LAYER 2: STATE
// ============================================================
export const isLoading = ref(false)
export const credentials = ref({email: '', password: ''})

export async function handleLogin(router: any, authStore: any) {
    isLoading.value = true
    try {
        await authStore.login(credentials.value)
        router.push({name: 'HOM001A'})
    } catch (error) {
        console.error('Login failed:', error)
    } finally {
        isLoading.value = false
    }
}




