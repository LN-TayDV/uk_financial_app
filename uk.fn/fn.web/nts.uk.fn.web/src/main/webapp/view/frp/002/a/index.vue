<script setup lang="ts">
/**
 * FRP002_A — cash flow actual / forecast / FCF / Miller-Orr
 * C1: tab-local compute stays near fields; page reload/save in #actions when applicable
 */
import CashFlowBalanceChart from './CashFlowBalanceChart.vue';

const vm = getModel('FRP002_A');
</script>

<template>
    <app-page-layout align="start" class="frp002-a-page">
        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button
                        v-if="vm.activeTab === 'dong-tien-thuc-te'"
                        text="Tải lại"
                        @click="() => vm.loadActual()"
                    />
                    <nts-button
                        v-if="vm.activeTab === 'dong-tien-thuc-te'"
                        text="Lưu"
                        variant="primary"
                        @click="() => vm.saveActual()"
                    />
                    <nts-button
                        v-if="vm.activeTab === 'du-bao-dong-tien'"
                        text="Tải lại chuỗi"
                        @click="() => vm.loadSeries()"
                    />
                    <nts-button
                        v-if="vm.activeTab === 'fcf'"
                        text="Tính FCF"
                        variant="primary"
                        @click="() => vm.calculateFcf()"
                    />
                    <nts-button
                        v-if="vm.activeTab === 'so-du-toi-uu' && vm.millerOrrConfigured"
                        text="Làm mới"
                        @click="() => vm.calculateMillerOrr()"
                    />
                </div>
                <div class="fn-actions__support"/>
            </div>
        </template>

        <nts-tab-panel v-model="vm.activeTab" :data-source="vm.tabs" direction="vertical">
            <div v-if="vm.activeTab === 'dong-tien-thuc-te'" class="frp002-a-panel">
                <div class="uk-app-field">
                    <nts-form-label text="Kỳ báo cáo"/>
                    <nts-date-picker v-model="vm.period" type="yearmonth"/>
                </div>
                <div class="uk-app-field">
                    <nts-form-label text="Lưu chuyển tiền từ HĐKD (CFO)"/>
                    <nts-number-editor v-model="vm.cfo"/>
                </div>
                <div class="uk-app-field">
                    <nts-form-label text="Lưu chuyển tiền từ HĐ đầu tư (CFI)"/>
                    <nts-number-editor v-model="vm.cfi"/>
                </div>
                <div class="uk-app-field">
                    <nts-form-label text="Lưu chuyển tiền từ HĐ tài chính (CFF)"/>
                    <nts-number-editor v-model="vm.cff"/>
                </div>
                <div class="frp002-a-panel__result">
                    <nts-form-label text="Thay đổi tiền thuần (CFO + CFI + CFF)"/>
                    <span>{{ vm.actualNetChange == null ? '—' : vm.actualNetChange }}</span>
                </div>
            </div>

            <div v-if="vm.activeTab === 'du-bao-dong-tien'" class="frp002-a-forecast">
                <div class="frp002-a-toolbar uk-app-criteria-strip" aria-label="Tiêu chí chuỗi dự báo">
                    <div class="uk-app-field">
                        <nts-form-label text="Cấp độ"/>
                        <nts-combo-box
                            v-model="vm.seriesGranularity"
                            :options="[
                                {value: 'DAY', text: 'Ngày'},
                                {value: 'MONTH', text: 'Tháng'},
                                {value: 'QUARTER', text: 'Quý'},
                                {value: 'YEAR', text: 'Năm'},
                            ]"
                            options-text="text"
                            options-value="value"
                        />
                    </div>
                    <div class="uk-app-field">
                        <nts-form-label text="Kết thúc tại"/>
                        <nts-date-picker v-model="vm.seriesReferenceDate" type="date"/>
                    </div>
                    <div class="uk-app-field">
                        <nts-form-label text="Số kỳ"/>
                        <nts-number-editor v-model="vm.seriesBucketCount"/>
                    </div>
                </div>

                <CashFlowBalanceChart
                    :points="vm.seriesChartPoints"
                    :upper-limit="vm.millerOrrConfigured ? vm.upperLimit : null"
                    :lower-limit="vm.millerOrrConfigured ? vm.lowerLimit : null"
                    :height="320"
                />

                <nts-grid-list
                    width="100%"
                    :columns="vm.seriesColumns"
                    :data-source="vm.seriesRows"
                    primary-key="rowLabel"
                    :rows="10"
                />
            </div>

            <div v-if="vm.activeTab === 'fcf'" class="frp002-a-panel">
                <div class="uk-app-field">
                    <nts-form-label text="Lưu chuyển tiền từ HĐKD (CFO)"/>
                    <nts-number-editor v-model="vm.cfo"/>
                </div>
                <div class="uk-app-field">
                    <nts-form-label text="Chi đầu tư tài sản cố định (CapEx)"/>
                    <nts-number-editor v-model="vm.capex"/>
                </div>
                <div class="uk-app-field">
                    <nts-form-label text="Thay đổi vốn lưu động (ΔNWC)"/>
                    <nts-number-editor v-model="vm.changeNwc"/>
                </div>
                <div class="frp002-a-panel__result">
                    <nts-form-label text="Dòng tiền tự do (FCF = OCF − CapEx − ΔNWC)"/>
                    <span>{{ vm.fcfResult == null ? '—(nhập đủ CFO/CapEx/ΔNWC rồi bấm Tính FCF)' : vm.fcfResult }}</span>
                </div>
            </div>

            <div v-if="vm.activeTab === 'so-du-toi-uu'" class="frp002-a-panel">
                <template v-if="vm.millerOrrConfigured">
                    <div class="uk-app-field">
                        <nts-form-label text="Giới hạn dưới (theo Setting)"/>
                        <span>{{ vm.lowerLimit }}</span>
                    </div>
                    <div class="uk-app-field">
                        <nts-form-label text="Điểm quay về mục tiêu"/>
                        <span>{{ vm.returnPoint }}</span>
                    </div>
                    <div class="uk-app-field">
                        <nts-form-label text="Giới hạn trên"/>
                        <span>{{ vm.upperLimit }}</span>
                    </div>
                </template>
                <div v-else class="frp002-a-panel__result">
                    <span>Chưa cấu hình tham số Miller-Orr — vào Setting tiền mặt để thiết lập.</span>
                </div>
            </div>
        </nts-tab-panel>
    </app-page-layout>
</template>

<style src="./frp002.a.style.css"></style>
