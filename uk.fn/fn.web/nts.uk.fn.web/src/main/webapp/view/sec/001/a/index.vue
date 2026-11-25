<script lang="ts" setup>
/**
 * SEC 001 — A: Tìm kiếm chứng khoán
 * Template only — mọi logic/binding nằm ở `./sec001.a.vm.ts`.
 */

import {onMounted, onUnmounted} from 'vue';

import {t} from './sec001.a.vm';

const vm = getModel('SEC001_A');

function handleSearch(query: string) {
    vm.onSearch(query);
}

function handleExchangeChange(exchange: string) {
    vm.onExchangeChange(exchange);
}

function handleRetry() {
    void vm.retry();
}

function handleViewDetail(securityId: string) {
    vm.showToast(t('SEC001_8'), false);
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
    <app-page-layout :max-width="1400" align="center" class="sec001-a-page">
        <div class="sec001-container">
            <!-- Header -->
            <header class="screen-header">
                <div class="screen-header__left">
                    <h1 class="screen-title">{{ t('SEC001_2') }}</h1>
                    <p class="screen-subtitle">{{ t('SEC001_1') }}</p>
                </div>
            </header>

            <!-- Z-SUB: Search + Filter Bar -->
            <section class="z-sub sec001-search-bar" role="search" aria-label="Tìm kiếm chứng khoán">
                <div class="sec001-search-group">
                    <label class="sec001-search-label">{{ t('SEC001_3') }}</label>
                    <nts-input
                        :modelValue="vm.filter.searchQuery"
                        @update:modelValue="(v: string) => vm.filter.searchQuery = v"
                        :placeholder="t('SEC001_3')"
                        class="sec001-search-input"
                    />
                    <nts-button
                        :text="t('SEC001_7')"
                        variant="primary"
                        type="button"
                        @click="vm.load()"
                    />
                </div>

                <div class="sec001-filter-group">
                    <label class="sec001-filter-label">{{ t('SEC001_4') }}</label>
                    <nts-select
                        :modelValue="vm.filter.exchange"
                        @update:modelValue="vm.onExchangeChange"
                        :options="[
                            {value: 'ALL', text: t('SEC001_22')},
                            {value: 'HOSE', text: 'HOSE'},
                            {value: 'HNX', text: 'HNX'},
                            {value: 'UPCOM', text: 'UPCOM'},
                        ]"
                        class="sec001-filter-select"
                    />
                </div>
            </section>

            <!-- Z-WORK: Securities List -->
            <section class="z-work sec001-work" role="region" aria-label="Danh sách chứng khoán">

                <!-- LOADING -->
                <div
                    v-if="vm.screenState === 'LOADING'"
                    class="sec001-state sec001-state--loading"
                    role="status"
                    aria-live="polite"
                >
                    <div class="sec001-state__title">{{ t('SEC001_23') }}</div>
                </div>

                <!-- ERROR -->
                <div
                    v-else-if="vm.screenState === 'ERROR'"
                    class="sec001-state sec001-state--error"
                    role="alert"
                    aria-live="assertive"
                >
                    <div class="sec001-state__title">{{ t('SEC001_25') }}</div>
                    <div class="sec001-state__message">{{ vm.errorMessage }}</div>
                    <div class="sec001-state__actions">
                        <nts-button
                            :text="t('SEC001_26')"
                            variant="primary"
                            type="button"
                            @click="handleRetry"
                        />
                    </div>
                </div>

                <!-- EMPTY -->
                <div
                    v-else-if="vm.screenState === 'EMPTY'"
                    class="sec001-state sec001-state--empty"
                    role="status"
                    aria-live="polite"
                >
                    <div class="sec001-state__title">{{ t('SEC001_24') }}</div>
                </div>

                <!-- LOADED: Table -->
                <div v-else class="sec001-table-wrap">
                    <div class="sec001-table-header">
                        <h2 class="sec001-table__title">{{ t('SEC001_9') }}</h2>
                        <div class="sec001-table__count">{{ vm.securities.length }} {{ t('SEC001_29') }}</div>
                    </div>
                    <table class="sec001-data-table" role="grid">
                        <thead>
                            <tr>
                                <th scope="col">{{ t('SEC001_10') }}</th>
                                <th scope="col">{{ t('SEC001_11') }}</th>
                                <th scope="col">{{ t('SEC001_12') }}</th>
                                <th scope="col">{{ t('SEC001_13') }}</th>
                                <th scope="col">{{ t('SEC001_14') }}</th>
                                <th scope="col">{{ t('SEC001_15') }}</th>
                                <th scope="col">{{ t('SEC001_16') }}</th>
                                <th scope="col">{{ t('SEC001_17') }}</th>
                                <th scope="col">{{ t('SEC001_18') }}</th>
                                <th scope="col">{{ t('SEC001_19') }}</th>
                                <th scope="col">{{ t('SEC001_20') }}</th>
                                <th scope="col"></th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr
                                v-for="sec in vm.securities"
                                :key="sec.securityId"
                                @click="handleViewDetail(sec.securityId)"
                            >
                                <td>{{ sec.maCK }}</td>
                                <td>{{ sec.tenCK }}</td>
                                <td>{{ sec.sanGD }}</td>
                                <td>{{ sec.loaiCK }}</td>
                                <td>{{ vm.formatCurrency(sec.giaHienTai) }} {{ t('SEC001_27') }}</td>
                                <td :class="vm.getChangeClass(sec.thayDoi)">{{ vm.formatCurrency(sec.thayDoi) }} {{ t('SEC001_27') }}</td>
                                <td :class="vm.getChangeClass(sec.thayDoiPct)">{{ vm.formatPct(sec.thayDoiPct) }}</td>
                                <td>{{ sec.klgd.toLocaleString() }}</td>
                                <td>{{ (sec.vonHoa / 1e12).toFixed(1) }} {{ t('SEC001_28') }}</td>
                                <td>{{ sec.peRatio !== null ? sec.peRatio.toFixed(1) : '—' }}</td>
                                <td>{{ sec.updatedAt }}</td>
                                <td class="sec001-cell-actions">
                                    <nts-button
                                        :text="t('SEC001_8')"
                                        variant="transparent"
                                        size="small"
                                        type="button"
                                        @click="handleViewDetail(sec.securityId)"
                                    />
                                </td>
                            </tr>
                            <tr v-if="vm.securities.length === 0">
                                <td colspan="12">{{ t('SEC001_21') }}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>

            <!-- Toast Region -->
            <div aria-live="polite" class="sec001-toast-region" role="status">
                <div
                    v-for="toast in vm.toastList"
                    :key="toast.id"
                    :class="{'sec001-toast--error': toast.isError}"
                    class="sec001-toast"
                >
                    {{ toast.message }}
                </div>
            </div>
        </div>
    </app-page-layout>
</template>

<style scoped src="./sec001.a.style.css"></style>