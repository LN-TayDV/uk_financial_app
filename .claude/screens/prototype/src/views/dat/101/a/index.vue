<template>
    <screen-template>
        <div class="dat101">
            <!-- Header -->
            <header class="screen-header">
                <h1 class="screen-title">{{ t('DAT101_1') }}</h1>
                <div class="screen-actions">
                    <button class="btn btn--outline" @click="loadData()">{{ t('DAT101_15') }}</button>
                    <button class="btn btn--outline" @click="addConnection()">{{ t('DAT101_13') }}</button>
                </div>
            </header>

            <!-- Main Card -->
            <div class="card">
                <div class="card__header">
                    <h2 class="card__title">{{ t('DAT101_5') }}</h2>
                    <button class="btn btn--outline" @click="loadData()">{{ t('DAT101_15') }}</button>
                </div>
                <div class="card__body">
                    <div v-if="loading" class="loading-state">
                        {{ t('DAT101_6') }}
                    </div>
                    <div v-else-if="connections.length === 0" class="empty-state">
                        {{ t('DAT101_8') }}
                    </div>
                    <table v-else class="data-table">
                        <thead>
                        <tr>
                            <th>{{ t('DAT101_3') }}</th>
                            <th>{{ t('DAT101_4') }}</th>
                            <th>{{ t('DAT101_5') }}</th>
                            <th>{{ t('DAT101_25') }}</th>
                            <th>{{ t('DAT101_26') }}</th>
                            <th>{{ t('DAT101_27') }}</th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr v-for="conn in connections" :key="conn.id">
                            <td><strong>{{ conn.channel }}</strong></td>
                            <td>{{ conn.sourceSystem }}</td>
                            <td class="cell-mono">{{ Object.values(conn.config).join(' | ') }}</td>
                            <td>
                                    <span :class="'badge--' + conn.status" class="badge">
                                        {{ conn.status }}
                                    </span>
                            </td>
                            <td class="cell-mono">{{ conn.lastSync || '-' }}</td>
                            <td>
                                <div style="display: flex; gap: 6px;">
                                    <button class="btn btn--outline" style="padding: 4px 10px; font-size: 11px;"
                                            @click="testConnection(conn)">{{ t('DAT101_24') }}
                                    </button>
                                    <button class="btn btn--outline" style="padding: 4px 10px; font-size: 11px;"
                                            @click="editConnection(conn)">{{ t('DAT101_12') }}
                                    </button>
                                    <button class="btn btn--danger" style="padding: 4px 10px; font-size: 11px;"
                                            @click="deleteConnection(conn)">{{ t('DAT101_11') }}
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
    addConnection,
    connections,
    deleteConnection,
    editConnection,
    loadData,
    loading,
    t,
    testConnection
} from './dat101.vm'

onMounted(() => {
    loadData()
})
</script>

<style scoped src="./dat101.style.css"></style>
