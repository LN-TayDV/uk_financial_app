/**
 * Äo cá»™t table TGrid â€Eheader/body pháº£i khá»›p colgroup + biÃªn cá»™t.
 */
export function parsePixelWidth(raw: string | null | undefined): number | null {
    if (!raw) return null;
    const match = String(raw).match(/([\d.]+)\s*px/i);
    return match ? parseFloat(match[1]) : null;
}

/** colgroup <col style="width: Npx"> */
export function readColgroupPixelWidths(table: HTMLTableElement): number[] {
    return Array.from(table.querySelectorAll('colgroup col')).map((col) => {
        const fromStyle = parsePixelWidth((col as HTMLElement).style.width);
        if (fromStyle != null) return fromStyle;
        return (col as HTMLElement).offsetWidth;
    });
}

export function readTableInlineWidthPx(table: HTMLTableElement): number | null {
    return parsePixelWidth(table.style.width);
}

function firstBodyRow(table: HTMLTableElement): HTMLTableRowElement | null {
    const rows = Array.from(table.querySelectorAll('tbody tr'));
    for (const row of rows) {
        if (
            row.classList.contains('mgrid-top-space')
            || row.classList.contains('mgrid-bottom-space')
        ) {
            continue;
        }
        return row as HTMLTableRowElement;
    }
    return null;
}

function firstHeaderRow(table: HTMLTableElement): HTMLTableRowElement | null {
    return table.querySelector('tbody tr') as HTMLTableRowElement | null;
}

/** BiÃªn trÃ¡i/pháº£i tá»«ng cá»™t (px) so vá»›i mÃ©p trÃ¡i table */
export function readColumnBoundariesPx(
    table: HTMLTableElement,
    row: HTMLTableRowElement | null,
): number[] {
    if (!row || row.cells.length === 0) return [];
    const tableLeft = table.getBoundingClientRect().left;
    const boundaries: number[] = [];
    for (let i = 0; i < row.cells.length; i++) {
        const cell = row.cells[i] as HTMLElement;
        boundaries.push(cell.getBoundingClientRect().left - tableLeft);
    }
    const last = row.cells[row.cells.length - 1] as HTMLElement;
    boundaries.push(last.getBoundingClientRect().right - tableLeft);
    return boundaries;
}

export interface ColumnAlignmentReport {
    headerColWidths: number[];
    bodyColWidths: number[];
    headerTableWidthPx: number | null;
    bodyTableWidthPx: number | null;
    headerBoundaries: number[];
    bodyBoundaries: number[];
    maxBoundaryDeltaPx: number;
}

export function measureHeaderBodyAlignment(
    headerTable: HTMLTableElement,
    bodyTable: HTMLTableElement,
): ColumnAlignmentReport {
    const headerColWidths = readColgroupPixelWidths(headerTable);
    const bodyColWidths = readColgroupPixelWidths(bodyTable);
    const headerBoundaries = readColumnBoundariesPx(headerTable, firstHeaderRow(headerTable));
    const bodyBoundaries = readColumnBoundariesPx(bodyTable, firstBodyRow(bodyTable));

    const pairCount = Math.min(headerBoundaries.length, bodyBoundaries.length);
    let maxBoundaryDeltaPx = 0;
    for (let i = 0; i < pairCount; i++) {
        maxBoundaryDeltaPx = Math.max(
            maxBoundaryDeltaPx,
            Math.abs(headerBoundaries[i] - bodyBoundaries[i]),
        );
    }

    return {
        headerColWidths,
        bodyColWidths,
        headerTableWidthPx: readTableInlineWidthPx(headerTable),
        bodyTableWidthPx: readTableInlineWidthPx(bodyTable),
        headerBoundaries,
        bodyBoundaries,
        maxBoundaryDeltaPx,
    };
}

export function assertHeaderBodyAligned(
    headerTable: HTMLTableElement,
    bodyTable: HTMLTableElement,
    tolerancePx = 2,
): ColumnAlignmentReport {
    const report = measureHeaderBodyAlignment(headerTable, bodyTable);

    const headerLeft = headerTable.getBoundingClientRect().left;
    const bodyLeft = bodyTable.getBoundingClientRect().left;
    const tableLeftDelta = Math.abs(headerLeft - bodyLeft);
    if (tableLeftDelta > tolerancePx) {
        throw new Error(
            `table left mismatch: header=${headerLeft} body=${bodyLeft} (delta ${tableLeftDelta}px)`,
        );
    }

    if (report.headerColWidths.length !== report.bodyColWidths.length) {
        throw new Error(
            `colgroup length mismatch: header=${report.headerColWidths.length} body=${report.bodyColWidths.length}`,
        );
    }

    for (let i = 0; i < report.headerColWidths.length; i++) {
        const delta = Math.abs(report.headerColWidths[i] - report.bodyColWidths[i]);
        if (delta > tolerancePx) {
            throw new Error(
                `col[${i}] width mismatch: header=${report.headerColWidths[i]} body=${report.bodyColWidths[i]}`,
            );
        }
    }

    if (
        report.headerTableWidthPx != null
        && report.bodyTableWidthPx != null
        && Math.abs(report.headerTableWidthPx - report.bodyTableWidthPx) > tolerancePx
    ) {
        throw new Error(
            `table width mismatch: header=${report.headerTableWidthPx} body=${report.bodyTableWidthPx}`,
        );
    }

    if (report.maxBoundaryDeltaPx > tolerancePx) {
        throw new Error(
            `column boundary delta ${report.maxBoundaryDeltaPx}px exceeds ${tolerancePx}px`,
        );
    }

    return report;
}

/** tá»«ng cá»™t â€Eheader td.offsetWidth pháº£i khá»›p body (icon filter khÃ´ng Ä‘Æ°á»£c Ä‘áº©y rá»™ng td) */
export function assertHeaderBodyCellWidthsMatch(
    headerTable: HTMLTableElement,
    bodyTable: HTMLTableElement,
    tolerancePx = 1,
): void {
    const headerRow = firstHeaderRow(headerTable);
    const bodyRow = firstBodyRow(bodyTable);
    if (!headerRow || !bodyRow) {
        throw new Error('missing header/body row for cell width check');
    }
    const count = Math.min(headerRow.cells.length, bodyRow.cells.length);
    for (let i = 0; i < count; i++) {
        const headerCell = headerRow.cells[i] as HTMLElement;
        const bodyCell = bodyRow.cells[i] as HTMLElement;
        const delta = Math.abs(headerCell.offsetWidth - bodyCell.offsetWidth);
        if (delta > tolerancePx) {
            const filterHint = headerCell.classList.contains('mfilter') ? ' (mfilter)' : '';
            throw new Error(
                `cell[${i}]${filterHint} width mismatch: header=${headerCell.offsetWidth} body=${bodyCell.offsetWidth}`,
            );
        }
    }
}

export const common_ui_tgrid_table_metrics = {
    assertHeaderBodyAligned,
    assertHeaderBodyCellWidthsMatch,
    measureHeaderBodyAlignment,
    parsePixelWidth,
    readColgroupPixelWidths,
    readColumnBoundariesPx,
    readTableInlineWidthPx,
} as const;
