import {flatArray} from './object';

/** base.web util.searchArray */
export function searchArray<T extends Record<string, any>>(
    arr: T[] | null | undefined,
    searchTerm: any,
    fields: (keyof T)[],
    childField?: keyof T,
): T[] {
    if (!arr) return [];
    let term = searchTerm instanceof String ? String(searchTerm) : String(searchTerm ?? '');
    const flat = childField ? flatArray(arr, childField) : arr;
    const filter = term.toLowerCase();
    if (!filter) return flat;
    return flat.filter((item) => {
        for (let i = fields.length - 1; i >= 0; i--) {
            const prop = fields[i];
            const strProp = String(item[prop] ?? '').toLocaleLowerCase();
            if (strProp.indexOf(filter) !== -1) return true;
        }
        return false;
    });
}

export function nextSelectionSearch<T extends Record<string, any>>(
    selected: any,
    arr: T[],
    selectedKey: keyof T,
    isArray?: boolean,
): any {
    let current: any = null;
    if (isArray && Array.isArray(selected) && selected.length > 0) {
        current = selected[0];
    } else if (selected !== undefined && selected !== '' && selected !== null) {
        current = selected;
    }
    if (arr.length > 0) {
        if (current != null) {
            for (let i = 0; i < arr.length - 1; i++) {
                if (arr[i][selectedKey] === current) return arr[i + 1][selectedKey];
            }
        }
        return selectedKey ? arr[0][selectedKey] : arr[0];
    }
    return undefined;
}

export function alwaysTrue(): boolean {
    return true;
}

export function orDefault<T>(valueMaybeEmpty: T | null | undefined, defaultValue: T): T {
    return valueMaybeEmpty === null || valueMaybeEmpty === undefined ? defaultValue : valueMaybeEmpty;
}

export function isIn(actual: any, expects: any[]): boolean {
    return expects.some((e) => actual === e);
}

/** Bề mặt global công khai (window.nts.uk — được registerNtsUkGlobals tham chiếu. Không được xóa) */
export const common_util_array_search = {
    alwaysTrue,
    isIn,
    nextSelectionSearch,
    orDefault,
    searchArray,
} as const;
