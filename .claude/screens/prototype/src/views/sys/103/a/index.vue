<template>
    <screen-template screen-id="SYS103" :title="t('SYS103_1')">
        <div class="sys103">
            <!-- Liquidity source accounts -->
            <div class="card">
                <h2 class="card__title">{{ t('SYS103_2') }}</h2>
                <div class="account-list">
                    <div v-for="acc in accounts" :key="acc.accountNumber" class="account-item">
                        <div class="account-item__info">
                            <div class="account-item__bank">{{ acc.bank }}</div>
                            <div class="account-item__number">{{ acc.accountNumber }}</div>
                        </div>
                        <span v-if="acc.isDefault" class="account-item__default">{{ t('SYS103_3') }}</span>
                    </div>
                </div>
                <button class="btn btn--outline btn--block" type="button" @click="openDetailConfig">
                    {{ t('SYS103_4') }}
                </button>
            </div>

            <!-- Default account -->
            <div class="card">
                <h2 class="card__title">{{ t('SYS103_5') }}</h2>
                <div class="form-group">
                    <label class="form-label" for="default-account">{{ t('SYS103_6') }}</label>
                    <select id="default-account" v-model="defaultAccount" class="form-select">
                        <option v-for="acc in accounts" :key="acc.accountNumber" :value="acc.accountNumber">
                            {{ acc.bank }} — {{ acc.accountNumber }}
                        </option>
                    </select>
                </div>
            </div>

            <div class="action-bar">
                <button class="btn btn--outline" type="button" @click="cancel">{{ t('SYS103_7') }}</button>
                <button class="btn btn--primary" type="button" @click="save">{{ t('SYS103_8') }}</button>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    t,
    accounts,
    defaultAccount,
    openDetailConfig,
    save,
    cancel
} from './sys103.vm'
</script>

<style scoped src="./sys103.style.css"></style>
