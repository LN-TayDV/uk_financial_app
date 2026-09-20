/** ï¿½Gï¿½ï¿½ï¿½[ï¿½_ï¿½Cï¿½Aï¿½ï¿½ï¿½O ? ï¿½Yï¿½ï¿½ï¿½Zï¿½ï¿½ï¿½ÖƒXï¿½Nï¿½ï¿½ï¿½[ï¿½ï¿½ï¿½Eï¿½Iï¿½ï¿½ï¿½Eï¿½_ï¿½ï¿½ */

export const TGRID_FOCUS_CELL_EVENT = 'tgrid-focus-cell';

export interface TGridFocusCellDetail {
    rowId: any;
    columnKey: string;
}

/** rowId / columnKey ï¿½ï¿½ body td ï¿½ï¿½ï¿½ï¿½ï¿½ï¿½ */
export function findGridCellElement(
    gridRoot: HTMLElement,
    rowId: any,
    columnKey: string,
): HTMLElement | null {
    const id = String(rowId);
    const key = String(columnKey);
    const hit = gridRoot.querySelector<HTMLElement>(
        `td[data-tg-row-id="${cssEscape(id)}"][data-tg-col-key="${cssEscape(key)}"]`,
    );
    if (hit) {
        return hit;
    }
    // happy-dom ? attribute value selector ï¿½ï¿½ï¿½ï¿½ï¿½ï¿½ï¿½È‚ï¿½ï¿½Â‹ï¿½ï¿½ï¿½ï¿½ï¿½ fallback
    const cells = Array.from(
        gridRoot.querySelectorAll('td[data-tg-row-id][data-tg-col-key]'),
    );
    for (const cell of cells) {
        if (
            cell.getAttribute('data-tg-row-id') === id
            && cell.getAttribute('data-tg-col-key') === key
        ) {
            return cell as HTMLElement;
        }
    }
    return null;
}

function cssEscape(value: string): string {
    if (typeof CSS !== 'undefined' && typeof CSS.escape === 'function') {
        return CSS.escape(value);
    }
    return value.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
}

let blinkTimer: ReturnType<typeof setTimeout> | undefined;

/** ï¿½Aï¿½ï¿½ï¿½}ï¿½Eï¿½ï¿½ï¿½gï¿½ï¿½ ? ï¿½_ï¿½Åƒ^ï¿½Cï¿½}ï¿½[ï¿½ï¿½ï¿½ï¿½ */
export function clearGridCellBlink(): void {
    if (blinkTimer) {
        clearTimeout(blinkTimer);
        blinkTimer = undefined;
    }
}

/** legacy input ï¿½ï¿½ï¿½ï¿½ ? ï¿½Ô˜gï¿½_ï¿½ï¿½ */
export function blinkGridCell(td: HTMLElement, cycles = 3, intervalMs = 280): void {
    if (blinkTimer) {
        clearTimeout(blinkTimer);
        blinkTimer = undefined;
    }
    td.classList.remove('tgrid-cell-error-focus');
    // reflow ï¿½ï¿½ animation ï¿½ÄŠJ
    void td.offsetWidth;
    td.classList.add('tgrid-cell-error-focus');

    blinkTimer = setTimeout(() => {
        td.classList.remove('tgrid-cell-error-focus');
        blinkTimer = undefined;
    }, cycles * intervalMs * 2);
}

/** grid ï¿½zï¿½Xï¿½gï¿½Öƒtï¿½Hï¿½[ï¿½Jï¿½Xï¿½vï¿½ï¿½ ? NtsTGrid ï¿½ï¿½ï¿½ï¿½M */
export function requestGridCellFocus(
    grid: HTMLElement,
    rowId: any,
    columnKey: string,
): void {
    grid.dispatchEvent(
        new CustomEvent<TGridFocusCellDetail>(TGRID_FOCUS_CELL_EVENT, {
            bubbles: true,
            detail: {rowId, columnKey},
        }),
    );
}

export const common_ui_tgrid_composables_grid_cell_focus = {
    TGRID_FOCUS_CELL_EVENT,
    findGridCellElement,
    blinkGridCell,
    clearGridCellBlink,
    requestGridCellFocus,
} as const;
