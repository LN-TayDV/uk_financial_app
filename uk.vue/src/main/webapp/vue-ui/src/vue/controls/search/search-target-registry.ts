/**
 * ntsSearchBox — registry component cho đối tượng tìm kiếm (giao comId)
 */
export type SearchTargetMode = 'igGrid' | 'igTree' | 'igTreeDrag';

export interface SearchTargetApi {
    mode: SearchTargetMode;
    element: HTMLElement;
    getSelected: () => unknown;
    setSelected: (ids: unknown) => void;
    setDataSource?: (rows: Record<string, unknown>[]) => void;
    getDataSource?: () => Record<string, unknown>[];
    triggerSelectChange: () => void;
    isMulti: () => boolean;
    setFiltered?: (filtered: boolean) => void;
}

const registry = new Map<string, SearchTargetApi>();

export function registerSearchTarget(comId: string, api: SearchTargetApi): void {
    if (!comId) return;
    registry.set(comId, api);
}

export function unregisterSearchTarget(comId: string): void {
    registry.delete(comId);
}

/** Legacy integration: resolve grid from listbox-wrapper */
function resolveIgGridHost(comId: string): HTMLElement | null {
    const host = document.getElementById(comId);
    if (!host) return null;
    if (host.classList.contains('listbox-wrapper')) {
        return host.querySelector<HTMLElement>('.ntsListBox, .ntsListboxHiring') ?? host;
    }
    return host;
}

function resolveFromDom(comId: string): SearchTargetApi | null {
    const host = resolveIgGridHost(comId);
    if (!host) return null;
    const listboxInner = host.querySelector<HTMLElement>('.ntsListBox, .ntsListboxHiring, .ui-iggrid');
    const el = listboxInner ?? host;
    const exposed = (el as HTMLElement & { __vueParentComponent?: { exposed?: Record<string, unknown> } })
        .__vueParentComponent?.exposed;
    if (!exposed) return null;

    if (typeof exposed.igGrid === 'function' || typeof exposed.ntsGridList === 'function') {
        return {
            mode: 'igGrid',
            element: el,
            getSelected: () => {
                if (typeof exposed.ntsGridList === 'function') {
                    return (exposed.ntsGridList as (a: string) => unknown)('getSelected');
                }
                if (typeof exposed.getSelected === 'function') {
                    return (exposed.getSelected as () => unknown)();
                }
                return undefined;
            },
            setSelected: (ids) => {
                if (typeof exposed.ntsGridList === 'function') {
                    (exposed.ntsGridList as (a: string, p: unknown) => void)('setSelected', ids);
                } else if (typeof exposed.setSelected === 'function') {
                    (exposed.setSelected as (p: unknown) => void)(ids);
                }
            },
            setDataSource: (rows) => {
                if (typeof exposed.igGrid === 'function') {
                    (exposed.igGrid as (a: string, b: string, c: unknown) => void)('option', 'dataSource', rows);
                    (exposed as { dataBind?: () => void }).dataBind?.();
                } else if (typeof exposed.setDataSource === 'function') {
                    (exposed.setDataSource as (r: Record<string, unknown>[]) => void)(rows);
                }
            },
            getDataSource: () => {
                if (typeof exposed.igGrid === 'function') {
                    return (exposed.igGrid as (a: string, b: string) => unknown)('option', 'dataSource') as Record<
                        string,
                        unknown
                    >[];
                }
                return typeof exposed.getDataSource === 'function'
                    ? ((exposed.getDataSource as () => Record<string, unknown>[])() ?? [])
                    : [];
            },
            triggerSelectChange: () => {
                el.dispatchEvent(new CustomEvent('selectionchanged'));
                queueMicrotask(() => el.dispatchEvent(new CustomEvent('selectChange')));
            },
            isMulti: () =>
                typeof exposed.igGridSelection === 'function'
                    ? Boolean((exposed.igGridSelection as (a: string, b: string) => unknown)('option', 'multipleSelection'))
                    : false,
            setFiltered: (v) => el.setAttribute('filtered', v ? 'true' : 'false'),
        };
    }

    if (typeof exposed.ntsTreeDrag === 'function') {
        return {
            mode: 'igTreeDrag',
            element: el,
            getSelected: () => (exposed.ntsTreeDrag as (a: string) => unknown)('getSelected'),
            setSelected: (ids) => (exposed.ntsTreeDrag as (a: string, p: unknown) => void)('setSelected', ids),
            triggerSelectChange: () => el.dispatchEvent(new CustomEvent('selectChange')),
            isMulti: () => Boolean((exposed.ntsTreeDrag as (a: string) => unknown)('isMulti')),
        };
    }

    if (typeof exposed.getSelected === 'function') {
        return {
            mode: 'igTree',
            element: el,
            getSelected: () => (exposed.getSelected as () => unknown)(),
            setSelected: (ids) => (exposed.setSelected as (p: unknown) => void)(ids),
            triggerSelectChange: () => {
                el.dispatchEvent(new CustomEvent('selectionchanged'));
                queueMicrotask(() => el.dispatchEvent(new CustomEvent('selectChange')));
            },
            isMulti: () => (typeof exposed.isMulti === 'function' ? (exposed.isMulti as () => boolean)() : false),
        };
    }

    return null;
}

export function resolveSearchTarget(comId: string): SearchTargetApi | null {
    return registry.get(comId) ?? resolveFromDom(comId);
}

export const common_ui_search_search_target_registry = {
    registerSearchTarget,
    unregisterSearchTarget,
    resolveSearchTarget,
} as const;
