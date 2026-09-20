<script lang="ts" setup>
/**
 * Wrapper ECharts â€” lazy-loads vendor script (SPA perf P0).
 * Does NOT import npm `echarts` into common.bundle.
 *
 * `deferUntilVisible` â€” Phase D: skip ECharts init until host intersects viewport
 * (below-fold / long Pattern J pages).
 */
import {computed, onBeforeUnmount, onMounted, ref, shallowRef, watch} from 'vue';
import {ensureEcharts, type EChartsInstance} from './load-echarts';

defineOptions({name: 'NtsChart'});

const props = withDefaults(
    defineProps<{
        /** ECharts option object â€” kept as loose record to avoid npm type import */
        option: Record<string, unknown>;
        height?: string | number;
        width?: string | number;
        renderer?: 'canvas' | 'svg';
        autoresize?: boolean;
        loading?: boolean;
        theme?: string;
        /** Wait for IntersectionObserver before load/init (default false) */
        deferUntilVisible?: boolean;
    }>(),
    {
        height: '260px',
        width: '100%',
        renderer: 'canvas',
        autoresize: true,
        loading: false,
        theme: undefined,
        deferUntilVisible: false,
    },
);

const emit = defineEmits<{
    ready: [chart: EChartsInstance];
}>();

const hostRef = ref<HTMLDivElement>();
const chart = shallowRef<EChartsInstance>();
let resizeObserver: ResizeObserver | undefined;
let intersectionObserver: IntersectionObserver | undefined;
let disposed = false;
let started = false;

const sizeStyle = computed(() => ({
    height: typeof props.height === 'number' ? `${props.height}px` : props.height,
    width: typeof props.width === 'number' ? `${props.width}px` : props.width,
}));

function applyOption() {
    chart.value?.setOption(props.option, true);
}

async function mountChart(): Promise<void> {
    if (!hostRef.value || disposed || started) {
        return;
    }
    started = true;
    const echarts = await ensureEcharts();
    if (!hostRef.value || disposed) {
        return;
    }
    const instance =
        echarts.getInstanceByDom(hostRef.value) ??
        echarts.init(hostRef.value, props.theme, {renderer: props.renderer});
    chart.value = instance;
    applyOption();
    if (props.loading) {
        instance.showLoading();
    }
    emit('ready', instance);

    if (props.autoresize && typeof ResizeObserver !== 'undefined') {
        resizeObserver = new ResizeObserver(() => {
            instance.resize();
        });
        resizeObserver.observe(hostRef.value);
    }
}

function scheduleMount(): void {
    void mountChart().catch((err) => {
        console.error('[NtsChart] ECharts load/init failed', err);
    });
}

onMounted(() => {
    if (!props.deferUntilVisible) {
        scheduleMount();
        return;
    }
    const el = hostRef.value;
    if (!el || typeof IntersectionObserver === 'undefined') {
        scheduleMount();
        return;
    }
    intersectionObserver = new IntersectionObserver(
        (entries) => {
            if (entries.some((e) => e.isIntersecting)) {
                intersectionObserver?.disconnect();
                intersectionObserver = undefined;
                scheduleMount();
            }
        },
        {root: null, rootMargin: '120px', threshold: 0.01},
    );
    intersectionObserver.observe(el);
});

watch(() => props.option, applyOption, {deep: true});

watch(
    () => props.loading,
    (isLoading) => {
        if (!chart.value) {
            return;
        }
        if (isLoading) {
            chart.value.showLoading();
        } else {
            chart.value.hideLoading();
        }
    },
);

onBeforeUnmount(() => {
    disposed = true;
    intersectionObserver?.disconnect();
    resizeObserver?.disconnect();
    chart.value?.dispose();
    chart.value = undefined;
});

defineExpose({
    getChart: () => chart.value,
    resize: () => chart.value?.resize(),
});
</script>

<template>
    <div ref="hostRef" :style="sizeStyle" class="nts-chart" role="img"/>
</template>

<style src="./NtsChart.style.css"></style>
