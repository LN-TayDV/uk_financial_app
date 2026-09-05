<script lang="ts" setup>
/**
 * MAIN-APAR-02 · Pattern A +metric-strip · SoT tabs Tuổi nợ AP|DPO (M4) · bucket=filter B1 · chart pair cùng viewport · explain→dialog
 */
import {reactive, ref, watch} from 'vue';
import {createTGridOptions, vmModel} from '@common/screen';
import {formatMoneyCompact} from 'nts.uk.vue.web';
import {formulaProvenanceNote} from '../../../_shared/provenance-note';

const vm = getModel('APAR002_A');
const explainOpen = vmModel(vm, 'explainOpen');
/** M4 — hai job SoT: tuổi nợ AP vs chuỗi DPO — không đổ chung một surface */
const viewMode = ref<'aging' | 'dpo'>('aging');
const viewTabs = [
    {id: 'aging', title: 'Tuổi nợ AP'},
    {id: 'dpo', title: 'DPO 24 tháng'},
];

const ROW_H = 30;
const HEADER_H = 40;
const DESK_MIN = 10;

function deskH(n: number): number {
    return ROW_H * Math.max(n, DESK_MIN) + HEADER_H;
}

function formatMoney(v: unknown): string {
    const n = typeof v === 'number' ? v : Number(v);
    if (!Number.isFinite(n)) return '—';
    return n.toLocaleString('vi-VN');
}

function formatVnDate(iso: unknown): string {
    const s = String(iso ?? '');
    const [y, m, d] = s.split('-');
    if (!y || !m || !d) return s || '—';
    return `${d}/${m}/${y}`;
}

function formatDelta(v: number | null, suffix = ' ngày'): string {
    if (v === null) return '—';
    return (v >= 0 ? '+' : '') + v.toFixed(1) + suffix;
}

function formatPct(v: unknown): string {
    const n = typeof v === 'number' ? v : Number(v);
    if (!Number.isFinite(n)) return '—';
    return n.toFixed(1);
}

const weekGrid = reactive(
    createTGridOptions({
        primaryKey: 'invoiceId',
        gridId: 'apar002-week',
        width: 808,
        height: deskH(DESK_MIN),
        stretch: 'content',
        fillParent: true,
        minRows: DESK_MIN,
        maxRows: 10,
        /* T-033 B4: 6 cột — cố định 2 cột định danh (nhà cung cấp + mã HĐ), H-scroll phần còn lại. */
        fixIdentityKeys: ['doiTac', 'invoiceId'],
        columns: [
            {key: 'doiTac', headerText: 'Nhà cung cấp', width: 180},
            {key: 'invoiceId', headerText: 'Mã HĐ', width: 140},
            {
                key: 'hanThanhToan',
                headerText: 'Hạn TT',
                width: 100,
                formatter: (v) => formatVnDate(v),
            },
            {
                key: 'soTienConNo',
                headerText: 'Còn nợ (₫)',
                width: 140,
                formatter: (v) => formatMoney(v),
            },
            {
                key: 'phanTramCkSom',
                headerText: '%CK sớm',
                width: 88,
                formatter: (v) => formatPct(v),
            },
            {
                key: 'tietKiemCkSom',
                headerText: 'Tiết kiệm nếu trả sớm (₫)',
                width: 160,
                formatter: (v) => formatMoney(v),
            },
        ],
        dataSource: [] as Record<string, unknown>[],
    }),
);

const agingGrid = reactive(
    createTGridOptions({
        primaryKey: 'invoiceId',
        gridId: 'apar002-aging',
        width: 910,
        height: deskH(DESK_MIN),
        stretch: 'content',
        fillParent: true,
        minRows: DESK_MIN,
        maxRows: 15,
        /* T-033 B4: 7 cột — cố định 2 cột định danh (nhà cung cấp + mã HĐ), H-scroll phần còn lại. */
        fixIdentityKeys: ['doiTac', 'invoiceId'],
        columns: [
            {key: 'doiTac', headerText: 'Nhà cung cấp', width: 180},
            {key: 'invoiceId', headerText: 'Mã HĐ', width: 140},
            {
                key: 'ngayPhatHanh',
                headerText: 'Ngày PH',
                width: 100,
                formatter: (v) => formatVnDate(v),
            },
            {
                key: 'hanThanhToan',
                headerText: 'Hạn TT',
                width: 100,
                formatter: (v) => formatVnDate(v),
            },
            {
                key: 'soTienConNo',
                headerText: 'Còn nợ (₫)',
                width: 140,
                formatter: (v) => formatMoney(v),
            },
            {key: 'quaHanNgay', headerText: 'Quá hạn (ngày)', width: 110},
            {
                key: 'bucketId',
                headerText: 'Bucket',
                width: 140,
                formatter: (v) => vm.bucketLabel[v as keyof typeof vm.bucketLabel] ?? String(v ?? ''),
            },
        ],
        dataSource: [] as Record<string, unknown>[],
    }),
);

const dpoGrid = reactive(
    createTGridOptions({
        primaryKey: 'period',
        gridId: 'apar002-dpo',
        width: 510,
        height: deskH(DESK_MIN),
        stretch: 'content',
        fillParent: true,
        minRows: DESK_MIN,
        maxRows: 15,
        /* T-033 B4: 5 cột — cố định cột định danh "Tháng", H-scroll phần còn lại. */
        fixIdentityKeys: ['period'],
        columns: [
            {key: 'period', headerText: 'Tháng', width: 100},
            {
                key: 'dpo',
                headerText: 'DPO (ngày)',
                width: 110,
                formatter: (v) => {
                    const n = Number(v);
                    return Number.isFinite(n) ? n.toFixed(1) : '—';
                },
            },
            {
                key: 'deltaMoM',
                headerText: 'Δ MoM (ngày)',
                width: 100,
                formatter: (v) => formatDelta(typeof v === 'number' ? v : Number(v), ''),
            },
            {
                key: 'deltaYoY',
                headerText: 'Δ YoY (ngày)',
                width: 100,
                formatter: (v) => formatDelta(typeof v === 'number' ? v : Number(v), ''),
            },
            {key: 'cert', headerText: 'Chốt số', width: 100},
        ],
        dataSource: [] as Record<string, unknown>[],
    }),
);

watch(
    () => vm.lichTuan,
    (rows) => {
        const list = [...(rows ?? [])];
        const n = Math.max(list.length, DESK_MIN);
        weekGrid.dataSource = list as unknown as Record<string, unknown>[];
        weekGrid.minRows = DESK_MIN;
        weekGrid.maxRows = Math.max(n, DESK_MIN);
        weekGrid.height = deskH(Math.min(Math.max(list.length, DESK_MIN), 10));
    },
    {immediate: true, deep: true},
);

watch(
    () => vm.filteredRows,
    (rows) => {
        const list = [...(rows ?? [])];
        const n = Math.max(list.length, DESK_MIN);
        agingGrid.dataSource = list as unknown as Record<string, unknown>[];
        agingGrid.minRows = DESK_MIN;
        agingGrid.maxRows = Math.max(n, DESK_MIN);
        agingGrid.height = deskH(Math.min(Math.max(list.length, DESK_MIN), 15));
    },
    {immediate: true, deep: true},
);

watch(
    () => vm.dpoTableRows,
    (rows) => {
        const list = [...(rows ?? [])];
        dpoGrid.dataSource = list as unknown as Record<string, unknown>[];
        dpoGrid.minRows = DESK_MIN;
        dpoGrid.maxRows = Math.max(list.length, DESK_MIN);
        dpoGrid.height = deskH(Math.min(Math.max(list.length, DESK_MIN), 15));
    },
    {immediate: true, deep: true},
);
</script>

<template>
    <app-page-layout align="start" class="apar002-a-page">
        <nts-help-button class="apar002-a-provenance-help" position="right center">
            {{ formulaProvenanceNote('DPO turnover (#19)') }}
            <span v-if="vm.beDpoNote"> — {{ vm.beDpoNote }}</span>
        </nts-help-button>
        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button text="Xuất lịch thanh toán" @click="() => vm.exportSchedule()"/>
                    <nts-button text="Giải thích" @click="() => (explainOpen = true)"/>
                </div>
                <div class="fn-actions__support">
                    <nts-link-button :action="() => vm.goToDataSource()">
                        Mở nguồn dữ liệu công nợ
                    </nts-link-button>
                    <nts-link-button :action="() => vm.goToCf02()">
                        Đưa vào giả định dòng tiền
                    </nts-link-button>
                </div>
            </div>
        </template>

        <app-shell-dialog v-model="explainOpen" :width="560" title="Giải thích DPO">
            <div class="apar002-a-explain">
                <p>DPO = Phải trả bình quân / Giá vốn hàng bán × 365 — số ngày bình quân trả tiền nhà cung cấp.</p>
                <p>Lineage: Công nợ mở AP → snapshot aging → chuỗi DPO 24 tháng → màn này.</p>
            </div>
            <template #actions>
                <nts-button text="Đóng" variant="primary" @click="explainOpen = false"/>
            </template>
        </app-shell-dialog>

        <section aria-label="Chế độ" class="apar002-a-criteria uk-app-criteria-strip">
            <div v-if="viewMode === 'aging'" class="apar002-a-criteria__field">
                <nts-form-label text="Bucket"/>
                <nts-combo-box
                    v-model="vm.bucketFilter"
                    :options="[...vm.bucketTabs]"
                    options-text="title"
                    options-value="id"
                />
            </div>
            <p class="apar002-a-criteria__meta" data-criteria-note>
                Chế độ: 24 tháng · Ngày chốt {{ vm.asOf }}
            </p>
        </section>

        <app-metric-strip-layout :columns="4">
            <template #metrics>
                <app-metric-card :value="formatMoneyCompact(vm.tongPhaiTra)" label="Tổng phải trả" tone="neutral"/>
                <app-metric-card :tone="vm.dpoDeltaYoY >= 0 ? 'up' : 'warn'" :value="vm.dpoHienTai.toFixed(1) + ' ngày'"
                                 label="DPO"/>
                <app-metric-card :value="formatMoneyCompact(Math.round(vm.tietKiemCkSom))"
                                 label="Tiết kiệm CK sớm (mô phỏng)" tone="up"/>
                <app-metric-card :value="formatMoneyCompact(vm.denHan7Ngay)" label="Đến hạn 7 ngày" tone="warn"/>
            </template>
        </app-metric-strip-layout>

        <nts-tab-panel v-model="viewMode" :data-source="viewTabs" direction="vertical">
            <template v-if="viewMode === 'aging'">
                <section aria-label="Lịch thanh toán tuần" class="apar002-a-card">
                    <h3 class="apar002-a-card-title">Lịch thanh toán tuần (7 ngày tới)</h3>
                    <div v-if="vm.lichTuan.length > 0" class="uk-app-grid-host apar002-a-week-host">
                        <nts-t-grid :options="weekGrid"/>
                    </div>
                    <p v-else class="apar002-a-empty">Không có khoản đến hạn tuần này.</p>
                </section>

                <section aria-label="Grid aging phải trả" class="apar002-a-card">
                    <h3 class="apar002-a-card-title">Hóa đơn theo tuổi nợ AP</h3>
                    <div class="apar002-a-pair">
                        <div class="apar002-a-pair__table uk-app-grid-host">
                            <nts-t-grid :options="agingGrid"/>
                        </div>
                        <div class="apar002-a-chart-box">
                            <p class="apar002-a-chart-caption">Cơ cấu tuổi nợ theo bucket (snapshot asOf)</p>
                            <nts-chart :option="vm.agingChartOption" height="360px" width="100%"/>
                        </div>
                    </div>
                </section>
            </template>

            <template v-else>
                <section aria-label="Bảng DPO 24 tháng" class="apar002-a-card">
                    <h3 class="apar002-a-card-title">Chuỗi DPO theo tháng</h3>
                    <div class="apar002-a-metric-row">
                        <app-metric-card :tone="vm.dpoDeltaMoM >= 0 ? 'up' : 'warn'" :value="formatDelta(vm.dpoDeltaMoM)"
                                         label="Δ MoM"/>
                        <app-metric-card :tone="vm.dpoDeltaYoY >= 0 ? 'up' : 'warn'" :value="formatDelta(vm.dpoDeltaYoY)"
                                         label="Δ YoY"/>
                        <app-metric-card
                            :tone="vm.dpoCagr !== null && vm.dpoCagr >= 0 ? 'up' : 'warn'"
                            :value="vm.dpoCagr === null ? '—' : (vm.dpoCagr >= 0 ? '+' : '') + vm.dpoCagr.toFixed(1) + '%/năm'"
                            label="CAGR 24M"
                        />
                    </div>
                    <div class="apar002-a-pair">
                        <div class="apar002-a-pair__table uk-app-grid-host">
                            <nts-t-grid :options="dpoGrid"/>
                        </div>
                        <div class="apar002-a-chart-box">
                            <p class="apar002-a-chart-caption">Xu hướng DPO 24 tháng</p>
                            <nts-chart :option="vm.dpoChartOption" height="360px" width="100%"/>
                        </div>
                    </div>
                </section>
            </template>
        </nts-tab-panel>
    </app-page-layout>
</template>

<style src="./apar002.a.style.css"></style>
