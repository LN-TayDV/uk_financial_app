<template>
    <screen-template :title="t('FRM001_1')" screen-id="FRM001A">
        <template #actions>
            <button class="btn btn--outline" @click="loadData()">{{ t('FRM001_22') }}</button>
            <button class="btn btn--primary" @click="addFormula()">{{ t('FRM001_20') }}</button>
        </template>

        <div class="frm001">
            <!-- Search Bar -->
            <div class="cmd-bar">
                <div class="cmd-bar__left">
                    <input v-model="searchQuery" :placeholder="t('FRM001_4') + '...'" class="search-input" type="text"/>
                    <select v-model="selectedGroup" class="filter-select">
                        <option value="">{{ t('FRM001_3') }}: Tất cả</option>
                        <option v-for="group in groups" :key="group" :value="group">{{ group }}</option>
                    </select>
                </div>
                <div class="cmd-bar__actions">
                    <button class="btn btn--outline" @click="loadData()">{{ t('FRM001_22') }}</button>
                    <button class="btn btn--primary" @click="addFormula()">{{ t('FRM001_20') }}</button>
                </div>
            </div>

            <!-- Formula Table -->
            <div class="card">
                <div class="card__header">
                    <h2 class="card__title">{{ t('FRM001_2') }}</h2>
                </div>
                <div class="card__body">
                    <div v-if="loading" class="loading-state">
                        {{ t('FRM001_13') }}
                    </div>
                    <div v-else-if="formulas.length === 0" class="empty-state">
                        {{ t('FRM001_15') }}
                    </div>
                    <table v-else class="data-table">
                        <thead>
                        <tr>
                            <th>{{ t('FRM001_5') }}</th>
                            <th>{{ t('FRM001_6') }}</th>
                            <th>{{ t('FRM001_7') }}</th>
                            <th>{{ t('FRM001_8') }}</th>
                            <th>{{ t('FRM001_9') }}</th>
                            <th>{{ t('FRM001_10') }}</th>
                            <th>{{ t('FRM001_11') }}</th>
                            <th>{{ t('FRM001_12') }}</th>
                            <th>Hành động</th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr v-for="formula in formulas" :key="formula.id">
                            <td class="cell-code">{{ formula.code }}</td>
                            <td>{{ formula.name }}</td>
                            <td>{{ formula.group }}</td>
                            <td>
                                    <span :class="'badge--' + formula.status" class="badge">
                                        {{ formula.status }}
                                    </span>
                            </td>
                            <td class="cell-mono">v{{ formula.version }}</td>
                            <td class="cell-mono">{{ formula.expression }}</td>
                            <td>{{ formula.inputs.join(', ') }}</td>
                            <td class="cell-mono num">{{ formula.exampleValue }}</td>
                            <td>
                                <div style="display: flex; gap: 6px;">
                                    <button class="btn btn--outline" style="padding: 4px 10px; font-size: 11px;"
                                            @click="editFormula(formula)">{{ t('FRM001_19') }}
                                    </button>
                                    <button class="btn btn--danger" style="padding: 4px 10px; font-size: 11px;"
                                            @click="deleteFormula(formula)">{{ t('FRM001_18') }}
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
    addFormula,
    deleteFormula,
    editFormula,
    formulas,
    groups,
    loadData,
    loading,
    searchQuery,
    selectedGroup,
    t
} from './frm001.vm'

onMounted(() => {
    loadData()
})
</script>

<style scoped src="./frm001.style.css"></style>
