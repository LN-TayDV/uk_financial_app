/**
 * ORD 002 — A: Chi tiết lệnh (Order Detail)
 *
 * Port sang contract `uk.vue` MVVM (`@Bean` + `ScreenModel` + `getModel('ORD002_A')`).
 *
 * Business pattern **SDL-C / T3 — Master Detail** (SPEC §4.2):
 * Z-SUB order header + key metrics, Z-WORK order detail + execution history.
 * Read from ORD-001 via navigation param (orderId).
 *
 * Backend: mock — SPEC §7 cần `GET /api/orders/:id`; chưa có endpoint (GAP-ORD002-01).
 *
 * Business rule (SPEC §5.2):
 *   - BR-ORD-002-01 — Mã lệnh phải tồn tại
 *   - BR-ORD-002-02 — Chỉ có thể hủy lệnh ở trạng thái PENDING
 */

import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';

// ============ Types (SPEC §7) ============

export type OrderStatus = 'PENDING' | 'FILLED' | 'PARTIAL' | 'CANCELLED' | 'REJECTED';

export interface OrderExecutionDTO {
    executionId: string;
    orderId: string;
    quantity: number;
    price: number;
    executedAt: string;
}

export interface OrderDetailDTO {
    orderId: string;
    securityId: string;
    maCK: string;
    tenCK: string;
    side: 'BUY' | 'SELL';
    orderType: 'LIMIT' | 'MARKET';
    quantity: number;
    price: number | null;
    totalValue: number;
    filledQuantity: number;
    remainingQuantity: number;
    status: OrderStatus;
    createdAt: string;
    updatedAt: string;
    executions: OrderExecutionDTO[];
}

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'EMPTY' | 'ERROR';

// ============ i18n keys (vi/en parity, SPEC §13) ============

export const I18N_VI: Record<string, string> = {
    'ORD002_1': 'Chi tiết lệnh',
    'ORD002_2': 'Thông tin chi tiết lệnh mua/bán',
    'ORD002_3': 'Mã lệnh',
    'ORD002_4': 'Mã CK',
    'ORD002_5': 'Tên CK',
    'ORD002_6': 'Hướng',
    'ORD002_7': 'Loại lệnh',
    'ORD002_8': 'Số lượng',
    'ORD002_9': 'Số lượng đã khớp',
    'ORD002_10': 'Số lượng còn lại',
    'ORD002_11': 'Giá',
    'ORD002_12': 'Tổng giá trị',
    'ORD002_13': 'Trạng thái',
    'ORD002_14': 'Lịch sử khớp lệnh',
    'ORD002_15': 'Mã khớp',
    'ORD002_16': 'Số lượng khớp',
    'ORD002_17': 'Giá khớp',
    'ORD002_18': 'Thời gian khớp',
    'ORD002_19': 'Tạo lúc',
    'ORD002_20': 'Cập nhật lúc',
    'ORD002_21': 'Mua',
    'ORD002_22': 'Bán',
    'ORD002_23': 'Lệnh Limit',
    'ORD002_24': 'Lệnh thị trường',
    'ORD002_25': 'Đang chờ',
    'ORD002_26': 'Đã khớp',
    'ORD002_27': 'Một phần',
    'ORD002_28': 'Đã hủy',
    'ORD002_29': 'Bị từ chối',
    'ORD002_30': 'VND',
    'ORD002_31': 'Hủy lệnh',
    'ORD002_32': 'Quay lại',
    'ORD002_33': 'Đang tải...',
    'ORD002_34': 'Không tìm thấy',
    'ORD002_35': 'Đã xảy ra lỗi',
    'ORD002_36': 'Thử lại',
} as const;

export const I18N_EN: Record<string, string> = {
    'ORD002_1': 'Order Detail',
    'ORD002_2': 'Order Details',
    'ORD002_3': 'Order ID',
    'ORD002_4': 'Symbol',
    'ORD002_5': 'Security Name',
    'ORD002_6': 'Side',
    'ORD002_7': 'Order Type',
    'ORD002_8': 'Quantity',
    'ORD002_9': 'Filled Quantity',
    'ORD002_10': 'Remaining Quantity',
    'ORD002_11': 'Price',
    'ORD002_12': 'Total Value',
    'ORD002_13': 'Status',
    'ORD002_14': 'Execution History',
    'ORD002_15': 'Execution ID',
    'ORD002_16': 'Executed Quantity',
    'ORD002_17': 'Executed Price',
    'ORD002_18': 'Executed At',
    'ORD002_19': 'Created At',
    'ORD002_20': 'Updated At',
    'ORD002_21': 'Buy',
    'ORD002_22': 'Sell',
    'ORD002_23': 'Limit Order',
    'ORD002_24': 'Market Order',
    'ORD002_25': 'Pending',
    'ORD002_26': 'Filled',
    'ORD002_27': 'Partial',
    'ORD002_28': 'Cancelled',
    'ORD002_29': 'Rejected',
    'ORD002_30': 'VND',
    'ORD002_31': 'Cancel Order',
    'ORD002_32': 'Back',
    'ORD002_33': 'Loading...',
    'ORD002_34': 'Not Found',
    'ORD002_35': 'Error Occurred',
    'ORD002_36': 'Retry',
} as const;

export type I18nKey = keyof typeof I18N_VI;

let currentLang = 'vi';

export function setLang(lang: 'vi' | 'en'): void {
    currentLang = lang;
}

export function t(key: I18nKey): string {
    return (currentLang === 'en' ? I18N_EN : I18N_VI)[key] ?? key;
}

export function formatTemplate(str: string, vars: Record<string, string | number>): string {
    let out = str;
    Object.keys(vars).forEach((k) => {
        out = out.split(`{${k}}`).join(String(vars[k]));
    });
    return out;
}

// ============ Mock Data Store ============

let orderDetail: OrderDetailDTO | null = null;

function generateId(): string {
    return 'ord-' + Date.now().toString(36);
}

// ============ Domain Operations ============

function getOrderDetail(orderId: string): Promise<OrderDetailDTO | null> {
    if (orderDetail && orderDetail.orderId === orderId) {
        return Promise.resolve(orderDetail);
    }
    return Promise.resolve(null);
}

function setOrderDetail(detail: OrderDetailDTO): void {
    orderDetail = detail;
}

function cancelOrder(orderId: string): Promise<void> {
    if (orderDetail && orderDetail.orderId === orderId) {
        orderDetail.status = 'CANCELLED';
        orderDetail.updatedAt = new Date().toISOString();
    }
    return Promise.resolve();
}

// ============ Screen Registration ============

const ORD002_A_REG = defineScreenRegistration({
    path: 'ord/002/a',
    layout: {screenTitle: 'ORD 002 — Chi tiết lệnh'},
});

// ============ ViewModel ============

@Bean(ORD002_A_REG)
export class Ord002A extends ScreenModel {
    // ---- state (§9) ----
    readonly screenState = ref<ScreenState>('INITIAL');
    readonly errorMessage = ref<string>('');

    // Order detail
    readonly orderId = ref<string>('');
    readonly maCK = ref<string>('');
    readonly tenCK = ref<string>('');
    readonly side = ref<'BUY' | 'SELL'>('BUY');
    readonly orderType = ref<'LIMIT' | 'MARKET'>('LIMIT');
    readonly quantity = ref<number>(0);
    readonly filledQuantity = ref<number>(0);
    readonly remainingQuantity = ref<number>(0);
    readonly price = ref<number | null>(null);
    readonly totalValue = ref<number>(0);
    readonly status = ref<OrderStatus>('PENDING');
    readonly createdAt = ref<string>('');
    readonly updatedAt = ref<string>('');

    // Executions
    readonly executions = ref<OrderExecutionDTO[]>([]);

    // Toast
    readonly toastList = ref<Array<{id: number; message: string; isError: boolean}>>([]);
    private toastCounter = 0;

    // ---- lifecycle ----
    init(): void {}

    mount(): void {
        void this.load();
    }

    destroy(): void {}

    // ---- data ----
    async load(orderId?: string): Promise<void> {
        const id = orderId ?? this.orderId.value;
        if (!id) {
            this.screenState.value = 'ERROR';
            this.errorMessage.value = t('ORD002_34');
            return;
        }

        this.orderId.value = id;
        this.screenState.value = 'LOADING';
        this.errorMessage.value = '';

        try {
            const detail = await getOrderDetail(id);
            if (!detail) {
                this.screenState.value = 'EMPTY';
                return;
            }
            this.populate(detail);
            this.screenState.value = 'LOADED';
        } catch {
            this.screenState.value = 'ERROR';
            this.errorMessage.value = t('ORD002_35');
        }
    }

    private populate(d: OrderDetailDTO): void {
        this.maCK.value = d.maCK;
        this.tenCK.value = d.tenCK;
        this.side.value = d.side;
        this.orderType.value = d.orderType;
        this.quantity.value = d.quantity;
        this.filledQuantity.value = d.filledQuantity;
        this.remainingQuantity.value = d.remainingQuantity;
        this.price.value = d.price;
        this.totalValue.value = d.totalValue;
        this.status.value = d.status;
        this.createdAt.value = d.createdAt;
        this.updatedAt.value = d.updatedAt;
        this.executions.value = d.executions;
    }

    async cancel(): Promise<void> {
        if (this.status.value !== 'PENDING') {
            this.showToast('Chỉ có thể hủy lệnh ở trạng thái PENDING', true);
            return;
        }

        try {
            await cancelOrder(this.orderId.value);
            this.status.value = 'CANCELLED';
            this.updatedAt.value = new Date().toISOString();
            this.showToast(t('ORD002_31'), false);
        } catch {
            this.showToast(t('ORD002_35'), true);
        }
    }

    async retry(): Promise<void> {
        await this.load();
    }

    async goBack(): Promise<void> {
        this.showToast(t('ORD002_32'), false);
    }

    formatCurrency(value: number): string {
        return new Intl.NumberFormat('vi-VN', {style: 'currency', currency: 'VND', maximumFractionDigits: 0}).format(value);
    }

    statusLabel(status: OrderStatus): string {
        switch (status) {
            case 'PENDING': return t('ORD002_25');
            case 'FILLED': return t('ORD002_26');
            case 'PARTIAL': return t('ORD002_27');
            case 'CANCELLED': return t('ORD002_28');
            case 'REJECTED': return t('ORD002_29');
            default: return status;
        }
    }

    statusClass(status: OrderStatus): string {
        switch (status) {
            case 'PENDING': return 'status-pending';
            case 'FILLED': return 'status-filled';
            case 'PARTIAL': return 'status-partial';
            case 'CANCELLED': return 'status-cancelled';
            case 'REJECTED': return 'status-rejected';
            default: return '';
        }
    }

    showToast(message: string, isError = false): void {
        const id = ++this.toastCounter;
        this.toastList.value.push({id, message, isError});
        setTimeout(() => {
            this.toastList.value = this.toastList.value.filter((t) => t.id !== id);
        }, 4000);
    }
}
