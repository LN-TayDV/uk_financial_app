<script lang="ts" setup>
/** Wave E · UK Classic MAIN · 16 */
/** Wave D · D-MAIN · R-fin-L-03 — one-viewport: 6 tab facets (Dự án|MC|Kịch bản|Hòa vốn|Cây|Đã lưu) */
/** Wave F · nts-t-grid SoT (R-comp-03) */
import {reactive, ref, watch} from 'vue';
import {fmtMoney, fmtNum, vmModel} from '@common/screen';
import {createTGridOptions, formatMoneyCompact} from 'nts.uk.vue.web';
import {formulaProvenanceNote} from '../../../_shared/provenance-note';

const vm = getModel('CFO003_A');
/** Boolean Ref proxy — v-model dialog (không bind Ref object truthy) */
const explainOpen = vmModel(vm, 'explainOpen');
/** Bảng DCF theo năm trước đây hiện luôn trong tab (bảng+chart chiếm hết chiều rộng, layout xấu ở
 * viewport hẹp) — theo yêu cầu người dùng, chuyển vào modal qua 1 nút bấm, giữ đúng LAW.md's "Pair
 * table‖chart: luôn 2 pane cùng lúc" (khi mở modal vẫn hiện cả bảng lẫn chart cùng lúc, không tách). */
const dcfModalOpen = ref(false);

function formatTy(v: number): string {
    return fmtNum(v / 1e9, 2) + ' tỷ';
}

/** TextBox / formatter có thể trả chuỗi vi-VN (`3.200.000.000`) — Number() sẽ cắt sai. */
function parseDong(value: unknown): number {
    if (typeof value === 'number' && Number.isFinite(value)) return value;
    const raw = String(value ?? '').trim().replace(/\s/g, '').replace(/₫/g, '');
    if (!raw) return NaN;
    const normalized = raw.includes(',')
        ? raw.replace(/\./g, '').replace(',', '.')
        : raw.replace(/\./g, '');
    const n = Number(normalized);
    return Number.isFinite(n) ? n : NaN;
}

/** Desk ôm số dòng data — WS-H / CF-003 SoT: 30*n + 40 + 18 */
const ROW_H = 30;
const HEADER_H = 40;
const HBAR = 18;

function deskH(n: number): number {
    return ROW_H * Math.max(n, 1) + HEADER_H + HBAR;
}

/** T-029: autoFitWindow:true + minRows/maxRows hằng số 10/15 — xem cfo/001/a's commit cho lý do
 * (minRows>maxRows trước đây bị watcher gán maxRows=n mỗi lần cập nhật, luôn ≤10 khi n<10). */
const cashflowGrid = reactive(createTGridOptions({
    primaryKey: 'nam', gridId: 'cfo003-cf',
    stretch: 'content', fillParent: true,
    autoFitWindow: true,
    minRows: 10, maxRows: 15,
    columns: [
        {key: 'nhan', headerText: 'Năm', width: 72},
        {key: 'cf', headerText: 'Dòng tiền (₫)', width: 140, formatter: (v) => fmtMoney(Math.round(Number(v)))},
        {key: 'dcf', headerText: 'DCF (₫)', width: 140, formatter: (v) => fmtMoney(Math.round(Number(v)))},
        {key: 'luyKe', headerText: 'Lũy kế DCF (₫)', width: 150, formatter: (v) => fmtMoney(Math.round(Number(v)))},
    ],
    dataSource: [] as Record<string, unknown>[],
}));

const cashflowInputGrid = reactive(createTGridOptions({
    primaryKey: 'id',
    gridId: 'cfo003-cashflow-input',
    stretch: 'fill',
    fillParent: true,
    autoFitWindow: true,
    minRows: 10,
    maxRows: 15,
    selectionMode: 'cell',
    ntsControls: [{name: 'cashflow', controlType: 'TextBox'}],
    columns: [
        {key: 'nam', headerText: 'Kỳ', width: 72},
        {
            key: 'dongTien',
            headerText: 'Dòng tiền (₫)',
            width: 200,
            dataType: 'number',
            ntsControl: 'cashflow',
            constraint: {required: true, checkInputAny: true},
            formatter: (v) => fmtMoney(Math.round(Number(v))),
            onChange: async (_key, rowId, value) => {
                const n = parseDong(value);
                if (!Number.isFinite(n)) return;
                vm.setCashflowYear(Number(rowId) - 1, n);
            },
        },
    ],
    dataSource: [] as Record<string, unknown>[],
}));

const projectMasterGrid = reactive(createTGridOptions({
    primaryKey: 'id',
    gridId: 'cfo003-project-master',
    width: 332,
    height: 420,
    stretch: 'fill',
    fillParent: true,
    minRows: 12,
    maxRows: 12,
    selectionMode: 'row',
    selectedRowId: 'current',
    onRowClick: (rowId) => vm.selectProject(String(rowId)),
    columns: [
        {key: 'ma', headerText: 'Mã', width: 72},
        {key: 'ten', headerText: 'Tên dự án', width: 160},
        {key: 'npv', headerText: 'NPV', width: 100, formatter: (v) => formatMoneyCompact(Number(v))},
    ],
    dataSource: [] as Record<string, unknown>[],
}));

const vongLapGrid = reactive(createTGridOptions({
    primaryKey: 'vongLap', gridId: 'cfo003-vonglap', width: 640, height: 130,
    stretch: 'content', fillParent: true,
    fixIdentityKeys: ['vongLap'],
    columns: [
        {key: 'vongLap', headerText: 'Vòng lặp', width: 80},
        {
            key: 'ebitdaMo',
            headerText: 'EBITDA mô phỏng (₫)',
            width: 140,
            formatter: (v) => fmtMoney(Math.round(Number(v)))
        },
        {key: 'tran', headerText: 'Trần 30% EBITDA (₫)', width: 140, formatter: (v) => fmtMoney(Math.round(Number(v)))},
        {
            key: 'laiVayThucTe',
            headerText: 'Lãi vay thực tế (₫)',
            width: 140,
            formatter: (v) => fmtMoney(Math.round(Number(v)))
        },
        {
            key: 'vuotTran',
            headerText: 'Phần vượt trần (₫)',
            width: 140,
            formatter: (v) => fmtMoney(Math.round(Number(v)))
        },
    ],
    dataSource: [] as Record<string, unknown>[],
}));

const hoaVonGrid = reactive(createTGridOptions({
    primaryKey: 'loai', gridId: 'cfo003-hoavon', width: 420, height: 130,
    stretch: 'content', fillParent: true,
    fixIdentityKeys: ['loai'],
    columns: [
        {key: 'loai', headerText: 'Loại hòa vốn', width: 260},
        {key: 'giaTri', headerText: 'Doanh thu (₫)', width: 160, formatter: (v) => fmtMoney(Math.round(Number(v)))},
    ],
    dataSource: [] as Record<string, unknown>[],
}));

const projectsGrid = reactive(createTGridOptions({
    primaryKey: 'id', gridId: 'cfo003-projects', width: 380, height: 420,
    stretch: 'fill', fillParent: true, minRows: 12, maxRows: 12,
    selectionMode: 'row', selectedRowId: null as string | null,
    onRowClick: (rowId) => vm.selectSavedProject(String(rowId)),
    columns: [
        {key: 'ma', headerText: 'Mã', width: 80},
        {key: 'ten', headerText: 'Tên dự án', width: 180},
        {key: 'npv', headerText: 'NPV', width: 120, formatter: (v) => fmtMoney(Math.round(Number(v)))},
    ],
    dataSource: [] as Record<string, unknown>[],
}));

watch(() => vm.mauVongLapTranNd132, (rows) => {
    vongLapGrid.dataSource = [...(rows ?? [])];
}, {immediate: true, deep: true});
watch(() => vm.cashflowYearRows, (rows) => {
    /* T-029: KHÔNG còn gán minRows/maxRows/height theo n — hằng số 10/15 (autoFitWindow) đã đủ. */
    cashflowGrid.dataSource = [...(rows ?? [])];
}, {immediate: true, deep: true});
watch(
    () => vm.dongTien,
    (rows) => {
        cashflowInputGrid.dataSource = rows.map((dongTien, index) => ({
            id: index + 1,
            nam: `N${index + 1}`,
            dongTien,
        }));
    },
    {immediate: true, deep: true},
);
watch(
    () => [vm.hoaVonKeToan, vm.hoaVonTienMat, vm.hoaVonTaiChinh] as const,
    () => {
        hoaVonGrid.dataSource = [
            {loai: 'Hòa vốn kế toán (Doanh thu)', giaTri: vm.hoaVonKeToan},
            {loai: 'Hòa vốn tiền mặt (Doanh thu)', giaTri: vm.hoaVonTienMat},
            {loai: 'Hòa vốn tài chính (Doanh thu)', giaTri: vm.hoaVonTaiChinh},
        ];
    },
    {immediate: true},
);
watch(() => vm.savedProjects, (rows) => {
    projectsGrid.dataSource = [...(rows ?? [])];
}, {immediate: true, deep: true});
watch(
    () => vm.selectedSavedProjectId,
    (id) => {
        projectsGrid.selectedRowId = id;
    },
    {immediate: true},
);
watch(
    () => vm.projectMasterRows,
    (rows) => {
        projectMasterGrid.dataSource = [...(rows ?? [])];
    },
    {immediate: true, deep: true},
);
watch(
    () => vm.selectedProjectId,
    (id) => {
        projectMasterGrid.selectedRowId = id;
    },
    {immediate: true},
);
</script>

<template>
    <app-page-layout align="start" class="cfo003-a-page" scroll-host>
        <nts-help-button class="cfo003-a-provenance-help" position="right center">
            {{ formulaProvenanceNote('NPV/IRR/MIRR/PI (#62 #63 #64 #65 #67)') }}
            <span v-if="vm.beBudgetNote"> — {{ vm.beBudgetNote }}</span>
        </nts-help-button>
        <app-shell-dialog v-model="explainOpen" :width="560" title="Giải thích WACC &amp; NPV">
            <div class="cfo003-a-explain">
                <section class="cfo003-a-explain__block">
                    <h3 class="cfo003-a-explain__h">Đây là gì</h3>
                    <p>
                        Màn thẩm định dự án: NPV/IRR/payback theo dòng tiền và lãi suất chiết khấu
                        (mặc định WACC), kèm Monte Carlo, kịch bản, hòa vốn và quyền chọn thực.
                    </p>
                </section>
                <section class="cfo003-a-explain__block">
                    <h3 class="cfo003-a-explain__h">Cách đọc</h3>
                    <ul class="cfo003-a-explain__list">
                        <li>NPV &gt; 0 và IRR &gt; chiết khấu → khả thi ở giả định hiện tại.</li>
                        <li>MIRR / PI bổ sung cạnh NPV; Monte Carlo cho VaR và xác suất NPV âm.</li>
                        <li>Hòa vốn: thứ tự Tài chính ≥ Kế toán ≥ Tiền mặt.</li>
                        <li>Base đồng bộ tab Dự án; Worst/Best là dòng tiền độc lập.</li>
                    </ul>
                </section>
                <section class="cfo003-a-explain__block">
                    <h3 class="cfo003-a-explain__h">Công thức</h3>
                    <p>Lãi suất chiết khấu mặc định = WACC (Tham số WACC ≈ 11,1%).</p>
                    <p>NPV = −CapEx + Σ CF_t / (1+r)^t. Dòng tiền dự án không trừ lãi vay — lãi đã nằm trong WACC.</p>
                    <p>Giá trị quyền chọn thực = Xác suất thành công × max(PV mở rộng − Chi phí mở rộng, 0).</p>
                </section>
                <section class="cfo003-a-explain__block">
                    <h3 class="cfo003-a-explain__h">Việc nên làm</h3>
                    <ul class="cfo003-a-explain__list">
                        <li>Chạy Monte Carlo khi cần cảm nhận rủi ro phân phối NPV.</li>
                        <li>Lưu dự án để so sánh nhiều phương án ở tab Đã lưu.</li>
                    </ul>
                </section>
            </div>
            <template #actions>
                <nts-button text="Đóng" variant="primary" @click="explainOpen = false"/>
            </template>
        </app-shell-dialog>

        <app-shell-dialog v-model="dcfModalOpen" :width="880" title="DCF theo năm">
            <div class="cfo003-a-pair">
                <div class="uk-app-grid-host cfo003-a-dcf-host cfo003-a-pair__table">
                    <nts-t-grid :options="cashflowGrid"/>
                </div>
                <div class="cfo003-a-chart-box">
                    <nts-chart :option="vm.cashflowChartOption" height="360px" width="100%"/>
                </div>
            </div>
            <template #actions>
                <nts-button text="Đóng" variant="primary" @click="dcfModalOpen = false"/>
            </template>
        </app-shell-dialog>

        <nts-tab-panel v-model="vm.activeTab" :data-source="vm.tabs" direction="horizontal">
            <template v-if="vm.activeTab === 'du_an'">
                <app-master-detail-layout :master-width="360" class="cfo003-a-md">
                    <template #master>
                        <div aria-label="Danh sách dự án" class="cfo003-a-md__master">
                            <div class="uk-app-grid-host cfo003-a-master-host">
                                <nts-t-grid :options="projectMasterGrid"/>
                            </div>
                        </div>
                    </template>
                    <template #detail>
                        <div class="cfo003-a-md__detail cfo003-a-detail cfo003-a-form">
                            <div class="uk-app-form-row">
                                <nts-form-label required text="Mã dự án"/>
                                <div class="uk-app-value-cell">
                                    <nts-text-editor
                                        v-model="vm.maDuAn"
                                        :constraint="{maxLength: 20}"
                                        :width="120"
                                    />
                                </div>
                            </div>
                            <div class="uk-app-form-row">
                                <nts-form-label required text="Tên dự án"/>
                                <div class="uk-app-value-cell">
                                    <nts-text-editor v-model="vm.tenDuAn"/>
                                </div>
                            </div>
                            <div class="uk-app-form-row uk-app-form-row--top">
                                <nts-form-label text="Mô tả dự án"/>
                                <div class="uk-app-value-cell">
                                    <nts-multiline-editor
                                        v-model="vm.moTaDuAn"
                                        :rows="6"
                                        class="cfo003-a-mota"
                                    />
                                </div>
                            </div>
                            <div class="uk-app-form-row">
                                <nts-form-label required text="CapEx"/>
                                <div class="uk-app-value-cell">
                                    <nts-number-editor
                                        v-model="vm.chiPhiDauTu"
                                        :decimallength="0"
                                        :grouplength="3"
                                        :min="0"
                                    />
                                </div>
                            </div>
                            <div class="uk-app-form-row">
                                <nts-form-label required text="Chiết khấu (%)"/>
                                <div class="uk-app-value-cell">
                                    <nts-number-editor
                                        v-model="vm.laiSuatChietKhau"
                                        :decimallength="2"
                                        :max="100"
                                        :min="0"
                                    />
                                    <nts-help-button position="right center">
                                        Mặc định theo WACC (Tham số WACC). Có thể ghi đè cho từng dự án.
                                    </nts-help-button>
                                </div>
                            </div>
                            <div class="uk-app-form-row uk-app-form-row--top">
                                <nts-form-label required text="Dòng tiền dự án"/>
                                <div class="uk-app-value-cell">
                                    <div class="cfo003-a-row-stack">
                                        <div class="cfo003-a-cashflow-toolbar">
                                            <nts-button
                                                class="cfo003-a-btn-gray"
                                                size="small"
                                                text="+ Năm"
                                                variant="default"
                                                @click="() => vm.addYear()"
                                            />
                                        </div>
                                        <div class="uk-app-grid-host cfo003-a-cashflow-host">
                                            <nts-t-grid :options="cashflowInputGrid"/>
                                        </div>
                                    </div>
                                    <nts-help-button position="right center">
                                        Sửa ô Dòng tiền — NPV, IRR và DCF được tính lại tức thời.
                                    </nts-help-button>
                                </div>
                            </div>
                            <div class="uk-app-form-row">
                                <nts-form-label text="NPV"/>
                                <div class="uk-app-value-cell">
                                    <nts-number-editor :enable="false" :grouplength="3" :model-value="vm.npvTab1"
                                                       symbol-char="₫"/>
                                    <nts-help-button position="right center">
                                        NPV = −CapEx + Σ CF_t / (1+r)^t. Dương và biên an toàn đủ → khả thi.
                                    </nts-help-button>
                                </div>
                            </div>
                            <div class="uk-app-form-row">
                                <nts-form-label text="IRR"/>
                                <div class="uk-app-value-cell">
                                    <nts-number-editor :decimallength="1" :enable="false" :model-value="vm.irrTab1"
                                                       symbol-char="%"/>
                                    <nts-help-button position="right center">
                                        IRR là lãi suất làm NPV = 0. So với chiết khấu: IRR &gt; r → biên dương.
                                    </nts-help-button>
                                </div>
                            </div>
                            <div class="uk-app-form-row">
                                <nts-form-label text="Hoàn vốn CK"/>
                                <div class="uk-app-value-cell">
                                    <nts-number-editor :decimallength="1" :enable="false" :model-value="vm.paybackTab1"
                                                       symbol-char="năm"/>
                                    <nts-help-button position="right center">
                                        Thời gian hoàn vốn chiết khấu: số năm lũy kế DCF đủ bù CapEx.
                                    </nts-help-button>
                                </div>
                            </div>
                            <div class="uk-app-form-row">
                                <nts-form-label text="MIRR / PI"/>
                                <div class="uk-app-value-cell">
                                    <div class="cfo003-a-row-inline">
                                        <nts-number-editor :decimallength="1" :enable="false" :model-value="vm.mirrTab1"
                                                           symbol-char="%"/>
                                        <nts-number-editor :decimallength="2" :enable="false" :model-value="vm.piTab1"/>
                                    </div>
                                    <nts-help-button position="right center">
                                        MIRR tái đầu tư dòng vào theo WACC. PI = PV dòng tiền / CapEx (&gt; 1 hỗ trợ đầu
                                        tư).
                                    </nts-help-button>
                                </div>
                            </div>
                            <div class="uk-app-form-row uk-app-form-row--top">
                                <nts-form-label text="Kết luận"/>
                                <div class="uk-app-value-cell">
                                    <aside
                                        :class="vm.npvTab1 > 0 ? 'is-ok' : 'is-warn'"
                                        aria-label="Kết luận thẩm định"
                                        class="cfo003-a-decision"
                                        role="status"
                                    >
                                        <p class="cfo003-a-decision__title">{{ vm.ketLuan }}</p>
                                    </aside>
                                </div>
                            </div>
                            <div class="cfo003-a-section-label">
                                <span>DCF theo năm</span>
                                <nts-help-button position="right center">
                                    Dòng tiền, DCF và lũy kế theo năm — cột CF + đường lũy kế DCF (điểm hoàn vốn).
                                </nts-help-button>
                            </div>
                            <nts-button text="Xem DCF theo năm" @click="() => (dcfModalOpen = true)"/>
                        </div>
                    </template>
                </app-master-detail-layout>
            </template>

            <template v-else-if="vm.activeTab === 'monte_carlo'">
                <section class="cfo003-a-card">
                    <h3 class="cfo003-a-card-title">Mô phỏng Monte Carlo (minh hoạ theo baseline)</h3>
                    <div class="cfo003-a-form">
                        <div class="uk-app-form-row">
                            <nts-form-label required text="Số vòng lặp"/>
                            <div class="uk-app-value-cell">
                                <nts-number-editor v-model="vm.soVongLap" :decimallength="0" :max="100000" :min="1000"/>
                            </div>
                        </div>
                        <div class="uk-app-form-row">
                            <nts-form-label text="Seed ngẫu nhiên"/>
                            <div class="uk-app-value-cell">
                                <nts-number-editor v-model="vm.seedNgauNhien" :decimallength="0" :min="0"/>
                            </div>
                        </div>
                        <div class="uk-app-form-row">
                            <nts-form-label required text="Phân phối Doanh thu"/>
                            <div class="uk-app-value-cell">
                                <nts-combo-box
                                    v-model="vm.phanPhoiDoanhThu"
                                    :options="[{value: 'normal', text: 'Normal'}, {value: 'triangular', text: 'Triangular'}]"
                                    options-text="text"
                                    options-value="value"
                                />
                            </div>
                        </div>
                        <div class="uk-app-form-row">
                            <nts-form-label required text="Phân phối Chi phí"/>
                            <div class="uk-app-value-cell">
                                <nts-combo-box
                                    v-model="vm.phanPhoiChiPhi"
                                    :options="[{value: 'normal', text: 'Normal'}, {value: 'triangular', text: 'Triangular'}]"
                                    options-text="text"
                                    options-value="value"
                                />
                            </div>
                        </div>
                        <div class="uk-app-form-row uk-app-form-row--top">
                            <nts-form-label text="Giao dịch liên kết"/>
                            <div class="uk-app-value-cell">
                                <nts-checkbox
                                    v-model="vm.coGiaoDichLienKet"
                                    text="Có — tính lại trần ND132 mỗi vòng lặp"
                                />
                            </div>
                        </div>

                        <template v-if="vm.daChayMoPhong">
                            <div class="uk-app-form-row">
                                <nts-form-label text="NPV kỳ vọng"/>
                                <div class="uk-app-value-cell">
                                    <nts-number-editor :enable="false" :grouplength="3" :model-value="vm.npvKyVong"
                                                       symbol-char="₫"/>
                                </div>
                            </div>
                            <div class="uk-app-form-row">
                                <nts-form-label text="VaR 95%"/>
                                <div class="uk-app-value-cell">
                                    <nts-number-editor :enable="false" :grouplength="3" :model-value="vm.var95"
                                                       symbol-char="₫"/>
                                </div>
                            </div>
                            <div class="uk-app-form-row">
                                <nts-form-label text="CVaR 95%"/>
                                <div class="uk-app-value-cell">
                                    <nts-number-editor :enable="false" :grouplength="3" :model-value="vm.cvar95"
                                                       symbol-char="₫"/>
                                </div>
                            </div>
                            <div class="uk-app-form-row">
                                <nts-form-label text="Xác suất NPV âm"/>
                                <div class="uk-app-value-cell">
                                    <nts-number-editor :decimallength="1" :enable="false" :model-value="vm.xacSuatNpvAm"
                                                       symbol-char="%"/>
                                </div>
                            </div>
                        </template>

                        <div
                            v-if="vm.daChayMoPhong && vm.coGiaoDichLienKet"
                            class="uk-app-form-row uk-app-form-row--top"
                        >
                            <nts-form-label text="Trần ND132 (3 vòng mẫu)"/>
                            <div class="uk-app-value-cell">
                                <div class="uk-app-grid-host cfo003-a-wide-host">
                                    <nts-t-grid :options="vongLapGrid"/>
                                </div>
                                <nts-help-button position="right center">
                                    Minh hoạ 3 vòng mẫu trên tổng {{ fmtMoney(vm.soVongLap) }} vòng đã chạy — trần lãi
                                    vay theo ND132.
                                </nts-help-button>
                            </div>
                        </div>
                    </div>
                </section>
            </template>

            <template v-else-if="vm.activeTab === 'kich_ban'">
                <section aria-label="Kịch bản" class="cfo003-a-criteria uk-app-criteria-strip">
                    <div class="cfo003-a-criteria__field">
                        <nts-form-label text="Kịch bản"/>
                        <div class="cfo003-a-row-inline">
                            <nts-button :variant="vm.kichBan === 'worst' ? 'danger' : 'default'" text="Worst"
                                        @click="() => vm.setKichBan('worst')"/>
                            <nts-button :variant="vm.kichBan === 'base' ? 'primary' : 'default'" text="Base"
                                        @click="() => vm.setKichBan('base')"/>
                            <nts-button :variant="vm.kichBan === 'best' ? 'primary' : 'default'" text="Best"
                                        @click="() => vm.setKichBan('best')"/>
                        </div>
                    </div>
                </section>
                <section class="cfo003-a-card">
                    <h3 class="cfo003-a-card-title">Kịch bản Best / Base / Worst</h3>
                    <div class="cfo003-a-form">
                        <div class="uk-app-form-row">
                            <nts-form-label text="NPV"/>
                            <div class="uk-app-value-cell">
                                <nts-number-editor :enable="false" :grouplength="3" :model-value="vm.npvKichBan"
                                                   symbol-char="₫"/>
                            </div>
                        </div>
                        <div class="uk-app-form-row">
                            <nts-form-label text="IRR"/>
                            <div class="uk-app-value-cell">
                                <nts-number-editor :decimallength="1" :enable="false" :model-value="vm.irrKichBan"
                                                   symbol-char="%"/>
                            </div>
                        </div>
                        <div class="uk-app-form-row">
                            <nts-form-label text="Khả thi"/>
                            <div class="uk-app-value-cell">
                                <nts-text-editor :enable="false"
                                                 :model-value="vm.khaThi ? 'Khả thi' : 'Không khả thi'"/>
                            </div>
                        </div>
                    </div>
                </section>
            </template>

            <template v-else-if="vm.activeTab === 'hoa_von'">
                <section class="cfo003-a-card">
                    <h3 class="cfo003-a-card-title">3 loại điểm hòa vốn (minh hoạ)</h3>
                    <div class="cfo003-a-form">
                        <div class="uk-app-form-row uk-app-form-row--top">
                            <nts-form-label text="Doanh thu hòa vốn"/>
                            <div class="uk-app-value-cell">
                                <div class="cfo003-a-pair">
                                    <div class="uk-app-grid-host cfo003-a-wide-host cfo003-a-pair__table">
                                        <nts-t-grid :options="hoaVonGrid"/>
                                    </div>
                                    <div class="cfo003-a-chart-box">
                                        <nts-chart :option="vm.hoaVonChartOption" height="360px" width="100%"/>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </template>

            <template v-else-if="vm.activeTab === 'cay_quyet_dinh'">
                <section class="cfo003-a-card">
                    <h3 class="cfo003-a-card-title">Cây quyết định — Đầu tư theo giai đoạn (Quyền chọn thực)</h3>
                    <div class="cfo003-a-form">
                        <div class="uk-app-form-row">
                            <nts-form-label required text="Xác suất GĐ2 thành công (%)"/>
                            <div class="uk-app-value-cell">
                                <nts-slider v-model="vm.xacSuatThanhCong" :format-value="(v: number) => v + '%'" :max="100" :min="0"
                                            :step="5"/>
                            </div>
                        </div>
                        <div class="uk-app-form-row">
                            <nts-form-label text="Cam kết ngay (Dự án)"/>
                            <div class="uk-app-value-cell">
                                <nts-number-editor :enable="false" :grouplength="3" :model-value="vm.npvTab1"
                                                   symbol-char="₫"/>
                            </div>
                        </div>
                        <div class="uk-app-form-row">
                            <nts-form-label text="Giá trị GĐ2 nếu thành công"/>
                            <div class="uk-app-value-cell">
                                <nts-number-editor :enable="false" :grouplength="3" :model-value="vm.giaTriGiaiDoan2"
                                                   symbol-char="₫"/>
                            </div>
                        </div>
                        <div class="uk-app-form-row">
                            <nts-form-label text="PV giá trị mở rộng"/>
                            <div class="uk-app-value-cell">
                                <nts-number-editor :enable="false" :grouplength="3" :model-value="vm.pvGiaTriMoRong"
                                                   symbol-char="₫"/>
                                <nts-help-button position="right center">
                                    Chiết khấu 1 kỳ theo lãi suất hiện tại ({{ vm.laiSuatChietKhau }}%).
                                </nts-help-button>
                            </div>
                        </div>
                        <div class="uk-app-form-row">
                            <nts-form-label text="Chi phí mở rộng GĐ2"/>
                            <div class="uk-app-value-cell">
                                <nts-number-editor :enable="false" :grouplength="3" :model-value="vm.chiPhiMoRong"
                                                   symbol-char="₫"/>
                            </div>
                        </div>
                        <div class="uk-app-form-row">
                            <nts-form-label text="NPV có quyền chọn"/>
                            <div class="uk-app-value-cell">
                                <nts-number-editor :enable="false" :grouplength="3" :model-value="vm.npvCoQuyenChon"
                                                   symbol-char="₫"/>
                            </div>
                        </div>
                        <div class="uk-app-form-row">
                            <nts-form-label text="Giá trị quyền chọn thực"/>
                            <div class="uk-app-value-cell">
                                <nts-number-editor :enable="false" :grouplength="3"
                                                   :model-value="vm.giaTriQuyenChonThuc" symbol-char="₫"/>
                            </div>
                        </div>
                        <div class="uk-app-form-row uk-app-form-row--top">
                            <nts-form-label text="Kết luận"/>
                            <div class="uk-app-value-cell">
                                <aside
                                    :class="vm.giaTriQuyenChonThuc > 0 ? 'is-ok' : 'is-warn'"
                                    class="cfo003-a-decision"
                                    role="status"
                                >
                                    <p class="cfo003-a-decision__title">{{ vm.quyetDinhTab4 }}</p>
                                </aside>
                            </div>
                        </div>
                    </div>
                </section>
            </template>

            <template v-else>
                <app-master-detail-layout :master-width="360" class="cfo003-a-md">
                    <template #master>
                        <div aria-label="Danh sách dự án đã lưu" class="cfo003-a-md__master">
                            <div v-if="vm.savedProjects.length" class="uk-app-grid-host cfo003-a-master-host">
                                <nts-t-grid :options="projectsGrid"/>
                            </div>
                            <p v-else class="cfo003-a-kpi-cap">Chưa có dự án nào được lưu.</p>
                        </div>
                    </template>
                    <template #detail>
                        <div v-if="vm.selectedSavedProject" class="cfo003-a-md__detail cfo003-a-detail cfo003-a-form">
                            <div class="uk-app-form-row">
                                <nts-form-label text="Mã dự án"/>
                                <div class="uk-app-value-cell">
                                    <nts-text-editor :enable="false" :model-value="vm.selectedSavedProject.ma"/>
                                </div>
                            </div>
                            <div class="uk-app-form-row">
                                <nts-form-label text="Tên dự án"/>
                                <div class="uk-app-value-cell">
                                    <nts-text-editor :enable="false" :model-value="vm.selectedSavedProject.ten"/>
                                </div>
                            </div>
                            <div class="uk-app-form-row uk-app-form-row--top">
                                <nts-form-label text="Mô tả"/>
                                <div class="uk-app-value-cell">
                                    <nts-text-editor :enable="false"
                                                     :model-value="vm.selectedSavedProject.moTa || '—'"/>
                                </div>
                            </div>
                            <div class="uk-app-form-row">
                                <nts-form-label text="CapEx"/>
                                <div class="uk-app-value-cell">
                                    <nts-number-editor :enable="false" :grouplength="3"
                                                       :model-value="vm.selectedSavedProject.capex" symbol-char="₫"/>
                                </div>
                            </div>
                            <div class="uk-app-form-row">
                                <nts-form-label text="Chiết khấu"/>
                                <div class="uk-app-value-cell">
                                    <nts-number-editor :decimallength="2"
                                                       :enable="false" :model-value="vm.selectedSavedProject.laiSuatChietKhau" symbol-char="%"/>
                                </div>
                            </div>
                            <div class="uk-app-form-row">
                                <nts-form-label text="NPV"/>
                                <div class="uk-app-value-cell">
                                    <nts-number-editor :enable="false" :grouplength="3"
                                                       :model-value="vm.selectedSavedProject.npv" symbol-char="₫"/>
                                </div>
                            </div>
                            <div class="uk-app-form-row">
                                <nts-form-label text="IRR"/>
                                <div class="uk-app-value-cell">
                                    <nts-number-editor :decimallength="1" :enable="false"
                                                       :model-value="vm.selectedSavedProject.irr" symbol-char="%"/>
                                </div>
                            </div>
                            <div class="uk-app-form-row">
                                <nts-form-label text="Lưu lúc"/>
                                <div class="uk-app-value-cell">
                                    <nts-text-editor :enable="false" :model-value="vm.selectedSavedProject.createdAt"/>
                                </div>
                            </div>
                            <div class="uk-app-form-row uk-app-form-row--top">
                                <nts-form-label text="Dòng tiền theo năm"/>
                                <div class="uk-app-value-cell">
                                    <nts-text-editor
                                        :enable="false"
                                        :model-value="vm.selectedSavedProject.dongTien.map((value) => fmtMoney(value) + ' ₫').join(' · ')"/>
                                </div>
                            </div>
                        </div>
                        <p v-else class="cfo003-a-kpi-cap">Chọn một dự án bên trái để xem chi tiết.</p>
                    </template>
                </app-master-detail-layout>
            </template>
        </nts-tab-panel>

        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button text="Giải thích" @click="() => vm.toggleExplain()"/>
                    <nts-button
                        v-if="vm.activeTab === 'du_an'"
                        text="Thêm"
                        @click="() => vm.newProject()"
                    />
                    <nts-button
                        v-if="vm.activeTab === 'monte_carlo'"
                        text="Chạy mô phỏng"
                        @click="() => vm.runMonteCarlo()"
                    />
                    <nts-button
                        v-if="vm.activeTab === 'du_an'"
                        text="Lưu dự án"
                        variant="primary"
                        @click="() => vm.saveProject()"
                    />
                    <nts-button
                        v-if="vm.activeTab === 'da_luu'"
                        :disabled="!vm.selectedSavedProjectId"
                        text="Xóa"
                        variant="danger"
                        @click="() => vm.selectedSavedProjectId && vm.removeProject(vm.selectedSavedProjectId)"
                    />
                </div>
            </div>
        </template>
    </app-page-layout>
</template>

<style src="./cfo003.a.style.css"></style>
