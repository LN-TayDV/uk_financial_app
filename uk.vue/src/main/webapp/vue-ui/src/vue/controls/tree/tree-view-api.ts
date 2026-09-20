/**
 * treeview-jquery-ext / ntsTreeDrag — imperative API
 */
import type {Ref} from 'vue';
import type {TreeNodeData, TreeNodeId} from './tree-types';

export interface TreeViewApiOptions {
    nodes: Ref<TreeNodeData[]>;
    valueKey: () => string;
    childKey: () => string;
    selectedSet: Ref<Set<TreeNodeId>>;
    expandedIds: Ref<Set<TreeNodeId>>;
    disabledIds: Ref<Set<TreeNodeId>>;
    multiple: () => boolean;
    enable: () => boolean;
    onSelect: (id: TreeNodeId) => void;
    onDeselectAll: () => void;
    rootRef: Ref<HTMLElement | null>;
}

function flattenTree(
    list: TreeNodeData[],
    childKey: string,
    valueKey: string,
    out: TreeNodeData[] = [],
): TreeNodeData[] {
    for (const n of list) {
        out.push(n);
        const ch = n[childKey] as TreeNodeData[] | undefined;
        if (ch?.length) flattenTree(ch, childKey, valueKey, out);
    }
    return out;
}

export function createTreeViewApi(opts: TreeViewApiOptions) {
    const flat = () => flattenTree(opts.nodes.value, opts.childKey(), opts.valueKey());

    function getSelected(): TreeNodeId | TreeNodeId[] | undefined {
        const set = opts.selectedSet.value;
        if (opts.multiple()) return [...set];
        const first = [...set][0];
        return first ?? undefined;
    }

    function getSelectedID(): TreeNodeId | undefined {
        const s = getSelected();
        return Array.isArray(s) ? s[0] : s;
    }

    function setSelected(id: TreeNodeId | TreeNodeId[]): void {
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
        const node = root?.querySelector(`[data-node-id="${String(id)}"]`) as HTMLElement | null;
        node?.scrollIntoView({block: 'nearest'});
    }

    function expandToNode(id: TreeNodeId): void {
        opts.expandedIds.value.add(id);
        virtualScrollTo('0px');
    }

    function normalizeIds(ids: unknown): TreeNodeId[] {
        if (ids == null) return [];
        return Array.isArray(ids) ? ids as TreeNodeId[] : [ids as TreeNodeId];
    }

    function disableRows(rowIds: unknown): void {
        const next = new Set(opts.disabledIds.value);
        for (const id of normalizeIds(rowIds)) next.add(id);
        opts.disabledIds.value = next;
    }

    function enableRows(rowIds: unknown): void {
        const next = new Set(opts.disabledIds.value);
        for (const id of normalizeIds(rowIds)) next.delete(id);
        opts.disabledIds.value = next;
    }

    function ntsTreeView(action: string, param?: unknown, _param2?: unknown): unknown {
        switch (action) {
            case 'getSelected':
                return getSelected();
            case 'setSelected':
                setSelected(param as TreeNodeId);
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
        for (const n of flat()) {
            const key = n[opts.valueKey()];
            if (key !== undefined) opts.expandedIds.value.add(key as TreeNodeId);
        }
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
