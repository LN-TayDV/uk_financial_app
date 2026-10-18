<template>
    <screen-template :title="t('DAT202_1')" screen-id="DAT202A">
        <div class="dat202">
            <!-- Action Toolbar -->
            <div class="dat202__toolbar">
                <div class="dat202__toolbar-info">
                    <strong>{{ t('DAT202_2') }}: {{ allFormulas.length }}</strong>
                    <span aria-hidden="true">|</span>
                    <span>{{ t('DAT202_28') }}</span>
                </div>
                <div>
                    <button
                        class="dat202__btn"
                        type="button"
                        :disabled="filteredFormulas.length === 0"
                        @click="onExportCsv"
                    >
                        {{ t('DAT202_9') }}
                    </button>
                </div>
            </div>

            <!-- Filter Toolbar -->
            <div class="dat202__filters" role="search">
                <div class="dat202__filter dat202__filter-search">
                    <input
                        v-model="searchText"
                        :placeholder="t('DAT202_3')"
                        type="search"
                        aria-label="Search formulas"
                    />
                </div>
                <div class="dat202__filter">
                    <label for="dat202-cat">{{ t('DAT202_4') }}</label>
                    <select id="dat202-cat" v-model="selectedCategory">
                        <option value="">{{ t('DAT202_7') }}</option>
                        <option v-for="c in availableCategories" :key="c" :value="c">{{ c }}</option>
                    </select>
                </div>
                <div class="dat202__filter">
                    <label for="dat202-wb">{{ t('DAT202_5') }}</label>
                    <select id="dat202-wb" v-model="selectedWorkbook">
                        <option value="">{{ t('DAT202_7') }}</option>
                        <option v-for="w in availableWorkbooks" :key="w" :value="w">{{ w }}</option>
                    </select>
                </div>
                <div class="dat202__filter">
                    <button
                        class="dat202__btn"
                        type="button"
                        :disabled="!hasActiveFilter"
                        @click="clearFilters"
                    >
                        {{ t('DAT202_8') }}
                    </button>
                </div>
            </div>

            <!-- Data Table -->
            <div class="dat202__table-wrap" role="region" aria-label="Formulas table">
                <table class="dat202__table">
                    <thead>
                        <tr>
                            <th>{{ t('DAT202_10') }}</th>
                            <th>{{ t('DAT202_11') }}</th>
                            <th>{{ t('DAT202_12') }}</th>
                            <th>{{ t('DAT202_13') }}</th>
                            <th>{{ t('DAT202_14') }}</th>
                            <th>{{ t('DAT202_15') }}</th>
                            <th>{{ t('DAT202_16') }}</th>
                            <th>{{ t('DAT202_17') }}</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr
                            v-for="f in filteredFormulas"
                            :key="f.formulaId"
                            :class="{ 'is-selected': selectedFormulaId === f.formulaId }"
                            @click="openDetail(f.formulaId)"
                        >
                            <td class="dat202__mono">{{ f.formulaId }}</td>
                            <td>{{ categoryOf(f.formulaId) }}</td>
                            <td class="dat202__mono">{{ f.rawFormula }}</td>
                            <td class="dat202__mono">{{ f.sourceFile }}</td>
                            <td>{{ f.sourceSheet }}</td>
                            <td class="dat202__mono">{{ f.sourceCell }}</td>
                            <td>
                                <span :class="['dat202__badge', badgeClass(f.verificationStatus)]">
                                    {{ f.verificationStatus }}
                                </span>
                            </td>
                            <td>{{ f.financialMeaning }}</td>
                        </tr>
                        <tr v-if="filteredFormulas.length === 0">
                            <td colspan="8" class="dat202__empty">{{ t('DAT202_18') }}</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <!-- Detail Panel -->
            <aside v-if="selectedFormula" class="dat202__detail" aria-label="Formula detail">
                <div class="dat202__detail-header">
                    <h3 class="dat202__detail-title">{{ selectedFormula.formulaId }}</h3>
                    <button class="dat202__btn" type="button" @click="closeDetail">
                        {{ t('DAT202_20') }}
                    </button>
                </div>

                <div class="dat202__detail-grid">
                    <div class="dat202__detail-label">{{ t('DAT202_12') }}</div>
                    <div class="dat202__detail-value">
                        <pre class="dat202__formula">{{ selectedFormula.rawFormula }}</pre>
                    </div>

                    <div class="dat202__detail-label">{{ t('DAT202_17') }}</div>
                    <div class="dat202__detail-value">{{ selectedFormula.financialMeaning }}</div>

                    <div class="dat202__detail-label">{{ t('DAT202_27') }}</div>
                    <div class="dat202__detail-value">{{ selectedFormula.unit }}</div>

                    <div class="dat202__detail-label">{{ t('DAT202_13') }}</div>
                    <div class="dat202__detail-value dat202__mono">{{ selectedFormula.sourceFile }}</div>

                    <div class="dat202__detail-label">{{ t('DAT202_14') }}</div>
                    <div class="dat202__detail-value">{{ selectedFormula.sourceSheet }}</div>

                    <div class="dat202__detail-label">{{ t('DAT202_15') }}</div>
                    <div class="dat202__detail-value dat202__mono">{{ selectedFormula.sourceCell }}</div>

                    <div class="dat202__detail-label">{{ t('DAT202_21') }}</div>
                    <div class="dat202__detail-value">
                        <code v-for="i in selectedFormula.inputs" :key="i"
                            style="margin-right: 6px; background:var(--color-gray-100); padding: 2px 6px; border-radius: 4px;">
                            {{ i }}
                        </code>
                    </div>

                    <div class="dat202__detail-label">{{ t('DAT202_24') }}</div>
                    <div class="dat202__detail-value">{{ selectedFormula.applicabilityConditions }}</div>

                    <div class="dat202__detail-label">{{ t('DAT202_25') }}</div>
                    <div class="dat202__detail-value">{{ selectedFormula.missingDataHandling }}</div>

                    <div class="dat202__detail-label">{{ t('DAT202_26') }}</div>
                    <div class="dat202__detail-value">{{ selectedFormula.expectedOutput }}</div>

                    <div class="dat202__detail-label">{{ t('DAT202_16') }}</div>
                    <div class="dat202__detail-value">
                        <span :class="['dat202__badge', badgeClass(selectedFormula.verificationStatus)]">
                            {{ selectedFormula.verificationStatus }}
                        </span>
                    </div>

                    <div class="dat202__detail-label">{{ t('DAT202_23') }}</div>
                    <div class="dat202__detail-value">
                        <code v-if="relatedMetric" style="background:var(--color-gray-100); padding: 2px 6px; border-radius: 4px;">
                            {{ relatedMetric.metricId }} — {{ relatedMetric.canonicalName }}
                        </code>
                        <span v-else>—</span>
                    </div>
                </div>

                <div v-if="relatedFormulas.length > 0" class="dat202__relation">
                    <h4>Related formulas</h4>
                    <ul>
                        <li v-for="rf in relatedFormulas" :key="rf.formulaId" @click="openDetail(rf.formulaId)">
                            {{ rf.formulaId }} ({{ categoryOf(rf.formulaId) }})
                        </li>
                    </ul>
                </div>
            </aside>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {computed} from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    allFormulas,
    availableCategories,
    availableWorkbooks,
    badgeClass,
    categoryOf,
    clearFilters,
    closeDetail,
    exportCsv,
    filteredFormulas,
    openDetail,
    relatedFormulas,
    relatedMetric,
    searchText,
    selectedCategory,
    selectedFormula,
    selectedFormulaId,
    selectedWorkbook,
    t,
} from './dat202.vm'

import './dat202.style.css'

const hasActiveFilter = computed(() => {
    return Boolean(
        searchText.value ||
        selectedCategory.value ||
        selectedWorkbook.value
    )
})

function onExportCsv(): void {
    const csv = exportCsv()
    const blob = new Blob([csv], {type: 'text/csv;charset=utf-8;'})
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `fkb-formulas-${new Date().toISOString().slice(0, 10)}.csv`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
}
</script>
