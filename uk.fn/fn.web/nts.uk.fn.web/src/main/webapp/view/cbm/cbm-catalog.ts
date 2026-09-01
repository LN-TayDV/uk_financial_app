/**
 * CBM Wave 3 — catalog helpers (Excel cache → fleet desks).
 * Import as `../cbm-catalog` from view/cbm/NNN/a (Vite-resolvable).
 */
// @ts-ignore
import catalogJson from './catalog.wave3.json';

export type CatalogRow = {
    row: number;
    label: string;
    values: Array<number | null>;
};

export type CatalogBlock = {
    sheet: string;
    periodLabels?: string[];
    periodCols?: string[];
    periodMode?: string;
    extractMode?: string;
    rowCount?: number;
    empty?: boolean;
    note?: string | null;
    rows?: CatalogRow[];
    ref?: boolean;
};

export type CatalogScreen = {
    path: string;
    code: string;
    title: string;
    titleEn?: string;
    note?: string;
    blocks: CatalogBlock[];
};

export type CbmCatalog = {
    schemaVersion: string;
    fleet: Array<{ path: string; code: string; title: string; titleEn?: string; role: string }>;
    screens: CatalogScreen[];
    sheetCount: number;
    wavePlan?: string[];
};

export const catalog = catalogJson as CbmCatalog;

export function catalogScreen(path: string): CatalogScreen | undefined {
    return catalog.screens.find((s) => s.path === path);
}

/** Resolve blocks (follow ref → full sheet payload from any screen). */
export function resolveBlocks(path: string): CatalogBlock[] {
    const screen = catalogScreen(path);
    if (!screen) return [];
    const bySheet = new Map<string, CatalogBlock>();
    for (const s of catalog.screens) {
        for (const b of s.blocks) {
            if (b.rows && !b.ref) bySheet.set(b.sheet, b);
        }
    }
    return screen.blocks.map((b) => {
        if (b.ref && bySheet.has(b.sheet)) return bySheet.get(b.sheet)!;
        return b;
    });
}

export {fmtCatalogValue, fmtCatalogCell} from './cbm-format';
