/**
 * G?n theme MSN th?ng nh?t len th? <html>.
 * Mau c? th? n?m ? theme/_uk-app-theme-msn.scss ? file nay ch? g?n class shell.
 */
import {UK_APP_THEME_NAME} from './uk-app-theme.config';

/** Bi?n th? HR legacy (standard = MSN, joobee = vang cam khach hang c?) */
export type UkFnThemeVariant = 'standard' | 'joobee';

const ROOT_CLASS = 'uk-fn-hr-theme';
const APP_THEME_CLASS = 'uk-vue-app';
const VARIANT_CLASSES: Record<UkFnThemeVariant, string> = {
    standard: 'uk-fn-theme-standard',
    joobee: 'uk-fn-theme-joobee',
};

/** ??c themeVariant t? window (server inject ho?c legacy global) */
export function resolveThemeVariant(): UkFnThemeVariant {
    const w = window as Window & {
        __viewContext?: { themeVariant?: string };
        __ukFnThemeVariant?: string;
    };
    const raw = w.__viewContext?.themeVariant ?? w.__ukFnThemeVariant ?? 'standard';
    return raw === 'joobee' ? 'joobee' : 'standard';
}

/**
 * G?n class len <html> ?? CSS MSN (--uk-app-*) co hi?u l?c.
 * G?i m?t l?n khi kh?i t?o app (initCommon / mountScreen).
 */
export function applyThemeVariant(variant: UkFnThemeVariant = resolveThemeVariant()): void {
    const root = document.documentElement;
    root.classList.add(ROOT_CLASS, APP_THEME_CLASS);
    root.classList.remove(VARIANT_CLASSES.standard, VARIANT_CLASSES.joobee);
    root.classList.add(VARIANT_CLASSES[variant]);
    root.dataset.ukAppTheme = UK_APP_THEME_NAME;
}

export {UK_APP_THEME_NAME};

export const common_ui_style_theme_variant = {
    resolveThemeVariant,
    applyThemeVariant,
    UK_APP_THEME_NAME,
} as const;
