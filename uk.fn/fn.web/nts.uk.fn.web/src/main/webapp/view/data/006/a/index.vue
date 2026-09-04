<script lang="ts" setup>
/**
 * DATA006_A — criteria strip · Import → DATA006_B · Publish buttons LEFT
 */
const vm = getModel('DATA006_A');
</script>

<template>
    <app-page-layout class="data006-a-page">
        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button text="Tải mẫu đa kỳ" @click="() => vm.downloadTemplate()"/>
                    <nts-button text="Chọn tệp" @click="() => vm.openImportDialog()"/>
                    <nts-button text="Publish nháp từng kỳ đạt" @click="() => vm.publishPartial()"/>
                    <nts-button text="Tạo lỗ kỳ trống" @click="() => vm.flagGapPeriods()"/>
                    <nts-button text="Publish tất cả OK" variant="primary" @click="() => vm.publishAll()"/>
                </div>
                <div class="fn-actions__support"/>
            </div>
        </template>

        <section aria-label="Tiêu chí nạp bulk" class="data006-a-criteria uk-app-criteria-strip">
            <div class="data006-a-field">
                <nts-form-label required text="Nguồn"/>
                <nts-combo-box
                    v-model="vm.nguonBulk"
                    :options="vm.nguonBulkOptions"
                    options-text="text"
                    options-value="value"
                />
            </div>
            <div class="data006-a-field">
                <nts-form-label required text="Grain đích"/>
                <nts-radio-box-group
                    v-model="vm.grain"
                    :options="vm.grainOptions"
                    direction="horizontal"
                    options-text="text"
                    options-value="value"
                />
            </div>
            <div class="data006-a-field">
                <nts-form-label required text="Từ kỳ"/>
                <nts-text-editor v-model="vm.tuKy" :constraint="{maxLength: 10}"/>
            </div>
            <div class="data006-a-field">
                <nts-form-label required text="Đến kỳ"/>
                <nts-text-editor v-model="vm.denKy" :constraint="{maxLength: 10}"/>
            </div>
            <div class="data006-a-field">
                <nts-checkbox v-model="vm.ghiDeNhap" text="Ghi đè nháp"/>
            </div>
            <p v-if="vm.uploadedFileName" class="data006-a-criteria__meta">Tệp: {{ vm.uploadedFileName }}</p>
        </section>

        <p v-if="vm.rangeExceedsMax" class="data006-a-error">
            Dải {{ vm.tuKy }} → {{ vm.denKy }} vượt quá MaxHistory hệ thống cho grain {{ vm.grain }} — validate từ chối.
        </p>

        <p v-if="vm.lastActionMessage" class="data006-a-info">{{ vm.lastActionMessage }}</p>

        <ui-notification
            v-if="vm.hasGapPeriod"
            message="Có kỳ trống trong dải upload — dùng 'Tạo lỗ kỳ trống' để đánh dấu gap chính thức trên spine."
            storage-key="data006-gap-banner"
        />

        <section class="data006-a-section">
            <h3 class="data006-a-section__title">Preview ma trận kỳ × field</h3>
            <p v-if="vm.hasNoOkPeriods" class="data006-a-empty">Không có kỳ nào đạt validate.</p>
            <!-- T-029 v2 Phần C: width theo dữ liệu thật — dt/lnst/ts/vcsh chỉ có ✓/— (cột cờ 1 ký
                 tự, 70px đủ cho header ngắn nhất "TS"/"DT" tới dài nhất "LNST"/"VCSH"), trungVersion
                 dài nhất "Đã CERT — chặn ghi đè" (~21 ký tự). :width tổng = 100+70*4+100+220=700. -->
            <nts-grid-list
                v-else
                :columns="[
                    {key: 'periodId', header: 'Kỳ', width: 100},
                    {key: 'dt', header: 'DT', width: 70, formatter: (v) => (v ? '✓' : '—')},
                    {key: 'lnst', header: 'LNST', width: 70, formatter: (v) => (v ? '✓' : '—')},
                    {key: 'ts', header: 'TS', width: 70, formatter: (v) => (v ? '✓' : '—')},
                    {key: 'vcsh', header: 'VCSH', width: 70, formatter: (v) => (v ? '✓' : '—')},
                    {key: 'validate', header: 'Validate', width: 100},
                    {key: 'trungVersion', header: 'Trùng version?', width: 220, formatter: (v) => (v ? 'Đã CERT — chặn ghi đè' : '—')},
                ]"
                :data-source="vm.matrix"
                :width="700"
                :rows="10"
                primary-key="periodId"
            />
        </section>
    </app-page-layout>
</template>

<style src="./data006.a.style.css"></style>
