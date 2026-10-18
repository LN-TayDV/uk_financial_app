<template>
    <div :class="`metrics-${columns}`" class="metrics-grid">
        <article
            v-for="metric in metrics"
            :key="metric.id"
            class="card metric-card"
        >
            <div class="metric-top">
                <span>{{ metric.label }}</span>
                <span v-if="metric.icon" :style="metric.iconStyle" class="metric-icon">
                    {{ metric.icon }}
                </span>
            </div>
            <div :class="getValueClass(metric)" class="metric-value">
                {{ formatValue(metric) }}
            </div>
            <div class="metric-foot">
                <span
                    v-if="metric.change"
                    :class="{ negative: metric.changeClass === 'negative' }"
                    class="change"
                >
                    {{ metric.change }}
                </span>
                <span v-if="metric.footer">{{ metric.footer }}</span>
            </div>
        </article>
    </div>
</template>

<script lang="ts" setup>
import type {MonetaryAmount} from '@/types'

export interface MetricItem {
    id: string
    label: string
    value: string | number | MonetaryAmount
    icon?: string
    iconStyle?: Record<string, string>
    footer?: string
    change?: string
    changeClass?: 'positive' | 'negative' | 'neutral'
    format?: 'currency' | 'percent' | 'number' | 'text'
    unit?: 'ty' | 'tr' | 'dong'
}

withDefaults(defineProps<{
    metrics: MetricItem[]
    columns?: 2 | 3 | 4
}>(), {
    columns: 4
})

function formatValue(metric: MetricItem): string {
    const {value, format, unit = 'dong'} = metric

    if (typeof value === 'string') return value

    // MonetaryAmount object
    if (value && typeof value === 'object' && 'value' in value) {
        const amt = value as MonetaryAmount
        const absValue = Math.abs(amt.value)
        const sign = amt.value < 0 ? '-' : ''

        if (unit === 'ty' && absValue >= 1_000_000_000) {
            return `${sign}${(absValue / 1_000_000_000).toFixed(1)} tỷ`
        }
        if (unit === 'tr' || (unit === 'dong' && absValue >= 1_000_000)) {
            return `${sign}${(absValue / 1_000_000).toFixed(1)} tr`
        }
        return `${sign}${absValue.toLocaleString('vi-VN')} ${amt.currency || '₫'}`
    }

    // Plain number
    const numValue = Number(value)
    if (format === 'percent') {
        return `${numValue >= 0 ? '+' : ''}${numValue.toFixed(2)}%`
    }
    if (format === 'currency') {
        if (unit === 'ty' && Math.abs(numValue) >= 1_000_000_000) {
            return `${numValue >= 0 ? '' : '-'}${(Math.abs(numValue) / 1_000_000_000).toFixed(1)} tỷ`
        }
        return numValue.toLocaleString('vi-VN')
    }

    return String(numValue)
}

function getValueClass(metric: MetricItem): string {
    if (metric.changeClass) return metric.changeClass
    if (metric.value instanceof Object && 'value' in metric.value) {
        const val = (metric.value as MonetaryAmount).value
        if (val > 0) return 'positive'
        if (val < 0) return 'negative'
    }
    return ''
}
</script>

<style lang="scss" scoped>
// Grid layout matches Finora: 4 columns, 15px gap
.metrics-grid {
    display: grid;
    gap: 15px;
    width: 100%;

    &.metrics-2 {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    &.metrics-3 {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    &.metrics-4 {
        grid-template-columns: repeat(4, minmax(0, 1fr));
    }
}

// Metric card matches Finora .card .metric-card pattern
.metric-card {
    padding: 18px;
}

.metric-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 12px;
    color: var(--text-muted);
}

.metric-icon {
    width: 28px;
    height: 28px;
    border-radius: 8px;
    display: grid;
    place-items: center;
background: var(--color-finance-neutral);
color: var(--text-nav);
    font-size: 14px;
}

.metric-value {
    font-size: 25px;
    font-weight: 800;
    letter-spacing: -0.03em;
    margin: 8px 0 4px;
    color: var(--text);

    &.positive {
        color: var(--success);
    }

    &.negative {
        color: var(--danger);
    }
}

.metric-foot {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 11px;
    color: var(--text-muted);
}

.change {
    font-weight: 750;
    color: var(--success);

    &.negative {
        color: var(--danger);
    }
}

// Responsive
@media (max-width: 1200px) {
    .metrics-grid.metrics-4 {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

@media (max-width: 768px) {
    .metrics-grid {
        grid-template-columns: 1fr;
    }
}
</style>
