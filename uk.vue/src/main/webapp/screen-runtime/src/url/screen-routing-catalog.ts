/**
 * Runtime routing API â€” Singleton duy nháº¥t cho má»i tra cá»©u / navigate / validate path.
 *
 * Dá»¯ liá»‡u: `types/routing-graph.generated.ts` (sync @Bean + ProgramsManager).
 * Implementation Map O(1): `routing-graph.ts` (internal â€” khÃ´ng import trá»±c tiáº¿p tá»« src khÃ¡c).
 */
import {
    ROUTING_GRAPH,
    ROUTING_BUILD_MODULES,
    isKnownViewPath,
    isNavigableViewPath,
    modulePathFromRoutingViewPath,
    requireNavigableViewPath,
    requireRoutingByPath,
    requireRoutingByProgramId,
    requireRoutingByScreenId,
    resolveRoutingByPath,
    resolveRoutingByProgramId,
    resolveRoutingByProgramPath,
    resolveRoutingByScreenId,
    resolveViewPathFromProgramPath,
    viewScreenUrlForProgramId,
    viewScreenUrlForProgramPath,
    viewScreenUrlForScreenId,
    viewScreenUrlForScreenIdWithQuery,
    type RoutingBuildModule,
    type RoutingGraphEntry,
} from './routing-graph';

export type { RoutingGraphEntry, RoutingBuildModule };
export { ROUTING_BUILD_MODULES };
export {
    viewScreenUrlForProgramId,
    viewScreenUrlForProgramPath,
    viewScreenUrlForScreenId,
    viewScreenUrlForScreenIdWithQuery,
};

let initialized = false;

/** Warm-up singleton â€” gá»i sá»›m tá»« ensureCommonSyncBootstrap (Ä‘á»“ng bá»™, khÃ´ng I/O). */
export function initializeScreenRoutingCatalog(): void {
    if (initialized) {
        return;
    }
    initialized = true;
}

export function isScreenRoutingCatalogReady(): boolean {
    return initialized;
}

/** ToÃ n bá»™ route Ä‘Ã£ sync â€” readonly snapshot. */
export function listAllScreenRoutes(): readonly RoutingGraphEntry[] {
    return ROUTING_GRAPH;
}

/** Facade Singleton â€” má»i routing runtime dÃ¹ng API nÃ y. */
export const screenRoutingCatalog = {
    initialize: initializeScreenRoutingCatalog,
    isReady: isScreenRoutingCatalogReady,
    list: listAllScreenRoutes,
    buildModules: () => ROUTING_BUILD_MODULES,
    getByPath: resolveRoutingByPath,
    getByScreenId: resolveRoutingByScreenId,
    getByProgramId: resolveRoutingByProgramId,
    getByProgramPath: resolveRoutingByProgramPath,
    requireByPath: requireRoutingByPath,
    requireByScreenId: requireRoutingByScreenId,
    requireByProgramId: requireRoutingByProgramId,
    requireNavigable: requireNavigableViewPath,
    isKnownPath: isKnownViewPath,
    isNavigable: isNavigableViewPath,
    modulePathFromViewPath: modulePathFromRoutingViewPath,
    resolveViewPathFromProgramPath,
    viewUrlForScreenId: viewScreenUrlForScreenId,
    viewUrlForScreenIdWithQuery: viewScreenUrlForScreenIdWithQuery,
    viewUrlForProgramId: viewScreenUrlForProgramId,
    viewUrlForProgramPath: viewScreenUrlForProgramPath,
} as const;

/** Test / HMR â€” reset guard khá»Ÿi táº¡o */
export function resetScreenRoutingCatalogForTests(): void {
    initialized = false;
}
