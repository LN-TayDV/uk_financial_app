import { isReadonly, isRef, type Ref } from 'vue';

/** GiÃ¡ trá»‹ gÃ¡n láº¡i cho tá»«ng ref â€” dÃ¹ng khi biáº¿t rÃµ field cáº§n reset */
export type RefResetValues = Record<string, unknown>;

/**
 * Reset ref theo danh sÃ¡ch hoáº·c map â€” dÃ¹ng mÃ n chÃ­nh khi cáº§n lÃ m sáº¡ch state cÃ³ chá»§ Ä‘Ã­ch.
 */
export function resetRefs(
    target: object,
    values: RefResetValues | ReadonlyArray<string>,
): void {
    const record = target as Record<string, unknown>;

    if (Array.isArray(values)) {
        for (const key of values) {
            resetRefField(record, key, inferResetValue(record[key]));
        }
        return;
    }

    for (const [key, value] of Object.entries(values)) {
        resetRefField(record, key, value);
    }
}

/**
 * [Modal init] Tá»± reset má»i ref writable trÃªn VM â€” dev khÃ´ng pháº£i gÃ¡n tay tá»«ng field.
 * Override qua modalResetOverrides() khi field cáº§n giÃ¡ trá»‹ khá»Ÿi táº¡o Ä‘áº·c biá»‡t.
 */
export function resetModalRefs(target: object, overrides: RefResetValues = {}): void {
    const record = target as Record<string, unknown>;

    for (const key of Object.keys(record)) {
        if (key in overrides) {
            resetRefField(record, key, overrides[key]);
            continue;
        }
        const field = record[key];
        if (isWritableRef(field)) {
            resetRefField(record, key, inferResetValue(field));
        }
    }
}

function isWritableRef(field: unknown): field is Ref<unknown> {
    return isRef(field) && !isReadonly(field);
}

function resetRefField(
    record: Record<string, unknown>,
    key: string,
    value: unknown,
): void {
    const field = record[key];
    if (!isWritableRef(field)) {
        return;
    }
    field.value = value;
}

/** Suy giÃ¡ trá»‹ máº·c Ä‘á»‹nh tá»« kiá»ƒu hiá»‡n táº¡i cá»§a ref (stringâ†’'', numberâ†’null, â€¦) */
function inferResetValue(field: unknown): unknown {
    if (!isRef(field)) {
        return undefined;
    }
    const sample = field.value;
    if (sample === null || sample === undefined) {
        return null;
    }
    if (typeof sample === 'string') {
        return '';
    }
    if (typeof sample === 'boolean') {
        return false;
    }
    if (typeof sample === 'number') {
        return null;
    }
    if (Array.isArray(sample)) {
        return [];
    }
    return null;
}

export const common_screen_screen_vm_reset = {
    resetModalRefs,
    resetRefs,
} as const;
