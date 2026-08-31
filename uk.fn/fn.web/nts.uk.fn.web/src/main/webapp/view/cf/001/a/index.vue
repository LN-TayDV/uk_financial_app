<script setup lang="ts">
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
            title="Phân bổ số dư theo ngân hàng"
            :option="vm.portfolioChartOption"
            :width="880"
            chart-height="360px"
        />
        <table-chart-modal
            v-model="weeklyInOutChartOpen"
            title="Thu/Chi theo tuần (4 tuần gần nhất, tỷ đồng)"
            :option="vm.weeklyInOutChartOption"
            :width="880"
            chart-height="360px"
        />

        <section class="cf001-a-criteria uk-app-criteria-strip" aria-label="Bộ lọc tiền mặt">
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
                                label="Tổng số dư khả dụng"
                                :value="formatMoneyCompact(vm.tongSoDuKhaDungDanhMuc)"
                                tone="up"
                            />
                            <app-metric-card
                                label="Dòng tiền thuần lũy kế (30N)"
                                :value="formatMoneyCompact(vm.dongTienThuanLuyKeDanhMuc)"
                                :tone="vm.dongTienThuanLuyKeDanhMuc >= 0 ? 'up' : 'down'"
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
                                label="Số dư khả dụng"
                                :value="formatMoneyCompact(vm.selectedAccount.tongSoDuKhaDung)"
                                tone="up"
                            />
                            <app-metric-card
                                label="Dòng tiền thuần lũy kế (30N)"
                                :value="formatMoneyCompact(vm.selectedAccount.dongTienThuanLuyKe)"
                                :tone="vm.selectedAccount.dongTienThuanLuyKe >= 0 ? 'up' : 'down'"
                            />
                            <app-metric-card
                                label="Hệ số thanh toán nhanh"
                                :value="vm.selectedAccount.heSoThanhToanNhanh.toFixed(2) + ' lần'"
                                :tone="vm.selectedAccount.heSoThanhToanNhanh >= 1 ? 'up' : 'warn'"
                            />
                            <app-metric-card
                                label="Hệ số tiền mặt"
                                :value="vm.selectedAccount.heSoTienMat.toFixed(2) + ' lần'"
                                tone="neutral"
                            />
                        </template>
                    </app-metric-strip-layout>

                    <div class="cf001-a-panel__toolbar">
                        <span class="cf001-a-panel__account">
                            {{ vm.selectedAccount.tenNganHang }} · {{ vm.selectedAccount.soTaiKhoanMasked }}
                        </span>
                    </div>

                    <nts-grid-list
                        v-if="vm.filteredTransactions.length > 0"
                        :columns="[
                            {key: 'ngayGiaoDich', header: 'Ngày GD'},
                            {key: 'noiDung', header: 'Nội dung'},
                            {key: 'soTienThu', header: 'Thu (₫)'},
                            {key: 'soTienChi', header: 'Chi (₫)'},
                            {key: 'soDuSauGD', header: 'Số dư sau GD (₫)'},
                            {key: 'nguonSo', header: 'Nguồn số'},
                        ]"
                        :data-source="vm.filteredTransactions"
                        :rows="10"
                        primary-key="ngayGiaoDich"
                    />
                    <p v-else class="cf001-a-empty">Không có giao dịch trong khoảng ngày đã chọn.</p>
                </div>

                <!-- Tab: thêm tài khoản -->
                <div v-if="vm.activeTab === 'add'" class="cf001-a-panel">
                    <app-form-layout>
                        <div class="cf001-a-field">
                            <nts-form-label text="Ngân hàng" required/>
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
                            <nts-form-label text="Số tài khoản" required/>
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
                                    <nts-button text="Lưu và bắt đầu đồng bộ" variant="primary" @click="() => vm.saveNewAccount()"/>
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
