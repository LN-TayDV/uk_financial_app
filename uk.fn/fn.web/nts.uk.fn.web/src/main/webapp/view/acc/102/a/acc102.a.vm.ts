/**
 * ACC 102 — A: Transaction Detail (Chi tiết giao dịch)
 * Backend: `GET /api/v1/cf/accounts/{account_id}/transactions`. Real API, no mock.
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';
import {ajax} from '../../../../../../uk.vue/src/main/webapp/vue-ui/src/request/ajax';

export interface TxDTO { id: string; createdAt: string; type: string; amount: number; fee: number; netAmount: number; status: string; reference: string; description: string; }

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'ERROR';

export const I18N_VI: Record<string, string> = {
    'ACC102A_1': 'Chi tiết giao dịch', 'ACC102A_2': 'Mã giao dịch', 'ACC102A_3': 'Ngày', 'ACC102A_4': 'Loại',
    'ACC102A_5': 'Số tiền', 'ACC102A_6': 'Phí', 'ACC102A_7': 'Thực lĩnh', 'ACC102A_8': 'Mã tham chiếu',
    'ACC102A_9': 'Mô tả', 'ACC102A_10': 'Trạng thái', 'ACC102A_11': 'Đang tải…', 'ACC102A_12': 'Có lỗi xảy ra',
    'ACC102A_13': 'Thử lại', 'ACC102A_14': 'Không có giao dịch nào',
};
export const I18N_EN: Record<string, string> = {
    'ACC102A_1': 'Transaction Detail', 'ACC102A_2': 'Transaction ID', 'ACC102A_3': 'Date', 'ACC102A_4': 'Type',
    'ACC102A_5': 'Amount', 'ACC102A_6': 'Fee', 'ACC102A_7': 'Net Amount', 'ACC102A_8': 'Reference',
    'ACC102A_9': 'Description', 'ACC102A_10': 'Status', 'ACC102A_11': 'Loading…', 'ACC102A_12': 'An error occurred',
    'ACC102A_13': 'Retry', 'ACC102A_14': 'No transactions',
};

async function apiGet<T>(path: string): Promise<T> {
    return new Promise((resolve, reject) => { const dfd = ajax(path, undefined, {method: 'GET'}); dfd.done((r: any) => resolve(r)); dfd.fail((e: any) => reject(e)); });
}

const ACC102A_REG = defineScreenRegistration({path: 'acc/102/a', screenId: 'ACC102_A', layout: {screenTitle: 'Chi tiết giao dịch'}});
@Bean(ACC102A_REG)
export class Acc102A extends ScreenModel {
    readonly state = ref<ScreenState>('INITIAL');
    readonly transactions = ref<TxDTO[]>([]);
    readonly errorMessage = ref<string>('');
    readonly transactionId = ref<string>('TXN-001');
    readonly empty = computed(() => this.transactions.value.length === 0);
    readonly t = (key: string) => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const vi = (window as any).__I18N_VI__ || I18N_VI;
        return vi[key] ?? key;
    };
    async init(): Promise<void> { this.state.value = 'INITIAL'; }
    async mount(): Promise<void> { await this.load(); }
    destroy(): void {}
    setupView(): void { void this.load(); }
    async load(): Promise<void> {
        this.state.value = 'LOADING'; this.errorMessage.value = '';
        try {
            this.transactions.value = await apiGet<TxDTO[]>(`/api/v1/cf/accounts/${this.transactionId.value}/transactions`);
            this.state.value = 'LOADED';
        } catch (e: any) { this.state.value = 'ERROR'; this.errorMessage.value = e?.message || 'Không tải được giao dịch'; }
    }
    async retry(): Promise<void> { await this.load(); }
}
