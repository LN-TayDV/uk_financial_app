<script lang="ts" setup>
/** Pattern J (ANALYTICS PAIR) — table‖chart cùng viewport */
import {computed, reactive, ref, watch} from 'vue';
import {fmtMoney, fmtNum, vmModel} from '@common/screen';
import {createTGridOptions} from 'nts.uk.vue.web';

const vm = getModel('APAR003_A');
/** Boolean Ref proxy — v-model dialog (không bind Ref object truthy) */
const explainOpen = vmModel(vm, 'explainOpen');

/** Desk min 10 body rows (T1) — 30*n + 40 + 18 */
const ROW_H = 30;
const HEADER_H = 40;
const HBAR = 18;
const DESK_MIN = 10;

function deskH(n: number): number {
    return ROW_H * Math.max(n, DESK_MIN) + HEADER_H + HBAR;
}

const trendRowCount = ref(DESK_MIN);
const trendDeskStyle = computed(() => ({
    '--apar003-desk-h': `${deskH(trendRowCount.value)}px`,
}));

/** Ratio / DIO — số vi-VN only; đơn vị trên header (pre-line), không append cell. */
function formatRatio(v: number | null): string {
    if (v === null) return '—';
    return fmtNum(v, 2);
}

function formatDays(v: number | null): string {
    if (v === null) return '—';
    return fmtNum(v, 1);
}

const trendGrid = reactive(createTGridOptions({
    primaryKey: 'period', gridId: 'apar003-trend', width: 788,
    height: deskH(DESK_MIN),
    stretch: 'content', fillParent: true,
    minRows: DESK_MIN, maxRows: 16,
    /* T-033 B4: 7 cột — cố định cột định danh "Kỳ", H-scroll phần còn lại. */
    fixIdentityKeys: ['period'],
    columns: [
        {key: 'period', headerText: 'Kỳ', width: 88},
        {key: 'tonKho', headerText: 'Tồn kho\n(VND)', width: 128, formatter: (v) => fmtMoney(v)},
        {key: 'gvhb', headerText: 'GVHB\n(VND)', width: 128, formatter: (v) => fmtMoney(v)},
        {key: 'tonKhoBQ', headerText: 'Tồn kho BQ\n(VND)', width: 128, formatter: (v) => fmtMoney(v)},
        {
            key: 'vongQuay',
            headerText: 'Vòng quay\n(lần/quý)',
            width: 120,
            formatter: (v) => formatRatio(v as number | null)
        },
        {key: 'dio', headerText: 'DIO\n(ngày)', width: 100, formatter: (v) => formatDays(v as number | null)},
        {key: 'isThat', headerText: 'Nguồn', width: 96, formatter: (v) => (v ? 'Thật' : 'Minh hoạ')},
    ],
    dataSource: [] as Record<string, unknown>[],
}));

watch(() => vm.trendRows, (rows) => {
    const list = [...(rows ?? [])];
    const n = Math.max(list.length, DESK_MIN);
    trendRowCount.value = Math.min(Math.max(list.length, DESK_MIN), 16);
    trendGrid.dataSource = list;
    trendGrid.minRows = DESK_MIN;
    trendGrid.maxRows = Math.max(n, DESK_MIN);
    trendGrid.height = deskH(trendRowCount.value);
}, {immediate: true, deep: true});
</script>

<template>
    <app-page-layout align="start" class="apar003-a-page">
        <app-shell-dialog v-model="explainOpen" :width="560" title="Giải thích DIO">
            <div class="apar003-a-explain">
                <section class="apar003-a-explain__block">
                    <h3 class="apar003-a-explain__h">Đây là gì</h3>
                    <p>DIO là số ngày tồn kho bình quân nằm trên kệ trước khi bán — cùng vòng quay tồn kho theo quý.</p>
                </section>
                <section class="apar003-a-explain__block">
                    <h3 class="apar003-a-explain__h">Cách đọc</h3>
                    <ul class="apar003-a-explain__list">
                        <li>Bảng 8 quý: tồn kho, GVHB, vòng quay, DIO.</li>
                        <li>Biểu đồ tồn kho và DIO cùng dải — mở bằng nút Biểu đồ.</li>
                        <li>ΔTồn kho QoQ trên KPI là biến động kỳ gần nhất.</li>
                    </ul>
                </section>
                <section class="apar003-a-explain__block">
                    <h3 class="apar003-a-explain__h">Công thức</h3>
                    <p>DIO = Tồn kho bình quân / GVHB kỳ × 91 ngày (ngày/quý).</p>
                    <p>Vòng quay = GVHB kỳ / Tồn kho bình quân (lần/quý).</p>
                </section>
                <section class="apar003-a-explain__block">
                    <h3 class="apar003-a-explain__h">Việc nên làm</h3>
                    <ul class="apar003-a-explain__list">
                        <li>
                            <nts-link-button :action="() => vm.goToApar001()">Xem CCC / Phân tích phải thu
                            </nts-link-button>
                        </li>
                    </ul>
                </section>
            </div>
            <template #actions>
                <nts-button text="Đóng" variant="primary" @click="explainOpen = false"/>
            </template>
        </app-shell-dialog>

        <template v-if="vm.hasData">
            <div aria-label="Chỉ số quyết định" class="apar003-a-keyinfo">
                <div class="uk-app-form-row">
                    <nts-form-label text="Tồn kho hiện tại"/>
                    <div class="uk-app-value-cell">
                        <nts-number-editor :enable="false" :grouplength="3" :model-value="vm.tonKhoHienTai"
                                           symbol-char="VNĐ"/>
                    </div>
                </div>
                <div class="uk-app-form-row">
                    <nts-form-label text="Vòng quay tồn kho"/>
                    <div class="uk-app-value-cell">
                        <nts-number-editor :decimallength="2" :enable="false" :model-value="vm.vongQuayHienTai"
                                           symbol-char="lần/quý"/>
                    </div>
                </div>
                <div class="uk-app-form-row">
                    <nts-form-label text="DIO"/>
                    <div class="uk-app-value-cell">
                        <nts-number-editor :decimallength="1" :enable="false" :model-value="vm.dioHienTai"
                                           symbol-char="ngày"/>
                        <nts-help-button position="right center">DIO &gt; 45 ngày thường cần rà soát tồn kho chậm.
                        </nts-help-button>
                    </div>
                </div>
                <div class="uk-app-form-row">
                    <nts-form-label text="ΔTồn kho QoQ"/>
                    <div class="uk-app-value-cell">
                        <nts-number-editor :enable="false" :grouplength="3" :model-value="vm.deltaQoQ.abs"
                                           symbol-char="VNĐ"/>
                        <nts-help-button v-if="vm.deltaQoQ.pct !== null" position="right center">
                            {{ fmtNum(vm.deltaQoQ.pct, 1) }}%
                        </nts-help-button>
                    </div>
                </div>
            </div>

            <section :style="trendDeskStyle" aria-label="Bảng xu hướng 8 quý" class="apar003-a-table-block">
                <p class="apar003-a-table-block__label">Bảng xu hướng 8 quý — Tồn kho / GVHB / Vòng quay / DIO</p>
                <div class="apar003-a-pair">
                    <div class="apar003-a-pair__table uk-app-grid-host apar003-a-grid-host">
                        <nts-t-grid :options="trendGrid"/>
                    </div>
                    <div class="apar003-a-chart-box">
                        <p class="apar003-a-chart-caption">Xu hướng Tồn kho &amp; DIO — 8 quý</p>
                        <nts-chart :option="vm.trendChartOption" height="360px" width="100%"/>
                    </div>
                </div>
            </section>
        </template>

        <section v-else class="apar003-a-card apar003-a-empty">
            <p>Chưa nạp tồn kho.
                <nts-link-button :action="() => vm.goToDataSource()">Nguồn dữ liệu</nts-link-button>
            </p>
        </section>

        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button text="Giải thích" @click="() => vm.toggleExplain()"/>
                    <nts-button text="Xuất Excel" @click="() => vm.exportExcel()"/>
                </div>
                <div class="fn-actions__support">
                    <nts-link-button :action="() => vm.goToDataSource()">Mở nguồn dữ liệu BCTC</nts-link-button>
                    <nts-link-button :action="() => vm.goToApar001()">Xem CCC / Phân tích phải thu</nts-link-button>
                </div>
            </div>
        </template>
    </app-page-layout>
</template>

<style src="./apar003.a.style.css"></style>
