/**
 * Làm phẳng cây NtsTreeGridView — logic thuần, test được
 */
import type {TreeNodeData, TreeNodeId} from './tree-types';

export type TreeFlatRow = TreeNodeData & {
    _depth: number;
    _hasChildren: boolean;
    _id: TreeNodeId;
};

export function flattenTreeRows(
    list: TreeNodeData[],
    options: {
        primaryKey: string;
        childDataKey: string;
        expandedIds: Set<TreeNodeId>;
        depth?: number;
        output?: TreeFlatRow[];
    },
): TreeFlatRow[] {
    const depth = options.depth ?? 0;
    const out = options.output ?? [];

    for (const node of list) {
        const rowId = node[options.primaryKey] as TreeNodeId;
        const children = (node[options.childDataKey] as TreeNodeData[] | undefined) ?? [];

        out.push({
            ...node,
            _depth: depth,
            _hasChildren: children.length > 0,
            _id: rowId,
        });

        if (!children.length) {
            continue;
        }
        if (options.expandedIds.has(rowId)) {
            flattenTreeRows(children, {
                ...options,
                depth: depth + 1,
                output: out,
            });
        }
    }

    return out;
}
