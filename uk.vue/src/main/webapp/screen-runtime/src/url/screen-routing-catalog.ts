/**
 * Runtime routing API — Singleton duy nhất cho mọi tra cứu / navigate / validate path.
 *
 * Dữ liệu: `types/routing-graph.generated.ts` (sync @Bean + ProgramsManager).
 * Implementation Map O(1): `routing-graph.ts` (internal — không import trực tiếp từ src khác).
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

/** Warm-up singleton — gọi sớm từ ensureCommonSyncBootstrap (đồng bộ, không I/O). */
export function initializeScreenRoutingCatalog(): void {
    if (initialized) {
        return;
    }
    initialized = true;
}

export function isScreenRoutingCatalogReady(): boolean {
    return initialized;
}

/** Toàn bộ route đã sync — readonly snapshot. */
export function listAllScreenRoutes(): readonly RoutingGraphEntry[] {
    return ROUTING_GRAPH;
}

/** Facade Singleton — mọi routing runtime dùng API này. */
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

/** Test / HMR — reset guard khởi tạo */
export function resetScreenRoutingCatalogForTests(): void {
    initialized = false;
}
