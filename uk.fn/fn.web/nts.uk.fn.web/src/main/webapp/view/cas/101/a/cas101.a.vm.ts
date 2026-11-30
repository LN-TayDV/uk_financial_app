/**
 * CAS 101 — A: Bank Account Configuration (Cấu hình tài khoản ngân hàng)
 * Backend: `GET/POST/PUT/DELETE /api/v1/bankaccount/settings/cf/accounts`, POST test-connection.
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref, reactive} from 'vue';
import {ajax} from '../../../../../../uk.vue/src/main/webapp/vue-ui/src/request/ajax';

export interface BankAccountDTO { id: string; bankName: string; accountNumber: string; accountName: string; apiKey?: string; accountingAccount?: string; status: string; }

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'SAVING' | 'SUCCESS' | 'ERROR';

export const I18N_VI: Record<string, string> = {
    'CAS101A_1': 'Tài khoản ngân hàng', 'CAS101A_2': 'Ngân hàng', 'CAS101A_3': 'Số tài khoản', 'CAS101A_4': 'Chủ tài khoản',
    'CAS101A_5': 'Mã API', 'CAS101A_6': 'TK kế toán', 'CAS101A_7': 'Trạng thái', 'CAS101A_8': 'Kiểm tra kết nối',
    'CAS101A_9': 'Thêm mới', 'CAS101A_10': 'Lưu', 'CAS101A_11': 'Xoá', 'CAS101A_12': 'Đang tải…',
    'CAS101A_13': 'Có lỗi xảy ra', 'CAS101A_14': 'Thử lại', 'CAS101A_15': 'Cập nhật thành công',
};
export const I18N_EN: Record<string, string> = {
    'CAS101A_1': 'Bank Account', 'CAS101A_2': 'Bank', 'CAS101A_3': 'Account Number', 'CAS101A_4': 'Account Name',
    'CAS101A_5': 'API Key', 'CAS101A_6': 'Accounting Account', 'CAS101A_7': 'Status', 'CAS101A_8': 'Test Connection',
    'CAS101A_9': 'Add New', 'CAS101A_10': 'Save', 'CAS101A_11': 'Delete', 'CAS101A_12': 'Loading…',
    'CAS101A_13': 'An error occurred', 'CAS101A_14': 'Retry', 'CAS101A_15': 'Updated successfully',
};

async function apiGet<T>(path: string): Promise<T> {
    return new Promise((resolve, reject) => { const dfd = ajax(path, undefined, {method: 'GET'}); dfd.done((r: any) => resolve(r)); dfd.fail((e: any) => reject(e)); });
}
async function apiPost<T>(path: string, body: any): Promise<T> {
    return new Promise((resolve, reject) => { const dfd = ajax(path, body, {method: 'POST', contentType: 'application/json'}); dfd.done((r: any) => resolve(r)); dfd.fail((e: any) => reject(e)); });
}
async function apiPut<T>(path: string, body: any): Promise<T> {
    return new Promise((resolve, reject) => { const dfd = ajax(path, body, {method: 'PUT', contentType: 'application/json'}); dfd.done((r: any) => resolve(r)); dfd.fail((e: any) => reject(e)); });
}
async function apiDelete<T>(path: string): Promise<T> {
    return new Promise((resolve, reject) => { const dfd = ajax(path, undefined, {method: 'DELETE'}); dfd.done((r: any) => resolve(r)); dfd.fail((e: any) => reject(e)); });
}

const CAS101A_REG = defineScreenRegistration({path: 'cas/101/a', screenId: 'CAS101_A', layout: {screenTitle: 'Tài khoản ngân hàng'}});
@Bean(CAS101A_REG)
export class Cas101A extends ScreenModel {
    readonly state = ref<ScreenState>('INITIAL');
    readonly accounts = ref<BankAccountDTO[]>([]);
    readonly errorMessage = ref<string>('');
    readonly form = reactive<Partial<BankAccountDTO>>({});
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
            const res = await apiGet<{accounts: BankAccountDTO[]}>('/api/v1/bankaccount/settings/cf/accounts');
            this.accounts.value = res.accounts;
            this.state.value = 'LOADED';
        } catch (e: any) { this.state.value = 'ERROR'; this.errorMessage.value = e?.message || 'Không tải được tài khoản ngân hàng'; }
    }
    async save(): Promise<void> {
        this.state.value = 'SAVING';
        try {
            if (this.form.id) {
                await apiPut(`/api/v1/bankaccount/settings/cf/accounts/${this.form.id}`, this.form);
            } else {
                await apiPost('/api/v1/bankaccount/settings/cf/accounts', this.form);
            }
            await this.load();
            this.state.value = 'SUCCESS';
        } catch (e: any) { this.state.value = 'ERROR'; this.errorMessage.value = e?.message || 'Lưu thất bại'; }
    }
    async remove(id: string): Promise<void> {
        await apiDelete(`/api/v1/bankaccount/settings/cf/accounts/${id}`);
        await this.load();
    }
    async testConnection(): Promise<void> {
        this.state.value = 'SAVING';
        try {
            await apiPost('/api/v1/bankaccount/settings/cf/accounts/test-connection', {
                provider: this.form.bankName, apiKey: this.form.apiKey || '', accountNumber: this.form.accountNumber || '',
            });
            this.state.value = 'SUCCESS';
        } catch (e: any) { this.state.value = 'ERROR'; this.errorMessage.value = e?.message || 'Kiểm tra kết nối thất bại'; }
    }
    async retry(): Promise<void> { await this.load(); }
}
