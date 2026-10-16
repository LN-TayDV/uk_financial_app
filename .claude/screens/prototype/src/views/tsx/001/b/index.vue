<template>
    <screen-template :title="t('TSX001B_1')" screen-id="TSX001B">
        <div class="tsx001b">

            <!-- Z-CMD: Controls -->
            <div class="cmd-bar">
                <div class="control-group">
                    <span class="control-label">{{ t('TSX001B_2') }}:</span>
                    <select
                        v-if="view"
                        :value="view.baseCurrency"
                        class="control-input"
                        @change="setBaseCurrency(($event.target as HTMLSelectElement).value as any)"
                    >
                        <option v-for="c in supportedCurrencies" :key="c" :value="c">{{ c }}</option>
                    </select>
                </div>
                <div class="control-group">
                    <span class="control-label">{{ t('TSX001B_3') }}:</span>
                    <button
                        v-for="c in supportedCurrencies.filter(c => view && c !== view.baseCurrency)"
                        :key="c"
                        :class="{
                            'control-chip--active': view && view.targetCurrencies.includes(c),
                            'control-chip--max': view && view.targetCurrencies.length >= 8 && !view.targetCurrencies.includes(c)
                        }"
                        class="control-chip"
                        @click="toggleTargetCurrency(c)"
                    >{{ c }}
                    </button>
                </div>
                <div class="control-group">
                    <span class="control-label">{{ t('TSX001B_4') }}:</span>
                    <button
                        v-for="m in displayModes"
                        :key="m.value"
                        :class="{ 'control-chip--active': view && view.displayMode === m.value }"
                        class="control-chip"
                        @click="setDisplayMode(m.value)"
                    >{{ t(m.label) }}
                    </button>
                </div>
                <button
                    :disabled="screenState === 'REFRESHING'"
                    class="btn btn--outline"
                    @click="refreshRates"
                >{{ t('TSX001B_8') }}
                </button>
            </div>

            <!-- Loading -->
            <div v-if="screenState === 'LOADING' || screenState === 'REFRESHING'" class="state-loading">
                {{ t('TSX001B_16') }}
            </div>

            <!-- Error -->
            <div v-else-if="screenState === 'ERROR'" class="state-error">
                <p>{{ errorMessage }}</p>
            </div>

            <!-- Main content -->
            <div v-else-if="view" class="tsx001b__content">

                <!-- Z-FB: Stale warning (BR-TSX-001b-01) -->
                <div v-if="isStale" class="banner banner--warn">
                    ⚠ {{ t('TSX001B_14') }} ({{ staleRates.length }} rates &gt; 24h)
                </div>

                <!-- Z-WORK: Converted matrix -->
                <div class="card work-card">
                    <h3 class="section-header">{{ t('TSX001B_1') }} ({{ view.baseCurrency }} →
                        {{ view.targetCurrencies.join(', ') }})</h3>
                    <div class="matrix-info">
                        {{ t('TSX001B_4') }}: <strong>{{
                            t('TSX001B_' + (view.displayMode === 'raw' ? '5' : view.displayMode === 'converted' ? '6' : '7'))
                        }}</strong>
                    </div>
                    <table class="data-table">
                        <thead>
                        <tr>
                            <th>KPI</th>
                            <th v-for="target in view.targetCurrencies" :key="target" class="text-right">
                                ({{ target }})
                            </th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr v-for="kpiId in ['rev', 'roe', 'dso']" :key="kpiId">
                            <td>
                                {{ kpiId === 'rev' ? 'Revenue' : kpiId === 'roe' ? 'ROE' : 'DSO' }}
                            </td>
                            <td v-for="target in view.targetCurrencies" :key="target" class="text-right">
                                <template
                                    v-for="cv in convertedMatrix.filter(c => c.kpiId === kpiId && c.targetCurrency === target).slice(0, 1)"
                                    :key="cv.periodLabel + cv.targetCurrency">
                                    <span v-if="view.displayMode === 'raw'">{{
                                            formatValue(cv.originalValue, view.baseCurrency)
                                        }}</span>
                                    <span v-else-if="view.displayMode === 'converted'">{{
                                            formatValue(cv.convertedValue, target)
                                        }}</span>
                                    <span v-else :class="cv.percentageChange >= 0 ? 'pct--up' : 'pct--down'">{{
                                            formatPct(cv.percentageChange)
                                        }}</span>
                                </template>
                            </td>
                        </tr>
                        </tbody>
                    </table>
                </div>

                <!-- Z-WORK: FX rate table -->
                <div class="card work-card">
                    <h3 class="section-header">{{ t('TSX001B_9') }}</h3>
                    <table class="data-table">
                        <thead>
                        <tr>
                            <th>{{ t('TSX001B_10') }}</th>
                            <th class="text-right">{{ t('TSX001B_11') }}</th>
                            <th class="text-right">Bid</th>
                            <th class="text-right">Ask</th>
                            <th class="text-right">Spread</th>
                            <th>{{ t('TSX001B_12') }}</th>
                            <th>{{ t('TSX001B_13') }}</th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr v-for="rate in view.rateCache" :key="rate.pair"
                            :class="{ 'row--stale': rate.ageHours > 24 }">
                            <td class="link-cell">{{ rate.pair }}</td>
                            <td class="text-right">{{ formatRate(rate.rate) }}</td>
                            <td class="text-right text-muted">{{ formatRate(rate.bid) }}</td>
                            <td class="text-right text-muted">{{ formatRate(rate.ask) }}</td>
                            <td class="text-right text-muted">{{ formatRate(rate.spread) }}</td>
                            <td>
                                <span :class="'source-badge source-' + rate.source">{{ rate.source }}</span>
                                <span v-if="rate.source === 'cross'" class="cross-rate-badge"
                                      title="Cross-rate calculated">⤳</span>
                            </td>
                            <td :class="{ 'text-warn': rate.ageHours > 24 }">{{ ageLabel(rate.ageHours) }}</td>
                        </tr>
                        </tbody>
                    </table>
                </div>

                <!-- Z-FB: Last refresh label -->
                <div class="last-refresh">
                    Last refresh: {{ new Date(view.refreshedAt).toLocaleString() }}
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {onMounted} from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    ageLabel,
    convertedMatrix,
    displayModes,
    errorMessage,
    formatPct,
    formatRate,
    formatValue,
    isStale,
    loadData,
    refreshRates,
    screenState,
    setBaseCurrency,
    setDisplayMode,
    staleRates,
    supportedCurrencies,
    t,
    toggleTargetCurrency,
    view
} from './tsx001b.vm'

onMounted(() => {
    loadData()
})
</script>

<style scoped src="./tsx001b.style.css"></style>
