<script lang="ts" setup>
/** Pattern A +metric-strip · SoT tabs Aging|DSO (M4) · bucket=filter B1 · chart pair cùng viewport · explain→dialog */
import {reactive, ref, watch} from 'vue';
import {vmModel} from '@common/screen';
import {createTGridOptions, formatMoneyCompact} from 'nts.uk.vue.web';
import {formulaProvenanceNote} from '../../../_shared/provenance-note';

const vm = getModel('APAR001_A');
const explainOpen = vmModel(vm, 'explainOpen');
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

const agingGrid = reactive(
    createTGridOptions({
        primaryKey: 'invoiceId',
        gridId: 'apar001-aging',
        width: 920,
        height: deskH(DESK_MIN),
        stretch: 'content',
        fillParent: true,
        minRows: DESK_MIN,
        maxRows: 16,
        /* T-033 B4: 8 cột — cố định 2 cột định danh (khách hàng + mã HĐ), H-scroll phần còn lại. */
        fixIdentityKeys: ['doiTac', 'invoiceId'],
        columns: [
            {key: 'doiTac', headerText: 'Khách hàng', width: 160},
            {key: 'invoiceId', headerText: 'Mã HĐ', width: 120},
            {key: 'ngayPhatHanh', headerText: 'Ngày PH', width: 100, formatter: (v) => formatVnDate(v)},
            {key: 'hanThanhToan', headerText: 'Hạn TT', width: 100, formatter: (v) => formatVnDate(v)},
            {key: 'soTienConNo', headerText: 'Còn nợ (₫)', width: 130, formatter: (v) => formatMoney(v)},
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
                formatter: (v) => (typeof v === 'number' ? v.toFixed(1) : '—'),
            },
        ],
        dataSource: [] as Record<string, unknown>[],
    }),
);

const dsoGrid = reactive(
    createTGridOptions({
        primaryKey: 'period',
        gridId: 'apar001-dso',
        width: 530,
        height: deskH(DESK_MIN),
        stretch: 'content',
        fillParent: true,
        minRows: DESK_MIN,
        maxRows: 24,
        /* T-033 B4: 5 cột — cố định cột định danh "Tháng", H-scroll phần còn lại. */
        fixIdentityKeys: ['period'],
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
                headerText: 'Δ MoM (ngày)',
                width: 110,
                formatter: (v) => formatDelta(v as number | null, ''),
            },
            {
                key: 'deltaYoY',
                headerText: 'Δ YoY (ngày)',
                width: 110,
                formatter: (v) => formatDelta(v as number | null, ''),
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
        <nts-help-button class="apar001-a-provenance-help" position="right center">
            {{ formulaProvenanceNote('DSO turnover (#17)') }}
            <span v-if="vm.beDsoNote"> — {{ vm.beDsoNote }}</span>
        </nts-help-button>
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

        <app-shell-dialog v-model="explainOpen" :width="560" title="Giải thích DSO">
            <div class="apar001-a-explain">
                <p>DSO = Phải thu bình quân / Doanh thu thuần × 365 — số ngày bình quân thu tiền khách hàng.</p>
                <p>Lineage: Công nợ mở AR → snapshot aging → chuỗi DSO 24 tháng → màn này.</p>
            </div>
            <template #actions>
                <nts-button text="Đóng" variant="primary" @click="explainOpen = false"/>
            </template>
        </app-shell-dialog>

        <section aria-label="Chế độ" class="apar001-a-criteria uk-app-criteria-strip">
            <div v-if="viewMode === 'aging'" class="apar001-a-criteria__field">
                <nts-form-label text="Bucket"/>
                <nts-combo-box
                    v-model="vm.bucketFilter"
                    :options="[...vm.bucketTabs]"
                    options-text="title"
                    options-value="id"
                />
            </div>
            <p class="apar001-a-criteria__meta" data-criteria-note>
                Chế độ: 24 tháng · Ngày chốt {{ vm.asOf }}
            </p>
        </section>

        <app-metric-strip-layout :columns="4">
            <template #metrics>
                <app-metric-card :value="formatMoneyCompact(vm.tongPhaiThu)" label="Tổng phải thu" tone="neutral"/>
                <app-metric-card :tone="vm.tyLeNoXau > 50 ? 'warn' : 'neutral'" :value="vm.tyLeNoXau.toFixed(1) + '%'"
                                 label="Tỷ lệ quá hạn"/>
                <app-metric-card :tone="vm.dsoDeltaYoY > 0 ? 'warn' : 'up'" :value="vm.dsoHienTai.toFixed(1) + ' ngày'"
                                 label="DSO"/>
                <app-metric-card :title="vm.cccHint" :value="vm.ccc" label="CCC" tone="neutral"/>
            </template>
        </app-metric-strip-layout>

        <nts-tab-panel v-model="viewMode" :data-source="viewTabs" direction="vertical">
            <template v-if="viewMode === 'aging'">
                <section aria-label="Grid aging phải thu" class="apar001-a-card">
                    <h3 class="apar001-a-card-title">Hóa đơn theo tuổi nợ</h3>
                    <div class="apar001-a-pair">
                        <div class="apar001-a-pair__table uk-app-grid-host">
                            <nts-t-grid :options="agingGrid"/>
                        </div>
                        <div class="apar001-a-chart-box">
                            <p class="apar001-a-chart-caption">Cơ cấu tuổi nợ theo bucket</p>
                            <nts-chart :option="vm.agingChartOption" height="360px" width="100%"/>
                        </div>
                    </div>
                </section>
            </template>

            <template v-else>
                <section aria-label="Bảng DSO 24 tháng" class="apar001-a-card">
                    <h3 class="apar001-a-card-title">Chuỗi DSO theo tháng</h3>
                    <div class="apar001-a-metric-row">
                        <app-metric-card :tone="vm.dsoDeltaMoM > 0 ? 'warn' : 'up'" :value="formatDelta(vm.dsoDeltaMoM)"
                                         label="Δ MoM"/>
                        <app-metric-card :tone="vm.dsoDeltaYoY > 0 ? 'warn' : 'up'" :value="formatDelta(vm.dsoDeltaYoY)"
                                         label="Δ YoY"/>
                        <app-metric-card
                            :tone="vm.dsoCagr !== null && vm.dsoCagr > 0 ? 'warn' : 'up'"
                            :value="vm.dsoCagr === null ? '—' : (vm.dsoCagr >= 0 ? '+' : '') + vm.dsoCagr.toFixed(1) + '%/năm'"
                            label="CAGR 24M"
                        />
                    </div>
                    <div class="apar001-a-pair">
                        <div class="apar001-a-pair__table uk-app-grid-host">
                            <nts-t-grid :options="dsoGrid"/>
                        </div>
                        <div class="apar001-a-chart-box">
                            <p class="apar001-a-chart-caption">Xu hướng DSO 24 tháng</p>
                            <nts-chart :option="vm.dsoChartOption" height="360px" width="100%"/>
                        </div>
                    </div>
                </section>
            </template>
        </nts-tab-panel>
    </app-page-layout>
</template>

<style src="./apar001.a.style.css"></style>
