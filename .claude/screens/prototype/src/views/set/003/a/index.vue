<template>
    <screen-template :title="t('SET003_TITLE')" screen-id="SET003A">
        <div class="set003">
            <div class="container">
                <header class="cmd-bar">
                    <h1 class="cmd-bar__title">{{ t('SET003_TITLE') }}</h1>
                    <div class="cmd-bar__right">
                        <button class="btn btn--primary" @click="onSave">{{ t('SET003_SAVE') }}</button>
                    </div>
                </header>

                <div class="card">
                    <div class="card__header"><h2 class="card__title">Kênh Thông báo</h2></div>
                    <div class="card__body">
                        <div class="toggle-row">
                            <span class="toggle-label">{{ t('SET003_EMAIL_NOTIF') }}</span>
                            <label class="toggle">
                                <input v-model="notificationSettings.emailEnabled" type="checkbox"/>
                                <span class="toggle-slider"></span>
                            </label>
                        </div>
                        <div class="toggle-row">
                            <span class="toggle-label">{{ t('SET003_SMS_NOTIF') }}</span>
                            <label class="toggle">
                                <input v-model="notificationSettings.smsEnabled" type="checkbox"/>
                                <span class="toggle-slider"></span>
                            </label>
                        </div>
                        <div class="toggle-row">
                            <span class="toggle-label">{{ t('SET003_PUSH_NOTIF') }}</span>
                            <label class="toggle">
                                <input v-model="notificationSettings.pushEnabled" type="checkbox"/>
                                <span class="toggle-slider"></span>
                            </label>
                        </div>
                    </div>
                </div>

                <div class="card">
                    <div class="card__header"><h2 class="card__title">Loại Thông báo</h2></div>
                    <div class="card__body">
                        <div class="toggle-row">
                            <span class="toggle-label">{{ t('SET003_REPORT_ALERT') }}</span>
                            <label class="toggle">
                                <input v-model="notificationSettings.reportAlert" type="checkbox"/>
                                <span class="toggle-slider"></span>
                            </label>
                        </div>
                        <div class="toggle-row">
                            <span class="toggle-label">{{ t('SET003_PERIOD_LOCK') }}</span>
                            <label class="toggle">
                                <input v-model="notificationSettings.periodLockReminder" type="checkbox"/>
                                <span class="toggle-slider"></span>
                            </label>
                        </div>
                        <div class="toggle-row">
                            <span class="toggle-label">{{ t('SET003_RECONCILIATION') }}</span>
                            <label class="toggle">
                                <input v-model="notificationSettings.reconciliationReminder" type="checkbox"/>
                                <span class="toggle-slider"></span>
                            </label>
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
import {loadData, notificationSettings, onSave, showToast, t, toastMessage, toastType} from './set003.vm'

onMounted(() => {
    loadData()
})
</script>
<style scoped src="./set003.style.css"></style>
