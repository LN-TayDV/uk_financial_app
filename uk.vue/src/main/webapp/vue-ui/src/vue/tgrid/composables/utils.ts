import type {TGridFeature} from '../types';

/** legacy tgrid.ts tn — alias feature names also match */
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

/** Tìm feature theo tên, có alias support */
export function findFeature<T extends TGridFeature = TGridFeature>(
    features: TGridFeature[] | undefined,
    name: string,
): T | undefined {
    return features?.find((f) => featureNamesMatch(f.name, name)) as T | undefined;
}

/** Global export surfacewindow.nts.uk — registerNtsUkGlobals used bydo not remove */
export const common_ui_tgrid_composables_utils = {
    cloneDeep,
    findFeature,
} as const;
