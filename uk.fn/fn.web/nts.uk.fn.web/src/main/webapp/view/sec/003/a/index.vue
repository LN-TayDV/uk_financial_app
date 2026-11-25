<script lang="ts" setup>
/**
 * SEC 003 — A: Danh sách theo dõi
 * Template only — mọi logic/binding nằm ở `./sec003.a.vm.ts`.
 */

import {onMounted, onUnmounted} from 'vue';

import {t} from './sec003.a.vm';

const vm = getModel('SEC003_A');

function handleMaCKChange(v: string) {
    void vm.onNewMaCKChange(v);
}

function handleAdd() {
    void vm.addToWatchlist();
}

function handleRemove(watchlistId: string) {
    void vm.removeFromWatchlist(watchlistId);
}

function handleRetry() {
    void vm.retry();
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
    <app-page-layout :max-width="1000" align="center" class="sec003-a-page">
        <div class="sec003-container">
            <!-- Header -->
            <header class="screen-header">
                <div class="screen-header__left">
                    <h1 class="screen-title">{{ t('SEC003_1') }}</h1>
                    <p class="screen-subtitle">{{ t('SEC003_2') }}</p>
                </div>
            </header>

            <!-- Z-SUB: Add to Watchlist Bar -->
            <section class="z-sub sec003-add-bar" role="region" aria-label="Thêm vào theo dõi">
                <div class="sec003-add-group">
                    <label class="sec003-add-label">{{ t('SEC003_4') }}</label>
                    <nts-input
                        :modelValue="vm.newMaCK"
                        @update:modelValue="handleMaCKChange"
                        :placeholder="t('SEC003_3')"
                        class="sec003-add-input"
                    />
                    <nts-button
                        :text="t('SEC003_12')"
                        variant="primary"
                        type="button"
                        @click="handleAdd"
                    />
                </div>
            </section>

            <!-- Z-WORK: Watchlist Table -->
            <section class="z-work sec003-work" role="region" aria-label="Danh sách theo dõi">

                <!-- LOADING -->
                <div
                    v-if="vm.screenState === 'LOADING'"
                    class="sec003-state sec003-state--loading"
                    role="status"
                    aria-live="polite"
                >
                    <div class="sec003-state__title">{{ t('SEC003_17') }}</div>
                </div>

                <!-- ERROR -->
                <div
                    v-else-if="vm.screenState === 'ERROR'"
                    class="sec003-state sec003-state--error"
                    role="alert"
                    aria-live="assertive"
                >
                    <div class="sec003-state__title">{{ t('SEC003_19') }}</div>
                    <div class="sec003-state__message">{{ vm.errorMessage }}</div>
                    <div class="sec003-state__actions">
                        <nts-button
                            :text="t('SEC003_20')"
                            variant="primary"
                            type="button"
                            @click="handleRetry"
                        />
                    </div>
                </div>

                <!-- EMPTY -->
                <div
                    v-else-if="vm.screenState === 'EMPTY'"
                    class="sec003-state sec003-state--empty"
                    role="status"
                    aria-live="polite"
                >
                    <div class="sec003-state__title">{{ t('SEC003_18') }}</div>
                    <div class="sec003-state__hint">{{ t('SEC003_15') }}</div>
                    <div class="sec003-state__actions">
                        <nts-button
                            :text="t('SEC003_16')"
                            variant="primary"
                            type="button"
                        />
                    </div>
                </div>

                <!-- LOADED: Table -->
                <div v-else class="sec003-table-wrap">
                    <div class="sec003-table-header">
                        <h2 class="sec003-table__title">{{ t('SEC003_5') }}</h2>
                        <div class="sec003-table__count">{{ vm.watchlistCount }} mã CK</div>
                    </div>
                    <table class="sec003-data-table" role="grid">
                        <thead>
                            <tr>
                                <th scope="col">{{ t('SEC003_6') }}</th>
                                <th scope="col">{{ t('SEC003_7') }}</th>
                                <th scope="col">{{ t('SEC003_8') }}</th>
                                <th scope="col">{{ t('SEC003_9') }}</th>
                                <th scope="col">{{ t('SEC003_10') }}</th>
                                <th scope="col">{{ t('SEC003_11') }}</th>
                                <th scope="col">{{ t('SEC003_14') }}</th>
                                <th scope="col"></th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="item in vm.watchlist" :key="item.watchlistId">
                                <td>{{ item.maCK }}</td>
                                <td>{{ item.tenCK }}</td>
                                <td>{{ item.sanGD }}</td>
                                <td>{{ vm.formatCurrency(item.giaHienTai) }} {{ t('SEC003_21') }}</td>
                                <td :class="vm.getChangeClass(item.thayDoi)">{{ vm.formatCurrency(item.thayDoi) }} {{ t('SEC003_21') }}</td>
                                <td :class="vm.getChangeClass(item.thayDoiPct)">{{ vm.formatPct(item.thayDoiPct) }}</td>
                                <td>{{ item.addedAt }}</td>
                                <td class="sec003-cell-actions">
                                    <nts-button
                                        :text="t('SEC003_13')"
                                        variant="transparent"
                                        size="small"
                                        type="button"
                                        @click="handleRemove(item.watchlistId)"
                                    />
                                </td>
                            </tr>
                            <tr v-if="vm.watchlist.length === 0">
                                <td colspan="8">{{ t('SEC003_15') }}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>

            <!-- Toast Region -->
            <div aria-live="polite" class="sec003-toast-region" role="status">
                <div
                    v-for="toast in vm.toastList"
                    :key="toast.id"
                    :class="{'sec003-toast--error': toast.isError}"
                    class="sec003-toast"
                >
                    {{ toast.message }}
                </div>
            </div>
        </div>
    </app-page-layout>
</template>

<style scoped src="./sec003.a.style.css"></style>