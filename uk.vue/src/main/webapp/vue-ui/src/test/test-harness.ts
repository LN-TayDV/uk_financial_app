/**
 * UI ãƒ¢ã‚¸ãƒ¥ãƒ¼ãƒ«å˜ä½“ãƒ†ã‚¹ãƒˆç”¨ â€” ã‚°ãƒ­ãƒ¼ãƒãƒ« mock / viewContext ãƒªã‚»ãƒƒãƒˆ
 */
import {join} from 'node:path';

import {setViewContext} from '../view-context';

/** Gá»‘c nguá»“n vue-ui/src (á»•n Ä‘á»‹nh khi test cháº¡y tá»« bundle test-dist). */
export function uiSrcRoot(): string {
    return join(process.cwd(), 'vue-ui/src');
}

/** Náº¡p happy-dom cho test cáº§n document/window tháº­t. */
export function loadHappyDom(): void {
    require(join(uiSrcRoot(), 'test/happy-dom-setup.cjs'));
}

/** nts.uk.resource ã®æœ€å° mock */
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

/** viewContext ã‚’åˆæœŸçŠ¶æ…‹ã¸æˆ»ã™ */
export function resetViewContext(): void {
    setViewContext({
        rootPath: '/',
        primitiveValueConstraints: {},
    });
}

/** sessionStorage ã® in-memory mockï¼ˆplatform-session-cache ç­‰ï¼‰ */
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

/** document / window ã®æœ€å° mockï¼ˆtheme-variant ç­‰ï¼‰ */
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
