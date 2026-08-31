import {
    FEATURE,
    type TGridFeature,
    type TGridFeatureColumnFix,
    type TGridFeatureFiltering,
    type TGridFeaturePaging,
    type TGridFeatureSheet,
    type TGridFeatureSummaries,
} from '../types';

/** legacy tgrid.ts tn ? alias feature names also match */
const FEATURE_NAME_ALIASES: Record<string, string[]> = {
    WidthSaving: ['WidthSaving', 'WidthMemory'],
    WidthMemory: ['WidthSaving', 'WidthMemory'],
    Tooltip: ['Tooltip', 'CellTooltips'],
    CellTooltips: ['Tooltip', 'CellTooltips'],
};

function featureNamesMatch(featureName: string, query: string): boolean {
    const aliases = new Set([
        query,
        ...(FEATURE_NAME_ALIASES[query] ?? []),
        ...(FEATURE_NAME_ALIASES[featureName] ?? []),
    ]);
    return aliases.has(featureName);
}

/** lodash cloneDeep equivalent */
export function cloneDeep<T>(v: T): T {
    return JSON.parse(JSON.stringify(v));
}

export function findFeature(
    features: TGridFeature[] | undefined,
    name: typeof FEATURE.PAGING,
): TGridFeaturePaging | undefined;
export function findFeature(
    features: TGridFeature[] | undefined,
    name: typeof FEATURE.SHEET,
): TGridFeatureSheet | undefined;
export function findFeature(
    features: TGridFeature[] | undefined,
    name: typeof FEATURE.COLUMN_FIX,
): TGridFeatureColumnFix | undefined;
export function findFeature(
    features: TGridFeature[] | undefined,
    name: typeof FEATURE.SUMMARIES,
): TGridFeatureSummaries | undefined;
export function findFeature(
    features: TGridFeature[] | undefined,
    name: typeof FEATURE.FILTERING,
): TGridFeatureFiltering | undefined;
export function findFeature(
    features: TGridFeature[] | undefined,
    name: string,
): any;
export function findFeature(
    features: TGridFeature[] | undefined,
    name: string,
): TGridFeature | undefined {
    return features?.find((f) => featureNamesMatch(f.name, name));
}

/** Global export surfacewindow.nts.uk ? registerNtsUkGlobals used bydo not remove */
export const common_ui_tgrid_composables_utils = {
    cloneDeep,
    findFeature,
} as const;
