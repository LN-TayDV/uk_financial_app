<template>
    <screen-template :title="t('SET003_TITLE')" screen-id="SET003A">
        <div class="set003">
            <div class="container">

                <!-- Z-CMD: Title bar + primary actions -->
                <header class="cmd-bar">
                    <div class="cmd-bar__left">
                        <h1 class="cmd-bar__title">{{ t('SET003_TITLE') }}</h1>
                        <p class="cmd-bar__subtitle">Quản lý các kênh và loại thông báo gửi đến người dùng</p>
                    </div>
                    <div class="cmd-bar__right">
                        <button class="btn btn--outline" @click="onCancel">{{ t('SET003_CANCEL') }}</button>
                        <button class="btn btn--primary" @click="onSave">{{ t('SET003_SAVE') }}</button>
                    </div>
                </header>

                <!-- Z-WORK: Main form area -->
                <div class="work-area">

                    <!-- Section 1: Kênh Thông báo -->
                    <section class="section">
                        <div class="section__header">
                            <span class="section__icon">📬</span>
                            <h2 class="section__title">Kênh Thông báo</h2>
                            <p class="section__desc">Chọn các kênh được phép gửi thông báo</p>
                        </div>
                        <div class="section__body">
                            <div class="toggle-grid toggle-grid--2">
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
                    </section>

                    <!-- Section 2: Loại Thông báo -->
                    <section class="section">
                        <div class="section__header">
                            <span class="section__icon">🔔</span>
                            <h2 class="section__title">Loại Thông báo</h2>
                            <p class="section__desc">Bật/tắt các loại sự kiện được thông báo</p>
                        </div>
                        <div class="section__body">
                            <div class="toggle-grid toggle-grid--2">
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
                    </section>

                </div>

                <!-- Z-ACTION: Action area at bottom -->
                <div class="action-area">
                    <div class="action-area__left">
                        <span class="action-hint">Thay đổi sẽ được áp dụng ngay sau khi lưu</span>
                    </div>
                    <div class="action-area__right">
                        <button class="btn btn--outline" @click="onCancel">{{ t('SET003_CANCEL') }}</button>
                        <button class="btn btn--primary" @click="onSave">{{ t('SET003_SAVE') }}</button>
                    </div>
                </div>

                <!-- Toast -->
                <div v-if="showToast" :class="'toast--' + toastType" class="toast" role="status">{{ toastMessage }}</div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {onMounted} from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {loadData, notificationSettings, onSave, showToast, t, toastMessage, toastType} from './set003.vm'

function onCancel() {
    showToastMsg('Đã hủy thay đổi', 'success')
}

function showToastMsg(msg: string, type: 'success' | 'error' = 'success') {
    toastMessage.value = msg;
    toastType.value = type;
    showToast.value = true
    setTimeout(() => {
        showToast.value = false
    }, 3000)
}

onMounted(() => {
    loadData()
})
</script>
<style scoped src="./set003.style.css"></style>