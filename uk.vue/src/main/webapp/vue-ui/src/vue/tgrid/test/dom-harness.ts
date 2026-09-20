/**
 * DOM integration test â€EVue mount + useTGrid / ShellLayout
 */
import {computed, createApp, h, nextTick, ref, type Ref} from 'vue';

import {MockElement as DomMockElement, setupMinimalDom as setupDomBase} from './dom-minimal';
import {HEADER_HEIGHT} from '../constants';
import {useTGridAutoFit} from '../composables/useTGridAutoFit';
import {useTGridShellLayout} from '../composables/useTGridShellLayout';
import {useTGridExposeApi} from '../composables/useTGridExposeApi';
import type {TGridOptions} from '../types';
import {useTGrid} from '../useTGrid';
import {createOptionsRef} from './integration-harness';

export type MockElement = DomMockElement;

/** Vue mount for â€Ewindow / extensions DOM API */
export function setupMinimalDom(): void {
    setupDomBase();
    if ((globalThis as any).__tgridVueDom) return;

    const doc = document as Document & { createTextNode?: (t: string) => unknown; head?: DomMockElement };
    if (!doc.createTextNode) {
        (doc as any).createTextNode = (text: string) => {
            const n = new DomMockElement('#text');
            n.nodeType = 3;
            return n;
        };
        (doc as any).head = new DomMockElement('head');
    }

    const win = {
        document: doc,
        scrollX: 0,
        scrollY: 0,
        innerWidth: 1024,
        innerHeight: 768,
        location: {pathname: '/test', search: '', href: 'http://localhost/test'},
        addEventListener: () => {
        },
        removeEventListener: () => {
        },
        getComputedStyle: () => ({overflow: 'visible', getPropertyValue: () => ''}),
        requestAnimationFrame: (fn: () => void) => setTimeout(fn, 0),
        setTimeout,
        clearTimeout,
    };
    const g: any = globalThis;
    g.window = win;
    g.HTMLElement = DomMockElement;
    g.SVGElement = DomMockElement;
    g.requestAnimationFrame = win.requestAnimationFrame;
    g.cancelAnimationFrame = (id: ReturnType<typeof setTimeout>) => clearTimeout(id);
    g.__tgridVueDom = true;
}

/** Vue template ref â€EMockElement ã§ã‚‚ç¢ºå®Ÿã« bind */
function bindVueRef(target: Ref<unknown>) {
    return (el: unknown) => {
        target.value = el;
    };
}

/** useTGrid â€EVue mount + lifecycle */
export function mountUseTGrid(overrides: Partial<TGridOptions> = {}) {
    setupMinimalDom();
    const optionsRef = createOptionsRef(overrides);
    let grid!: ReturnType<typeof useTGrid>;
    const hostRef = ref<HTMLElement | null>(null);
    const host = document.createElement('div');
    document.body.appendChild(host);

    const app = createApp({
        setup() {
            grid = useTGrid(optionsRef, hostRef);
            return () => h('div', {ref: bindVueRef(hostRef)});
        },
    });
    app.mount(host);

    return {
        grid,
        optionsRef,
        host,
        hostRef,
        unmount: () => app.unmount(),
    };
}

export interface ShellMountResult {
    layout: ReturnType<typeof useTGridShellLayout>;
    grid: ReturnType<typeof useTGrid>;
    optionsRef: Ref<TGridOptions>;
    refs: {
        rootRef: Ref<any>;
        fixedBodyRef: Ref<any>;
        freeHeaderRef: Ref<any>;
        freeBodyRef: Ref<any>;
        freeSummaryRef: Ref<any>;
    };
    unmount: () => void;
}

/** useTGridShellLayout â€Etemplate ref mount with refs */
export function mountShellLayout(overrides: Partial<TGridOptions> = {}): ShellMountResult {
    setupMinimalDom();
    const optionsRef = createOptionsRef({height: 400, width: 720, gridId: 'dom-shell-grid', ...overrides});
    const rootRef = ref<MockElement | null>(null);
    const fixedBodyRef = ref<MockElement | null>(null);
    const freeHeaderRef = ref<MockElement | null>(null);
    const freeBodyRef = ref<MockElement | null>(null);
    const freeSummaryRef = ref<MockElement | null>(null);

    let layout!: ReturnType<typeof useTGridShellLayout>;
    let grid!: ReturnType<typeof useTGrid>;

    const app = createApp({
        setup() {
            grid = useTGrid(optionsRef, rootRef);
            const autoFit = useTGridAutoFit(
                optionsRef,
                computed(() => grid.totalRowCount.value),
                grid.rowHeightPx,
                computed(() => !!grid.pagingFeature.value),
                computed(() => !!grid.sheetFeature.value),
                computed(() => grid.hasSummaries.value),
                computed(() => HEADER_HEIGHT),
            );
            const headerHeightPx = computed(() => HEADER_HEIGHT);
            layout = useTGridShellLayout(
                {options: optionsRef.value},
                grid,
                autoFit,
                headerHeightPx,
                {
                    rootRef: rootRef as any,
                    fixedBodyRef: fixedBodyRef as any,
                    freeHeaderRef: freeHeaderRef as any,
                    freeBodyRef: freeBodyRef as any,
                    freeSummaryRef: freeSummaryRef as any,
                },
            );
            return () =>
                h('div', {id: 'dom-shell-grid', ref: bindVueRef(rootRef)}, [
                    h('div', {class: 'free-header', ref: bindVueRef(freeHeaderRef)}),
                    h('div', {class: 'free-body', ref: bindVueRef(freeBodyRef)}),
                    h('div', {class: 'fixed-body', ref: bindVueRef(fixedBodyRef)}),
                    h('div', {class: 'free-summary', ref: bindVueRef(freeSummaryRef)}),
                ]);
        },
    });

    const host = document.createElement('div');
    document.body.appendChild(host);
    app.mount(host);

    return {
        layout,
        grid,
        optionsRef,
        refs: {rootRef, fixedBodyRef, freeHeaderRef, freeBodyRef, freeSummaryRef},
        unmount: () => app.unmount(),
    };
}

/** defineExpose equivalent API */
export function mountExposeApi(overrides: Partial<TGridOptions> = {}) {
    const {grid, optionsRef, unmount} = mountUseTGrid(overrides);
    const scrolled: number[] = [];
    const expose = useTGridExposeApi(grid, (rowIndex) => scrolled.push(rowIndex));
    return {expose, grid, optionsRef, scrolled, unmount};
}

export async function flushPromises() {
    await nextTick();
    await new Promise((r) => setTimeout(r, 0));
}
