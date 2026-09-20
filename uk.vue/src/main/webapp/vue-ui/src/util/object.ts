/**
 * Tiện ích object/mảng (không phụ thuộc jQuery)
 * @module util/object
 */

/**
 * Kiểm tra giá trị null, undefined hoặc empty string
 */
export function isNullOrEmpty(value: unknown): boolean {
    return value === null || value === undefined || value === '';
}

/**
 * Type guard cho null/undefined
 */
export function isNullOrUndefined(value: unknown): value is null | undefined {
    return value === null || value === undefined;
}

/**
 * So sánh 2 object (deep compare) - hỗ trợ nested objects
 */
export function deepEqual<T>(a: T, b: T): boolean {
    if (a === b) return true;
    if (a == null || b == null || typeof a !== 'object' || typeof b !== 'object') {
        return false;
    }

    const aIsArray = Array.isArray(a);
    const bIsArray = Array.isArray(b);
    if (aIsArray || bIsArray) {
        if (!aIsArray || !bIsArray || a.length !== b.length) return false;
        return a.every((item, index) => deepEqual(item, b[index]));
    }

    const recordA = a as Record<string, unknown>;
    const recordB = b as Record<string, unknown>;
    const keysA = Object.keys(recordA);
    const keysB = Object.keys(recordB);
    if (keysA.length !== keysB.length) return false;

    for (const key of keysA) {
        if (!Object.prototype.hasOwnProperty.call(recordB, key)) return false;
        if (!deepEqual(recordA[key], recordB[key])) return false;
    }

    return true;
}

/**
 * Tìm index của item trong array theo key-value (legacy alias for deepEqual)
 */
export function compare<T extends Record<string, unknown>>(obj1: T, obj2: T): boolean {
    return deepEqual(obj1, obj2);
}

/**
 * Tìm index của item trong array theo key và value cụ thể
 */
export function findIndex<T extends Record<string, unknown>>(
    arr: T[],
    value: unknown,
    key: keyof T,
): number {
    return arr.findIndex((item) => item[key] === value);
}

/**
 * Duyệt cây theo thứ tự Depth-First Search (DFS)
 * @param node - Node hiện tại
 * @param visitor - Hàm callback được gọi cho mỗi node
 * @param childField - Tên trường chứa children
 * @param acc - Accumulator để thu thập kết quả
 */
export function visitDfs<T extends Record<string, unknown>>(
    node: T,
    visitor: (n: T, acc?: T[]) => void,
    childField: keyof T,
    acc?: T[],
): void {
    if (visitor) {
        if (acc) visitor(node, acc);
        else visitor(node);
    }
    const children = node[childField];
    if (Array.isArray(children)) {
        for (const child of children as T[]) {
            visitDfs(child, visitor, childField, acc);
        }
    }
}

/**
 * Làm phẳng mảng cây thành mảng phẳng (flatten)
 * @param arr - Mảng các node gốc
 * @param childField - Tên trường chứa children
 */
export function flatArray<T extends Record<string, unknown>>(
    arr: T[],
    childField: keyof T,
): T[] {
    const flat: T[] = [];
    if (!childField) return arr;
    for (const item of arr) {
        visitDfs(item, (n, a) => a!.push(n), childField, flat);
    }
    return flat;
}

/** Bề mặt global công khai (window.nts.uk — được registerNtsUkGlobals tham chiếu. Không được xóa) */
export const common_util_object = {
    compare,
    deepEqual,
    findIndex,
    flatArray,
    isNullOrEmpty,
    isNullOrUndefined,
    visitDfs,
} as const;
