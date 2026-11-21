/**
 * セル省略 tooltip  Eコンポ�Eネント別に resolveCell / bounds を渡ぁE */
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
    /** ホバー対象セル�E�Eull なら無視！E*/
    resolveCell: (target: HTMLElement) => HTMLElement | null;
    /** チE�Eルチップを収める墁E�� */
    boundsSelectors: string[];
    /** false のとぁEroot 委譲を使わず onCellMouseEnter めEtd に直接付丁E*/
    delegate?: boolean;
    /** false で tooltip 無効�E�EnableTooltip prop�E�E*/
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

    /** TGrid 同槁E Etd へ直接付与！EridList 等！E*/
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
