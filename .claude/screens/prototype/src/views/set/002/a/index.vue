<template>
    <screen-template :title="t('SET002_TITLE')" screen-id="SET002A">
        <div class="set002">
            <div class="container">
                <header class="cmd-bar">
                    <h1 class="cmd-bar__title">{{ t('SET002_TITLE') }}</h1>
                    <div class="cmd-bar__right">
                        <button class="btn btn--primary" @click="onSave">{{ t('SET002_SAVE') }}</button>
                    </div>
                </header>

                <div class="card">
                    <div class="card__header"><h2 class="card__title">Cấu hình Hệ thống</h2></div>
                    <div class="card__body">
                        <div class="form-group">
                            <label class="form-label">{{ t('SET002_COMPANY_NAME') }}</label>
                            <input v-model="systemSettings.companyName" class="form-input" type="text"/>
                        </div>
                        <div class="form-group">
                            <label class="form-label">{{ t('SET002_TAX_ID') }}</label>
                            <input v-model="systemSettings.taxId" class="form-input" type="text"/>
                        </div>
                        <div class="form-group">
                            <label class="form-label">{{ t('SET002_FISCAL_YEAR') }}</label>
                            <select v-model="systemSettings.fiscalYear" class="form-select">
                                <option value="2024">2024</option>
                                <option value="2023">2023</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">{{ t('SET002_BASE_CURRENCY') }}</label>
                            <select v-model="systemSettings.baseCurrency" class="form-select">
                                <option value="VND">VND - Vietnamese Dong</option>
                                <option value="USD">USD - US Dollar</option>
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
import {loadData, onSave, showToast, systemSettings, t, toastMessage, toastType} from './set002.vm'

onMounted(() => {
    loadData()
})
</script>
<style scoped src="./set002.style.css"></style>
