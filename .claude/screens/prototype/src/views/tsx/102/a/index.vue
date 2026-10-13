<template>
    <screen-template :title="t('TSX102_TITLE')" screen-id="TSX102A">
        <div class="tsx102">
            <div class="container">
                <header class="cmd-bar">
                    <h1 class="cmd-bar__title">{{ t('TSX102_TITLE') }}</h1>
                    <div class="cmd-bar__right">
                        <button class="btn btn--primary" @click="onSave">{{ t('TSX102_SAVE') }}</button>
                    </div>
                </header>

                <div class="card">
                    <div class="card__header"><h2 class="card__title">Cấu hình Period Spine</h2></div>
                    <div class="card__body">
                        <div class="form-group">
                            <label class="form-label">{{ t('TSX102_MAX_HISTORY_MONTHS') }}</label>
                            <input v-model="settings.maxHistoryMonths" class="form-input" type="number"/>
                        </div>
                        <div class="form-group">
                            <label class="form-label">{{ t('TSX102_MAX_HISTORY_YEARS') }}</label>
                            <input v-model="settings.maxHistoryYears" class="form-input" type="number"/>
                        </div>
                        <div class="form-group">
                            <label class="form-label">{{ t('TSX102_FISCAL_YEAR_START') }}</label>
                            <select v-model="settings.fiscalYearStartMonth" class="form-select">
                                <option v-for="m in 12" :key="m" :value="m">Tháng {{ m }}</option>
                            </select>
                        </div>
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
import {loadData, onSave, settings, showToast, t, toastMessage, toastType} from './tsx102.vm'

onMounted(() => {
    loadData()
})
</script>
<style scoped src="./tsx102.style.css"></style>
