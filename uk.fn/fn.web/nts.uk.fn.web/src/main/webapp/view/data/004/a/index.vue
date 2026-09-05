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

/**
 * T-029 v2 Phần C: width tính theo dữ liệu thật (Invoice thật T-020 + AP mock) — invoiceId dài nhất
 * "INV-AP-2026-201" (15 ký tự), doiTac tên KH/NCC có thể dài (~20+ ký tự, không giới hạn cứng vì
 * Invoice là entity thật), soTienGoc/soTienConNo tới hàng chục tỷ ("18.000.000.000" ~14 ký tự),
 * bucketId dài nhất "Chưa đến hạn" (12 ký tự). Không cột nào < 100px trừ quaHanNgay (số nhỏ).
 */
const rowColumns = [
    {key: 'invoiceId', header: 'Mã HĐ', width: 130},
    {key: 'doiTac', header: 'Đối tác', width: 200},
    {key: 'ngayPhatHanh', header: 'Ngày PH', width: 100, formatter: (v: unknown) => formatVnDate(v)},
    {key: 'hanThanhToan', header: 'Hạn TT', width: 100, formatter: (v: unknown) => formatVnDate(v)},
    {
        key: 'soTienGoc',
        header: 'Gốc (₫)',
        width: 140,
        columnCssClass: 'data004-a-col-num',
        formatter: (v: unknown) => formatMoney(v)
    },
    {
        key: 'soTienConNo',
        header: 'Còn nợ (₫)',
        width: 140,
        columnCssClass: 'data004-a-col-num',
        formatter: (v: unknown) => formatMoney(v)
    },
    {key: 'quaHanNgay', header: 'Quá hạn (ngày)', width: 110, columnCssClass: 'data004-a-col-num'},
    {key: 'bucketId', header: 'Nhóm tuổi nợ', width: 120, formatter: (v: unknown) => formatBucket(v)},
    {key: 'loiValidate', header: 'Lỗi', width: 100, formatter: formatLoi},
];
/** Tổng 8 cột (130+200+100+100+140+140+110+120+100=1140) — truyền :width để bật đúng cơ chế
 * needsHorizontalScroll (shellWidthPx null trước đây → luôn false → CSS overflow-x:hidden cắt cụt
 * cột cuối, bất kể nội dung có tràn thật hay không). Xem T029_TGRID_FLEET_AUDIT.md. */
const ROW_GRID_WIDTH = 1140;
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
                <nts-date-picker v-model="vm.asOf" value-format="YYYY-MM-DD"/>
            </div>
            <p class="data004-a-criteria__meta">Trạng thái: {{ vm.certificationBadge }}</p>
            <p v-if="vm.activeTab === 'AP'" class="data004-a-criteria__meta data004-a-ap-note">
                Tab Phải trả vẫn là dữ liệu minh hoạ, mốc cố định 30/06/2026 — ngày snapshot ở trên chỉ áp dụng tab Phải thu (dữ liệu thật).
            </p>
        </section>

        <ui-notification
            v-if="vm.errorMessage"
            :message="vm.errorMessage"
            storage-key="data004-fetch-error"
        />

        <nts-tab-panel v-model="vm.activeTab" :data-source="[...vm.tabs]" direction="vertical">
            <p v-if="vm.activeTab === 'AR' && vm.loading" class="data004-a-loading">Đang tải hoá đơn…</p>

            <template v-else-if="vm.activeTab === 'AR' && vm.currentRows.length === 0">
                <p class="data004-a-empty">
                    Chưa có hoá đơn phải thu nào — tạo hoá đơn tại
                    <nts-link-button :action="() => vm.goToInvoiceCapture()">Hoá đơn (Invoice Capture)</nts-link-button>.
                </p>
            </template>

            <template v-else>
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
                        :width="ROW_GRID_WIDTH"
                        :rows="10"
                        primary-key="invoiceId"
                    />
                </section>
            </template>
        </nts-tab-panel>
    </app-page-layout>
</template>

<style src="./data004.a.style.css"></style>
