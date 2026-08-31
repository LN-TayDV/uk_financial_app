<script setup lang="ts">
const vm = getModel('SYS106_A');
</script>

<template>
    <app-page-layout align="center" :max-width="560" class="sys106-a-page">
        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button-link text="Lưu" @click="() => vm.saveLocale()"/>
                    <nts-button text="Hủy" @click="() => vm.cancelEdit()"/>
                </div>
                <div class="fn-actions__support"/>
            </div>
        </template>

        <app-form-layout class="sys106-a-form">
            <div class="sys106-a-form-stack">
                <div class="uk-app-form-row">
                    <nts-form-label text="Ngôn ngữ"/>
                    <div class="uk-app-value-cell">
                        <span class="sys106-a-readonly-label">{{ vm.ngonNgu }}</span>
                    </div>
                </div>
                <div class="uk-app-form-row">
                    <nts-form-label text="Định dạng ngày"/>
                    <div class="uk-app-value-cell">
                        <span class="sys106-a-readonly-label">{{ vm.dinhDangNgay }}</span>
                    </div>
                </div>
                <div class="uk-app-form-row">
                    <nts-form-label text="Định dạng tiền"/>
                    <div class="uk-app-value-cell">
                        <span class="sys106-a-readonly-label">{{ vm.dinhDangTien }}</span>
                    </div>
                </div>
                <div class="uk-app-form-row">
                    <nts-form-label text="Đơn vị tiền mặc định" required/>
                    <div class="uk-app-value-cell">
                        <nts-combo-box
                            :model-value="vm.donViTienMacDinh"
                            :options="vm.donViTienOptions"
                            options-text="text"
                            options-value="value"
                            @update:model-value="(v) => vm.selectCurrency(String(v))"
                        />
                    </div>
                </div>
            </div>
        </app-form-layout>
    </app-page-layout>
</template>

<style src="./sys106.a.style.css"></style>
