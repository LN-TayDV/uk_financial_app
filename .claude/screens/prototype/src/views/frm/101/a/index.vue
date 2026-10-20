<template>
    <screen-template :title="t('FRM101A_1')" screen-id="FRM101A">
        <template #actions>
            <button class="btn btn--outline" @click="loadData()">{{ t('FRM101A_18') }}</button>
            <button class="btn btn--primary" @click="addVariable()">{{ t('FRM101A_16') }}</button>
        </template>

        <div class="frm101">
            <div class="card">
                <div class="card__header">
                    <h2 class="card__title">{{ t('FRM101A_2') }}</h2>
                    <button class="btn btn--outline" @click="loadData()">{{ t('FRM101A_18') }}</button>
                </div>
                <div class="card__body">
                    <div v-if="loading" class="loading-state">
                        {{ t('FRM101A_9') }}
                    </div>
                    <div v-else-if="variables.length === 0" class="empty-state">
                        {{ t('FRM101A_11') }}
                    </div>
                    <table v-else class="data-table">
                        <thead>
                        <tr>
                            <th>{{ t('FRM101A_3') }}</th>
                            <th>{{ t('FRM101A_4') }}</th>
                            <th>{{ t('FRM101A_5') }}</th>
                            <th>{{ t('FRM101A_6') }}</th>
                            <th>{{ t('FRM101A_7') }}</th>
                            <th>{{ t('FRM101A_8') }}</th>
                            <th>{{ t('FRM101A_15') }}</th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr v-for="v in variables" :key="v.id">
                            <td class="cell-code">{{ v.code }}</td>
                            <td>{{ v.displayName }}</td>
                            <td class="cell-mono">{{ v.type }}</td>
                            <td>{{ v.source }}</td>
                            <td class="cell-mono">{{ v.bctcIndicator }}</td>
                            <td>{{ v.description }}</td>
                            <td>
                                <div style="display: flex; gap: 6px;">
                                    <button class="btn btn--outline" style="padding: 4px 10px; font-size: 11px;"
                                            @click="editVariable(v)">{{ t('FRM101A_15') }}
                                    </button>
                                    <button class="btn btn--danger" style="padding: 4px 10px; font-size: 11px;"
                                            @click="deleteVariable(v)">{{ t('FRM101A_14') }}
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
import {addVariable, deleteVariable, editVariable, loadData, loading, t, variables} from './frm101.vm'

onMounted(() => {
    loadData()
})
</script>

<style scoped src="./frm101.style.css"></style>
