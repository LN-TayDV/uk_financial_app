<script setup lang="ts">
/** MAIN-CBM-01 — statements live; SET owns full assumptions */
import CbmDeskCharts from '../../cbm-desk-charts.vue';
import CbmFleetNav from '../../cbm-fleet-nav.vue';
import CbmKpiStrip from '../../cbm-kpi-strip.vue';
import {ref} from 'vue';

const vm = getModel('CBM001_A');
const marginChartOpen = ref(false);
const cashChartOpen = ref(false);
const niChartOpen = ref(false);
</script>

<template>
    <app-page-layout align="start" class="cbm001-a-page">
        <section class="cbm001-a-criteria uk-app-criteria-strip" aria-label="Điều hướng và driver">
            <CbmFleetNav current="cbm/001/a"/>
            <p class="cbm001-a-note">{{ vm.sourceNote }}</p>
            <p v-if="vm.setBridgeNote" class="cbm001-a-note">{{ vm.setBridgeNote }}</p>

            <CbmKpiStrip :items="vm.kpiItems"/>

            <div class="cbm001-a-criteria__fields uk-app-criteria-strip">
                <div class="uk-app-field cbm001-a-field--rev">
                    <nts-form-label text="Công suất bán"/>
                    <nts-number-editor
                        v-model="vm.capacity"
                        :min="0"
                        :decimallength="0"
                        @update:model-value="() => vm.applyInput()"
                    />
                </div>
                <div class="uk-app-field cbm001-a-field--mix">
                    <nts-form-label text="Mix M12"/>
                    <nts-number-editor
                        v-model="vm.mixM12"
                        :min="0"
                        :max="1"
                        :decimallength="2"
                        @update:model-value="() => vm.applyInput()"
                    />
                </div>
                <div class="uk-app-field cbm001-a-field--mix">
                    <nts-form-label text="Rf (R1)"/>
                    <nts-number-editor
                        v-model="vm.rfR1"
                        :min="0"
                        :max="1"
                        :decimallength="3"
                        @update:model-value="() => vm.applyInput()"
                    />
                </div>
                <div class="uk-app-field cbm001-a-field--mix">
                    <nts-form-label text="CEO FTE M12"/>
                    <nts-number-editor
                        v-model="vm.staffCeoFteM12"
                        :min="0"
                        :max="10"
                        :decimallength="2"
                        @update:model-value="() => vm.applyInput()"
                    />
                </div>
            </div>
            <p class="cbm001-a-note cbm001-a-parity">
                Parity {{ vm.parityLog.ok ? 'OK' : 'FAIL' }}
                · BS {{ vm.liveSummary.bsBal ? 'cân' : 'lệch' }}
                · Rev YR1 {{ vm.fmtCell('product_revenue', vm.liveSummary.e10).text }}
            </p>
        </section>

        <!-- ADR-FE-07: statement period matrix (YR columns) — giữ <table> tạm -->
        <div class="cbm001-a-stmt" role="group" aria-label="FIN-P&L annual">
            <p class="cbm001-a-chart-title">P&L năm (YR1–YR5)</p>
                <table class="cbm001-a-table">
                    <thead>
                        <tr>
                            <th>Chỉ tiêu</th>
                            <th v-for="p in vm.annualLabels" :key="p">{{ p }}</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="row in vm.annualRows" :key="String(row.id)">
                            <td>{{ row.metric }}</td>
                            <td
                                v-for="p in vm.annualLabels"
                                :key="p"
                                class="cbm001-a-num"
                                :class="{'is-neg': vm.fmtCell(row.id, row[p]).neg}"
                            >
                                {{ vm.fmtCell(row.id, row[p]).text }}
                            </td>
                        </tr>
                    </tbody>
                </table>
        </div>

        <div class="cbm001-a-stmt" role="group" aria-label="Cash flow">
            <p class="cbm001-a-chart-title">Cash Flow</p>
                <table class="cbm001-a-table">
                    <thead>
                        <tr>
                            <th>Chỉ tiêu</th>
                            <th v-for="p in vm.annualLabels" :key="p">{{ p }}</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="row in vm.cfRows" :key="String(row.id)">
                            <td>{{ row.metric }}</td>
                            <td
                                v-for="p in vm.annualLabels"
                                :key="p"
                                class="cbm001-a-num"
                                :class="{
                                    'is-neg': vm.fmtCell(row.id, row[p]).neg,
                                    'is-input': p === 'YR 1' && row.id === 'cf_ending_cash',
                                }"
                            >
                                {{ vm.fmtCell(row.id, row[p]).text }}
                            </td>
                        </tr>
                    </tbody>
                </table>
        </div>

        <div class="cbm001-a-bs" role="group" aria-label="Balance sheet">
            <p class="cbm001-a-chart-title">Balance Sheet</p>
            <table class="cbm001-a-table">
                <thead>
                    <tr>
                        <th>Chỉ tiêu</th>
                        <th v-for="p in vm.annualLabels" :key="p">{{ p }}</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="row in vm.bsRows" :key="String(row.id)">
                        <td>{{ row.metric }}</td>
                        <td
                            v-for="p in vm.annualLabels"
                            :key="p"
                            class="cbm001-a-num"
                            :class="{
                                'is-neg': vm.fmtCell(row.id, row[p]).neg,
                                'is-input': row.id === 'bs_cash_from_cf_yr1' && p === 'YR 1',
                            }"
                        >
                            {{ vm.fmtCell(row.id, row[p]).text }}
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>

        <div class="cbm001-a-stmt" role="group" aria-label="Valuation">
            <p class="cbm001-a-chart-title">Valuation First Round</p>
                <table class="cbm001-a-table">
                    <thead>
                        <tr>
                            <th>Chỉ tiêu</th>
                            <th>Giá trị</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="row in vm.valuationRows" :key="String(row.id)">
                            <td>{{ row.metric }}</td>
                            <td
                                class="cbm001-a-num is-input"
                                :class="{'is-neg': vm.fmtCell(row.id, row.Point).neg}"
                            >
                                {{ vm.fmtCell(row.id, row.Point).text }}
                            </td>
                        </tr>
                    </tbody>
                </table>
                <p class="cbm001-a-chart-title" style="margin-top: 16px">Tỷ số tài chính</p>
                <table class="cbm001-a-table">
                    <thead>
                        <tr>
                            <th>Chỉ tiêu</th>
                            <th v-for="p in vm.annualLabels" :key="p">{{ p }}</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="row in vm.ratioRows" :key="String(row.id)">
                            <td>{{ row.metric }}</td>
                            <td
                                v-for="p in vm.annualLabels"
                                :key="p"
                                class="cbm001-a-num"
                                :class="{'is-neg': vm.fmtCell(row.id, row[p]).neg}"
                            >
                                {{ vm.fmtCell(row.id, row[p]).text }}
                            </td>
                        </tr>
                    </tbody>
                </table>
            
        </div>

        <CbmDeskCharts :charts="vm.catalogChartOptions"/>

        <div class="cbm001-a-table-scroll" aria-label="Monthly bridge">
            <p class="cbm001-a-chart-title">Cầu tháng YR1</p>
            <table class="cbm001-a-table">
                <thead>
                    <tr>
                        <th>Chỉ tiêu</th>
                        <th v-for="p in vm.monthlyLabels" :key="p">{{ p }}</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="row in vm.monthlyRows" :key="String(row.id)">
                        <td>{{ row.metric }}</td>
                        <td
                            v-for="p in vm.monthlyLabels"
                            :key="p"
                            class="cbm001-a-num"
                            :class="{'is-neg': vm.fmtCell(row.id, row[p]).neg}"
                        >
                            {{ vm.fmtCell(row.id, row[p]).text }}
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>

        <table-chart-modal
            v-model="marginChartOpen"
            title="Gross Margin % (năm)"
            :option="vm.marginChartOption"
            :width="880"
            chart-height="360px"
        />
        <table-chart-modal
            v-model="cashChartOpen"
            title="Cash — ending"
            :option="vm.cashChartOption"
            :width="880"
            chart-height="360px"
        />
        <table-chart-modal
            v-model="niChartOpen"
            title="Revenue & Net Income (tháng YR1)"
            :option="vm.niChartOption"
            :width="880"
            chart-height="360px"
        />
        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button text="Áp dụng" variant="primary" @click="() => vm.applyInput()"/>
                    <nts-button text="Đặt lại" @click="() => vm.resetInput()"/>
                    <nts-button text="Biểu đồ Gross Margin" @click="() => (marginChartOpen = true)"/>
                    <nts-button text="Biểu đồ Cash" @click="() => (cashChartOpen = true)"/>
                    <nts-button text="Biểu đồ Rev & NI" @click="() => (niChartOpen = true)"/>
                </div>
                <div class="fn-actions__support">
                    <nts-link-button :action="() => vm.openSet()">Giả định</nts-link-button>
                    <nts-link-button :action="() => vm.openHub()">Mục lục</nts-link-button>
                </div>
            </div>
        </template>
    </app-page-layout>
</template>

<style src="./cbm001.a.style.css"></style>
