<script lang="ts" setup>
const vm = getModel('SYS103_A');
</script>

<template>
    <app-page-layout :max-width="640" align="center" class="sys103-a-page">
        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button-link text="Lưu" @click="() => vm.saveBankDefault()"/>
                    <nts-button text="Hủy" @click="() => vm.cancelEdit()"/>
                </div>
                <div class="fn-actions__support"/>
            </div>
        </template>

        <app-form-layout class="sys103-a-form">
            <ui-notification
                v-if="vm.errorMessage"
                :message="vm.errorMessage"
                storage-key="sys103-error"
            />

            <div class="sys103-a-link-row uk-app-form-row">
                <nts-link-button :action="() => vm.openCf101()">Mở cấu hình chi tiết (Cấu hình Nguồn dữ liệu Dòng
                    tiền)
                </nts-link-button>
                <nts-help-button position="right center">
                    Quản lý đầy đủ tài khoản ngân hàng tại Cấu hình Nguồn dữ liệu Dòng tiền.
                </nts-help-button>
            </div>

            <div class="sys103-a-form-stack">
                <div v-if="vm.accountOptions.length > 0" class="uk-app-form-row">
                    <nts-form-label required text="Tài khoản hiển thị mặc định trên bảng điều khiển dòng tiền"/>
                    <div class="uk-app-value-cell">
                        <nts-combo-box
                            :model-value="vm.taiKhoanMacDinh"
                            :options="vm.accountOptions"
                            options-text="label"
                            options-value="id"
                            @update:model-value="(id) => vm.selectDefaultAccount(String(id))"
                        />
                    </div>
                </div>
                <p v-else class="sys103-a-empty">
                    Chưa có tài khoản —
                    <nts-link-button :action="() => vm.openCf101()">Cấu hình CF</nts-link-button>
                </p>
            </div>
        </app-form-layout>
    </app-page-layout>
</template>

<style src="./sys103.a.style.css"></style>
