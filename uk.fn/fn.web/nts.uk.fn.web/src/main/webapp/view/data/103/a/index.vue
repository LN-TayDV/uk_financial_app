<script setup lang="ts">
const vm = getModel('DATA103_A');
</script>

<template>
    <app-page-layout align="start" class="data103-a-page">
        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button text="Gửi email thử" :disabled="vm.testEmailSending" @click="() => vm.sendTestEmail()"/>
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
                    <nts-form-label text="Stale BCTC (ngày)" required/>
                    <div class="uk-app-value-cell">
                        <nts-number-editor v-model="vm.form.soNgayStaleBctc"/>
                        <nts-help-button position="right center">Mặc định 30 (quý) / 7 (tháng)</nts-help-button>
                    </div>
                </div>
                <div class="uk-app-form-row">
                    <nts-form-label text="Stale NH (ngày)" required/>
                    <div class="uk-app-value-cell">
                        <nts-number-editor v-model="vm.form.soNgayStaleBank"/>
                        <nts-help-button position="right center">Mặc định 2</nts-help-button>
                    </div>
                </div>
                <div class="uk-app-form-row">
                    <nts-form-label text="Stale AR/AP (ngày)" required/>
                    <div class="uk-app-value-cell">
                        <nts-number-editor v-model="vm.form.soNgayStaleArAp"/>
                        <nts-help-button position="right center">Mặc định 3</nts-help-button>
                    </div>
                </div>
                <div class="uk-app-form-row">
                    <nts-form-label text="Lệch BCTC–NH (%)" required/>
                    <div class="uk-app-value-cell">
                        <nts-number-editor v-model="vm.form.nguongLechTienBctcNh"/>
                    </div>
                </div>
                <div class="uk-app-form-row">
                    <nts-form-label text="Email cảnh báo" required/>
                    <div class="uk-app-value-cell">
                        <nts-text-editor v-model="vm.form.emailCanhBao"/>
                    </div>
                </div>
            </div>
        </app-form-layout>
    </app-page-layout>
</template>

<style src="./data103.a.style.css"></style>
