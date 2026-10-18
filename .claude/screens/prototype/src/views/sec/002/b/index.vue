<template>
    <screen-template :title="t('SEC002B_1')" screen-id="SEC002B">
        <div class="sec002b">

            <!-- Z-CMD: Tab context -->
            <div class="cmd-bar">
                <span class="cmd-bar__title">{{ t('SEC002B_1') }} — {{ symbol }}</span>
                <span class="cmd-bar__price">
                    <span class="last-price">{{ formatPrice(lastPrice) }}</span>
                    <span :class="priceChange >= 0 ? 'change--up' : 'change--down'">
                        {{ priceChange >= 0 ? '+' : '' }}{{ formatPrice(priceChange) }}
                        ({{ priceChangePct >= 0 ? '+' : '' }}{{ priceChangePct.toFixed(2) }}%)
                    </span>
                </span>
            </div>

            <!-- Loading -->
            <div
                v-if="screenState === 'LOADING' || screenState === 'TYPE_CHANGING' || screenState === 'PERIOD_CHANGING'"
                class="state-loading">
                {{ t('SEC002B_19') }}
            </div>

            <!-- Error -->
            <div v-else-if="screenState === 'ERROR'" class="state-error">
                <p>{{ errorMessage }}</p>
                <button class="btn btn--primary" @click="retry">{{ t('SEC002B_22') }}</button>
            </div>

            <!-- Empty -->
            <div v-else-if="!hasData" class="state-empty">
                {{ t('SEC002B_20') }}
            </div>

            <!-- Main content -->
            <div v-else class="sec002b__content">

                <!-- Z-SUB: Chart type + period + volume toggle -->
                <div class="control-bar">
                    <div class="control-group">
                        <span class="control-label">{{ t('SEC002B_2') }}:</span>
                        <button
                            v-for="ct in chartTypeOptions"
                            :key="ct"
                            :class="{ 'control-btn--active': chartType === ct }"
                            class="control-btn"
                            @click="setChartType(ct)"
                        >{{ t('SEC002B_' + (ct === 'LINE' ? 3 : ct === 'CANDLE' ? 4 : 5)) }}
                        </button>
                    </div>
                    <div class="control-group">
                        <span class="control-label">{{ t('SEC002B_6') }}:</span>
                        <button
                            v-for="p in periodOptions"
                            :key="p"
                            :class="{ 'control-btn--active': period === p }"
                            :title="intervals[p]"
                            class="control-btn"
                            @click="setPeriod(p)"
                        >{{
                                t('SEC002B_' + (p === '1D' ? 7 : p === '1W' ? 8 : p === '1M' ? 9 : p === '3M' ? 10 : p === '6M' ? 11 : p === '1Y' ? 12 : 13))
                            }}
                        </button>
                    </div>
                    <div class="control-group">
                        <label class="control-toggle">
                            <input
                                :checked="showVolume"
                                type="checkbox"
                                @change="toggleVolume"
                            />
                            {{ t('SEC002B_14') }}
                        </label>
                    </div>
                </div>

                <!-- Z-WORK: Price chart (visual mock — bars scaled to range) -->
                <div class="card chart-card">
                    <div class="chart-y-axis">
                        <div class="chart-y-label">{{ formatPrice(priceHigh) }}</div>
                        <div class="chart-y-label">{{ formatPrice(priceLow) }}</div>
                    </div>
                    <div class="chart-canvas">
                        <!-- LINE -->
                        <svg
                            v-if="chartType === 'LINE'"
                            class="chart-svg"
                            preserveAspectRatio="none"
                            viewBox="0 0 100 100"
                        >
                            <polyline
                                :points="lineSeries.map((p, i) => {
                                    const x = (i / (lineSeries.length - 1)) * 100
                                    const y = 100 - ((p.price - priceLow) / (priceHigh - priceLow || 1)) * 100
                                    return x + ',' + y
                                }).join(' ')"
                            fill="none"
                            :stroke="lineStrokeColor"
                            stroke-width="0.6"
                            />
                        </svg>
                        <!-- CANDLE -->
                        <svg
                            v-else-if="chartType === 'CANDLE'"
                            class="chart-svg"
                            preserveAspectRatio="none"
                            viewBox="0 0 100 100"
                        >
                            <g
                                v-for="(p, i) in series"
                                :key="p.id"
                                @mouseleave="setHoveredPoint(null)"
                                @mousemove="setHoveredPoint(p)"
                            >
                                <line
                                    :x1="(i / series.length) * 100 + 0.5"
                                    :x2="(i / series.length) * 100 + 0.5"
                                    :y1="100 - ((p.high - priceLow) / (priceHigh - priceLow || 1)) * 100"
                                    :y2="100 - ((p.low - priceLow) / (priceHigh - priceLow || 1)) * 100"
                                    :stroke="wickStrokeColor"
                                    stroke-width="0.2"
                                />
                                <rect
                                    :fill="p.close >= p.open ? candleUpColor : candleDownColor"
                                    :height="Math.abs((p.close - p.open) / (priceHigh - priceLow || 1)) * 100"
                                    :x="(i / series.length) * 100"
                                    :y="100 - ((Math.max(p.open, p.close) - priceLow) / (priceHigh - priceLow || 1)) * 100"
                                    width="1"
                                />
                            </g>
                        </svg>
                        <!-- BAR -->
                        <svg
                            v-else
                            class="chart-svg"
                            preserveAspectRatio="none"
                            viewBox="0 0 100 100"
                        >
                            <line
                                v-for="(p, i) in series"
                                :key="p.id"
                                :stroke="p.close >= p.open ? candleUpColor : candleDownColor"
                                :x1="(i / series.length) * 100 + 0.5"
                                :x2="(i / series.length) * 100 + 0.5"
                                :y1="100 - ((p.high - priceLow) / (priceHigh - priceLow || 1)) * 100"
                                :y2="100 - ((p.low - priceLow) / (priceHigh - priceLow || 1)) * 100"
                                stroke-width="0.6"
                                @mouseleave="setHoveredPoint(null)"
                                @mousemove="setHoveredPoint(p)"
                            />
                        </svg>
                    </div>

                    <!-- Volume overlay (BR-SEC002B-04) -->
                    <div v-if="showVolume" class="volume-overlay">
                        <span class="volume-label">{{ t('SEC002B_15') }}: {{ formatVolume(totalVolume) }}</span>
                    </div>
                </div>

                <!-- Tooltip area -->
                <div v-if="hoveredPoint" class="card chart-tooltip">
                    <strong>{{ t('SEC002B_16') }}</strong>
                    <div class="tooltip-row">
                        <span>Date:</span> <span>{{ hoveredPoint.date }}</span>
                    </div>
                    <div class="tooltip-row">
                        <span>Open:</span> <span>{{ formatPrice(hoveredPoint.open) }}</span>
                    </div>
                    <div class="tooltip-row">
                        <span>High:</span> <span>{{ formatPrice(hoveredPoint.high) }}</span>
                    </div>
                    <div class="tooltip-row">
                        <span>Low:</span> <span>{{ formatPrice(hoveredPoint.low) }}</span>
                    </div>
                    <div class="tooltip-row">
                        <span>Close:</span> <span>{{ formatPrice(hoveredPoint.close) }}</span>
                    </div>
                    <div class="tooltip-row">
                        <span>Volume:</span> <span>{{ formatVolume(hoveredPoint.volume) }}</span>
                    </div>
                </div>

                <div class="card chart-meta">
                    <span class="meta-item">{{ t('SEC002B_17') }}: <strong>{{ formatPrice(lastPrice) }}</strong></span>
                    <span class="meta-item">{{ t('SEC002B_18') }}: scroll/pinch</span>
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {onMounted} from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    chartType,
    chartTypeOptions,
    errorMessage,
    formatPrice,
    formatVolume,
    hasData,
    hoveredPoint,
    intervals,
    lastPrice,
    lineSeries,
    loadData,
    period,
    periodOptions,
    priceChange,
    priceChangePct,
    priceHigh,
    priceLow,
    retry,
    screenState,
    series,
    setChartType,
    setHoveredPoint,
    setPeriod,
    showVolume,
    symbol,
    t,
    toggleVolume,
    totalVolume
} from './sec002b.vm'

onMounted(() => {
    loadData()
})

// CSS tokens resolved at runtime for SVG presentation attributes
const candleUpColor = 'var(--success)'
const candleDownColor = 'var(--danger)'
const lineStrokeColor = 'var(--primary)'
const wickStrokeColor = 'var(--color-gray-500)'
</script>

<style scoped src="./sec002b.style.css"></style>
