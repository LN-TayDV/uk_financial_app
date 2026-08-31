<script setup lang="ts">
const vm = getModel('FRP003_A');
</script>

<template>
    <app-page-layout align="start" class="frp003-a-page">
        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button text="Tải lại" disabled title="Chờ BE"/>
                </div>
                <div class="fn-actions__support"/>
            </div>
        </template>

        <nts-tab-panel v-model="vm.activeTab" :data-source="vm.tabs" direction="vertical">
            <div v-if="vm.activeTab === 'ccc'" class="frp003-a-panel">
                <div class="uk-app-form-row">
                    <nts-form-label text="Kỳ tồn kho (ngày)"/>
                    <nts-number-editor v-model="vm.inventoryPeriod"/>
                </div>
                <div class="uk-app-form-row">
                    <nts-form-label text="Kỳ thu tiền (ngày)"/>
                    <nts-number-editor v-model="vm.receivablePeriod"/>
                </div>
                <div class="uk-app-form-row">
                    <nts-form-label text="Kỳ trả tiền (ngày)"/>
                    <nts-number-editor v-model="vm.payablePeriod"/>
                </div>
                <div class="frp003-a-panel__result">
                    <nts-form-label text="Chu kỳ chuyển đổi tiền mặt (CCC)"/>
                    <span>— (chờ BE)</span>
                </div>
            </div>

            <div v-if="vm.activeTab === 'cong-no'" class="frp003-a-panel">
                <div class="uk-app-form-row">
                    <nts-form-label text="Kỳ thu tiền bình quân (DSO)"/>
                    <nts-number-editor v-model="vm.dso"/>
                </div>
                <div class="uk-app-form-row">
                    <nts-form-label text="Kỳ trả tiền bình quân (DPO)"/>
                    <nts-number-editor v-model="vm.dpo"/>
                </div>
            </div>

            <div v-if="vm.activeTab === 'ton-kho'" class="frp003-a-panel">
                <div class="uk-app-form-row">
                    <nts-form-label text="Giá trị tồn kho bình quân"/>
                    <nts-number-editor v-model="vm.avgInventoryValue"/>
                </div>
                <div class="uk-app-form-row">
                    <nts-form-label text="Vòng quay tồn kho"/>
                    <nts-number-editor v-model="vm.inventoryTurnover"/>
                </div>
            </div>

            <div v-if="vm.activeTab === 'han-muc-tin-dung'" class="frp003-a-panel">
                <div class="uk-app-form-row">
                    <nts-form-label text="Căn cứ xác định hạn mức"/>
                    <nts-combo-box
                        v-model="vm.creditLimitBasis"
                        :options="[
                            {value: 'inventory-receivable', text: 'Theo tồn kho/công nợ'},
                        ]"
                        options-text="text"
                        options-value="value"
                    />
                </div>
                <div class="uk-app-form-row">
                    <nts-form-label text="Hạn mức tín dụng đề xuất"/>
                    <nts-number-editor v-model="vm.proposedCreditLimit"/>
                </div>
            </div>

            <div v-if="vm.activeTab === 'eoq'" class="frp003-a-panel">
                <div class="uk-app-form-row">
                    <nts-form-label text="Nhu cầu hàng năm"/>
                    <nts-number-editor v-model="vm.annualDemand"/>
                </div>
                <div class="uk-app-form-row">
                    <nts-form-label text="Chi phí đặt hàng / lần"/>
                    <nts-number-editor v-model="vm.orderCost"/>
                </div>
                <div class="uk-app-form-row">
                    <nts-form-label text="Chi phí lưu kho / đơn vị / kỳ"/>
                    <nts-number-editor v-model="vm.holdingCost"/>
                </div>
                <div class="frp003-a-panel__result">
                    <nts-form-label text="Sản lượng đặt hàng kinh tế (EOQ)"/>
                    <span>— (chờ BE)</span>
                </div>
            </div>

            <div v-if="vm.activeTab === 'ton-kho-an-toan'" class="frp003-a-panel">
                <div class="uk-app-form-row">
                    <nts-form-label text="Nhu cầu bình quân / ngày"/>
                    <nts-number-editor v-model="vm.avgDemand"/>
                </div>
                <div class="uk-app-form-row">
                    <nts-form-label text="Thời gian giao hàng (lead time, ngày)"/>
                    <nts-number-editor v-model="vm.leadTime"/>
                </div>
                <div class="uk-app-form-row">
                    <nts-form-label text="Tồn kho an toàn"/>
                    <nts-number-editor v-model="vm.safetyStock"/>
                </div>
                <div class="frp003-a-panel__result">
                    <nts-form-label text="Điểm đặt hàng lại (ROP)"/>
                    <span>— (chờ BE)</span>
                </div>
            </div>
        </nts-tab-panel>
    </app-page-layout>
</template>

<style src="./frp003.a.style.css"></style>
