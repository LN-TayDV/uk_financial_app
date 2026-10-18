/**
 * @generated uk-build — routing SSOT (ProgramsManager + @Bean). Không sửa tay.
 * Path list duy nhất: ROUTING_GRAPH[].path
 */

export type RoutingGraphEntry = {
    readonly screenId: string;
    readonly path: string;
    readonly modulePath: string;
    readonly webAppId: never;
    readonly registerOnly: boolean;
    readonly navigable: boolean;
    readonly isProgram: boolean;
    readonly programId?: string;
    readonly programPath?: string;
};

export type RoutingBuildModule = {
    readonly webAppId: never;
    readonly modulePath: string;
};

/** Mọi @Bean screen — modal/catalog tab kể cả khi không có trong ProgramsManager. */
export const ROUTING_GRAPH: readonly RoutingGraphEntry[] = [
] as const;

/** Module build Vite — chỉ module có program trong programs.json registry. */
export const ROUTING_BUILD_MODULES: readonly RoutingBuildModule[] = [
] as const;
