/**
 * LÃ m pháº³ng cÃ¢y NtsTreeGridView â€” logic thuáº§n, test Ä‘Æ°á»£c
 */
export type TreeFlatRow = Record<string, unknown> & {
    _depth: number;
    _hasChildren: boolean;
    _id: unknown;
};

export function flattenTreeRows(
    list: Record<string, unknown>[],
    options: {
        primaryKey: string;
        childDataKey: string;
        expandedIds: Set<unknown>;
        depth?: number;
        output?: TreeFlatRow[];
    },
): TreeFlatRow[] {
    const depth = options.depth ?? 0;
    const out = options.output ?? [];

    for (const node of list) {
        const rowId = node[options.primaryKey];
        const children = (node[options.childDataKey] as Record<string, unknown>[]) ?? [];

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
