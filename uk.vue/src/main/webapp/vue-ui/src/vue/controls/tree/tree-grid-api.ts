/**
 * treegrid-jquery-ext ntsTreeGrid ? imperative API
 */
import type {Ref} from 'vue';

export interface TreeGridApiOptions {
    getDataSource: () => Record<string, any>[];
    setDataSource: (rows: Record<string, any>[]) => void;
    getSelected: () => any;
    setSelected: (id: any) => void;
    valueKey: () => string;
    expandedIds: Ref<Set<any>>;
}

export function createTreeGridApi(opts: TreeGridApiOptions) {
    function getDataSource(): Record<string, any>[] {
        return opts.getDataSource();
    }

    function setDataSource(sources: Record<string, any>[]) {
        if (sources == null) return;
        opts.setDataSource(sources);
    }

    function getSelected(): any {
        return opts.getSelected();
    }

    function setSelected(value: any): void {
        opts.setSelected(value);
        if (value != null && !Array.isArray(value)) {
            const next = new Set(opts.expandedIds.value);
            next.add(value);
            opts.expandedIds.value = next;
        }
    }

    function ntsTreeGrid(action: string, param?: any): any {
        switch (action) {
            case 'getDataSource':
                return getDataSource();
            case 'setDataSource':
                setDataSource(param as Record<string, any>[]);
                return undefined;
            case 'getSelected':
                return getSelected();
            case 'setSelected':
                setSelected(param);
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
