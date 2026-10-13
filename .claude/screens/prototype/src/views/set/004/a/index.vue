<template>
    <screen-template :title="t('SET004_TITLE')" screen-id="SET004A">
        <div class="set004">
            <div class="container">
                <header class="cmd-bar">
                    <h1 class="cmd-bar__title">{{ t('SET004_TITLE') }}</h1>
                    <div class="cmd-bar__right">
                        <button class="btn btn--primary" @click="onSave">{{ t('SET004_SAVE') }}</button>
                    </div>
                </header>

                <div class="card">
                    <div class="card__header"><h2 class="card__title">Bảo mật</h2></div>
                    <div class="card__body">
                        <div class="form-group">
                            <label class="form-label">{{ t('SET004_2FA') }}</label>
                            <select v-model="securitySettings.twoFactorEnabled" class="form-select">
                                <option :value="true">Bật</option>
                                <option :value="false">Tắt</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">{{ t('SET004_SESSION_TIMEOUT') }}</label>
                            <input v-model="securitySettings.sessionTimeout" class="form-input" type="number"/>
                        </div>
                        <div class="form-group">
                            <label class="form-label">{{ t('SET004_PASSWORD_EXPIRY') }}</label>
                            <input v-model="securitySettings.passwordExpiry" class="form-input" type="number"/>
                        </div>
                        <div class="form-group">
                            <label class="form-label">{{ t('SET004_IP_WHITELIST') }}</label>
                            <input v-model="securitySettings.ipWhitelist" class="form-input"
                                   placeholder="192.168.1.1, 10.0.0.0"
                                   type="text"/>
                        </div>
                    </div>
                </div>
            </div>

            <div v-if="showToast" :class="'toast--' + toastType" class="toast" role="status">{{ toastMessage }}</div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {onMounted} from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {loadData, onSave, securitySettings, showToast, t, toastMessage, toastType} from './set004.vm'

onMounted(() => {
    loadData()
})
</script>
<style scoped src="./set004.style.css"></style>
