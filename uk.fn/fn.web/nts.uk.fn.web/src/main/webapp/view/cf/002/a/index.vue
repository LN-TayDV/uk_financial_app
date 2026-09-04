<script lang="ts" setup>
/**
 * CF002_A — Pattern J (ANALYTICS PAIR) forecast · RULE 1.1 buttons-only #actions · criteria strip
 */
import {vmModel} from '@common/screen';

const vm = getModel('CF002_A');
const explainOpen = vmModel(vm, 'explainOpen');
</script>

<template>
    <app-page-layout class="cf002-a-page">
        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button text="Chạy dự báo" @click="() => vm.runForecast()"/>
                    <nts-button text="Lưu phiên bản" variant="primary" @click="() => vm.saveVersion()"/>
                    <nts-button
                        :text="vm.lockStatus === 'LOCKED' ? 'Mở khóa' : 'Khóa phiên bản'"
                        :variant="vm.lockStatus === 'LOCKED' ? 'danger' : 'default'"
                        @click="() => vm.toggleLock()"
                    />
                    <nts-button text="Xuất báo cáo" @click="() => vm.exportReport()"/>
                    <nts-button text="Giải thích" @click="() => (explainOpen = true)"/>
                </div>
                <div class="fn-actions__support">
                    <nts-link-button :action="() => vm.goToScenarioSettings()">
                        Cài đặt kịch bản dự báo
                    </nts-link-button>
                    <nts-link-button :action="() => vm.goToCashPosition()">
                        ← Tiền &amp; thanh khoản hiện tại
                    </nts-link-button>
                </div>
            </div>
        </template>

        <section aria-label="Tiêu chí dự báo" class="cf002-a-criteria uk-app-criteria-strip">
            <div class="cf002-a-criteria__field">
                <nts-form-label text="Kỳ dự báo"/>
                <nts-combo-box
                    v-model="vm.kyDuBao"
                    :options="[
                        {value: '30', text: '30 ngày'},
                        {value: '90', text: '90 ngày (13 tuần)'},
                        {value: '180', text: '180 ngày'},
                    ]"
                    options-text="text"
                    options-value="value"
                />
            </div>
            <div class="cf002-a-criteria__field">
                <nts-form-label text="Kịch bản"/>
                <nts-combo-box
                    v-model="vm.kichBan"
                    :options="[
                        {value: 'coso', text: 'Cơ sở'},
                        {value: 'lacquan', text: 'Lạc quan'},
                        {value: 'thantrong', text: 'Thận trọng'},
                    ]"
                    options-text="text"
                    options-value="value"
                    @update:model-value="() => vm.runForecast()"
                />
            </div>
            <p class="cf002-a-criteria__meta" data-criteria-note>
                Khóa: {{ vm.lockStatus === 'LOCKED' ? 'Đã khóa' : 'Nháp' }}
            </p>
        </section>

        <div class="cf002-a-feed-row">
            <span v-if="vm.feedFromApAr" class="cf002-a-badge cf002-a-badge--feed">
                Feed công nợ: thu lịch phải thu · chi phải trả 7N
            </span>
        </div>

        <app-metric-strip-layout :columns="4">
            <template #metrics>
                <app-metric-card :value="vm.soDuDauKy.toFixed(1) + ' tỷ'" label="Số dư đầu kỳ" tone="neutral"/>
                <app-metric-card :value="vm.tongThuDuKien.toFixed(1) + ' tỷ'" label="Tổng thu dự kiến (13 tuần)"
                                 tone="up"/>
                <app-metric-card :value="vm.tongChiDuKien.toFixed(1) + ' tỷ'" label="Tổng chi dự kiến (13 tuần)"
                                 tone="down"/>
                <app-metric-card
                    :tone="vm.soDuCuoiKyDuKien >= vm.nguongTienMatAnToan ? 'up' : 'down'"
                    :value="vm.soDuCuoiKyDuKien.toFixed(1) + ' tỷ'"
                    label="Số dư cuối kỳ dự kiến"
                />
            </template>
        </app-metric-strip-layout>

        <app-metric-strip-layout :columns="3">
            <template #metrics>
                <app-metric-card
                    :tone="vm.ngayChamNguong ? 'down' : 'up'"
                    :value="vm.ngayChamNguong ?? 'Không có'"
                    label="Ngày chạm ngưỡng an toàn"
                />
                <app-metric-card
                    :tone="vm.tienThieuHutToiDa > 0 ? 'down' : 'up'"
                    :value="vm.tienThieuHutToiDa > 0 ? '−' + vm.tienThieuHutToiDa.toFixed(2) + ' tỷ' : 'Không thiếu hụt'"
                    label="Thiếu hụt lớn nhất so ngưỡng"
                />
                <app-metric-card :value="'−' + vm.cfar95.toFixed(1) + ' tỷ'" label="CFaR 95%" tone="warn"/>
            </template>
        </app-metric-strip-layout>

        <section class="cf002-a-section">
            <h3 class="cf002-a-section__title">Số dư dự kiến 13 tuần</h3>
            <div class="cf002-a-pair">
                <div class="cf002-a-pair__table">
                    <!-- T-029 v2 Phần C: width theo header dài nhất ("Thu/Chi dự kiến (tỷ)" 16 ký
                         tự). :width tổng = 90+130+140+140+130=630. -->
                    <nts-grid-list
                        :columns="[
                            {key: 'tuan', header: 'Tuần', width: 90},
                            {key: 'ngay', header: 'Khoảng ngày', width: 130},
                            {key: 'thuDuKien', header: 'Thu dự kiến (tỷ)', width: 140},
                            {key: 'chiDuKien', header: 'Chi dự kiến (tỷ)', width: 140},
                            {key: 'soDuCuoi', header: 'Số dư cuối (tỷ)', width: 130},
                        ]"
                        :data-source="vm.weeklyRows"
                        :width="630"
                        :rows="13"
                        primary-key="tuan"
                    />
                </div>
                <div class="cf002-a-chart-box">
                    <p class="cf002-a-chart-caption">Số dư dự kiến 13 tuần</p>
                    <nts-chart :option="vm.weekChartOption" height="360px" width="100%"/>
                </div>
            </div>
        </section>

        <section class="cf002-a-section">
            <h3 class="cf002-a-section__title">
                Actual 12 tháng gần nhất
                <nts-help-button position="right center">
                    Số dư cuối kỳ dự kiến = số dư đầu + thu AR − chi AP, lũy kế theo tuần. Dùng nút Giải thích trên
                    thanh lệnh để xem lineage đầy đủ.
                </nts-help-button>
            </h3>
            <!-- T-029 v2 Phần C: header "Thiếu hụt xấu nhất ước lượng (tỷ)" dài nhất (33 ký tự).
                 :width tổng = 90+140+260=490. -->
            <nts-grid-list
                :columns="[
                    {key: 'thang', header: 'Tháng', width: 90},
                    {key: 'soDuTrungBinh', header: 'Số dư TB (tỷ)', width: 140},
                    {key: 'thieuHutXauNhat', header: 'Thiếu hụt xấu nhất ước lượng (tỷ)', width: 260},
                ]"
                :data-source="vm.actual12Thang"
                :width="490"
                :rows="12"
                primary-key="thang"
            />
            <ui-notification
                message="Số thực tế quá khứ không trộn vào dự báo phía trước."
                storage-key="cf002-actual-vs-forecast"
            />
        </section>

        <app-shell-dialog v-model="explainOpen" :width="560" title="Giải thích lineage số dư cuối kỳ">
            <p>
                Số dư cuối kỳ dự kiến = Số dư đầu kỳ + Tổng thu dự kiến (từ Công nợ phải thu — AR) −
                Tổng chi dự kiến (từ Lịch phải trả — AP), tính lũy kế theo từng tuần trong kỳ dự báo.
            </p>
            <template #actions>
                <nts-button text="Đóng" variant="primary" @click="() => (explainOpen = false)"/>
            </template>
        </app-shell-dialog>
        <section v-if="vm.versions.length > 0" class="cf002-a-section">
            <div class="cf002-a-section__toolbar">
                <h3 class="cf002-a-section__title">Phiên bản đã lưu</h3>
                <nts-button
                    v-if="vm.versions.length >= 2"
                    text="So sánh 2 phiên bản"
                    @click="() => vm.toggleCompare(vm.versions[0].id, vm.versions[1].id)"
                />
            </div>
            <!-- T-029 v2 Phần C: versions được tạo động qua "Lưu phiên bản" (không có mock cố định
                 để đọc data thật) — width theo header dài nhất ("Đáy thấp nhất (tỷ)" 18 ký tự) + đủ
                 chỗ cho timestamp "createdAt". :width tổng = 110+150+120+140+150=670. -->
            <nts-grid-list
                :columns="[
                    {key: 'nhan', header: 'Phiên bản', width: 110},
                    {key: 'createdAt', header: 'Thời điểm lưu', width: 150},
                    {key: 'kichBan', header: 'Kịch bản', width: 120},
                    {key: 'soDuCuoiKyDuKien', header: 'Số dư cuối (tỷ)', width: 140},
                    {key: 'dayThapNhat', header: 'Đáy thấp nhất (tỷ)', width: 150},
                ]"
                :data-source="vm.versions"
                :width="670"
                :rows="vm.versions.length"
                primary-key="id"
            />

            <div v-if="vm.compareVersionIds" class="cf002-a-compare">
                <p v-for="vid in vm.compareVersionIds" :key="vid" class="cf002-a-compare__row">
                    {{ vm.versions.find((v) => v.id === vid)?.nhan }} — Số dư cuối
                    {{ vm.versions.find((v) => v.id === vid)?.soDuCuoiKyDuKien.toFixed(1) }} tỷ, đáy
                    {{ vm.versions.find((v) => v.id === vid)?.dayThapNhat.toFixed(1) }} tỷ
                </p>
            </div>
        </section>
    </app-page-layout>
</template>

<style src="./cf002.a.style.css"></style>
