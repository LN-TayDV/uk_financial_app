<script lang="ts" setup>
/** Wave F · nts-t-grid SoT — capital history / exit / build-up · explain→dialog */
import {reactive, watch} from 'vue';
import {createTGridOptions, fmtNum, vmModel} from '@common/screen';

const vm = getModel('CFO011_A');
const explainOpen = vmModel(vm, 'explainOpen');

const ROW_H = 30;
const HEADER_H = 40;
const HBAR = 18;

function deskH(n: number): number {
    return ROW_H * Math.max(n, 1) + HEADER_H + HBAR;
}

function formatUsd(v: number): string {
    return '$' + Number(v).toLocaleString('en-US');
}

function formatPercent(v: number): string {
    return fmtNum(v, 2) + '%';
}

function formatRatio(v: number): string {
    return fmtNum(v, 2) + 'x';
}

/** T-029: autoFitWindow:true + minRows/maxRows hằng số 10/15 trên cả 3 grid màn này (trước đây mỗi
 * grid có watcher gán maxRows=n cố định — vô hiệu hoá floor, xem T029_TGRID_FLEET_AUDIT.md). */
const buildUpGrid = reactive(
    createTGridOptions({
        primaryKey: 'vong',
        gridId: 'cfo011-buildup',
        width: 540,
        stretch: 'content',
        fillParent: true,
        autoFitWindow: true,
        minRows: 10,
        maxRows: 15,
        columns: [
            {key: 'vong', headerText: 'Vòng', width: 140},
            {
                key: 'discountRatePct',
                headerText: 'Discount rate',
                width: 120,
                formatter: (v) => formatPercent(Number(v)),
            },
            {key: 'thanhPhanChinh', headerText: 'Thành phần chính', width: 280},
        ],
        dataSource: [] as Record<string, unknown>[],
    }),
);

const capitalGrid = reactive(
    createTGridOptions({
        primaryKey: 'id',
        gridId: 'cfo011-capital',
        width: 940,
        stretch: 'content',
        fillParent: true,
        autoFitWindow: true,
        minRows: 10,
        maxRows: 15,
        /* T-033 B4: 8 cột — cố định 2 cột định danh (vòng + nhà đầu tư), H-scroll phần còn lại. */
        fixIdentityKeys: ['vong', 'nhaDauTu'],
        columns: [
            {key: 'vong', headerText: 'Vòng', width: 100},
            {key: 'thoiDiem', headerText: 'Thời điểm', width: 100},
            {key: 'nhaDauTu', headerText: 'Nhà đầu tư', width: 140},
            {
                key: 'soTienGop',
                headerText: 'Số tiền góp',
                width: 120,
                formatter: (v) => formatUsd(Number(v)),
            },
            {
                key: 'dinhGiaPostMoney',
                headerText: 'Định giá (post-money)',
                width: 140,
                formatter: (v) => formatUsd(Number(v)),
            },
            {
                key: 'phanTramSoHuu',
                headerText: '% Sở hữu',
                width: 100,
                formatter: (v) => formatPercent(Number(v)),
            },
            {
                key: 'giaPerShare',
                headerText: 'Giá/cổ phần',
                width: 110,
                formatter: (v) => formatUsd(Number(v)),
            },
            {
                key: 'coPhanPhatHanh',
                headerText: 'Cổ phần phát hành',
                width: 130,
                formatter: (v) => Number(v).toLocaleString('en-US'),
            },
        ],
        dataSource: [] as Record<string, unknown>[],
    }),
);

const exitGrid = reactive(
    createTGridOptions({
        primaryKey: 'coDong',
        gridId: 'cfo011-exit',
        width: 688,
        stretch: 'content',
        fillParent: true,
        autoFitWindow: true,
        minRows: 10,
        maxRows: 15,
        /* T-033 B4: 5 cột — cố định cột định danh "Cổ đông", H-scroll phần còn lại. */
        fixIdentityKeys: ['coDong'],
        columns: [
            {
                key: 'coDong',
                headerText: 'Cổ đông',
                width: 160,
                formatter: (v, row) => {
                    const total = (row as { isTotal?: boolean })?.isTotal;
                    return total ? `${v} (tổng)` : String(v ?? '');
                },
            },
            {
                key: 'vonGop',
                headerText: 'Vốn góp',
                width: 120,
                formatter: (v) => formatUsd(Number(v)),
            },
            {
                key: 'phanTramSoHuuExit',
                headerText: '% Sở hữu tại Exit (giả định)',
                width: 160,
                formatter: (v) => formatPercent(Number(v)),
            },
            {
                key: 'giaTriExitGiaDinh',
                headerText: 'Giá trị tại Exit (giả định)',
                width: 160,
                formatter: (v) => formatUsd(Number(v)),
            },
            {
                key: 'roi',
                headerText: 'ROI (x)',
                width: 88,
                formatter: (v) => formatRatio(Number(v)),
            },
        ],
        dataSource: [] as Record<string, unknown>[],
    }),
);

watch(
    () => vm.buildUpRows,
    (rows) => {
        /* T-029: KHÔNG còn gán minRows/maxRows/height theo n — hằng số 10/15 (autoFitWindow) đã đủ. */
        buildUpGrid.dataSource = [...(rows ?? [])] as Record<string, unknown>[];
    },
    {immediate: true, deep: true},
);

watch(
    () => vm.capitalHistoryRows,
    (rows) => {
        /* T-029: KHÔNG còn gán minRows/maxRows/height theo n — hằng số 10/15 (autoFitWindow) đã đủ. */
        capitalGrid.dataSource = [...(rows ?? [])].map((r, idx) => ({
            ...r,
            id: `${r.vong}-${r.nhaDauTu}-${idx}`,
        })) as Record<string, unknown>[];
    },
    {immediate: true, deep: true},
);

watch(
    () => vm.exitScenarioRows,
    (rows) => {
        /* T-029: KHÔNG còn gán minRows/maxRows/height theo n — hằng số 10/15 (autoFitWindow) đã đủ. */
        exitGrid.dataSource = [...(rows ?? [])] as Record<string, unknown>[];
    },
    {immediate: true, deep: true},
);
</script>

<template>
    <app-page-layout align="start" class="cfo011-a-page">
        <!-- Banner ngữ cảnh USD/thời điểm sáng lập — CỐ ĐỊNH, không dismissible (BA §1.2/§2.5 quy tắc 3) -->
        <div class="cfo011-a-context-banner" role="note">
            <span class="cfo011-a-context-banner__icon">ⓘ</span>
            <span>
                Số liệu USD, thời điểm gọi vốn sáng lập — không quy đổi VNĐ, không phản ánh định giá công ty hiện tại.
            </span>
        </div>

        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button text="Xuất Excel" @click="() => vm.exportExcel()"/>
                    <nts-button text="Giải thích" @click="() => (explainOpen = true)"/>
                </div>
                <div class="fn-actions__support">
                    <nts-button-link text="→ Xem Cổ tức / Phát hành" @click="() => vm.goToCfo009()"/>
                </div>
            </div>
        </template>

        <app-shell-dialog v-model="explainOpen" :width="720" title="Giải thích Phương pháp Build-up (discount rate)">
            <div class="cfo011-a-explain">
                <p>Discount rate từng vòng gọi vốn được đọc trực tiếp từ phương pháp build-up trong Excel gốc (Rf + phần
                    bù rủi ro theo từng thành phần), không phải BA tự tính lại.</p>
                <div class="uk-app-grid-host">
                    <nts-t-grid :options="buildUpGrid"/>
                </div>
                <p><strong>Xu hướng giảm dần theo vòng</strong> phản ánh đúng logic tài chính — rủi ro giảm khi công ty
                    trưởng thành (75,5% → 48,0% → 25,0%).</p>
            </div>
            <template #actions>
                <nts-button text="Đóng" variant="primary" @click="explainOpen = false"/>
            </template>
        </app-shell-dialog>

        <template v-if="vm.hasData">
            <app-metric-strip-layout :columns="4">
                <template #metrics>
                    <app-metric-card :value="formatUsd(vm.tongVonDaHuyDong)" label="Tổng vốn đã huy động"
                                     tone="neutral"/>
                    <app-metric-card :value="formatUsd(vm.dinhGiaVongGanNhat)" label="Định giá vòng gần nhất (Vòng 2)"
                                     tone="neutral"/>
                    <app-metric-card :value="formatPercent(vm.soHuuNhaSangLap)" label="Sở hữu Nhà sáng lập (sau Vòng 2)"
                                     tone="up"/>
                    <app-metric-card :value="formatRatio(vm.roiExitGiaDinh)" label="ROI danh mục tại Exit (giả định)"
                                     tone="up"/>
                </template>
            </app-metric-strip-layout>

            <section class="cfo011-a-card">
                <h3 class="cfo011-a-card-title">Lịch sử Gọi vốn</h3>
                <div class="uk-app-grid-host">
                    <nts-t-grid :options="capitalGrid"/>
                </div>
                <div class="cfo011-a-chart-row">
                    <div class="cfo011-a-chart-box">
                        <p class="cfo011-a-chart-caption">Pha loãng sở hữu qua từng vòng — Sáng lập → Vòng 1 → Vòng
                            2</p>
                        <nts-chart :option="vm.ownershipDilutionChartOption" height="300px" width="100%"/>
                    </div>
                    <div class="cfo011-a-chart-box">
                        <p class="cfo011-a-chart-caption">Định giá công ty qua từng mốc (USD) — Exit là kịch bản giả
                            định</p>
                        <nts-chart :option="vm.valuationGrowthChartOption" height="300px" width="100%"/>
                    </div>
                </div>
            </section>

            <section class="cfo011-a-card">
                <h3 class="cfo011-a-card-title">Cơ cấu sở hữu tại Exit (giả định) &amp; ROI</h3>
                <div class="uk-app-grid-host">
                    <nts-t-grid :options="exitGrid"/>
                </div>
            </section>
        </template>

        <section v-else class="cfo011-a-card cfo011-a-empty">
            <p>Chưa có hồ sơ gọi vốn.</p>
        </section>
    </app-page-layout>
</template>

<style src="./cfo011.a.style.css"></style>
