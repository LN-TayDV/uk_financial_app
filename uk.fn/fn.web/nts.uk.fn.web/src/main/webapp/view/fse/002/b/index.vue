<script setup lang="ts">
const vm = getModel('FSE002_B');
</script>

<template>
    <app-page-layout align="start" class="fse002-b-page">
        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button-link text="Lưu" @click="() => vm.save()"/>
                </div>
                <div class="fn-actions__support"/>
            </div>
        </template>

        <app-form-layout class="fse002-b-form">
            <section class="fse002-b-group">
                <h3 class="fse002-b-group__title">Xác thực 2 lớp (2FA)</h3>
                <nts-checkbox v-model="vm.twoFactorEnabled" text="Bắt buộc xác thực 2 lớp khi đăng nhập"/>
            </section>

            <section class="fse002-b-group">
                <h3 class="fse002-b-group__title">Quản lý phiên đăng nhập</h3>
                <div class="uk-app-form-row">
                    <nts-form-label text="Thời gian hết hạn phiên (phút)"/>
                    <nts-number-editor v-model="vm.sessionTimeoutMinutes" :min="5" :max="480"/>
                </div>
            </section>

            <section class="fse002-b-group">
                <h3 class="fse002-b-group__title">Nhật ký audit — chờ BE</h3>
                <nts-grid-list
                    id="fse002-b-audit-log"
                    :columns="vm.auditLogColumns"
                    :data-source="vm.auditLog"
                    primary-key="id"
                    :rows="3"
                />
            </section>
        </app-form-layout>
    </app-page-layout>
</template>

<style src="./fse002.b.style.css"></style>
