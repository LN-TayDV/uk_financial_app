<template>
    <screen-template :title="t('SYS107_2')" screen-id="SYS107">
        <div class="sys107">
            <div class="sys107-header">
                <div>
                    <div class="sys107-header__title">{{ t('SYS107_1') }}</div>
                    <div class="sys107-header__meta">{{ t('SYS107_2') }}</div>
                </div>
                <div class="sys107-header-actions">
                    <span :class="`sys107-status--${status}`" class="sys107-status">{{ t('SYS107_5') }}</span>
                    <button class="sys107-btn sys107-btn--outline">{{ t('SYS107_3') }}</button>
                    <button class="sys107-btn sys107-btn--primary">{{ t('SYS107_4') }}</button>
                </div>
            </div>

            <div class="sys107-wire-block">
                <div class="sys107-wire-block__label">Wire — SPEC §4</div>
                <div class="sys107-wire-block__content">-- Ngôn ngữ & định dạng
                    -------------------------------------------------------------
                    - Ngôn ngữ: Tiếng Việt (readonly MVP) -
                    - Định dạng ngày: dd/MM/yyyy (readonly) -
                    - Định dạng tiền: #.### ₫ (readonly) -
                    - Đơn vị tiền mặc định:
                    <mark>VND ▼</mark>
                    -
                    -
                    <mark>Lưu</mark>
                    <mark>Hủy</mark>
                    -
                    --------------------------------------------------------------------------------------
                </div>
            </div>

            <div class="sys107-placeholder">
                <div class="sys107-placeholder__icon">🎨</div>
                <div class="sys107-placeholder__title">HTML mẫu — thiết kế chi tiết</div>
                <div class="sys107-placeholder__desc">Cần triển khai đầy đủ theo wire + entity/domain/i18n</div>
            </div>

            <div class="sys107-filters">
                <div class="sys107-filter-control">
                    <label>Từ ngày</label>
                    <input type="date"/>
                </div>
                <div class="sys107-filter-control">
                    <label>Đến ngày</label>
                    <input type="date"/>
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {status, t} from './sys107.vm'
</script>

<style scoped src="./sys107.style.css"></style>
