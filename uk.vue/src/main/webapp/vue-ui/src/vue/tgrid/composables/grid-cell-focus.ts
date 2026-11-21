/**
 * Grid cell focus — tìm ô, blink, request focus
 */
import type {TGridRowId} from '../types';

export const TGRID_FOCUS_CELL_EVENT = 'tgrid-focus-cell';

export interface TGridFocusCellDetail {
    rowId: TGridRowId;
    columnKey: string;
}

/** Tìm td theo rowId / columnKey */
export function findGridCellElement(
    gridRoot: HTMLElement,
    rowId: TGridRowId,
    columnKey: string,
): HTMLElement | null {
    const id = String(rowId);
    const key = String(columnKey);
    const hit = gridRoot.querySelector<HTMLElement>(
        `td[data-tg-row-id="${cssEscape(id)}"][data-tg-col-key="${cssEscape(key)}"]`,
    );
    if (hit) return hit;
    // fallback: querySelectorAll
    const cells = Array.from(
        gridRoot.querySelectorAll<HTMLElement>('td[data-tg-row-id][data-tg-col-key]'),
    );
    for (const cell of cells) {
        if (
            cell.getAttribute('data-tg-row-id') === id
            && cell.getAttribute('data-tg-col-key') === key
        ) {
            return cell;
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

/** Xóa blink animation */
export function clearGridCellBlink(): void {
    if (blinkTimer) {
        clearTimeout(blinkTimer);
        blinkTimer = undefined;
    }
}

/** Blink ô lỗi để user thấy */
export function blinkGridCell(td: HTMLElement, cycles = 3, intervalMs = 280): void {
    if (blinkTimer) {
        clearTimeout(blinkTimer);
        blinkTimer = undefined;
    }
    td.classList.remove('tgrid-cell-error-focus');
    // reflow để restart animation
    void td.offsetWidth;
    td.classList.add('tgrid-cell-error-focus');

    blinkTimer = setTimeout(() => {
        td.classList.remove('tgrid-cell-error-focus');
        blinkTimer = undefined;
    }, cycles * intervalMs * 2);
}

/** Gửi event để tgrid focus vào ô */
export function requestGridCellFocus(
    grid: HTMLElement,
    rowId: TGridRowId,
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
