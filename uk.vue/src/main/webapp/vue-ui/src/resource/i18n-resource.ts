/**
 * nts.uk.resource â€” tÆ°Æ¡ng Ä‘Æ°Æ¡ng resource legacy-util.ts (ES module)
 * BE `/i18n/resources/screen` inject window.names / window.messages
 */

import {isResourceMessageId} from './message-id';

type ResourceWindow = Window & {
    names?: Record<string, string>;
    messages?: Record<string, string>;
    __textResource?: {
        name?: Record<string, string>;
        message?: Record<string, string>;
    };
};

/** Bá» qua BE chÆ°a dá»‹ch (giÃ¡ trá»‹ trÃ¹ng khÃ³a) hoáº·c chuá»—i rá»—ng */
function mergeResourceMaps(
    ...overlays: Array<Record<string, string> | undefined>
): Record<string, string> {
    const merged: Record<string, string> = {};
    for (const overlay of overlays) {
        if (!overlay) {
            continue;
        }
        for (const [key, value] of Object.entries(overlay)) {
            if (value == null || value === '') {
                continue;
            }
            if (isResourceMessageId(key) && value === key) {
                continue;
            }
            merged[key] = value;
        }
    }
    return merged;
}

function readMaps(): { names: Record<string, string>; messages: Record<string, string> } {
    const w = window as ResourceWindow;
    return {
        names: mergeResourceMaps(w.__textResource?.name, w.names),
        messages: mergeResourceMaps(w.__textResource?.message, w.messages),
    };
}

/** Thay placeholder {0} / {1:fmt} */
function formatParams(message: string, args?: unknown[]): string {
    if (!args?.length) {
        return message;
    }
    return message.replace(/\{(\d+)(:\w+)?\}/g, (_match, index: string) => {
        const text = args[Number(index)];
        return text != null ? String(text) : '';
    });
}

/** {#NameCode} â€” vÄƒn báº£n tÃ¹y chá»‰nh cÃ´ng ty */
function formatCompCustomizeResource(message: string, getTextFn: (code: string) => string): string {
    return message.replace(/\{#(\w*)\}/g, (_match, code: string) => getTextFn(code));
}

function normalizeNewlines(text: string): string {
    return text.replace(/\\r\\n/g, '\r\n');
}

/** MsgB_57 / msgB_58 â€” khÃ´ng phÃ¢n biá»‡t hoa thÆ°á»ng khi tra cá»©u */
function resolveMessageKey(messages: Record<string, string>, messageId: string): string | undefined {
    if (messages[messageId] != null) {
        return messages[messageId];
    }
    const upper = messageId.toUpperCase();
    const key = Object.keys(messages).find((k) => k.toUpperCase() === upper);
    return key ? messages[key] : undefined;
}

export type I18nResourceApi = {
    getText: (code: string, params?: unknown[]) => string;
    getMessage: (messageId: string, params?: unknown[]) => string;
    getTextOrMes: (resId: string, params?: unknown[]) => string;
};

/** DÃ¹ng cho registerNtsUkGlobals â€” tham chiáº¿u tá»« Ä‘iá»ƒn names / messages */
export function createI18nResourceApi(): I18nResourceApi {
    const getText = (code: string, params?: unknown[]): string => {
        const {names} = readMaps();
        const raw = names[code];
        if (raw == null) {
            return code;
        }
        let text = formatParams(raw, params);
        text = formatCompCustomizeResource(text, (c) => getText(c));
        return normalizeNewlines(text);
    };

    const getMessage = (messageId: string, params?: unknown[]): string => {
        const {messages} = readMaps();
        let message = resolveMessageKey(messages, messageId);
        if (message == null) {
            return messageId;
        }
        message = formatParams(message, params);
        message = formatCompCustomizeResource(message, (c) => getText(c));
        return normalizeNewlines(message);
    };

    const getTextOrMes = (resId: string, params?: unknown[]): string => {
        const {messages} = readMaps();
        if (messages[resId]) {
            return getMessage(resId, params);
        }
        return getText(resId, params);
    };

    return {getText, getMessage, getTextOrMes};
}
