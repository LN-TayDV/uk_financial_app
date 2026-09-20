<script lang="ts" setup>
import {computed} from 'vue';
import FormulaPathMindMapNode
    from '@view/demo/001/a/pages/finance-formulas/components/catalog/FormulaPathMindMapNode.vue';
import type {RadialLayoutResult} from '@view/demo/001/a/pages/finance-formulas/utils/formula-path-radial-layout';
import {layoutEdgeFlowPath} from '@view/demo/001/a/pages/finance-formulas/utils/formula-path-graph-edges';

defineOptions({name: 'FormulaPathGraphView'});

const ARROW_MARKER_ID = 'fin-mindmap-flow-arrow';

const props = withDefaults(
    defineProps<{
        layout: RadialLayoutResult;
        edgeStyle?: 'horizontal' | 'radial';
        onOpenFormula?: (formulaNumber: number) => void;
    }>(),
    {edgeStyle: 'horizontal'},
);

const isPipeline = computed(() => props.layout.layoutKind === 'pipeline');

const edgePaths = computed(() =>
    props.layout.edges.map((e) => ({
        id: `${e.fromId}-${e.toId}`,
        d: layoutEdgeFlowPath(e, props.edgeStyle, props.layout.layoutKind),
        label: e.label,
        lx: (e.x1 + e.x2) / 2,
        ly: (e.y1 + e.y2) / 2 - 8,
    })),
);

const axisRails = computed(() =>
    (props.layout.columns ?? []).filter((c) => c.railX != null && c.contentTop != null && c.contentBottom != null),
);
</script>

<template>
    <div
        :class="{'fin-mindmap-graph--pipeline': isPipeline}"
        :style="{width: `${layout.width}px`, height: `${layout.height}px`}"
        class="fin-mindmap-graph"
    >
        <div v-if="layout.columns?.length" aria-hidden="true" class="fin-mindmap-graph__columns">
            <div
                v-for="(col, idx) in layout.columns"
                :key="`${col.title}-${idx}`"
                :class="{
                    'fin-mindmap-graph__col--in': col.axisKind === 'in',
                    'fin-mindmap-graph__col--out': col.axisKind === 'out',
                }"
                :style="{left: `${col.x}px`, width: `${col.width}px`}"
                class="fin-mindmap-graph__col"
            >
                <span class="fin-mindmap-graph__col-title">{{ col.title }}</span>
                <span v-if="col.subtitle" class="fin-mindmap-graph__col-sub">{{ col.subtitle }}</span>
            </div>
        </div>

        <svg :height="layout.height" :width="layout.width" aria-hidden="true" class="fin-mindmap-graph__edges">
            <defs>
                <marker
                    :id="ARROW_MARKER_ID"
                    markerHeight="7"
                    markerWidth="7"
                    orient="auto"
                    refX="9"
                    refY="5"
                    viewBox="0 0 10 10"
                >
                    <path class="fin-mindmap-graph__arrow-head" d="M0,0 L10,5 L0,10 Z"/>
                </marker>
            </defs>

            <g v-if="isPipeline" class="fin-mindmap-graph__rails">
                <line
                    v-for="(rail, idx) in axisRails"
                    :key="`rail-${idx}`"
                    :class="{
                        'fin-mindmap-graph__rail--in': rail.axisKind === 'in',
                        'fin-mindmap-graph__rail--out': rail.axisKind === 'out',
                    }"
                    :x1="rail.railX"
                    :x2="rail.railX"
                    :y1="rail.contentTop"
                    :y2="rail.contentBottom"
                    class="fin-mindmap-graph__rail"
                />
            </g>

            <path
                v-for="edge in edgePaths"
                :key="edge.id"
                :class="{'fin-mindmap-graph__edge--chain': !!edge.label}"
                :d="edge.d"
                :marker-end="`url(#${ARROW_MARKER_ID})`"
                class="fin-mindmap-graph__edge"
            />
            <text
                v-for="edge in edgePaths.filter((e) => e.label)"
                :key="`${edge.id}-lbl`"
                :x="edge.lx"
                :y="edge.ly"
                class="fin-mindmap-graph__edge-label"
                text-anchor="middle"
            >
                {{ edge.label }}
            </text>
        </svg>

        <div
            v-for="item in layout.nodes"
            :key="item.node.id"
            :class="{
                'fin-mindmap-graph__node-wrap--in-axis': item.depth > 0,
                'fin-mindmap-graph__node-wrap--out-axis': item.depth === 0,
            }"
            :style="{left: `${item.x}px`, top: `${item.y}px`}"
            class="fin-mindmap-graph__node-wrap"
        >
            <FormulaPathMindMapNode :node="item.node" :on-open-formula="onOpenFormula" compact/>
        </div>
    </div>
</template>
