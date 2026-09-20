<script lang="ts" setup>
/** Wave F · Pattern A · chart→Modal · nts-t-grid SoT — CAPEX roll-forward · explain→dialog */
import {reactive, watch} from 'vue';
import {createTGridOptions, fmtMoney, fmtNum, vmModel} from '@common/screen';
import {formatMoneyCompact} from 'nts.uk.vue.web';

const vm = getModel('CFO010_A');
const explainOpen = vmModel(vm, 'explainOpen');

const ROW_H = 30;
const HEADER_H = 40;
const HBAR = 18;

function deskH(n: number): number {
    return ROW_H * Math.max(n, 1) + HEADER_H + HBAR;
}

function formatRatio(v: number | null): string {
    if (v === null) return '—';
    return fmtNum(v, 2) + 'x';
}

function formatPercent(v: number | null): string {
    if (v === null) return '—';
    return fmtNum(v * 100, 1) + '%';
}

function formatDelta(abs: number | null, pct: number | null): string {
    if (abs === null || pct === null) return '—';
    const sign = abs >= 0 ? '+' : '';
    return `${sign}${fmtNum(abs / 1_000_000_000, 1)} tỷ (${sign}${fmtNum(pct, 1)}%)`;
}

const moneyFmt = (v: unknown) => fmtMoney(Math.round(Number(v)));

/** T-029: autoFitWindow:true + minRows/maxRows hằng số 10/15 (trước đây watcher gán maxRows=n=8 cố
 * định — vô hiệu hoá floor, xem T029_TGRID_FLEET_AUDIT.md). */
const rollGrid = reactive(
    createTGridOptions({
        primaryKey: 'period',
        gridId: 'cfo010-roll',
        width: 1246,
        stretch: 'content',
        fillParent: true,
        autoFitWindow: true,
        minRows: 10,
        maxRows: 15,
        /* T-033 B4: 11 cột — cố định cột định danh "Kỳ", H-scroll phần còn lại. */
        fixIdentityKeys: ['period'],
        columns: [
            {key: 'period', headerText: 'Kỳ', width: 88},
            {key: 'nguyenGiaMo', headerText: 'Nguyên giá mở', width: 120, formatter: moneyFmt},
            {key: 'capex', headerText: 'CAPEX', width: 110, formatter: moneyFmt},
            {key: 'nguyenGiaDong', headerText: 'Nguyên giá đóng', width: 120, formatter: moneyFmt},
            {key: 'haoMonMo', headerText: 'Hao mòn LK mở', width: 120, formatter: moneyFmt},
            {key: 'khauHao', headerText: 'Khấu hao', width: 110, formatter: moneyFmt},
            {key: 'haoMonDong', headerText: 'Hao mòn LK đóng', width: 120, formatter: moneyFmt},
            {key: 'netPPE', headerText: 'Net PP&E', width: 120, formatter: moneyFmt},
            {
                key: 'pctDaKhauHao',
                headerText: '% đã khấu hao',
                width: 110,
                formatter: (v) => formatPercent(v as number | null),
            },
            {
                key: 'deltaQoQAbs',
                headerText: 'Δ QoQ',
                width: 140,
                formatter: (_v, row) => {
                    const r = row as { deltaQoQAbs?: number | null; deltaQoQPct?: number | null };
                    return formatDelta(r.deltaQoQAbs ?? null, r.deltaQoQPct ?? null);
                },
            },
            {
                key: 'isThat',
                headerText: 'Nguồn',
                width: 88,
                formatter: (v) => (v ? 'Thật' : 'Minh hoạ'),
            },
        ],
        dataSource: [] as Record<string, unknown>[],
    }),
);

watch(
    () => vm.rollForwardRows,
    (rows) => {
        /* T-029: KHÔNG còn gán minRows/maxRows/height theo n — hằng số 10/15 (autoFitWindow) đã đủ. */
        rollGrid.dataSource = [...(rows ?? [])] as Record<string, unknown>[];
    },
    {immediate: true, deep: true},
);
</script>

<template>
    <app-page-layout align="start" class="cfo010-a-page">
        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button text="Xuất Excel" @click="() => vm.exportExcel()"/>
                    <nts-button text="Giải thích" @click="() => (explainOpen = true)"/>
                </div>
                <div class="fn-actions__support">
                    <nts-button-link text="Mở nguồn dữ liệu BCTC" @click="() => vm.goToDataSource()"/>
                    <nts-button-link text="→ Thuê vs mua tài sản mới" @click="() => vm.goToCfo004()"/>
                </div>
            </div>
        </template>

        <app-shell-dialog v-model="explainOpen" :width="560" title="Giải thích Khấu hao &amp; CAPEX">
            <div class="cfo010-a-explain">
                <p>Khấu hao = 3,0 tỷ/quý cố định trong toàn bộ 8 quý (giả định đường thẳng, không đổi theo thời gian,
                    không có thanh lý).</p>
                <p>CAPEX 2 kỳ thật (2026-Q1/Q2) = toàn bộ dòng "II. Lưu chuyển tiền từ hoạt động đầu tư" của Bộ BCTC
                    (giả định không có hoạt động đầu tư nào khác ngoài mua sắm TSCĐ).</p>
                <p><strong>Lưu ý:</strong> 3,0 tỷ/quý (~12 tỷ/năm) ở đây là baseline độc lập, KHÔNG cố khớp với "D&amp;A
                    minh hoạ 3,0 tỷ/NĂM" đã dùng ở màn Buồng Chỉ huy Chiến lược (Tab APV) — chênh lệch có chủ đích giữa
                    2 baseline minh hoạ độc lập, không âm thầm hợp nhất.</p>
                <p>Toàn bộ Nguyên giá/Hao mòn lũy kế 8 quý là số suy diễn (kiểm chứng khớp Net PP&amp;E thật 2 kỳ gần
                    nhất), không phải dữ liệu quan sát trực tiếp.</p>
            </div>
            <template #actions>
                <nts-button text="Đóng" variant="primary" @click="explainOpen = false"/>
            </template>
        </app-shell-dialog>

        <section aria-label="Kỳ" class="cfo010-a-criteria uk-app-criteria-strip">
            <p class="cfo010-a-criteria__meta" data-criteria-note>Ngày chốt {{ vm.asOf }}</p>
        </section>

        <template v-if="vm.hasData">
            <app-metric-strip-layout :columns="4">
                <template #metrics>
                    <app-metric-card :value="formatMoneyCompact(vm.capexHienTai)" label="CAPEX kỳ hiện tại"
                                     tone="neutral"/>
                    <app-metric-card :value="formatMoneyCompact(vm.netPpeHienTai)" label="Net PP&E hiện tại"
                                     tone="neutral"/>
                    <app-metric-card
                        :tone="(vm.heSoTaiDauTu ?? 0) < 1 ? 'warn' : 'up'"
                        :value="formatRatio(vm.heSoTaiDauTu)"
                        label="Hệ số tái đầu tư (CAPEX/Khấu hao)"
                    />
                    <app-metric-card
                        :tone="(vm.deltaNetPPEQoQ.abs ?? 0) >= 0 ? 'up' : 'down'"
                        :value="formatDelta(vm.deltaNetPPEQoQ.abs, vm.deltaNetPPEQoQ.pct)"
                        label="Δ Net PP&E QoQ"
                    />
                </template>
            </app-metric-strip-layout>

            <section class="cfo010-a-card">
                <h3 class="cfo010-a-card-title">
                    Roll-forward 8 quý ({{ vm.tuKy }} → {{ vm.denKy }}) — Nguyên giá / Hao mòn lũy kế / Net PP&E
                </h3>
                <div class="uk-app-grid-host">
                    <nts-t-grid :options="rollGrid"/>
                </div>
                <div class="cfo010-a-chart-row">
                    <div class="cfo010-a-chart-box">
                        <p class="cfo010-a-chart-caption">CAPEX (cột) vs Khấu hao (đường) — 8 quý</p>
                        <nts-chart :option="vm.capexVsKhauHaoChartOption" height="300px" width="100%"/>
                    </div>
                    <div class="cfo010-a-chart-box">
                        <p class="cfo010-a-chart-caption">Nguyên giá (đóng) vs Net PP&E — 8 quý</p>
                        <nts-chart :option="vm.grossVsNetChartOption" height="300px" width="100%"/>
                    </div>
                </div>
            </section>
        </template>

        <section v-else class="cfo010-a-card cfo010-a-empty">
            <p>Chưa nạp dữ liệu tài sản cố định.
                <nts-button-link text="Nguồn dữ liệu" @click="() => vm.goToDataSource()"/>
            </p>
        </section>
    </app-page-layout>
</template>

<style src="./cfo010.a.style.css"></style>
