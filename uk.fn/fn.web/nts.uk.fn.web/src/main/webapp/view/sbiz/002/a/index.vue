<script setup lang="ts">
/** SBIZ-002 — Cài đặt: Doanh nghiệp / Nguyên liệu / Đơn vị (master data, backend SbizStore). */
const vm = getModel('SBIZ002_A');
</script>

<template>
    <app-page-layout align="start" class="sbiz002-a-page">
        <ui-notification
            v-if="vm.errorMessage"
            :message="vm.errorMessage"
            storage-key="sbiz002-error"
        />

        <section class="sbiz002-a-section" aria-label="Doanh nghiệp">
            <h3 class="sbiz002-a-section__title">Hồ sơ doanh nghiệp</h3>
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
                    <nts-form-label text="Đơn vị tiền tệ"/>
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
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button text="Lưu doanh nghiệp" variant="primary" @click="() => vm.saveBusinessProfile()"/>
                </div>
                <div class="fn-actions__support"/>
            </div>
        </section>

        <section class="sbiz002-a-section" aria-label="Nguyên liệu">
            <h3 class="sbiz002-a-section__title">Danh mục nguyên liệu</h3>
            <nts-t-grid :options="vm.materialsGrid"/>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button text="Thêm nguyên liệu" @click="() => vm.addMaterial()"/>
                </div>
                <div class="fn-actions__support"/>
            </div>
        </section>

        <section class="sbiz002-a-section" aria-label="Đơn vị đo">
            <h3 class="sbiz002-a-section__title">Danh mục đơn vị đo</h3>
            <nts-t-grid :options="vm.unitsGrid"/>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button text="Thêm đơn vị" @click="() => vm.addUnit()"/>
                </div>
                <div class="fn-actions__support"/>
            </div>
        </section>
    </app-page-layout>
</template>

<style src="./sbiz002.a.style.css"></style>
