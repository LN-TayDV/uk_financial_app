/**
 * formatColumns tree grid â€” cá»™t checkbox (port treeview-jquery-ext)
 */
import {randomId} from '../../../util/browser';

export interface TreeGridFormatColumnInput {
    key: string;
    header?: string;
    headerText?: string;
    formatType?: string;
    showHeaderCheckbox?: boolean;
    parentCompute?: boolean;
    hidden?: boolean;
    formatter?: any;

    [key: string]: any;
}

export function isCheckboxColumn(col: TreeGridFormatColumnInput): boolean {
    return String(col.formatType ?? '').toLowerCase() === 'checkbox';
}

/** TÆ°Æ¡ng Ä‘Æ°Æ¡ng ntsTreeView('formatColumns', columns, features) */
export function formatTreeGridColumns(
    columns: TreeGridFormatColumnInput[],
    gridUniqId?: string,
): Array<TreeGridFormatColumnInput & { _isCheckbox?: true; _controlPrefix?: string; _parentCompute?: boolean }> {
    const uniq = gridUniqId ?? randomId();
    return columns.map((colO) => {
        const col = {...colO};
        if (isCheckboxColumn(col)) {
            return {
                ...col,
                _isCheckbox: true as const,
                _controlPrefix: `nts-grid-control-${uniq}-${col.key}`,
                _parentCompute: col.parentCompute !== false,
                width: col.width ?? 60,
            };
        }
        return col;
    });
}

export function flatTreeRows(
    list: Record<string, any>[],
    childKey: string,
    out: Record<string, any>[] = [],
): Record<string, any>[] {
    for (const n of list) {
        out.push(n);
        const ch = (n[childKey] as Record<string, any>[] | undefined) ?? [];
        if (ch.length) flatTreeRows(ch, childKey, out);
    }
    return out;
}

export function findTreeNode(
    list: Record<string, any>[],
    id: any,
    pk: string,
    childKey: string,
): Record<string, any> | null {
    for (const n of list) {
        if (n[pk] === id) return n;
        const ch = (n[childKey] as Record<string, any>[] | undefined) ?? [];
        const found = findTreeNode(ch, id, pk, childKey);
        if (found) return found;
    }
    return null;
}

export function setTreeCellValue(
    source: Record<string, any>[],
    rowId: any,
    columnKey: string,
    value: any,
    pk: string,
    childKey: string,
): void {
    const node = findTreeNode(source, rowId, pk, childKey);
    if (node) node[columnKey] = value;
}

/** Con ??u on thi cha c?ng on (t??ng ???ng treeview-jquery-ext checkChildSiblings) */
export function allChildrenChecked(
    node: Record<string, any>,
    columnKey: string,
    childKey: string,
): boolean {
    const ch = (node[childKey] as Record<string, any>[] | undefined) ?? [];
    if (!ch.length) return Boolean(node[columnKey]);
    return ch.every((c) => Boolean(c[columnKey]));
}

/** treeview-jquery-ext updateX ? lan gia tr? cha xu?ng con chau */
export function propagateCheckboxDown(
    children: Record<string, any>[] | undefined,
    columnKey: string,
    value: boolean,
    childKey: string,
): void {
    if (!children?.length) return;
    for (const child of children) {
        child[columnKey] = value;
        const nested = (child[childKey] as Record<string, any>[] | undefined) ?? [];
        propagateCheckboxDown(nested, columnKey, value, childKey);
    }
}

/** Ph?n anh parentCompute len cha (t??ng ???ng checkSiblings) */
export function applyParentComputeUp(
    source: Record<string, any>[],
    rowId: any,
    columnKey: string,
    pk: string,
    childKey: string,
): void {
    const walk = (list: Record<string, any>[]): boolean => {
        for (const node of list) {
            const ch = (node[childKey] as Record<string, any>[] | undefined) ?? [];
            if (!ch.length) continue;

            if (ch.some((c) => c[pk] === rowId)) {
                node[columnKey] = allChildrenChecked(node, columnKey, childKey);
                applyParentComputeUp(source, node[pk], columnKey, pk, childKey);
                return true;
            }

            if (walk(ch)) {
                node[columnKey] = allChildrenChecked(node, columnKey, childKey);
                applyParentComputeUp(source, node[pk], columnKey, pk, childKey);
                return true;
            }
        }
        return false;
    };
    walk(source);
}

export function buildExpandedIdsFromDepth(
    rows: Record<string, any>[],
    childKey: string,
    pk: string,
    maxDepth: number,
    depth = 0,
    out = new Set<any>(),
): Set<any> {
    for (const row of rows) {
        const rowId = row[pk];
        const ch = (row[childKey] as Record<string, any>[] | undefined) ?? [];
        if (ch.length && depth < maxDepth) {
            out.add(rowId);
            buildExpandedIdsFromDepth(ch, childKey, pk, maxDepth, depth + 1, out);
        }
    }
    return out;
}

export const common_ui_controls_tree_treeGridFormatColumns = {
    formatTreeGridColumns,
    isCheckboxColumn,
    flatTreeRows,
    findTreeNode,
    setTreeCellValue,
    propagateCheckboxDown,
    allChildrenChecked,
    applyParentComputeUp,
    buildExpandedIdsFromDepth,
} as const;
