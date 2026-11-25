<script lang="ts" setup>
/**
 * ACC 005 — A: Danh mục mã mô tả dòng tiền
 * Template only — mọi logic/binding nằm ở `./acc005.a.vm.ts`.
 */
import {onMounted, onUnmounted} from 'vue';

import {categoryLabel, statusLabel, statusMark, t} from './acc005.a.vm';

const vm = getModel('ACC005_A');

let searchTimer: ReturnType<typeof setTimeout> | null = null;

function onSearchInput() {
    if (searchTimer) {
        clearTimeout(searchTimer);
    }
    searchTimer = setTimeout(() => {
        vm.query.page = 1;
        void vm.load();
    }, 250);
}

function onFilterChange() {
    vm.query.page = 1;
    void vm.load();
}

function onPageSizeChange() {
    vm.query.page = 1;
    void vm.load();
}

function goPage(page: number) {
    vm.query.page = page;
    void vm.load();
}

function handleSaveCreate() {
    vm.saveCreate();
}

function handleSaveEdit() {
    vm.saveEdit();
}

// ESC to close dialogs
function onKeyDown(e: KeyboardEvent) {
    if (e.key === 'Escape') {
        if (vm.editModalOpen) {
            vm.closeEdit();
        } else if (vm.confirmOpen) {
            vm.cancelConfirm();
        }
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
    <app-page-layout :max-width="1440" align="center" class="acc005-a-page">
        <div class="acc005-container">
            <!-- Header -->
            <header class="screen-header">
                <div class="screen-header__left">
                    <h1 class="screen-title">{{ t('ACC005A_1') }}</h1>
                    <p class="screen-subtitle">{{ t('ACC005A_15') }}</p>
                </div>
                <nav aria-label="breadcrumb" class="acc005-breadcrumb">
                    <span>{{ t('ACC005A_7') }}</span>
                    <span class="acc005-breadcrumb__sep">/</span>
                    <span class="acc005-breadcrumb__current">{{ t('ACC005A_31') }}</span>
                </nav>
            </header>

            <!-- VIEW: list -->
            <section v-show="vm.viewMode === 'list'">
                <!-- L1 FUNCTION AREA -->
                <div aria-label="commands" class="acc005-function-area" role="toolbar">
                    <div class="acc005-function-area__group">
                        <nts-button
                            :text="t('ACC005A_2')"
                            variant="primary"
                            type="button"
                            @click="vm.openCreate"
                        />
                        <nts-button
                            :text="t('ACC005A_3')"
                            :disabled="!vm.selectedId"
                            type="button"
                            @click="vm.openEdit"
                        />
                        <nts-button
                            :text="t('ACC005A_4')"
                            :disabled="!vm.selectedItem || vm.selectedItem.status !== 'ACTIVE' || vm.selectedItem.usageCount > 0"
                            type="button"
                            @click="vm.runStatusCommand('deactivate')"
                        />
                        <nts-button
                            :text="t('ACC005A_5')"
                            :disabled="!vm.selectedItem || vm.selectedItem.status !== 'INACTIVE' || vm.selectedItem.usageCount > 0"
                            type="button"
                            @click="vm.runStatusCommand('reactivate')"
                        />
                    </div>
                    <div class="acc005-function-area__group">
                        <nts-button
                            :text="t('ACC005A_6')"
                            type="button"
                            @click="vm.resetFilters"
                        />
                    </div>
                </div>

                <!-- L1 CRITERIA STRIP -->
                <div aria-label="filters" class="acc005-criteria-strip" role="search">
                    <div class="acc005-criteria-strip__field acc005-criteria-strip__field--grow">
                        <label class="acc005-criteria-strip__label" for="filter-search">
                            {{ t('ACC005A_26') }}
                        </label>
                        <input
                            id="filter-search"
                            v-model="vm.query.search"
                            :placeholder="t('ACC005A_27')"
                            class="acc005-input acc005-input--grow"
                            type="search"
                            @input="onSearchInput"
                        />
                    </div>
                    <div class="acc005-criteria-strip__field">
                        <label class="acc005-criteria-strip__label" for="filter-category">
                            {{ t('ACC005A_28') }}
                        </label>
                        <select
                            id="filter-category"
                            v-model="vm.query.category"
                            class="acc005-select"
                            @change="onFilterChange"
                        >
                            <option value="">{{ t('ACC005A_44') }}</option>
                            <option
                                v-for="opt in vm.categoryOptions"
                                :key="opt.value"
                                :value="opt.value"
                            >
                                {{ t(opt.label) }}
                            </option>
                        </select>
                    </div>
                    <div class="acc005-criteria-strip__field">
                        <label class="acc005-criteria-strip__label" for="filter-status">
                            {{ t('ACC005A_29') }}
                        </label>
                        <select
                            id="filter-status"
                            v-model="vm.query.status"
                            class="acc005-select"
                            @change="onFilterChange"
                        >
                            <option value="">{{ t('ACC005A_44') }}</option>
                            <option
                                v-for="opt in vm.statusOptions"
                                :key="opt.value"
                                :value="opt.value"
                            >
                                {{ t(opt.label) }}
                            </option>
                        </select>
                    </div>
                </div>

                <!-- PRIMARY: table + summary + pagination -->
                <div class="acc005-panel">
                    <div class="acc005-panel__header">
                        <h2 id="panel-title" class="acc005-panel__title">{{ t('ACC005A_31') }}</h2>
                        <div v-if="vm.listResult" aria-live="polite" class="acc005-result-summary">
                            <span class="acc005-result-summary__item">
                                <span class="acc005-result-summary__value">{{ vm.listResult.totalItems }}</span>
                                <span>{{ t('ACC005A_38') }}</span>
                            </span>
                            <span class="acc005-result-summary__item">
                                <span class="acc005-result-summary__value">{{ vm.listResult.totalActive }}</span>
                                <span>{{ t('ACC005A_35') }}</span>
                            </span>
                            <span class="acc005-result-summary__item">
                                <span class="acc005-result-summary__value">{{ vm.listResult.totalInactive }}</span>
                                <span>{{ t('ACC005A_36') }}</span>
                            </span>
                        </div>
                    </div>
                    <div class="acc005-panel__body">
                        <!-- LOADING -->
                        <div
                            v-if="vm.screenState === 'LOADING'"
                            aria-live="polite"
                            class="acc005-state"
                            role="status"
                        >
                            <div v-for="i in 5" :key="i" class="acc005-skeleton-row">
                                <div class="acc005-skeleton-bar" style="flex:0 0 96px"></div>
                                <div class="acc005-skeleton-bar" style="flex:1"></div>
                                <div class="acc005-skeleton-bar" style="flex:0 0 200px"></div>
                                <div class="acc005-skeleton-bar" style="flex:0 0 150px"></div>
                                <div class="acc005-skeleton-bar" style="flex:0 0 150px"></div>
                            </div>
                        </div>

                        <!-- ERROR -->
                        <div
                            v-else-if="vm.screenState === 'ERROR'"
                            class="acc005-state acc005-state--error"
                            role="alert"
                        >
                            <div class="acc005-state__title">{{ t('ACC005A_41') }}</div>
                            <div class="acc005-state__actions">
                                <nts-button
                                    :text="t('ACC005A_42')"
                                    variant="primary"
                                    type="button"
                                    @click="vm.load"
                                />
                            </div>
                        </div>

                        <!-- EMPTY -->
                        <div
                            v-else-if="vm.screenState === 'EMPTY' || vm.screenState === 'EMPTY_FILTERED'"
                            class="acc005-state"
                            role="status"
                        >
                            <div class="acc005-state__title">
                                {{ vm.screenState === 'EMPTY' ? t('ACC005A_38') : t('ACC005A_40') }}
                            </div>
                            <div class="acc005-state__hint">{{ t('ACC005A_39') }}</div>
                            <div class="acc005-state__actions">
                                <nts-button
                                    :text="vm.screenState === 'EMPTY' ? t('ACC005A_2') : t('ACC005A_6')"
                                    type="button"
                                    @click="vm.screenState === 'EMPTY' ? vm.openCreate() : vm.resetFilters()"
                                />
                            </div>
                        </div>

                        <!-- TABLE -->
                        <div
                            v-else-if="vm.screenState === 'LOADED' && vm.listResult"
                            class="acc005-table-wrap"
                        >
                            <table
                                :aria-rowcount="vm.listResult.totalItems"
                                aria-labelledby="panel-title"
                                class="acc005-data-table"
                                role="grid"
                            >
                                <colgroup>
                                    <col class="acc005-col-code"/>
                                    <col/>
                                    <col class="acc005-col-category"/>
                                    <col class="acc005-col-status"/>
                                    <col class="acc005-col-usage"/>
                                </colgroup>
                                <thead>
                                <tr role="row">
                                    <th class="acc005-col-code" scope="col">{{ t('ACC005A_9') }}</th>
                                    <th scope="col">{{ t('ACC005A_18') }}</th>
                                    <th class="acc005-col-category" scope="col">{{ t('ACC005A_11') }}</th>
                                    <th class="acc005-col-status" scope="col">{{ t('ACC005A_20') }}</th>
                                    <th class="acc005-col-usage" scope="col">{{ t('ACC005A_21') }}</th>
                                </tr>
                                </thead>
                                <tbody tabindex="0">
                                <tr
                                    v-for="item in vm.listResult.items"
                                    :key="item.id"
                                    :aria-selected="item.id === vm.selectedId"
                                    :class="{'is-selected': item.id === vm.selectedId}"
                                    :data-id="item.id"
                                    @click="vm.selectRow(item.id)"
                                >
                                    <td class="acc005-cell-code">{{ item.id }}</td>
                                    <td>{{ item.label }}</td>
                                    <td>{{ categoryLabel(item.category) }}</td>
                                    <td>
                                        <span
                                            :class="item.status === 'ACTIVE' ? 'acc005-badge--active' : 'acc005-badge--inactive'"
                                            class="acc005-badge"
                                        >
                                            <span aria-hidden="true" class="acc005-badge__symbol">
                                                {{ statusMark(item.status) }}
                                            </span>
                                            {{ statusLabel(item.status) }}
                                        </span>
                                    </td>
                                    <td>
                                        <span class="acc005-cell-usage">
                                            <span class="acc005-sr-only">{{ t('ACC005A_21') }}</span>
                                            {{ item.usageCount }}
                                            <span
                                                v-if="item.isCategoryLocked"
                                                aria-hidden="true"
                                                class="acc005-lock-mark"
                                            >
                                                🔒
                                            </span>
                                        </span>
                                    </td>
                                </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div v-if="vm.screenState === 'LOADED' && vm.listResult" class="acc005-panel__footer">
                        <div :aria-label="t('ACC005A_90')" class="acc005-pagination" role="group">
                            <nts-button
                                :text="t('ACC005A_92')"
                                :disabled="!vm.listResult || vm.listResult.page <= 1"
                                size="small"
                                type="button"
                                @click="goPage(vm.listResult!.page - 1)"
                            >
                                ‹
                            </nts-button>
                            <span>
                                {{ t('ACC005A_90') }} <strong>{{ vm.listResult!.page }}</strong> {{
                                    t('ACC005A_91')
                                }} {{ vm.listResult!.totalPages || t('ACC005A_95') }}
                            </span>
                            <nts-button
                                :text="t('ACC005A_93')"
                                :disabled="!vm.listResult || vm.listResult.page >= vm.listResult.totalPages"
                                size="small"
                                type="button"
                                @click="goPage(vm.listResult!.page + 1)"
                            >
                                ›
                            </nts-button>
                        </div>
                        <div class="acc005-criteria-strip__field">
                            <label class="acc005-criteria-strip__label" for="page-size">
                                {{ t('ACC005A_94') }}
                            </label>
                            <select
                                id="page-size"
                                v-model.number="vm.query.pageSize"
                                class="acc005-select"
                                @change="onPageSizeChange"
                            >
                                <option v-for="size in vm.pageSizeOptions" :key="size" :value="size">
                                    {{ size }}
                                </option>
                            </select>
                        </div>
                    </div>
                </div>
            </section>

            <!-- VIEW: create -->
            <section v-show="vm.viewMode === 'create'">
                <div aria-label="commands" class="acc005-function-area" role="toolbar">
                    <div class="acc005-function-area__group">
                        <nts-button
                            :text="t('ACC005A_12')"
                            variant="primary"
                            type="button"
                            @click="handleSaveCreate"
                        />
                    </div>
                    <div class="acc005-function-area__group">
                        <nts-button
                            :text="t('ACC005A_13')"
                            type="button"
                            @click="vm.closeCreate"
                        />
                    </div>
                </div>

                <div class="acc005-panel">
                    <div class="acc005-panel__header">
                        <h2 class="acc005-panel__title">{{ t('ACC005A_8') }}</h2>
                    </div>
                    <div class="acc005-panel__body acc005-panel__body--padded">
                        <div class="acc005-form-grid">
                            <div class="acc005-form-field">
                                <label class="acc005-form-label" for="code-input">
                                    {{ t('ACC005A_9') }}<span class="acc005-form-required">*</span>
                                </label>
                                <input
                                    id="code-input"
                                    v-model="vm.createForm.id"
                                    :class="{'is-invalid': vm.createErrors.id}"
                                    autocomplete="off"
                                    class="acc005-input"
                                    inputmode="numeric"
                                    maxlength="4"
                                    type="text"
                                />
                                <div class="acc005-form-error">{{ vm.createErrors.id }}</div>
                            </div>
                            <div class="acc005-form-field">
                                <label class="acc005-form-label" for="label-input">
                                    {{ t('ACC005A_18') }}<span class="acc005-form-required">*</span>
                                </label>
                                <input
                                    id="label-input"
                                    v-model="vm.createForm.label"
                                    :class="{'is-invalid': vm.createErrors.label}"
                                    autocomplete="off"
                                    class="acc005-input"
                                    maxlength="120"
                                    type="text"
                                />
                                <div class="acc005-form-error">{{ vm.createErrors.label }}</div>
                            </div>
                            <div class="acc005-form-field acc005-form-field--full">
                                <label class="acc005-form-label" for="category-input">
                                    {{ t('ACC005A_11') }}<span class="acc005-form-required">*</span>
                                </label>
                                <select
                                    id="category-input"
                                    v-model="vm.createForm.category"
                                    :class="{'is-invalid': vm.createErrors.category}"
                                    class="acc005-select"
                                >
                                    <option value="">{{ t('ACC005A_44') }}</option>
                                    <option
                                        v-for="opt in vm.categoryOptions"
                                        :key="opt.value"
                                        :value="opt.value"
                                    >
                                        {{ t(opt.label) }}
                                    </option>
                                </select>
                                <div class="acc005-form-error">{{ vm.createErrors.category }}</div>
                                <p class="acc005-form-note">{{ t('ACC005A_15') }}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- EDIT MODAL -->
            <div
                :class="{'is-open': vm.editModalOpen}"
                aria-labelledby="edit-dialog-title"
                aria-modal="true"
                class="acc005-dialog-backdrop"
                role="dialog"
            >
                <div class="acc005-dialog" role="document">
                    <h2 id="edit-dialog-title" class="acc005-dialog__title">{{ t('ACC005A_45') }}</h2>
                    <div class="acc005-dialog__body">
                        <div class="acc005-form-field">
                            <label class="acc005-form-label" for="edit-label-input">
                                {{ t('ACC005A_18') }}<span class="acc005-form-required">*</span>
                            </label>
                            <input
                                id="edit-label-input"
                                v-model="vm.editForm.label"
                                :class="{'is-invalid': vm.editErrors.label}"
                                autocomplete="off"
                                class="acc005-input"
                                maxlength="120"
                                type="text"
                            />
                            <div class="acc005-form-error">{{ vm.editErrors.label }}</div>
                        </div>
                        <div class="acc005-form-field" style="margin-top: 12px">
                            <label class="acc005-form-label" for="edit-category-select">
                                {{ t('ACC005A_11') }}
                            </label>
                            <select
                                id="edit-category-select"
                                v-model="vm.editForm.category"
                                :class="{'is-invalid': vm.editErrors.category}"
                                :disabled="vm.editUsageCount > 0"
                                class="acc005-select"
                            >
                                <option v-for="opt in vm.categoryOptions" :key="opt.value" :value="opt.value">
                                    {{ t(opt.label) }}
                                </option>
                            </select>
                            <div class="acc005-form-error">{{ vm.editErrors.category }}</div>
                        </div>
                        <div
                            :class="{'acc005-info-note--warning': vm.editUsageCount > 0}"
                            class="acc005-info-note"
                        >
                            {{ vm.editUsageNote }}
                        </div>
                    </div>
                    <div class="acc005-dialog__actions">
                        <nts-button
                            :text="t('ACC005A_53')"
                            type="button"
                            @click="vm.closeEdit"
                        />
                        <nts-button
                            :text="t('ACC005A_48')"
                            variant="primary"
                            type="button"
                            @click="handleSaveEdit"
                        />
                    </div>
                </div>
            </div>

            <!-- CONFIRM DIALOG -->
            <div
                :class="{'is-open': vm.confirmOpen}"
                aria-labelledby="confirm-title"
                aria-modal="true"
                class="acc005-dialog-backdrop"
                role="dialog"
            >
                <div class="acc005-dialog" role="document">
                    <h2 id="confirm-title" class="acc005-dialog__title">{{ vm.confirmTitle }}</h2>
                    <div class="acc005-dialog__body">{{ vm.confirmBody }}</div>
                    <div class="acc005-dialog__actions">
                        <nts-button
                            :text="t('ACC005A_53')"
                            type="button"
                            @click="vm.cancelConfirm"
                        />
                        <nts-button
                            :class="vm.confirmKind === 'deactivate' ? 'acc005-btn--danger' : ''"
                            :text="t('ACC005A_54')"
                            type="button"
                            @click="vm.confirmStatusCommand"
                        />
                    </div>
                </div>
            </div>

            <!-- TOAST REGION -->
            <div aria-live="polite" class="acc005-toast-region" role="status">
                <div
                    v-for="toast in vm.toastList"
                    :key="toast.id"
                    :class="{'acc005-toast--error': toast.isError}"
                    class="acc005-toast"
                >
                    {{ toast.message }}
                </div>
            </div>
        </div>
    </app-page-layout>
</template>

<style scoped src="./acc005.a.style.css"></style>
