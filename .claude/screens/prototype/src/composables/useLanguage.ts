

/**
 * Shared language store — singleton that all components and screen viewmodels use.
 *
 * This solves the i18n language sync problem: previously AppHeader had its own
 * `currentLanguage` ref, useI18n had its own `currentLang`, and each screen's
 * `.vm.ts` had its own `currentLang`.  Changing language in the header did not
 * propagate to screen content.
 *
 * All components now import `currentLang` (a readonly ref) and `setLanguage()`
 * from this single source of truth.
 */
import {computed, readonly, ref} from 'vue'

export type Language = 'vi' | 'en'

// --- singleton state -------------------------------------------------------
const _lang = ref<Language>('vi')

// Restore saved preference if present
const saved = localStorage.getItem('finora-lang')
if (saved === 'vi' || saved === 'en') {
    _lang.value = saved
}

export function setLanguage(lang: Language) {
    _lang.value = lang
    try {
        localStorage.setItem('finora-lang', lang)
    } catch {
        // ignore (SSR / private mode)
    }
}

/** Readonly ref for direct template / script usage. */
export const currentLang = readonly(_lang)

export function useLanguage() {
    return {
        currentLang,
        currentLanguage: computed(() =>
            _lang.value === 'vi' ? 'Tiếng Việt' : 'English'),
        setLanguage,
        isVietnamese: computed(() => _lang.value === 'vi'),
        isEnglish: computed(() => _lang.value === 'en'),
        toggleLanguage: () => setLanguage(_lang.value === 'vi' ? 'en' : 'vi'),
    }
}
