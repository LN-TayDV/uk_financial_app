/**
 * Ambient globals â€” IDE + runtime.
 * Path SSOT: ROUTING_GRAPH[].path â†’ UkScreenBeanPathMap (suy ra, khÃ´ng list path láº§n 2).
 */
/// <reference path="../../vue-ui/types/env.d.ts" />

import type { ROUTING_GRAPH } from './routing-graph.generated';

declare global {
    /** screenId â†’ VM class â€” uk-build má»Ÿ rá»™ng táº¡i screen-bean-ids.d.ts */
    interface UkScreenBeanMap {}

    /**
     * path â†’ VM class cho ntsModal(path) â€” map tá»« ROUTING_GRAPH, khÃ´ng codegen path/import riÃªng.
     */
    type UkScreenBeanPathMap = {
        [E in (typeof ROUTING_GRAPH)[number] as E['path']]: UkScreenBeanMap[E['screenId']];
    };
}

export {};
