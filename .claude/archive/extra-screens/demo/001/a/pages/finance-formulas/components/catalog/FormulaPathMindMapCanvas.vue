<script lang="ts" setup>
import {computed, nextTick, onMounted, onUnmounted, ref, watch} from 'vue';
import type {CalculationPathDef} from '@view/demo/001/a/pages/finance-formulas/data/formula-calculation-paths';
import FormulaPathGraphView from '@view/demo/001/a/pages/finance-formulas/components/catalog/FormulaPathGraphView.vue';
import FormulaPathMindMapLegend
    from '@view/demo/001/a/pages/finance-formulas/components/catalog/FormulaPathMindMapLegend.vue';
import type {RecursiveSourceNode} from '@view/demo/001/a/pages/finance-formulas/utils/formula-data-source-engine';
import {buildPipelineLayout} from '@view/demo/001/a/pages/finance-formulas/utils/formula-path-pipeline-layout';
import {
    buildRadialLayout,
    fitRadialView
} from '@view/demo/001/a/pages/finance-formulas/utils/formula-path-radial-layout';

defineOptions({name: 'FormulaPathMindMapCanvas'});

const props = defineProps<{
    path: CalculationPathDef;
    root: RecursiveSourceNode;
    onOpenFormula?: (formulaNumber: number) => void;
}>();

type LayoutMode = 'horizontal' | 'radial';

const layoutMode = ref<LayoutMode>('horizontal');
const viewportRef = ref<HTMLElement | null>(null);
/** Zoom hiển thị (100% = vừa khung) */
const zoom = ref(1);
const panX = ref(0);
const panY = ref(0);
const isPanning = ref(false);
/** Supersampling — render nội bộ 1x–2x DPR để zoom sắc nét */
const renderScale = ref(1);

let panStartX = 0;
let panStartY = 0;
let panOriginX = 0;
let panOriginY = 0;

const graphLayout = computed(() =>
    layoutMode.value === 'horizontal' ? buildPipelineLayout(props.path) : buildRadialLayout(props.root),
);

/** Lớp ngoài: pan + zoom hiển thị */
const outerTransform = computed(() => ({
    transform: `translate3d(${Math.round(panX.value)}px, ${Math.round(panY.value)}px, 0) scale(${zoom.value / renderScale.value})`,
}));

/** Lớp trong: supersample HD trước khi zoom CSS */
const innerTransform = computed(() => ({
    transform: `scale(${renderScale.value})`,
    transformOrigin: '0 0',
    width: `${graphLayout.value.width * renderScale.value}px`,
    height: `${graphLayout.value.height * renderScale.value}px`,
}));

const zoomLabel = computed(() => `${Math.round(zoom.value * 100)}%`);

function readRenderScale(): number {
    return Math.min(Math.max(window.devicePixelRatio || 1, 1), 2);
}

function clampZoom(v: number): number {
    return Math.min(4, Math.max(0.25, v));
}

function fitView() {
    const el = viewportRef.value;
    if (!el) return;
    const fit = fitRadialView(graphLayout.value, el.clientWidth, el.clientHeight);
    zoom.value = fit.scale;
    panX.value = fit.panX;
    panY.value = fit.panY;
}

function resetView() {
    fitView();
}

function zoomBy(factor: number) {
    const el = viewportRef.value;
    if (!el) {
        zoom.value = clampZoom(zoom.value * factor);
        return;
    }
    const cx = el.clientWidth / 2;
    const cy = el.clientHeight / 2;
    const next = clampZoom(zoom.value * factor);
    panX.value = cx - ((cx - panX.value) / zoom.value) * next;
    panY.value = cy - ((cy - panY.value) / zoom.value) * next;
    zoom.value = next;
}

function onWheel(e: WheelEvent) {
    e.preventDefault();
    zoomBy(e.deltaY > 0 ? 0.92 : 1.08);
}

function onPointerDown(e: PointerEvent) {
    if ((e.target as HTMLElement).closest('button')) return;
    isPanning.value = true;
    panStartX = e.clientX;
    panStartY = e.clientY;
    panOriginX = panX.value;
    panOriginY = panY.value;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
}

function onPointerMove(e: PointerEvent) {
    if (!isPanning.value) return;
    panX.value = panOriginX + (e.clientX - panStartX);
    panY.value = panOriginY + (e.clientY - panStartY);
}

function onPointerUp(e: PointerEvent) {
    if (!isPanning.value) return;
    isPanning.value = false;
    (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
}

function onResize() {
    renderScale.value = readRenderScale();
    void nextTick(() => fitView());
}

watch(
    () => [props.path.id, props.root.id],
    async () => {
        await nextTick();
        fitView();
    },
);

watch(layoutMode, async () => {
    await nextTick();
    fitView();
});

let viewportObserver: ResizeObserver | undefined;

onMounted(() => {
    renderScale.value = readRenderScale();
    fitView();
    window.addEventListener('resize', onResize);
    const viewport = viewportRef.value;
    if (viewport && typeof ResizeObserver !== 'undefined') {
        viewportObserver = new ResizeObserver(() => {
            fitView();
        });
        viewportObserver.observe(viewport);
    }
});

onUnmounted(() => {
    window.removeEventListener('resize', onResize);
    viewportObserver?.disconnect();
    viewportObserver = undefined;
});
</script>

<template>
    <div aria-label="Lưu đồ lộ trình tính toán IN→OUT" class="fin-mindmap-canvas" role="tree">
        <div class="fin-mindmap-canvas__toolbar">
            <div class="fin-mindmap-canvas__mode">
                <button
                    :class="{'is-active': layoutMode === 'horizontal'}"
                    class="fin-mindmap-canvas__tool"
                    type="button"
                    @click="layoutMode = 'horizontal'"
                >
                    Lưu đồ trục
                </button>
                <button
                    :class="{'is-active': layoutMode === 'radial'}"
                    class="fin-mindmap-canvas__tool"
                    type="button"
                    @click="layoutMode = 'radial'"
                >
                    Radial
                </button>
            </div>
            <div class="fin-mindmap-canvas__zoom">
                <button class="fin-mindmap-canvas__tool" title="Thu nhỏ" type="button" @click="zoomBy(0.85)">−</button>
                <span :title="renderScale > 1 ? 'Render HD' : undefined" class="fin-mindmap-canvas__zoom-label">
                    {{ zoomLabel }}
                    <span v-if="renderScale > 1" class="fin-mindmap-canvas__hd">HD</span>
                </span>
                <button class="fin-mindmap-canvas__tool" title="Phóng to" type="button" @click="zoomBy(1.15)">+</button>
                <button class="fin-mindmap-canvas__tool" title="Vừa khung" type="button" @click="fitView">Fit</button>
                <button class="fin-mindmap-canvas__tool" title="Reset" type="button" @click="resetView">↺</button>
            </div>
        </div>

        <FormulaPathMindMapLegend/>

        <div
            ref="viewportRef"
            :class="{'is-panning': isPanning}"
            class="fin-mindmap-canvas__viewport"
            @pointercancel="onPointerUp"
            @pointerdown="onPointerDown"
            @pointermove="onPointerMove"
            @pointerup="onPointerUp"
            @wheel="onWheel"
        >
            <div :style="outerTransform" class="fin-mindmap-canvas__transform fin-mindmap-canvas__transform--outer">
                <div :style="innerTransform" class="fin-mindmap-canvas__transform fin-mindmap-canvas__transform--inner">
                    <FormulaPathGraphView
                        :edge-style="layoutMode === 'horizontal' ? 'horizontal' : 'radial'"
                        :layout="graphLayout"
                        :on-open-formula="onOpenFormula"
                    />
                </div>
            </div>
        </div>
    </div>
</template>
