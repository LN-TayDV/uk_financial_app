<script setup lang="ts">
const vm = getModel('FRS001_C');
</script>

<template>
    <app-page-layout align="start" class="frs001-c-page">
        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button-link text="Lưu" @click="() => vm.save()"/>
                </div>
                <div class="fn-actions__support"/>
            </div>
        </template>

        <app-form-layout class="frs001-c-form">
            <section class="frs001-c-group">
                <h3 class="frs001-c-group__title">Bật/tắt áp dụng trần</h3>
                <nts-checkbox v-model="vm.capApplied" text="Áp dụng trần lãi vay được trừ"/>
            </section>

            <section class="frs001-c-group">
                <h3 class="frs001-c-group__title">Khai báo giao dịch liên kết</h3>
                <nts-checkbox v-model="vm.hasRelatedPartyTransaction" text="Doanh nghiệp có giao dịch liên kết (GDLK)"/>
            </section>

            <section class="frs001-c-group">
                <h3 class="frs001-c-group__title">Phiên bản áp dụng</h3>
                <div class="uk-app-form-row">
                    <nts-combo-box
                        v-model="vm.decreeVersion"
                        :options="vm.decreeVersionOptions"
                        options-text="text"
                        options-value="value"
                    />
                </div>
            </section>

            <section class="frs001-c-group">
                <h3 class="frs001-c-group__title">Số kỳ chuyển phần lãi vay vượt</h3>
                <div class="uk-app-form-row">
                    <nts-form-label text="Số kỳ chuyển (mặc định 5)"/>
                    <nts-number-editor v-model="vm.excessInterestCarryPeriods"/>
                </div>
            </section>
        </app-form-layout>
    </app-page-layout>
</template>

<style src="./frs001.c.style.css"></style>
