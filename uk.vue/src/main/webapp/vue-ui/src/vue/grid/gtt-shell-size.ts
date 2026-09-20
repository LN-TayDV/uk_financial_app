/**
 * KÃ­ch thÆ°á»›c shell GTT â€” Grid / Tree / SwapList dÃ¹ng chung
 * Æ¯u tiÃªn: height cá»‘ Ä‘á»‹nh > rows Ã— rowHeight (+ header náº¿u cÃ³)
 */
import {GRID_HEADER_HEIGHT, GRID_ROW_HEIGHT} from './grid-constants';

export type GttShellSizeInput = {
    height?: number | string | null;
    rows?: number | null;
    rowHeight?: number;
    /** GridList / TreeGrid â€” tÃ­nh thÃªm hÃ ng header vÃ o chiá»u cao */
    includeHeader?: boolean;
    headerHeight?: number;
};

/** Chuáº©n hÃ³a giÃ¡ trá»‹ width/height sang px dÆ°Æ¡ng */
export function parseGttSizePx(value: number | string | null | undefined): number | undefined {
    if (value == null || value === '') {
        return undefined;
    }
    if (typeof value === 'number') {
        return value > 0 ? value : undefined;
    }
    const trimmed = String(value).trim();
    if (!trimmed) {
        return undefined;
    }
    const parsed = parseInt(trimmed, 10);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : undefined;
}

/** Chiá»u cao khung ngoÃ i â€” rows Ã— 30 (+ header 30 náº¿u báº­t) */
export function resolveGttShellHeightPx(input: GttShellSizeInput): number | undefined {
    if (input.height != null && input.height !== '') {
        const px = parseGttSizePx(input.height);
        if (px != null) {
            return px;
        }
    }
    if (input.rows != null && input.rows > 0) {
        const rowH = input.rowHeight ?? GRID_ROW_HEIGHT;
        const body = input.rows * rowH;
        if (input.includeHeader) {
            return body + (input.headerHeight ?? GRID_HEADER_HEIGHT);
        }
        return body;
    }
    return undefined;
}

export function hasGttFixedScrollHeight(input: GttShellSizeInput): boolean {
    return resolveGttShellHeightPx(input) != null;
}

export function parseGttShellWidthProp(width: number | string | null | undefined): number | undefined {
    return parseGttSizePx(width ?? undefined);
}

/** width cá»‘ Ä‘á»‹nh â€” khung khÃ´ng co/giÃ£n (box-sizing border-box) */
export function resolveGttShellWidthStyle(
    width: number | string | null | undefined,
): Record<string, string> {
    if (width == null || width === '') {
        return {};
    }
    const css = typeof width === 'number' ? `${width}px` : String(width).trim();
    if (!css || css === 'auto') {
        return {};
    }
    return {
        width: css,
        minWidth: css,
        maxWidth: css,
        boxSizing: 'border-box',
    };
}

/** SwapList â€” chrome ngoÃ i vÃ¹ng grid (KO: âˆ’20px) */
export const GTT_SWAPLIST_CHROME_HEIGHT = 20;

/** SwapList â€” hÃ ng tÃ¬m kiáº¿m (KO: âˆ’45px) */
export const GTT_SWAPLIST_SEARCH_HEIGHT = 45;

export function resolveSwapListShellHeightPx(options: {
    height?: number;
    rows?: number;
    rowHeight?: number;
}): number | undefined {
    if (options.height != null && options.height > 0) {
        return options.height;
    }
    if (options.rows != null && options.rows > 0) {
        const rowH = options.rowHeight ?? GRID_ROW_HEIGHT;
        return options.rows * rowH + GTT_SWAPLIST_CHROME_HEIGHT;
    }
    return undefined;
}

export function resolveSwapListGridHeightPx(options: {
    height?: number;
    rows?: number;
    rowHeight?: number;
    hasSearch?: boolean;
    fallback?: number;
}): number {
    const shell = resolveSwapListShellHeightPx(options);
    const base = shell ?? options.fallback ?? 300;
    let height = base - GTT_SWAPLIST_CHROME_HEIGHT;
    if (options.hasSearch) {
        height -= GTT_SWAPLIST_SEARCH_HEIGHT;
    }
    return Math.max(80, height);
}

/** Khi height cá»‘ Ä‘á»‹nh â€” khÃ´ng truyá»n rows cho grid con */
export function resolveSwapListGridRows(options: {
    height?: number;
    rows?: number;
    hasSearch?: boolean;
}): number | undefined {
    if (options.height != null && options.height > 0) {
        return undefined;
    }
    return options.rows != null && options.rows > 0 ? options.rows : undefined;
}
