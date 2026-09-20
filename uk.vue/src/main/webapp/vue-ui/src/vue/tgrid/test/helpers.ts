/** tgrid unit-test â€Eshared fixtures */
import type {TGridOptions} from '../types';

export function baseTGridOptions(overrides: Partial<TGridOptions> = {}): TGridOptions {
    return {
        primaryKey: 'id',
        columns: [{key: 'id', dataType: 'string'}, {key: 'name'}],
        dataSource: [],
        ...overrides,
    };
}

/** Node for tests localStorage mock */
export function createMemoryStorage(): Storage {
    const map = new Map<string, string>();
    return {
        get length() {
            return map.size;
        },
        clear() {
            map.clear();
        },
        getItem(key: string) {
            return map.has(key) ? map.get(key)! : null;
        },
        key(index: number) {
            return [...map.keys()][index] ?? null;
        },
        removeItem(key: string) {
            map.delete(key);
        },
        setItem(key: string, value: string) {
            map.set(key, value);
        },
    };
}
