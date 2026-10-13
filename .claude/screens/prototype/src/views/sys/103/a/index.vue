<template>
    <screen-template>
        <div class="sys103">
            <!-- Header -->
            <header class="screen-header">
                <h1 class="screen-title">{{ t('SYS103_1') }}</h1>
            </header>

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
                    <select v-model="defaultAccount" class="sys103-form-select" @change="onFieldChange">
                        <option v-for="acc in bankAccounts" :key="acc.accountNumber"
                                :value="`${acc.bank} — ${acc.accountNumber}`">
                            {{ acc.bank }} — {{ acc.accountNumber }}
                        </option>
                    </select>
                </div>
            </div>

            <div class="sys103-action-bar">
                <button class="sys103-btn sys103-btn--outline" style="width: auto;" type="button" @click="handleCancel">
                    {{ t('SYS103_8') }}
                </button>
                <button class="sys103-btn sys103-btn--primary" style="width: auto;" type="button" @click="handleSave">
                    {{ t('SYS103_7') }}
                </button>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {useRouter} from 'vue-router'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {bankAccounts, defaultAccount, hasChanges, onFieldChange, onSave, restoreOriginal, t,} from './sys103.vm'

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
