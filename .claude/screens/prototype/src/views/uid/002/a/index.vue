<template>
    <screen-template :title="t('UID002_TITLE')" screen-id="UID002A">
        <div class="uid002">
            <div class="container">
                <header class="cmd-bar">
                    <h1 class="cmd-bar__title">{{ t('UID002_TITLE') }}</h1>
                    <div class="cmd-bar__right">
                        <button class="btn btn--primary" @click="onSave">{{ t('UID002_SAVE') }}</button>
                    </div>
                </header>

                <div class="card">
                    <div class="card__header"><h2 class="card__title">Cấu hình Kỳ Phân tích</h2></div>
                    <div class="card__body">
                        <div class="period-grid">
                            <div class="form-group">
                                <label class="form-label">{{ t('UID002_FROM_PERIOD') }}</label>
                                <select v-model="periodSettings.fromPeriodId" class="form-select">
                                    <option v-for="p in periods" :key="p.id" :value="p.id">{{ p.label }}</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label class="form-label">{{ t('UID002_TO_PERIOD') }}</label>
                                <select v-model="periodSettings.toPeriodId" class="form-select">
                                    <option v-for="p in periods" :key="p.id" :value="p.id">{{ p.label }}</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label class="form-label">{{ t('UID002_ANALYSIS_MODE') }}</label>
                                <select v-model="periodSettings.analysisMode" class="form-select">
                                    <option value="YTD">YTD</option>
                                    <option value="QTD">QTD</option>
                                    <option value="CAGR">CAGR</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label class="form-label">{{ t('UID002_ANCHOR_PERIOD') }}</label>
                                <select v-model="periodSettings.anchorPeriodId" class="form-select">
                                    <option v-for="p in periods" :key="p.id" :value="p.id">{{ p.label }}</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label class="form-label">{{ t('UID002_COMPARE_PERIOD') }}</label>
                                <select v-model="periodSettings.comparePeriodId" class="form-select">
                                    <option v-for="p in periods" :key="p.id" :value="p.id">{{ p.label }}</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label class="form-label">{{ t('UID002_HORIZON') }}</label>
                                <select v-model="periodSettings.horizonPreset" class="form-select">
                                    <option value="4Q">4 Quý</option>
                                    <option value="8Q">8 Quý</option>
                                    <option value="12Q">12 Quý</option>
                                </select>
                            </div>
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
import {loadData, onSave, periods, periodSettings, showToast, t, toastMessage, toastType} from './uid002.vm'

onMounted(() => {
    loadData()
})
</script>
<style scoped src="./uid002.style.css"></style>
