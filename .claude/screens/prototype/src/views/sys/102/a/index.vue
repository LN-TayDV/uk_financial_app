<template>
    <screen-template screen-id="SYS102" :title="t('SYS102_1')">
        <div class="sys102">
            <!-- Tax rates for analysis -->
            <div class="card">
                <h2 class="card__title">{{ t('SYS102_2') }}</h2>
                <div class="form-group">
                    <label class="form-label" for="cit">{{ t('SYS102_3') }} <span class="required">*</span></label>
                    <input
                        id="cit"
                        v-model.number="corporateIncomeTax"
                        class="form-input"
                        type="number"
                        step="0.1"
                    >
                    <div class="form-hint">{{ t('SYS102_4') }}</div>
                </div>
                <div class="form-group">
                    <label class="form-label" for="vat-method">{{ t('SYS102_5') }}</label>
                    <select id="vat-method" v-model="vatMethod" class="form-select">
                        <option v-for="opt in vatMethodOptions" :key="opt.value" :value="opt.value">
                            {{ t(opt.labelKey) }}
                        </option>
                    </select>
                    <div class="form-hint">{{ t('SYS102_6') }}</div>
                </div>
                <div class="form-group">
                    <label class="form-label" for="vat-period">{{ t('SYS102_7') }}</label>
                    <select id="vat-period" v-model="vatPeriod" class="form-select">
                        <option v-for="opt in vatPeriodOptions" :key="opt.value" :value="opt.value">
                            {{ t(opt.labelKey) }}
                        </option>
                    </select>
                    <div class="form-hint">{{ t('SYS102_6') }}</div>
                </div>
            </div>

            <div class="action-bar">
                <button class="btn btn--outline" type="button" @click="cancel">{{ t('SYS102_12') }}</button>
                <button class="btn btn--primary" type="button" @click="save">{{ t('SYS102_13') }}</button>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    t,
    corporateIncomeTax,
    vatMethod,
    vatPeriod,
    vatMethodOptions,
    vatPeriodOptions,
    save,
    cancel
} from './sys102.vm'
</script>

<style scoped src="./sys102.style.css"></style>
