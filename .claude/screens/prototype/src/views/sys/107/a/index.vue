<template>
    <screen-template>
        <div class="sys107">
            <!-- Header -->
            <header class="screen-header">
                <div>
                    <h1 class="screen-title">{{ t('SYS107_1') }}</h1>
                    <p class="screen-subtitle">{{ t('SYS107_2') }}</p>
                </div>
                <div class="screen-actions">
                    <span :class="`sys107-status--${status}`" class="sys107-status">{{ t('SYS107_5') }}</span>
                    <button class="sys107-btn sys107-btn--outline" @click="exportExcel">{{ t('SYS107_3') }}</button>
                    <button class="sys107-btn sys107-btn--primary" @click="refresh">{{ t('SYS107_4') }}</button>
                </div>
            </header>

            <div class="sys107-wire-block">
                <div class="sys107-wire-block__label">{{ t('SYS107A_WIRE_SPEC_4') }}</div>
                <div class="sys107-wire-block__content">-- Ngôn ngữ & định dạng
                    -------------------------------------------------------------
                    - Ngôn ngữ: Tiếng Việt (readonly MVP) -
                    - Định dạng ngày: dd/MM/yyyy (readonly) -
                    - Định dạng tiền: #.### ₫ (readonly) -
                    - Đơn vị tiền mặc định:
                    <mark>{{ t('SYS107A_VND') }}</mark>
                    -
                    -
                    <mark>{{ t('SYS107A_L_U') }}</mark>
                    <mark>{{ t('SYS107A_H_Y') }}</mark>
                    -
                    --------------------------------------------------------------------------------------
                </div>
            </div>

            <div class="sys107-placeholder">
                <div class="sys107-placeholder__icon">🎨</div>
                <div class="sys107-placeholder__title">{{ t('SYS107A_HTML_M_U_THI_T_K_CHI') }}</div>
                <div class="sys107-placeholder__desc">{{ t('SYS107A_C_N_TRI_N_KHAI_Y_THE') }}</div>
            </div>

            <div class="sys107-filters">
                <div class="sys107-filter-control">
                    <label>{{ t('SYS107A_T_NG_Y') }}</label>
                    <input type="date"/>
                </div>
                <div class="sys107-filter-control">
                    <label>{{ t('SYS107A_N_NG_Y') }}</label>
                    <input type="date"/>
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {status, t, exportExcel, refresh} from './sys107.vm'
</script>

<style scoped src="./sys107.style.css"></style>
