<template>
    <screen-template :title="t('DAT200_1')" screen-id="DAT200A">
        <div class="dat200">
            <!-- Action Toolbar -->
            <div class="dat200__toolbar">
                <div class="dat200__toolbar-left">
                    <strong>{{ t('DAT200_3') }}: {{ allMetrics.length }}</strong>
                    <span aria-hidden="true">|</span>
                    <span>{{ t('DAT200_34') }}</span>
                </div>
                <div class="dat200__toolbar-right">
                    <button
                        class="dat200__btn"
                        type="button"
                        :disabled="filteredMetrics.length === 0"
                        @click="onExportCsv"
                    >
                        {{ t('DAT200_10') }}
                    </button>
                </div>
            </div>

            <!-- Filter Toolbar -->
            <div class="dat200__filters" role="search">
                <div class="dat200__filter dat200__search">
                    <input
                        v-model="searchText"
                        :placeholder="t('DAT200_4')"
                        type="search"
                        aria-label="Search metrics"
                    />
                </div>
                <div class="dat200__filter">
                    <label for="dat200-domain">{{ t('DAT200_5') }}</label>
                    <select id="dat200-domain" v-model="selectedDomain">
                        <option value="">{{ t('DAT200_6') }}</option>
                        <option v-for="d in availableDomains" :key="d" :value="d">{{ d }}</option>
                    </select>
                </div>
                <div class="dat200__filter">
                    <label for="dat200-unit">{{ t('DAT200_7') }}</label>
                    <select id="dat200-unit" v-model="selectedUnit">
                        <option value="">{{ t('DAT200_6') }}</option>
                        <option v-for="u in availableUnits" :key="u" :value="u">{{ u }}</option>
                    </select>
                </div>
                <div class="dat200__filter">
                    <label for="dat200-ver">{{ t('DAT200_8') }}</label>
                    <select id="dat200-ver" v-model="selectedVerification">
                        <option value="">{{ t('DAT200_6') }}</option>
                        <option v-for="v in availableVerifications" :key="v" :value="v">{{ v }}</option>
                    </select>
                </div>
                <div class="dat200__filter">
                    <button
                        class="dat200__btn"
                        type="button"
                        :disabled="!hasActiveFilter"
                        @click="clearFilters"
                    >
                        {{ t('DAT200_9') }}
                    </button>
                </div>
            </div>

            <!-- Main split: table + detail panel -->
            <div class="dat200__main">
                <!-- Data Table -->
                <div class="dat200__table-wrap" role="region" aria-label="Metrics table">
                    <table class="dat200__table">
                        <thead>
                            <tr>
                                <th>{{ t('DAT200_11') }}</th>
                                <th>{{ t('DAT200_12') }}</th>
                                <th>{{ t('DAT200_13') }}</th>
                                <th>{{ t('DAT200_14') }}</th>
                                <th>{{ t('DAT200_15') }}</th>
                                <th>{{ t('DAT200_16') }}</th>
                                <th>{{ t('DAT200_17') }}</th>
                                <th>{{ t('DAT200_18') }}</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr
                                v-for="m in filteredMetrics"
                                :key="m.metricId"
                                :class="{ 'is-selected': selectedMetricId === m.metricId }"
                                @click="openDetail(m.metricId)"
                            >
                                <td class="dat200__metric-id">{{ m.metricId }}</td>
                                <td>{{ m.canonicalName }}</td>
                                <td>{{ domainOf(m.metricId) }}</td>
                                <td>{{ m.unit }}</td>
                                <td>{{ m.valueType }}</td>
                                <td>{{ m.dataFrequency }}</td>
                                <td>
                                    <span :class="['dat200__badge', badgeClass(m.verificationStatus)]">
                                        {{ m.verificationStatus }}
                                    </span>
                                </td>
                                <td class="dat200__metric-id">
                                    {{ (m.references && m.references[0] && m.references[0].sourceFile) || '—' }}
                                </td>
                            </tr>
                            <tr v-if="filteredMetrics.length === 0">
                                <td colspan="8" class="dat200__empty">{{ t('DAT200_19') }}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <!-- Detail Panel -->
                <aside v-if="selectedMetric" class="dat200__detail" aria-label="Metric detail">
                    <div class="dat200__detail-header">
                        <h3 class="dat200__detail-title">
                            {{ selectedMetric.canonicalName }}
                        </h3>
                        <button
                            class="dat200__copy"
                            type="button"
                            :aria-label="t('DAT200_35')"
                            @click="onCopy(selectedMetric.metricId)"
                        >
                            {{ t('DAT200_35') }}
                        </button>
                    </div>

                    <div class="dat200__detail-grid">
                        <div class="dat200__detail-label">{{ t('DAT200_11') }}</div>
                        <div class="dat200__detail-value dat200__metric-id">{{ selectedMetric.metricId }}</div>

                        <div class="dat200__detail-label">{{ t('DAT200_21') }}</div>
                        <div class="dat200__detail-value">{{ selectedMetric.definition }}</div>

                        <div class="dat200__detail-label">{{ t('DAT200_22') }}</div>
                        <div class="dat200__detail-value">
                            <span v-for="a in selectedMetric.aliases" :key="a"
                                class="dat200__badge dat200__badge--unknown" style="margin-right: 4px;">
                                {{ a }}
                            </span>
                            <span v-if="!selectedMetric.aliases || selectedMetric.aliases.length === 0">—</span>
                        </div>

                        <div class="dat200__detail-label">{{ t('DAT200_23') }}</div>
                        <div class="dat200__detail-value">{{ selectedMetric.geographicScope }}</div>

                        <div class="dat200__detail-label">{{ t('DAT200_24') }}</div>
                        <div class="dat200__detail-value">{{ selectedMetric.industryScope }}</div>

                        <div class="dat200__detail-label">{{ t('DAT200_25') }}</div>
                        <div class="dat200__detail-value">{{ selectedMetric.measuredEntity }}</div>

                        <div class="dat200__detail-label">{{ t('DAT200_26') }}</div>
                        <div class="dat200__detail-value">{{ selectedMetric.calculationMethod }}</div>

                        <div class="dat200__detail-label">{{ t('DAT200_17') }}</div>
                        <div class="dat200__detail-value">
                            <span :class="['dat200__badge', badgeClass(selectedMetric.verificationStatus)]">
                                {{ selectedMetric.verificationStatus }}
                            </span>
                        </div>

                        <div class="dat200__detail-label">{{ t('DAT200_18') }}</div>
                        <div class="dat200__detail-value dat200__metric-id">
                            <template v-if="selectedMetric.references && selectedMetric.references.length > 0">
                                {{ selectedMetric.references[0].sourceFile }}
                                /{{ selectedMetric.references[0].sourceSheet }}
                                !{{ selectedMetric.references[0].sourceCell }}
                            </template>
                            <template v-else>—</template>
                        </div>
                    </div>

                    <div v-if="dependencies.length > 0" class="dat200__relation">
                        <h4>{{ t('DAT200_27') }}</h4>
                        <ul>
                            <li v-for="d in dependencies" :key="d.metricId" @click="openDetail(d.metricId)">
                                {{ d.metricId }}
                            </li>
                        </ul>
                    </div>

                    <div v-if="dependents.length > 0" class="dat200__relation">
                        <h4>{{ t('DAT200_28') }}</h4>
                        <ul>
                            <li v-for="d in dependents" :key="d.metricId" @click="openDetail(d.metricId)">
                                {{ d.metricId }}
                            </li>
                        </ul>
                    </div>

                    <div style="margin-top: 12px;">
                        <button class="dat200__btn" type="button" @click="closeDetail">
                            {{ t('DAT200_29') }}
                        </button>
                    </div>
                </aside>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {computed} from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    allMetrics,
    availableDomains,
    availableUnits,
    availableVerifications,
    badgeClass,
    clearFilters,
    closeDetail,
    csvEscape,
    dependents,
    dependencies,
    domainOf,
    exportCsv,
    filteredMetrics,
    openDetail,
    searchText,
    selectedDomain,
    selectedMetric,
    selectedUnit,
    selectedVerification,
    selectedMetricId,
    t,
} from './dat200.vm'

import './dat200.style.css'

const hasActiveFilter = computed(() => {
    return Boolean(
        searchText.value ||
        selectedDomain.value ||
        selectedUnit.value ||
        selectedVerification.value
    )
})

function onExportCsv(): void {
    const csv = exportCsv()
    // Build a Blob and trigger download.
    const blob = new Blob([csv], {type: 'text/csv;charset=utf-8;'})
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `fkb-metrics-${new Date().toISOString().slice(0, 10)}.csv`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
}

function onCopy(text: string): void {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).catch(() => {
            // Fallback: select element
        })
    }
}

// csvEscape is exported but also used internally only via exportCsv; keep reference to avoid unused warnings
void csvEscape
</script>
