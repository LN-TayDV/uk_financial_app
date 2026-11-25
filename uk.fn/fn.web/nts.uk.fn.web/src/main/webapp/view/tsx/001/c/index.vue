<script lang="ts" setup>
/**
 * TSX 001 — C: Xuất dữ liệu
 * Template only — mọi logic/binding nằm ở `./tsx001.c.vm.ts`.
 */

import {onMounted, onUnmounted} from 'vue';

import {t, formatTemplate, EXPORT_COLUMNS} from './tsx001.c.vm';

const vm = getModel('TSX001_C');

function handleBack() {
    vm.showToast(t('TSX001C_ACTION_BACK'), false);
}

function handleRetry() {
    void vm.retry();
}

function handleSetFormat(e: Event) {
    const target = e.target as HTMLSelectElement;
    vm.setFormat(target.value);
}

function handleToggleColumn(code: string) {
    vm.toggleColumn(code);
}

function handleSetRange(e: Event) {
    const target = e.target as HTMLSelectElement;
    const field = target.name;
    if (field === 'from') {
        vm.setRange(target.value, vm.toPeriod);
    } else {
        vm.setRange(vm.fromPeriod, target.value);
    }
}

function handleCreateJob() {
    void vm.createJob();
}

function handleDownload() {
    vm.downloadCsv();
}

function handleOpenDetail() {
    vm.showToast(t('TSX001C_ACTION_DETAIL'), false);
}

function onKeyDown(e: KeyboardEvent) {
    if (e.key === 'Escape') {
        // no-op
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
    <app-page-layout :max-width="1200" align="center" class="tsx001c-page">
        <div class="tsx001c-container">
            <!-- Z-CMD: Header + Back -->
            <header class="z-cmd tsx001c-cmd">
                <div class="tsx001c-header">
                    <h1 class="tsx001c-title">{{ t('TSX001C_TITLE') }}</h1>
                    <p class="tsx001c-subtitle">{{ t('TSX001C_SUBTITLE') }}</p>
                </div>
                <div class="tsx001c-actions">
                    <nts-button
                        :text="t('TSX001C_ACTION_BACK')"
                        variant="transparent"
                        type="button"
                        @click="handleBack"
                    />
                </div>
            </header>

            <!-- Z-WORK: Config + Job + History -->
            <section class="z-work tsx001c-work" role="region" aria-label="Xuất dữ liệu">

                <!-- LOADING -->
                <div
                    v-if="vm.screenState === 'LOADING'"
                    class="tsx001c-state tsx001c-state--loading"
                    role="status"
                    aria-live="polite"
                >
                    <div class="tsx001c-state__title">{{ t('TSX001C_LOADING') }}</div>
                </div>

                <!-- ERROR -->
                <div
                    v-else-if="vm.screenState === 'ERROR'"
                    class="tsx001c-state tsx001c-state--error"
                    role="alert"
                    aria-live="assertive"
                >
                    <div class="tsx001c-state__title">{{ t('TSX001C_ERROR') }}</div>
                    <div class="tsx001c-state__actions">
                        <nts-button
                            :text="t('TSX001C_RETRY')"
                            variant="primary"
                            type="button"
                            @click="handleRetry"
                        />
                    </div>
                </div>

                <!-- LOADED -->
                <div v-else class="tsx001c-content-wrap">
                    <!-- Config Section -->
                    <div class="tsx001c-section tsx001c-section--config">
                        <h2 class="tsx001c-section__title">{{ t('TSX001C_SECTION_CONFIG') }}</h2>
                        <div class="tsx001c-field">
                            <label class="tsx001c-field__label">{{ t('TSX001C_LABEL_FORMAT') }}</label>
                            <select
                                class="tsx001c-field__select"
                                :value="vm.format"
                                @change="handleSetFormat"
                            >
                                <option value="csv">{{ t('TSX001C_FORMAT_CSV') }}</option>
                            </select>
                        </div>
                        <div class="tsx001c-field tsx001c-field--columns">
                            <label class="tsx001c-field__label">{{ t('TSX001C_LABEL_COLUMNS') }}</label>
                            <div class="tsx001c-checkbox-group">
                                <label
                                    v-for="col of EXPORT_COLUMNS"
                                    :key="col.code"
                                    class="tsx001c-checkbox"
                                >
                                    <input
                                        type="checkbox"
                                        :checked="col.checked"
                                        @change="() => handleToggleColumn(col.code)"
                                    />
                                    {{ col.label }}
                                </label>
                            </div>
                            <span
                                v-if="vm.selectedColumns.length === 0"
                                class="tsx001c-field__error"
                                role="alert"
                            >
                                {{ t('TSX001C_ERROR_COLUMNS') }}
                            </span>
                        </div>
                        <div class="tsx001c-field-row">
                            <div class="tsx001c-field">
                                <label class="tsx001c-field__label">{{ t('TSX001C_LABEL_FROM') }}</label>
                                <select
                                    class="tsx001c-field__select"
                                    name="from"
                                    :value="vm.fromPeriod"
                                    @change="handleSetRange"
                                >
                                    <option
                                        v-for="p of vm.visiblePeriods"
                                        :key="p"
                                        :value="p"
                                    >
                                        {{ p }}
                                    </option>
                                </select>
                            </div>
                            <div class="tsx001c-field">
                                <label class="tsx001c-field__label">{{ t('TSX001C_LABEL_TO') }}</label>
                                <select
                                    class="tsx001c-field__select"
                                    name="to"
                                    :value="vm.toPeriod"
                                    @change="handleSetRange"
                                >
                                    <option
                                        v-for="p of vm.visiblePeriods"
                                        :key="p"
                                        :value="p"
                                    >
                                        {{ p }}
                                    </option>
                                </select>
                            </div>
                            <span
                                v-if="vm.fromPeriod > vm.toPeriod"
                                class="tsx001c-field__error"
                                role="alert"
                            >
                                {{ t('TSX001C_ERROR_RANGE') }}
                            </span>
                        </div>
                    </div>

                    <!-- Job Section -->
                    <div class="tsx001c-section tsx001c-section--job">
                        <h2 class="tsx001c-section__title">{{ t('TSX001C_SECTION_JOB') }}</h2>
                        <div v-if="vm.job" class="tsx001c-job-card">
                            <dl class="tsx001c-def-list">
                                <dt>{{ t('TSX001C_LABEL_JOB_ID') }}</dt>
                                <dd>{{ vm.job.id }}</dd>
                                <dt>{{ t('TSX001C_LABEL_JOB_STATUS') }}</dt>
                                <dd class="tsx001c-job-status">{{ vm.jobStatusLabel }}</dd>
                                <dt>{{ t('TSX001C_LABEL_JOB_PROGRESS') }}</dt>
                                <dd>
                                    <progress
                                        class="tsx001c-progress"
                                        :value="vm.job.progress"
                                        max="100"
                                    ></progress>
                                    {{ vm.job.progress }}%
                                </dd>
                                <dt>{{ t('TSX001C_LABEL_JOB_CREATED') }}</dt>
                                <dd>{{ vm.job.createdAt ?? t('TSX001C_NO_VALUE') }}</dd>
                            </dl>
                            <div v-if="vm.isPolling" class="tsx001c-polling-hint">
                                {{ t('TSX001C_JOB_POLLING') }}
                            </div>
                            <div v-else-if="vm.job.status === 'FAILED'" class="tsx001c-job-error">
                                {{
                                    vm.job.error
                                        ? formatTemplate(t('TSX001C_JOB_FAILED_MSG'), {error: vm.job.error})
                                        : t('TSX001C_JOB_FAILED')
                                }}
                            </div>
                        </div>
                        <div v-else class="tsx001c-job-empty">
                            {{ t('TSX001C_NO_VALUE') }}
                        </div>
                    </div>

                    <!-- History Section -->
                    <div class="tsx001c-section tsx001c-section--history">
                        <h2 class="tsx001c-section__title">{{ t('TSX001C_SECTION_HISTORY') }}</h2>
                        <div v-if="vm.history.length > 0" class="tsx001c-history-table-wrap">
                            <table class="tsx001c-history-table" role="grid">
                                <thead>
                                    <tr>
                                        <th scope="col">{{ t('TSX001C_TABLE_JOB_ID') }}</th>
                                        <th scope="col">{{ t('TSX001C_TABLE_STATUS') }}</th>
                                        <th scope="col">{{ t('TSX001C_TABLE_RANGE') }}</th>
                                        <th scope="col">{{ t('TSX001C_TABLE_CREATED') }}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="h of vm.history" :key="h.id">
                                        <td>{{ h.id }}</td>
                                        <td>{{ h.status }}</td>
                                        <td>{{ h.range }}</td>
                                        <td>{{ h.createdAt }}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <div v-else class="tsx001c-history-empty">
                            {{ t('TSX001C_NO_HISTORY') }}
                        </div>
                    </div>
                </div>
            </section>

            <!-- Z-ACTION: Hint + Download + Create -->
            <footer class="z-action tsx001c-action">
                <span class="tsx001c-hint">{{ t('TSX001C_WARN_NO_SERIES') }}</span>
                <div class="tsx001c-action-buttons">
                    <nts-button
                        :text="t('TSX001C_ACTION_DOWNLOAD')"
                        variant="primary"
                        type="button"
                        :disabled="!(vm.job?.status === 'DONE' && vm.exportDataAvailable)"
                        @click="handleDownload"
                    />
                    <nts-button
                        :text="t('TSX001C_ACTION_CREATE')"
                        variant="primary"
                        type="button"
                        :disabled="!vm.canCreate"
                        @click="handleCreateJob"
                    />
                    <nts-button
                        :text="t('TSX001C_ACTION_DETAIL')"
                        variant="transparent"
                        type="button"
                        @click="handleOpenDetail"
                    />
                </div>
            </footer>

            <!-- Toast Region -->
            <div aria-live="polite" class="tsx001c-toast-region" role="status">
                <div
                    v-for="toast in vm.toastList"
                    :key="toast.id"
                    :class="{'tsx001c-toast--error': toast.isError}"
                    class="tsx001c-toast"
                >
                    {{ toast.message }}
                </div>
            </div>
        </div>
    </app-page-layout>
</template>

<style scoped src="./tsx001.c.style.css"></style>