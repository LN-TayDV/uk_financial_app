<template>
    <screen-template>
        <div class="sys105">
            <!-- Header -->
            <header class="screen-header">
                <div>
                    <h1 class="screen-title">{{ t('SYS105_1') }}</h1>
                    <p class="screen-subtitle">{{ t('SYS105_2') }}</p>
                </div>
                <div class="screen-actions">
                    <span :class="`sys105-status--${status}`" class="sys105-status">{{ t('SYS105_5') }}</span>
                    <button class="sys105-btn sys105-btn--outline" @click="exportExcel">{{ t('SYS105_3') }}</button>
                    <button class="sys105-btn sys105-btn--primary" @click="refresh">{{ t('SYS105_4') }}</button>
                </div>
            </header>

            <div class="sys105-wire-block">
                <div class="sys105-wire-block__label">Wire — SPEC §4</div>
                <div class="sys105-wire-block__content">-- Kỳ phân tích & báo cáo
                    ----------------------------------------------------------
                    - Kỳ hiện tại *:
                    <mark>{{ currentPeriod }}</mark>
                    Trạng thái:
                    <mark>{{ status === 'draft' ? 'Có BCTC / Thiếu / Stale' : 'Sẵn sàng' }}</mark>
                    (readonly) -
                    - Hạn nộp BCTC năm (nhắc lịch, tuỳ chọn):
                    <mark>{{ deadline || '__/__/____' }}</mark>
                    -
                    -
                    <mark>Lưu</mark>
                    <mark>Hủy</mark>
                    -
                    ------------------------------------------------------------------------------------
                </div>
            </div>

            <div class="sys105-placeholder">
                <div class="sys105-placeholder__icon">🎨</div>
                <div class="sys105-placeholder__title">HTML mẫu — thiết kế chi tiết</div>
                <div class="sys105-placeholder__desc">Cần triển khai đầy đủ theo wire + entity/domain/i18n</div>
            </div>

            <div class="sys105-filters">
                <div class="sys105-filter-control">
                    <label>Từ ngày</label>
                    <input type="date"/>
                </div>
                <div class="sys105-filter-control">
                    <label>Đến ngày</label>
                    <input type="date"/>
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {currentPeriod, deadline, status, t, exportExcel, refresh} from './sys105.vm'
</script>

<style scoped src="./sys105.style.css"></style>
