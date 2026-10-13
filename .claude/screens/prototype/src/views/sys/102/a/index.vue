<template>
    <screen-template>
        <div class="sys102">
            <!-- Header -->
            <header class="screen-header">
                <h1 class="screen-title">{{ t('SYS102_1') }}</h1>
            </header>

            <div class="sys102-card">
                <h2 class="sys102-card__title">{{ t('SYS102_2') }}</h2>

                <div class="sys102-form-group">
                    <label class="sys102-form-label">
                        {{ t('SYS102_3') }}
                        <span class="sys102-required">*</span>
                    </label>
                    <input
                        v-model.number="taxRate"
                        class="sys102-form-input"
                        step="0.1"
                        type="number"
                        @change="onFieldChange"
                    />
                    <div class="sys102-form-hint">{{ t('SYS102_4') }}</div>
                </div>

                <div class="sys102-form-group">
                    <label class="sys102-form-label">{{ t('SYS102_5') }}</label>
                    <select v-model="vatMethod" class="sys102-form-select" @change="onFieldChange">
                        <option value="deduction">{{ t('SYS102_7') }}</option>
                        <option value="direct">{{ t('SYS102_8') }}</option>
                    </select>
                    <div class="sys102-form-hint">{{ t('SYS102_6') }}</div>
                </div>

                <div class="sys102-form-group">
                    <label class="sys102-form-label">{{ t('SYS102_9') }}</label>
                    <select v-model="vatPeriod" class="sys102-form-select" @change="onFieldChange">
                        <option value="monthly">{{ t('SYS102_10') }}</option>
                        <option value="quarterly">{{ t('SYS102_11') }}</option>
                    </select>
                    <div class="sys102-form-hint">{{ t('SYS102_6') }}</div>
                </div>
            </div>

            <div class="sys102-action-bar">
                <button class="sys102-btn sys102-btn--outline" type="button" @click="handleCancel">
                    {{ t('SYS102_13') }}
                </button>
                <button class="sys102-btn sys102-btn--primary" type="button" @click="handleSave">
                    {{ t('SYS102_12') }}
                </button>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {useRouter} from 'vue-router'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {hasChanges, onFieldChange, onSave, restoreOriginal, t, taxRate, vatMethod, vatPeriod,} from './sys102.vm'

const router = useRouter()

function handleSave() {
    if (onSave()) {
        router.back()
    }
}

function handleCancel() {
    if (hasChanges.value) {
        if (confirm('Bạn có thay đổi chưa lưu. Hủy bỏ?')) {
            restoreOriginal()
            router.back()
        }
    } else {
        router.back()
    }
}
</script>

<style scoped src="./sys102.style.css"></style>
