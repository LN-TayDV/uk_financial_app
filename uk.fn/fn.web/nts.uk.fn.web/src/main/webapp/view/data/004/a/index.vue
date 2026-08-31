<script setup lang="ts">
/**
 * DATA004_A — asOf/badge → criteria · Import → DATA004_B · links RIGHT
 */
const vm = getModel('DATA004_A');

function formatMoney(v: number): string {
    return v.toLocaleString('vi-VN') + ' ₫';
}

function formatVnDate(iso: string): string {
    const [y, m, d] = iso.split('-');
    return `${d}/${m}/${y}`;
}
</script>

<template>
    <app-page-layout class="data004-a-page">
        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button text="Import" @click="() => vm.openImportDialog()"/>
                    <nts-button text="Xem trước" @click="() => vm.previewData()"/>
                    <nts-button text="Xuất lỗi dòng" :disabled="vm.soLoiValidate === 0" @click="() => vm.exportErrorRows()"/>
                    <nts-button text="Publish nháp AR/AP" variant="primary" @click="() => vm.publishDraft()"/>
                </div>
                <div class="fn-actions__support">
                    <nts-link-button
                        :action="() => vm.goToAparInsight()"
                        :class="{'is-disabled': vm.soLoiValidate > 0}"
                    >
                        APAR insight
                    </nts-link-button>
                    <nts-link-button :action="() => vm.goToDataMatrix()">
                        Ma trận dữ liệu
                    </nts-link-button>
                </div>
            </div>
        </template>

        <section class="data004-a-criteria uk-app-criteria-strip" aria-label="Snapshot">
            <div class="data004-a-criteria__field">
                <nts-form-label text="Ngày snapshot (asOf)"/>
                <nts-date-picker v-model="vm.asOf"/>
            </div>
            <p class="data004-a-criteria__meta">Trạng thái: {{ vm.certificationBadge }}</p>
        </section>

        <nts-tab-panel v-model="vm.activeTab" :data-source="[...vm.tabs]" direction="horizontal">
            <div class="data004-a-summary">
                <span class="data004-a-summary__item">Tổng mở: <strong>{{ formatMoney(vm.tongMo) }}</strong></span>
                <span class="data004-a-summary__item">Số dòng: {{ vm.soDong }}</span>
                <span class="data004-a-summary__item" :class="vm.soLoiValidate > 0 ? 'is-warn' : ''">
                    Lỗi validate: {{ vm.soLoiValidate }}
                </span>
            </div>

            <ui-notification
                v-if="vm.soLoiValidate > 0"
                :message="`${vm.soLoiValidate} dòng không hợp lệ — [Xuất lỗi dòng] để xem chi tiết.`"
                :storage-key="`data004-error-${vm.activeTab}`"
            />

            <section class="data004-a-section">
                <table class="data004-a-table app-fin-table">
                    <thead>
                        <tr>
                            <th>Mã HĐ</th>
                            <th>Đối tác</th>
                            <th>Ngày PH</th>
                            <th>Hạn TT</th>
                            <th class="data004-a-table__num">Gốc</th>
                            <th class="data004-a-table__num">Còn nợ</th>
                            <th class="data004-a-table__num">Quá hạn (ngày)</th>
                            <th>Bucket</th>
                            <th>Lỗi</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="row in vm.currentRows" :key="row.invoiceId" :class="{'data004-a-row--error': row.loiValidate}">
                            <td>{{ row.invoiceId }}</td>
                            <td>{{ row.doiTac }}</td>
                            <td>{{ formatVnDate(row.ngayPhatHanh) }}</td>
                            <td>{{ formatVnDate(row.hanThanhToan) }}</td>
                            <td class="data004-a-table__num">{{ formatMoney(row.soTienGoc) }}</td>
                            <td class="data004-a-table__num">{{ formatMoney(row.soTienConNo) }}</td>
                            <td class="data004-a-table__num">{{ row.quaHanNgay }}</td>
                            <td>{{ vm.bucketLabel[row.bucketId] }}</td>
                            <td>{{ row.loiValidate || '—' }}</td>
                        </tr>
                    </tbody>
                </table>
            </section>
        </nts-tab-panel>
    </app-page-layout>
</template>

<style src="./data004.a.style.css"></style>
