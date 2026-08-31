<script setup lang="ts">
const vm = getModel('FRP002_B');
</script>

<template>
    <app-page-layout align="start" class="frp002-b-page">
        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button-link text="Lưu" @click="() => vm.save()"/>
                </div>
                <div class="fn-actions__support"/>
            </div>
        </template>

        <app-form-layout class="frp002-b-form">
            <section class="frp002-b-group">
                <h3 class="frp002-b-group__title">Chi phí giao dịch mua/bán CK ngắn hạn</h3>
                <div class="uk-app-form-row">
                    <nts-number-editor v-model="vm.transactionCost"/>
                </div>
            </section>

            <section class="frp002-b-group">
                <h3 class="frp002-b-group__title">Phương sai dòng tiền ngày</h3>
                <div class="uk-app-form-row">
                    <nts-number-editor v-model="vm.dailyCashFlowVariance"/>
                </div>
            </section>

            <section class="frp002-b-group">
                <h3 class="frp002-b-group__title">Lãi suất cơ hội (i)</h3>
                <div class="uk-app-form-row">
                    <nts-number-editor v-model="vm.opportunityCost"/>
                </div>
            </section>

            <section class="frp002-b-group">
                <h3 class="frp002-b-group__title">Giới hạn dưới tiền mặt (min)</h3>
                <div class="uk-app-form-row">
                    <nts-number-editor v-model="vm.minCashBalance"/>
                </div>
            </section>

            <section class="frp002-b-group">
                <h3 class="frp002-b-group__title">Kết nối dữ liệu</h3>
                <div class="uk-app-form-row">
                    <nts-combo-box
                        v-model="vm.dataSource"
                        :options="[{value: 'frp-001-c', text: 'Dùng chung cấu hình dòng tiền'}]"
                        options-text="text"
                        options-value="value"
                    />
                </div>
            </section>
        </app-form-layout>
    </app-page-layout>
</template>

<style src="./frp002.b.style.css"></style>
