<script setup lang="ts">
/**
 * CF003_A — Pattern I REPORT · buttons-only #actions · criteria strip in contents
 * P1 canonical ref · HTML matrix ADR · charts → Modal (Pattern A)
 */
import {ref} from 'vue';

const vm = getModel('CF003_A');
const trendChartOpen = ref(false);
const waterfallChartOpen = ref(false);
</script>

<template>
    <app-page-layout align="start" class="cf003-a-page">
        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button text="Tạo / tải báo cáo" variant="primary" @click="() => vm.generateReport()"/>
                    <nts-button text="Xuất PDF (mẫu nộp)" @click="() => vm.exportPdf()"/>
                    <nts-button
                        v-if="vm.viewMode === 'RANGE_5Y'"
                        text="Biểu đồ tiền cuối kỳ"
                        @click="() => (trendChartOpen = true)"
                    />
                    <nts-button text="Biểu đồ cấu phần kỳ neo" @click="() => (waterfallChartOpen = true)"/>
                </div>
                <div class="fn-actions__support">
                    <nts-link-button :action="() => vm.goToCashPosition()">
                        Đối chiếu vị thế tiền
                    </nts-link-button>
                </div>
            </div>
        </template>

        <section class="cf003-a-criteria uk-app-criteria-strip" aria-label="Tiêu chí báo cáo">
            <div class="cf003-a-toolbar__field">
                <nts-form-label text="Kỳ báo cáo (kỳ neo)"/>
                <nts-combo-box
                    v-model="vm.kyBaoCao"
                    :options="vm.years.map((y) => ({value: y, text: String(y)}))"
                    options-text="text"
                    options-value="value"
                />
            </div>
            <div class="cf003-a-toolbar__field">
                <nts-form-label text="Phương pháp"/>
                <nts-radio-box-group
                    v-model="vm.phuongPhap"
                    :options="[
                        {value: 'TRUC_TIEP', text: 'Trực tiếp'},
                        {value: 'GIAN_TIEP', text: 'Gián tiếp'},
                    ]"
                    options-text="text"
                    options-value="value"
                    direction="horizontal"
                />
            </div>
            <div class="cf003-a-toolbar__field">
                <nts-form-label text="Hiển thị"/>
                <nts-radio-box-group
                    v-model="vm.viewMode"
                    :options="[
                        {value: 'RANGE_5Y', text: '5 năm'},
                        {value: 'FILING_2COL', text: 'Mẫu nộp 2 cột'},
                    ]"
                    options-text="text"
                    options-value="value"
                    direction="horizontal"
                />
            </div>
            <p class="cf003-a-subtitle" data-criteria-note>Chế độ kế toán: {{ vm.cheDoKeToan }}</p>
        </section>

        <ui-notification
            v-if="vm.lechCf001 > 0"
            :message="`Tiền cuối kỳ lệch số dư ngân hàng ${vm.lechCf001} tỷ — kiểm tra (2 nguồn mock độc lập, chỉ mang tính demo).`"
            storage-key="cf003-lech-cf001"
        />

        <div class="cf003-a-table-wrap">
            <table class="cf003-a-table app-fin-table">
                <thead>
                    <tr>
                        <th>Chỉ tiêu</th>
                        <th v-for="y in vm.displayYears" :key="y">
                            {{ y }}
                            <span
                                v-if="vm.isYearMissing(y)"
                                class="cf003-a-badge cf003-a-badge--missing"
                                role="button"
                                :title="`Thiếu B03 năm ${y} — Nạp lịch sử đa kỳ`"
                                @click="() => vm.goToDataImport()"
                            >Thiếu</span>
                        </th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Tiền đầu kỳ</td>
                        <td v-for="y in vm.displayYears" :key="y">
                            {{ vm.tienDauKy[y] !== null ? vm.tienDauKy[y]?.toFixed(1) : '—' }}
                        </td>
                    </tr>
                    <tr v-for="row in vm.rows" :key="row.code">
                        <td>{{ row.label }}</td>
                        <td v-for="y in vm.displayYears" :key="y">
                            {{ row.values[y] !== null && row.values[y] !== undefined ? row.values[y]?.toFixed(1) : '—' }}
                        </td>
                    </tr>
                    <tr class="cf003-a-table__total">
                        <td>Lưu chuyển tiền thuần trong kỳ</td>
                        <td v-for="y in vm.displayYears" :key="y">
                            {{ vm.luuChuyenThuan[y] !== null ? vm.luuChuyenThuan[y]?.toFixed(1) : '—' }}
                        </td>
                    </tr>
                    <tr class="cf003-a-table__total">
                        <td>Tiền cuối kỳ</td>
                        <td v-for="y in vm.displayYears" :key="y">
                            {{ vm.tienCuoiKy[y] !== null ? vm.tienCuoiKy[y]?.toFixed(1) : '—' }}
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>

        <table-chart-modal
            v-model="trendChartOpen"
            title="Tiền cuối kỳ 5 năm (tỷ đồng)"
            :option="vm.trendChartOption"
            :width="880"
            chart-height="360px"
        />
        <table-chart-modal
            v-model="waterfallChartOpen"
            :title="`Cấu phần kỳ neo ${vm.kyBaoCao} (tỷ đồng)`"
            :option="vm.anchorWaterfallOption"
            :width="880"
            chart-height="360px"
        />
    </app-page-layout>
</template>

<style src="./cf003.a.style.css"></style>
