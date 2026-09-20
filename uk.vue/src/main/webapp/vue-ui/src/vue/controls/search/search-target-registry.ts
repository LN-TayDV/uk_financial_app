/**
 * ntsSearchBox ? registry component ??i t??ng tim ki?m (gi?i comId)
 */
export type SearchTargetMode = 'igGrid' | 'igTree' | 'igTreeDrag';

export interface SearchTargetApi {
    mode: SearchTargetMode;
    element: HTMLElement;
    getSelected: () => any;
    setSelected: (ids: any | any[]) => void;
    setDataSource?: (rows: Record<string, any>[]) => void;
    getDataSource?: () => Record<string, any>[];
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

/** ko resolveIgGridFromComId ? gi?i grid trọng listbox-wrapper */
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
    const exposed = (el as HTMLElement & { __vueParentComponent?: { exposed?: Record<string, any> } })
        .__vueParentComponent?.exposed;
    if (!exposed) return null;

    if (typeof exposed.igGrid === 'function' || typeof exposed.ntsGridList === 'function') {
        return {
            mode: 'igGrid',
            element: el,
            getSelected: () => {
                if (typeof exposed.ntsGridList === 'function') {
                    return (exposed.ntsGridList as (a: string) => any)('getSelected');
                }
                if (typeof exposed.getSelected === 'function') {
                    return (exposed.getSelected as () => any)();
                }
                return undefined;
            },
            setSelected: (ids) => {
                if (typeof exposed.ntsGridList === 'function') {
                    (exposed.ntsGridList as (a: string, p: any) => void)('setSelected', ids);
                } else if (typeof exposed.setSelected === 'function') {
                    (exposed.setSelected as (p: any) => void)(ids);
                }
            },
            setDataSource: (rows) => {
                if (typeof exposed.igGrid === 'function') {
                    (exposed.igGrid as (a: string, b: string, c: any) => void)('option', 'dataSource', rows);
                    (exposed as { dataBind?: () => void }).dataBind?.();
                } else if (typeof exposed.setDataSource === 'function') {
                    (exposed.setDataSource as (r: Record<string, any>[]) => void)(rows);
                }
            },
            getDataSource: () => {
                if (typeof exposed.igGrid === 'function') {
                    return (exposed.igGrid as (a: string, b: string) => any)('option', 'dataSource') as Record<
                        string,
                        unknown
                    >[];
                }
                return typeof exposed.getDataSource === 'function'
                    ? ((exposed.getDataSource as () => Record<string, any>[])() ?? [])
                    : [];
            },
            triggerSelectChange: () => {
                el.dispatchEvent(new CustomEvent('selectionchanged'));
                queueMicrotask(() => el.dispatchEvent(new CustomEvent('selectChange')));
            },
            isMulti: () =>
                typeof exposed.igGridSelection === 'function'
                    ? Boolean((exposed.igGridSelection as (a: string, b: string) => any)('option', 'multipleSelection'))
                    : false,
            setFiltered: (v) => el.setAttribute('filtered', v ? 'true' : 'false'),
        };
    }

    if (typeof exposed.ntsTreeDrag === 'function') {
        return {
            mode: 'igTreeDrag',
            element: el,
            getSelected: () => (exposed.ntsTreeDrag as (a: string) => any)('getSelected'),
            setSelected: (ids) => (exposed.ntsTreeDrag as (a: string, p: any) => void)('setSelected', ids),
            triggerSelectChange: () => el.dispatchEvent(new CustomEvent('selectChange')),
            isMulti: () => Boolean((exposed.ntsTreeDrag as (a: string) => any)('isMulti')),
        };
    }

    if (typeof exposed.getSelected === 'function') {
        return {
            mode: 'igTree',
            element: el,
            getSelected: () => (exposed.getSelected as () => any)(),
            setSelected: (ids) => (exposed.setSelected as (p: any) => void)(ids),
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
