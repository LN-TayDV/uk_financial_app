<script lang="ts" setup>
/**
 * DATA003_A — Pattern A+tabs×3 (Accounts / Transactions / History)
 * Import opens DATA003_B (Pattern G) — not inline upload.
 */
import {reactive, watch} from 'vue';
import {createTGridOptions, fmtMoney} from '@common/screen';

const vm = getModel('DATA003_A');

const ROW_H = 30;
const HEADER_H = 40;
const HBAR = 18;

function deskH(n: number): number {
    return ROW_H * Math.max(n, 1) + HEADER_H + HBAR;
}

function formatMoneyCell(v: unknown): string {
    if (v === null || v === undefined || v === '') return '';
    return fmtMoney(Number(v));
}

const accountsGrid = reactive(
    createTGridOptions({
        primaryKey: 'accountId',
        gridId: 'data003-accounts',
        width: 708,
        height: deskH(4),
        stretch: 'content',
        fillParent: true,
        minRows: 10,
        maxRows: 4,
        columns: [
            {key: 'tenNganHang', headerText: 'Ngân hàng', width: 140},
            {key: 'soTaiKhoan', headerText: 'Số TK', width: 110},
            {key: 'soDu', headerText: 'Số dư (₫)', width: 140, formatter: (v) => formatMoneyCell(v)},
            {key: 'asOf', headerText: 'asOf', width: 110},
            {key: 'nguonSo', headerText: 'Nguồn', width: 88},
            {key: 'trangThai', headerText: 'Trạng thái', width: 120},
        ],
        dataSource: [] as Record<string, unknown>[],
    }),
);

const txnGrid = reactive(
    createTGridOptions({
        primaryKey: 'txnKey',
        gridId: 'data003-txns',
        width: 978,
        height: deskH(8),
        stretch: 'content',
        fillParent: true,
        minRows: 10,
        maxRows: 16,
        columns: [
            {key: 'txnDate', headerText: 'Ngày GD', width: 110},
            {key: 'tenNganHang', headerText: 'TK', width: 120},
            {key: 'noiDung', headerText: 'Nội dung', width: 280},
            {key: 'soTienThu', headerText: 'Thu (₫)', width: 120, formatter: (v) => formatMoneyCell(v)},
            {key: 'soTienChi', headerText: 'Chi (₫)', width: 120, formatter: (v) => formatMoneyCell(v)},
            {key: 'soDuSauGD', headerText: 'Số dư sau GD (₫)', width: 140, formatter: (v) => formatMoneyCell(v)},
            {key: 'nguonSo', headerText: 'Nguồn số', width: 88},
        ],
        dataSource: [] as Record<string, unknown>[],
    }),
);

const historyGrid = reactive(
    createTGridOptions({
        primaryKey: 'thoiGian',
        gridId: 'data003-history',
        width: 870,
        height: deskH(5),
        stretch: 'content',
        fillParent: true,
        minRows: 10,
        maxRows: 5,
        columns: [
            {key: 'thoiGian', headerText: 'Thời gian', width: 140},
            {key: 'loai', headerText: 'Loại', width: 110},
            {key: 'taiKhoan', headerText: 'Tài khoản', width: 220},
            {key: 'ketQua', headerText: 'Kết quả', width: 120},
            {key: 'ghiChu', headerText: 'Ghi chú', width: 280, formatter: (v) => (v ? String(v) : '—')},
        ],
        dataSource: [] as Record<string, unknown>[],
    }),
);

watch(
    () => vm.accounts,
    (rows) => {
        const list = [...(rows ?? [])];
        const n = Math.max(list.length, 1);
        accountsGrid.dataSource = list as Record<string, unknown>[];
        accountsGrid.minRows = Math.max(n, 10);
        accountsGrid.maxRows = n;
        accountsGrid.height = deskH(n);
    },
    {immediate: true, deep: true},
);

watch(
    () => vm.filteredTransactions,
    (rows) => {
        const list = (rows ?? []).map((t, i) => ({
            ...t,
            txnKey: `${t.accountId}-${t.txnDate}-${i}`,
        }));
        const n = Math.max(list.length, 1);
        txnGrid.dataSource = list as Record<string, unknown>[];
        txnGrid.minRows = Math.max(Math.min(n, 16), 10);
        txnGrid.maxRows = Math.min(Math.max(n, 8), 16);
        txnGrid.height = deskH(Math.min(Math.max(n, 1), 16));
    },
    {immediate: true, deep: true},
);

watch(
    () => vm.importHistory,
    (rows) => {
        const list = [...(rows ?? [])];
        const n = Math.max(list.length, 1);
        historyGrid.dataSource = list as Record<string, unknown>[];
        historyGrid.minRows = Math.max(n, 10);
        historyGrid.maxRows = n;
        historyGrid.height = deskH(n);
    },
    {immediate: true, deep: true},
);
</script>

<template>
    <app-page-layout align="start" class="data003-a-page">
        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button text="Import CSV/JSON" @click="() => vm.openImportDialog()"/>
                    <nts-button text="Feed NH" @click="() => vm.feedSync()"/>
                    <nts-button text="Publish nháp" variant="primary" @click="() => vm.publishDraft()"/>
                </div>
                <div class="fn-actions__support">
                    <nts-link-button :action="() => vm.goToAccountConfig()">
                        Cấu hình tài khoản ngân hàng
                    </nts-link-button>
                    <nts-link-button :action="() => vm.goToCashInsight()">
                        Bảng điều khiển dòng tiền
                    </nts-link-button>
                    <nts-link-button :action="() => vm.goToDataMatrix()">
                        Trung tâm &amp; ma trận dữ liệu
                    </nts-link-button>
                </div>
            </div>
        </template>

        <section aria-label="Trạng thái số dư" class="data003-a-criteria">
            <p class="data003-a-criteria__meta">
                asOf: {{ vm.asOf }} · Trạng thái: {{ vm.certificationBadge }}
                <nts-help-button position="right center">
                    asOf là ngày neo số dư toàn màn. Trạng thái Nháp / Đã chốt phản ánh lần publish gần nhất — không đổi
                    bộ lọc trên thanh lệnh.
                </nts-help-button>
            </p>
        </section>

        <div class="data003-a-summary">
            <span class="data003-a-summary__item">
                Tổng khả dụng: <strong>{{ fmtMoney(vm.totalAvailable) }}</strong>
            </span>
            <span :class="vm.lechIsWarning ? 'is-warn' : ''" class="data003-a-summary__item">
                Lệch BCTC–NH: {{ vm.lechBctcNh }}%
                <nts-help-button position="right center">
                    Đối chiếu mềm Σ số dư NH với TIEN trên BCTC. Vượt ngưỡng cảnh báo trước khi publish nháp.
                </nts-help-button>
            </span>
        </div>

        <ui-notification
            v-for="acc in vm.staleAccounts"
            :key="acc.accountId"
            :message="`Số dư ${acc.tenNganHang} chưa cập nhật ${vm.staleDays(acc)} ngày.`"
            :storage-key="`data003-stale-${acc.accountId}`"
        />

        <nts-tab-panel v-model="vm.activeTab" :data-source="[...vm.tabs]" direction="vertical">
            <template v-if="vm.activeTab === 'accounts'">
                <section aria-label="Danh sách tài khoản" class="data003-a-section">
                    <div class="uk-app-grid-host data003-a-grid-host">
                        <nts-t-grid :options="accountsGrid"/>
                    </div>
                </section>
            </template>

            <template v-else-if="vm.activeTab === 'transactions'">
                <section aria-label="Giao dịch" class="data003-a-section">
                    <div class="data003-a-filter">
                        <nts-form-label text="Tài khoản"/>
                        <nts-combo-box
                            v-model="vm.filterAccountId"
                            :options="vm.accountFilterOptions"
                            options-text="text"
                            options-value="value"
                        />
                    </div>
                    <div class="uk-app-grid-host data003-a-grid-host">
                        <nts-t-grid :options="txnGrid"/>
                    </div>
                </section>
            </template>

            <template v-else>
                <section aria-label="Lịch sử import" class="data003-a-section">
                    <div class="uk-app-grid-host data003-a-grid-host">
                        <nts-t-grid :options="historyGrid"/>
                    </div>
                </section>
            </template>
        </nts-tab-panel>
    </app-page-layout>
</template>

<style src="./data003.a.style.css"></style>
