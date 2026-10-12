<template>
    <screen-template screen-id="SYS103" :title="t('SYS103_1')">
        <div class="sys103">
            <div class="sys103-card">
                <h2 class="sys103-card__title">{{ t('SYS103_2') }}</h2>
                <div class="sys103-account-list">
                    <div v-for="acc in bankAccounts" :key="acc.accountNumber" class="sys103-account-item">
                        <div>
                            <div class="sys103-account-item__bank">{{ acc.bank }}</div>
                            <div class="sys103-account-item__number">{{ acc.accountNumber }}</div>
                        </div>
                        <span v-if="acc.isDefault" class="sys103-account-item__default">{{ t('SYS103_3') }}</span>
                    </div>
                </div>
                <button class="sys103-btn sys103-btn--outline" type="button">
                    {{ t('SYS103_4') }}
                </button>
            </div>

            <div class="sys103-card">
                <h2 class="sys103-card__title">{{ t('SYS103_5') }}</h2>
                <div class="sys103-form-group">
                    <label class="sys103-form-label">{{ t('SYS103_6') }}</label>
                    <select class="sys103-form-select" v-model="defaultAccount" @change="onFieldChange">
                        <option v-for="acc in bankAccounts" :key="acc.accountNumber" :value="`${acc.bank} — ${acc.accountNumber}`">
                            {{ acc.bank }} — {{ acc.accountNumber }}
                        </option>
                    </select>
                </div>
            </div>

            <div class="sys103-action-bar">
                <button class="sys103-btn sys103-btn--outline" type="button" @click="handleCancel" style="width: auto;">
                    {{ t('SYS103_8') }}
                </button>
                <button class="sys103-btn sys103-btn--primary" type="button" @click="handleSave" style="width: auto;">
                    {{ t('SYS103_7') }}
                </button>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import { useRouter } from 'vue-router'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    t,
    bankAccounts,
    defaultAccount,
    hasChanges,
    onFieldChange,
    onSave,
    restoreOriginal,
} from './sys103.vm'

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

<style scoped src="./sys103.style.css"></style>
