<script setup lang="ts">
const vm = getModel('FRS004_B');
</script>

<template>
    <app-page-layout align="start" class="frs004-b-page">
        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button-link text="Lưu" @click="() => vm.save()"/>
                </div>
                <div class="fn-actions__support"/>
            </div>
        </template>

        <app-form-layout class="frs004-b-form">
            <section class="frs004-b-group">
                <h3 class="frs004-b-group__title">Ngưỡng vùng Z' (Lớp 1 — định lượng)</h3>
                <div class="frs004-b-group__grid">
                    <div class="uk-app-form-row">
                        <nts-form-label text="Ngưỡng vùng an toàn (Z' ≥)"/>
                        <nts-number-editor v-model="vm.zSafeThreshold"/>
                    </div>
                    <div class="uk-app-form-row">
                        <nts-form-label text="Ngưỡng vùng xám (Z' ≥)"/>
                        <nts-number-editor v-model="vm.zGreyThreshold"/>
                    </div>
                    <div class="uk-app-form-row">
                        <nts-form-label text="Ngưỡng vùng nguy hiểm (Z' <)"/>
                        <nts-number-editor v-model="vm.zDangerThreshold"/>
                    </div>
                </div>
            </section>

            <section class="frs004-b-group">
                <h3 class="frs004-b-group__title">Lớp 2 — pháp lý cứng</h3>
                <div class="uk-app-form-row">
                    <nts-form-label text="Số ngày quá hạn kích hoạt (mặc định 90 ngày ≈ 3 tháng)"/>
                    <nts-number-editor v-model="vm.overdueDaysTrigger"/>
                </div>
                <div class="uk-app-form-row">
                    <nts-form-label text="Nguồn dữ liệu nợ đến hạn"/>
                    <nts-combo-box
                        v-model="vm.overdueDataSource"
                        :options="vm.overdueDataSourceOptions"
                        options-text="text"
                        options-value="value"
                    />
                </div>
            </section>
        </app-form-layout>
    </app-page-layout>
</template>

<style src="./frs004.b.style.css"></style>
