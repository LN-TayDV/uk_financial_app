import {computed, type ComputedRef, type MaybeRef, unref} from 'vue';

type I18nInput = MaybeRef<string | undefined> | (() => string | undefined);

function unwrapI18nInput(text: I18nInput): string {
    const v = typeof text === 'function' ? text() : unref(text);
    if (v == null) return '';
    return typeof v === 'string' ? v : String(v);
}

export function getMessage(messageId: string, params?: any[]): string {
    try {
        return nts.uk.resource.getMessage(messageId, params);
    } catch {
        return messageId;
    }
}

/** T??ng ???ng i18n-ko-ext ? cho chu?i template/prop `i18n('KEY')` */
export function i18n(messageId: string, ...params: unknown[]): string {
    if (params.length === 0) {
        try {
            return nts.uk.resource.getText(messageId);
        } catch {
            return messageId;
        }
    }
    return getMessage(messageId, params as any[]);
}

function parseI18nCall(raw: string): string | null {
    const match = raw.trim().match(/^i18n\(\s*['"]([^'"]+)['"]\s*\)$/);
    return match?.[1] ?? null;
}

export function resolveI18nKey(text: I18nInput): string {
    const raw = unwrapI18nInput(text);
    const i18nKey = parseI18nCall(raw);
    if (i18nKey) {
        return i18n(i18nKey);
    }
    const hashMatch = raw.match(/^#\[(.+)\]$/);
    if (hashMatch) {
        return i18n(hashMatch[1]);
    }
    return raw;
}

export function useI18nText(text: I18nInput): ComputedRef<string> {
    return computed(() => resolveI18nKey(text));
}

/** B? m?t global cong khai (window.nts.uk ? ???c registerNtsUkGlobals tham chi?u. Khong ???c xoa) */
export const common_ui_composables_useI18n = {
    getMessage,
    i18n,
    resolveI18nKey,
    useI18nText,
} as const;
