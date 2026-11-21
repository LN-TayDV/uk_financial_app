<template>
    <div class="pfl002d-detail-modal pfl-root">
        <!-- ============================================== -->
        <!-- DIALOG — SDL-G (modal Z-DLG-TITLE / BODY / CMD) -->
        <!-- ============================================== -->
        <div v-if="transaction" class="dlg">

            <!-- Z-DLG-TITLE -->
            <div class="dlg__title">
                <h3>{{ t('PFL002D_ARIA_DETAIL') }}</h3>
                <button class="dlg__close" type="button" @click="emit('close')" aria-label="Đóng chi tiết giao dịch">
                    ✕
                </button>
            </div>

            <!-- Z-DLG-BODY -->
            <div class="dlg__body">
                <table class="detail-table">
                    <tbody>
                        <tr>
                            <td class="label">Mã giao dịch</td>
                            <td class="value">{{ transaction.id }}</td>
                        </tr>
                        <tr>
                            <td class="label">Loại</td>
                            <td class="value">
                                <span :class="['badge', 'badge--' + transaction.type.toLowerCase()]">
                                    {{ typeLabel(transaction.type) }}
                                </span>
                            </td>
                        </tr>
                        <tr>
                            <td class="label">Mã CK</td>
                            <td class="value">{{ transaction.securitySymbol || '—' }}</td>
                        </tr>
                        <tr>
                            <td class="label">Ngày</td>
                            <td class="value">{{ formatDate(transaction.executedAt) }}</td>
                        </tr>
                        <tr>
                            <td class="label">Số lượng</td>
                            <td class="value num">
                                {{
                                    transaction.quantity !== undefined
                                        ? transaction.quantity.toLocaleString('vi-VN')
                                        : '—'
                                }}
                            </td>
                        </tr>
                        <tr>
                            <td class="label">Giá thực hiện</td>
                            <td class="value num">
                                {{
                                    transaction.executedPrice !== undefined
                                        ? fmtVND(transaction.executedPrice)
                                        : '—'
                                }}
                            </td>
                        </tr>
                        <tr>
                            <td class="label">Tổng giá trị</td>
                            <td class="value num">{{ fmtVND(transaction.executedValue ?? 0) }}</td>
                        </tr>
                        <tr>
                            <td class="label">Phí giao dịch</td>
                            <td class="value num">
                                {{
                                    transaction.brokerFee !== undefined
                                        ? fmtVND(transaction.brokerFee)
                                        : '—'
                                }}
                            </td>
                        </tr>
                        <tr>
                            <td class="label">Lãi đã thực hiện</td>
                            <td class="value num" :class="gainClass(transaction.realizedGain)">
                                {{
                                    transaction.realizedGain !== undefined
                                        ? (transaction.realizedGain > 0 ? '+' : '') +
                                          fmtVND(transaction.realizedGain)
                                        : '—'
                                }}
                            </td>
                        </tr>
                        <tr>
                            <td class="label">Trạng thái</td>
                            <td class="value">
                                <span :class="['badge', 'badge--' + transaction.status.toLowerCase()]">
                                    {{ statusLabel(transaction.status) }}
                                </span>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <!-- Z-DLG-CMD / form-actions-inline -->
            <div class="form-actions-inline">
                <button class="btn btn--primary" type="button" @click="emit('close')">
                    {{ t('PFL002D_54') }}
                </button>
            </div>
        </div>
    </div>
</template>

<script lang="ts" setup>
import {computed} from 'vue'
import {t} from './pfl002d.vm'

interface TransactionDTO {
    id: string
    portfolioId: string
    securityId?: string
    securitySymbol?: string
    type: 'BUY' | 'SELL' | 'DIVIDEND' | 'FEE' | 'DEPOSIT' | 'WITHDRAW'
    quantity?: number
    executedPrice?: number
    executedValue?: number
    brokerFee?: number
    realizedGain?: number
    dividendAmount?: number
    cashAmount?: number
    status: 'PENDING' | 'COMPLETED' | 'FAILED' | 'CANCELLED'
    executedAt: string
    createdAt: string
}

const props = defineProps<{
    transaction: TransactionDTO | null
}>()

const emit = defineEmits(['close'])

const transaction = computed(() => props.transaction)

function typeLabel(type: TransactionDTO['type']): string {
    switch (type) {
        case 'BUY':
            return 'Mua'
        case 'SELL':
            return 'Bán'
        case 'DIVIDEND':
            return 'Cổ tức'
        case 'FEE':
            return 'Phí'
        case 'DEPOSIT':
            return 'Nạp tiền'
        case 'WITHDRAW':
            return 'Rút tiền'
    }
}

function statusLabel(status: TransactionDTO['status']): string {
    switch (status) {
        case 'PENDING':
            return 'Chờ khớp'
        case 'COMPLETED':
            return 'Đã khớp'
        case 'FAILED':
            return 'Thất bại'
        case 'CANCELLED':
            return 'Đã hủy'
    }
}

function formatDate(iso: string): string {
    return iso.substring(0, 10).split('-').reverse().join('/')
}

function fmtVND(value: number | undefined): string {
    if (value === undefined) return '—'
    return new Intl.NumberFormat('vi-VN').format(value)
}

function gainClass(value: number | undefined): string {
    if (value === undefined) return 'gain--neutral'
    if (value > 0) return 'gain--positive'
    if (value < 0) return 'gain--negative'
    return 'gain--neutral'
}
</script>

<style scoped>
/* ========================================================================
   PFL-002d Transaction Detail Modal (render trong ModalHost)
   Chuẩn thiết kế: Pattern H — Workflow / Form (KB_UI_UX_REDESIGN §8)
   ModalHost cung cấp overlay (.modal-host-overlay) + dialog wrapper (.modal-host-dialog).
   File này CHỈ định dạng NỘI DUNG form, không tạo overlay riêng.
   ======================================================================== */

/* Root cần marker pfl-root để biến --pfl-* từ pfl-common.css áp dụng */
.pfl-root .pfl002d-detail-modal {
    font-family: inherit;
    color: var(--pfl-text);
}

/* Hộp thoại chính (nằm trong .modal-host-dialog của ModalHost) */
.pfl-root .pfl002d-detail-modal > .dlg {
    position: relative;
    inset: auto;
    display: block;
    width: 100%;
    max-width: 560px;
    max-height: calc(100vh - 48px);
    overflow: auto;
    padding: 0;
    background: var(--pfl-surface);
    border: 1px solid var(--pfl-border);
    border-radius: var(--pfl-radius-lg);
    box-shadow: var(--pfl-shadow-lg);
}

/* Z-DLG-TITLE: tiêu đề + nút đóng */
.pfl-root .pfl002d-detail-modal .dlg__title {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 14px 18px;
    border-bottom: 1px solid var(--pfl-border);
    flex-shrink: 0;
}

.pfl-root .pfl002d-detail-modal .dlg__title h3 {
    margin: 0;
    font-size: 16px;
    font-weight: 700;
    color: var(--pfl-text);
    letter-spacing: -0.01em;
}

.pfl-root .pfl002d-detail-modal .dlg__close {
    border: 0;
    background: transparent;
    color: var(--pfl-text-muted);
    font-size: 20px;
    line-height: 1;
    padding: 2px 8px;
    border-radius: var(--pfl-radius-sm);
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
}

.pfl-root .pfl002d-detail-modal .dlg__close:hover {
    background: var(--pfl-surface-sunken);
    color: var(--pfl-text);
}

/* Z-DLG-BODY: bảng chi tiết */
.pfl-root .pfl002d-detail-modal .dlg__body {
    padding: 16px 18px;
    overflow: auto;
    flex: 1;
    min-height: 0;
}

.pfl-root .pfl002d-detail-modal .detail-table {
    width: 100%;
    border-collapse: separate;
    border-spacing: 0;
    font-size: 13px;
}

.pfl-root .pfl002d-detail-modal .detail-table td {
    padding: 9px 0;
    border-bottom: 1px solid var(--pfl-border);
    vertical-align: middle;
}

.pfl-root .pfl002d-detail-modal .detail-table td:last-child {
    border-bottom: 0;
}

.pfl-root .pfl002d-detail-modal .detail-table tr:last-child td {
    border-bottom: 0;
}

.pfl-root .pfl002d-detail-modal .detail-table td.label {
    width: 40%;
    font-size: 11px;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--pfl-text-muted);
    white-space: nowrap;
}

.pfl-root .pfl002d-detail-modal .detail-table td.value {
    width: 60%;
    font-size: 13px;
    color: var(--pfl-text);
    font-weight: 500;
}

.pfl-root .pfl002d-detail-modal .detail-table td.value.num {
    text-align: right;
    font-variant-numeric: tabular-nums;
    font-family: var(--pfl-font-mono);
}

/* Badge colors (type / status) — chuẩn theo pfl-common.css */
.pfl-root .pfl002d-detail-modal .badge--buy { background: var(--pfl-positive-soft); color: #166534; }
.pfl-root .pfl002d-detail-modal .badge--sell { background: var(--pfl-info-soft); color: #1d4ed8; }
.pfl-root .pfl002d-detail-modal .badge--dividend { background: #f3e8ff; color: #7c3aed; }
.pfl-root .pfl002d-detail-modal .badge--fee { background: var(--pfl-surface-sunken); color: var(--pfl-text-secondary); border-color: var(--pfl-border); }
.pfl-root .pfl002d-detail-modal .badge--deposit { background: var(--pfl-info-soft); color: #1d4ed8; }
.pfl-root .pfl002d-detail-modal .badge--withdraw { background: var(--pfl-surface-sunken); color: var(--pfl-text-secondary); border-color: var(--pfl-border); }

.pfl-root .pfl002d-detail-modal .badge--pending { background: var(--pfl-warning-soft); color: #92400e; }
.pfl-root .pfl002d-detail-modal .badge--completed { background: var(--pfl-positive-soft); color: #166534; }
.pfl-root .pfl002d-detail-modal .badge--failed { background: var(--pfl-negative-soft); color: #991b1b; }
.pfl-root .pfl002d-detail-modal .badge--cancelled { background: var(--pfl-surface-sunken); color: var(--pfl-text-secondary); border-color: var(--pfl-border); }

/* Gain / loss colors */
.pfl-root .pfl002d-detail-modal .gain--positive { color: var(--pfl-positive); font-weight: 600; }
.pfl-root .pfl002d-detail-modal .gain--negative { color: var(--pfl-negative); font-weight: 600; }
.pfl-root .pfl002d-detail-modal .gain--neutral { color: var(--pfl-text-muted); }

/* Responsive */
@media (max-width: 640px) {
    .pfl-root .pfl002d-detail-modal > .dlg {
        max-height: 85vh;
        border-radius: var(--pfl-radius-lg) var(--pfl-radius-lg) 0 0;
    }
    .pfl-root .pfl002d-detail-modal .dlg__title,
    .pfl-root .pfl002d-detail-modal .dlg__body,
    .pfl-root .pfl002d-detail-modal .form-actions-inline {
        padding-left: 14px;
        padding-right: 14px;
    }
}
</style>
