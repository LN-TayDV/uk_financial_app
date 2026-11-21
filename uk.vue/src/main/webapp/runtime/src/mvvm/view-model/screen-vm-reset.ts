import { isReadonly, isRef, type Ref } from 'vue';

/** Giá trị gán lại cho từng ref — dùng khi biết rõ field cần reset */
export type RefResetValues = Record<string, unknown>;

/**
 * Reset ref theo danh sách hoặc map — dùng màn chính khi cần làm sạch state có chủ đích.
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
 * [Modal init] Tự reset mọi ref writable trên VM — dev không phải gán tay từng field.
 * Override qua modalResetOverrides() khi field cần giá trị khởi tạo đặc biệt.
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

/** Suy giá trị mặc định từ kiểu hiện tại của ref (string→'', number→null, …) */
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
