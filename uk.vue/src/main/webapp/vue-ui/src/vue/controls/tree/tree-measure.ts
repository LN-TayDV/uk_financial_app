import {GRID_MAX_WIDTH_CHAR, resolveGridScrollGutterPx} from '../../grid/grid-constants';
import {TREE_EXPANDER_PX, TREE_GRID_CELL_PAD_X, TREE_INDENT_PX,} from './tree-constants';

/** TreeGrid treeColContentLength  Edepth めEchar 換算！E7�E�E*/
export const treeDepthExtraChars = (depth: number, flatTextAlign = false): number => {
    if (flatTextAlign) return Math.ceil(TREE_EXPANDER_PX / 7);
    return Math.ceil((depth * TREE_INDENT_PX + TREE_EXPANDER_PX) / 7);
};

/** TreeGrid treeColumnWidthFromLength と同一 */
export function treeColumnWidthFromLength(length: number, addScroll = false): number {
    let w = length * GRID_MAX_WIDTH_CHAR + TREE_GRID_CELL_PAD_X;
    if (addScroll) w += resolveGridScrollGutterPx();
    return w;
}

export type TreeWidthRow = { text: string; depth: number };

/** 全ノ�Eドを走査  E展開状態に依存しなぁE*/
export function collectTreeWidthRows(
    nodes: Record<string, any>[],
    textKey: string,
    childKey: string,
): TreeWidthRow[] {
    const rows: TreeWidthRow[] = [];
    const walk = (list: Record<string, any>[], depth: number) => {
        for (const node of list) {
            rows.push({text: String(node[textKey] ?? ''), depth});
            const children = node[childKey] as Record<string, any>[] | undefined;
            if (children?.length) walk(children, depth + 1);
        }
    };
    walk(nodes, 0);
    return rows;
}

/** TreeGrid 列幁E���Eと同型  EheaderText は TreeGrid ヘッダー相彁E*/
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
    // ヘッダー省略防止  E等幁E��算と実フォント幁E�E差めE1 斁E���E吸叁E
    if (headerText.length > 0) {
        maxLen = Math.max(maxLen, headerText.length + 1);
    }
    return maxLen;
}

/** igTree シェル幁E ETreeGrid 1 列目と同じロジチE�� */
export function computeIgTreeShellWidthFromData(
    nodes: Record<string, any>[],
    textKey: string,
    childKey: string,
    flatTextAlign = false,
    options?: { headerText?: string; addScrollGutter?: boolean; maxContentLength?: number },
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
