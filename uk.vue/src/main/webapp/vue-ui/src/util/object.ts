/** Tiện ích object/mảng (không phụ thuộc jQuery) */

export function isNullOrEmpty(value: any): boolean {
    return value === null || value === undefined || value === '';
}

export function isNullOrUndefined(value: any): value is null | undefined {
    return value === null || value === undefined;
}

export function compare(obj1: Record<string, any>, obj2: Record<string, any>): boolean {
    for (const p in obj1) {
        if (Object.prototype.hasOwnProperty.call(obj1, p) !== Object.prototype.hasOwnProperty.call(obj2, p)) {
            return false;
        }
        switch (typeof obj1[p]) {
            case 'object':
                if (
                    obj1[p] !== null &&
                    typeof obj2[p] === 'object' &&
                    obj2[p] !== null &&
                    !compare(obj1[p] as Record<string, any>, obj2[p] as Record<string, any>)
                ) {
                    return false;
                }
                break;
            case 'function':
                break;
            default:
                if (obj1[p] !== obj2[p]) return false;
        }
    }
    for (const p in obj2) {
        if (typeof obj1[p] === 'undefined') return false;
    }
    return true;
}

export function deepEqual(a: any, b: any): boolean {
    if (a === b) return true;
    if (Array.isArray(a) && Array.isArray(b)) {
        if (a.length !== b.length) return false;
        return a.every((item, i) => deepEqual(item, b[i]));
    }
    if (a !== null && b !== null && typeof a === 'object' && typeof b === 'object') {
        return compare(a as Record<string, any>, b as Record<string, any>);
    }
    return false;
}

export function findIndex<T extends Record<string, any>>(
    arr: T[],
    value: any,
    key: keyof T,
): number {
    return arr.findIndex((item) => item[key] === value);
}

export function visitDfs<T extends Record<string, any>>(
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

export function flatArray<T extends Record<string, any>>(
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
