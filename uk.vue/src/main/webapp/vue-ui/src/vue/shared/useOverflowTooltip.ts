/**
 * ã‚»ãƒ«çœç•¥ tooltip â€Eã‚³ãƒ³ãƒï¿½Eãƒãƒ³ãƒˆåˆ¥ã« resolveCell / bounds ã‚’æ¸¡ãE */
import {onMounted, onUnmounted, ref, type Ref, watch} from 'vue';
import {
    CELL_OVERFLOW_TOOLTIP_MAX_WIDTH,
    type CellOverflowTooltipState,
    getCellTooltipMeasureEl,
    isCellTextOverflowed,
    resolveCellTooltipPosition,
} from './cell-overflow-tooltip';
import {bindOverflowTooltipDismiss, type OverflowTooltipDismissHandle,} from './overflow-tooltip-dismiss';

export interface OverflowTooltipOptions {
    /** ãƒ›ãƒãƒ¼å¯¾è±¡ã‚»ãƒ«ï¿½Eï¿½Eull ãªã‚‰ç„¡è¦–ï¼E*/
    resolveCell: (target: HTMLElement) => HTMLElement | null;
    /** ãƒEï¿½Eãƒ«ãƒãƒƒãƒ—ã‚’åŽã‚ã‚‹å¢Eï¿½ï¿½ */
    boundsSelectors: string[];
    /** false ã®ã¨ãEroot å§”è­²ã‚’ä½¿ã‚ãš onCellMouseEnter ã‚Etd ã«ç›´æŽ¥ä»˜ä¸E*/
    delegate?: boolean;
    /** false ã§ tooltip ç„¡åŠ¹ï¿½Eï¿½EnableTooltip propï¿½Eï¿½E*/
    enabled?: Ref<boolean> | (() => boolean);
}

type RootSource = Ref<HTMLElement | null> | (() => HTMLElement | null);

function resolveRoot(source: RootSource): HTMLElement | null {
    return typeof source === 'function' ? source() : source.value;
}

function resolveEnabled(source?: Ref<boolean> | (() => boolean)): boolean {
    if (source == null) return true;
    return typeof source === 'function' ? source() : source.value;
}

function eventTargetAsElement(target: EventTarget | null): HTMLElement | null {
    if (target instanceof HTMLElement) return target;
    if (target instanceof Node && target.parentElement) return target.parentElement;
    return null;
}

export function useOverflowTooltip(rootSource: RootSource, options: OverflowTooltipOptions) {
    const state = ref<CellOverflowTooltipState>({
        visible: false,
        text: '',
        left: 0,
        top: 0,
        maxWidth: CELL_OVERFLOW_TOOLTIP_MAX_WIDTH,
        minWidth: 0,
    });

    let activeCell: HTMLElement | null = null;

    const hide = () => {
        activeCell = null;
        state.value = {...state.value, visible: false};
    };

    const showAt = (text: string, anchor: HTMLElement) => {
        const pos = resolveCellTooltipPosition(anchor, text, options.boundsSelectors);
        state.value = {
            visible: true,
            text,
            ...pos,
        };
    };

    const showCellTooltip = (cell: HTMLElement) => {
        if (!resolveEnabled(options.enabled)) {
            hide();
            return;
        }
        const measure = getCellTooltipMeasureEl(cell);
        const text = (measure.textContent ?? '').trim();
        if (!text || !isCellTextOverflowed(cell)) {
            hide();
            return;
        }
        activeCell = cell;
        showAt(text, cell);
    };

    const onMouseOver = (e: MouseEvent) => {
        if (!resolveEnabled(options.enabled)) return;
        const root = resolveRoot(rootSource);
        if (!root) return;

        const hit = eventTargetAsElement(e.target);
        if (!hit) return;

        const cell = options.resolveCell(hit);
        if (!cell || !root.contains(cell)) {
            hide();
            return;
        }

        const from = eventTargetAsElement(e.relatedTarget);
        const fromCell = from ? options.resolveCell(from) : null;
        if (fromCell === cell && cell === activeCell && state.value.visible) return;

        showCellTooltip(cell);
    };

    const onMouseOut = (e: MouseEvent) => {
        const related = e.relatedTarget;
        if (related instanceof Node && activeCell?.contains(related)) return;
        hide();
    };

    /** TGrid åŒæ§Eâ€Etd ã¸ç›´æŽ¥ä»˜ä¸Žï¼EridList ç­‰ï¼E*/
    const onCellMouseEnter = (e: MouseEvent) => {
        const cell = e.currentTarget instanceof HTMLElement ? e.currentTarget : null;
        if (!cell) return;
        showCellTooltip(cell);
    };

    const onCellMouseLeave = () => {
        hide();
    };

    let boundRoot: HTMLElement | null = null;
    let dismissRoot: HTMLElement | null = null;
    let dismissHandle: OverflowTooltipDismissHandle | null = null;
    const useDelegate = options.delegate !== false;

    const bindDismiss = () => {
        const root = resolveRoot(rootSource);
        if (!root) {
            dismissHandle?.unbind();
            dismissHandle = null;
            dismissRoot = null;
            return;
        }
        if (root === dismissRoot) {
            dismissHandle?.refreshScrollTargets();
            return;
        }
        dismissHandle?.unbind();
        dismissRoot = root;
        dismissHandle = bindOverflowTooltipDismiss(root, hide);
    };

    const bind = () => {
        bindDismiss();
        if (!useDelegate) return;
        const root = resolveRoot(rootSource);
        if (!root || root === boundRoot) return;
        if (boundRoot) {
            boundRoot.removeEventListener('mouseover', onMouseOver);
            boundRoot.removeEventListener('mouseout', onMouseOut);
        }
        boundRoot = root;
        boundRoot.addEventListener('mouseover', onMouseOver);
        boundRoot.addEventListener('mouseout', onMouseOut);
    };

    const unbind = () => {
        dismissHandle?.unbind();
        dismissHandle = null;
        dismissRoot = null;
        if (boundRoot) {
            boundRoot.removeEventListener('mouseover', onMouseOver);
            boundRoot.removeEventListener('mouseout', onMouseOut);
            boundRoot = null;
        }
    };

    onMounted(() => {
        bind();
    });

    onUnmounted(() => {
        unbind();
        hide();
    });

    if (options.enabled != null) {
        watch(
            () => resolveEnabled(options.enabled),
            (on) => {
                if (!on) hide();
            },
        );
    }

    return {
        state,
        rebind: bind,
        hide,
        onCellMouseEnter,
        onCellMouseLeave,
    };
}

export type OverflowTooltipApi = ReturnType<typeof useOverflowTooltip>;
