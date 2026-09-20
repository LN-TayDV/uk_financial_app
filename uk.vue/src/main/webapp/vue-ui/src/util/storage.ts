/** LÆ°u/khÃ´i phá»¥c localStorage + Promise */

const OBJECT_KEY_PREFIX = 'nts.uk.util.objectKey.';

export function save(key: string, value: any): void {
    try {
        window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
        /* ignore quota */
    }
}

export function remove(key: string): void {
    window.localStorage.removeItem(key);
}

export function restore<T = any>(key: string): Promise<T | null> {
    return new Promise((resolve) => {
        try {
            const raw = window.localStorage.getItem(key);
            resolve(raw ? (JSON.parse(raw) as T) : null);
        } catch {
            resolve(null);
        }
    });
}

export function saveByObjectKey(key: any, value: any): void {
    save(OBJECT_KEY_PREFIX + String(key), value);
}

export function restoreByObjectKey<T = any>(key: any): Promise<T | null> {
    return restore(OBJECT_KEY_PREFIX + String(key));
}

/** Bá» máº·t global cÃ´ng khai (window.nts.uk â€” Ä‘Æ°á»£c registerNtsUkGlobals tham chiáº¿u. KhÃ´ng Ä‘Æ°á»£c xÃ³a) */
export const common_util_storage = {
    remove,
    restore,
    restoreByObjectKey,
    save,
    saveByObjectKey,
} as const;
