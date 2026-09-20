/**
 * Routing graph â€” internal Map O(1) tá»« sync catalog.
 *
 * Runtime code: dÃ¹ng `screen-routing-catalog.ts` (Singleton API) â€” khÃ´ng import file nÃ y trá»±c tiáº¿p.
 */
import type { WebAppId } from './view-routing';
import {
    ROUTING_GRAPH,
    ROUTING_BUILD_MODULES,
    type RoutingGraphEntry,
    type RoutingBuildModule,
} from '../../types/routing-graph.generated';
import { normalizeViewPath } from './screen-paths';
import { viewScreenUrl } from './view-url';

export type { RoutingGraphEntry, RoutingBuildModule };
export { ROUTING_GRAPH, ROUTING_BUILD_MODULES };

const byPath = new Map<string, RoutingGraphEntry>(
    ROUTING_GRAPH.map((entry) => [entry.path, entry]),
);
const byScreenId = new Map<string, RoutingGraphEntry>(
    ROUTING_GRAPH.map((entry) => [entry.screenId, entry]),
);
const byProgramId = new Map<string, RoutingGraphEntry>(
    ROUTING_GRAPH.filter((entry) => entry.programId).map((entry) => [entry.programId!, entry]),
);
const byProgramPath = new Map<string, RoutingGraphEntry>(
    ROUTING_GRAPH.filter((entry) => entry.programPath).map((entry) => [entry.programPath!, entry]),
);

export function resolveRoutingByPath(viewPath: string): RoutingGraphEntry | undefined {
    return byPath.get(normalizeViewPath(viewPath));
}

export function resolveRoutingByScreenId(screenId: string): RoutingGraphEntry | undefined {
    return byScreenId.get(screenId.trim());
}

export function resolveRoutingByProgramId(programId: string): RoutingGraphEntry | undefined {
    return byProgramId.get(programId.trim());
}

export function resolveRoutingByProgramPath(programPath: string): RoutingGraphEntry | undefined {
    const raw = programPath.trim();
    if (!raw) {
        return undefined;
    }
    return byProgramPath.get(raw) ?? byProgramPath.get(raw.startsWith('/') ? raw : `/${raw}`);
}

export function isKnownViewPath(viewPath: string): boolean {
    return resolveRoutingByPath(viewPath) !== undefined;
}

export function isNavigableViewPath(viewPath: string): boolean {
    const entry = resolveRoutingByPath(viewPath);
    return entry?.navigable === true;
}

export function requireRoutingByPath(viewPath: string): RoutingGraphEntry {
    const entry = resolveRoutingByPath(viewPath);
    if (!entry) {
        throw new Error(`[routing] unknown view path: ${normalizeViewPath(viewPath)}`);
    }
    return entry;
}

export function requireNavigableViewPath(viewPath: string): RoutingGraphEntry {
    const entry = requireRoutingByPath(viewPath);
    if (!entry.navigable) {
        throw new Error(
            `[routing] "${entry.path}" is registerOnly (modal) â€” use loadScreenVm / ntsModal, not URL navigation`,
        );
    }
    return entry;
}

export function modulePathFromRoutingViewPath(viewPath: string): string | undefined {
    return resolveRoutingByPath(viewPath)?.modulePath;
}

function appendQueryToUrl(
    base: string,
    query?: Record<string, string | undefined>,
): string {
    if (!query || typeof window === 'undefined') {
        return base;
    }
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(query)) {
        if (value !== undefined && value !== '') {
            params.set(key, value);
        }
    }
    const qs = params.toString();
    return qs ? `${base}?${qs}` : base;
}

export function viewScreenUrlForScreenId(screenId: string): string {
    const entry = requireRoutingByScreenId(screenId);
    return viewScreenUrl(entry.webAppId as WebAppId, entry.path);
}

export function viewScreenUrlForProgramId(programId: string): string {
    const entry = requireRoutingByProgramId(programId);
    return viewScreenUrl(entry.webAppId as WebAppId, entry.path);
}

export function viewScreenUrlForProgramPath(programPath: string): string {
    const entry = resolveRoutingByProgramPath(programPath);
    if (!entry?.programId) {
        throw new Error(`[routing] unknown programPath: ${programPath}`);
    }
    return viewScreenUrl(entry.webAppId as WebAppId, entry.path);
}

export function viewScreenUrlForScreenIdWithQuery(
    screenId: string,
    query?: Record<string, string | undefined>,
): string {
    const entry = requireRoutingByScreenId(screenId);
    const base = viewScreenUrl(entry.webAppId as WebAppId, entry.path);
    return appendQueryToUrl(base, query);
}

export function requireRoutingByScreenId(screenId: string): RoutingGraphEntry {
    const entry = resolveRoutingByScreenId(screenId);
    if (!entry) {
        throw new Error(`[routing] unknown screenId: ${screenId}`);
    }
    return entry;
}

export function requireRoutingByProgramId(programId: string): RoutingGraphEntry {
    const entry = resolveRoutingByProgramId(programId);
    if (!entry?.programId) {
        throw new Error(`[routing] unknown programId: ${programId}`);
    }
    return entry;
}

/** programPath (/view/...) â†’ view path â€” vÃ­ dá»¥ demo/001/a */
export function resolveViewPathFromProgramPath(programPath: string): string | undefined {
    const entry = resolveRoutingByProgramPath(programPath);
    if (entry) {
        return entry.path;
    }
    const normalized = normalizeViewPath(programPath);
    return normalized || undefined;
}
