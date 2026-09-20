import {GRID_MAX_WIDTH_CHAR, resolveGridScrollGutterPx} from '../../grid/grid-constants';
import {TREE_EXPANDER_PX, TREE_GRID_CELL_PAD_X, TREE_INDENT_PX,} from './tree-constants';

/** TreeGrid treeColContentLength â€Edepth ã‚Echar æ›ç®—ï¼E7ï¿½Eï¿½E*/
export const treeDepthExtraChars = (depth: number, flatTextAlign = false): number => {
    if (flatTextAlign) return Math.ceil(TREE_EXPANDER_PX / 7);
    return Math.ceil((depth * TREE_INDENT_PX + TREE_EXPANDER_PX) / 7);
};

/** TreeGrid treeColumnWidthFromLength ã¨åŒä¸€ */
export function treeColumnWidthFromLength(length: number, addScroll = false): number {
    let w = length * GRID_MAX_WIDTH_CHAR + TREE_GRID_CELL_PAD_X;
    if (addScroll) w += resolveGridScrollGutterPx();
    return w;
}

export type TreeWidthRow = { text: string; depth: number };

/** å…¨ãƒŽï¿½Eãƒ‰ã‚’èµ°æŸ» â€Eå±•é–‹çŠ¶æ…‹ã«ä¾å­˜ã—ãªãE*/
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

/** TreeGrid åˆ—å¹Eï¿½ï¿½ï¿½Eã¨åŒåž‹ â€EheaderText ã¯ TreeGrid ãƒ˜ãƒƒãƒ€ãƒ¼ç›¸å½E*/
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
    // ãƒ˜ãƒƒãƒ€ãƒ¼çœç•¥é˜²æ­¢ â€Eç­‰å¹Eï¿½ï¿½ç®—ã¨å®Ÿãƒ•ã‚©ãƒ³ãƒˆå¹Eï¿½Eå·®ã‚E1 æ–Eï¿½ï¿½ï¿½Eå¸åE
    if (headerText.length > 0) {
        maxLen = Math.max(maxLen, headerText.length + 1);
    }
    return maxLen;
}

/** igTree ã‚·ã‚§ãƒ«å¹Eâ€ETreeGrid 1 åˆ—ç›®ã¨åŒã˜ãƒ­ã‚¸ãƒEï¿½ï¿½ */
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
