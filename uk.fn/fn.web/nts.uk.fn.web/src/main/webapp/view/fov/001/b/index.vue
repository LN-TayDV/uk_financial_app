<script setup lang="ts">
const vm = getModel('FOV001_B');
</script>

<template>
    <app-page-layout align="start" class="fov001-b-page">
        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button-link text="Lưu" @click="() => vm.save()"/>
                </div>
                <div class="fn-actions__support"/>
            </div>
        </template>

        <app-form-layout class="fov001-b-form">
            <section class="fov001-b-group">
                <h3 class="fov001-b-group__title">Bật/tắt đèn tín hiệu</h3>
                <div class="fov001-b-checkboxes">
                    <nts-checkbox v-model="vm.signalEnabled.liquidity" text="Thanh khoản"/>
                    <nts-checkbox v-model="vm.signalEnabled.efficiency" text="Hiệu quả"/>
                    <nts-checkbox v-model="vm.signalEnabled.leverage" text="Đòn bẩy"/>
                    <nts-checkbox v-model="vm.signalEnabled.profitability" text="Sinh lời"/>
                    <nts-checkbox v-model="vm.signalEnabled.compliance" text="Tuân thủ pháp lý"/>
                </div>
            </section>

            <section class="fov001-b-group">
                <h3 class="fov001-b-group__title">Kênh nhận cảnh báo</h3>
                <nts-radio-box-group
                    v-model="vm.notifyChannel"
                    :options="[
                        {value: 'in-app', text: 'Trong ứng dụng'},
                        {value: 'email', text: 'Email'},
                        {value: 'both', text: 'Cả hai'},
                    ]"
                    options-text="text"
                    options-value="value"
                />
            </section>

            <section class="fov001-b-group">
                <h3 class="fov001-b-group__title">Kỳ so sánh mặc định</h3>
                <nts-combo-box
                    v-model="vm.defaultComparePeriod"
                    :options="[
                        {value: 'previous-period', text: 'Kỳ liền trước'},
                        {value: 'same-period-last-year', text: 'Cùng kỳ năm trước'},
                    ]"
                    options-text="text"
                    options-value="value"
                />
            </section>
        </app-form-layout>
    </app-page-layout>
</template>

<style src="./fov001.b.style.css"></style>
