/**
 * formatColumns tree grid — cột checkbox (port treeview-jquery-ext)
 */
import {randomId} from '../../../util/browser';
import type {TreeNodeData, TreeNodeId} from './tree-types';

export interface TreeGridFormatColumnInput {
    key: string;
    header?: string;
    headerText?: string;
    formatType?: string;
    showHeaderCheckbox?: boolean;
    parentCompute?: boolean;
    hidden?: boolean;
    formatter?: (value: unknown, row: TreeNodeData) => string;

    [key: string]: unknown;
}

export function isCheckboxColumn(col: TreeGridFormatColumnInput): boolean {
    return String(col.formatType ?? '').toLowerCase() === 'checkbox';
}

/** Tương đương ntsTreeView('formatColumns', columns, features) */
export function formatTreeGridColumns(
    columns: TreeGridFormatColumnInput[],
    gridUniqId?: string,
): Array<TreeGridFormatColumnInput & {_isCheckbox?: true; _controlPrefix?: string; _parentCompute?: boolean}> {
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
    list: TreeNodeData[],
    childKey: string,
    out: TreeNodeData[] = [],
): TreeNodeData[] {
    for (const n of list) {
        out.push(n);
        const ch = n[childKey] as TreeNodeData[] | undefined;
        if (ch?.length) flatTreeRows(ch, childKey, out);
    }
    return out;
}

export function findTreeNode(
    list: TreeNodeData[],
    id: TreeNodeId,
    pk: string,
    childKey: string,
): TreeNodeData | null {
    for (const n of list) {
        if (n[pk] === id) return n;
        const ch = n[childKey] as TreeNodeData[] | undefined;
        const found = ch?.length ? findTreeNode(ch, id, pk, childKey) : null;
        if (found) return found;
    }
    return null;
}

export function setTreeCellValue(
    source: TreeNodeData[],
    rowId: TreeNodeId,
    columnKey: string,
    value: unknown,
    pk: string,
    childKey: string,
): void {
    const node = findTreeNode(source, rowId, pk, childKey);
    if (node) node[columnKey] = value;
}

/** Con đã check thì cha cũng check (tương đương treeview-jquery-ext checkChildSiblings) */
export function allChildrenChecked(
    node: TreeNodeData,
    columnKey: string,
    childKey: string,
): boolean {
    const ch = node[childKey] as TreeNodeData[] | undefined;
    if (!ch?.length) return Boolean(node[columnKey]);
    return ch.every((c) => Boolean(c[columnKey]));
}

/** treeview-jquery-ext updateX — lan truyền giá trị cha xuống con cháu */
export function propagateCheckboxDown(
    children: TreeNodeData[] | undefined,
    columnKey: string,
    value: boolean,
    childKey: string,
): void {
    if (!children?.length) return;
    for (const child of children) {
        child[columnKey] = value;
        const nested = child[childKey] as TreeNodeData[] | undefined;
        propagateCheckboxDown(nested, columnKey, value, childKey);
    }
}

/** Phản ánh parentCompute lên cha (tương đương checkSiblings) */
export function applyParentComputeUp(
    source: TreeNodeData[],
    rowId: TreeNodeId,
    columnKey: string,
    pk: string,
    childKey: string,
): void {
    const walk = (list: TreeNodeData[]): boolean => {
        for (const node of list) {
            const ch = node[childKey] as TreeNodeData[] | undefined;
            if (!ch?.length) continue;

            if (ch.some((c) => c[pk] === rowId)) {
                node[columnKey] = allChildrenChecked(node, columnKey, childKey);
                applyParentComputeUp(source, node[pk] as TreeNodeId, columnKey, pk, childKey);
                return true;
            }

            if (walk(ch)) {
                node[columnKey] = allChildrenChecked(node, columnKey, childKey);
                applyParentComputeUp(source, node[pk] as TreeNodeId, columnKey, pk, childKey);
                return true;
            }
        }
        return false;
    };
    walk(source);
}

export function buildExpandedIdsFromDepth(
    rows: TreeNodeData[],
    childKey: string,
    pk: string,
    maxDepth: number,
    depth = 0,
    out = new Set<TreeNodeId>(),
): Set<TreeNodeId> {
    for (const row of rows) {
        const rowId = row[pk] as TreeNodeId;
        const ch = row[childKey] as TreeNodeData[] | undefined;
        if (ch?.length && depth < maxDepth) {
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
