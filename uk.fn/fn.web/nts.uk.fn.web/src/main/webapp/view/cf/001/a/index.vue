<script lang="ts" setup>
/**
 * CF001_A — Pattern F hub · chart→Modal · RULE 1.1 buttons-only #actions · criteria strip
 */
import {ref} from 'vue';
import {formatMoneyCompact} from 'nts.uk.vue.web';

const vm = getModel('CF001_A');
const portfolioChartOpen = ref(false);
const weeklyInOutChartOpen = ref(false);
</script>

<template>
    <app-page-layout class="cf001-a-page">
        <template #actions>
            <div class="fn-actions fn-actions--hub">
                <div class="fn-actions__main">
                    <nts-button text="Làm mới số dư" @click="() => vm.refreshBalances()"/>
                    <nts-button text="Xuất Excel" @click="() => vm.exportExcel()"/>
                    <nts-button text="Biểu đồ phân bổ" @click="() => (portfolioChartOpen = true)"/>
                    <nts-button text="Biểu đồ thu/chi" @click="() => (weeklyInOutChartOpen = true)"/>
                </div>
                <div class="fn-actions__support">
                    <nts-link-button :action="() => vm.goToForecast()">
                        Xem dự báo 13 tuần
                    </nts-link-button>
                </div>
            </div>
        </template>

        <table-chart-modal
            v-model="portfolioChartOpen"
            :option="vm.portfolioChartOption"
            :width="880"
            chart-height="360px"
            title="Phân bổ số dư theo ngân hàng"
        />
        <table-chart-modal
            v-model="weeklyInOutChartOpen"
            :option="vm.weeklyInOutChartOption"
            :width="880"
            chart-height="360px"
            title="Thu/Chi theo tuần (4 tuần gần nhất, tỷ đồng)"
        />

        <section aria-label="Bộ lọc tiền mặt" class="cf001-a-criteria uk-app-criteria-strip">
            <div class="cf001-a-criteria__field">
                <nts-form-label text="Loại tiền"/>
                <nts-combo-box
                    v-model="vm.boLocTienTe"
                    :options="[{value: 'VND', text: 'VND'}, {value: 'USD', text: 'USD'}]"
                    options-text="text"
                    options-value="value"
                />
            </div>
            <div class="cf001-a-criteria__field">
                <nts-form-label text="Từ ngày"/>
                <nts-date-picker v-model="vm.tuNgay"/>
            </div>
            <div class="cf001-a-criteria__field">
                <nts-form-label text="Đến ngày"/>
                <nts-date-picker v-model="vm.denNgay"/>
            </div>
        </section>

        <p v-if="vm.dateRangeError" class="cf001-a-date-error">{{ vm.dateRangeError }}</p>

        <app-dashboard-layout :columns="1" :gap="16">
            <app-dashboard-tile :span="1">
                <nts-tab-panel v-model="vm.activeTab" :data-source="vm.tabs" direction="horizontal">
                    <!-- Tab: Tổng quan danh mục -->
                    <div v-if="vm.activeTab === 'portfolio'" class="cf001-a-panel">
                        <app-metric-strip-layout :columns="2">
                            <template #metrics>
                                <app-metric-card
                                    :value="formatMoneyCompact(vm.tongSoDuKhaDungDanhMuc)"
                                    label="Tổng số dư khả dụng"
                                    tone="up"
                                />
                                <app-metric-card
                                    :tone="vm.dongTienThuanLuyKeDanhMuc >= 0 ? 'up' : 'down'"
                                    :value="formatMoneyCompact(vm.dongTienThuanLuyKeDanhMuc)"
                                    label="Dòng tiền thuần lũy kế (30N)"
                                />
                            </template>
                        </app-metric-strip-layout>
                    </div>

                    <!-- Tab: tài khoản đang chọn -->
                    <div v-else-if="vm.selectedAccount" class="cf001-a-panel">
                        <ui-notification
                            v-if="vm.selectedAccount.feedError"
                            :message="vm.selectedAccount.feedErrorMessage"
                            :storage-key="`cf001-feed-${vm.selectedAccount.id}`"
                        />
                        <app-metric-strip-layout :columns="4">
                            <template #metrics>
                                <app-metric-card
                                    :value="formatMoneyCompact(vm.selectedAccount.tongSoDuKhaDung)"
                                    label="Số dư khả dụng"
                                    tone="up"
                                />
                                <app-metric-card
                                    :tone="vm.selectedAccount.dongTienThuanLuyKe >= 0 ? 'up' : 'down'"
                                    :value="formatMoneyCompact(vm.selectedAccount.dongTienThuanLuyKe)"
                                    label="Dòng tiền thuần lũy kế (30N)"
                                />
                                <app-metric-card
                                    :tone="vm.selectedAccount.heSoThanhToanNhanh >= 1 ? 'up' : 'warn'"
                                    :value="vm.selectedAccount.heSoThanhToanNhanh.toFixed(2) + ' lần'"
                                    label="Hệ số thanh toán nhanh"
                                />
                                <app-metric-card
                                    :value="vm.selectedAccount.heSoTienMat.toFixed(2) + ' lần'"
                                    label="Hệ số tiền mặt"
                                    tone="neutral"
                                />
                            </template>
                        </app-metric-strip-layout>

                        <div class="cf001-a-panel__toolbar">
                        <span class="cf001-a-panel__account">
                            {{ vm.selectedAccount.tenNganHang }} · {{ vm.selectedAccount.soTaiKhoanMasked }}
                        </span>
                        </div>

                        <!-- T-029 v2 Phần C: width theo dữ liệu thật — noiDung dài nhất "Thu tiền
                             khách hàng Cty TNHH XYZ"/"Phiếu chi tiếp khách & sự kiện Q2" (~33 ký tự),
                             soDuSauGD tới "85.900.000.000". :width tổng = 100+320+130+130+150+90=920. -->
                        <nts-grid-list
                            v-if="vm.filteredTransactions.length > 0"
                            :columns="[
                            {key: 'ngayGiaoDich', header: 'Ngày GD', width: 100},
                            {key: 'noiDung', header: 'Nội dung', width: 320},
                            {key: 'soTienThu', header: 'Thu (₫)', width: 130},
                            {key: 'soTienChi', header: 'Chi (₫)', width: 130},
                            {key: 'soDuSauGD', header: 'Số dư sau GD (₫)', width: 150},
                            {key: 'nguonSo', header: 'Nguồn số', width: 90},
                        ]"
                            :data-source="vm.filteredTransactions"
                            :width="920"
                            :rows="10"
                            primary-key="ngayGiaoDich"
                        />
                        <p v-else class="cf001-a-empty">Không có giao dịch trong khoảng ngày đã chọn.</p>
                    </div>

                    <!-- Tab: thêm tài khoản -->
                    <div v-if="vm.activeTab === 'add'" class="cf001-a-panel">
                        <app-form-layout>
                            <div class="cf001-a-field">
                                <nts-form-label required text="Ngân hàng"/>
                                <nts-combo-box
                                    v-model="vm.addForm.tenNganHang"
                                    :options="[
                                    {value: 'Vietcombank', text: 'Vietcombank'},
                                    {value: 'Techcombank', text: 'Techcombank'},
                                    {value: 'BIDV', text: 'BIDV'},
                                    {value: 'MB Bank', text: 'MB Bank'},
                                    {value: 'ACB', text: 'ACB'},
                                ]"
                                    options-text="text"
                                    options-value="value"
                                />
                            </div>
                            <div class="cf001-a-field">
                                <nts-form-label required text="Số tài khoản"/>
                                <nts-text-editor v-model="vm.addForm.soTaiKhoan"/>
                            </div>
                            <div class="cf001-a-field">
                                <nts-form-label text="Chi nhánh"/>
                                <nts-text-editor v-model="vm.addForm.chiNhanh"/>
                            </div>
                            <div class="cf001-a-field">
                                <nts-form-label text="Loại tiền"/>
                                <nts-combo-box
                                    v-model="vm.addForm.loaiTien"
                                    :options="[{value: 'VND', text: 'VND'}, {value: 'USD', text: 'USD'}]"
                                    options-text="text"
                                    options-value="value"
                                />
                            </div>
                            <template #actions>
                                <div class="fn-actions fn-actions--hub">
                                    <div class="fn-actions__main">
                                        <nts-button text="Lưu và bắt đầu đồng bộ" variant="primary"
                                                    @click="() => vm.saveNewAccount()"/>
                                    </div>
                                    <div class="fn-actions__support">
                                        <nts-link-button :action="() => vm.goToFullConfig()">
                                            Cấu hình đầy đủ tại Nguồn dữ liệu
                                        </nts-link-button>
                                    </div>
                                </div>
                            </template>
                        </app-form-layout>
                    </div>
                </nts-tab-panel>
            </app-dashboard-tile>
        </app-dashboard-layout>
    </app-page-layout>
</template>

<style src="./cf001.a.style.css"></style>
