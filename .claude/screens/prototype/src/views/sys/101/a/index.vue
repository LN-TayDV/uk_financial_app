<template>
    <screen-template>
        <div class="sys101">
            <!-- Header -->
            <header class="screen-header">
                <h1 class="screen-title">{{ t('SYS101_1') }}</h1>
            </header>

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
                            id="tenDoanhNghiep"
                            v-model="formData.tenDoanhNghiep"
                            class="sys101-form-input"
                            maxlength="200"
                            required
                            type="text"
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
                            id="maSoThue"
                            v-model="formData.maSoThue"
                            :class="{ 'sys101-form-input--error': errors.maSoThue }"
                            class="sys101-form-input"
                            maxlength="13"
                            required
                            type="text"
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
                            id="diaChiTruSo"
                            v-model="formData.diaChiTruSo"
                            class="sys101-form-input"
                            maxlength="500"
                            required
                            type="text"
                            @change="onFieldChange"
                        />
                    </div>

                    <div class="sys101-form-group">
                        <label class="sys101-form-label" for="quanThanhPho">
                            {{ t('SYS101_10') }}
                            <span class="sys101-required">*</span>
                        </label>
                        <select
                            id="quanThanhPho"
                            v-model="formData.quanThanhPho"
                            class="sys101-form-select"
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
                            id="loaiHinhDN"
                            v-model="formData.loaiHinhDN"
                            class="sys101-form-select"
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
                            id="soDkkd"
                            v-model="formData.soDkkd"
                            class="sys101-form-input"
                            type="text"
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
                            id="maNganhKtqd"
                            v-model="formData.maNganhKtqd"
                            class="sys101-form-input"
                            maxlength="5"
                            placeholder="46100"
                            type="text"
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
                            id="cheDoKeToan"
                            v-model="formData.cheDoKeToan"
                            class="sys101-form-select"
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
                            id="thangBatDau"
                            v-model="formData.thangBatDau"
                            class="sys101-form-select"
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
                            id="ngayNiemYet"
                            v-model="formData.ngayNiemYet"
                            class="sys101-form-input"
                            type="date"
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
                            id="emailKtt"
                            v-model="formData.emailKtt"
                            class="sys101-form-input"
                            placeholder="ktt@company.vn"
                            type="email"
                            @change="onFieldChange"
                        />
                    </div>

                    <div class="sys101-form-group">
                        <label class="sys101-form-label" for="dienThoai">{{ t('SYS101_18') }}</label>
                        <input
                            id="dienThoai"
                            v-model="formData.dienThoai"
                            class="sys101-form-input"
                            type="tel"
                            @change="onFieldChange"
                        />
                    </div>

                    <div class="sys101-form-group sys101-form-group--span2">
                        <label class="sys101-form-label" for="daiDienPhapLuat">{{ t('SYS101_19') }}</label>
                        <input
                            id="daiDienPhapLuat"
                            v-model="formData.daiDienPhapLuat"
                            class="sys101-form-input"
                            type="text"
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
    cheDoKeToanOptions,
    errors,
    formData,
    hasChanges,
    loadCompany,
    loaiHinhDNOptions,
    onFieldChange,
    onSave,
    quanThanhPhoOptions,
    restoreOriginal,
    t,
    thangBatDauOptions,
} from './sys101.vm'
import {onMounted} from 'vue'
import {useRouter} from 'vue-router'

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

onMounted(() => {
    loadCompany()
})
</script>

<style scoped src="./sys101.style.css"></style>
