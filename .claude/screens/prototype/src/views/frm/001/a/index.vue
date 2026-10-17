<template>
    <screen-template :title="t('FRM001_1')" screen-id="FRM001A">
        <template #actions>
            <button class="btn btn--outline" @click="refreshData">{{ t('FRM001_24') }}</button>
        </template>

        <div class="frm001">
            <!-- Z-CMD: Top command bar -->
            <header class="z-cmd">
                <button class="btn btn--outline" @click="() => {}">{{ t('FRM001_16') }}</button>
                <button class="btn btn--danger" @click="selectedFormula && deprecateFormula(selectedFormula)"
                        :disabled="!selectedFormula">{{ t('FRM001_17') }}</button>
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
                        <option value="ACTIVE">Hoạt động</option>
                        <option value="DRAFT">Nháp</option>
                        <option value="DEPRECATED">Đóng băng</option>
                    </select>
                </div>
            </div>

            <!-- Loading / Empty / Error states -->
            <div v-if="screenState === 'LOADING'" class="state-loading">
                {{ t('FRM001_24') }}
            </div>
            <div v-else-if="screenState === 'EMPTY'" class="state-empty">
                {{ t('FRM001_22') }}
            </div>
            <div v-else-if="screenState === 'ERROR'" class="state-error">
                <div class="error-banner">{{ errorMessage || t('FRM001_14') }}</div>
                <button class="btn btn--outline" @click="refreshData">Thử lại</button>
            </div>

            <!-- Z-WORK: Grid + Detail panel -->
            <div v-if="screenState === 'LOADED' || screenState === 'SELECTED' || screenState === 'EVALUATING' || screenState === 'GRAPH_LOAD' || screenState === 'DEPRECATING'" class="z-work">
                <!-- Catalog grid -->
                <div class="catalog-grid">
                    <table class="grid-table">
                        <thead>
                        <tr>
                            <th>{{ t('FRM001_9') }}</th>
                            <th>{{ t('FRM001_10') }}</th>
                            <th>{{ t('FRM001_11') }}</th>
                            <th>{{ t('FRM001_12') }}</th>
                            <th>{{ t('FRM001_13') }}</th>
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
                            <td class="cell-actions">
                                <button class="btn btn--outline btn--sm" @click.stop="selectFormula(formula)">
                                    {{ t('FRM001_14') }}
                                </button>
                                <button class="btn btn--primary btn--sm" @click.stop="evaluateFormula(formula)"
                                        :disabled="formula.trangThai === 'DEPRECATED' || evaluatingFormulaId === formula.id">
                                    {{ evaluatingFormulaId === formula.id ? t('FRM001_25') : t('FRM001_15') }}
                                </button>
                            </td>
                        </tr>
                        </tbody>
                    </table>
                </div>

                <!-- Detail panel (inline, expands on row select) -->
                <div v-if="selectedFormula" class="detail-panel">
                    <div class="detail-header">
                        <h3 class="detail-title">
                            {{ selectedFormula.maCongThuc }} · {{ selectedFormula.tenCongThuc }}
                        </h3>
                        <button class="btn btn--outline btn--sm" @click="closeDetail">Đóng</button>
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
                                <li v-for="(input, idx) in selectedFormula.bienSo" :key="idx">{{ input }}</li>
                            </ul>
                        </div>
                        <div class="detail-section">
                            <div class="detail-section__label">{{ t('FRM001_21') }}</div>
                            <div class="detail-example">{{ selectedFormula.viDuSo || '—' }}</div>
                        </div>
                        <div class="detail-section">
                            <div class="detail-section__label">Phụ thuộc</div>
                            <div class="detail-deps">
                                <span v-for="(dep, idx) in selectedFormula.bienSo" :key="idx" class="dep-chip">{{ dep }}</span>
                            </div>
                        </div>
                    </div>
                    <div class="detail-cmd">
                        <button class="btn btn--primary" @click="evaluateFormula(selectedFormula)"
                                :disabled="selectedFormula.trangThai === 'DEPRECATED' || evaluatingFormulaId === selectedFormula.id">
                            {{ evaluatingFormulaId === selectedFormula.id ? t('FRM001_25') : t('FRM001_15') }}
                        </button>
                        <button class="btn btn--outline" @click="viewDependencyGraph(selectedFormula)">Xem lộ trình</button>
                        <button class="btn btn--outline" @click="cloneFormula(selectedFormula)">Nhân bản → FRM-002</button>
                        <button class="btn btn--danger" @click="deprecateFormula(selectedFormula)"
                                :disabled="selectedFormula.trangThai === 'DEPRECATED'">{{ t('FRM001_17') }}</button>
                    </div>
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    closeDetail,
    deprecateFormula,
    evaluateFormula,
    filteredFormulas,
    formatStatusBadgeClass,
    formatStatusLabel,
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
    cloneFormula,
    evaluatingFormulaId,
    errorMessage,
} from './frm001.vm'
import {onMounted} from 'vue'

onMounted(() => {
    loadData()
})
</script>

<style scoped src="./frm001.style.css"></style>