<script lang="ts" setup>
/** Wave F · nts-t-grid SoT — savedPlans catalog; ADR keep heatmap / APV / lease years / leverage form */
import {reactive, watch} from 'vue';
import {createTGridOptions, fmtMoney, fmtNum} from '@common/screen';
import {formulaProvenanceNote} from '../../../_shared/provenance-note';

const vm = getModel('CFO004_A');

const ROW_H = 30;
const HEADER_H = 40;
const HBAR = 18;

function deskH(n: number): number {
    return ROW_H * Math.max(n, 1) + HEADER_H + HBAR;
}

function formatTy(v: number): string {
    return fmtNum(v / 1e9, 2) + ' tỷ';
}

function heatCellStyle(roe: number): Record<string, string> {
    const t = Math.min(1, Math.max(0, (roe - 12) / 10));
    const bg = `rgba(30, 142, 90, ${0.12 + t * 0.55})`;
    return {background: bg};
}

/** T-029: autoFitWindow:true + minRows/maxRows hằng số 10/15 (trước đây watcher gán maxRows=n mỗi
 * lần cập nhật, luôn ≤10 khi n<10 — cùng bug với cfo/001/a, xem T029_TGRID_FLEET_AUDIT.md). */
const plansGrid = reactive(
    createTGridOptions({
        primaryKey: 'id',
        gridId: 'cfo004-plans',
        width: 680,
        stretch: 'content',
        fillParent: true,
        autoFitWindow: true,
        minRows: 10,
        maxRows: 15,
        /* T-033 B4: 8 cột — cố định cột định danh "Kế hoạch", H-scroll phần còn lại. */
        fixIdentityKeys: ['ten'],
        ntsControls: [
            {
                name: 'removePlan',
                controlType: 'Button',
                text: 'Xóa',
                click: (row: { id?: string }) => {
                    if (row?.id) vm.removePlan(String(row.id));
                },
            },
        ],
        columns: [
            {key: 'ten', headerText: 'Kế hoạch', width: 140},
            {key: 'dso', headerText: 'DSO', width: 64},
            {key: 'dpo', headerText: 'DPO', width: 64},
            {
                key: 'tyLeVay',
                headerText: 'Tỷ lệ vay (%)',
                width: 88,
                formatter: (v) => `${v}`,
            },
            {
                key: 'roe',
                headerText: 'ROE (%)',
                width: 72,
                formatter: (v) => fmtNum(v, 1),
            },
            {
                key: 'wacc',
                headerText: 'WACC (%)',
                width: 80,
                formatter: (v) => fmtNum(v, 2),
            },
            {
                key: 'fcfe',
                headerText: 'FCFE (tỷ)',
                width: 100,
                formatter: (v) => fmtNum(Number(v) / 1e9, 2),
            },
            {key: 'action', headerText: '', width: 72, ntsControl: 'removePlan'},
        ],
        dataSource: [] as Record<string, unknown>[],
    }),
);

watch(
    () => vm.savedPlans,
    (rows) => {
        /* T-029: KHÔNG còn gán minRows/maxRows/height theo n — hằng số 10/15 (autoFitWindow) đã đủ. */
        plansGrid.dataSource = [...(rows ?? [])] as Record<string, unknown>[];
    },
    {immediate: true, deep: true},
);
</script>

<template>
    <app-page-layout align="start" class="cfo004-a-page">
        <nts-help-button class="cfo004-a-provenance-help" position="right center">
            {{ formulaProvenanceNote('WACC/FCFE/DFL/DCL (#88 #166 #395 #93)') }}
            <span v-if="vm.beWcNote"> — {{ vm.beWcNote }}</span>
            <span v-if="vm.beLeverageNote"> — {{ vm.beLeverageNote }}</span>
        </nts-help-button>
        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button
                        v-if="vm.activeTab === 'tab1'"
                        text="Lưu thành kế hoạch"
                        variant="primary"
                        @click="() => vm.savePlan()"
                    />
                </div>
                <div class="fn-actions__support"/>
            </div>
        </template>

        <nts-tab-panel v-model="vm.activeTab" :data-source="vm.tabs" direction="vertical">
            <template v-if="vm.activeTab === 'tab1'">
                <section class="cfo004-a-card">
                    <h3 class="cfo004-a-card-title">Giả định Vốn lưu động &amp; Cơ cấu vốn</h3>
                    <div class="cfo004-a-sliders">
                        <nts-slider
                            v-model="vm.giaDinhDSO"
                            :format-value="(v: number) => v + ' ngày'"
                            :max="vm.dsoBaseline + 30"
                            :min="vm.dsoBaseline - 30"
                            label="DSO (ngày phải thu)"
                        />
                        <nts-slider
                            v-model="vm.giaDinhDPO"
                            :format-value="(v: number) => v + ' ngày'"
                            :max="vm.dpoBaseline + 30"
                            :min="vm.dpoBaseline - 30"
                            label="DPO (ngày phải trả)"
                        />
                        <nts-slider
                            v-model="vm.giaDinhTyLeVay"
                            :format-value="(v: number) => v + '%'"
                            :max="70"
                            :min="0"
                            label="Tỷ lệ nợ / (Nợ + VCSH)"
                        />
                    </div>
                    <div class="cfo004-a-metric-row">
                        <app-metric-card :value="vm.roeMoPhong.toFixed(1) + '%'" label="ROE mô phỏng" tone="neutral"/>
                        <app-metric-card :value="vm.waccMoPhong.toFixed(2) + '%'" label="WACC mô phỏng" tone="neutral"/>
                        <app-metric-card :tone="vm.fcfeMoPhong >= 0 ? 'up' : 'down'" :value="formatTy(vm.fcfeMoPhong)"
                                         label="FCFE mô phỏng"/>
                    </div>
                    <p class="cfo004-a-suggestion">{{ vm.deXuatChienLuoc }}</p>
                </section>

                <section class="cfo004-a-card">
                    <h3 class="cfo004-a-card-title">Heatmap nhạy — ROE theo DSO &amp; Tỷ lệ vay</h3>
                    <!-- ADR: dynamic axis columns + cell heat styles — keep HTML matrix -->
                    <table class="cfo004-a-table cfo004-a-heatmap">
                        <thead>
                        <tr>
                            <th>DSO \ Tỷ lệ vay</th>
                            <th v-for="dv in vm.heatmapDvHeaders" :key="dv">{{ dv }}%</th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr v-for="row in vm.heatmap" :key="row.dso">
                            <td>{{ row.dso }} ngày</td>
                            <td v-for="cell in row.cells" :key="cell.dv" :style="heatCellStyle(cell.roe)">
                                {{ cell.roe.toFixed(1) }}%
                            </td>
                        </tr>
                        </tbody>
                    </table>
                    <p class="uk-app-form-row">
                        <nts-form-label text="Baseline heatmap"/>
                        <nts-help-button position="right center">
                            Baseline: DSO {{ vm.dsoBaseline }} ngày, D/V 35% → ROE 18,5% (Dupont).
                        </nts-help-button>
                    </p>
                </section>

                <section v-if="vm.savedPlans.length" class="cfo004-a-card">
                    <h3 class="cfo004-a-card-title">Đã lưu — So sánh kịch bản</h3>
                    <div class="uk-app-grid-host">
                        <nts-t-grid :options="plansGrid"/>
                    </div>
                </section>
            </template>

            <template v-else-if="vm.activeTab === 'tab2'">
                <section class="cfo004-a-card">
                    <h3 class="cfo004-a-card-title">Cơ cấu vốn / APV — kịch bản EBIT stress</h3>
                    <section aria-label="Kịch bản EBIT" class="cfo004-a-criteria uk-app-criteria-strip">
                        <div class="cfo004-a-scenario-radios">
                            <nts-radio-box-group
                                v-model="vm.scenarioId"
                                :options="[...vm.scenarioOptions]"
                                direction="horizontal"
                                options-text="text"
                                options-value="value"
                            />
                        </div>
                    </section>
                    <!-- ADR: single-column form-like readout — keep HTML -->
                    <table class="cfo004-a-table">
                        <tbody>
                        <tr>
                            <td>EBITDA mô phỏng</td>
                            <td>{{ fmtMoney(Math.round(vm.ebitdaMoPhong)) }}</td>
                        </tr>
                        <tr>
                            <td>Trần khấu trừ 30% EBITDA (NĐ132/NĐ20-2025)</td>
                            <td>{{ fmtMoney(Math.round(vm.tranLaiVayMoPhong)) }}</td>
                        </tr>
                        <tr>
                            <td>Lãi vay thực tế</td>
                            <td>{{ fmtMoney(Math.round(vm.laiVayThucTeApv)) }}</td>
                        </tr>
                        <tr :class="{'is-error': vm.laiVayDuocLaChanThue < vm.laiVayThucTeApv}">
                            <td>Lãi vay được lá chắn thuế</td>
                            <td>{{ fmtMoney(Math.round(vm.laiVayDuocLaChanThue)) }}</td>
                        </tr>
                        </tbody>
                    </table>
                    <p class="cfo004-a-suggestion">{{ vm.deXuatApv }}</p>
                    <div class="cfo004-a-metric-row">
                        <app-metric-card :value="formatTy(vm.maxApv)" label="Max APV (minh hoạ)" tone="up"/>
                    </div>
                    <p class="uk-app-form-row">
                        <nts-form-label text="Trần lãi vay APV"/>
                        <nts-help-button position="right center">
                            Thuế suất TNDN {{ vm.thueSuatTNDN }}%. Trần NĐ132 tính lại độc lập ở mỗi kịch bản
                            (không cap 1 lần rồi tái sử dụng).
                        </nts-help-button>
                    </p>
                </section>
            </template>

            <template v-else-if="vm.activeTab === 'tab3'">
                <section class="cfo004-a-card">
                    <h3 class="cfo004-a-card-title">Thuê vs Mua tài sản (VAS — VB-18)</h3>
                    <div class="cfo004-a-field">
                        <nts-form-label required text="Loại hợp đồng thuê"/>
                        <nts-radio-box-group
                            v-model="vm.loaiHopDongThue"
                            :options="[
                            {value: 'tai_chinh', text: 'Thuê tài chính (vốn hóa)'},
                            {value: 'hoat_dong', text: 'Thuê hoạt động (chi phí thẳng)'},
                        ]"
                            options-text="text"
                            options-value="value"
                        />
                    </div>

                    <template v-if="vm.loaiHopDongThue === 'tai_chinh'">
                        <div class="cfo004-a-field-grid">
                            <div class="cfo004-a-field">
                                <nts-form-label required text="Lãi suất chiết khấu ngụ ý (%)"/>
                                <nts-number-editor v-model="vm.laiSuatChietKhauThue" :decimallength="2" :max="100"
                                                   :min="0"/>
                            </div>
                        </div>
                        <!-- ADR: dynamic year columns (N1…Nn) — keep HTML -->
                        <table class="cfo004-a-table">
                            <thead>
                            <tr>
                                <th>Năm</th>
                                <th v-for="(_, i) in vm.lichThanhToanThue" :key="i">N{{ i + 1 }}</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td>Thanh toán thuê</td>
                                <td v-for="(p, i) in vm.lichThanhToanThue" :key="i">{{ fmtMoney(Math.round(p)) }}</td>
                            </tr>
                            </tbody>
                        </table>
                        <div class="cfo004-a-metric-row">
                            <app-metric-card :value="formatTy(vm.noThueGhiNhan)" label="Nợ thuê ghi nhận"
                                             tone="neutral"/>
                            <app-metric-card :value="formatTy(vm.taiSanQuyenSuDung)" label="Tài sản quyền sử dụng"
                                             tone="neutral"/>
                            <app-metric-card :value="formatTy(vm.tongLaiThoiHanThue)" label="Tổng lãi thời hạn thuê"
                                             tone="down"/>
                        </div>
                        <p class="uk-app-form-row">
                            <nts-form-label text="So sánh mua"/>
                            <nts-help-button position="right center">
                                Giá mua nếu tự mua {{ fmtMoney(Math.round(vm.giaMuaNeuTuMua)) }}.
                            </nts-help-button>
                        </p>
                    </template>
                    <template v-else>
                        <div class="cfo004-a-metric-row">
                            <app-metric-card :value="fmtMoney(Math.round(vm.chiPhiThueThang))"
                                             label="Chi phí thuê/năm (thẳng vào KQKD)" tone="neutral"/>
                        </div>
                        <ui-notification
                            message="Thuê hoạt động — không ghi nhận Nợ thuê/Tài sản quyền sử dụng, chỉ chi phí thuê thẳng vào KQKD (VB-18)."
                            storage-key="cfo004-thue-hoat-dong"
                        />
                    </template>
                </section>
            </template>

            <template v-else>
                <section class="cfo004-a-card">
                    <h3 class="cfo004-a-card-title">Đòn bẩy &amp; Hòa vốn (cấp doanh nghiệp)</h3>
                    <div class="cfo004-a-field">
                        <nts-form-label required text="% Chi phí biến đổi / Doanh thu"/>
                        <nts-number-editor v-model="vm.tyLeChiPhiBienDoi" :decimallength="1" :max="100" :min="0"/>
                    </div>
                    <!-- ADR: form-like key-value readout — keep HTML -->
                    <table class="cfo004-a-table">
                        <tbody>
                        <tr>
                            <td>Doanh thu</td>
                            <td>{{ fmtMoney(Math.round(vm.doanhThuTab4)) }}</td>
                        </tr>
                        <tr>
                            <td>EBIT</td>
                            <td>{{ fmtMoney(Math.round(vm.ebitTab4)) }}</td>
                        </tr>
                        <tr>
                            <td>Lãi vay</td>
                            <td>{{ fmtMoney(Math.round(vm.laiVayTab4)) }}</td>
                        </tr>
                        <tr>
                            <td>Lãi gộp (Contribution Margin)</td>
                            <td>{{ fmtMoney(Math.round(vm.contributionMargin)) }} ({{
                                    (vm.cmRatio * 100).toFixed(0)
                                }}%)
                            </td>
                        </tr>
                        <tr>
                            <td>Điểm hòa vốn (Doanh thu)</td>
                            <td>{{ fmtMoney(Math.round(vm.diemHoaVon)) }}</td>
                        </tr>
                        <tr>
                            <td>Biên an toàn (MoS)</td>
                            <td>{{ vm.bienAnToan.toFixed(1) }}%</td>
                        </tr>
                        </tbody>
                    </table>
                    <div class="cfo004-a-metric-row">
                        <app-metric-card :value="vm.dol.toFixed(2) + ' lần'" label="DOL — Đòn bẩy hoạt động"
                                         tone="neutral"/>
                        <app-metric-card :value="vm.dfl.toFixed(2) + ' lần'" label="DFL — Đòn bẩy tài chính"
                                         tone="neutral"/>
                        <app-metric-card :value="vm.dcl.toFixed(2) + ' lần'" label="DCL — Đòn bẩy tổng hợp"
                                         tone="neutral"/>
                    </div>
                    <p class="uk-app-form-row">
                        <nts-form-label text="Mốc mặc định đòn bẩy"/>
                        <nts-help-button position="right center">
                            Ở mặc định 75% CP biến đổi: CM=59,725 tỷ, Breakeven=127,568 tỷ, MoS=46,6%, DOL=2,15,
                            DFL=1,14, DCL=2,44.
                        </nts-help-button>
                    </p>
                </section>
            </template>
        </nts-tab-panel>
    </app-page-layout>
</template>

<style src="./cfo004.a.style.css"></style>
