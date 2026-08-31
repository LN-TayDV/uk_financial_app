<script setup lang="ts">
const vm = getModel('FRP003_B');
</script>

<template>
    <app-page-layout align="start" class="frp003-b-page">
        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button-link text="Lưu" @click="() => vm.save()"/>
                </div>
                <div class="fn-actions__support"/>
            </div>
        </template>

        <app-form-layout class="frp003-b-form">
            <section class="frp003-b-group">
                <h3 class="frp003-b-group__title">Chi phí đặt hàng / lần</h3>
                <div class="uk-app-form-row">
                    <nts-number-editor v-model="vm.orderCostPerOrder"/>
                </div>
            </section>

            <section class="frp003-b-group">
                <h3 class="frp003-b-group__title">Chi phí lưu kho / đơn vị / kỳ</h3>
                <div class="uk-app-form-row">
                    <nts-number-editor v-model="vm.holdingCostPerUnit"/>
                </div>
            </section>

            <section class="frp003-b-group">
                <h3 class="frp003-b-group__title">Thời gian giao hàng (lead time)</h3>
                <div class="uk-app-form-row">
                    <nts-number-editor v-model="vm.leadTime"/>
                </div>
            </section>

            <section class="frp003-b-group">
                <h3 class="frp003-b-group__title">Mức phục vụ (service level)</h3>
                <div class="uk-app-form-row">
                    <nts-number-editor v-model="vm.serviceLevel"/>
                </div>
            </section>
        </app-form-layout>
    </app-page-layout>
</template>

<style src="./frp003.b.style.css"></style>
