<template>
    <screen-template :title="t('FRM001_1')" screen-id="FRM001A">
        <template #actions>
            <button class="btn btn--outline" @click="refreshData">{{ t('FRM001_18') }}</button>
        </template>

        <div class="frm001">
            <!-- Z-CMD: Top command bar -->
            <header class="z-cmd">
                <button class="btn btn--outline" :disabled="!selectedFormula" @click="onClone">
                    {{ t('FRM001_16') }}
                </button>
                <button class="btn btn--danger" :disabled="!selectedFormula" @click="onDeprecate">
                    {{ t('FRM001_17') }}
                </button>
            </header>

            <!-- Z-SUB: Tabs + filter bar -->
            <div class="z-sub">
                <div class="tab-strip">
                    <button
                        v-for="tab in TABS"
                        :key="tab.id"
                        :class="{ 'tab--active': selectedGroup === tab.id }"
                        class="tab"
                        @click="selectedGroup = tab.id"
                    >{{ t(tab.labelKey) }}</button>
                </div>
                <div class="filter-bar">
                    <input v-model="searchQuery" :placeholder="t('FRM001_7')" class="search-input" type="text"/>
                    <select v-model="selectedStatus" class="filter-select">
                        <option value="ALL">{{ t('FRM001_8') }}: {{ t('FRM001_2') }}</option>
                        <option value="ACTIVE">{{ t('FRM001_26') }}</option>
                        <option value="DRAFT">{{ t('FRM001_27') }}</option>
                        <option value="DEPRECATED">{{ t('FRM001_28') }}</option>
                    </select>
                </div>
            </div>

            <!-- Loading / Empty / Error states -->
            <div v-if="screenState === 'LOADING'" class="state-loading">{{ t('FRM001_24') }}</div>
            <div v-else-if="screenState === 'EMPTY'" class="state-empty">{{ t('FRM001_22') }}</div>
            <div v-else-if="screenState === 'ERROR'" class="state-error">
                <div class="error-banner">{{ errorMessage || t('FRM001_23') }}</div>
                <button class="btn btn--outline" @click="refreshData">{{ t('FRM001_31') }}</button>
            </div>

            <!-- Z-WORK: Grid + Detail panel -->
            <div
                v-if="['LOADED', 'SELECTED', 'EVALUATING', 'GRAPH_LOAD', 'DEPRECATING'].includes(screenState)"
                class="z-work"
            >
                <div class="catalog-grid">
                    <table class="grid-table">
                        <thead>
                        <tr>
                            <th>{{ t('FRM001_9') }}</th>
                            <th>{{ t('FRM001_10') }}</th>
                            <th>{{ t('FRM001_11') }}</th>
                            <th>{{ t('FRM001_12') }}</th>
                            <th>{{ t('FRM001_13') }}</th>
                            <th>{{ t('FRM001_32') }}</th>
                            <th class="col-actions">{{ t('FRM001_14') }} / {{ t('FRM001_15') }}</th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr v-for="formula in filteredFormulas" :key="formula.id"
                            :class="{ 'row--selected': selectedFormula?.id === formula.id,
                                      'row--deprecated': formula.trangThai === 'DEPRECATED' }"
                            @click="selectFormula(formula)">
                            <td class="cell-code">{{ formula.maCongThuc }}</td>
                            <td>{{ formula.tenCongThuc }}</td>
                            <td>{{ formula.theLoai }}</td>
                            <td><span :class="formatStatusBadgeClass(formula.trangThai)" class="badge">
                                {{ formatStatusLabel(formula.trangThai) }}
                            </span></td>
                            <td class="cell-mono">{{ formula.phienBan }}</td>
                            <td>
                                <span class="badge" :class="'badge--' + formula.provenance.toLowerCase()">
                                    {{ formatProvenanceLabel(formula.provenance) }}
                                </span>
                            </td>
                            <td class="cell-actions">
                                <button class="btn btn--outline btn--sm" @click.stop="selectFormula(formula)">
                                    {{ t('FRM001_14') }}
                                </button>
                                <button class="btn btn--primary btn--sm" @click.stop="onEvaluate(formula)"
                                        :disabled="formula.trangThai === 'DEPRECATED' || evaluatingFormulaId === formula.id">
                                    {{ evaluatingFormulaId === formula.id ? t('FRM001_25') : t('FRM001_15') }}
                                </button>
                            </td>
                        </tr>
                        </tbody>
                    </table>
                </div>

                <!-- Detail panel -->
                <div v-if="selectedFormula" class="detail-panel">
                    <div class="detail-header">
                        <h3 class="detail-title">
                            {{ selectedFormula.maCongThuc }} · {{ selectedFormula.tenCongThuc }}
                        </h3>
                        <button class="btn btn--outline btn--sm" @click="closeDetail">{{ t('FRM001_29') }}</button>
                    </div>
                    <div class="detail-body">
                        <div class="detail-section">
                            <div class="detail-section__label">{{ t('FRM001_18') }}</div>
                            <div class="detail-expression">{{ selectedFormula.bieuThuc }}</div>
                        </div>
                        <div class="detail-section">
                            <div class="detail-section__label">{{ t('FRM001_19') }}</div>
                            <div class="detail-text">{{ selectedFormula.moTa }}</div>
                        </div>
                        <div class="detail-section">
                            <div class="detail-section__label">{{ t('FRM001_20') }}</div>
                            <ul class="detail-list">
                                <li v-for="(input, idx) in selectedFormula.bienSo" :key="idx">
                                    {{ formatVariableLabel(input) }}
                                </li>
                            </ul>
                        </div>
                        <div class="detail-section">
                            <div class="detail-section__label">{{ t('FRM001_21') }}</div>
                            <div class="detail-example">{{ selectedFormula.viDuSo || '—' }}</div>
                        </div>
                        <div class="detail-section">
                            <div class="detail-section__label">{{ t('FRM001_30') }}</div>
                            <div class="detail-deps">
                                <span v-for="(dep, idx) in dependencyGraph" :key="idx" class="dep-chip">
                                    {{ dep.variable }}
                                </span>
                            </div>
                        </div>
                        <div class="detail-section">
                            <div class="detail-section__label">{{ t('FRM001_32') }}</div>
                            <div class="detail-text">
                                <span class="badge" :class="'badge--' + selectedFormula.provenance.toLowerCase()">
                                    {{ formatProvenanceLabel(selectedFormula.provenance) }}
                                </span>
                                <p v-if="selectedFormula.provenanceNote" class="detail-note">
                                    {{ selectedFormula.provenanceNote }}
                                </p>
                                <p v-if="selectedFormula.damodaranRef" class="detail-note">
                                    {{ selectedFormula.damodaranRef }}
                                </p>
                            </div>
                        </div>
                        <div v-if="evaluateResult !== null || evaluateErrors.length" class="detail-section">
                            <div class="detail-section__label">{{ t('FRM001_33') }}</div>
                            <div v-if="evaluateResult !== null" class="detail-expression">
                                {{ formatFormulaValue(evaluateResult, selectedFormula) }}
                            </div>
                            <ul v-if="evaluateErrors.length" class="detail-errors">
                                <li v-for="(err, i) in evaluateErrors" :key="i">{{ err }}</li>
                            </ul>
                        </div>
                    </div>
                    <div class="detail-cmd">
                        <button class="btn btn--primary" @click="onEvaluate(selectedFormula)"
                                :disabled="selectedFormula.trangThai === 'DEPRECATED' || evaluatingFormulaId === selectedFormula.id">
                            {{ evaluatingFormulaId === selectedFormula.id ? t('FRM001_25') : t('FRM001_15') }}
                        </button>
                        <button class="btn btn--outline" @click="onViewGraph(selectedFormula)">{{ t('FRM001_6') }}</button>
                        <button class="btn btn--outline" @click="onClone">{{ t('FRM001_16') }}</button>
                        <button class="btn btn--danger" @click="onDeprecate"
                                :disabled="selectedFormula.trangThai === 'DEPRECATED'">{{ t('FRM001_17') }}</button>
                    </div>
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {onMounted} from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {useNavigation} from '@/composables/useNavigation'
import {
    closeDetail,
    deprecateFormula,
    dependencyGraph,
    errorMessage,
    evaluateErrors,
    evaluateFormula,
    evaluateResult,
    evaluatingFormulaId,
    filteredFormulas,
    formatFormulaValue,
    formatProvenanceLabel,
    formatStatusBadgeClass,
    formatStatusLabel,
    formatVariableLabel,
    loadData,
    refreshData,
    selectFormula,
    selectedFormula,
    selectedGroup,
    searchQuery,
    selectedStatus,
    screenState,
    TABS,
    t,
    viewDependencyGraph,
} from './frm001.vm'

const {navigateTo} = useNavigation()

onMounted(() => {
    loadData()
})

function onEvaluate(formula: NonNullable<typeof selectedFormula.value>) {
    evaluateFormula(formula)
}

function onViewGraph(formula: NonNullable<typeof selectedFormula.value>) {
    viewDependencyGraph(formula)
}

/**
 * Clone → điều hướng tới FRM-002 theo context contract.
 * Bản sao được tạo ở FRM-002 (mode=clone) nên công thức nguồn không bị đổi.
 */
function onClone() {
    if (!selectedFormula.value) return
    navigateTo(`/view/frm/002/a?formulaId=${encodeURIComponent(selectedFormula.value.id)}&mode=clone`)
}

function onDeprecate() {
    if (!selectedFormula.value) return
    deprecateFormula(selectedFormula.value)
}
</script>

<style scoped src="./frm001.style.css"></style>
