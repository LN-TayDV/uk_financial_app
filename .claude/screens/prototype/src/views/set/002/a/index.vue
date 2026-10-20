<template>
    <screen-template :title="t('SET002_TITLE')" screen-id="SET002A">
        <div class="set002">
            <div class="container">

                <!-- Z-CMD: Title bar + primary actions -->
                <header class="cmd-bar">
                    <div class="cmd-bar__left">
                        <h1 class="cmd-bar__title">{{ t('SET002_TITLE') }}</h1>
                        <p class="cmd-bar__subtitle">Cấu hình thông tin hệ thống và quy tắc hành chính</p>
                    </div>
                    <div class="cmd-bar__right">
                        <button class="btn btn--outline" @click="onCancel" :disabled="!isDirty || screenState === 'SAVING'">{{ t('SET002_CANCEL') }}</button>
                        <button class="btn btn--primary" @click="onSave" :disabled="!isDirty || screenState === 'SAVING'">{{ t('SET002_SAVE') }}</button>
                    </div>
                </header>

                <!-- Z-WORK: Main form area -->
                <div class="work-area">

                    <!-- Section 1: Thông tin chung -->
                    <section class="section">
                        <div class="section__header">
                            <span class="section__icon">🏢</span>
                            <h2 class="section__title">{{ t('SET002_SECTION_GENERAL') }}</h2>
                            <p class="section__desc">Thông tin nhận dạng và quy tắc cơ bản của đơn vị</p>
                        </div>
                        <div class="form-grid form-grid--2">
                            <div class="form-group">
                                <label class="form-label">{{ t('SET002_COMPANY_NAME') }} <span class="required">*</span></label>
                                <input v-model="systemSettings.companyName" class="form-input" type="text" @input="onFieldChange"/>
                                <span class="form-hint">Tên đầy đủ của công ty hoặc tổ chức</span>
                            </div>
                            <div class="form-group">
                                <label class="form-label">{{ t('SET002_TAX_ID') }} <span class="required">*</span></label>
                                <input v-model="systemSettings.taxId" class="form-input" type="text" @input="onFieldChange"/>
                                <span class="form-hint">Mã số thuế đăng ký kinh doanh</span>
                            </div>
                            <div class="form-group">
                                <label class="form-label">{{ t('SET002_FISCAL_YEAR') }}</label>
                                <select v-model="systemSettings.fiscalYear" class="form-select" @change="onFieldChange">
                                    <option value="2024">2024</option>
                                    <option value="2023">2023</option>
                                    <option value="2022">2022</option>
                                </select>
                                <span class="form-hint">Năm tài chính mặc định cho báo cáo</span>
                            </div>
                        </div>
                    </section>

                    <!-- Section 2: Quy tắc định dạng -->
                    <section class="section">
                        <div class="section__header">
                            <span class="section__icon">📐</span>
                            <h2 class="section__title">{{ t('SET002_SECTION_FORMAT') }}</h2>
                            <p class="section__desc">Quy ước hiển thị số liệu, tiền tệ và ngày tháng</p>
                        </div>
                        <div class="form-grid form-grid--2">
                            <div class="form-group">
                                <label class="form-label">{{ t('SET002_BASE_CURRENCY') }} <span class="required">*</span></label>
                                <select v-model="systemSettings.baseCurrency" class="form-select" @change="onFieldChange">
                                    <option value="VND">VND - Vietnamese Dong</option>
                                    <option value="USD">USD - US Dollar</option>
                                </select>
                                <span class="form-hint">Tiền tệ cơ sở dùng cho tất cả báo cáo</span>
                            </div>
                            <div class="form-group">
                                <label class="form-label">{{ t('SET002_DECIMAL_PLACES') }}</label>
                                <select v-model="systemSettings.decimalPlaces" class="form-select" @change="onFieldChange">
                                    <option value="0">0 chữ số</option>
                                    <option value="1">1 chữ số</option>
                                    <option value="2">2 chữ số</option>
                                    <option value="3">3 chữ số</option>
                                </select>
                                <span class="form-hint">Số chữ số thập phân hiển thị</span>
                            </div>
                            <div class="form-group">
                                <label class="form-label">{{ t('SET002_DATE_FORMAT') }}</label>
                                <select v-model="systemSettings.dateFormat" class="form-select" @change="onFieldChange">
                                    <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                                    <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                                    <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                                </select>
                                <span class="form-hint">Định dạng ngày tháng trên giao diện</span>
                            </div>
                        </div>
                    </section>

                </div>

                <!-- Z-ACTION: Action area at bottom -->
                <div class="action-area">
                    <div class="action-area__left">
                        <span class="action-hint">Thay đổi sẽ được áp dụng sau khi lưu</span>
                    </div>
                    <div class="action-area__right">
                        <button class="btn btn--outline" @click="onCancel" :disabled="!isDirty || screenState === 'SAVING'">{{ t('SET002_CANCEL') }}</button>
                        <button class="btn btn--primary" @click="onSave" :disabled="!isDirty || screenState === 'SAVING'">{{ t('SET002_SAVE') }}</button>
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
import {
    loadData,
    onSave,
    onCancel,
    onFieldChange,
    screenState,
    showToast,
    systemSettings,
    t,
    toastMessage,
    toastType,
    isDirty,
} from './set002.vm'

onMounted(() => {
    loadData()
})
</script>
<style scoped src="./set002.style.css"></style>