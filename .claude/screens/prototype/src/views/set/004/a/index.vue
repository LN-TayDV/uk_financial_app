<template>
    <screen-template :title="t('SET004_TITLE')" screen-id="SET004A">
        <div class="set004">
            <div class="container">

                <!-- Z-CMD: Title bar + primary actions -->
                <header class="cmd-bar">
                    <div class="cmd-bar__left">
                        <h1 class="cmd-bar__title">{{ t('SET004_TITLE') }}</h1>
                        <p class="cmd-bar__subtitle">Cấu hình bảo mật truy cập, phiên làm việc và quy tắc mật khẩu</p>
                    </div>
                    <div class="cmd-bar__right">
                        <button class="btn btn--outline" @click="onCancel">{{ t('SET004_CANCEL') }}</button>
                        <button class="btn btn--primary" @click="onSave">{{ t('SET004_SAVE') }}</button>
                    </div>
                </header>

                <!-- Z-WORK: Main form area -->
                <div class="work-area">

                    <!-- Section 1: Xác thực -->
                    <section class="section">
                        <div class="section__header">
                            <span class="section__icon">🔐</span>
                            <h2 class="section__title">Xác thực</h2>
                            <p class="section__desc">Quy tắc đăng nhập và xác thực nhiều yếu tố</p>
                        </div>
                        <div class="section__body">
                            <div class="form-grid form-grid--2">
                                <div class="form-group form-group--toggle">
                                    <label class="form-label">{{ t('SET004_2FA') }}</label>
                                    <label class="toggle">
                                        <input v-model="securitySettings.twoFactorEnabled" type="checkbox"/>
                                        <span class="toggle-slider"></span>
                                    </label>
                                    <span class="form-hint">Yêu cầu mã OTP khi đăng nhập từ thiết bị mới</span>
                                </div>
                                <div class="form-group form-group--toggle">
                                    <label class="form-label">{{ t('SET004_LOG_ACTIVITY') }}</label>
                                    <label class="toggle">
                                        <input v-model="securitySettings.activityLogging" type="checkbox"/>
                                        <span class="toggle-slider"></span>
                                    </label>
                                    <span class="form-hint">Ghi lại tất cả hoạt động của người dùng vào nhật ký</span>
                                </div>
                            </div>
                        </div>
                    </section>

                    <!-- Section 2: Phiên và Mật khẩu -->
                    <section class="section">
                        <div class="section__header">
                            <span class="section__icon">⏱️</span>
                            <h2 class="section__title">Phiên và Mật khẩu</h2>
                            <p class="section__desc">Thời gian chờ phiên và quy tắc hết hạn mật khẩu</p>
                        </div>
                        <div class="section__body">
                            <div class="form-grid form-grid--2">
                                <div class="form-group">
                                    <label class="form-label">{{ t('SET004_SESSION_TIMEOUT') }}</label>
                                    <input v-model="securitySettings.sessionTimeout" class="form-input" type="number"/>
                                    <span class="form-hint">Phút không hoạt động trước khi tự động đăng xuất</span>
                                </div>
                                <div class="form-group">
                                    <label class="form-label">{{ t('SET004_PASSWORD_EXPIRY') }}</label>
                                    <input v-model="securitySettings.passwordExpiry" class="form-input" type="number"/>
                                    <span class="form-hint">Số ngày sau khi mật khẩu phải được thay đổi</span>
                                </div>
                                <div class="form-group">
                                    <label class="form-label">{{ t('SET004_IP_WHITELIST') }}</label>
                                    <input v-model="securitySettings.ipWhitelist" class="form-input"
                                           placeholder="192.168.1.1, 10.0.0.0"
                                           type="text"/>
                                    <span class="form-hint">Danh sách IP được phép truy cập (cách nhau bằng dấu phẩy)</span>
                                </div>
                            </div>
                        </div>
                    </section>

                </div>

                <!-- Z-ACTION: Action area at bottom -->
                <div class="action-area">
                    <div class="action-area__left">
                        <span class="action-hint">Thay đổi bảo mật sẽ được áp dụng ngay sau khi lưu</span>
                    </div>
                    <div class="action-area__right">
                        <button class="btn btn--outline" @click="onCancel">{{ t('SET004_CANCEL') }}</button>
                        <button class="btn btn--primary" @click="onSave">{{ t('SET004_SAVE') }}</button>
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
import {loadData, securitySettings, onSave, showToast, t, toastMessage, toastType} from './set004.vm'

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
<style scoped src="./set004.style.css"></style>