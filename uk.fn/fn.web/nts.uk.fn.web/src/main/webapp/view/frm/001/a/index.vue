<script lang="ts" setup>
/**
 * FRM 001 — A: Thư viện Công thức
 * Template only — mọi logic/binding nằm ở `./frm001.a.vm.ts`.
 */

import {onMounted, onUnmounted} from 'vue';

import {t} from './frm001.a.vm';

const vm = getModel('FRM001_A');

function handleBack() {
    // Navigate back to 06-phan-he-cong-thuc
    vm.showToast(t('FRM001_1'), false);
}

function handleClone() {
    const f = vm.selectedFormula;
    if (f) {
        vm.showToast(t('FRM001_16') + ' ' + f.tenCongThuc, false);
    }
}

function handleDeprecate() {
    const f = vm.selectedFormula;
    if (f) {
        void vm.deprecateFormula(f.maCongThuc);
    }
}

function handleSearch(e: Event) {
    const input = e.target as HTMLInputElement;
    vm.setSearch(input.value);
}

function handleStatusChange(status: string) {
    vm.setStatusFilter(status as any);
}

function handleGroupChange(group: string) {
    vm.setGroupFilter(group as any);
}

function handleViewDetail(formulaId: string) {
    void vm.selectFormula(formulaId);
}

function handleEvaluate() {
    const f = vm.selectedFormula;
    if (f) {
        void vm.evaluateFormula(f.id);
    }
}

function handleDependency() {
    const f = vm.selectedFormula;
    if (f) {
        void vm.loadDependencyGraph(f.id);
    }
}

function handleCloseDetail() {
    vm.clearSelection();
}

function handleRetry() {
    void vm.retry();
}

function onKeyDown(e: KeyboardEvent) {
    if (e.key === 'Escape') {
        vm.clearSelection();
    }
}

onMounted(() => {
    document.addEventListener('keydown', onKeyDown);
});

onUnmounted(() => {
    document.removeEventListener('keydown', onKeyDown);
});
</script>

<template>
    <app-page-layout :max-width="1400" align="center" class="frm001-a-page">
        <div class="frm001-container">
            <!-- Header -->
            <header class="screen-header">
                <div class="screen-header__left">
                    <nts-button
                        :text="t('FRM001_29')"
                        variant="transparent"
                        size="small"
                        type="button"
                        @click="handleBack"
                    />
                    <h1 class="screen-title">{{ t('FRM001_1') }}</h1>
                    <p class="screen-subtitle">510+ công thức theo nhóm Ross · DuPont · WACC · Beta</p>
                </div>
                <div class="screen-header__right">
                    <nts-button
                        :text="t('FRM001_16')"
                        variant="transparent"
                        size="small"
                        type="button"
                        :disabled="!vm.isFormulaSelected"
                        @click="handleClone"
                    />
                    <nts-button
                        :text="t('FRM001_17')"
                        variant="danger"
                        size="small"
                        type="button"
                        :disabled="!vm.isFormulaSelected"
                        @click="handleDeprecate"
                    />
                </div>
            </header>

            <!-- Z-SUB: Tabs + Search + Filter -->
            <section class="z-sub frm001-sub" role="region" aria-label="Bộ lọc thư viện công thức">
                <div class="frm001-tab-group">
                    <nts-button
                        :text="t('FRM001_2')"
                        variant="transparent"
                        size="small"
                        type="button"
                        :class="{'frm001-tab--active': vm.query.group === undefined}"
                        @click="handleGroupChange('')"
                    />
                    <nts-button
                        :text="t('FRM001_3')"
                        variant="transparent"
                        size="small"
                        type="button"
                        :class="{'frm001-tab--active': vm.query.group === 'RATIO'}"
                        @click="handleGroupChange('RATIO')"
                    />
                    <nts-button
                        :text="t('FRM001_4')"
                        variant="transparent"
                        size="small"
                        type="button"
                        :class="{'frm001-tab--active': vm.query.group === 'LEVERAGE'}"
                        @click="handleGroupChange('LEVERAGE')"
                    />
                    <nts-button
                        :text="t('FRM001_5')"
                        variant="transparent"
                        size="small"
                        type="button"
                        :class="{'frm001-tab--active': vm.query.group === 'GROWTH'}"
                        @click="handleGroupChange('GROWTH')"
                    />
                    <nts-button
                        :text="t('FRM001_6')"
                        variant="transparent"
                        size="small"
                        type="button"
                        :class="{'frm001-tab--active': vm.query.group === 'CASH_FLOW'}"
                        @click="handleGroupChange('CASH_FLOW')"
                    />
                </div>
                <div class="frm001-search-filter">
                    <nts-input
                        :placeholder="t('FRM001_7')"
                        @input="handleSearch"
                    />
                    <nts-select
                        :value="vm.query.status || 'ACTIVE'"
                        @change="handleStatusChange"
                    >
                        <option value="ACTIVE">{{ t('FRM001_26') }}</option>
                        <option value="DRAFT">{{ t('FRM001_27') }}</option>
                        <option value="DEPRECATED">{{ t('FRM001_28') }}</option>
                    </nts-select>
                </div>
            </section>

            <!-- Z-WORK: Catalog Grid + Detail Panel -->
            <section class="z-work frm001-work" role="region" aria-label="Thư viện công thức">

                <!-- LOADING -->
                <div
                    v-if="vm.screenState === 'LOADING'"
                    class="frm001-state frm001-state--loading"
                    role="status"
                    aria-live="polite"
                >
                    <div class="frm001-state__title">{{ t('FRM001_24') }}</div>
                </div>

                <!-- ERROR -->
                <div
                    v-else-if="vm.screenState === 'ERROR'"
                    class="frm001-state frm001-state--error"
                    role="alert"
                    aria-live="assertive"
                >
                    <div class="frm001-state__title">{{ t('FRM001_22') }}</div>
                    <div class="frm001-state__message">{{ vm.errorMessage }}</div>
                    <div class="frm001-state__actions">
                        <nts-button
                            :text="t('FRM001_31')"
                            variant="primary"
                            type="button"
                            @click="handleRetry"
                        />
                    </div>
                </div>

                <!-- EMPTY -->
                <div
                    v-else-if="vm.screenState === 'EMPTY'"
                    class="frm001-state frm001-state--empty"
                    role="status"
                    aria-live="polite"
                >
                    <div class="frm001-state__title">{{ t('FRM001_22') }}</div>
                </div>

                <!-- LOADED: Catalog Grid -->
                <div v-else class="frm001-content-wrap">
                    <div class="frm001-catalog-grid">
                        <table class="frm001-data-table" role="grid">
                            <thead>
                                <tr>
                                    <th scope="col">{{ t('FRM001_9') }}</th>
                                    <th scope="col">{{ t('FRM001_10') }}</th>
                                    <th scope="col">{{ t('FRM001_11') }}</th>
                                    <th scope="col">{{ t('FRM001_12') }}</th>
                                    <th scope="col">{{ t('FRM001_13') }}</th>
                                    <th scope="col"></th>
                                    <th scope="col"></th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr
                                    v-for="formula in vm.formulas"
                                    :key="formula.id"
                                    @click="handleViewDetail(formula.id)"
                                >
                                    <td>{{ formula.maCongThuc }}</td>
                                    <td>{{ formula.tenCongThuc }}</td>
                                    <td>{{ vm.getTheLoaiLabel(formula.theLoai) }}</td>
                                    <td>
                                        <span
                                            :class="[
                                                'frm001-status-badge',
                                                'frm001-status--' + formula.trangThai.toLowerCase(),
                                            ]"
                                        >
                                            {{ vm.getStatusLabel(formula.trangThai) }}
                                        </span>
                                    </td>
                                    <td>{{ formula.phienBan }}</td>
                                    <td class="frm001-cell-actions">
                                        <nts-button
                                            :text="t('FRM001_14')"
                                            variant="transparent"
                                            size="small"
                                            type="button"
                                            @click.stop="handleViewDetail(formula.id)"
                                        />
                                    </td>
                                    <td class="frm001-cell-actions">
                                        <nts-button
                                            :text="t('FRM001_15')"
                                            variant="primary"
                                            size="small"
                                            type="button"
                                            @click.stop="handleEvaluate"
                                        />
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <!-- Detail Panel (expand on row select) -->
                    <div
                        v-if="vm.isFormulaSelected && vm.selectedFormula"
                        class="frm001-detail-panel"
                    >
                        <div class="frm001-detail-header">
                            <h2 class="frm001-detail__title">
                                {{ vm.selectedFormula.tenCongThuc }} ({{ vm.selectedFormula.maCongThuc }})
                            </h2>
                            <div class="frm001-detail__meta">
                                <span>{{ vm.selectedFormula.phienBan }}</span>
                                <span class="frm001-detail__divider">·</span>
                                <span>{{ vm.getTheLoaiLabel(vm.selectedFormula.theLoai) }}</span>
                                <span class="frm001-detail__divider">·</span>
                                <span>{{ vm.getStatusLabel(vm.selectedFormula.trangThai) }}</span>
                            </div>
                            <nts-button
                                :text="t('FRM001_29')"
                                variant="transparent"
                                size="small"
                                type="button"
                                @click="handleCloseDetail"
                            />
                        </div>

                        <div class="frm001-detail-body">
                            <div class="frm001-detail-section">
                                <h3 class="frm001-detail__section-title">{{ t('FRM001_18') }}</h3>
                                <div class="frm001-detail__expression">{{ vm.selectedFormula.bieuThuc }}</div>
                            </div>

                            <div class="frm001-detail-section">
                                <h3 class="frm001-detail__section-title">{{ t('FRM001_19') }}</h3>
                                <div class="frm001-detail__description">{{ vm.selectedFormula.moTa }}</div>
                            </div>

                            <div class="frm001-detail-section">
                                <h3 class="frm001-detail__section-title">{{ t('FRM001_20') }}</h3>
                                <ul class="frm001-detail__variables">
                                    <li
                                        v-for="variable in vm.selectedFormula.bienSo"
                                        :key="variable"
                                    >
                                        {{ variable }}
                                    </li>
                                </ul>
                            </div>

                            <div class="frm001-detail-section">
                                <h3 class="frm001-detail__section-title">{{ t('FRM001_21') }}</h3>
                                <div class="frm001-detail__example">{{ vm.selectedFormula.viDuSo || '—' }}</div>
                            </div>

                            <div class="frm001-detail-section">
                                <h3 class="frm001-detail__section-title">{{ t('FRM001_30') }}</h3>
                                <ul class="frm001-detail__dependencies">
                                    <li
                                        v-for="dep in vm.selectedFormula.dependencies"
                                        :key="dep.variable"
                                    >
                                        {{ dep.variable }}{{ dep.derivedFrom ? ' ← ' + dep.derivedFrom : '' }}
                                    </li>
                                </ul>
                            </div>
                        </div>

                        <div class="frm001-detail-actions">
                            <nts-button
                                :text="t('FRM001_15')"
                                variant="primary"
                                type="button"
                                @click="handleEvaluate"
                            />
                            <nts-button
                                :text="t('FRM001_30')"
                                variant="transparent"
                                type="button"
                                @click="handleDependency"
                            />
                        </div>
                    </div>
                </div>
            </section>

            <!-- Toast Region -->
            <div aria-live="polite" class="frm001-toast-region" role="status">
                <div
                    v-for="toast in vm.toastList"
                    :key="toast.id"
                    :class="{'frm001-toast--error': toast.isError}"
                    class="frm001-toast"
                >
                    {{ toast.message }}
                </div>
            </div>
        </div>
    </app-page-layout>
</template>

<style scoped src="./frm001.a.style.css"></style>