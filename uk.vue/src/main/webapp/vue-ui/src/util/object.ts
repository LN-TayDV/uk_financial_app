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
export function deepEqual<T extends Record<string, unknown>>(a: T, b: T): boolean {
    if (a === b) return true;
    const keysA = Object.keys(a);
    const keysB = Object.keys(b);

    if (keysA.length !== keysB.length) return false;

    for (const key of keysA) {
        const valA = a[key];
        const valB = b[key];

        if (valA === valB) continue;

        const typeA = typeof valA;
        const typeB = typeof valB;

        if (typeA !== typeB) return false;

        if (typeA === 'object' && valA !== null && valB !== null) {
            if (Array.isArray(valA) !== Array.isArray(valB)) return false;
            if (!deepEqual(valA as Record<string, unknown>, valB as Record<string, unknown>)) {
                return false;
            }
        } else if (typeA !== 'function' && valA !== valB) {
            return false;
        }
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
