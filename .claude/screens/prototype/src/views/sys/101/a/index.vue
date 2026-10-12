<template>
    <screen-template screen-id="SYS101" :title="t('SYS101_1')">
        <div class="sys101">
            <!-- Alert banner -->
            <div class="sys101-alert" role="alert">
                <span class="sys101-alert__icon">⚠️</span>
                <span>{{ t('SYS101_3') }}</span>
            </div>

            <!-- Section 1: Thông tin pháp lý -->
            <div class="sys101-section">
                <h2 class="sys101-section__title">{{ t('SYS101_4') }}</h2>
                <div class="sys101-form-grid">
                    <div class="sys101-form-group sys101-form-group--span2">
                        <label class="sys101-form-label" for="tenDoanhNghiep">
                            {{ t('SYS101_7') }}
                            <span class="sys101-required">*</span>
                        </label>
                        <input
                            class="sys101-form-input"
                            type="text"
                            id="tenDoanhNghiep"
                            v-model="formData.tenDoanhNghiep"
                            maxlength="200"
                            required
                            @change="onFieldChange"
                        />
                        <span class="sys101-form-hint">{{ t('SYS101_22') }}</span>
                    </div>

                    <div class="sys101-form-group">
                        <label class="sys101-form-label" for="maSoThue">
                            {{ t('SYS101_8') }}
                            <span class="sys101-required">*</span>
                        </label>
                        <input
                            class="sys101-form-input"
                            :class="{ 'sys101-form-input--error': errors.maSoThue }"
                            type="text"
                            id="maSoThue"
                            v-model="formData.maSoThue"
                            maxlength="13"
                            required
                            @change="onFieldChange"
                        />
                        <span class="sys101-form-hint">{{ t('SYS101_23') }}</span>
                        <span v-if="errors.maSoThue" class="sys101-form-error">{{ errors.maSoThue }}</span>
                    </div>

                    <div class="sys101-form-group sys101-form-group--span2">
                        <label class="sys101-form-label" for="diaChiTruSo">
                            {{ t('SYS101_9') }}
                            <span class="sys101-required">*</span>
                        </label>
                        <input
                            class="sys101-form-input"
                            type="text"
                            id="diaChiTruSo"
                            v-model="formData.diaChiTruSo"
                            maxlength="500"
                            required
                            @change="onFieldChange"
                        />
                    </div>

                    <div class="sys101-form-group">
                        <label class="sys101-form-label" for="quanThanhPho">
                            {{ t('SYS101_10') }}
                            <span class="sys101-required">*</span>
                        </label>
                        <select
                            class="sys101-form-select"
                            id="quanThanhPho"
                            v-model="formData.quanThanhPho"
                            required
                            @change="onFieldChange"
                        >
                            <option v-for="opt in quanThanhPhoOptions" :key="opt.value" :value="opt.value">
                                {{ opt.label }}
                            </option>
                        </select>
                    </div>

                    <div class="sys101-form-group">
                        <label class="sys101-form-label" for="loaiHinhDN">
                            {{ t('SYS101_11') }}
                            <span class="sys101-required">*</span>
                        </label>
                        <select
                            class="sys101-form-select"
                            id="loaiHinhDN"
                            v-model="formData.loaiHinhDN"
                            required
                            @change="onFieldChange"
                        >
                            <option v-for="opt in loaiHinhDNOptions" :key="opt.value" :value="opt.value">
                                {{ opt.label }}
                            </option>
                        </select>
                    </div>

                    <div class="sys101-form-group">
                        <label class="sys101-form-label" for="soDkkd">{{ t('SYS101_12') }}</label>
                        <input
                            class="sys101-form-input"
                            type="text"
                            id="soDkkd"
                            v-model="formData.soDkkd"
                            @change="onFieldChange"
                        />
                        <span class="sys101-form-hint">{{ t('SYS101_24') }}</span>
                    </div>

                    <div class="sys101-form-group">
                        <label class="sys101-form-label" for="maNganhKtqd">
                            {{ t('SYS101_13') }}
                            <span class="sys101-badge sys101-badge--info">{{ t('SYS101_29') }}</span>
                        </label>
                        <input
                            class="sys101-form-input"
                            type="text"
                            id="maNganhKtqd"
                            v-model="formData.maNganhKtqd"
                            maxlength="5"
                            placeholder="46100"
                            @change="onFieldChange"
                        />
                        <span class="sys101-form-hint">{{ t('SYS101_25') }}</span>
                    </div>
                </div>
            </div>

            <!-- Section 2: Thông tư BCTC -->
            <div class="sys101-section">
                <h2 class="sys101-section__title">{{ t('SYS101_5') }}</h2>
                <div class="sys101-form-grid--2col">
                    <div class="sys101-form-group">
                        <label class="sys101-form-label" for="cheDoKeToan">
                            {{ t('SYS101_14') }}
                            <span class="sys101-required">*</span>
                        </label>
                        <select
                            class="sys101-form-select"
                            id="cheDoKeToan"
                            v-model="formData.cheDoKeToan"
                            required
                            @change="onCheDoChange"
                        >
                            <option v-for="opt in cheDoKeToanOptions" :key="opt.value" :value="opt.value">
                                {{ opt.label }}
                            </option>
                        </select>
                        <span class="sys101-form-hint">{{ t('SYS101_26') }}</span>
                    </div>

                    <div class="sys101-form-group">
                        <label class="sys101-form-label" for="thangBatDau">
                            {{ t('SYS101_15') }}
                            <span class="sys101-required">*</span>
                        </label>
                        <select
                            class="sys101-form-select"
                            id="thangBatDau"
                            v-model="formData.thangBatDau"
                            required
                            @change="onFieldChange"
                        >
                            <option v-for="opt in thangBatDauOptions" :key="opt.value" :value="opt.value">
                                {{ opt.label }}
                            </option>
                        </select>
                        <span class="sys101-form-hint">{{ t('SYS101_27') }}</span>
                    </div>

                    <div class="sys101-form-group">
                        <label class="sys101-form-label" for="ngayNiemYet">
                            {{ t('SYS101_16') }}
                            <span class="sys101-badge sys101-badge--info">{{ t('SYS101_30') }}</span>
                        </label>
                        <input
                            class="sys101-form-input"
                            type="date"
                            id="ngayNiemYet"
                            v-model="formData.ngayNiemYet"
                            @change="onFieldChange"
                        />
                        <span class="sys101-form-hint">{{ t('SYS101_28') }}</span>
                    </div>
                </div>
            </div>

            <!-- Section 3: Thông tin liên hệ -->
            <div class="sys101-section">
                <h2 class="sys101-section__title">{{ t('SYS101_6') }}</h2>
                <div class="sys101-form-grid--2col">
                    <div class="sys101-form-group">
                        <label class="sys101-form-label" for="emailKtt">{{ t('SYS101_17') }}</label>
                        <input
                            class="sys101-form-input"
                            type="email"
                            id="emailKtt"
                            v-model="formData.emailKtt"
                            placeholder="ktt@company.vn"
                            @change="onFieldChange"
                        />
                    </div>

                    <div class="sys101-form-group">
                        <label class="sys101-form-label" for="dienThoai">{{ t('SYS101_18') }}</label>
                        <input
                            class="sys101-form-input"
                            type="tel"
                            id="dienThoai"
                            v-model="formData.dienThoai"
                            @change="onFieldChange"
                        />
                    </div>

                    <div class="sys101-form-group sys101-form-group--span2">
                        <label class="sys101-form-label" for="daiDienPhapLuat">{{ t('SYS101_19') }}</label>
                        <input
                            class="sys101-form-input"
                            type="text"
                            id="daiDienPhapLuat"
                            v-model="formData.daiDienPhapLuat"
                            @change="onFieldChange"
                        />
                        <span class="sys101-form-hint">{{ t('SYS101_22') }}</span>
                    </div>
                </div>
            </div>

            <!-- Action bar -->
            <div class="sys101-section">
                <div class="sys101-action-bar">
                    <button class="sys101-btn sys101-btn--outline" type="button" @click="handleCancel">
                        {{ t('SYS101_21') }}
                    </button>
                    <button class="sys101-btn sys101-btn--primary" type="button" @click="handleSave">
                        {{ t('SYS101_20') }}
                    </button>
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    t,
    formData,
    errors,
    hasChanges,
    quanThanhPhoOptions,
    loaiHinhDNOptions,
    cheDoKeToanOptions,
    thangBatDauOptions,
    loadCompany,
    onFieldChange,
    onSave,
    restoreOriginal,
} from './sys101.vm'

const router = useRouter()

// TT change handler
function onCheDoChange() {
    onFieldChange()
}

// Save handler
function handleSave() {
    if (onSave()) {
        // Saved successfully - could show toast
    }
}

// Cancel handler
function handleCancel() {
    if (hasChanges.value) {
        if (confirm(t('SYS101_33'))) {
            restoreOriginal()
            router.back()
        }
    } else {
        router.back()
    }
}

import { onMounted } from 'vue'
import { useRouter } from 'vue-router'

onMounted(() => {
    loadCompany()
})
</script>

<style scoped src="./sys101.style.css"></style>
