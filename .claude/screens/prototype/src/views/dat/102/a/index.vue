<template>
    <screen-template>
        <div class="dat102">
            <!-- Header -->
            <header class="screen-header">
                <h1 class="screen-title">{{ t('DAT102_1') }}</h1>
                <div class="screen-actions">
                    <button class="btn btn--outline" @click="loadData()">{{ t('DAT102_18') }}</button>
                    <button class="btn btn--primary" @click="addMapping()">{{ t('DAT102_16') }}</button>
                </div>
            </header>

            <div class="card">
                <div class="card__header">
                    <h2 class="card__title">{{ t('DAT102_3') }}</h2>
                    <button class="btn btn--outline" @click="loadData()">{{ t('DAT102_18') }}</button>
                </div>
                <div class="card__body">
                    <div v-if="loading" class="loading-state">
                        {{ t('DAT102_9') }}
                    </div>
                    <div v-else-if="mappings.length === 0" class="empty-state">
                        {{ t('DAT102_11') }}
                    </div>
                    <table v-else class="data-table">
                        <thead>
                        <tr>
                            <th>{{ t('DAT102_4') }}</th>
                            <th>{{ t('DAT102_5') }}</th>
                            <th>{{ t('DAT102_6') }}</th>
                            <th>{{ t('DAT102_7') }}</th>
                            <th>{{ t('DAT102_8') }}</th>
                            <th>{{ t('DAT102_16') }}</th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr v-for="row in mappings" :key="row.id">
                            <td class="cell-mono">{{ row.internalCode }}</td>
                            <td class="cell-mono">{{ row.fileColumn }}</td>
                            <td class="cell-mono">{{ row.circularCode }}</td>
                            <td>{{ row.pack }}</td>
                            <td>{{ row.calcWC ? 'Có' : 'Không' }}</td>
                            <td>
                                <div style="display: flex; gap: 6px;">
                                    <button class="btn btn--outline" style="padding: 4px 10px; font-size: 11px;"
                                            @click="editMapping(row)">{{ t('DAT102_15') }}
                                    </button>
                                    <button class="btn btn--danger" style="padding: 4px 10px; font-size: 11px;"
                                            @click="deleteMapping(row)">{{ t('DAT102_14') }}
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
import {addMapping, deleteMapping, editMapping, loadData, loading, mappings, t} from './dat102.vm'

onMounted(() => {
    loadData()
})
</script>

<style scoped src="./dat102.style.css"></style>
