/**
 * treeview-jquery-ext / ntsTreeDrag ? imperative API
 */
import type {Ref} from 'vue';

export interface TreeViewApiOptions {
    nodes: Ref<Record<string, any>[]>;
    valueKey: () => string;
    childKey: () => string;
    selectedSet: Ref<Set<any>>;
    expandedIds: Ref<Set<any>>;
    disabledIds: Ref<Set<any>>;
    multiple: () => boolean;
    enable: () => boolean;
    onSelect: (id: any) => void;
    onDeselectAll: () => void;
    rootRef: Ref<any>;
}

function flattenTree(
    list: Record<string, any>[],
    childKey: string,
    valueKey: string,
    out: Record<string, any>[] = [],
): Record<string, any>[] {
    for (const n of list) {
        out.push(n);
        const ch = n[childKey] as Record<string, any>[] | undefined;
        if (ch?.length) flattenTree(ch, childKey, valueKey, out);
    }
    return out;
}

export function createTreeViewApi(opts: TreeViewApiOptions) {
    const flat = () => flattenTree(opts.nodes.value, opts.childKey(), opts.valueKey());

    function getSelected(): any | any[] | undefined {
        const set = opts.selectedSet.value;
        if (opts.multiple()) return [...set];
        const first = [...set][0];
        return first ?? undefined;
    }

    function getSelectedID(): any {
        const s = getSelected();
        return Array.isArray(s) ? s[0] : s;
    }

    function setSelected(id: any | any[]): void {
        if (!opts.enable()) return;
        if (Array.isArray(id)) {
            for (const v of id) opts.onSelect(v);
        } else {
            opts.onSelect(id);
        }
    }

    function deselectAll(): void {
        opts.onDeselectAll();
    }

    function virtualScrollTo(_pos: string): void {
        const id = getSelectedID();
        if (id == null) return;
        const root = opts.rootRef.value;
        const node = root?.querySelector(`[data-node-id="${String(id)}"]`) as any;
        node?.scrollIntoView({block: 'nearest'});
    }

    function expandToNode(id: any): void {
        opts.expandedIds.value.add(id);
        virtualScrollTo('0px');
    }

    function normalizeIds(ids: any): any[] {
        if (ids == null) return [];
        return Array.isArray(ids) ? ids : [ids];
    }

    function disableRows(rowIds: any): void {
        const next = new Set(opts.disabledIds.value);
        for (const id of normalizeIds(rowIds)) next.add(id);
        opts.disabledIds.value = next;
    }

    function enableRows(rowIds: any): void {
        const next = new Set(opts.disabledIds.value);
        for (const id of normalizeIds(rowIds)) next.delete(id);
        opts.disabledIds.value = next;
    }

    function ntsTreeView(action: string, param?: any, _param2?: any): any {
        switch (action) {
            case 'getSelected':
                return getSelected();
            case 'setSelected':
                setSelected(param as unknown);
                return undefined;
            case 'deselectAll':
                deselectAll();
                return undefined;
            case 'virtualScrollTo':
                virtualScrollTo(String(param ?? '0px'));
                return undefined;
            case 'disableRows':
                disableRows(param);
                return undefined;
            case 'enableRows':
                enableRows(param);
                return undefined;
            default:
                return undefined;
        }
    }

    function expandAll(): void {
        for (const n of flat()) opts.expandedIds.value.add(n[opts.valueKey()]);
    }

    function collapseAll(): void {
        opts.expandedIds.value = new Set();
    }

    return {
        getSelected,
        getSelectedID,
        setSelected,
        deselectAll,
        virtualScrollTo,
        expandToNode,
        disableRows,
        enableRows,
        expandAll,
        collapseAll,
        isMulti: () => opts.multiple(),
        ntsTreeView,
    };
}

export const common_ui_controls_tree_treeViewApi = {
    createTreeViewApi,
} as const;
