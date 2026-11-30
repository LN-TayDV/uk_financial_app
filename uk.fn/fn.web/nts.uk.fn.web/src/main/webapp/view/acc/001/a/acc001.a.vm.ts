/**
 * ACC 001 — A: Account Balance / Dòng tiền: Dự báo (SỐ DƯ)
 *
 * Pattern sinh từ set001.a / hom001a. ScreenModel + @Bean + getModel('ACC001_A').
 *
 * Backend: real API `GET /api/v1/cf/accounts/{account_id}` (ffr.ws.cashflow,
 * đã đăng ký trong uk.core/config/api.py, mount /api/v1/cf).
 * Endpoint đã có sẵn (cashflow_api.py), không cần ws mới.
 *
 * State machine: INITIAL → LOADING → LOADED → SAVING → SUCCESS/ERROR.
 */

import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref, reactive} from 'vue';
import {ajax} from '../../../../../../uk.vue/src/main/webapp/vue-ui/src/request/ajax';

export interface AccountSummaryDTO {
    accountId: string;
    accountName: string;
    accountNumber: string;
    currency: string;
    balance: number;
    availableBalance: number;
    status: 'ACTIVE' | 'INACTIVE' | 'FROZEN';
    updatedAt: string;
}

export interface AccountTransactionDTO {
    id: string;
    createdAt: string;
    type: 'DEPOSIT' | 'WITHDRAW' | 'TRANSFER';
    amount: number;
    fee: number;
    netAmount: number;
    status: string;
    reference: string;
    description: string;
}

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'SAVING' | 'SUCCESS' | 'ERROR';

export const I18N_VI: Record<string, string> = {
    'ACC001A_1': 'Số dư tài khoản',
    'ACC001A_2': 'Tài khoản',
    'ACC001A_3': 'Số tài khoản',
    'ACC001A_4': 'Tên tài khoản',
    'ACC001A_5': 'Tiền tệ',
    'ACC001A_6': 'Số dư',
    'ACC001A_7': 'Số dư có sẵn',
    'ACC001A_8': 'Trạng thái',
    'ACC001A_9': 'Hoạt động',
    'ACC001A_10': 'Ngưng hoạt động',
    'ACC001A_11': 'Đã đóng băng',
    'ACC001A_12': 'Giao dịch gần đây',
    'ACC001A_13': 'Ngày',
    'ACC001A_14': 'Loại',
    'ACC001A_15': 'Số tiền',
    'ACC001A_16': 'Phí',
    'ACC001A_17': 'Thực lĩnh',
    'ACC001A_18': 'Trạng thái giao dịch',
    'ACC001A_19': 'Đang tải…',
    'ACC001A_20': 'Có lỗi xảy ra',
    'ACC001A_21': 'Thử lại',
    'ACC001A_22': 'Nạp tiền',
    'ACC001A_23': 'Rút tiền',
};

export const I18N_EN: Record<string, string> = {
    'ACC001A_1': 'Account Balance',
    'ACC001A_2': 'Account',
    'ACC001A_3': 'Account Number',
    'ACC001A_4': 'Account Name',
    'ACC001A_5': 'Currency',
    'ACC001A_6': 'Balance',
    'ACC001A_7': 'Available Balance',
    'ACC001A_8': 'Status',
    'ACC001A_9': 'Active',
    'ACC001A_10': 'Inactive',
    'ACC001A_11': 'Frozen',
    'ACC001A_12': 'Recent Transactions',
    'ACC001A_13': 'Date',
    'ACC001A_14': 'Type',
    'ACC001A_15': 'Amount',
    'ACC001A_16': 'Fee',
    'ACC001A_17': 'Net Amount',
    'ACC001A_18': 'Transaction Status',
    'ACC001A_19': 'Loading…',
    'ACC001A_20': 'An error occurred',
    'ACC001A_21': 'Retry',
    'ACC001A_22': 'Deposit',
    'ACC001A_23': 'Withdraw',
};

async function apiGet<T>(path: string): Promise<T> {
    return new Promise((resolve, reject) => {
        const dfd = ajax(path, undefined, {method: 'GET'});
        dfd.done((res: any) => resolve(res));
        dfd.fail((err: any) => reject(err));
    });
}

async function apiPost<T>(path: string, body: any): Promise<T> {
    return new Promise((resolve, reject) => {
        const dfd = ajax(path, body, {method: 'POST', contentType: 'application/json'});
        dfd.done((res: any) => resolve(res));
        dfd.fail((err: any) => reject(err));
    });
}

const ACC001A_REG = defineScreenRegistration({
    path: 'acc/001/a',
    screenId: 'ACC001_A',
    layout: {screenTitle: 'Số dư tài khoản'},
});

@Bean(ACC001A_REG)
export class Acc001A extends ScreenModel {
    readonly state = ref<ScreenState>('INITIAL');
    readonly account = ref<AccountSummaryDTO | null>(null);
    readonly transactions = ref<AccountTransactionDTO[]>([]);
    readonly errorMessage = ref<string>('');
    readonly accountId = ref<string>('ACC-10001');

    readonly isActive = computed(() => this.account.value?.status === 'ACTIVE');

    readonly t = (key: string) => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const vi = (window as any).__I18N_VI__ || I18N_VI;
        return vi[key] ?? key;
    };

    async init(): Promise<void> {
        this.state.value = 'INITIAL';
    }

    async mount(): Promise<void> {
        await this.load();
    }

    destroy(): void {}

    setupView(): void {
        void this.load();
    }

    async load(): Promise<void> {
        this.state.value = 'LOADING';
        this.errorMessage.value = '';
        try {
            const [account, transactions] = await Promise.all([
                apiGet<AccountSummaryDTO>(`/api/v1/cf/accounts/${this.accountId.value}`),
                apiGet<AccountTransactionDTO[]>(`/api/v1/cf/accounts/${this.accountId.value}/transactions`),
            ]);
            this.account.value = account;
            this.transactions.value = transactions;
            this.state.value = 'LOADED';
        } catch (err: any) {
            this.state.value = 'ERROR';
            this.errorMessage.value = err?.message || 'Không tải được số dư tài khoản';
        }
    }

    async deposit(amount: number, reference?: string): Promise<void> {
        this.state.value = 'SAVING';
        try {
            await apiPost(`/api/v1/cf/accounts/${this.accountId.value}/deposit`, {amount, reference});
            await this.load();
            this.state.value = 'SUCCESS';
        } catch (err: any) {
            this.state.value = 'ERROR';
            this.errorMessage.value = err?.message || 'Nạp tiền thất bại';
        }
    }

    async withdraw(amount: number, reference?: string): Promise<void> {
        this.state.value = 'SAVING';
        try {
            await apiPost(`/api/v1/cf/accounts/${this.accountId.value}/withdraw`, {amount, reference});
            await this.load();
            this.state.value = 'SUCCESS';
        } catch (err: any) {
            this.state.value = 'ERROR';
            this.errorMessage.value = err?.message || 'Rút tiền thất bại';
        }
    }

    async retry(): Promise<void> {
        await this.load();
    }
}
