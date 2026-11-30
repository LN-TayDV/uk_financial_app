/**
 * CAS 001 — A: Cash Position Dashboard (Bảng vị thế tiền mặt)
 * Backend: `GET /api/v1/cashposition/cf/position`, `/api/v1/cashposition/cf/position/summary`, POST refresh.
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';
import {ajax} from '../../../../../../uk.vue/src/main/webapp/vue-ui/src/request/ajax';

export interface PositionDTO { accountId: string; accountName: string; balance: number; currency: string; asOf: string; }

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'SAVING' | 'SUCCESS' | 'ERROR';

export const I18N_VI: Record<string, string> = {
    'CAS001A_1': 'Vị thế tiền mặt', 'CAS001A_2': 'Tài khoản', 'CAS001A_3': 'Số dư', 'CAS001A_4': 'Tiền tệ',
    'CAS001A_5': 'Ngày', 'CAS001A_6': 'Tổng cộng', 'CAS001A_7': 'Làm mới', 'CAS001A_8': 'Đang tải…',
    'CAS001A_9': 'Có lỗi xảy ra', 'CAS001A_10': 'Thử lại', 'CAS001A_11': 'Cập nhật thành công',
};
export const I18N_EN: Record<string, string> = {pp
    'CAS001A_1': 'Cash Position', 'CAS001A_2': 'Account', 'CAS001A_3': 'Balance', 'CAS001A_4': 'Currency',
    'CAS001A_5': 'As of', 'CAS001A_6': 'Total', 'CAS001A_7': 'Refresh', 'CAS001A_8': 'Loading…',
    'CAS001A_9': 'An error occurred', 'CAS001A_10': 'Retry', 'CAS001A_11': 'Updated successfully',
};

async function apiGet<T>(path: string): Promise<T> {
    return new Promise((resolve, reject) => { const dfd = ajax(path, undefined, {method: 'GET'}); dfd.done((r: any) => resolve(r)); dfd.fail((e: any) => reject(e)); });
}
async function apiPost<T>(path: string, body: any): Promise<T> {
    return new Promise((resolve, reject) => { const dfd = ajax(path, body, {method: 'POST', contentType: 'application/json'}); dfd.done((r: any) => resolve(r)); dfd.fail((e: any) => reject(e)); });
}

const CAS001A_REG = defineScreenRegistration({path: 'cas/001/a', screenId: 'CAS001_A', layout: {screenTitle: 'Vị thế tiền mặt'}});
@Bean(CAS001A_REG)
export class Cas001A extends ScreenModel {
    readonly state = ref<ScreenState>('INITIAL');
    readonly positions = ref<PositionDTO[]>([]);
    readonly total = ref<number>(0);
    readonly errorMessage = ref<string>('');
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
            const [positions] = await Promise.all([apiGet<PositionDTO[]>('/api/v1/cashposition/cf/position')]);
            this.positions.value = positions;
            this.total.value = positions.reduce((s, p) => s + Number(p.balance || 0), 0);
            this.state.value = 'LOADED';
        } catch (e: any) { this.state.value = 'ERROR'; this.errorMessage.value = e?.message || 'Không tải được vị thế tiền mặt'; }
    }
    async refresh(): Promise<void> {
        this.state.value = 'SAVING';
        try {
            await apiPost('/api/v1/cashposition/cf/position/refresh', {});
            await this.load();
            this.state.value = 'SUCCESS';
        } catch (e: any) { this.state.value = 'ERROR'; this.errorMessage.value = e?.message || 'Làm mới thất bại'; }
    }
    async retry(): Promise<void> { await this.load(); }
}
