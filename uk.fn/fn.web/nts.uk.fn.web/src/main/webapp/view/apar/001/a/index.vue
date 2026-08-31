<script setup lang="ts">
/** Pattern A +metric-strip · SoT tabs Aging|DSO (M4) · bucket=filter aging · chart→Modal · explain→dialog */
import {reactive, ref, watch} from 'vue';
import {vmModel} from '@common/screen';
import {createTGridOptions, formatMoneyCompact} from 'nts.uk.vue.web';

const vm = getModel('APAR001_A');
const explainOpen = vmModel(vm, 'explainOpen');
const agingChartOpen = ref(false);
const dsoChartOpen = ref(false);
/** M4 — hai job SoT: tuổi nợ vs chuỗi DSO — không đổ chung một surface */
const viewMode = ref<'aging' | 'dso'>('aging');
const viewTabs = [
    {id: 'aging', title: 'Tuổi nợ'},
    {id: 'dso', title: 'DSO 24 tháng'},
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
    return n.toLocaleString('vi-VN') + ' ₫';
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

const agingGrid = reactive(
    createTGridOptions({
        primaryKey: 'invoiceId',
        gridId: 'apar001-aging',
        width: '100%',
        height: deskH(DESK_MIN),
        stretch: 'content',
        fillParent: true,
        minRows: DESK_MIN,
        maxRows: 16,
        columns: [
            {key: 'doiTac', headerText: 'Khách hàng', width: 160},
            {key: 'invoiceId', headerText: 'Mã HĐ', width: 120},
            {key: 'ngayPhatHanh', headerText: 'Ngày PH', width: 100, formatter: (v) => formatVnDate(v)},
            {key: 'hanThanhToan', headerText: 'Hạn TT', width: 100, formatter: (v) => formatVnDate(v)},
            {key: 'soTienConNo', headerText: 'Còn nợ', width: 130, formatter: (v) => formatMoney(v)},
            {key: 'quaHanNgay', headerText: 'Quá hạn (ngày)', width: 110},
            {
                key: 'bucketId',
                headerText: 'Bucket',
                width: 100,
                formatter: (v) => vm.bucketLabel[v as keyof typeof vm.bucketLabel] ?? String(v ?? ''),
            },
            {
                key: 'phanTramHanMuc',
                headerText: '% Hạn mức',
                width: 100,
                formatter: (v) => (typeof v === 'number' ? v.toFixed(1) + '%' : '—'),
            },
        ],
        dataSource: [] as Record<string, unknown>[],
    }),
);

const dsoGrid = reactive(
    createTGridOptions({
        primaryKey: 'period',
        gridId: 'apar001-dso',
        width: '100%',
        height: deskH(DESK_MIN),
        stretch: 'content',
        fillParent: true,
        minRows: DESK_MIN,
        maxRows: 24,
        columns: [
            {key: 'period', headerText: 'Tháng', width: 100},
            {
                key: 'dso',
                headerText: 'DSO (ngày)',
                width: 110,
                formatter: (v) => (typeof v === 'number' ? v.toFixed(1) : '—'),
            },
            {
                key: 'deltaMoM',
                headerText: 'Δ MoM',
                width: 100,
                formatter: (v) => formatDelta(v as number | null),
            },
            {
                key: 'deltaYoY',
                headerText: 'Δ YoY',
                width: 100,
                formatter: (v) => formatDelta(v as number | null),
            },
            {key: 'cert', headerText: 'Chứng nhận', width: 100},
        ],
        dataSource: [] as Record<string, unknown>[],
    }),
);

watch(
    () => vm.filteredRows,
    (rows) => {
        const list = [...(rows ?? [])];
        const n = Math.max(list.length, DESK_MIN);
        agingGrid.dataSource = list as Record<string, unknown>[];
        agingGrid.minRows = DESK_MIN;
        agingGrid.maxRows = Math.max(n, DESK_MIN);
        agingGrid.height = deskH(Math.min(Math.max(list.length, DESK_MIN), 16));
    },
    {immediate: true, deep: true},
);

watch(
    () => vm.dsoTableRows,
    (rows) => {
        const list = [...(rows ?? [])];
        dsoGrid.dataSource = list as Record<string, unknown>[];
        dsoGrid.minRows = DESK_MIN;
        dsoGrid.maxRows = Math.max(list.length, DESK_MIN);
        dsoGrid.height = deskH(Math.min(Math.max(list.length, DESK_MIN), 24));
    },
    {immediate: true, deep: true},
);
</script>

<template>
    <app-page-layout align="start" class="apar001-a-page">
        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button text="Xuất Excel" @click="() => vm.exportExcel()"/>
                    <nts-button text="Giải thích" @click="() => (explainOpen = true)"/>
                    <nts-button
                        v-if="viewMode === 'aging'"
                        text="Lọc quá hạn"
                        @click="() => vm.filterOverdue()"
                    />
                    <nts-button
                        v-if="viewMode === 'aging'"
                        text="Biểu đồ tuổi nợ"
                        @click="() => (agingChartOpen = true)"
                    />
                    <nts-button
                        v-if="viewMode === 'dso'"
                        text="Biểu đồ DSO"
                        @click="() => (dsoChartOpen = true)"
                    />
                </div>
                <div class="fn-actions__support">
                    <nts-link-button :action="() => vm.goToDataSource()">
                        Mở nguồn dữ liệu công nợ
                    </nts-link-button>
                    <nts-link-button :action="() => vm.goToCf02()">
                        Xem dòng tiền thu
                    </nts-link-button>
                </div>
            </div>
        </template>

        <app-shell-dialog v-model="explainOpen" title="Giải thích DSO" :width="560">
            <div class="apar001-a-explain">
                <p>DSO = Phải thu bình quân / Doanh thu thuần × 365 — số ngày bình quân thu tiền khách hàng.</p>
                <p>Lineage: Công nợ mở AR → snapshot aging → chuỗi DSO 24 tháng → màn này.</p>
            </div>
            <template #actions>
                <nts-button text="Đóng" variant="primary" @click="explainOpen = false"/>
            </template>
        </app-shell-dialog>

        <table-chart-modal
            v-model="agingChartOpen"
            title="Cơ cấu tuổi nợ theo bucket"
            :option="vm.agingChartOption"
            :width="880"
            chart-height="360px"
        />
        <table-chart-modal
            v-model="dsoChartOpen"
            title="Xu hướng DSO 24 tháng"
            :option="vm.dsoChartOption"
            :width="880"
            chart-height="360px"
        />

        <section class="apar001-a-criteria uk-app-criteria-strip" aria-label="Chế độ">
            <p class="apar001-a-criteria__meta" data-criteria-note>
                Chế độ: 24 tháng · Ngày chốt {{ vm.asOf }}
            </p>
        </section>

        <app-metric-strip-layout :columns="4">
            <template #metrics>
                <app-metric-card label="Tổng phải thu" :value="formatMoneyCompact(vm.tongPhaiThu)" tone="neutral"/>
                <app-metric-card label="Tỷ lệ quá hạn" :value="vm.tyLeNoXau.toFixed(1) + '%'" :tone="vm.tyLeNoXau > 50 ? 'warn' : 'neutral'"/>
                <app-metric-card label="DSO" :value="vm.dsoHienTai.toFixed(1) + ' ngày'" :tone="vm.dsoDeltaYoY > 0 ? 'warn' : 'up'"/>
                <app-metric-card label="CCC" :value="vm.ccc" tone="neutral" :title="vm.cccHint"/>
            </template>
        </app-metric-strip-layout>

        <nts-tab-panel v-model="viewMode" :data-source="viewTabs" direction="horizontal"/>

        <template v-if="viewMode === 'aging'">
            <nts-tab-panel v-model="vm.bucketFilter" :data-source="[...vm.bucketTabs]" direction="horizontal"/>
            <section class="apar001-a-card" aria-label="Grid aging phải thu">
                <h3 class="apar001-a-card-title">Hóa đơn theo tuổi nợ</h3>
                <div class="uk-app-grid-host">
                    <nts-t-grid :options="agingGrid"/>
                </div>
            </section>
        </template>

        <template v-else>
            <section class="apar001-a-card" aria-label="Bảng DSO 24 tháng">
                <h3 class="apar001-a-card-title">Chuỗi DSO theo tháng</h3>
                <div class="apar001-a-metric-row">
                    <app-metric-card label="Δ MoM" :value="formatDelta(vm.dsoDeltaMoM)" :tone="vm.dsoDeltaMoM > 0 ? 'warn' : 'up'"/>
                    <app-metric-card label="Δ YoY" :value="formatDelta(vm.dsoDeltaYoY)" :tone="vm.dsoDeltaYoY > 0 ? 'warn' : 'up'"/>
                    <app-metric-card
                        label="CAGR 24M"
                        :value="vm.dsoCagr === null ? '—' : (vm.dsoCagr >= 0 ? '+' : '') + vm.dsoCagr.toFixed(1) + '%/năm'"
                        :tone="vm.dsoCagr !== null && vm.dsoCagr > 0 ? 'warn' : 'up'"
                    />
                </div>
                <div class="uk-app-grid-host">
                    <nts-t-grid :options="dsoGrid"/>
                </div>
            </section>
        </template>
    </app-page-layout>
</template>

<style src="./apar001.a.style.css"></style>
