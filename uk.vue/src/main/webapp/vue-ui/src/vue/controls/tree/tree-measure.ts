import {GRID_MAX_WIDTH_CHAR, resolveGridScrollGutterPx} from '../../grid/grid-constants';
import {TREE_EXPANDER_PX, TREE_GRID_CELL_PAD_X, TREE_INDENT_PX} from './tree-constants';
import type {TreeNodeData} from './tree-types';

/** TreeGrid treeColContentLength — depth × char width (7px/char) */
export const treeDepthExtraChars = (depth: number, flatTextAlign = false): number => {
    if (flatTextAlign) return Math.ceil(TREE_EXPANDER_PX / 7);
    return Math.ceil((depth * TREE_INDENT_PX + TREE_EXPANDER_PX) / 7);
};

/** TreeGrid treeColumnWidthFromLength — cùng logic base.web */
export function treeColumnWidthFromLength(length: number, addScroll = false): number {
    let w = length * GRID_MAX_WIDTH_CHAR + TREE_GRID_CELL_PAD_X;
    if (addScroll) w += resolveGridScrollGutterPx();
    return w;
}

export type TreeWidthRow = {text: string; depth: number};

/** Duyệt tất cả node — phụ thuộc trạng thái expanded */
export function collectTreeWidthRows(
    nodes: TreeNodeData[],
    textKey: string,
    childKey: string,
): TreeWidthRow[] {
    const rows: TreeWidthRow[] = [];
    const walk = (list: TreeNodeData[], depth: number) => {
        for (const node of list) {
            rows.push({text: String(node[textKey] ?? ''), depth});
            const children = node[childKey] as TreeNodeData[] | undefined;
            if (children?.length) walk(children, depth + 1);
        }
    };
    walk(nodes, 0);
    return rows;
}

/** Tính độ dài content cho TreeGrid column */
export function computeTreeColumnContentLength(
    rows: TreeWidthRow[],
    headerText = '',
    flatTextAlign = false,
    minLen = 10,
): number {
    let maxLen = Math.max(headerText.length, minLen);
    for (const {text, depth} of rows) {
        maxLen = Math.max(maxLen, text.length + treeDepthExtraChars(depth, flatTextAlign));
    }
    // Luôn đủ cho header
    if (headerText.length > 0) {
        maxLen = Math.max(maxLen, headerText.length + 1);
    }
    return maxLen;
}

/** Tính igTree shell width — cùng logic TreeGrid column 1 */
export function computeIgTreeShellWidthFromData(
    nodes: TreeNodeData[],
    textKey: string,
    childKey: string,
    flatTextAlign = false,
    options?: {headerText?: string; addScrollGutter?: boolean; maxContentLength?: number},
): number {
    const rows = collectTreeWidthRows(nodes, textKey, childKey);
    let len = computeTreeColumnContentLength(
        rows,
        options?.headerText ?? '',
        flatTextAlign,
    );
    if (options?.maxContentLength != null && options.maxContentLength > 0) {
        len = Math.min(len, options.maxContentLength);
    }
    return treeColumnWidthFromLength(len, !!options?.addScrollGutter);
}
