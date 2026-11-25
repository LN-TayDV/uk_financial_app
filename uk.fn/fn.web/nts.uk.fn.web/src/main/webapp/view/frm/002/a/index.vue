<script lang="ts" setup>
/**
 * FRM 002 — A: Trình chỉnh sửa Công thức
 * Template only — mọi logic/binding nằm ở `./frm002.a.vm.ts`.
 */

import {onMounted, onUnmounted, ref} from 'vue';

import {t} from './frm002.a.vm';

const vm = getModel('FRM002_A');
const variableText = ref('');

function handleBack() {
    vm.showToast(t('FRM002_29'), false);
}

function handleCreateNew() {
    void vm.startEdit(null);
}

function handleEdit(formula: any) {
    void vm.startEdit(formula);
}

function handleClone(formula: any) {
    void vm.cloneFormula(formula);
}

function handleDelete(formulaId: string) {
    if (confirm(t('FRM002_6') + '?')) {
        void vm.deleteFormula(formulaId);
    }
}

function handleSave() {
    const f = vm.editingFormula;
    if (f) {
        void vm.saveFormula(f);
    }
}

function handleCancel() {
    vm.cancelEdit();
}

function handleRetry() {
    void vm.retry();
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

function handleAddVariable(variable: string) {
    if (variable.trim()) {
        vm.addVariable(variable.trim());
    }
}

function handleRemoveVariable(variable: string) {
    vm.removeVariable(variable);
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
    <app-page-layout :max-width="1400" align="center" class="frm002-a-page">
        <div class="frm002-container">
            <!-- Header -->
            <header class="screen-header">
                <div class="screen-header__left">
                    <nts-button
                        :text="t('FRM002_29')"
                        variant="transparent"
                        size="small"
                        type="button"
                        @click="handleBack"
                    />
                    <h1 class="screen-title">{{ t('FRM002_1') }}</h1>
                    <p class="screen-subtitle">Nhập biểu thức công thức, biến đầu vào, xem trước kết quả</p>
                </div>
                <div class="screen-header__right">
                    <nts-button
                        :text="t('FRM002_2')"
                        variant="primary"
                        size="small"
                        type="button"
                        @click="handleCreateNew"
                    />
                </div>
            </header>

            <!-- Z-SUB: Tabs + Search + Filter -->
            <section class="z-sub frm002-sub" role="region" aria-label="Bộ lọc thư viện công thức">
                <div class="frm002-tab-group">
                    <nts-button
                        :text="t('FRM001_2')"
                        variant="transparent"
                        size="small"
                        type="button"
                        :class="{'frm002-tab--active': !vm.query.group}"
                        @click="handleGroupChange('')"
                    />
                    <nts-button
                        :text="t('FRM001_3')"
                        variant="transparent"
                        size="small"
                        type="button"
                        :class="{'frm002-tab--active': vm.query.group === 'RATIO'}"
                        @click="handleGroupChange('RATIO')"
                    />
                    <nts-button
                        :text="t('FRM001_4')"
                        variant="transparent"
                        size="small"
                        type="button"
                        :class="{'frm002-tab--active': vm.query.group === 'LEVERAGE'}"
                        @click="handleGroupChange('LEVERAGE')"
                    />
                    <nts-button
                        :text="t('FRM001_5')"
                        variant="transparent"
                        size="small"
                        type="button"
                        :class="{'frm002-tab--active': vm.query.group === 'GROWTH'}"
                        @click="handleGroupChange('GROWTH')"
                    />
                    <nts-button
                        :text="t('FRM001_6')"
                        variant="transparent"
                        size="small"
                        type="button"
                        :class="{'frm002-tab--active': vm.query.group === 'CASH_FLOW'}"
                        @click="handleGroupChange('CASH_FLOW')"
                    />
                </div>
                <div class="frm002-search-filter">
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

            <!-- Z-WORK: Editor Panel -->
            <section class="z-work frm002-work" role="region" aria-label="Trình chỉnh sửa công thức">

                <!-- LOADING -->
                <div
                    v-if="vm.screenState === 'LOADING'"
                    class="frm002-state frm002-state--loading"
                    role="status"
                    aria-live="polite"
                >
                    <div class="frm002-state__title">{{ t('FRM002_20') }}</div>
                </div>

                <!-- ERROR -->
                <div
                    v-else-if="vm.screenState === 'ERROR'"
                    class="frm002-state frm002-state--error"
                    role="alert"
                    aria-live="assertive"
                >
                    <div class="frm002-state__title">{{ t('FRM002_19') }}</div>
                    <div class="frm002-state__message">{{ vm.errorMessage }}</div>
                    <div class="frm002-state__actions">
                        <nts-button
                            :text="t('FRM002_28')"
                            variant="primary"
                            type="button"
                            @click="handleRetry"
                        />
                    </div>
                </div>

                <!-- EMPTY -->
                <div
                    v-else-if="vm.screenState === 'EMPTY'"
                    class="frm002-state frm002-state--empty"
                    role="status"
                    aria-live="polite"
                >
                    <div class="frm002-state__title">{{ t('FRM002_19') }}</div>
                </div>

                <!-- EDITING -->
                <div
                    v-else-if="vm.isEditing && vm.editingFormula"
                    class="frm002-editor-wrap"
                >
                    <div class="frm002-editor">
                        <div class="frm002-editor__header">
                            <h2>{{ vm.isNew ? t('FRM002_2') : t('FRM002_8') }}</h2>
                            <div class="frm002-editor__actions">
                                <nts-button
                                    :text="t('FRM002_4')"
                                    variant="transparent"
                                    size="small"
                                    type="button"
                                    @click="handleCancel"
                                />
                                <nts-button
                                    :text="t('FRM002_3')"
                                    variant="primary"
                                    type="button"
                                    :disabled="!vm.editingFormula.tenCongThuc || !vm.editingFormula.bieuThuc"
                                    @click="handleSave"
                                />
                            </div>
                        </div>

                        <div class="frm002-editor__body">
                            <div class="frm002-field">
                                <label class="frm002-field__label">{{ t('FRM002_7') }}</label>
                                <nts-input
                                    :value="vm.editingFormula.maCongThuc"
                                    @input="(e: Event) => vm.updateEditingField('maCongThuc', (e.target as HTMLInputElement).value)"
                                />
                            </div>

                            <div class="frm002-field">
                                <label class="frm002-field__label">{{ t('FRM002_8') }}</label>
                                <nts-input
                                    :value="vm.editingFormula.tenCongThuc"
                                    @input="(e: Event) => vm.updateEditingField('tenCongThuc', (e.target as HTMLInputElement).value)"
                                />
                            </div>

                            <div class="frm002-field-row">
                                <div class="frm002-field">
                                    <label class="frm002-field__label">{{ t('FRM002_9') }}</label>
                                    <nts-select
                                        :value="vm.editingFormula.theLoai"
                                        @change="(v: unknown) => vm.updateEditingField('theLoai', (v as string))"
                                    >
                                        <option value="RATIO">{{ t('FRM001_3') }}</option>
                                        <option value="GROWTH">{{ t('FRM001_5') }}</option>
                                        <option value="LEVERAGE">{{ t('FRM001_4') }}</option>
                                        <option value="CASH_FLOW">{{ t('FRM001_39') }}</option>
                                        <option value="CUSTOM">{{ t('FRM001_6') }}</option>
                                    </nts-select>
                                </div>

                                <div class="frm002-field">
                                    <label class="frm002-field__label">{{ t('FRM002_10') }}</label>
                                    <nts-select
                                        :value="vm.editingFormula.trangThai"
                                        @change="(v: unknown) => vm.updateEditingField('trangThai', (v as string))"
                                    >
                                        <option value="ACTIVE">{{ t('FRM002_25') }}</option>
                                        <option value="DRAFT">{{ t('FRM002_26') }}</option>
                                        <option value="DEPRECATED">{{ t('FRM002_27') }}</option>
                                    </nts-select>
                                </div>
                            </div>

                            <div class="frm002-field">
                                <label class="frm002-field__label">{{ t('FRM002_11') }}</label>
                                <nts-input
                                    :value="vm.editingFormula.phienBan"
                                    @input="(e: Event) => vm.updateEditingField('phienBan', (e.target as HTMLInputElement).value)"
                                />
                            </div>

                            <div class="frm002-field">
                                <label class="frm002-field__label">{{ t('FRM002_12') }}</label>
                                <textarea
                                    class="frm002-expression-textarea"
                                    :value="vm.editingFormula.bieuThuc"
                                    @input="(e: Event) => vm.updateEditingField('bieuThuc', (e.target as HTMLTextAreaElement).value)"
                                ></textarea>
                                <div class="frm002-expression-hint">
                                    Ví dụ: ROE = {NetIncome \\over ShareholdersEquity}
                                </div>
                            </div>

                            <div class="frm002-field">
                                <label class="frm002-field__label">{{ t('FRM002_13') }}</label>
                                <nts-input
                                    :value="vm.editingFormula.moTa"
                                    @input="(e: Event) => vm.updateEditingField('moTa', (e.target as HTMLInputElement).value)"
                                />
                            </div>

                            <div class="frm002-field">
                                <label class="frm002-field__label">{{ t('FRM002_14') }}</label>
                                <div class="frm002-variables">
                                    <ul class="frm002-variable-list">
                                        <li
                                            v-for="variable in vm.editingFormula.bienSo"
                                            :key="variable"
                                            class="frm002-variable-chip"
                                        >
                                            {{ variable }}
                                            <nts-button
                                                :text="'×'"
                                                variant="transparent"
                                                size="small"
                                                type="button"
                                                @click="handleRemoveVariable(variable)"
                                            />
                                        </li>
                                    </ul>
                                    <div class="frm002-variable-input-wrap">
                                        <nts-input
                                            :value="variableText"
                                            :placeholder="t('FRM001_20')"
                                            @input="(e: Event) => { variableText = (e.target as HTMLInputElement).value; }"
                                            @keydown.enter="(e: KeyboardEvent) => {
                                                e.preventDefault();
                                                if (variableText.trim()) {
                                                    handleAddVariable(variableText);
                                                    variableText = '';
                                                }
                                            }"
                                        />
                                        <nts-button
                                            :text="t('FRM002_2')"
                                            variant="transparent"
                                            size="small"
                                            type="button"
                                            @click="() => {
                                                if (variableText.trim()) {
                                                    handleAddVariable(variableText);
                                                    variableText = '';
                                                }
                                            }"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div class="frm002-field">
                                <label class="frm002-field__label">{{ t('FRM002_16') }}</label>
                                <nts-select
                                    :value="vm.editingFormula.donVi || 'PCT'"
                                    @change="(v: unknown) => vm.updateEditingField('donVi', (v as string))"
                                >
                                    <option value="PCT">%</option>
                                    <option value="X">X</option>
                                    <option value="LAN">Lần</option>
                                    <option value="VND">VND</option>
                                </nts-select>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- LOADED: Catalog Grid -->
                <div v-else class="frm002-content-wrap">
                    <div class="frm002-catalog-grid">
                        <table class="frm002-data-table" role="grid">
                            <thead>
                                <tr>
                                    <th scope="col">{{ t('FRM002_7') }}</th>
                                    <th scope="col">{{ t('FRM002_8') }}</th>
                                    <th scope="col">{{ t('FRM002_9') }}</th>
                                    <th scope="col">{{ t('FRM002_10') }}</th>
                                    <th scope="col">{{ t('FRM002_11') }}</th>
                                    <th scope="col"></th>
                                    <th scope="col"></th>
                                    <th scope="col"></th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr
                                    v-for="formula in vm.formulas"
                                    :key="formula.id"
                                >
                                    <td>{{ formula.maCongThuc }}</td>
                                    <td>{{ formula.tenCongThuc }}</td>
                                    <td>{{ vm.getTheLoaiLabel(formula.theLoai) }}</td>
                                    <td>
                                        <span
                                            :class="[
                                                'frm002-status-badge',
                                                'frm002-status--' + formula.trangThai.toLowerCase(),
                                            ]"
                                        >
                                            {{ vm.getStatusLabel(formula.trangThai) }}
                                        </span>
                                    </td>
                                    <td>{{ formula.phienBan }}</td>
                                    <td class="frm002-cell-actions">
                                        <nts-button
                                            :text="t('FRM001_14')"
                                            variant="transparent"
                                            size="small"
                                            type="button"
                                            @click.stop="handleEdit(formula)"
                                        />
                                    </td>
                                    <td class="frm002-cell-actions">
                                        <nts-button
                                            :text="t('FRM002_5')"
                                            variant="transparent"
                                            size="small"
                                            type="button"
                                            @click.stop="handleClone(formula)"
                                        />
                                    </td>
                                    <td class="frm002-cell-actions">
                                        <nts-button
                                            :text="t('FRM002_6')"
                                            variant="danger"
                                            size="small"
                                            type="button"
                                            @click.stop="handleDelete(formula.id)"
                                        />
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            <!-- Toast Region -->
            <div aria-live="polite" class="frm002-toast-region" role="status">
                <div
                    v-for="toast in vm.toastList"
                    :key="toast.id"
                    :class="{'frm002-toast--error': toast.isError}"
                    class="frm002-toast"
                >
                    {{ toast.message }}
                </div>
            </div>
        </div>
    </app-page-layout>
</template>

<style scoped src="./frm002.a.style.css"></style>
