<script lang="ts" setup>
/**
 * MAIN-CF-04 — FX hedge · UK reading order, no decorative panels
 * Contract: chỉ bind field có trên Cf004A (cf004.a.vm.ts) — mọi array .map mặc định [].
 */
import {reactive, ref, watch} from 'vue';
import {createTGridOptions} from 'nts.uk.vue.web';
import {cfFormatMoneyView, cfToDisplayFromTy} from './cf-money-display';

const vm = getModel('CF004_A');
const exposureChartOpen = ref(false);
const viewTabs = (vm.viewModeOptions ?? []).map(({value, text}) => ({id: value, title: text}));

/** Desk đúng 10 row */
const DESK_10_ROW_H = 30 * 10 + 40;

function formatNumberCell(v: unknown): string {
    const n = Number(v);
    if (!Number.isFinite(n)) return '—';
    return cfFormatMoneyView(n, vm.displayDecimals);
}

function chiPhiHedgeDisplay(): number {
    return cfToDisplayFromTy(
        vm.chiPhiHedgeKy,
        vm.donViHienThi,
        vm.donViTienTe,
        vm.tyGiaThamChieu,
    );
}

function applyNegativeTextColor(
    grid: { features?: Record<string, unknown>[]; dataSource: Record<string, unknown>[] },
    moneyKeys: string[],
): void {
    const colorsTable: { rowId: string; columnKey: string; fg: string }[] = [];
    for (const row of grid.dataSource) {
        const rowId = String(row.id ?? '');
        if (!rowId) continue;
        for (const columnKey of moneyKeys) {
            if (Number(row[columnKey]) < 0) {
                colorsTable.push({rowId, columnKey, fg: 'cf004-a-neg'});
            }
        }
    }
    const rest = (grid.features ?? []).filter((f) => f.name !== 'TextColor');
    grid.features = [
        ...rest,
        {name: 'TextColor', rowId: 'rowId', columnKey: 'columnKey', color: 'fg', colorsTable},
    ];
}

function moneyColW(): number {
    return vm.donViHienThi === 'dong' ? 160 : 110;
}

function buildColumns() {
    const w = moneyColW();
    return [
        {key: 'loaiHopDong', headerText: 'Loại', width: 88},
        {key: 'tctdDoiTac', headerText: 'TCTD', width: 120},
        {key: 'ngayDaoHan', headerText: 'Đáo hạn', width: 100},
        {
            key: 'giaTriHopDong',
            headerText: 'Giá trị',
            width: w,
            dataType: 'number' as const,
            formatter: (v: unknown) => formatNumberCell(v),
        },
        {key: 'donViNgoaiTe', headerText: 'Đơn vị', width: 72},
        {
            key: 'tyGiaKyHan',
            headerText: 'Tỷ giá KH',
            width: 100,
            dataType: 'number' as const,
            formatter: (v: unknown) => formatNumberCell(v),
        },
        {key: 'trangThaiTCTD', headerText: 'TT TCTD', width: 90},
        {
            key: 'lechPercent',
            headerText: 'Lệch %',
            width: 80,
            dataType: 'number' as const,
            formatter: (v: unknown) => formatNumberCell(v),
        },
    ];
}

function mapContractRow(r: Record<string, unknown>) {
    const usd = Number(r.giaTriHopDong);
    return {
        ...r,
        giaTriHopDong: vm.toDisplayUsd(usd),
        /* tỷ giá: hiển thị số tuyệt đối theo decimals view (không scale đơn vị tiền) */
        tyGiaKyHan: Number(r.tyGiaKyHan),
        lechPercent: Number(r.lechPercent),
    };
}

const contractsGrid = reactive(createTGridOptions({
    primaryKey: 'id', gridId: 'cf004-contracts', width: 810,
    height: DESK_10_ROW_H,
    rowHeight: 30,
    headerHeight: 40,
    stretch: 'content',
    fillParent: true,
    minRows: 10, maxRows: 10,
    /* T-033 B4: 8 cột — cố định 2 cột định danh (loại HĐ + TCTD đối tác), H-scroll phần còn lại. */
    fixIdentityKeys: ['loaiHopDong', 'tctdDoiTac'],
    columns: buildColumns(),
    dataSource: [] as Record<string, unknown>[],
}));

function syncGrid() {
    contractsGrid.columns = buildColumns();
    contractsGrid.dataSource = (vm.contractsWithStatus ?? []).map((r) =>
        mapContractRow(r as Record<string, unknown>),
    );
    applyNegativeTextColor(contractsGrid, ['giaTriHopDong']);
}

watch(
    () => [vm.contractsWithStatus, vm.donViTienTe, vm.donViHienThi, vm.tyGiaThamChieu],
    () => syncGrid(),
    {immediate: true, deep: true},
);
</script>

<template>
    <app-page-layout
        align="start"
        class="cf004-a-page"
    >
        <!-- Đơn vị tiền tệ / hiển thị chi phối cả chart Tổng quan lẫn lưới Hợp đồng: criteria B1 cả màn. -->
        <section aria-label="Bộ lọc hiển thị" class="cf004-a-criteria uk-app-criteria-strip cf-group-control">
            <div class="cf-group-control__fields cf004-a-criteria__fields">
                <div class="uk-app-field cf004-a-field--donvi-tiente">
                    <nts-form-label text="Đơn vị tiền tệ"/>
                    <nts-combo-box
                        v-model="vm.donViTienTe"
                        :options="vm.donViTienTeOptions"
                        options-text="text"
                        options-value="value"
                    />
                </div>
                <div class="uk-app-field cf004-a-field--donvi-thang">
                    <nts-form-label text="Đơn vị hiển thị"/>
                    <nts-combo-box
                        v-model="vm.donViHienThi"
                        :options="vm.donViHienThiOptions"
                        options-text="text"
                        options-value="value"
                    />
                </div>
            </div>
        </section>

        <nts-tab-panel v-model="vm.viewMode" :data-source="viewTabs" direction="vertical">
            <!-- DETAIL B2 — 4 KPI + hàng chart (SoT CF-003); cùng cột nhãn -->
            <section v-if="vm.viewMode === 'overview'" aria-label="Tổng quan hedge"
                     class="cf-group-result cf004-a-overview">
                <div class="uk-app-form-row cf004-a-kpi-row">
                    <nts-form-label text="Exposure ròng"/>
                    <div class="uk-app-value-cell">
                        <nts-number-editor
                            :decimallength="vm.displayDecimals"
                            :enable="false"
                            :grouplength="3"
                            :model-value="vm.toDisplayUsd(vm.exposureRong)"
                            :symbol-char="vm.moneyUnitLabel"
                        />
                    </div>
                </div>
                <div class="uk-app-form-row cf004-a-kpi-row">
                    <nts-form-label text="Hedge ratio"/>
                    <div class="uk-app-value-cell">
                        <nts-number-editor
                            :decimallength="1"
                            :enable="false"
                            :model-value="vm.hedgeRatio"
                            symbol-char="%"
                        />
                    </div>
                </div>
                <div class="uk-app-form-row cf004-a-kpi-row">
                    <nts-form-label text="Chi phí hedge kỳ này"/>
                    <div class="uk-app-value-cell">
                        <nts-number-editor
                            :decimallength="vm.displayDecimals"
                            :enable="false"
                            :grouplength="3"
                            :model-value="chiPhiHedgeDisplay()"
                            :symbol-char="vm.moneyUnitLabel"
                        />
                    </div>
                </div>
                <div class="uk-app-form-row cf004-a-kpi-row">
                    <nts-form-label text="Tỷ giá NHNN"/>
                    <div class="uk-app-value-cell cf004-a-value-with-unit">
                        <nts-number-editor
                            :decimallength="0"
                            :enable="false"
                            :grouplength="3"
                            :model-value="vm.tyGiaThamChieu"
                            symbol-char="VND/USD"
                        />
                    </div>
                </div>
            </section>

            <section v-else aria-label="Danh mục hợp đồng" class="cf-group-result">
                <ui-notification
                    v-if="vm.bannerMessage"
                    :message="vm.bannerMessage"
                    storage-key="cf004-tctd-banner"
                />
                <!-- Vùng chỉ 1 bảng — không gắn label B2 thừa -->
                <div
                    v-if="(vm.contractsWithStatus ?? []).length > 0"
                    class="uk-app-grid-host cf-group-grid--content cf004-a-contracts-host"
                >
                    <nts-t-grid :options="contractsGrid"/>
                </div>
                <p v-else class="cf-group-empty">Chưa có hợp đồng phòng ngừa rủi ro tỷ giá nào đang mở.</p>
            </section>
        </nts-tab-panel>

        <table-chart-modal
            v-model="exposureChartOpen"
            :option="vm.exposureChartOption"
            :width="880"
            chart-height="360px"
            title="Exposure ròng và đã hedge theo tháng"
        />

        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button text="Xuất Excel" variant="primary" @click="() => vm.exportExcel()"/>
                    <nts-button
                        v-if="vm.viewMode === 'overview'"
                        text="Biểu đồ exposure"
                        @click="() => (exposureChartOpen = true)"
                    />
                </div>
                <div class="fn-actions__support">
                    <nts-link-button :action="() => vm.goToCashPosition()" direction="peer">Vị thế tiền mặt
                    </nts-link-button>
                    <nts-link-button :action="() => vm.goToForecast()" direction="peer">Dự báo dòng tiền
                    </nts-link-button>
                    <nts-link-button :action="() => vm.goToB03Report()" direction="peer">Báo cáo B03</nts-link-button>
                    <nts-link-button :action="() => vm.goToApprovedList()" direction="peer">TCTD được cấp phép
                    </nts-link-button>
                </div>
            </div>
        </template>
    </app-page-layout>
</template>

<style src="./cf004.a.style.css"></style>
