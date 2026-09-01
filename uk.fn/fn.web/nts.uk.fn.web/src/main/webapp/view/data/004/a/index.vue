<script lang="ts" setup>
/**
 * DATA004_A — asOf/badge → criteria · Import → DATA004_B · links RIGHT
 */
const vm = getModel('DATA004_A');

function formatMoney(v: unknown): string {
    const n = typeof v === 'number' ? v : Number(v);
    return Number.isFinite(n) ? n.toLocaleString('vi-VN') : '—';
}

function formatVnDate(iso: unknown): string {
    const [y, m, d] = String(iso ?? '').split('-');
    if (!y || !m || !d) return String(iso ?? '') || '—';
    return `${d}/${m}/${y}`;
}

function formatBucket(v: unknown): string {
    return vm.bucketLabel[v as keyof typeof vm.bucketLabel] ?? String(v ?? '');
}

function formatLoi(v: unknown): string {
    const text = v ? String(v) : '—';
    return v ? `<span class="data004-a-error-cell">${text}</span>` : text;
}

const rowColumns = [
    {key: 'invoiceId', header: 'Mã HĐ'},
    {key: 'doiTac', header: 'Đối tác'},
    {key: 'ngayPhatHanh', header: 'Ngày PH', formatter: (v: unknown) => formatVnDate(v)},
    {key: 'hanThanhToan', header: 'Hạn TT', formatter: (v: unknown) => formatVnDate(v)},
    {
        key: 'soTienGoc',
        header: 'Gốc (₫)',
        columnCssClass: 'data004-a-col-num',
        formatter: (v: unknown) => formatMoney(v)
    },
    {
        key: 'soTienConNo',
        header: 'Còn nợ (₫)',
        columnCssClass: 'data004-a-col-num',
        formatter: (v: unknown) => formatMoney(v)
    },
    {key: 'quaHanNgay', header: 'Quá hạn (ngày)', columnCssClass: 'data004-a-col-num'},
    {key: 'bucketId', header: 'Bucket', formatter: (v: unknown) => formatBucket(v)},
    {key: 'loiValidate', header: 'Lỗi', formatter: formatLoi},
];
</script>

<template>
    <app-page-layout class="data004-a-page">
        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button text="Import" @click="() => vm.openImportDialog()"/>
                    <nts-button text="Xem trước" @click="() => vm.previewData()"/>
                    <nts-button :disabled="vm.soLoiValidate === 0" text="Xuất lỗi dòng"
                                @click="() => vm.exportErrorRows()"/>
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

        <section aria-label="Snapshot" class="data004-a-criteria uk-app-criteria-strip">
            <div class="data004-a-criteria__field">
                <nts-form-label text="Ngày snapshot (asOf)"/>
                <nts-date-picker v-model="vm.asOf"/>
            </div>
            <p class="data004-a-criteria__meta">Trạng thái: {{ vm.certificationBadge }}</p>
        </section>

        <nts-tab-panel v-model="vm.activeTab" :data-source="[...vm.tabs]" direction="vertical">
            <div class="data004-a-summary">
                <span class="data004-a-summary__item">Tổng mở: <strong>{{ formatMoney(vm.tongMo) }} ₫</strong></span>
                <span class="data004-a-summary__item">Số dòng: {{ vm.soDong }}</span>
                <span :class="vm.soLoiValidate > 0 ? 'is-warn' : ''" class="data004-a-summary__item">
                    Lỗi validate: {{ vm.soLoiValidate }}
                </span>
            </div>

            <ui-notification
                v-if="vm.soLoiValidate > 0"
                :message="`${vm.soLoiValidate} dòng không hợp lệ — [Xuất lỗi dòng] để xem chi tiết.`"
                :storage-key="`data004-error-${vm.activeTab}`"
            />

            <section class="data004-a-section">
                <nts-grid-list
                    :columns="rowColumns"
                    :data-source="vm.currentRows"
                    :rows="10"
                    primary-key="invoiceId"
                />
            </section>
        </nts-tab-panel>
    </app-page-layout>
</template>

<style src="./data004.a.style.css"></style>
