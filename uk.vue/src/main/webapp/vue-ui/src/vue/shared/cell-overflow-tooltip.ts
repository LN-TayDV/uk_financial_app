/**
 * ï¿½Zï¿½ï¿½ï¿½È—ï¿½ï¿½ï¿½ï¿½cï¿½[ï¿½ï¿½ï¿½`ï¿½bï¿½v ? TGrid / GridList / TreeGrid ï¿½ï¿½ï¿½ï¿½
 */
export const CELL_OVERFLOW_TOOLTIP_MAX_WIDTH = 300;

/** ï¿½È—ï¿½ tooltip ? ï¿½ï¿½ï¿½ï¿½ DOM classï¿½iTGrid ï¿½ï¿½ .tgrid-cell-tooltip ï¿½ï¿½ aliasï¿½j */
export const CELL_OVERFLOW_TOOLTIP_CLASS = 'gtt-cell-overflow-tooltip';

export interface CellOverflowTooltipPosition {
    left: number;
    top: number;
    maxWidth: number;
    /** ï¿½Zï¿½ï¿½ï¿½ï¿½ ? overlay ï¿½ï¿½ï¿½ÉÅï¿½ï¿½ï¿½ï¿½Æ‚ï¿½ï¿½ÄŽgï¿½ï¿½ */
    minWidth: number;
}

export interface CellOverflowTooltipState extends CellOverflowTooltipPosition {
    visible: boolean;
    text: string;
}

/** Range ï¿½ÅŽï¿½ï¿½ï¿½ï¿½ð‘ª’ï¿½ ? boundary ï¿½ï¿½ table-cellï¿½itext-limited ï¿½ï¿½ï¿½j */
function isTextOverflowedByRange(el: HTMLElement, boundary?: HTMLElement): boolean {
    const text = el.textContent?.trim();
    if (!text) return false;
    const bound = boundary ?? el;
    const visibleW = bound.getBoundingClientRect().width;
    if (visibleW <= 0) return false;
    try {
        const range = document.createRange();
        range.selectNodeContents(el);
        return range.getBoundingClientRect().width > visibleW + 1;
    } catch {
        return false;
    }
}

/** ï¿½Zï¿½ï¿½ï¿½ï¿½ï¿½eï¿½Lï¿½Xï¿½gï¿½ï¿½ï¿½È—ï¿½ï¿½iï¿½cï¿½jï¿½ï¿½ï¿½ï¿½Ä‚ï¿½ï¿½é‚© */
export function isTextOverflowed(el: HTMLElement): boolean {
    if (el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1) {
        return true;
    }
    return isTextOverflowedByRange(el);
}

/** ï¿½ï¿½ï¿½ï¿½vï¿½fï¿½ÆƒZï¿½ï¿½ï¿½{ï¿½Ì‚Ì—ï¿½ï¿½ï¿½ï¿½ÅÈ—ï¿½ï¿½ð”»’ï¿½itext-limited / table-layout:fixed ï¿½Î‰ï¿½ï¿½j */
export function isCellTextOverflowed(cell: HTMLElement): boolean {
    const measure = getCellTooltipMeasureEl(cell);
    const text = (measure.textContent ?? '').trim();
    if (!text) return false;

    if (isTextOverflowed(measure)) return true;
    if (measure !== cell && isTextOverflowed(cell)) return true;

    const cellW = cell.getBoundingClientRect().width;
    if (cellW > 0 && isTextOverflowedByRange(measure, cell)) return true;

    return false;
}

function elementHasClass(el: Element, cls: string): boolean {
    const cn = (el as HTMLElement).className;
    if (typeof cn === 'string' && cn.split(/\s+/).filter(Boolean).includes(cls)) {
        return true;
    }
    try {
        return el.classList?.contains(cls) ?? false;
    } catch {
        return false;
    }
}

function matchesSelector(el: HTMLElement, selector: string): boolean {
    if (selector.startsWith('.')) {
        const classes = selector.slice(1).split('.').filter(Boolean);
        if (classes.length > 1) {
            return classes.every((cls) => elementHasClass(el, cls));
        }
        return elementHasClass(el, classes[0] ?? '');
    }
    try {
        return el.matches?.(selector) ?? false;
    } catch {
        return false;
    }
}

/** ï¿½cï¿½æ‚©ï¿½ï¿½Rï¿½ï¿½ï¿½eï¿½iï¿½ï¿½ï¿½Eï¿½ï¿½Tï¿½ï¿½ */
export function findTooltipContainerBounds(
    anchor: HTMLElement,
    containerSelectors: string[],
): DOMRect {
    for (const selector of containerSelectors) {
        if (typeof anchor.closest === 'function') {
            const el = anchor.closest(selector) as HTMLElement | null;
            if (el) return el.getBoundingClientRect();
        }
        let node: Node | null = anchor;
        while (node) {
            const el = node as HTMLElement;
            if (el.nodeType === 1 && matchesSelector(el, selector)) {
                return el.getBoundingClientRect();
            }
            node = el.parentElement ?? el.parentNode ?? null;
        }
    }
    return anchor.getBoundingClientRect();
}

/** ï¿½È—ï¿½ï¿½ï¿½ï¿½ï¿½Ì‘ï¿½ï¿½ï¿½vï¿½f ? tree-text / tree-node-label / .mlabel / span */
export function getCellTooltipMeasureEl(cell: HTMLElement): HTMLElement {
    if (elementHasClass(cell, 'tree-node-label') || elementHasClass(cell, 'tree-text')) {
        return cell;
    }
    if (typeof cell.querySelector === 'function') {
        const treeText = cell.querySelector('.tree-text') as HTMLElement | null;
        if (treeText) return treeText;
        const nodeLabel = cell.querySelector('.tree-node-label') as HTMLElement | null;
        if (nodeLabel) return nodeLabel;
        const label = cell.querySelector('.mlabel') as HTMLElement | null;
        if (label) return label;
        const limited = cell.querySelector('span.text-limited') as HTMLElement | null;
        if (limited) return limited;
        const span = cell.querySelector('span') as HTMLElement | null;
        if (span) return span;
    }
    const nodes = (cell as { childNodes?: ArrayLike<Node> }).childNodes;
    if (nodes) {
        for (let i = 0; i < nodes.length; i++) {
            const n = nodes[i] as HTMLElement | undefined;
            if (!n || n.nodeType !== 1) continue;
            if (elementHasClass(n, 'mlabel') || n.tagName === 'SPAN') return n;
        }
    }
    return cell;
}

/** ï¿½Zï¿½ï¿½ï¿½ï¿½ï¿½[ï¿½ÉÚ‚ï¿½ï¿½ï¿½ tooltip ï¿½ï¿½ï¿½Wï¿½iTGrid INFOBULLE ï¿½ï¿½ï¿½ï¿½ï¿½j */
export function resolveCellTooltipPosition(
    anchor: HTMLElement,
    _text: string,
    containerSelectors: string[] = ['.nts-tgrid'],
): CellOverflowTooltipPosition {
    const rect = anchor.getBoundingClientRect();
    const bounds = findTooltipContainerBounds(anchor, containerSelectors);

    const gridSpan = Math.max(0, bounds.right - bounds.left);
    let maxWidth = Math.min(CELL_OVERFLOW_TOOLTIP_MAX_WIDTH, gridSpan);

    let left = rect.left;
    const top = rect.bottom;
    const minWidth = Math.max(0, rect.width);

    if (left + maxWidth > bounds.right) {
        left = bounds.right - maxWidth;
    }
    if (left < bounds.left) {
        left = bounds.left;
    }
    if (left + maxWidth > bounds.right) {
        maxWidth = Math.max(0, bounds.right - left);
    }

    return {left, top, maxWidth, minWidth};
}

/** mouseenter ï¿½ï¿½ï¿½ÉÈ—ï¿½ï¿½Zï¿½ï¿½ï¿½È‚ï¿½ tooltip ï¿½\ï¿½ï¿½ */
export function showOverflowTooltipIfNeeded(
    cell: HTMLElement,
    showAt: (text: string, anchor: HTMLElement) => void,
): void {
    const measureEl = getCellTooltipMeasureEl(cell);
    const text = (measureEl.textContent ?? '').trim();
    if (!text || !isCellTextOverflowed(cell)) return;
    showAt(text, cell);
}

export const common_ui_shared_cellOverflowTooltip = {
    CELL_OVERFLOW_TOOLTIP_CLASS,
    isTextOverflowed,
    isCellTextOverflowed,
    getCellTooltipMeasureEl,
    findTooltipContainerBounds,
    resolveCellTooltipPosition,
    showOverflowTooltipIfNeeded,
    CELL_OVERFLOW_TOOLTIP_MAX_WIDTH,
} as const;
