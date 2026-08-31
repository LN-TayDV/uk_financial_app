<script setup lang="ts">
const vm = getModel('FRS001_B');
</script>

<template>
    <app-page-layout align="start" class="frs001-b-page">
        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button-link text="Lưu" @click="() => vm.save()"/>
                </div>
                <div class="fn-actions__support"/>
            </div>
        </template>

        <app-form-layout class="frs001-b-form">
            <section class="frs001-b-group">
                <h3 class="frs001-b-group__title">Ngưỡng cảnh báo D/E, TIE, DOL, DFL</h3>
                <div class="frs001-b-group__grid">
                    <div class="uk-app-form-row">
                        <nts-form-label text="Ngưỡng cảnh báo D/E"/>
                        <nts-number-editor v-model="vm.deWarningThreshold"/>
                    </div>
                    <div class="uk-app-form-row">
                        <nts-form-label text="Ngưỡng cảnh báo TIE"/>
                        <nts-number-editor v-model="vm.tieWarningThreshold"/>
                    </div>
                    <div class="uk-app-form-row">
                        <nts-form-label text="Ngưỡng cảnh báo DOL"/>
                        <nts-number-editor v-model="vm.dolWarningThreshold"/>
                    </div>
                    <div class="uk-app-form-row">
                        <nts-form-label text="Ngưỡng cảnh báo DFL"/>
                        <nts-number-editor v-model="vm.dflWarningThreshold"/>
                    </div>
                </div>
            </section>

            <section class="frs001-b-group">
                <h3 class="frs001-b-group__title">D/E tham chiếu ngành</h3>
                <div class="uk-app-form-row">
                    <nts-form-label text="D/E tham chiếu ngành"/>
                    <nts-number-editor v-model="vm.industryDeReference"/>
                </div>
            </section>

            <section class="frs001-b-group">
                <h3 class="frs001-b-group__title">Mốc D/E = 3 (QĐ 13/2018)</h3>
                <div class="uk-app-form-row">
                    <nts-form-label text="Mốc D/E cảnh báo điều kiện vượt hạn mức tín dụng"/>
                    <nts-number-editor v-model="vm.creditLimitDeMilestone"/>
                </div>
            </section>
        </app-form-layout>
    </app-page-layout>
</template>

<style src="./frs001.b.style.css"></style>
