<script setup lang="ts">
const vm = getModel('SYS105_A');
</script>

<template>
    <app-page-layout align="center" :max-width="640" class="sys105-a-page">
        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button-link text="Lưu" @click="() => vm.saveCurrentPeriod()"/>
                    <nts-button text="Hủy" @click="() => vm.cancelEdit()"/>
                </div>
                <div class="fn-actions__support"/>
            </div>
        </template>

        <app-form-layout class="sys105-a-form">
            <ui-notification
                v-if="vm.errorMessage"
                :message="vm.errorMessage"
                storage-key="sys105-error"
            />

            <div class="sys105-a-form-stack">
                <div class="uk-app-form-row">
                    <nts-form-label text="Kỳ đang xem" required/>
                    <div class="uk-app-value-cell">
                        <nts-combo-box
                            :model-value="vm.kyHienTai"
                            :options="vm.periodSpine"
                            options-text="label"
                            options-value="id"
                            @update:model-value="(id) => vm.selectPeriod(String(id))"
                        />
                    </div>
                </div>

                <div class="uk-app-form-row">
                    <nts-form-label text="Trạng thái dữ liệu kỳ"/>
                    <div class="uk-app-value-cell">
                        <span
                            :class="`sys105-a-badge sys105-a-badge--${vm.trangThaiHienTai === 'DAY_DU' ? 'ok' : vm.trangThaiHienTai === 'THIEU' ? 'warn' : 'muted'}`"
                        >
                            {{ vm.trangThaiLabel }}
                        </span>
                    </div>
                </div>

                <div class="uk-app-form-row">
                    <nts-form-label text="Hạn nộp BCTC năm (tuỳ chọn)"/>
                    <div class="uk-app-value-cell">
                        <nts-date-picker
                            :model-value="vm.hanNopBCTCNam"
                            @update:model-value="(v) => vm.updateDeadline(v as string | null)"
                        />
                    </div>
                </div>
            </div>
        </app-form-layout>
    </app-page-layout>
</template>

<style src="./sys105.a.style.css"></style>
