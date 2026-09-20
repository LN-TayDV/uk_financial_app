/**
 * dialog-ko-ext click dÃ²ng lá»—i â€ƒEexposeOnTabPanel + focus
 * Báº£n Vue: vá»EtrÃ­ dialog cá»EÄ‘á»‹nh (flex giá»¯a). Click dÃ²ng chá»Efocus field.
 */
import type {ErrorControlRef, GridCellErrorExt} from './useErrors';
import {requestGridCellFocus} from '../tgrid/composables/grid-cell-focus';

/** Giáº£i target focus tá»« jQuery / HTMLElement */
function resolveControlElement(control: ErrorControlRef | undefined): HTMLElement | null {
    if (!control) return null;
    if (control instanceof HTMLElement) return control;

    const jqLike = control as {
        eq?: (index: number) => ErrorControlRef;
        get?: (index: number) => HTMLElement | undefined;
        length?: number;
        0?: HTMLElement;
    };

    if (typeof jqLike.eq === 'function') {
        return resolveControlElement(jqLike.eq(0));
    }
    if (typeof jqLike.get === 'function') {
        const el = jqLike.get(0);
        if (el instanceof HTMLElement) return el;
    }
    if (jqLike[0] instanceof HTMLElement) return jqLike[0];

    const parent = control.parentElement;
    if (parent instanceof HTMLElement) {
        const focusable = parent.querySelector<HTMLElement>(
            'input:not([type="hidden"]), textarea, select, button, [tabindex]:not([tabindex="-1"])',
        );
        return focusable ?? parent;
    }
    return null;
}

/** TÆ°Æ¡ng Ä‘Æ°Æ¡ng jquery-ext exposeOnTabPanel â€ƒEhiá»‡n control trong tab áº©n */
export function exposeOnTabPanel(el: HTMLElement): HTMLElement {
    const tabPanel = el.closest('.ui-tabs-panel') as HTMLElement | null;
    if (!tabPanel?.id) return el;

    const tabsContainer = tabPanel.closest('.ui-tabs') as HTMLElement | null;
    if (tabsContainer) {
        exposeOnTabPanel(tabsContainer);
        tabsContainer.dispatchEvent(
            new CustomEvent('change-tab', {detail: tabPanel.id, bubbles: true}),
        );
        const jq = (window as unknown as {jQuery?: unknown}).jQuery;
        if (jq) {
            ((jq as unknown as {$:(selector: HTMLElement) => {trigger: (event: string, data: string) => void}}).$(tabsContainer)).trigger('change-tab', tabPanel.id);
        }
    }
    return el;
}

function resolveFocusTarget(el: HTMLElement): HTMLElement {
    if (el.matches('input, textarea, select, button, [tabindex]:not([tabindex="-1"])')) {
        return el;
    }
    return (
        el.querySelector<HTMLElement>(
            'input:not([type="hidden"]), textarea, select, button, [tabindex]:not([tabindex="-1"])',
        ) ?? el
    );
}

/** Programmatic focus â€ƒEÄ‘Ã³ng calendar náº¿u UK datepicker váº«n show (backup) */
function dismissDatepickerAfterProgrammaticFocus(focusTarget: HTMLElement): void {
    const isDatepickerInput = focusTarget.matches('input.ntsDatepicker');
    const input = isDatepickerInput
        ? (focusTarget as unknown as HTMLInputElement)
        : focusTarget.querySelector<HTMLInputElement>('input.ntsDatepicker');
    if (!input || typeof $ === 'undefined') return;
    const $input = $(input);
    if (!$input.data('datepicker')) return;
    window.setTimeout(() => {
        try {
            $input.datepicker('hide');
        } catch {
            /* picker chÆ°a init */
        }
    }, 0);
}

/** Click dÃ²ng lá»—i â€ƒEfocus control Ä‘Ã­ch (khÃ´ng di chuyá»ƒn dialog) */
export function focusErrorControl(control: ErrorControlRef | undefined): HTMLElement | null {
    const el = resolveControlElement(control);
    if (!el) return null;

    exposeOnTabPanel(el);
    const focusTarget = resolveFocusTarget(el);

    window.requestAnimationFrame(() => {
        focusTarget.scrollIntoView({block: 'center', inline: 'nearest', behavior: 'smooth'});
        focusTarget.focus({preventScroll: true});
        dismissDatepickerAfterProgrammaticFocus(focusTarget);
    });

    return focusTarget;
}

function resolveGridHost(grid: HTMLElement): HTMLElement {
    if (grid.classList.contains('nts-tgrid')) return grid;
    const inner = grid.querySelector('.nts-tgrid');
    if (inner instanceof HTMLElement) return inner;
    const ancestor = grid.closest('.nts-tgrid');
    if (ancestor instanceof HTMLElement) return ancestor;
    return grid;
}

/** Grid ã‚»ãƒ«ã‚¨ãƒ©ãƒ¼ â€ƒEtgrid-focus-cell çµŒç”±ã§ã‚¹ã‚¯ãƒ­ãƒ¼ãƒ«ãƒ»ç‚¹æ»E*/
export function focusGridCellError(error: GridCellErrorExt): void {
    const grid = error.grid;
    if (!grid) return;
    const raw =
        grid instanceof HTMLElement
            ? grid
            : resolveControlElement(grid)?.closest('.nts-tgrid') ??
            resolveControlElement(grid);
    if (!(raw instanceof HTMLElement)) return;
    const host = resolveGridHost(raw);
    requestGridCellFocus(host, error.rowId, error.columnKey);
}

export function isGridCellError(err: unknown): err is GridCellErrorExt {
    return (
        !!err &&
        typeof err === 'object' &&
        'rowId' in err &&
        'columnKey' in err &&
        'grid' in err
    );
}
