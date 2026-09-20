/** —G———[—_—C—A———O ? —Y———Z———ÖƒX—N———[———E—I———E—_—— */

export const TGRID_FOCUS_CELL_EVENT = 'tgrid-focus-cell';

export interface TGridFocusCellDetail {
    rowId: any;
    columnKey: string;
}

/** rowId / columnKey —— body td —————— */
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
    // happy-dom ? attribute value selector ———————È‚——Â‹————— fallback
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

/** —A———}—E———g—— ? —_—Åƒ^—C—}—[———— */
export function clearGridCellBlink(): void {
    if (blinkTimer) {
        clearTimeout(blinkTimer);
        blinkTimer = undefined;
    }
}

/** legacy input ———— ? —Ô˜g—_—— */
export function blinkGridCell(td: HTMLElement, cycles = 3, intervalMs = 280): void {
    if (blinkTimer) {
        clearTimeout(blinkTimer);
        blinkTimer = undefined;
    }
    td.classList.remove('tgrid-cell-error-focus');
    // reflow —— animation —ÄŠJ
    void td.offsetWidth;
    td.classList.add('tgrid-cell-error-focus');

    blinkTimer = setTimeout(() => {
        td.classList.remove('tgrid-cell-error-focus');
        blinkTimer = undefined;
    }, cycles * intervalMs * 2);
}

/** grid —z—X—g—Öƒt—H—[—J—X—v—— ? NtsTGrid ————M */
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
