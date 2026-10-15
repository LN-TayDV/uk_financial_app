<template>
    <screen-template :title="t('PFL002C_1')" screen-id="PFL002C">
        <div class="pfl002c">

            <!-- Z-CMD: Tab context + add button -->
            <div class="cmd-bar">
                <span class="cmd-bar__title">{{ t('PFL002C_1') }} — "Danh mục chính"</span>
                <button class="btn btn--primary" @click="addPosition">
                    + {{ t('PFL002C_2') }}
                </button>
            </div>

            <!-- Loading -->
            <div v-if="screenState === 'LOADING'" class="state-loading">
                {{ t('PFL002C_28') }} {{ t('PFL002C_29') }}
            </div>

            <!-- Error -->
            <div v-else-if="screenState === 'ERROR'" class="state-error">
                <p>{{ errorMessage }}</p>
                <button class="btn btn--primary" @click="retry">{{ t('PFL002C_32') }}</button>
            </div>

            <!-- Main content -->
            <div v-else class="pfl002c__content">

                <!-- Z-AUX: filter + sort toolbar -->
                <div class="filter-bar">
                    <input
                        v-model="filterSymbol"
                        type="text"
                        class="filter-input"
                        :placeholder="t('PFL002C_3')"
                        @input="applyFilter"
                    />
                    <select v-model="filterGain" class="filter-input" @change="applyFilter">
                        <option value="ALL">{{ t('PFL002C_5') }}</option>
                        <option value="GAIN">{{ t('PFL002C_6') }}</option>
                        <option value="LOSS">{{ t('PFL002C_7') }}</option>
                    </select>
                    <span class="filter-label">{{ t('PFL002C_4') }}:</span>
                    <button class="filter-sort-btn" @click="setSort('SYMBOL')">{{ t('PFL002C_8') }}</button>
                    <button class="filter-sort-btn" @click="setSort('GAIN')">{{ t('PFL002C_15') }}</button>
                    <button class="filter-sort-btn" @click="setSort('GAIN_PCT')">{{ t('PFL002C_16') }}</button>
                    <button class="filter-sort-btn" @click="setSort('VALUE')">{{ t('PFL002C_14') }}</button>
                </div>

                <!-- Z-WORK: positions table -->
                <div class="card work-card">
                    <div v-if="sortedPositions.length === 0" class="empty-state">
                        {{ t('PFL002C_25') }}
                        <button class="btn btn--outline btn--sm" @click="addPosition">
                            {{ t('PFL002C_26') }}
                        </button>
                    </div>
                    <table v-else class="data-table">
                        <thead>
                            <tr>
                                <th>{{ t('PFL002C_8') }}</th>
                                <th>{{ t('PFL002C_9') }}</th>
                                <th class="text-right">{{ t('PFL002C_10') }}</th>
                                <th class="text-right">{{ t('PFL002C_11') }}</th>
                                <th class="text-right">{{ t('PFL002C_12') }}</th>
                                <th class="text-right">{{ t('PFL002C_13') }}</th>
                                <th class="text-right">{{ t('PFL002C_14') }}</th>
                                <th class="text-right">{{ t('PFL002C_15') }}</th>
                                <th class="text-right">{{ t('PFL002C_16') }}</th>
                                <th>{{ t('PFL002C_30') }}</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr
                                v-for="p in sortedPositions"
                                :key="p.id"
                                :class="{ 'row--selected': selectedPositionId === p.id }"
                                @click="selectPosition(p.id)"
                            >
                                <td class="link-cell">{{ p.securitySymbol }}</td>
                                <td>{{ p.securityName }}</td>
                                <td class="text-right">{{ p.quantity.toLocaleString() }}</td>
                                <td class="text-right">{{ formatVND(p.averageCost) }}</td>
                                <td class="text-right">{{ formatVND(p.costBasis) }}</td>
                                <td class="text-right">
                                    {{ formatVND(p.currentPrice) }}
                                    <span class="price-loading" :title="t('PFL002C_29')">⟳</span>
                                </td>
                                <td class="text-right">{{ formatVND(p.marketValue) }}</td>
                                <td class="text-right" :class="gainColorClass(p.unrealizedGain)">
                                    {{ p.unrealizedGain > 0 ? '+' : '' }}{{ formatVND(p.unrealizedGain) }}
                                </td>
                                <td class="text-right" :class="gainColorClass(p.unrealizedGain)">
                                    {{ formatPct(p.unrealizedGainPct) }}
                                </td>
                                <td>
                                    <button class="btn btn--outline btn--sm" @click.stop="editPosition(p.id)">
                                        {{ t('PFL002C_17') }}
                                    </button>
                                    <button class="btn btn--outline btn--sm" @click.stop="deletePosition(p.id)">
                                        {{ t('PFL002C_18') }}
                                    </button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <!-- Z-WORK: summary bar (PositionSummaryVO) -->
                <div v-if="summary" class="card summary-bar">
                    <h4 class="summary-bar__title">{{ t('PFL002C_19') }}</h4>
                    <div class="summary-bar__kpis">
                        <div class="kpi">
                            <div class="kpi__label">{{ t('PFL002C_20') }}</div>
                            <div class="kpi__value">{{ formatVND(summary.totalMarketValue) }}</div>
                        </div>
                        <div class="kpi">
                            <div class="kpi__label">{{ t('PFL002C_21') }}</div>
                            <div class="kpi__value">{{ formatVND(summary.totalCostBasis) }}</div>
                        </div>
                        <div class="kpi">
                            <div class="kpi__label">{{ t('PFL002C_22') }}</div>
                            <div class="kpi__value" :class="gainColorClass(summary.totalUnrealizedGain)">
                                {{ summary.totalUnrealizedGain > 0 ? '+' : '' }}{{ formatVND(summary.totalUnrealizedGain) }}
                            </div>
                        </div>
                        <div class="kpi">
                            <div class="kpi__label">{{ t('PFL002C_23') }}</div>
                            <div class="kpi__value" :class="gainColorClass(summary.totalUnrealizedGain)">
                                {{ formatPct(summary.totalUnrealizedGainPct) }}
                            </div>
                        </div>
                        <div class="kpi">
                            <div class="kpi__label">{{ t('PFL002C_24') }}</div>
                            <div class="kpi__value">{{ summary.positionCount }}</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {onMounted} from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    addPosition,
    applyFilter,
    deletePosition,
    editPosition,
    errorMessage,
    filterGain,
    filterSymbol,
    formatPct,
    formatVND,
    gainColorClass,
    loadData,
    retry,
    screenState,
    selectPosition,
    selectedPositionId,
    setSort,
    sortedPositions,
    summary,
    t
} from './pfl002c.vm'

onMounted(() => { loadData('pf-001') })
</script>

<style scoped src="./pfl002c.style.css"></style>
