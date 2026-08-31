<script setup lang="ts">
const vm = getModel('FST001_B');
</script>

<template>
    <app-page-layout align="start" class="fst001-b-page">
        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button-link text="Lưu" @click="() => vm.save()"/>
                </div>
                <div class="fn-actions__support"/>
            </div>
        </template>

        <app-form-layout class="fst001-b-form">
            <section class="fst001-b-group">
                <h3 class="fst001-b-group__title">Biến cân bằng (Plug)</h3>
                <nts-radio-box-group
                    v-model="vm.plugVariable"
                    :options="[
                        {value: 'short-term-loan', text: 'Vay ngắn hạn'},
                        {value: 'cash-reduction', text: 'Giảm tiền mặt'},
                    ]"
                    options-text="text"
                    options-value="value"
                />
            </section>

            <section class="fst001-b-group">
                <h3 class="fst001-b-group__title">Tỷ lệ chi trả cổ tức (d)</h3>
                <div class="uk-app-form-row">
                    <nts-number-editor v-model="vm.dividendPayoutRatio"/>
                </div>
            </section>

            <section class="fst001-b-group">
                <h3 class="fst001-b-group__title">Tỷ trọng VCSH mục tiêu</h3>
                <div class="uk-app-form-row">
                    <nts-number-editor v-model="vm.targetEquityRatio"/>
                </div>
            </section>
        </app-form-layout>
    </app-page-layout>
</template>

<style src="./fst001.b.style.css"></style>
