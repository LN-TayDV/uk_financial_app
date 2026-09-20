/**
 * Giáº£i i18n cho dÃ²ng lá»—i â€” dÃ¹ng chung má»i control
 */
import {isResourceMessageId} from '../../resource/message-id';
import type {ErrorControlRef, ErrorListItemExt} from './useErrors';

/** {0} / {1:fmt} cÃ²n sÃ³t chÆ°a thay tháº¿ */
export function hasUnresolvedMessagePlaceholders(text: string): boolean {
    return /\{\d+(:\w+)?\}/.test(text);
}

function fieldLabelFromControl(control: ErrorControlRef | undefined): string {
    if (!control) {
        return '';
    }
    let nameId: string | undefined;
    if (control instanceof HTMLElement) {
        nameId = control.getAttribute('data-name') ?? undefined;
    } else if (typeof (control as { attr?: (n: string) => string }).attr === 'function') {
        nameId = (control as { attr: (n: string) => string }).attr('data-name');
    }
    if (!nameId) {
        return '';
    }
    try {
        return nts.uk.resource.getText(nameId);
    } catch {
        return nameId;
    }
}

function tryGetMessage(messageId: string, params: unknown[]): string {
    try {
        return nts.uk.resource.getMessage(messageId, params);
    } catch {
        return messageId;
    }
}

function formatMessageParams(message: string, args: unknown[]): string {
    return message.replace(/\{(\d+)(:\w+)?\}/g, (_match, index: string) => {
        const text = args[Number(index)];
        return text != null ? String(text) : '';
    });
}

function messageParamsFromError(error: ErrorListItemExt): unknown[] | undefined {
    if (Array.isArray(error.messageParams) && error.messageParams.length > 0) {
        return error.messageParams;
    }
    const msg = error.message;
    if (typeof msg === 'object' && msg != null && Array.isArray(msg.messageParams) && msg.messageParams.length > 0) {
        return msg.messageParams;
    }
    return undefined;
}

function buildResolveParams(error: ErrorListItemExt): unknown[] {
    const stored = messageParamsFromError(error);
    if (stored) {
        return stored;
    }
    const label = fieldLabelFromControl(error.$control);
    return label ? [label] : [];
}

function isResolvedDisplayText(text: string): boolean {
    return text.length > 0 && !isResourceMessageId(text) && !hasUnresolvedMessagePlaceholders(text);
}

/** Chuá»—i hiá»ƒn thá»‹ cho má»™t dÃ²ng lá»—i â€” tÃ¡i giáº£i mÃ£ sau khi náº¡p tá»« Ä‘iá»ƒn */
export function resolveErrorMessageText(error: ErrorListItemExt): string {
    if (!error) {
        return '';
    }

    const msg = error.message as
        | string
        | { message?: string; messageId?: string; messageParams?: unknown[] }
        | undefined;

    if (typeof msg === 'object' && msg != null) {
        if (msg.message && isResolvedDisplayText(msg.message)) {
            return msg.message;
        }
        if (msg.messageId) {
            const params = msg.messageParams ?? buildResolveParams(error);
            const resolved = tryGetMessage(msg.messageId, params);
            return resolved !== msg.messageId ? resolved : msg.messageId;
        }
    }

    if (typeof msg === 'string' && isResolvedDisplayText(msg)) {
        return msg;
    }

    if (error.messageText && isResolvedDisplayText(error.messageText)) {
        return error.messageText;
    }

    const code =
        (error.errorCode && isResourceMessageId(error.errorCode) ? error.errorCode : '')
        || (typeof msg === 'string' && isResourceMessageId(msg) ? msg : '');

    if (code) {
        const resolved = tryGetMessage(code, buildResolveParams(error));
        if (resolved !== code) {
            return resolved;
        }
    }

    if (typeof msg === 'string' && msg.length > 0) {
        const params = messageParamsFromError(error);
        if (params && hasUnresolvedMessagePlaceholders(msg)) {
            return formatMessageParams(msg, params);
        }
        return msg;
    }

    return error.messageText ?? '';
}
