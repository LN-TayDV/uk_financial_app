import {computed, type ComputedRef, type MaybeRef, unref} from 'vue';

type I18nInput = MaybeRef<string | undefined> | (() => string | undefined);

function unwrapI18nInput(text: I18nInput): string {
    const v = typeof text === 'function' ? text() : unref(text);
    if (v == null) return '';
    return typeof v === 'string' ? v : String(v);
}

/**
 * Láº¥y message vá»›i params (tÆ°Æ¡ng Ä‘Æ°Æ¡ng i18n-ko-ext)
 * @param messageId - Key cá»§a message
 * @param params - CÃ¡c tham sá»‘ Ä‘á»ƒ interpolate vÃ o message
 */
export function getMessage(messageId: string, params?: unknown[]): string {
    try {
        return nts.uk.resource.getMessage(messageId, params as unknown[]);
    } catch {
        return messageId;
    }
}

/**
 * Láº¥y text tá»« i18n resource
 * @param messageId - Key cá»§a message
 * @param params - CÃ¡c tham sá»‘ Ä‘á»ƒ interpolate vÃ o message
 */
export function i18n(messageId: string, ...params: unknown[]): string {
    if (params.length === 0) {
        try {
            return nts.uk.resource.getText(messageId);
        } catch {
            return messageId;
        }
    }
    return getMessage(messageId, params);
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
