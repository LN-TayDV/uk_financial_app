<script lang="ts" setup>
/**
 * CF001_A — Pattern F hub · chart→Modal · RULE 1.1 buttons-only #actions · criteria strip
 *
 * T-033 Phase B3: đổi tabs-theo-tài-khoản (mỗi tab = 1 bản ghi, không phải 1 chế độ phân tích —
 * sai loại control so với LAW.md's ngoại lệ "Giữ ngang MD: CFO-003, CFO-006", vốn dành cho tab
 * chuyển CHẾ ĐỘ) sang app-master-detail-layout (master = danh sách tài khoản, detail = nội dung
 * đã hiển thị trong từng tab trước đây, giữ nguyên 100%). BankAccount entity CHƯA tồn tại (đã
 * grep xác nhận trước khi sửa) — đây CHỈ là cải thiện layout trên MOCK_ACCOUNTS hiện có, KHÔNG
 * giải quyết gốc rễ dữ liệu (accounts vẫn hard-code, chưa nối cf/101/a thật).
 */
import {computed, reactive, ref, watch} from 'vue';
import {formatMoneyCompact} from 'nts.uk.vue.web';
import {createTGridOptions} from '@common/screen';
import type {Cf001Account} from './cf001.a.vm';

const vm = getModel('CF001_A');
const portfolioChartOpen = ref(false);
const weeklyInOutChartOpen = ref(false);

const accountsMasterGrid = reactive(createTGridOptions({
    primaryKey: 'id',
    gridId: 'cf001-accounts-master',
    width: 332,
    height: 360,
    stretch: 'fill',
    fillParent: true,
    minRows: 6,
    maxRows: 8,
    selectionMode: 'row',
    selectedRowId: vm.activeTab as string | null,
    onRowClick: (rowId) => vm.selectAccount(String(rowId)),
    columns: [
        {key: 'tenTab', headerText: 'Tài khoản', width: 150},
        {key: 'soTaiKhoanMasked', headerText: 'Số TK', width: 90},
        {
            key: 'tongSoDuKhaDung',
            headerText: 'Số dư (₫)',
            width: 130,
            formatter: (v) => (v === '' ? '' : formatMoneyCompact(Number(v))),
        },
        {
            key: 'trangThai',
            headerText: 'Đồng bộ',
            width: 90,
            formatter: (v) => (v === 'error' ? 'Lỗi' : v === 'ok' ? 'OK' : ''),
        },
    ],
    dataSource: [] as Record<string, unknown>[],
}));

const masterRows = computed(() => [
    {id: 'portfolio', tenTab: 'Tổng quan danh mục', soTaiKhoanMasked: '', tongSoDuKhaDung: '', trangThai: ''},
    ...vm.filteredAccounts.map((a: Cf001Account) => ({
        id: a.id,
        tenTab: a.tenTab,
        soTaiKhoanMasked: a.soTaiKhoanMasked,
        tongSoDuKhaDung: a.tongSoDuKhaDung,
        trangThai: a.feedError ? 'error' : 'ok',
    })),
]);

watch(masterRows, (rows) => {
    accountsMasterGrid.dataSource = [...rows];
}, {immediate: true, deep: true});

watch(
    () => vm.activeTab,
    (id) => {
        accountsMasterGrid.selectedRowId = id === 'add' ? null : id;
    },
);

/**
 * TGrid's `onRowClick`/`selectedRowId` options (declared in types.ts, used by cfo/003/a's own
 * master grid the same way) are NOT actually consumed anywhere in NtsTGrid.vue/useTGrid.ts —
 * confirmed by reading the engine source, not assumed. No row-click Vue event is emitted either.
 * Real, working click detection here: a native click listener on the grid host, matching the
 * clicked row's first-column text (tenTab — unique per row in this dataset) back to masterRows.
 * This is a deliberate workaround at the consuming-screen level, not a fix to the shared TGrid
 * engine (out of this ticket's scope — flagged in the report for whoever owns that component).
 */
function onMasterHostClick(e: MouseEvent): void {
    const tr = (e.target as HTMLElement).closest('tr');
    const label = tr?.querySelector('td, th')?.textContent?.trim();
    if (!label) return;
    const row = masterRows.value.find((r) => r.tenTab === label);
    if (row) vm.selectAccount(row.id);
}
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

        <app-master-detail-layout :master-width="360" class="cf001-a-md">
            <template #master>
                <div aria-label="Danh sách tài khoản" class="cf001-a-md__master">
                    <div class="uk-app-grid-host cf001-a-master-host" @click="onMasterHostClick">
                        <nts-t-grid :options="accountsMasterGrid"/>
                    </div>
                    <nts-button text="+ Thêm tài khoản" @click="() => (vm.activeTab = 'add')"/>
                </div>
            </template>
            <template #detail>
                <div class="cf001-a-md__detail">
                    <!-- Tài khoản chọn 'Tổng quan danh mục' -->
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
                </div>
            </template>
        </app-master-detail-layout>
    </app-page-layout>
</template>

<style src="./cf001.a.style.css"></style>
