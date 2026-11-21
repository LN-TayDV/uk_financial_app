<template>
    <div class="finora-chart" :style="{ minHeight: minHeight }">
        <!-- P3: scenario overlay legend + switcher -->
        <div v-if="hasScenarios" class="finora-chart__scenarios">
            <span class="finora-chart__scenarios-label">{{ t('CHART_A11Y_LEGEND') }}</span>
            <button
                v-for="sc in scenarios"
                :key="sc.name"
                type="button"
                class="finora-chart__scenario"
                :class="{ 'finora-chart__scenario--active': activeScenario?.name === sc.name }"
                :aria-pressed="activeScenario?.name === sc.name ? 'true' : 'false'"
                @click="toggleScenario(sc)"
            >
                {{ sc.name }}
            </button>
        </div>

        <div v-if="loading" class="finora-chart__skeleton"></div>
        <div v-else-if="error" class="finora-chart__error">{{ error }}</div>
        <div v-else ref="chartRef" class="finora-chart__canvas"></div>

        <!-- P3: live region announces the active scenario -->
        <div class="finora-sr" role="status" aria-live="polite">{{ scenarioAnnouncement }}</div>
    </div>
</template>

<script lang="ts" setup>
import {computed, onMounted, onUnmounted, ref, watch} from 'vue'
import * as echarts from 'echarts'
import {useFinoraI18n} from '@/i18n/finora'
import {mergeScenarioOption, type ScenarioSeries} from './finoraScenario'

const props = withDefaults(defineProps<{
    option: echarts.EChartsOption
    loading?: boolean
    minHeight?: string
    autoResize?: boolean
    /** P3: scenario overlays available for this chart. */
    scenarios?: ScenarioSeries[]
    /** Name of the scenario shown initially. */
    defaultScenario?: string
}>(), {
    loading: false,
    minHeight: '320px',
    autoResize: true,
    scenarios: () => [],
    defaultScenario: '',
})

const emit = defineEmits<{
    (e: 'chart-ready', instance: echarts.ECharts): void
    (e: 'scenario-change', scenario: ScenarioSeries | null): void
}>()

const {t} = useFinoraI18n()

const chartRef = ref<HTMLDivElement | null>(null)
const error = ref<string | null>(null)
let chartInstance: echarts.ECharts | null = null

// --- Scenario overlay (P3) --------------------------------------------------
const activeScenarioName = ref(props.defaultScenario)
const scenarioAnnouncement = ref('')

const hasScenarios = computed(() => props.scenarios.length > 0)

const activeScenario = computed<ScenarioSeries | null>(() => {
    if (!activeScenarioName.value) return null
    return props.scenarios.find(s => s.name === activeScenarioName.value) ?? null
})

/** The option actually handed to echarts: base + optional scenario overlay. */
const effectiveOption = computed<echarts.EChartsOption>(() =>
    mergeScenarioOption(props.option, activeScenario.value)
)

function toggleScenario(sc: ScenarioSeries) {
    if (activeScenarioName.value === sc.name) {
        activeScenarioName.value = ''
        scenarioAnnouncement.value = t('CHART_A11Y_SCENARIO_BASE')
        emit('scenario-change', null)
    } else {
        activeScenarioName.value = sc.name
        scenarioAnnouncement.value = t('CHART_A11Y_ANNOUNCE_SCENARIO', {scenario: sc.name})
        emit('scenario-change', sc)
    }
}

function initChart() {
    if (!chartRef.value || chartInstance) return
    // Skip init in environments without a measurable DOM (e.g. jsdom tests)
    if (chartRef.value.clientWidth <= 0 || chartRef.value.clientHeight <= 0) return
    try {
        chartInstance = echarts.init(chartRef.value)
        if (props.option) {
            chartInstance.setOption(effectiveOption.value)
        }
        emit('chart-ready', chartInstance)
        window.addEventListener('resize', onResize)
    } catch {
        error.value = 'Không thể khởi tạo biểu đồ'
        chartInstance = null
    }
}

function onResize() {
    if (chartInstance && !chartInstance.isDisposed()) {
        chartInstance.resize()
    }
}

function destroyChart() {
    window.removeEventListener('resize', onResize)
    if (chartInstance && !chartInstance.isDisposed()) {
        chartInstance.dispose()
    }
    chartInstance = null
}

onMounted(() => {
    initChart()
})

onUnmounted(() => {
    destroyChart()
})

watch(
    () => props.option,
    (newVal) => {
        if (chartInstance && newVal) {
            chartInstance.setOption(effectiveOption.value, true)
        }
    },
    {deep: true}
)

// P3: re-apply the option when the active scenario changes.
watch(activeScenario, () => {
    if (chartInstance) {
        chartInstance.setOption(effectiveOption.value, true)
    }
})

watch(
    () => props.loading,
    (val) => {
        if (!val && chartRef.value && !chartInstance) {
            initChart()
        }
    }
)
</script>

<style lang="scss" scoped>
.finora-chart {
    position: relative;
    width: 100%;
    min-height: 320px;
}

.finora-chart__canvas {
    width: 100%;
    height: 100%;
    min-height: 320px;
}

.finora-chart__skeleton {
    width: 100%;
    height: 320px;
    background: linear-gradient(90deg, var(--surface-hover, #f1f5f9) 25%, #e8ebf0 50%, var(--surface-hover, #f1f5f9) 75%);
    background-size: 200% 100%;
    animation: shimmer 1.5s infinite;
    border-radius: var(--radius-lg, 8px);
}

.finora-chart__error {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 320px;
    color: var(--text-muted, #64748b);
    font-size: 13px;
    border-radius: var(--radius-lg, 8px);
    border: 1px dashed var(--border, #cbd5e1);
}

@keyframes shimmer {
    0% {
        background-position: 200% 0;
    }
    100% {
        background-position: -200% 0;
    }
}

// P3: scenario switcher
.finora-chart__scenarios {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 8px 12px 0;
    flex-wrap: wrap;
}

.finora-chart__scenarios-label {
    font-size: 10px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--text-tertiary);
    margin-right: 4px;
}

.finora-chart__scenario {
    border: 1px solid var(--border);
    background: var(--card-bg);
    color: var(--text-muted);
    border-radius: 999px;
    padding: 3px 10px;
    font-size: 11px;
    cursor: pointer;
    transition: all 0.12s ease;

    &:hover {
        border-color: var(--primary);
        color: var(--text);
    }

    &--active {
        background: var(--primary);
        border-color: var(--primary);
        color: var(--text-inverse);
        font-weight: 600;
    }
}

.finora-sr {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
}
</style>
