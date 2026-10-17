<template>
    <screen-template>
        <div class="dat103">
            <!-- Header -->
            <header class="screen-header">
                <h1 class="screen-title">{{ t('DAT103_1') }}</h1>
                <div class="screen-actions">
                    <button class="btn btn--outline" @click="loadData()">{{ t('DAT103_17') }}</button>
                    <button class="btn btn--primary" @click="saveThresholds()">{{ t('DAT103_11') }}</button>
                </div>
            </header>

            <!-- Threshold Config Card -->
            <div class="card">
                <div class="card__header">
                    <h2 class="card__title">{{ t('DAT103_7') }}</h2>
                    <button class="btn btn--outline" @click="addThreshold()">{{ t('DAT103_15') }}</button>
                </div>
                <div class="card__body">
                    <div v-if="loading" class="loading-state">
                        {{ t('DAT103_8') }}
                    </div>
                    <div v-else-if="thresholds.length === 0" class="empty-state">
                        {{ t('DAT103_10') }}
                    </div>
                    <table v-else class="data-table">
                        <thead>
                        <tr>
                            <th>{{ t('DAT103_24') }}</th>
                            <th>{{ t('DAT103_25') }}</th>
                            <th>{{ t('DAT103_6') }}</th>
                            <th>{{ t('DAT103_26') }}</th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr v-for="threshold in thresholds" :key="threshold.id">
                            <td><strong>{{ t('DAT103_27_' + threshold.type) }}</strong></td>
                            <td>{{ threshold.days }} {{ t('DAT103_28') }}</td>
                            <td>{{ threshold.alertEmail }}</td>
                            <td>
                                <div style="display: flex; gap: 6px;">
                                    <button class="btn btn--outline" style="padding: 4px 10px; font-size: 11px;"
                                            @click="editThreshold(threshold)">{{ t('DAT103_14') }}
                                    </button>
                                    <button class="btn btn--danger" style="padding: 4px 10px; font-size: 11px;"
                                            @click="deleteThreshold(threshold)">{{ t('DAT103_13') }}
                                    </button>
                                </div>
                            </td>
                        </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {onMounted} from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    addThreshold,
    deleteThreshold,
    editThreshold,
    loadData,
    loading,
    saveThresholds,
    t,
    thresholds
} from './dat103.vm'

onMounted(() => {
    loadData()
})
</script>

<style scoped src="./dat103.style.css"></style>
