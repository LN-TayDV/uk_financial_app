<script setup lang="ts">
/** SBIZ-002 — A01: Hồ sơ doanh nghiệp & đơn vị tiền tệ (backend SbizStore). */
import {navigateToScreenId} from '@common/screen';

const vm = getModel('SBIZ002_A');
</script>

<template>
    <app-page-layout :max-width="720" align="center" class="sbiz002-a-page">
        <ui-notification
            v-if="vm.errorMessage"
            :message="vm.errorMessage"
            storage-key="sbiz002-error"
        />
        <app-form-layout class="sbiz002-a-form">
            <div class="uk-app-form-row">
                <nts-form-label required text="Tên doanh nghiệp"/>
                <div class="uk-app-value-cell">
                    <nts-text-editor v-model="vm.business.name"/>
                </div>
            </div>
            <div class="uk-app-form-row">
                <nts-form-label text="Loại hình"/>
                <div class="uk-app-value-cell">
                    <nts-text-editor v-model="vm.business.type"/>
                </div>
            </div>
            <div class="uk-app-form-row">
                <nts-form-label required text="Đơn vị tiền tệ"/>
                <div class="uk-app-value-cell">
                    <nts-text-editor v-model="vm.business.currency" :constraint="{maxLength: 6}"/>
                </div>
            </div>
            <div class="uk-app-form-row">
                <nts-form-label text="Ngày bắt đầu hoạt động"/>
                <div class="uk-app-value-cell">
                    <nts-text-editor v-model="vm.business.openedDate"/>
                </div>
            </div>
            <p class="sbiz002-a-provenance">
                Nguồn dữ liệu: {{ vm.business.provenance === 'SEED_DEMO' ? 'SEED_DEMO' : 'Đã nhập (USER_OBSERVED)' }}
            </p>
        </app-form-layout>

        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button text="Lưu" variant="primary" @click="() => vm.saveBusinessProfile()"/>
                </div>
                <div class="fn-actions__support">
                    <nts-link-button :action="() => navigateToScreenId('SBIZ003_A')">
                        Tiếp: Đơn vị & Danh mục
                    </nts-link-button>
                </div>
            </div>
        </template>
    </app-page-layout>
</template>

<style src="./sbiz002.a.style.css"></style>
