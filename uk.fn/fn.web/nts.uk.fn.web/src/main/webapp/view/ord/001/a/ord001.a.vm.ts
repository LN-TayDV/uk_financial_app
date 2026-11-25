/**
 * ORD 001 — A: Đặt lệnh mua/bán
 *
 * Port sang contract `uk.vue` MVVM (`@Bean` + `ScreenModel` + `getModel('ORD001_A')`).
 *
 * Business pattern **SDL-B / T2 — Order Entry Form** (SPEC §4.2):
 * Z-SUB form panel (symbol, side, quantity, price, order type), Z-WORK order summary + submit.
 *
 * Backend: mock — SPEC §7 cần `POST /api/orders`; chưa có endpoint (GAP-ORD001-01).
 *
 * Business rule (SPEC §5.2):
 *   - BR-ORD-001-01 — Mã CK phải tồn tại trong hệ thống
 *   - BR-ORD-001-02 — Số lượng phải > 0
 *   - BR-ORD-001-03 — Giá phải > 0 với lệnh Limit
 *   - BR-ORD-001-04 — Tổng giá trị không vượt quá saldo sẵn có
 *   - BR-ORD-001-05 — Side chỉ chấp nhận 'BUY' hoặc 'SELL'
 */

import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref, reactive} from 'vue';

// ============ Types (SPEC §7) ============

export type OrderSide = 'BUY' | 'SELL';
export type OrderType = 'LIMIT' | 'MARKET';

export interface OrderRequestDTO {
    securityId: string;
    maCK: string;
    side: OrderSide;
    orderType: OrderType;
    quantity: number;
    price: number | null; // null for MARKET
    totalValue: number;   // computed
}

export interface OrderDTO {
    orderId: string;
    securityId: string;
    maCK: string;
    side: OrderSide;
    orderType: OrderType;
    quantity: number;
    price: number | null;
    totalValue: number;
    status: 'PENDING' | 'FILLED' | 'PARTIAL' | 'CANCELLED' | 'REJECTED';
    createdAt: string;
}

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'EMPTY' | 'ERROR' | 'SUCCESS';

// ============ i18n keys (vi/en parity, SPEC §13) ============

export const I18N_VI: Record<string, string> = {
    'ORD001_1': 'Đặt lệnh',
    'ORD001_2': 'Đặt lệnh mua/bán chứng khoán',
    'ORD001_3': 'Mã CK',
    'ORD001_4': 'Hướng',
    'ORD001_5': 'Loại lệnh',
    'ORD001_6': 'Số lượng',
    'ORD001_7': 'Giá',
    'ORD001_8': 'Tổng giá trị',
    'ORD001_9': 'Đặt lệnh',
    'ORD001_10': 'Làm mới',
    'ORD001_11': 'Lịch sử lệnh',
    'ORD001_12': 'Mã lệnh',
    'ORD001_13': 'Trạng thái',
    'ORD001_14': 'Thời gian',
    'ORD001_15': 'Mua',
    'ORD001_16': 'Bán',
    'ORD001_17': 'LệnhLimit',
    'ORD001_18': 'Lệnh thị trường',
    'ORD001_19': 'VND',
    'ORD001_20': 'Cổ phiếu',
    'ORD001_21': 'Đang xử lý...',
    'ORD001_22': 'Đặt lệnh thành công',
    'ORD001_23': 'Đã xảy ra lỗi',
    'ORD001_24': 'Thử lại',
    'ORD001_25': 'Không có lịch sử',
    'ORD001_26': 'Tổng số',
    'ORD001_27': 'Lệnh chờ',
    'ORD001_28': 'Đã khớp',
    'ORD001_29': 'Bị từ chối',
    'ORD001_30': 'Số dư sẵn có',
} as const;

export const I18N_EN: Record<string, string> = {
    'ORD001_1': 'Place Order',
    'ORD001_2': 'Place Buy/Sell Order',
    'ORD001_3': 'Symbol',
    'ORD001_4': 'Side',
    'ORD001_5': 'Order Type',
    'ORD001_6': 'Quantity',
    'ORD001_7': 'Price',
    'ORD001_8': 'Total Value',
    'ORD001_9': 'Submit Order',
    'ORD001_10': 'Refresh',
    'ORD001_11': 'Order History',
    'ORD001_12': 'Order ID',
    'ORD001_13': 'Status',
    'ORD001_14': 'Time',
    'ORD001_15': 'Buy',
    'ORD001_16': 'Sell',
    'ORD001_17': 'Limit Order',
    'ORD001_18': 'Market Order',
    'ORD001_19': 'VND',
    'ORD001_20': 'Stock',
    'ORD001_21': 'Processing...',
    'ORD001_22': 'Order Placed Successfully',
    'ORD001_23': 'Error Occurred',
    'ORD001_24': 'Retry',
    'ORD001_25': 'No History',
    'ORD001_26': 'Total',
    'ORD001_27': 'Pending',
    'ORD001_28': 'Filled',
    'ORD001_29': 'Rejected',
    'ORD001_30': 'Available Balance',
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

let orders: OrderDTO[] = [];

function generateId(): string {
    return 'ord-' + Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
}

function computeTotal(quantity: number, price: number | null): number {
    return quantity * (price ?? 0);
}

// ============ Domain Operations ============

function placeOrder(request: OrderRequestDTO): Promise<OrderDTO> {
    const order: OrderDTO = {
        orderId: generateId(),
        securityId: request.securityId,
        maCK: request.maCK,
        side: request.side,
        orderType: request.orderType,
        quantity: request.quantity,
        price: request.price,
        totalValue: request.totalValue,
        status: 'PENDING',
        createdAt: new Date().toISOString(),
    };
    orders.push(order);
    return Promise.resolve(order);
}

function listOrders(): Promise<OrderDTO[]> {
    return Promise.resolve([...orders].sort((a, b) => b.createdAt.localeCompare(a.createdAt)));
}

// ============ Screen Registration ============

const ORD001_A_REG = defineScreenRegistration({
    path: 'ord/001/a',
    layout: {screenTitle: 'ORD 001 — Đặt lệnh mua/bán'},
});

// ============ ViewModel ============

@Bean(ORD001_A_REG)
export class Ord001A extends ScreenModel {
    // ---- state (§9) ----
    readonly screenState = ref<ScreenState>('INITIAL');
    readonly errorMessage = ref<string>('');

    // Form
    readonly securityId = ref<string>('');
    readonly maCK = ref<string>('');
    readonly side = ref<OrderSide>('BUY');
    readonly orderType = ref<OrderType>('LIMIT');
    readonly quantity = ref<number>(0);
    readonly price = ref<number | null>(null);

    // Computed
    readonly totalValue = computed(() => computeTotal(this.quantity.value, this.price.value));
    readonly isValid = computed(() => {
        if (!this.maCK.value.trim()) return false;
        if (this.quantity.value <= 0) return false;
        if (this.orderType.value === 'LIMIT' && (!this.price.value || this.price.value <= 0)) return false;
        return true;
    });

    // Orders list
    readonly orderHistory = ref<OrderDTO[]>([]);
    readonly pendingCount = computed(() => this.orderHistory.value.filter((o) => o.status === 'PENDING').length);
    readonly filledCount = computed(() => this.orderHistory.value.filter((o) => o.status === 'FILLED').length);
    readonly rejectedCount = computed(() => this.orderHistory.value.filter((o) => o.status === 'REJECTED').length);

    // Toast
    readonly toastList = ref<Array<{id: number; message: string; isError: boolean}>>([]);
    private toastCounter = 0;

    // Available balance (mock)
    readonly availableBalance = ref<number>(500_000_000); // 500M VND

    // ---- lifecycle ----
    init(): void {}

    mount(): void {
        void this.loadHistory();
    }

    destroy(): void {}

    // ---- data ----
    async loadHistory(): Promise<void> {
        this.screenState.value = 'LOADING';
        try {
            this.orderHistory.value = await listOrders();
            this.screenState.value = 'LOADED';
        } catch {
            this.screenState.value = 'ERROR';
            this.errorMessage.value = t('ORD001_23');
        }
    }

    async onSideChange(side: OrderSide): Promise<void> {
        this.side.value = side;
    }

    async onOrderTypeChange(type: OrderType): Promise<void> {
        this.orderType.value = type;
        if (type === 'MARKET') {
            this.price.value = null;
        }
    }

    async onQuantityChange(qty: number): Promise<void> {
        this.quantity.value = qty;
    }

    async onPriceChange(price: number | null): Promise<void> {
        this.price.value = price;
    }

    async onSecurityChange(maCK: string): Promise<void> {
        this.maCK.value = maCK;
        this.securityId.value = 'sec-' + maCK.toLowerCase();
    }

    async submit(): Promise<void> {
        if (!this.isValid.value) {
            this.showToast(t('ORD001_23'), true);
            return;
        }

        this.screenState.value = 'LOADING';

        try {
            const request: OrderRequestDTO = {
                securityId: this.securityId.value,
                maCK: this.maCK.value,
                side: this.side.value,
                orderType: this.orderType.value,
                quantity: this.quantity.value,
                price: this.price.value,
                totalValue: this.totalValue.value,
            };
            await placeOrder(request);
            this.orderHistory.value = await listOrders();
            this.screenState.value = 'SUCCESS';
            this.showToast(t('ORD001_22'), false);

            // Reset form
            this.quantity.value = 0;
            this.price.value = null;
        } catch {
            this.screenState.value = 'ERROR';
            this.errorMessage.value = t('ORD001_23');
        }
    }

    async retry(): Promise<void> {
        await this.loadHistory();
    }

    statusClass(status: string): string {
        switch (status) {
            case 'PENDING': return 'status-pending';
            case 'FILLED': return 'status-filled';
            case 'REJECTED': return 'status-rejected';
            case 'CANCELLED': return 'status-cancelled';
            default: return '';
        }
    }

    formatCurrency(value: number): string {
        return new Intl.NumberFormat('vi-VN', {style: 'currency', currency: 'VND', maximumFractionDigits: 0}).format(value);
    }

    showToast(message: string, isError = false): void {
        const id = ++this.toastCounter;
        this.toastList.value.push({id, message, isError});
        setTimeout(() => {
            this.toastList.value = this.toastList.value.filter((t) => t.id !== id);
        }, 4000);
    }
}
