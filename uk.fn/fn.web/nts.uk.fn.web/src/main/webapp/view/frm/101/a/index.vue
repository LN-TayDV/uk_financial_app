<script lang="ts" setup>
/**
 * FRM 101 — A: Quản lý Biến Hệ thống
 * Template only — mọi logic/binding nằm ở `./frm101.a.vm.ts`.
 */

import {onMounted, onUnmounted} from 'vue';

import {t} from './frm101.a.vm';

const vm = getModel('FRM101_A');

function handleBack() {
    vm.showToast(t('FRM101_34'), false);
}

function handleCreateNew() {
    void vm.startEdit(null);
}

function handleEdit(variable: any) {
    void vm.startEdit(variable);
}

function handleView(variableId: string) {
    void vm.selectVariable(variableId);
}

function handleDelete(variableId: string) {
    if (confirm(t('FRM101_5') + '?')) {
        void vm.deleteVariable(variableId);
    }
}

function handleSave() {
    const v = vm.editingVariable;
    if (v) {
        void vm.saveVariable(v);
    }
}

function handleCancel() {
    vm.cancelEdit();
}

function handleToggleEditable() {
    vm.toggleEditable();
}

function handleSearch(e: Event) {
    const input = e.target as HTMLInputElement;
    vm.setSearch(input.value);
}

function handleTypeChange(type: string) {
    vm.setTypeFilter(type as any);
}

function handleScopeChange(scope: string) {
    vm.setScopeFilter(scope as any);
}

function handleClearFilters() {
    vm.clearFilters();
}

function handleRetry() {
    void vm.retry();
}

function onKeyDown(e: KeyboardEvent) {
    if (e.key === 'Escape') {
        vm.cancelEdit();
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
    <app-page-layout :max-width="1400" align="center" class="frm101-a-page">
        <div class="frm101-container">
            <!-- Header -->
            <header class="screen-header">
                <div class="screen-header__left">
                    <nts-button
                        :text="t('FRM101_34')"
                        variant="transparent"
                        size="small"
                        type="button"
                        @click="handleBack"
                    />
                    <h1 class="screen-title">{{ t('FRM101_1') }}</h1>
                    <p class="screen-subtitle">Quản lý biến hệ thống, giá trị mặc định cho công thức và báo cáo</p>
                </div>
                <div class="screen-header__right">
                    <nts-button
                        :text="t('FRM101_2')"
                        variant="primary"
                        size="small"
                        type="button"
                        @click="handleCreateNew"
                    />
                </div>
            </header>

            <!-- Z-SUB: Search + Filter -->
            <section class="z-sub frm101-sub" role="region" aria-label="Bộ lọc biến hệ thống">
                <div class="frm101-search-filter">
                    <nts-input
                        :placeholder="t('FRM101_14')"
                        @input="handleSearch"
                    />
                    <nts-select
                        :value="vm.query.loaiBien || ''"
                        @change="handleTypeChange"
                    >
                        <option value="">{{ t('FRM101_8') }}</option>
                        <option value="STRING">{{ t('FRM101_28') }}</option>
                        <option value="NUMBER">{{ t('FRM101_29') }}</option>
                        <option value="BOOLEAN">{{ t('FRM101_30') }}</option>
                        <option value="DATE">{{ t('FRM101_31') }}</option>
                        <option value="DECIMAL">{{ t('FRM101_32') }}</option>
                    </nts-select>
                    <nts-select
                        :value="vm.query.phamVi || ''"
                        @change="handleScopeChange"
                    >
                        <option value="">{{ t('FRM101_9') }}</option>
                        <option value="GLOBAL">{{ t('FRM101_24') }}</option>
                        <option value="FORMULA">{{ t('FRM101_25') }}</option>
                        <option value="REPORT">{{ t('FRM101_26') }}</option>
                        <option value="USER">{{ t('FRM101_27') }}</option>
                    </nts-select>
                    <nts-button
                        :text="t('FRM001_2')"
                        variant="transparent"
                        size="small"
                        type="button"
                        @click="handleClearFilters"
                    />
                </div>
            </section>

            <!-- Z-WORK: Variable Table -->
            <section class="z-work frm101-work" role="region" aria-label="Danh sách biến hệ thống">

                <!-- LOADING -->
                <div
                    v-if="vm.screenState === 'LOADING'"
                    class="frm101-state frm101-state--loading"
                    role="status"
                    aria-live="polite"
                >
                    <div class="frm101-state__title">{{ t('FRM101_18') }}</div>
                </div>

                <!-- ERROR -->
                <div
                    v-else-if="vm.screenState === 'ERROR'"
                    class="frm101-state frm101-state--error"
                    role="alert"
                    aria-live="assertive"
                >
                    <div class="frm101-state__title">{{ t('FRM101_17') }}</div>
                    <div class="frm101-state__message">{{ vm.errorMessage }}</div>
                    <div class="frm101-state__actions">
                        <nts-button
                            :text="t('FRM101_33')"
                            variant="primary"
                            type="button"
                            @click="handleRetry"
                        />
                    </div>
                </div>

                <!-- EMPTY -->
                <div
                    v-else-if="vm.screenState === 'EMPTY'"
                    class="frm101-state frm101-state--empty"
                    role="status"
                    aria-live="polite"
                >
                    <div class="frm101-state__title">{{ t('FRM101_17') }}</div>
                </div>

                <!-- EDITING -->
                <div
                    v-else-if="vm.isEditing && vm.editingVariable"
                    class="frm101-editor-wrap"
                >
                    <div class="frm101-editor">
                        <div class="frm101-editor__header">
                            <h2>{{ vm.isNew ? t('FRM101_2') : t('FRM101_7') }}</h2>
                            <div class="frm101-editor__actions">
                                <nts-button
                                    :text="t('FRM101_4')"
                                    variant="transparent"
                                    size="small"
                                    type="button"
                                    @click="handleCancel"
                                />
                                <nts-button
                                    :text="t('FRM101_3')"
                                    variant="primary"
                                    type="button"
                                    :disabled="!vm.editingVariable.maBien || !vm.editingVariable.tenBien"
                                    @click="handleSave"
                                />
                            </div>
                        </div>

                        <div class="frm101-editor__body">
                            <div class="frm101-field">
                                <label class="frm101-field__label">{{ t('FRM101_6') }}</label>
                                <nts-input
                                    :value="vm.editingVariable.maBien"
                                    @input="(e: Event) => vm.updateEditingField('maBien', (e.target as HTMLInputElement).value)"
                                />
                            </div>

                            <div class="frm101-field">
                                <label class="frm101-field__label">{{ t('FRM101_7') }}</label>
                                <nts-input
                                    :value="vm.editingVariable.tenBien"
                                    @input="(e: Event) => vm.updateEditingField('tenBien', (e.target as HTMLInputElement).value)"
                                />
                            </div>

                            <div class="frm101-field-row">
                                <div class="frm101-field">
                                    <label class="frm101-field__label">{{ t('FRM101_8') }}</label>
                                    <nts-select
                                        :value="vm.editingVariable.loaiBien"
                                        @change="(v: unknown) => vm.updateEditingField('loaiBien', (v as string))"
                                    >
                                        <option value="STRING">{{ t('FRM101_28') }}</option>
                                        <option value="NUMBER">{{ t('FRM101_29') }}</option>
                                        <option value="BOOLEAN">{{ t('FRM101_30') }}</option>
                                        <option value="DATE">{{ t('FRM101_31') }}</option>
                                        <option value="DECIMAL">{{ t('FRM101_32') }}</option>
                                    </nts-select>
                                </div>

                                <div class="frm101-field">
                                    <label class="frm101-field__label">{{ t('FRM101_9') }}</label>
                                    <nts-select
                                        :value="vm.editingVariable.phamVi"
                                        @change="(v: unknown) => vm.updateEditingField('phamVi', (v as string))"
                                    >
                                        <option value="GLOBAL">{{ t('FRM101_24') }}</option>
                                        <option value="FORMULA">{{ t('FRM101_25') }}</option>
                                        <option value="REPORT">{{ t('FRM101_26') }}</option>
                                        <option value="USER">{{ t('FRM101_27') }}</option>
                                    </nts-select>
                                </div>
                            </div>

                            <div class="frm101-field">
                                <label class="frm101-field__label">{{ t('FRM101_10') }}</label>
                                <nts-input
                                    :value="vm.editingVariable.giaTri"
                                    @input="(e: Event) => vm.updateEditingField('giaTri', (e.target as HTMLInputElement).value)"
                                />
                            </div>

                            <div class="frm101-field">
                                <label class="frm101-field__label">{{ t('FRM101_11') }}</label>
                                <nts-input
                                    :value="vm.editingVariable.moTa"
                                    @input="(e: Event) => vm.updateEditingField('moTa', (e.target as HTMLInputElement).value)"
                                />
                            </div>

                            <div class="frm101-field">
                                <label class="frm101-field__label">{{ t('FRM101_12') }}</label>
                                <nts-input
                                    :value="vm.editingVariable.phienBan"
                                    @input="(e: Event) => vm.updateEditingField('phienBan', (e.target as HTMLInputElement).value)"
                                />
                            </div>

                            <div class="frm101-field frm101-field--toggle">
                                <label class="frm101-field__label">{{ t('FRM101_13') }}</label>
                                <nts-checkbox
                                    :checked="vm.editingVariable.coTheSua"
                                    @change="(checked: unknown) => {
                                        vm.toggleEditable();
                                    }"
                                />
                                <span class="frm101-field--toggle-label">
                                    {{ vm.getEditableLabel(vm.editingVariable.coTheSua) }}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- LOADED: Variable Table -->
                <div v-else class="frm101-content-wrap">
                    <div class="frm101-table-wrap">
                        <table class="frm101-data-table" role="grid">
                            <thead>
                                <tr>
                                    <th scope="col">{{ t('FRM101_6') }}</th>
                                    <th scope="col">{{ t('FRM101_7') }}</th>
                                    <th scope="col">{{ t('FRM101_8') }}</th>
                                    <th scope="col">{{ t('FRM101_9') }}</th>
                                    <th scope="col">{{ t('FRM101_10') }}</th>
                                    <th scope="col">{{ t('FRM101_12') }}</th>
                                    <th scope="col">{{ t('FRM101_13') }}</th>
                                    <th scope="col"></th>
                                    <th scope="col"></th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr
                                    v-for="variable in vm.variables"
                                    :key="variable.id"
                                >
                                    <td>{{ variable.maBien }}</td>
                                    <td>{{ variable.tenBien }}</td>
                                    <td>{{ vm.getTypeLabel(variable.loaiBien) }}</td>
                                    <td>{{ vm.getScopeLabel(variable.phamVi) }}</td>
                                    <td>{{ variable.giaTri }}</td>
                                    <td>{{ variable.phienBan }}</td>
                                    <td>{{ vm.getEditableLabel(variable.coTheSua) }}</td>
                                    <td class="frm101-cell-actions">
                                        <nts-button
                                            :text="t('FRM101_35')"
                                            variant="transparent"
                                            size="small"
                                            type="button"
                                            @click.stop="handleView(variable.id)"
                                        />
                                    </td>
                                    <td class="frm101-cell-actions">
                                        <nts-button
                                            :text="t('FRM001_16')"
                                            variant="transparent"
                                            size="small"
                                            type="button"
                                            @click.stop="handleEdit(variable)"
                                        />
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <!-- Delete action inline for selected -->
                    <div
                        v-if="vm.isVariableSelected && vm.selectedVariable"
                        class="frm101-delete-bar"
                    >
                        <nts-button
                            :text="t('FRM101_5') + ' ' + vm.selectedVariable.maBien"
                            variant="danger"
                            size="small"
                            type="button"
                            @click="handleDelete(vm.selectedVariable.id)"
                        />
                    </div>
                </div>
            </section>

            <!-- Toast Region -->
            <div aria-live="polite" class="frm101-toast-region" role="status">
                <div
                    v-for="toast in vm.toastList"
                    :key="toast.id"
                    :class="{'frm101-toast--error': toast.isError}"
                    class="frm101-toast"
                >
                    {{ toast.message }}
                </div>
            </div>
        </div>
    </app-page-layout>
</template>

<style scoped src="./frm101.a.style.css"></style>
