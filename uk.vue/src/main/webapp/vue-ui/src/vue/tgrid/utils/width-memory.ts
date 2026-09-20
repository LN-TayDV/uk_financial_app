import {parseColumnWidth} from '../grid-layout';
import type {TGridColumn} from '../types';

/** kt ? WidthMemory localStorage format */
export interface WidthStoreData {
    [sheetKey: string]: Record<string, number>;
}

export function getWidthStorageKey(urlPath: string, gridId: string): string {
    return `${urlPath}/${gridId}`;
}

export function readWidthStore(storageKey: string): WidthStoreData {
    if (typeof localStorage === 'undefined') return {};
    try {
        const raw = localStorage.getItem(storageKey);
        if (!raw) return {};
        const parsed = JSON.parse(raw) as WidthStoreData;
        return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
        return {};
    }
}

export function writeWidthStore(storageKey: string, data: WidthStoreData): void {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(storageKey, JSON.stringify(data));
}

/** kt.replenLargeur */
export function replenLargeur(
    storageKey: string,
    sheetKey: string,
    columnKey: string,
    width: number,
): void {
    const store = readWidthStore(storageKey);
    if (!store[sheetKey]) store[sheetKey] = {};
    store[sheetKey][columnKey] = width;
    writeWidthStore(storageKey, store);
}

/** kt.turfSurf ? restore column widths from localStoragesave initial widths when missing */
export function turfSurf(
    storageKey: string,
    columns: TGridColumn[],
    sheetKey: string,
    reset: boolean,
): Record<string, number> {
    const overrides: Record<string, number> = {};
    let store = readWidthStore(storageKey);

    if (reset && store[sheetKey]) {
        delete store[sheetKey];
        writeWidthStore(storageKey, store);
        return overrides;
    }

    if (!store[sheetKey]) {
        store[sheetKey] = {};
        for (const c of columns) {
            store[sheetKey][c.key] = parseColumnWidth(c.width);
        }
        writeWidthStore(storageKey, store);
        return overrides;
    }

    const sheet = store[sheetKey];
    for (const c of columns) {
        if (sheet[c.key] != null) overrides[c.key] = sheet[c.key];
    }
    return overrides;
}

/** Global export surfacewindow.nts.uk ? registerNtsUkGlobals used bydo not remove */
export const common_ui_tgrid_width_memory = {
    getWidthStorageKey,
    readWidthStore,
    replenLargeur,
    turfSurf,
    writeWidthStore,
} as const;
