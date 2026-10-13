<template>
    <screen-template :title="t('TSX101_TITLE')" screen-id="TSX101A">
        <div class="tsx101">
            <div class="container">
                <header class="cmd-bar">
                    <h1 class="cmd-bar__title">{{ t('TSX101_TITLE') }}</h1>
                    <div class="cmd-bar__right">
                        <button class="btn btn--primary" @click="onSave">{{ t('TSX101_SAVE') }}</button>
                    </div>
                </header>

                <div class="card">
                    <div class="card__header"><h2 class="card__title">Cấu hình mặc định</h2></div>
                    <div class="card__body">
                        <div class="form-group">
                            <label class="form-label">{{ t('TSX101_DEFAULT_GRAIN') }}</label>
                            <select v-model="settings.defaultGrain" class="form-select">
                                <option value="MONTH">Tháng</option>
                                <option value="QUARTER">Quý</option>
                                <option value="YEAR">Năm</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">{{ t('TSX101_DEFAULT_HORIZON') }}</label>
                            <input v-model="settings.defaultHorizonBack" class="form-input" type="number"/>
                        </div>
                        <div class="form-group">
                            <label class="form-label">{{ t('TSX101_OPEN_MODE') }}</label>
                            <select v-model="settings.openMode" class="form-select">
                                <option value="LAST_CERTIFIED">Kỳ chứng thực cuối</option>
                                <option value="CURRENT">Kỳ hiện tại</option>
                                <option value="FIRST_UNCERTIFIED">Kỳ chưa chứng thực đầu tiên</option>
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
import {loadData, onSave, settings, showToast, t, toastMessage, toastType} from './tsx101.vm'

onMounted(() => {
    loadData()
})
</script>
<style scoped src="./tsx101.style.css"></style>
