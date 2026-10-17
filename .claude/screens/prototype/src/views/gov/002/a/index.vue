<template>
    <screen-template :title="t('GOV002_SCREEN_NAME')" screen-id="GOV002A">
        <div class="gov002">
            <div class="container">
                <header class="cmd-bar">
                    <h1 class="cmd-bar__title">{{ t('GOV002_SCREEN_NAME') }}</h1>
                    <div class="cmd-bar__right">
                        <button class="btn btn--outline" @click="onRefresh">{{ t('GOV002_REFRESH') }}</button>
                        <button class="btn btn--primary" @click="onExport">{{ t('GOV002_EXPORT') }}</button>
                    </div>
                </header>

                <div class="card">
                    <div class="card__header"><h2 class="card__title">{{ t('GOV002_SCREEN_NAME') }}</h2></div>
                    <div class="card__body">
                        <table class="data-table">
                            <thead>
                            <tr>
                                <th>{{ t('GOV002_UNIT') }}</th>
                                <th>{{ t('GOV002_CODE') }}</th>
                                <th>{{ t('GOV002_PERIOD') }}</th>
                                <th>{{ t('GOV002_STATUS') }}</th>
                                <th>{{ t('GOV002_PROGRESS') }}</th>
                                <th>{{ t('GOV002_LAST_UPDATED') }}</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="u in consolidationUnits" :key="u.id">
                                <td><strong>{{ u.unitName }}</strong></td>
                                <td>{{ u.unitCode }}</td>
                                <td>{{ u.period }}</td>
                                <td>
                                        <span :class="{
                                            'badge--done': u.status === 'done',
                                            'badge--pending': u.status === 'pending',
                                            'badge--processing': u.status === 'processing'
                                        }" class="badge">
                                            {{
                                                u.status === 'done' ? t('GOV002_DONE') : u.status === 'pending' ? t('GOV002_PENDING') : t('GOV002_PROCESSING')
                                            }}
                                        </span>
                                </td>
                                <td>
                                    <div class="progress-bar" style="width: 120px;">
                                        <div :style="{ width: u.progress + '%' }" class="progress-bar__fill"></div>
                                    </div>
                                    <span style="font-size: 11px; margin-left: 8px;">{{ u.progress }}%</span>
                                </td>
                                <td>{{ u.lastUpdated }}</td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <div v-if="showToast" :class="'toast--' + toastType" class="toast" role="status">{{ toastMessage }}</div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {onMounted} from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {consolidationUnits, loadData, onExport, onRefresh, showToast, t, toastMessage, toastType} from './gov002.vm'

onMounted(() => {
    loadData()
})
</script>
<style scoped src="./gov002.style.css"></style>
