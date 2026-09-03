<script lang="ts" setup>
/** MAIN-CFO-01  — KPI + table‖chart; explain = modal; SGR = decision card */
/** Wave F · nts-t-grid SoT (R-comp-03) */
import {computed, reactive, ref, watch} from 'vue';
import {fmtNum, vmModel} from '@common/screen';
import {createTGridOptions} from 'nts.uk.vue.web';
import {formulaProvenanceNote} from '../../../_shared/provenance-note';

const vm = getModel('CFO001_A');
/** Boolean Ref proxy — v-model dialog (không bind Ref object truthy) */
const explainOpen = vmModel(vm, 'explainOpen');
const roeChartOpen = ref(false);
const roicChartOpen = ref(false);

/** Desk ôm số dòng data — không ép dòng trống (WS-H / CF-003 SoT).
 * ROW_H 36: cột Nhân tố / Chỉ tiêu có tên + đơn vị dòng 2 (pre-line). */
const ROW_H = 36;
const HEADER_H = 40;
const HBAR = 18;

function deskH(n: number): number {
    return ROW_H * Math.max(n, 1) + HEADER_H + HBAR;
}

const dupontRowCount = ref(7);
const roicRowCount = ref(2);
const dupontDeskStyle = computed(() => ({
    '--cfo001-desk-h': `${deskH(dupontRowCount.value)}px`,
}));
const roicDeskStyle = computed(() => ({
    '--cfo001-desk-h': `${deskH(roicRowCount.value)}px`,
}));

const mapCols = (cols: Array<Record<string, unknown>>) =>
    cols.map((c) => ({...c, headerText: (c.headerText ?? c.header) as string}));

/**
 * T-029: `width: '100%'` bị `parseSizePx()` (grid-layout.ts) parse bằng `parseFloat('100%')` = 100
 * (px, không phải %) — đây là nguyên nhân THẬT của header "Nhân tố"/"Chỉ tiêu" bị cắt chữ (khung
 * grid chỉ rộng ~100-112px thay vì đủ chỗ cho cột metric 220px), KHÔNG phải do `fillParent:false`
 * như suy đoán ban đầu — `fillParent` không có consumer nào trong toàn bộ engine (grep xác nhận:
 * chỉ xuất hiện ở types.ts khai báo + create-tgrid-options.ts set default, không đâu đọc lại giá
 * trị này). `autoFitWindow:true` sửa CẢ 2 lỗi cùng lúc: `effectiveGridWidth` (tính từ
 * `window.innerWidth`, useTGridAutoFit.ts) thay thế hoàn toàn `parseSizePx(options.width,...)` bị
 * lỗi ở trên, và `effectiveGridHeight` thay `height` tĩnh — cho phép minRows/maxRows thật sự có
 * tác dụng (trước đây vô hiệu hoàn toàn vì autoFitWindow chưa từng được bật ở màn nào trong hệ
 * thống — xác nhận qua grep toàn repo). minRows/maxRows là HẰNG SỐ 10/15 theo chuẩn T-029 — không
 * gắn theo số dòng data thật (xem watcher bên dưới, đã bỏ phép gán minRows/maxRows/height động).
 */
const dupontGrid = reactive(
    createTGridOptions({
        primaryKey: 'id',
        gridId: 'cfo001-dupont',
        stretch: 'content',
        fillParent: true,
        autoFitWindow: true,
        minRows: 10,
        maxRows: 15,
        fixIdentityKeys: ['metric'],
        columns: [] as Record<string, unknown>[],
        dataSource: [] as Record<string, unknown>[],
    }),
);

const roicGrid = reactive(
    createTGridOptions({
        primaryKey: 'id',
        gridId: 'cfo001-roic',
        stretch: 'content',
        fillParent: true,
        autoFitWindow: true,
        minRows: 10,
        maxRows: 15,
        fixIdentityKeys: ['metric'],
        columns: [] as Record<string, unknown>[],
        dataSource: [] as Record<string, unknown>[],
    }),
);

watch(
    () => vm.dupontGridColumns,
    (cols) => {
        dupontGrid.columns = mapCols([...(cols ?? [])] as Array<Record<string, unknown>>);
    },
    {immediate: true, deep: true},
);
watch(
    () => vm.dupontGridRows,
    (rows) => {
        const list = [...(rows ?? [])];
        const n = Math.max(list.length, 1);
        dupontRowCount.value = n;
        dupontGrid.dataSource = list;
        /* T-029: KHÔNG còn gán minRows/maxRows/height theo n — hằng số 10/15 (autoFitWindow) đã đủ,
         * gán động trước đây (maxRows=n) tự mâu thuẫn với minRows=10 mỗi khi n<10, vô hiệu hoá floor. */
    },
    {immediate: true, deep: true},
);
watch(
    () => vm.roicGridColumns,
    (cols) => {
        roicGrid.columns = mapCols([...(cols ?? [])] as Array<Record<string, unknown>>);
    },
    {immediate: true, deep: true},
);
watch(
    () => vm.roicGridRows,
    (rows) => {
        const list = [...(rows ?? [])];
        const n = Math.max(list.length, 1);
        roicRowCount.value = n;
        roicGrid.dataSource = list;
        /* T-029: xem chú thích ở watcher dupontGridRows — cùng lý do bỏ gán minRows/maxRows/height. */
    },
    {immediate: true, deep: true},
);

/** % đã là thang 0–100  — không dùng fmtPct (tránh nhân × 00 lần nữa) */
function fmtPercentPoints(n: number, digits = 1): string {
    if (!Number.isFinite(n)) return '—';
    return `${fmtNum(n, digits)}%`;
}
</script>

<template>
    <app-page-layout align="start" class="cfo001-a-page">
        <nts-help-button class="cfo001-a-provenance-help" position="right center">
            {{ formulaProvenanceNote('ROE (#30) · WACC (#88)') }}
            <span v-if="vm.beRoeNote"> — {{ vm.beRoeNote }}</span>
            <span v-if="vm.beWaccNote"> — {{ vm.beWaccNote }}</span>
        </nts-help-button>
        <app-shell-dialog v-model="explainOpen" :width="560" title="Giải thích chỉ số Dupont">
            <div class="cfo001-a-explain">
                <section class="cfo001-a-explain__block">
                    <h3 class="cfo001-a-explain__h">Đây là gì</h3>
                    <p>
                        Dupont tách ROE thành vài nhân tố để biết lợi nhuận ròng, vòng quay tài sản
                        hay đòn bẩy đang kéo kết quả.
                    </p>
                </section>
                <section class="cfo001-a-explain__block">
                    <h3 class="cfo001-a-explain__h">Cách đọc bảng và biểu đồ</h3>
                    <ul class="cfo001-a-explain__list">
                        <li>Bảng: từng nhân tố theo quý; ô «—» = thiếu BCTC kỳ đó.</li>
                        <li>Biểu đồ đường ROE (hoặc ROIC/WACC/EVA ở tab ROIC) cùng dải 8 quý.</li>
                        <li>Bật «Mở rộng 5 nhân tố» để tách Biên LN ròng thành thuế · lãi vay · EBIT/DT.</li>
                    </ul>
                </section>
                <section class="cfo001-a-explain__block">
                    <h3 class="cfo001-a-explain__h">Công thức</h3>
                    <p><strong>3 nhân tố</strong> ROE = Biên LN ròng × Vòng quay tài sản × Đòn bẩy tài chính.</p>
                    <p>
                        <strong>5 nhân tố</strong> Biên LN ròng = Gánh nặng thuế × Gánh nặng lãi vay × Biên LN hoạt
                        động;
                        rồi nhân Vòng quay × Đòn bẩy.
                    </p>
                    <p>
                        <strong>ROIC / EVA:</strong> ROIC = NOPAT / Vốn đầu tư;
                        EVA = NOPAT − WACC × Vốn đầu tư.
                        SGR = ROE × tỷ lệ giữ lại lợi nhuận.
                    </p>
                </section>
                <section class="cfo001-a-explain__block">
                    <h3 class="cfo001-a-explain__h">Việc nên làm tiếp</h3>
                    <ul class="cfo001-a-explain__list">
                        <li>
                            <nts-link-button :action="() => vm.goToBctcGoc()">Xem BCTC gốc</nts-link-button>
                            — đối chiếu số nguồn.
                        </li>
                        <li>
                            <nts-link-button :action="() => vm.goToWaccSettings()">Tham số WACC</nts-link-button>
                            — khi đọc Spread ROIC − WACC.
                        </li>
                        <li v-if="vm.sgrBreach">
                            <nts-link-button :action="() => vm.goToGrowthAnalysis()">
                                Xem phân tích tăng trưởng
                            </nts-link-button>
                            — khi doanh thu tăng nhanh hơn mức tự tài trợ (SGR).
                        </li>
                    </ul>
                </section>
            </div>
            <template #actions>
                <nts-button text="Đóng" variant="primary" @click="explainOpen = false"/>
            </template>
        </app-shell-dialog>

        <nts-tab-panel v-model="vm.activeTab" :data-source="vm.tabs" direction="vertical">
            <div v-if="vm.activeTab === 'dupont'" class="cfo001-a-tab">
                <div class="cfo001-a-toolbar">
                    <nts-checkbox v-model="vm.extendedDupont" text="Mở rộng 5 nhân tố"/>
                </div>

                <div
                    v-if="vm.sgrBreach"
                    aria-label="Cảnh báo tăng trưởng"
                    class="uk-app-decision-row cfo001-a-decision-stack"
                >
                    <aside
                        aria-label="Cảnh báo tăng trưởng so với SGR"
                        class="cfo001-a-decision is-warn"
                        role="status"
                    >
                        <p class="cfo001-a-decision__title">Doanh thu tăng nhanh hơn mức tự tài trợ</p>
                        <p class="cfo001-a-decision__detail">
                            YoY {{ fmtPercentPoints(vm.revGrowthYoY, 1) }}
                            &gt; SGR {{ fmtPercentPoints(vm.sgr, 1) }}
                            <nts-link-button :action="() => vm.goToGrowthAnalysis()">
                                Xem phân tích tăng trưởng
                            </nts-link-button>
                        </p>
                    </aside>
                </div>

                <div class="cfo001-a-kpi-band">
                    <div aria-label="Chỉ số Dupont" class="cfo001-a-kpi-stack">
                        <div class="uk-app-form-row">
                            <nts-form-label text="ROE 2026-Q2"/>
                            <div class="uk-app-value-cell">
                                <nts-number-editor :decimallength="1" :enable="false" :model-value="vm.roeHienTai"
                                                   symbol-char="%"/>
                            </div>
                        </div>
                        <div class="uk-app-form-row">
                            <nts-form-label text="ΔQoQ"/>
                            <div class="uk-app-value-cell">
                                <nts-number-editor :decimallength="1" :enable="false" :model-value="vm.deltaQoQ"
                                                   symbol-char="%"/>
                            </div>
                        </div>
                        <div class="uk-app-form-row">
                            <nts-form-label text="SGR"/>
                            <div class="uk-app-value-cell">
                                <nts-number-editor :decimallength="1" :enable="false" :model-value="vm.sgr"
                                                   symbol-char="%"/>
                            </div>
                        </div>
                        <div class="uk-app-form-row">
                            <nts-form-label text="Nguồn ROE"/>
                            <div class="uk-app-value-cell">
                                <nts-text-editor :enable="false" :model-value="vm.beRoeSource"/>
                                <nts-help-button v-if="vm.beRoeNote" position="right center">{{
                                        vm.beRoeNote
                                    }}
                                </nts-help-button>
                            </div>
                        </div>
                    </div>
                </div>

                <div :style="dupontDeskStyle" aria-label="Bảng Dupont" class="cfo001-a-table-chart__table">
                    <p class="cfo001-a-pane-label">Bảng Dupont</p>
                    <div class="uk-app-grid-host">
                        <nts-t-grid :options="dupontGrid"/>
                    </div>
                </div>
            </div>

            <div v-else class="cfo001-a-tab">
                <div aria-label="Chỉ số ROIC" class="cfo001-a-kpi-stack">
                    <div class="uk-app-form-row">
                        <nts-form-label text="ROIC kỳ hiện tại"/>
                        <div class="uk-app-value-cell">
                            <nts-number-editor :decimallength="2" :enable="false" :model-value="vm.roicHienTai"
                                               symbol-char="%"/>
                        </div>
                    </div>
                    <div class="uk-app-form-row">
                        <nts-form-label text="Spread ROIC − WACC"/>
                        <div class="uk-app-value-cell">
                            <nts-number-editor :decimallength="2" :enable="false" :model-value="vm.spreadHienTai"
                                               symbol-char="%"/>
                        </div>
                    </div>
                    <div class="uk-app-form-row">
                        <nts-form-label text="EVA / LN kinh tế"/>
                        <div class="uk-app-value-cell">
                            <nts-number-editor :enable="false" :grouplength="3" :model-value="vm.evaHienTai"
                                               symbol-char="₫"/>
                        </div>
                    </div>
                </div>
                <div :style="roicDeskStyle" aria-label="Bảng ROIC" class="cfo001-a-table-chart__table">
                    <p class="cfo001-a-pane-label">Bảng ROIC</p>
                    <div class="uk-app-grid-host">
                        <nts-t-grid :options="roicGrid"/>
                    </div>
                </div>
            </div>
        </nts-tab-panel>

        <table-chart-modal
            v-model="roeChartOpen"
            :option="vm.weekChartOption"
            :width="880"
            chart-height="360px"
            title="ROE theo quý (8 quý)"
        />
        <table-chart-modal
            v-model="roicChartOpen"
            :option="vm.roicChartOption"
            :width="880"
            chart-height="360px"
            title="ROIC / WACC / EVA theo quý (8 quý)"
        />

        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button text="Giải thích chỉ số" @click="() => vm.toggleExplain()"/>
                    <nts-button text="Xuất Excel" @click="() => vm.exportExcel()"/>
                    <nts-button
                        v-if="vm.activeTab === 'dupont'"
                        text="Biểu đồ ROE"
                        @click="() => (roeChartOpen = true)"
                    />
                    <nts-button
                        v-else
                        text="Biểu đồ ROIC"
                        @click="() => (roicChartOpen = true)"
                    />
                </div>
                <div class="fn-actions__support">
                    <nts-link-button :action="() => vm.goToBctcGoc()">Xem BCTC gốc</nts-link-button>
                    <nts-link-button :action="() => vm.goToWaccSettings()">Tham số WACC</nts-link-button>
                </div>
            </div>
        </template>
    </app-page-layout>
</template>

<style src="./cfo001.a.style.css"></style>
