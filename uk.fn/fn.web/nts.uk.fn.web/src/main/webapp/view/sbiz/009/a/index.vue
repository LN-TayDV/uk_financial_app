<script setup lang="ts">
/** SBIZ-009 — break-even analysis: combo → [TÍNH BREAK-EVEN] → result (never auto-calculated). */
import {navigateToScreenId} from '@common/screen';
import SbizKpiStrip from '../../sbiz-kpi-strip.vue';

const vm = getModel('SBIZ009_A');
</script>

<template>
    <app-page-layout align="start" class="sbiz009-a-page">
        <section class="sbiz009-a-criteria uk-app-criteria-strip" aria-label="Chọn sản phẩm">
            <div class="uk-app-field sbiz009-a-field--product">
                <nts-form-label text="Sản phẩm"/>
                <nts-combo-box
                    :model-value="vm.selectedProductId"
                    :options="vm.productOptions"
                    options-text="title"
                    options-value="id"
                    @update:model-value="(v) => vm.selectProduct(String(v))"
                />
            </div>
            <div class="uk-app-field sbiz009-a-field--qty">
                <nts-form-label text="Sản lượng hiện tại (tuỳ chọn)"/>
                <nts-number-editor v-model="vm.currentQuantity" :min="0" :decimallength="0"/>
            </div>
            <nts-button
                text="TÍNH BREAK-EVEN"
                variant="primary"
                :disabled="!vm.selectedProduct || vm.loading"
                @click="() => vm.calculate()"
            />
        </section>

        <p v-if="vm.errorMessage" class="sbiz009-a-error">{{ vm.errorMessage }}</p>

        <template v-if="vm.result">
            <p
                class="sbiz009-a-status"
                :class="{
                    'is-profit': vm.result.status === 'PROFITABLE',
                    'is-loss': vm.result.status === 'LOSS' || vm.result.status === 'INVALID',
                }"
            >
                {{ vm.statusLabel }}
            </p>

            <p v-if="vm.result.status === 'INVALID'" class="sbiz009-a-invalid-reason">
                {{ vm.result.invalidReason }}
            </p>

            <SbizKpiStrip :items="vm.kpiItems"/>

            <section
                v-if="vm.result.status !== 'INVALID'"
                class="sbiz009-a-detail"
                aria-label="Chi tiết kết quả (MODEL RESULT)"
            >
                <p class="sbiz009-a-detail-title">
                    Kết quả tính toán (DERIVED — Formula Evaluate #137/#138/#396, không phải số liệu quan sát)
                </p>
                <p>
                    <nts-button text="Xem biểu đồ" @click="() => vm.openChart()"/>
                </p>
            </section>

            <table-chart-modal
                v-if="vm.result.status !== 'INVALID'"
                v-model="vm.chartModalOpen"
                title="Lợi nhuận theo sản lượng"
                :option="vm.chartOption"
                :width="820"
                chart-height="340px"
            />
        </template>
        <p v-else-if="!vm.errorMessage" class="sbiz009-a-empty">
            Chưa tính. Chọn sản phẩm rồi bấm "TÍNH BREAK-EVEN".
        </p>

        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__support">
                    <nts-link-button :action="() => navigateToScreenId('SBIZ001_A')">
                        Sửa chi phí / giá bán
                    </nts-link-button>
                </div>
            </div>
        </template>
    </app-page-layout>
</template>

<style src="./sbiz009.a.style.css"></style>
