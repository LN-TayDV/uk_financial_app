<script lang="ts" setup>
/**
 * DATA005_A — RULE 1.1 buttons-only · chart→modal · CF-02 link RIGHT
 */
import {ref} from 'vue';
import {formatMoneyCompact} from 'nts.uk.vue.web';

const vm = getModel('DATA005_A');
const chartOpen = ref(false);

/* T-030 Phase 3.B: cột status không có formatter, raw enum 'Due'/'Paid' hiện thẳng ra bảng — dịch
 * tại display site, giữ nguyên giá trị gốc (convention STATUS_LABEL/BUCKET_LABEL đã dùng nơi khác). */
const DRIVER_STATUS_LABEL: Record<string, string> = {
    Due: 'Đến hạn',
    Paid: 'Đã thanh toán',
};

function driverStatusLabel(v: unknown): string {
    const s = String(v ?? '');
    return DRIVER_STATUS_LABEL[s] ?? s;
}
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
            :message="`${vm.pastDueWarnLoans.length} khoản vay đã quá hạn (ngày đến hạn đã qua, trạng thái Đến hạn) — kiểm tra lại trước khi publish.`"
            storage-key="data005-past-due-warn"
        />

        <p v-if="vm.hasNoDrivers" class="data005-a-empty">
            Chưa có lịch vay/chi định kỳ — dòng tiền thu/chi có thể thiếu chi chắc.
        </p>

        <nts-tab-panel v-else v-model="vm.activeTab" :data-source="vm.tabs" direction="vertical">
            <div v-if="vm.activeTab === 'loans'" class="data005-a-panel">
                <!-- T-029 v2 Phần C: width theo dữ liệu thật (loanId "HD-2026-001", bankName
                     "Vietcombank" dài nhất) + :width tổng cột (120+130+110+120+110+120=710).
                     T-030 Phase 3.B: status width 90→120 — "Đã thanh toán" (13 ký tự) không vừa 90px. -->
                <nts-grid-list
                    v-if="vm.loans.length > 0"
                    :columns="[
                        {key: 'loanId', header: 'Hợp đồng vay', width: 120},
                        {key: 'bankName', header: 'Ngân hàng', width: 130},
                        {key: 'dueDate', header: 'Ngày đến hạn', width: 110},
                        {key: 'principal', header: 'Gốc (₫)', width: 120, formatter: (v) => v.toLocaleString('vi-VN')},
                        {key: 'interest', header: 'Lãi (₫)', width: 110, formatter: (v) => v.toLocaleString('vi-VN')},
                        {key: 'status', header: 'Trạng thái', width: 120, formatter: driverStatusLabel},
                    ]"
                    :data-source="vm.loans"
                    :width="710"
                    height="260"
                    primary-key="id"
                />
                <p v-else class="data005-a-empty">Chưa có lịch vay.</p>
            </div>
            <div v-else class="data005-a-panel">
                <!-- T-029 v2 Phần C: width theo dữ liệu thật (name "Lương nhân viên" dài nhất, header
                     "Ngày trong tháng" dài hơn data số) + :width tổng cột (150+120+130+90+90=580). -->
                <nts-grid-list
                    v-if="vm.recurring.length > 0"
                    :columns="[
                        {key: 'name', header: 'Tên khoản chi', width: 150},
                        {key: 'amount', header: 'Số tiền (₫)', width: 120, formatter: (v) => v.toLocaleString('vi-VN')},
                        {key: 'dayOfMonth', header: 'Ngày trong tháng', width: 130},
                        {key: 'active', header: 'Bật/tắt', width: 90, formatter: (v) => (v ? 'Bật' : 'Tắt')},
                        {key: 'currency', header: 'Tiền tệ', width: 90},
                    ]"
                    :data-source="vm.recurring"
                    :width="580"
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
