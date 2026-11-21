/**
 * treegrid-jquery-ext ntsTreeGrid — imperative API
 */
import type {Ref} from 'vue';
import type {TreeNodeData, TreeNodeId} from './tree-types';

export interface TreeGridApiOptions {
    getDataSource: () => TreeNodeData[];
    setDataSource: (rows: TreeNodeData[]) => void;
    getSelected: () => TreeNodeId | TreeNodeId[] | undefined;
    setSelected: (id: TreeNodeId | TreeNodeId[]) => void;
    valueKey: () => string;
    expandedIds: Ref<Set<TreeNodeId>>;
}

export function createTreeGridApi(opts: TreeGridApiOptions) {
    function getDataSource(): TreeNodeData[] {
        return opts.getDataSource();
    }

    function setDataSource(sources: TreeNodeData[]): void {
        if (sources == null) return;
        opts.setDataSource(sources);
    }

    function getSelected(): TreeNodeId | TreeNodeId[] | undefined {
        return opts.getSelected();
    }

    function setSelected(value: TreeNodeId | TreeNodeId[]): void {
        opts.setSelected(value);
        if (value != null && !Array.isArray(value)) {
            const next = new Set(opts.expandedIds.value);
            next.add(value);
            opts.expandedIds.value = next;
        }
    }

    function ntsTreeGrid(action: string, param?: unknown): unknown {
        switch (action) {
            case 'getDataSource':
                return getDataSource();
            case 'setDataSource':
                setDataSource(param as TreeNodeData[]);
                return undefined;
            case 'getSelected':
                return getSelected();
            case 'setSelected':
                setSelected(param as TreeNodeId);
                return undefined;
            default:
                return undefined;
        }
    }

    return {getDataSource, setDataSource, getSelected, setSelected, ntsTreeGrid};
}

export const common_ui_controls_tree_treeGridApi = {
    createTreeGridApi,
} as const;
