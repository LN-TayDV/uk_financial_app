<template>
    <screen-template screen-id="ACC005" :title="t('ACC005_2')">
        <div class="acc005">
            <div class="acc005-container">
                <!-- L0 PAGE HEADER -->
                <header class="acc005-page-header">
                    <div>
                        <h1 class="acc005-page-header__title">{{ t('ACC005_2') }}</h1>
                        <p class="acc005-page-header__purpose">{{ t('ACC005_3') }}</p>
                    </div>
                    <nav class="acc005-breadcrumb" aria-label="breadcrumb">
                        <span>{{ t('ACC005_4') }}</span>
                        <span class="acc005-breadcrumb__sep">/</span>
                        <span class="acc005-breadcrumb__current">{{ t('ACC005_5') }}</span>
                    </nav>
                </header>

                <!-- VIEW: list -->
                <section v-show="viewMode === 'list'">
                    <!-- L1 FUNCTION AREA -->
                    <div class="acc005-function-area" role="toolbar" aria-label="commands">
                        <div class="acc005-function-area__group">
                            <button type="button" class="acc005-btn acc005-btn--default" @click="openCreate">{{ t('ACC005_10') }}</button>
                            <button type="button" class="acc005-btn acc005-btn--default" :disabled="!selectedId" @click="openEdit">{{ t('ACC005_11') }}</button>
                            <button
                                type="button"
                                class="acc005-btn acc005-btn--default"
                                :disabled="!selectedItem || selectedItem.status !== 'ACTIVE' || selectedItem.usageCount > 0"
                                @click="runStatusCommand('deactivate')"
                            >{{ t('ACC005_12') }}</button>
                            <button
                                type="button"
                                class="acc005-btn acc005-btn--default"
                                :disabled="!selectedItem || selectedItem.status !== 'INACTIVE' || selectedItem.usageCount > 0"
                                @click="runStatusCommand('reactivate')"
                            >{{ t('ACC005_13') }}</button>
                        </div>
                        <div class="acc005-function-area__group">
                            <button type="button" class="acc005-btn acc005-btn--default" @click="resetFilters">{{ t('ACC005_14') }}</button>
                        </div>
                    </div>

                    <!-- L1 CRITERIA STRIP -->
                    <div class="acc005-criteria-strip" role="search" aria-label="filters">
                        <div class="acc005-criteria-strip__field acc005-criteria-strip__field--grow">
                            <label class="acc005-criteria-strip__label" for="filter-search">{{ t('ACC005_32') }}</label>
                            <input
                                type="search"
                                id="filter-search"
                                class="acc005-input acc005-input--grow"
                                :placeholder="t('ACC005_40')"
                                v-model="query.search"
                                @input="onSearchInput"
                            />
                        </div>
                        <div class="acc005-criteria-strip__field">
                            <label class="acc005-criteria-strip__label" for="filter-category">{{ t('ACC005_42') }}</label>
                            <select id="filter-category" class="acc005-select" v-model="query.category" @change="onFilterChange">
                                <option value="">{{ t('ACC005_44') }}</option>
                                <option value="OPERATING">{{ t('ACC005_50') }}</option>
                                <option value="INVESTING">{{ t('ACC005_51') }}</option>
                                <option value="FINANCING">{{ t('ACC005_52') }}</option>
                            </select>
                        </div>
                        <div class="acc005-criteria-strip__field">
                            <label class="acc005-criteria-strip__label" for="filter-status">{{ t('ACC005_43') }}</label>
                            <select id="filter-status" class="acc005-select" v-model="query.status" @change="onFilterChange">
                                <option value="">{{ t('ACC005_44') }}</option>
                                <option value="ACTIVE">{{ t('ACC005_53') }}</option>
                                <option value="INACTIVE">{{ t('ACC005_54') }}</option>
                            </select>
                        </div>
                    </div>

                    <!-- PRIMARY: table + summary + pagination -->
                    <div class="acc005-panel">
                        <div class="acc005-panel__header">
                            <h2 class="acc005-panel__title" id="panel-title">{{ t('ACC005_30') }}</h2>
                            <div class="acc005-result-summary" v-if="listResult" aria-live="polite">
                                <span class="acc005-result-summary__item">
                                    <span class="acc005-result-summary__value">{{ listResult.totalItems }}</span>
                                    <span>{{ t('ACC005_38') }}</span>
                                </span>
                                <span class="acc005-result-summary__item">
                                    <span class="acc005-result-summary__value">{{ listResult.totalActive }}</span>
                                    <span>{{ t('ACC005_36') }}</span>
                                </span>
                                <span class="acc005-result-summary__item">
                                    <span class="acc005-result-summary__value">{{ listResult.totalInactive }}</span>
                                    <span>{{ t('ACC005_37') }}</span>
                                </span>
                            </div>
                        </div>
                        <div class="acc005-panel__body">
                            <!-- LOADING -->
                            <div v-if="screenState === 'LOADING'" class="acc005-state" role="status" aria-live="polite">
                                <div v-for="i in 5" :key="i" class="acc005-skeleton-row">
                                    <div class="acc005-skeleton-bar" style="flex:0 0 96px"></div>
                                    <div class="acc005-skeleton-bar" style="flex:1"></div>
                                    <div class="acc005-skeleton-bar" style="flex:0 0 200px"></div>
                                    <div class="acc005-skeleton-bar" style="flex:0 0 150px"></div>
                                    <div class="acc005-skeleton-bar" style="flex:0 0 150px"></div>
                                </div>
                            </div>

                            <!-- ERROR -->
                            <div v-else-if="screenState === 'ERROR'" class="acc005-state acc005-state--error" role="alert">
                                <div class="acc005-state__title">{{ t('ACC005_64') }}</div>
                                <div class="acc005-state__actions">
                                    <button type="button" class="acc005-btn acc005-btn--primary" @click="load">{{ t('ACC005_65') }}</button>
                                </div>
                            </div>

                            <!-- EMPTY -->
                            <div v-else-if="screenState === 'EMPTY' || screenState === 'EMPTY_FILTERED'" class="acc005-state" role="status">
                                <div class="acc005-state__title">
                                    {{ screenState === 'EMPTY' ? t('ACC005_61') : t('ACC005_63') }}
                                </div>
                                <div class="acc005-state__hint">{{ t('ACC005_62') }}</div>
                                <div class="acc005-state__actions">
                                    <button
                                        type="button"
                                        class="acc005-btn acc005-btn--default"
                                        @click="screenState === 'EMPTY' ? openCreate() : resetFilters()"
                                    >
                                        {{ screenState === 'EMPTY' ? t('ACC005_10') : t('ACC005_14') }}
                                    </button>
                                </div>
                            </div>

                            <!-- TABLE -->
                            <div v-else-if="screenState === 'LOADED' && listResult" class="acc005-table-wrap">
                                <table
                                    class="acc005-data-table"
                                    role="grid"
                                    aria-labelledby="panel-title"
                                    :aria-rowcount="listResult.totalItems"
                                >
                                    <colgroup>
                                        <col class="acc005-col-code" />
                                        <col />
                                        <col class="acc005-col-category" />
                                        <col class="acc005-col-status" />
                                        <col class="acc005-col-usage" />
                                    </colgroup>
                                    <thead>
                                        <tr role="row">
                                            <th scope="col" class="acc005-col-code">{{ t('ACC005_31') }}</th>
                                            <th scope="col">{{ t('ACC005_32') }}</th>
                                            <th scope="col" class="acc005-col-category">{{ t('ACC005_33') }}</th>
                                            <th scope="col" class="acc005-col-status">{{ t('ACC005_34') }}</th>
                                            <th scope="col" class="acc005-col-usage">{{ t('ACC005_35') }}</th>
                                        </tr>
                                    </thead>
                                    <tbody tabindex="0">
                                        <tr
                                            v-for="item in listResult.items"
                                            :key="item.id"
                                            :data-id="item.id"
                                            :aria-selected="item.id === selectedId"
                                            :class="{ 'is-selected': item.id === selectedId }"
                                            @click="selectRow(item.id)"
                                        >
                                            <td class="acc005-cell-code">{{ item.id }}</td>
                                            <td>{{ item.label }}</td>
                                            <td>{{ categoryLabel(item.category) }}</td>
                                            <td>
                                                <span class="acc005-badge" :class="item.status === 'ACTIVE' ? 'acc005-badge--active' : 'acc005-badge--inactive'">
                                                    <span class="acc005-badge__symbol" aria-hidden="true">{{ statusMark(item.status) }}</span>
                                                    {{ statusLabel(item.status) }}
                                                </span>
                                            </td>
                                            <td>
                                                <span class="acc005-cell-usage">
                                                    <span class="acc005-sr-only">{{ t('ACC005_35') }}</span>
                                                    {{ item.usageCount }}
                                                    <span v-if="item.isCategoryLocked" class="acc005-lock-mark" aria-hidden="true">🔒</span>
                                                </span>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                        <div class="acc005-panel__footer" v-if="screenState === 'LOADED' && listResult">
                            <div class="acc005-pagination" role="group" :aria-label="t('ACC005_90')">
                                <button
                                    type="button"
                                    class="acc005-pagination__btn"
                                    :disabled="!listResult || listResult.page <= 1"
                                    @click="goPage(listResult!.page - 1)"
                                    :aria-label="t('ACC005_92')"
                                >‹</button>
                                <span>
                                    {{ t('ACC005_90') }} <strong>{{ listResult!.page }}</strong> {{ t('ACC005_91') }} {{ listResult!.totalPages || t('ACC005_95') }}
                                </span>
                                <button
                                    type="button"
                                    class="acc005-pagination__btn"
                                    :disabled="!listResult || listResult.page >= listResult.totalPages"
                                    @click="goPage(listResult!.page + 1)"
                                    :aria-label="t('ACC005_93')"
                                >›</button>
                            </div>
                            <div class="acc005-criteria-strip__field">
                                <label class="acc005-criteria-strip__label" for="page-size">{{ t('ACC005_94') }}</label>
                                <select id="page-size" class="acc005-select" v-model.number="query.pageSize" @change="onPageSizeChange">
                                    <option :value="20">20</option>
                                    <option :value="50">50</option>
                                    <option :value="100">100</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- VIEW: create -->
                <section v-show="viewMode === 'create'">
                    <div class="acc005-function-area" role="toolbar" aria-label="commands">
                        <div class="acc005-function-area__group">
                            <button type="button" class="acc005-btn acc005-btn--primary" @click="handleSaveCreate">{{ t('ACC005_24') }}</button>
                        </div>
                        <div class="acc005-function-area__group">
                            <button type="button" class="acc005-btn acc005-btn--default" @click="closeCreate">{{ t('ACC005_25') }}</button>
                        </div>
                    </div>

                    <div class="acc005-panel">
                        <div class="acc005-panel__header">
                            <h2 class="acc005-panel__title">{{ t('ACC005_20') }}</h2>
                        </div>
                        <div class="acc005-panel__body acc005-panel__body--padded">
                            <div class="acc005-form-grid">
                                <div class="acc005-form-field">
                                    <label class="acc005-form-label" for="code-input">
                                        {{ t('ACC005_21') }}<span class="acc005-form-required">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        id="code-input"
                                        class="acc005-input"
                                        :class="{ 'is-invalid': createErrors.id }"
                                        maxlength="4"
                                        inputmode="numeric"
                                        autocomplete="off"
                                        v-model="createForm.id"
                                    />
                                    <div class="acc005-form-error">{{ createErrors.id }}</div>
                                </div>
                                <div class="acc005-form-field">
                                    <label class="acc005-form-label" for="label-input">
                                        {{ t('ACC005_22') }}<span class="acc005-form-required">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        id="label-input"
                                        class="acc005-input"
                                        :class="{ 'is-invalid': createErrors.label }"
                                        maxlength="120"
                                        autocomplete="off"
                                        v-model="createForm.label"
                                    />
                                    <div class="acc005-form-error">{{ createErrors.label }}</div>
                                </div>
                                <div class="acc005-form-field acc005-form-field--full">
                                    <label class="acc005-form-label" for="category-input">
                                        {{ t('ACC005_23') }}<span class="acc005-form-required">*</span>
                                    </label>
                                    <select id="category-input" class="acc005-select" :class="{ 'is-invalid': createErrors.category }" v-model="createForm.category">
                                        <option value="">{{ t('ACC005_44') }}</option>
                                        <option value="OPERATING">{{ t('ACC005_50') }}</option>
                                        <option value="INVESTING">{{ t('ACC005_51') }}</option>
                                        <option value="FINANCING">{{ t('ACC005_52') }}</option>
                                    </select>
                                    <div class="acc005-form-error">{{ createErrors.category }}</div>
                                    <p class="acc005-form-note">{{ t('ACC005_26') }}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>

            <!-- EDIT MODAL -->
            <div class="acc005-dialog-backdrop" :class="{ 'is-open': editModalOpen }" role="dialog" aria-modal="true" aria-labelledby="edit-dialog-title">
                <div class="acc005-dialog" role="document">
                    <h2 class="acc005-dialog__title" id="edit-dialog-title">{{ t('ACC005_70') }}</h2>
                    <div class="acc005-dialog__body">
                        <div class="acc005-form-field">
                            <label class="acc005-form-label" for="edit-label-input">
                                {{ t('ACC005_22') }}<span class="acc005-form-required">*</span>
                            </label>
                            <input
                                type="text"
                                id="edit-label-input"
                                class="acc005-input"
                                :class="{ 'is-invalid': editErrors.label }"
                                maxlength="120"
                                autocomplete="off"
                                v-model="editForm.label"
                            />
                            <div class="acc005-form-error">{{ editErrors.label }}</div>
                        </div>
                        <div class="acc005-form-field" style="margin-top: 12px">
                            <label class="acc005-form-label" for="edit-category-select">{{ t('ACC005_23') }}</label>
                            <select
                                id="edit-category-select"
                                class="acc005-select"
                                :class="{ 'is-invalid': editErrors.category }"
                                :disabled="editUsageCount > 0"
                                v-model="editForm.category"
                            >
                                <option value="OPERATING">{{ t('ACC005_50') }}</option>
                                <option value="INVESTING">{{ t('ACC005_51') }}</option>
                                <option value="FINANCING">{{ t('ACC005_52') }}</option>
                            </select>
                            <div class="acc005-form-error">{{ editErrors.category }}</div>
                        </div>
                        <div class="acc005-info-note" :class="{ 'acc005-info-note--warning': editUsageCount > 0 }">
                            {{ editUsageNote }}
                        </div>
                    </div>
                    <div class="acc005-dialog__actions">
                        <button type="button" class="acc005-btn acc005-btn--default" @click="closeEdit">{{ t('ACC005_84') }}</button>
                        <button type="button" class="acc005-btn acc005-btn--primary" @click="handleSaveEdit">{{ t('ACC005_73') }}</button>
                    </div>
                </div>
            </div>

            <!-- CONFIRM DIALOG -->
            <div class="acc005-dialog-backdrop" :class="{ 'is-open': confirmOpen }" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
                <div class="acc005-dialog" role="document">
                    <h2 class="acc005-dialog__title" id="confirm-title">{{ confirmTitle }}</h2>
                    <div class="acc005-dialog__body">{{ confirmBody }}</div>
                    <div class="acc005-dialog__actions">
                        <button type="button" class="acc005-btn acc005-btn--default" @click="cancelConfirm">{{ t('ACC005_84') }}</button>
                        <button type="button" class="acc005-btn" :class="confirmKind === 'deactivate' ? 'acc005-btn--danger' : 'acc005-btn--primary'" @click="confirmStatusCommand">{{ t('ACC005_85') }}</button>
                    </div>
                </div>
            </div>

            <!-- TOAST REGION -->
            <div class="acc005-toast-region" role="status" aria-live="polite">
                <div
                    v-for="toast in toastList"
                    :key="toast.id"
                    class="acc005-toast"
                    :class="{ 'acc005-toast--error': toast.isError }"
                >
                    {{ toast.message }}
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import { onMounted, onUnmounted } from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    t,
    categoryLabel,
    statusLabel,
    statusMark,
    viewMode,
    selectedId,
    selectedItem,
    query,
    listResult,
    screenState,
    createForm,
    createErrors,
    editModalOpen,
    editForm,
    editErrors,
    editUsageCount,
    editUsageNote,
    confirmOpen,
    confirmTitle,
    confirmBody,
    confirmKind,
    toastList,
    load,
    selectRow,
    openCreate,
    closeCreate,
    saveCreate,
    resetFilters,
    openEdit,
    closeEdit,
    saveEdit,
    runStatusCommand,
    confirmStatusCommand,
    cancelConfirm,
} from './acc005.vm'

let searchTimer: ReturnType<typeof setTimeout> | null = null

function onSearchInput() {
    if (searchTimer) clearTimeout(searchTimer)
    searchTimer = setTimeout(() => {
        query.page = 1
        load()
    }, 250)
}

function onFilterChange() {
    query.page = 1
    load()
}

function onPageSizeChange() {
    query.page = 1
    load()
}

function goPage(page: number) {
    query.page = page
    load()
}

function handleSaveCreate() {
    saveCreate()
}

function handleSaveEdit() {
    saveEdit()
}

// ESC to close dialogs
function onKeyDown(e: KeyboardEvent) {
    if (e.key === 'Escape') {
        if (editModalOpen.value) closeEdit()
        else if (confirmOpen.value) cancelConfirm()
    }
}

onMounted(() => {
    load()
    document.addEventListener('keydown', onKeyDown)
})

onUnmounted(() => {
    document.removeEventListener('keydown', onKeyDown)
})
</script>

<style scoped src="./acc005.style.css"></style>
