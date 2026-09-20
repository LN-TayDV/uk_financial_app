/**
 * UI モジュール単体テスト用 — グローバル mock / viewContext リセット
 */
import {join} from 'node:path';

import {setViewContext} from '../view-context';

/** Gốc nguồn vue-ui/src (ổn định khi test chạy từ bundle test-dist). */
export function uiSrcRoot(): string {
    return join(process.cwd(), 'vue-ui/src');
}

/** Nạp happy-dom cho test cần document/window thật. */
export function loadHappyDom(): void {
    require(join(uiSrcRoot(), 'test/happy-dom-setup.cjs'));
}

/** nts.uk.resource の最小 mock */
export function installNtsUkResourceMock(textMap: Record<string, string> = {}): void {
    const g = globalThis as any;
    g.nts = g.nts ?? {};
    g.nts.uk = g.nts.uk ?? {};
    g.nts.uk.resource = {
        getMessage(id: string, params?: string[]) {
            const p = params?.length ? `(${params.join(', ')})` : '';
            return textMap[id] ?? `MSG:${id}${p}`;
        },
        getText(id: string, params?: string[]) {
            const p = params?.length ? `(${params.join(', ')})` : '';
            return textMap[id] ?? id + p;
        },
    };
}

/** viewContext を初期状態へ戻す */
export function resetViewContext(): void {
    setViewContext({
        rootPath: '/',
        primitiveValueConstraints: {},
    });
}

/** sessionStorage の in-memory mock（platform-session-cache 等） */
export function installSessionStorageMock(): Map<string, string> {
    const store = new Map<string, string>();
    const sessionStorage = {
        getItem(key: string): string | null {
            return store.has(key) ? store.get(key)! : null;
        },
        setItem(key: string, value: string): void {
            store.set(key, value);
        },
        removeItem(key: string): void {
            store.delete(key);
        },
        clear(): void {
            store.clear();
        },
        get length(): number {
            return store.size;
        },
        key(index: number): string | null {
            const keys = Array.from(store.keys());
            return keys[index] ?? null;
        },
    };
    (globalThis as typeof globalThis & { sessionStorage?: Storage }).sessionStorage =
        sessionStorage as Storage;
    return store;
}

/** document / window の最小 mock（theme-variant 等） */
export function installMinimalDom(): void {
    const g = globalThis as any;
    const classes = new Set<string>();
    const dataset: Record<string, string> = {};
    g.document = {
        documentElement: {
            classList: {
                add: (...cs: string[]) => cs.forEach((c) => classes.add(c)),
                remove: (...cs: string[]) => cs.forEach((c) => classes.delete(c)),
                contains: (c: string) => classes.has(c),
            },
            dataset,
        },
    };
    g.window = g.window ?? g;
    if (!g.window.document) {
        g.window.document = g.document;
    }
}
