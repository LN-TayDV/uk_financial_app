<script setup lang="ts">
/**
 * Chart số dư tiền mặt lũy kế theo time-series + 2 ngưỡng Miller-Orr (line/area, SVG thuần
 * — chưa có chart component nào trong vue-ui, đây là component đầu tiên loại này, viết theo
 * quy tắc dataviz: 1 series → không cần legend box; ngưỡng dùng status color (không phải
 * categorical) + luôn kèm label, không dựa màu một mình).
 */
import {computed, ref} from 'vue';

interface CashFlowBalancePoint {
    label: string;
    balance: number;
}

const props = withDefaults(
    defineProps<{
        points: CashFlowBalancePoint[];
        upperLimit?: number | null;
        lowerLimit?: number | null;
        height?: number;
    }>(),
    {upperLimit: null, lowerLimit: null, height: 260},
);

const width = 720;
const padding = {top: 16, right: 16, bottom: 28, left: 64};

const plotWidth = computed(() => width - padding.left - padding.right);
const plotHeight = computed(() => props.height - padding.top - padding.bottom);

const domain = computed(() => {
    const values = props.points.map((p) => p.balance);
    if (props.upperLimit != null) values.push(props.upperLimit);
    if (props.lowerLimit != null) values.push(props.lowerLimit);
    values.push(0); // baseline luôn nằm trong domain để area fill có ý nghĩa
    const min = Math.min(...values);
    const max = Math.max(...values);
    const span = max - min || 1;
    const pad = span * 0.1;
    return {min: min - pad, max: max + pad};
});

function yFor(value: number): number {
    const {min, max} = domain.value;
    const ratio = (value - min) / (max - min || 1);
    return padding.top + plotHeight.value * (1 - ratio);
}

function xFor(index: number): number {
    const n = props.points.length;
    if (n <= 1) return padding.left + plotWidth.value / 2;
    return padding.left + (plotWidth.value * index) / (n - 1);
}

const linePath = computed(() =>
    props.points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${xFor(i)} ${yFor(p.balance)}`).join(' '),
);

const areaPath = computed(() => {
    if (props.points.length === 0) return '';
    const baseY = yFor(0);
    const top = props.points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${xFor(i)} ${yFor(p.balance)}`).join(' ');
    const lastX = xFor(props.points.length - 1);
    const firstX = xFor(0);
    return `${top} L ${lastX} ${baseY} L ${firstX} ${baseY} Z`;
});

const yTicks = computed(() => {
    const {min, max} = domain.value;
    const step = (max - min) / 4;
    return Array.from({length: 5}, (_, i) => min + step * i);
});

function fmt(value: number): string {
    return value.toLocaleString('vi-VN', {maximumFractionDigits: 0});
}

const hoverIndex = ref<number | null>(null);

function onPointerMove(event: PointerEvent): void {
    const svg = event.currentTarget as SVGSVGElement;
    const rect = svg.getBoundingClientRect();
    const px = ((event.clientX - rect.left) / rect.width) * width;
    let nearest = 0;
    let nearestDist = Infinity;
    for (let i = 0; i < props.points.length; i++) {
        const dist = Math.abs(xFor(i) - px);
        if (dist < nearestDist) {
            nearestDist = dist;
            nearest = i;
        }
    }
    hoverIndex.value = props.points.length > 0 ? nearest : null;
}

function onPointerLeave(): void {
    hoverIndex.value = null;
}

const hoverPoint = computed(() => (hoverIndex.value == null ? null : props.points[hoverIndex.value]));
</script>

<template>
    <div class="cashflow-balance-chart">
        <svg
            :viewBox="`0 0 ${width} ${height}`"
            :style="{width: '100%', height: `${height}px`}"
            role="img"
            aria-label="Biểu đồ số dư tiền mặt lũy kế theo thời gian"
            @pointermove="onPointerMove"
            @pointerleave="onPointerLeave"
        >
            <!-- gridlines -->
            <g>
                <line
                    v-for="tick in yTicks"
                    :key="tick"
                    :x1="padding.left"
                    :x2="width - padding.right"
                    :y1="yFor(tick)"
                    :y2="yFor(tick)"
                    class="chart-gridline"
                />
                <text
                    v-for="tick in yTicks"
                    :key="`label-${tick}`"
                    :x="padding.left - 8"
                    :y="yFor(tick)"
                    class="chart-axis-label"
                    text-anchor="end"
                    dominant-baseline="middle"
                >{{ fmt(tick) }}</text>
            </g>

            <!-- ngưỡng Miller-Orr (status color, luôn kèm label — không dựa màu một mình) -->
            <g v-if="upperLimit != null">
                <line
                    :x1="padding.left" :x2="width - padding.right"
                    :y1="yFor(upperLimit)" :y2="yFor(upperLimit)"
                    class="chart-threshold-line chart-threshold-upper"
                />
                <text :x="padding.left" :y="yFor(upperLimit) - 4" class="chart-threshold-label chart-threshold-upper-text">
                    Giới hạn trên: {{ fmt(upperLimit) }}
                </text>
            </g>
            <g v-if="lowerLimit != null">
                <line
                    :x1="padding.left" :x2="width - padding.right"
                    :y1="yFor(lowerLimit)" :y2="yFor(lowerLimit)"
                    class="chart-threshold-line chart-threshold-lower"
                />
                <text :x="padding.left" :y="yFor(lowerLimit) + 14" class="chart-threshold-label chart-threshold-lower-text">
                    Giới hạn dưới: {{ fmt(lowerLimit) }}
                </text>
            </g>

            <!-- area + line số dư -->
            <path :d="areaPath" class="chart-area"/>
            <path :d="linePath" class="chart-line"/>

            <!-- end-marker + value tại điểm cuối -->
            <template v-if="points.length > 0">
                <circle
                    :cx="xFor(points.length - 1)" :cy="yFor(points[points.length - 1].balance)"
                    r="5" class="chart-end-dot"
                />
                <text
                    :x="xFor(points.length - 1)" :y="yFor(points[points.length - 1].balance) - 10"
                    class="chart-end-label" text-anchor="end"
                >{{ fmt(points[points.length - 1].balance) }}</text>
            </template>

            <!-- crosshair -->
            <line
                v-if="hoverPoint"
                :x1="xFor(hoverIndex!)" :x2="xFor(hoverIndex!)"
                :y1="padding.top" :y2="height - padding.bottom"
                class="chart-crosshair"
            />

            <!-- trục X: nhãn kỳ (thưa để tránh chồng chữ) -->
            <text
                v-for="(p, i) in points"
                v-show="points.length <= 8 || i === 0 || i === points.length - 1 || i === hoverIndex"
                :key="p.label"
                :x="xFor(i)" :y="height - padding.bottom + 16"
                class="chart-axis-label" text-anchor="middle"
            >{{ p.label }}</text>
        </svg>

        <div v-if="hoverPoint" class="cashflow-balance-chart__tooltip">
            <div class="cashflow-balance-chart__tooltip-label">{{ hoverPoint.label }}</div>
            <div class="cashflow-balance-chart__tooltip-value">{{ fmt(hoverPoint.balance) }}</div>
        </div>

        <p v-if="points.length === 0" class="cashflow-balance-chart__empty">Chưa có dữ liệu để vẽ.</p>
    </div>
</template>

<style src="./CashFlowBalanceChart.style.css"></style>
