<script lang="ts" setup>
/** Wave F · Pattern A · chart→Modal · nts-t-grid SoT — EFN sensitivity rows; ADR keep Dupont period matrix */
import {reactive, ref, watch} from 'vue';
import {createTGridOptions, fmtMoney} from '@common/screen';
import {formatMoneyCompact} from 'nts.uk.vue.web';
import {formulaProvenanceNote} from '../../../_shared/provenance-note';

const vm = getModel('CFO008_A');
const efnExplainOpen = ref(false);
const roeExplainOpen = ref(false);

const ROW_H = 30;
const HEADER_H = 40;
const HBAR = 18;

function deskH(n: number): number {
    return ROW_H * Math.max(n, 1) + HEADER_H + HBAR;
}

/** T-029: autoFitWindow:true + minRows/maxRows hằng số 10/15 (trước đây watcher gán maxRows=n=5 cố
 * định — vô hiệu hoá floor, xem T029_TGRID_FLEET_AUDIT.md). */
const efnSensGrid = reactive(
    createTGridOptions({
        primaryKey: 'tangTruong',
        gridId: 'cfo008-efn-sens',
        width: 300,
        stretch: 'content',
        fillParent: true,
        autoFitWindow: true,
        minRows: 10,
        maxRows: 15,
        columns: [
            {
                key: 'tangTruong',
                headerText: 'Tăng trưởng DT (%)',
                width: 140,
                formatter: (v) => `${v}`,
            },
            {
                key: 'efn',
                headerText: 'EFN (₫)',
                width: 160,
                formatter: (v) => fmtMoney(Math.round(Number(v))),
            },
        ],
        dataSource: [] as Record<string, unknown>[],
    }),
);

watch(
    () => vm.bangDoNhay,
    (rows) => {
        /* T-029: KHÔNG còn gán minRows/maxRows/height theo n — hằng số 10/15 (autoFitWindow) đã đủ. */
        efnSensGrid.dataSource = [...(rows ?? [])] as Record<string, unknown>[];
    },
    {immediate: true, deep: true},
);
</script>

<template>
    <app-page-layout align="start" class="cfo008-a-page">
        <nts-help-button class="cfo008-a-provenance-help" position="right center">
            {{ formulaProvenanceNote('ROE dự kiến (#30)') }}
            <span v-if="vm.beDupontNote"> — {{ vm.beDupontNote }}</span>
        </nts-help-button>
        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button text="Xuất Excel" @click="() => vm.exportExcel()"/>
                    <nts-button v-if="vm.activeTab === 'efn'" text="Giải thích" @click="() => (efnExplainOpen = true)"/>
                    <nts-button v-if="vm.activeTab === 'efn'" text="← Về Dupont / SGR gốc" @click="() => vm.goToRoe()"/>
                    <nts-button v-if="vm.activeTab === 'dupont'" text="Giải thích"
                                @click="() => (roeExplainOpen = true)"/>
                </div>
                <div class="fn-actions__support"/>
            </div>
        </template>

        <app-shell-dialog v-model="efnExplainOpen" :width="560" title="Giải thích EFN">
            <p v-if="vm.efnDuong">
                Doanh thu dự kiến tăng {{ vm.tangTruongDuKien }}% (vượt tăng trưởng bền vững {{ vm.sgr }}%)
                khiến tài sản cần tăng nhiều hơn phần nợ tự phát sinh và lợi nhuận giữ lại có thể bù đắp —
                cần huy động thêm vốn ngoài khoảng {{ vm.efn.toLocaleString('vi-VN') }} ₫.
            </p>
            <p v-else>
                Ở mức tăng trưởng {{ vm.tangTruongDuKien }}%, nợ tự phát sinh và lợi nhuận giữ lại đã đủ tài trợ
                tài sản tăng thêm — không cần huy động vốn ngoài.
            </p>
            <template #actions>
                <nts-button text="Đóng" variant="primary" @click="efnExplainOpen = false"/>
            </template>
        </app-shell-dialog>

        <app-shell-dialog v-model="roeExplainOpen" :width="560" title="Giải thích ROE dự kiến">
            <p>
                ROE dự kiến chiếu tiếp bảng Dupont sang kỳ tới bằng 3 nhân tố dự kiến
                (biên lợi nhuận ròng, vòng quay tài sản, đòn bẩy tài chính) — không phải dự báo nhiều kỳ,
                chỉ 1 kỳ ngay sau kỳ hiện tại.
            </p>
            <template #actions>
                <nts-button text="Đóng" variant="primary" @click="roeExplainOpen = false"/>
            </template>
        </app-shell-dialog>

        <nts-tab-panel v-model="vm.activeTab" :data-source="vm.tabs" direction="vertical">
            <div v-if="vm.activeTab === 'efn'" class="cfo008-a-panel">
                <app-metric-strip-layout :columns="3">
                    <template #metrics>
                        <app-metric-card
                            :tone="vm.efnDuong ? 'warn' : 'up'"
                            :value="formatMoneyCompact(vm.efn)"
                            label="EFN — Nhu cầu vốn bổ sung"
                        />
                        <app-metric-card :value="formatMoneyCompact(vm.s1)" label="Doanh thu dự kiến (S1)"
                                         tone="neutral"/>
                        <app-metric-card :value="(100 - vm.d) + '%'" label="Tỷ lệ giữ lại (1−d)" tone="neutral"/>
                    </template>
                </app-metric-strip-layout>

                <p v-if="vm.efnDuong" class="cfo008-a-banner cfo008-a-banner--warn">
                    Cần huy động vốn ngoài (biến điều chỉnh: {{ vm.bienDieuChinh }}) —
                    <button class="cfo008-a-link" type="button" @click="() => vm.goToCreditLimit()">Kiểm tra hạn mức tín
                        dụng khả dụng
                    </button>
                </p>
                <p v-else class="cfo008-a-banner">
                    Thừa vốn — không cần huy động thêm (biến điều chỉnh: {{ vm.bienDieuChinh }}).
                </p>

                <section class="cfo008-a-card">
                    <h3 class="cfo008-a-card-title">Tham số Pro forma</h3>
                    <div class="cfo008-a-field-grid">
                        <div class="cfo008-a-field">
                            <nts-form-label text="Doanh thu năm gốc (S0)"/>
                            <span class="cfo008-a-readonly-value">{{ vm.s0.toLocaleString('vi-VN') }} ₫</span>
                        </div>
                        <div class="cfo008-a-field">
                            <nts-form-label required text="Tăng trưởng doanh thu dự kiến (%)"/>
                            <nts-number-editor v-model="vm.tangTruongDuKien" :decimallength="1" :max="100" :min="0"/>
                        </div>
                        <div class="cfo008-a-field">
                            <nts-form-label text="Tăng trưởng bền vững — SGR (tham chiếu)"/>
                            <span class="cfo008-a-readonly-value">{{ vm.sgr }}% <span class="cfo008-a-source-badge">Dupont</span></span>
                        </div>
                        <div class="cfo008-a-field">
                            <nts-form-label text="Tài sản/Doanh thu (A/S)"/>
                            <span class="cfo008-a-readonly-value">{{ vm.aS }}%</span>
                        </div>
                        <div class="cfo008-a-field">
                            <nts-form-label text="Nợ tự phát sinh/Doanh thu (L/S)"/>
                            <span class="cfo008-a-readonly-value">{{ vm.lS }}%</span>
                        </div>
                        <div class="cfo008-a-field">
                            <nts-form-label text="Biên lợi nhuận ròng (PM)"/>
                            <span class="cfo008-a-readonly-value">{{ vm.pm }}%</span>
                        </div>
                        <div class="cfo008-a-field">
                            <nts-form-label text="Tỷ lệ chi trả cổ tức (d)"/>
                            <span class="cfo008-a-readonly-value">{{ vm.d }}% <span class="cfo008-a-source-badge">= Cổ tức</span></span>
                        </div>
                        <div class="cfo008-a-field">
                            <nts-form-label required text="Biến điều chỉnh (The Plug)"/>
                            <nts-combo-box
                                v-model="vm.bienDieuChinh"
                                :options="[{value: 'Vay ngắn hạn bổ sung', text: 'Vay ngắn hạn bổ sung'}, {value: 'Giảm tiền mặt', text: 'Giảm tiền mặt'}]"
                                options-text="text"
                                options-value="value"
                            />
                        </div>
                    </div>
                </section>

                <section class="cfo008-a-card">
                    <h3 class="cfo008-a-card-title">Độ nhạy EFN theo tăng trưởng</h3>
                    <div class="uk-app-grid-host">
                        <nts-t-grid :options="efnSensGrid"/>
                    </div>
                </section>

            </div>

            <div v-if="vm.activeTab === 'dupont'" class="cfo008-a-panel">
                <app-metric-strip-layout :columns="1">
                    <template #metrics>
                        <app-metric-card :value="vm.roeDuKien.toFixed(1) + '%'" label="ROE dự kiến kỳ tới" tone="up"/>
                    </template>
                </app-metric-strip-layout>

                <!-- ADR: Dupont period matrix (dynamic history cols) — keep HTML -->
                <div class="cfo008-a-pair">
                    <div class="cfo008-a-table-wrap cfo008-a-pair__table">
                        <table class="cfo008-a-table">
                            <thead>
                            <tr>
                                <th>Chỉ tiêu</th>
                                <th v-for="h in vm.history" :key="h.ky">{{ h.ky }}</th>
                                <th class="cfo008-a-col-current">Dự kiến</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td>Biên LN ròng (PM)</td>
                                <td v-for="h in vm.history" :key="h.ky">{{ h.pm }}%</td>
                                <td class="cfo008-a-col-current">{{ vm.pmDuKien }}%</td>
                            </tr>
                            <tr>
                                <td>Vòng quay TS</td>
                                <td v-for="h in vm.history" :key="h.ky">{{ h.vongQuayTS }}</td>
                                <td class="cfo008-a-col-current">{{ vm.vongQuayTSDuKien }}</td>
                            </tr>
                            <tr>
                                <td>Đòn bẩy TC</td>
                                <td v-for="h in vm.history" :key="h.ky">{{ h.donBayTC }}</td>
                                <td class="cfo008-a-col-current">{{ vm.donBayTCDuKien }}</td>
                            </tr>
                            <tr>
                                <td>ROE</td>
                                <td v-for="h in vm.history" :key="h.ky">{{ h.roe.toFixed(2) }}%</td>
                                <td class="cfo008-a-col-current cfo008-a-highlight">{{ vm.roeDuKien.toFixed(2) }}%</td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                    <div class="cfo008-a-chart-box">
                        <p class="cfo008-a-chart-caption">ROE thực tế (8 kỳ) + điểm dự kiến (nét đứt)</p>
                        <nts-chart :option="vm.dupontChartOption" height="360px" width="100%"/>
                    </div>
                </div>

                <ui-notification
                    message="Chỉ chiếu 1 kỳ tới — không phải dự báo nhiều kỳ."
                    storage-key="cfo008-mot-ky"
                />
            </div>
        </nts-tab-panel>
    </app-page-layout>
</template>

<style src="./cfo008.a.style.css"></style>
