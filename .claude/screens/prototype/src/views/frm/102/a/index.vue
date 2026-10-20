<template>
    <screen-template :title="t('FRM102A_1')" screen-id="FRM102A">
        <template #actions>
            <button class="btn btn--outline" @click="loadData()">{{ t('FRM102A_16') }}</button>
            <button :disabled="runningTests" class="btn btn--success" @click="runAllTests()">
                {{ runningTests ? 'Đang chạy...' : 'Chạy tất cả' }}
            </button>
            <button class="btn btn--primary" @click="addTestCase()">{{ t('FRM102A_14') }}</button>
        </template>

        <div class="frm102">
            <div class="card">
                <div class="card__header">
                    <h2 class="card__title">{{ t('FRM102A_2') }}</h2>
                    <button :disabled="runningTests" class="btn btn--success" @click="runAllTests()">
                        {{ runningTests ? 'Đang chạy...' : 'Chạy tất cả' }}
                    </button>
                </div>
                <div class="card__body">
                    <div v-if="loading" class="loading-state">
                        {{ t('FRM102A_7') }}
                    </div>
                    <div v-else-if="testCases.length === 0" class="empty-state">
                        {{ t('FRM102A_9') }}
                    </div>
                    <table v-else class="data-table">
                        <thead>
                        <tr>
                            <th>{{ t('FRM102A_3') }}</th>
                            <th>{{ t('FRM102A_4') }}</th>
                            <th class="cell-right">{{ t('FRM102A_6') }}</th>
                            <th class="cell-right">{{ t('FRM102A_4') }}</th>
                            <th>{{ t('FRM102A_5') }}</th>
                            <th>{{ t('FRM102A_15') }}</th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr v-for="tc in testCases" :key="tc.id">
                            <td>
                                <span class="cell-code">{{ tc.formulaCode }}</span>
                                <div style="font-size: 12px; color: var(--text-light);">{{ tc.formulaName }}</div>
                            </td>
                            <td class="cell-mono">{{ tc.expected }}</td>
                            <td class="cell-right cell-mono">{{ tc.actual !== null ? tc.actual : '-' }}</td>
                            <td class="cell-right cell-mono">{{ tc.expected }}</td>
                            <td>
                                    <span :class="'badge--' + tc.status" class="badge">
                                        {{ tc.status === 'pass' ? 'PASS' : tc.status === 'fail' ? 'FAIL' : 'PENDING' }}
                                    </span>
                            </td>
                            <td>
                                <div style="display: flex; gap: 6px;">
                                    <button class="btn btn--outline" style="padding: 4px 10px; font-size: 11px;"
                                            @click="runTest(tc)">Chạy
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
import {addTestCase, loadData, loading, runAllTests, runningTests, runTest, t, testCases} from './frm102.vm'

onMounted(() => {
    loadData()
})
</script>

<style scoped src="./frm102.style.css"></style>
