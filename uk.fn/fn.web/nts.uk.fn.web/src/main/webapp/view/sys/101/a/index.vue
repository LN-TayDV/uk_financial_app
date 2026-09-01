<script lang="ts" setup>
/**
 * SYS101_A — Pattern D DETAIL FORM (AT twin: kdw/006/c)
 * P1 canonical ref · uk-app-form-row + fn-actions--halves
 */
const vm = getModel('SYS101_A');
</script>

<template>
    <app-page-layout :max-width="720" align="center" class="sys101-a-page">
        <app-form-layout class="sys101-a-form">
            <ui-notification
                v-if="vm.errorMessage"
                :message="vm.errorMessage"
                storage-key="sys101-error"
            />

            <div class="uk-app-form-row">
                <nts-form-label required text="Tên doanh nghiệp"/>
                <div class="uk-app-value-cell">
                    <nts-text-editor v-model="vm.form.tenDoanhNghiep"/>
                </div>
            </div>
            <div class="uk-app-form-row">
                <nts-form-label required text="Mã số thuế"/>
                <div class="uk-app-value-cell">
                    <nts-text-editor v-model="vm.form.maSoThue" :constraint="{maxLength: 20}"/>
                </div>
            </div>
            <div class="uk-app-form-row">
                <nts-form-label required text="Địa chỉ trụ sở"/>
                <div class="uk-app-value-cell">
                    <nts-text-editor v-model="vm.form.diaChiTruSo"/>
                </div>
            </div>
            <div class="uk-app-form-row">
                <nts-form-label text="Ngành nghề"/>
                <div class="uk-app-value-cell">
                    <nts-text-editor v-model="vm.form.nganhNghe"/>
                </div>
            </div>
            <div class="uk-app-form-row">
                <nts-form-label required text="Loại hình doanh nghiệp"/>
                <div class="uk-app-value-cell">
                    <nts-combo-box
                        v-model="vm.form.loaiHinhDN"
                        :options="vm.loaiHinhOptions"
                        options-text="text"
                        options-value="value"
                    />
                </div>
            </div>
            <div class="uk-app-form-row">
                <nts-form-label required text="Chế độ kế toán (Thông tư)"/>
                <div class="uk-app-value-cell">
                    <nts-combo-box
                        :model-value="vm.form.cheDoKeToan"
                        :options="vm.cheDoKeToanOptions"
                        options-text="text"
                        options-value="value"
                        @update:model-value="(v) => vm.onChangeCheDoKeToan(v)"
                    />
                </div>
            </div>
            <div class="uk-app-form-row">
                <nts-form-label required text="Tháng bắt đầu năm tài chính"/>
                <div class="uk-app-value-cell">
                    <nts-number-editor
                        :decimallength="0"
                        :max="12"
                        :min="1"
                        :model-value="vm.form.namTaiChinhBatDau"
                        :width="100"
                        @update:model-value="(v) => vm.updateNamTaiChinhBatDau(Number(v))"
                    />
                </div>
            </div>
        </app-form-layout>

        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button text="Lưu" variant="primary" @click="() => vm.saveCompanyInfo()"/>
                    <nts-button text="Hủy" @click="() => vm.cancelEdit()"/>
                </div>
                <div class="fn-actions__support"/>
            </div>
        </template>
    </app-page-layout>
</template>

<style src="./sys101.a.style.css"></style>
