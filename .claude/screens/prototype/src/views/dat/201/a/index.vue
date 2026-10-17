<template>
    <screen-template :title="t('DAT201_1')" screen-id="DAT201A">
        <div class="dat201">
            <!-- Action Toolbar -->
            <div class="dat201__toolbar">
                <div class="dat201__toolbar-info">
                    <strong>{{ t('DAT201_2') }}: {{ currentObservations.length }}</strong>
                    <span aria-hidden="true">|</span>
                    <span>{{ t('DAT201_22') }}</span>
                </div>
                <div class="dat201__tabs" role="tablist">
                    <button
                        class="dat201__tab"
                        :class="{ 'is-active': activeTab === 'COUNTRY' }"
                        role="tab"
                        :aria-selected="activeTab === 'COUNTRY'"
                        @click="setTab('COUNTRY')"
                    >
                        {{ t('DAT201_4') }} ({{ countryObservations.length }})
                    </button>
                    <button
                        class="dat201__tab"
                        :class="{ 'is-active': activeTab === 'INDUSTRY' }"
                        role="tab"
                        :aria-selected="activeTab === 'INDUSTRY'"
                        @click="setTab('INDUSTRY')"
                    >
                        {{ t('DAT201_5') }} ({{ industryObservations.length }})
                    </button>
                </div>
                <div>
                    <button
                        class="dat201__btn"
                        type="button"
                        :disabled="filteredObservations.length === 0"
                        @click="onExportCsv"
                    >
                        {{ t('DAT201_16') }}
                    </button>
                </div>
            </div>

            <!-- Filter Toolbar -->
            <div class="dat201__filters" role="search">
                <div class="dat201__filter dat201__filter-search">
                    <input
                        v-model="searchText"
                        :placeholder="t('DAT201_3')"
                        type="search"
                        aria-label="Search observations"
                    />
                </div>
                <div class="dat201__filter">
                    <label for="dat201-sort">{{ t('DAT201_12') }}</label>
                    <select id="dat201-sort" v-model="sortOrder">
                        <option value="asc">{{ t('DAT201_13') }}</option>
                        <option value="desc">{{ t('DAT201_14') }}</option>
                    </select>
                </div>
                <div class="dat201__filter">
                    <button
                        class="dat201__btn"
                        type="button"
                        :disabled="!hasActiveFilter"
                        @click="clearFilters"
                    >
                        {{ t('DAT201_15') }}
                    </button>
                </div>
            </div>

            <!-- Data Table -->
            <div class="dat201__table-wrap" role="region" aria-label="Observations table">
                <table class="dat201__table">
                    <thead>
                        <tr>
                            <th v-if="activeTab === 'COUNTRY'">{{ t('DAT201_6') }}</th>
                            <th v-else>{{ t('DAT201_7') }}</th>
                            <th class="dat201__numeric">{{ t('DAT201_8') }}</th>
                            <th>{{ t('DAT201_10') }}</th>
                            <th>{{ t('DAT201_9') }}</th>
                            <th>{{ t('DAT201_11') }}</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr
                            v-for="o in filteredObservations"
                            :key="(o.geographicScope || o.industryScope) + '-' + o.metricId"
                            :class="{ 'is-selected': selectedObs === o }"
                            @click="openDetail(o)"
                        >
                            <td>
                                {{ activeTab === 'COUNTRY' ? o.geographicScope : o.industryScope }}
                            </td>
                            <td class="dat201__numeric">
                                <template v-if="typeof o.value === 'number'">
                                    {{ (o.value * 100).toFixed(2) }}%
                                </template>
                                <template v-else>—</template>
                            </td>
                            <td>{{ o.sourceArtifact }}</td>
                            <td>{{ o.effectiveDate }}</td>
                            <td>
                                <span :class="['dat201__badge', badgeClass(o.verificationStatus)]">
                                    {{ o.verificationStatus }}
                                </span>
                            </td>
                        </tr>
                        <tr v-if="filteredObservations.length === 0">
                            <td colspan="5" class="dat201__empty">{{ t('DAT201_21') }}</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <!-- Detail Panel -->
            <aside v-if="selectedObs" class="dat201__detail" aria-label="Observation detail">
                <div class="dat201__detail-header">
                    <h3 class="dat201__detail-title">
                        {{ selectedObs.geographicScope || selectedObs.industryScope }}
                    </h3>
                    <button class="dat201__btn" type="button" @click="closeDetail">
                        {{ t('DAT201_18') }}
                    </button>
                </div>
                <div class="dat201__detail-grid">
                    <div class="dat201__detail-label">Metric ID</div>
                    <div class="dat201__detail-value">{{ selectedObs.metricId }}</div>

                    <div class="dat201__detail-label">{{ t('DAT201_8') }}</div>
                    <div class="dat201__detail-value">
                        <template v-if="typeof selectedObs.value === 'number'">
                            {{ (selectedObs.value * 100).toFixed(4) }}%
                        </template>
                        <template v-else>—</template>
                    </div>

                    <div class="dat201__detail-label">Unit</div>
                    <div class="dat201__detail-value">{{ selectedObs.unit }}</div>

                    <div class="dat201__detail-label">Period</div>
                    <div class="dat201__detail-value">{{ selectedObs.period }}</div>

                    <div class="dat201__detail-label">{{ t('DAT201_9') }}</div>
                    <div class="dat201__detail-value">{{ selectedObs.effectiveDate }}</div>

                    <div class="dat201__detail-label">Measured entity</div>
                    <div class="dat201__detail-value">{{ selectedObs.measuredEntity }}</div>

                    <div class="dat201__detail-label">{{ t('DAT201_10') }}</div>
                    <div class="dat201__detail-value">{{ selectedObs.sourceArtifact }} / {{ selectedObs.sourceSheet }} / {{ selectedObs.sourceCell }}</div>

                    <div class="dat201__detail-label">{{ t('DAT201_20') }}</div>
                    <div class="dat201__detail-value">{{ selectedObs.methodologyVersion }}</div>

                    <div class="dat201__detail-label">{{ t('DAT201_19') }}</div>
                    <div class="dat201__detail-value">
                        <ol style="margin: 0; padding-left: 16px;">
                            <li v-for="(p, idx) in selectedObs.provenanceChain" :key="idx">{{ p }}</li>
                        </ol>
                    </div>

                    <div class="dat201__detail-label">{{ t('DAT201_11') }}</div>
                    <div class="dat201__detail-value">
                        <span :class="['dat201__badge', badgeClass(selectedObs.verificationStatus)]">
                            {{ selectedObs.verificationStatus }}
                        </span>
                    </div>
                </div>
            </aside>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {computed} from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    activeTab,
    badgeClass,
    clearFilters,
    closeDetail,
    countryObservations,
    exportCsv,
    filteredObservations,
    industryObservations,
    openDetail,
    searchText,
    selectedObs,
    sortOrder,
    currentObservations,
    t,
} from './dat201.vm'

import type {TabKey} from './dat201.vm'

import './dat201.style.css'

const hasActiveFilter = computed(() => {
    return Boolean(searchText.value || sortOrder.value !== 'asc')
})

function setTab(tab: TabKey): void {
    activeTab.value = tab
}

function onExportCsv(): void {
    const csv = exportCsv()
    const blob = new Blob([csv], {type: 'text/csv;charset=utf-8;'})
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `fkb-observations-${activeTab.value.toLowerCase()}-${new Date().toISOString().slice(0, 10)}.csv`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
}
</script>
