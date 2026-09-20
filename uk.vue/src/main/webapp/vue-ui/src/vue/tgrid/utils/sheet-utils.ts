import type {TGridFeature, TGridFeatureSheet} from '../types';

export interface SheetDefinition {
    name: string;
    text?: string;
    columns: string[];
}

/** legacy ? sheets array columns; also when missing or objectnormalize */
export function normalizeSheetList(feature: TGridFeature | Record<string, any>): SheetDefinition[] {
    const raw = (feature as TGridFeatureSheet).sheets;
    if (Array.isArray(raw)) {
        return raw
            .map((s) => ({
                name: String(s.name ?? ''),
                text: s.text,
                columns: Array.isArray(s.columns) ? s.columns.map(String) : [],
            }))
            .filter((s) => s.name);
    }
    if (raw && typeof raw === 'object') {
        return Object.entries(raw as Record<string, Partial<SheetDefinition>>).map(([key, s]) => ({
            name: String(s?.name ?? key),
            text: s?.text,
            columns: Array.isArray(s?.columns) ? s.columns.map(String) : [],
        }));
    }
    return [];
}

export function hasValidSheetFeature(sf: TGridFeature | undefined): sf is TGridFeatureSheet {
    return !!sf && normalizeSheetList(sf).length > 0;
}

/** gp.imiSheets ? tabslabel */
export function getSheetLabel(feature: TGridFeature | undefined, name: string): string {
    if (!feature) return name;
    const sheet = normalizeSheetList(feature).find((s) => s.name === name);
    return sheet?.text ?? name;
}

export const common_ui_tgrid_composables_sheet_utils = {
    getSheetLabel,
    hasValidSheetFeature,
    normalizeSheetList,
} as const;
