<script lang="ts" setup>
const vm = getModel('DATA103_A');
</script>

<template>
    <app-page-layout align="start" class="data103-a-page">
        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button :disabled="vm.testEmailSending" text="Gửi email thử" @click="() => vm.sendTestEmail()"/>
                    <nts-button-link text="Lưu" @click="() => vm.saveThresholds()"/>
                    <nts-button text="Hủy" @click="() => vm.cancelEdit()"/>
                </div>
                <div class="fn-actions__support"/>
            </div>
        </template>

        <app-form-layout class="data103-a-form">
            <ui-notification
                v-if="vm.errorMessage"
                :message="vm.errorMessage"
                storage-key="data103-error"
            />

            <div class="data103-a-form-stack">
                <div class="uk-app-form-row">
                    <nts-form-label required text="Stale BCTC (ngày)"/>
                    <div class="uk-app-value-cell">
                        <nts-number-editor v-model="vm.form.soNgayStaleBctc"/>
                        <nts-help-button position="right center">Mặc định 30 (quý) / 7 (tháng)</nts-help-button>
                    </div>
                </div>
                <div class="uk-app-form-row">
                    <nts-form-label required text="Stale NH (ngày)"/>
                    <div class="uk-app-value-cell">
                        <nts-number-editor v-model="vm.form.soNgayStaleBank"/>
                        <nts-help-button position="right center">Mặc định 2</nts-help-button>
                    </div>
                </div>
                <div class="uk-app-form-row">
                    <nts-form-label required text="Stale AR/AP (ngày)"/>
                    <div class="uk-app-value-cell">
                        <nts-number-editor v-model="vm.form.soNgayStaleArAp"/>
                        <nts-help-button position="right center">Mặc định 3</nts-help-button>
                    </div>
                </div>
                <div class="uk-app-form-row">
                    <nts-form-label required text="Lệch BCTC–NH (%)"/>
                    <div class="uk-app-value-cell">
                        <nts-number-editor v-model="vm.form.nguongLechTienBctcNh"/>
                    </div>
                </div>
                <div class="uk-app-form-row">
                    <nts-form-label required text="Email cảnh báo"/>
                    <div class="uk-app-value-cell">
                        <nts-text-editor v-model="vm.form.emailCanhBao"/>
                    </div>
                </div>
            </div>
        </app-form-layout>
    </app-page-layout>
</template>

<style src="./data103.a.style.css"></style>
