<script lang="ts" setup>
/** Wave F · Pattern A · chart→Modal · nts-t-grid SoT — benchmark metrics readonly list */
import {reactive, ref, watch} from 'vue';
import {createTGridOptions, fmtNum} from '@common/screen';
import {formulaProvenanceNote} from '../../../_shared/provenance-note';

const vm = getModel('CFO007_A');
const trendChartOpen = ref(false);

const ROW_H = 30;
const HEADER_H = 40;
const HBAR = 18;

function deskH(n: number): number {
    return ROW_H * Math.max(n, 1) + HEADER_H + HBAR;
}

/** T-029: autoFitWindow:true + minRows/maxRows hằng số 10/15 (trước đây watcher gán maxRows=n=8
 * cố định — vô hiệu hoá floor). */
const metricsGrid = reactive(
    createTGridOptions({
        primaryKey: 'id',
        gridId: 'cfo007-metrics',
        width: 752,
        stretch: 'content',
        fillParent: true,
        autoFitWindow: true,
        minRows: 10,
        maxRows: 15,
        /* T-033 B4: 7 cột — cố định cột định danh "Chỉ tiêu", H-scroll phần còn lại. */
        fixIdentityKeys: ['ten'],
        columns: [
            {
                key: 'ten',
                headerText: 'Chỉ tiêu',
                width: 180,
                formatter: (v, row) => {
                    const rev = (row as { reverse?: boolean })?.reverse ? ' (chiều ngược)' : '';
                    return `${v ?? ''}${rev}`;
                },
            },
            {
                key: 'giaTriCongTy',
                headerText: 'Công ty',
                width: 120,
                formatter: (v, row) => {
                    const donVi = (row as { donVi?: string })?.donVi ?? '';
                    return `${Number(v).toLocaleString('vi-VN')} ${donVi}`.trim();
                },
            },
            {key: 'p25', headerText: 'P25', width: 72},
            {key: 'p50', headerText: 'P50', width: 72},
            {key: 'p75', headerText: 'P75', width: 72},
            {
                key: 'percentile',
                headerText: 'Percentile',
                width: 96,
                formatter: (v) => fmtNum(v, 0),
            },
            {
                key: 'nhanDinh',
                headerText: 'Nhận định',
                width: 140,
                formatter: (_v, row) => {
                    const p = Number((row as { percentile?: number })?.percentile ?? 0);
                    return p > 50 ? 'Trên trung vị' : 'Dưới trung vị';
                },
            },
        ],
        dataSource: [] as Record<string, unknown>[],
    }),
);

watch(
    () => vm.metricsWithPercentile,
    (rows) => {
        /* T-029: KHÔNG còn gán minRows/maxRows/height theo n — hằng số 10/15 (autoFitWindow) đã đủ. */
        const list = [...(rows ?? [])].map((m) => ({
            ...m,
            nhanDinh: m.percentile > 50 ? 'Trên trung vị' : 'Dưới trung vị',
        }));
        metricsGrid.dataSource = list as Record<string, unknown>[];
    },
    {immediate: true, deep: true},
);
</script>

<template>
    <app-page-layout class="cfo007-a-page">
        <nts-help-button class="cfo007-a-provenance-help" position="right center">
            {{ formulaProvenanceNote('ROE (#30) · DSO (#17)') }}
            <span v-if="vm.beMetricsNote"> — {{ vm.beMetricsNote }}</span>
        </nts-help-button>
        <template #actions>
            <div class="fn-actions fn-actions--hub">
                <div class="fn-actions__main">
                    <nts-button text="Xuất Excel" @click="() => vm.exportExcel()"/>
                    <nts-button text="Biểu đồ xu hướng" @click="() => (trendChartOpen = true)"/>
                </div>
                <div class="fn-actions__support">
                    <nts-link-button :action="() => vm.goToRoeDetail()">← Về phân tích ROE</nts-link-button>
                    <nts-link-button :action="() => vm.goToZScoreDetail()">→ Xem Z-Score</nts-link-button>
                    <nts-link-button :action="() => vm.goToTsHub()">→ Xem xu hướng đầy đủ</nts-link-button>
                </div>
            </div>
        </template>

        <table-chart-modal
            v-model="trendChartOpen"
            :option="vm.trendChartOption"
            :width="880"
            chart-height="360px"
            title="Trend điểm xếp hạng tổng thể (8 kỳ)"
        />

        <section aria-label="Tiêu chí benchmark" class="cfo007-a-criteria uk-app-criteria-strip">
            <div class="cfo007-a-criteria__field">
                <nts-form-label text="Ngành (VSIC)"/>
                <nts-combo-box
                    v-model="vm.nganh"
                    :options="[
                        {value: 'C10', text: 'C10 — Sản xuất thực phẩm'},
                        {value: 'C13', text: 'C13 — Dệt'},
                        {value: 'G45', text: 'G45 — Bán buôn/bán lẻ ô tô'},
                    ]"
                    options-text="text"
                    options-value="value"
                />
            </div>
            <div class="cfo007-a-criteria__field">
                <nts-form-label text="Nhóm so sánh"/>
                <nts-combo-box
                    v-model="vm.nhomSoSanh"
                    :options="[{value: 'INDUSTRY_MEDIAN', text: 'Trung vị ngành'}, {value: 'PEER_SET', text: 'Đối thủ tự chọn'}]"
                    options-text="text"
                    options-value="value"
                />
            </div>
            <div class="cfo007-a-criteria__field">
                <nts-form-label text="Nguồn dữ liệu"/>
                <nts-combo-box
                    v-model="vm.nguonDuLieu"
                    :options="[{value: 'StoxPlus', text: 'StoxPlus'}, {value: 'Vietstock', text: 'Vietstock'}, {value: 'Tự nhập tay', text: 'Tự nhập tay'}]"
                    options-text="text"
                    options-value="value"
                />
            </div>
            <div class="cfo007-a-criteria__field">
                <nts-form-label text="Số DN mẫu ngành"/>
                <nts-number-editor v-model="vm.soDNMauNganh" :min="0"/>
            </div>
        </section>

        <app-dashboard-layout :columns="1" :gap="16">
            <app-dashboard-tile :span="1">
                <p v-if="vm.mauNganhNho" class="cfo007-a-banner cfo007-a-banner--warn">
                    Mẫu ngành &lt; 10 DN — percentile chỉ mang tính tham khảo.
                </p>
                <p class="cfo007-a-banner">
                    Chỉ tiêu yếu nhất: <strong>{{ vm.yeuNhat.ten }}</strong> (percentile
                    {{ vm.yeuNhat.percentile.toFixed(0) }}) — xem chi tiết ở màn nguồn.
                </p>

                <app-metric-strip-layout :columns="4">
                    <template #metrics>
                        <app-metric-card :value="vm.diemXepHangTongThe.toFixed(0)" label="Điểm xếp hạng tổng thể"
                                         tone="up"/>
                        <app-metric-card :value="vm.manhNhat.ten" label="Mạnh nhất" tone="up"/>
                        <app-metric-card :value="vm.yeuNhat.ten" label="Yếu nhất" tone="warn"/>
                        <app-metric-card :value="vm.soChiTieuTrenP50 + '/' + vm.metrics.length"
                                         label="Số chỉ tiêu > P50" tone="neutral"/>
                    </template>
                </app-metric-strip-layout>

                <div class="cfo007-a-pair">
                    <div class="uk-app-grid-host cfo007-a-pair__table">
                        <nts-t-grid :options="metricsGrid"/>
                    </div>
                    <div class="cfo007-a-chart-box">
                        <p class="cfo007-a-chart-caption">Radar — Công ty vs P50 ngành (percentile)</p>
                        <nts-chart :option="vm.radarChartOption" height="360px" width="100%"/>
                    </div>
                </div>

                <p class="uk-app-form-row">
                    <nts-form-label text="Δ 8 quý"/>
                    <nts-help-button position="right center">
                        {{ vm.trendStart }}→{{ vm.trendEnd }} ({{ vm.trendDelta >= 0 ? '+' : '' }}{{ vm.trendDelta }}
                        điểm)
                    </nts-help-button>
                </p>

                <section class="cfo007-a-config-panel">
                    <h3 class="cfo007-a-card-title">Cấu hình benchmark</h3>
                    <div v-if="vm.nhomSoSanh === 'PEER_SET'" class="cfo007-a-peer-form">
                        <nts-text-editor v-model="vm.newPeerName" placeholder="Tên đối thủ"/>
                        <nts-button text="+ Thêm đối thủ tự khai" @click="() => vm.themDoiThu()"/>
                    </div>
                    <ul v-if="vm.peerList.length > 0" class="cfo007-a-peer-list">
                        <li v-for="p in vm.peerList" :key="p">
                            {{ p }}
                            <button class="cfo007-a-peer-remove" type="button" @click="() => vm.xoaDoiThu(p)">×</button>
                        </li>
                    </ul>
                </section>

            </app-dashboard-tile>
        </app-dashboard-layout>
    </app-page-layout>
</template>

<style src="./cfo007.a.style.css"></style>
