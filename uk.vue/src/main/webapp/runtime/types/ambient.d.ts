/**
 * Ambient globals — IDE + runtime.
 * Path SSOT: ROUTING_GRAPH[].path → UkScreenBeanPathMap (suy ra, không list path lần 2).
 */
/// <reference path="../../vue-ui/types/env.d.ts" />

import type { ROUTING_GRAPH } from './routing-graph.generated';

declare global {
    /** screenId → VM class — uk-build mở rộng tại screen-bean-ids.d.ts */
    interface UkScreenBeanMap {}

    /**
     * path → VM class cho ntsModal(path) — map từ ROUTING_GRAPH, không codegen path/import riêng.
     */
    type UkScreenBeanPathMap = {
        [E in (typeof ROUTING_GRAPH)[number] as E['path']]: UkScreenBeanMap[E['screenId']];
    };
}

export {};
