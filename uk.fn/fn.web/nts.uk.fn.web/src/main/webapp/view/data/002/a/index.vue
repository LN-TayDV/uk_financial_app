<script lang="ts" setup>
/**
 * DATA002_A — Pattern I + M1 · RULE 1.1 buttons-only · Import → DATA002_B
 */
const vm = getModel('DATA002_A');

function formatMoney(v: number): string {
    return v.toLocaleString('vi-VN') + ' ₫';
}

/** Dùng cho bảng "Bộ chỉ tiêu phẳng" — đã có cột Đơn vị riêng, không nhét lại vào Giá trị */
function formatNumberPlain(v: number): string {
    return v.toLocaleString('vi-VN');
}
</script>

<template>
    <app-page-layout class="data002-a-page">
        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button text="Import JSON/Excel" @click="() => vm.openImportDialog()"/>
                    <nts-button text="Xem trước" @click="() => vm.previewData()"/>
                    <nts-button
                        :variant="vm.showDelta ? 'primary' : 'default'"
                        text="So với kỳ trước"
                        @click="() => vm.toggleCompare()"
                    />
                    <nts-button text="Tải bộ mẫu" @click="() => vm.downloadSampleTemplate()"/>
                    <nts-button text="Publish nháp BCTC" variant="primary" @click="() => vm.publishDraft()"/>
                </div>
                <div class="fn-actions__support">
                    <nts-link-button :action="() => vm.goToDataMatrix()">
                        Ma trận dữ liệu
                    </nts-link-button>
                    <nts-link-button :action="() => vm.goToBankCash()">
                        Tiền mặt &amp; Sao kê NH
                    </nts-link-button>
                </div>
            </div>
        </template>

        <section aria-label="Kỳ báo cáo" class="data002-a-criteria uk-app-criteria-strip">
            <div class="data002-a-criteria__field">
                <nts-form-label text="Kỳ báo cáo"/>
                <nts-combo-box
                    v-model="vm.kyBaoCao"
                    :options="vm.kyOptions"
                    options-text="text"
                    options-value="value"
                />
            </div>
            <p class="data002-a-criteria__meta">
                Chế độ: {{ vm.cheDoKeToan }} · Trạng thái: {{ vm.certificationBadge }}
                <span v-if="vm.importFileName"> · Tệp: {{ vm.importFileName }}</span>
            </p>
        </section>

        <ui-notification
            v-if="vm.hasValidationError"
            :message="`File có ${vm.validationErrorCount} lỗi — xem chi tiết từng dòng (dòng WC: V-BCTC-02).`"
            storage-key="data002-validate-banner"
        />

        <nts-tab-panel v-model="vm.activeTab" :data-source="[...vm.tabs]" class="data002-a-tabs" direction="vertical">
            <template v-if="vm.activeTab === 'flat'">
                <section class="data002-a-section">
                    <h3 class="data002-a-section__title">Bộ chỉ tiêu phẳng ({{ vm.flatRows.length }} field)</h3>
                    <table class="data002-a-table app-fin-table">
                        <thead>
                        <tr>
                            <th>Mã</th>
                            <th>Nhãn VN</th>
                            <th class="data002-a-table__num">Giá trị</th>
                            <th>Đơn vị</th>
                            <th>Bắt buộc pack</th>
                            <th>Nguồn cột</th>
                            <th v-if="vm.showDelta">Δ% kỳ trước</th>
                            <th>Lỗi</th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr v-for="row in vm.flatRows" :key="row.code"
                            :class="{'data002-a-row--error': row.loiValidate}">
                            <td>{{ row.code }}</td>
                            <td>{{ row.nhanVN }}</td>
                            <td class="data002-a-table__num">{{ formatNumberPlain(row.giaTri) }}</td>
                            <td>{{ row.donVi }}</td>
                            <td>{{ row.packBatBuoc }}</td>
                            <td>{{ row.nguonCotFile }}</td>
                            <td v-if="vm.showDelta">{{
                                    row.deltaKyTruoc === null ? '—' : (row.deltaKyTruoc > 0 ? '+' : '') + row.deltaKyTruoc + '%'
                                }}
                            </td>
                            <td>{{ row.loiValidate || '—' }}</td>
                        </tr>
                        </tbody>
                    </table>
                </section>
            </template>

            <template v-else-if="vm.activeTab === 'b01'">
                <section class="data002-a-section">
                    <h3 class="data002-a-section__title">B01 — Bảng cân đối kế toán (kỳ {{ vm.kyBaoCao }})</h3>
                    <p :class="vm.b01Balanced ? 'is-ok' : 'is-error'" class="data002-a-summary">
                        Tổng Tài sản: {{ formatMoney(vm.b01TongTS) }} — Tổng Nguồn vốn: {{ formatMoney(vm.b01TongNV) }}
                        {{ vm.b01Balanced ? '(khớp)' : '(LỆCH — kiểm tra lại)' }}
                    </p>
                    <div v-for="group in vm.b01Groups" :key="group.label" class="data002-a-b01-group">
                        <h4 class="data002-a-b01-group__title">{{ group.label }}</h4>
                        <table class="data002-a-table app-fin-table">
                            <tbody>
                            <tr v-for="line in group.lines" :key="line.label">
                                <td>{{ line.label }}</td>
                                <td class="data002-a-table__num">{{ formatMoney(line.value) }}</td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                </section>
            </template>

            <template v-else-if="vm.activeTab === 'b02'">
                <section class="data002-a-section">
                    <h3 class="data002-a-section__title">B02 — Báo cáo kết quả hoạt động kinh doanh (kỳ {{
                            vm.kyBaoCao
                        }})</h3>
                    <table class="data002-a-table app-fin-table">
                        <tbody>
                        <tr
                            v-for="row in vm.b02Rows"
                            :key="row.label"
                            :class="{'data002-a-row--subtotal': row.isSubtotal, 'data002-a-row--error': row.loiValidate, 'data002-a-row--memo': row.isMemo}"
                        >
                            <td>{{ row.label }}</td>
                            <td class="data002-a-table__num">{{ formatMoney(row.value) }}</td>
                            <td>{{ row.loiValidate || '' }}</td>
                        </tr>
                        </tbody>
                    </table>
                </section>
            </template>

            <template v-else-if="vm.activeTab === 'b03'">
                <section class="data002-a-section">
                    <h3 class="data002-a-section__title">B03 — Lưu chuyển tiền tệ, gián tiếp (kỳ {{ vm.kyBaoCao }})</h3>
                    <table class="data002-a-table app-fin-table">
                        <tbody>
                        <tr>
                            <td>Tiền đầu kỳ</td>
                            <td class="data002-a-table__num">{{ formatMoney(vm.b03Info.tienDauKy) }}</td>
                        </tr>
                        <tr v-for="row in vm.b03Info.rows" :key="row.label"
                            :class="{'data002-a-row--memo': row.isMemo}">
                            <td>{{ row.label }}</td>
                            <td class="data002-a-table__num">{{ formatMoney(row.value) }}</td>
                        </tr>
                        <tr class="data002-a-row--subtotal">
                            <td>Lưu chuyển tiền thuần trong kỳ</td>
                            <td class="data002-a-table__num">{{ formatMoney(vm.b03LuuChuyenThuan) }}</td>
                        </tr>
                        <tr class="data002-a-row--subtotal">
                            <td>Tiền cuối kỳ</td>
                            <td class="data002-a-table__num">{{ formatMoney(vm.b03TienCuoiKy) }}</td>
                        </tr>
                        </tbody>
                    </table>
                    <p class="uk-app-form-row">
                        <nts-form-label text="Đối chiếu tiền mặt"/>
                        <nts-help-button position="right center">
                            Đối chiếu mềm với Tổng khả dụng ngân hàng ở «Tiền mặt &amp; Sao kê ngân hàng».
                        </nts-help-button>
                    </p>
                </section>
            </template>

            <template v-else>
                <section class="data002-a-section">
                    <h3 class="data002-a-section__title">Lịch sử version</h3>
                    <!-- T-029 v2 Phần C: width theo dữ liệu thật (publishedAt "15/01/2026 10:20" dài
                         nhất) + :width tổng cột (90+100+140+90+110=530). Xem T029_TGRID_FLEET_AUDIT.md. -->
                    <nts-grid-list
                        :columns="[
                            {key: 'version', header: 'Version', width: 90},
                            {key: 'hash', header: 'Hash', width: 100},
                            {key: 'publishedAt', header: 'Thời gian', width: 140},
                            {key: 'periodId', header: 'Kỳ', width: 90},
                            {key: 'cert', header: 'Trạng thái', width: 110},
                        ]"
                        :data-source="vm.versionHistory"
                        :width="530"
                        :rows="10"
                        primary-key="version"
                    />
                </section>
            </template>
        </nts-tab-panel>
    </app-page-layout>
</template>

<style src="./data002.a.style.css"></style>
