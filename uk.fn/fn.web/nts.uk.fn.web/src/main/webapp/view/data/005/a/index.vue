<script lang="ts" setup>
/**
 * DATA005_A — RULE 1.1 buttons-only · chart→modal · CF-02 link RIGHT
 */
import {ref} from 'vue';
import {formatMoneyCompact} from 'nts.uk.vue.web';

const vm = getModel('DATA005_A');
const chartOpen = ref(false);
</script>

<template>
    <app-page-layout class="data005-a-page">
        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button text="Tải mẫu" @click="() => vm.downloadSample()"/>
                    <nts-button
                        text="Import"
                        @click="() => (vm.activeTab === 'loans' ? vm.importLoans() : vm.importRecurring())"
                    />
                    <nts-button
                        text="Thêm dòng"
                        @click="() => (vm.activeTab === 'loans' ? vm.addLoanRow() : vm.addRecurringRow())"
                    />
                    <nts-button text="Publish nháp drivers" variant="primary" @click="() => vm.publishDraft()"/>
                    <nts-button text="Biểu đồ" @click="() => (chartOpen = true)"/>
                </div>
                <div class="fn-actions__support">
                    <nts-link-button :action="() => vm.goToCf02()">Xem trên dòng tiền thu/chi</nts-link-button>
                </div>
            </div>
        </template>

        <section aria-label="Trạng thái" class="data005-a-criteria">
            <p class="data005-a-criteria__meta">
                Trạng thái: {{ vm.published ? 'Đã publish' : 'Nháp' }}
            </p>
        </section>

        <p v-if="vm.importErrorCount > 0" class="data005-a-error">
            {{ vm.importErrorCount }} dòng lỗi — [Xuất lỗi] / xem V-DRV.
        </p>
        <p v-if="vm.duplicateLoanWarning" class="data005-a-error">Dòng trùng — kiểm tra lại.</p>

        <ui-notification
            v-if="vm.pastDueWarnLoans.length > 0"
            :message="`${vm.pastDueWarnLoans.length} khoản vay đã quá hạn (dueDate quá khứ, trạng thái Due) — kiểm tra lại trước khi publish.`"
            storage-key="data005-past-due-warn"
        />

        <p v-if="vm.hasNoDrivers" class="data005-a-empty">
            Chưa có lịch vay/chi định kỳ — dòng tiền thu/chi có thể thiếu chi chắc.
        </p>

        <nts-tab-panel v-else v-model="vm.activeTab" :data-source="vm.tabs" direction="vertical">
            <div v-if="vm.activeTab === 'loans'" class="data005-a-panel">
                <nts-grid-list
                    v-if="vm.loans.length > 0"
                    :columns="[
                        {key: 'loanId', header: 'Hợp đồng vay'},
                        {key: 'bankName', header: 'Ngân hàng'},
                        {key: 'dueDate', header: 'Ngày đến hạn'},
                        {key: 'principal', header: 'Gốc (₫)', formatter: (v) => v.toLocaleString('vi-VN')},
                        {key: 'interest', header: 'Lãi (₫)', formatter: (v) => v.toLocaleString('vi-VN')},
                        {key: 'status', header: 'Trạng thái'},
                    ]"
                    :data-source="vm.loans"
                    height="260"
                    primary-key="id"
                />
                <p v-else class="data005-a-empty">Chưa có lịch vay.</p>
            </div>
            <div v-else class="data005-a-panel">
                <nts-grid-list
                    v-if="vm.recurring.length > 0"
                    :columns="[
                        {key: 'name', header: 'Tên khoản chi'},
                        {key: 'amount', header: 'Số tiền (₫)', formatter: (v) => v.toLocaleString('vi-VN')},
                        {key: 'dayOfMonth', header: 'Ngày trong tháng'},
                        {key: 'active', header: 'Bật/tắt', formatter: (v) => (v ? 'Bật' : 'Tắt')},
                        {key: 'currency', header: 'Tiền tệ'},
                    ]"
                    :data-source="vm.recurring"
                    height="260"
                    primary-key="id"
                />
                <p v-else class="data005-a-empty">Chưa có chi định kỳ.</p>
            </div>
        </nts-tab-panel>

        <section class="data005-a-section">
            <h3 class="data005-a-section__title">Preview 13 tuần — Chi chắc</h3>
            <app-metric-strip-layout :columns="3">
                <template #metrics>
                    <app-metric-card :value="formatMoneyCompact(vm.tongChiChac)" label="Tổng chi chắc (13 tuần)"/>
                    <app-metric-card :value="formatMoneyCompact(vm.tongTuVay)" label="Từ vay"/>
                    <app-metric-card :value="formatMoneyCompact(vm.tongTuDinhKy)" label="Từ định kỳ"/>
                </template>
            </app-metric-strip-layout>
        </section>

        <table-chart-modal
            v-model:open="chartOpen"
            :option="vm.preview13wChartOption"
            title="Preview 13 tuần — Chi chắc"
        />
    </app-page-layout>
</template>

<style src="./data005.a.style.css"></style>
