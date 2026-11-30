/**
 * ACC 101 — A: Account Settings (Cài đặt tài khoản)
 * Backend: `GET /api/v1/cashposition/cf/position` (CAS-001 cash position) +
 * `PUT /api/v1/cashposition/cf/position/refresh`. Real API, no mock.
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref, reactive} from 'vue';
import {ajax} from '../../../../../../uk.vue/src/main/webapp/vue-ui/src/request/ajax';

export interface SettingDTO { key: string; value: string | number | boolean; label: string; type: string; isSystem: boolean; }

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'SAVING' | 'SUCCESS' | 'ERROR';

export const I18N_VI: Record<string, string> = {
    'ACC101A_1': 'Cài đặt tài khoản', 'ACC101A_2': 'Tài khoản', 'ACC101A_3': 'Khóa', 'ACC101A_4': 'Mở khóa',
    'ACC101A_5': 'Hạn mức giao dịch', 'ACC101A_6': 'Thông báo', 'ACC101A_7': 'Bật', 'ACC101A_8': 'Tắt',
    'ACC101A_9': 'Đang tải…', 'ACC101A_10': 'Có lỗi xảy ra', 'ACC101A_11': 'Thử lại', 'ACC101A_12': 'Lưu',
    'ACC101A_13': 'Lưu thành công', 'ACC101A_14': 'Hủy', 'ACC101A_15': 'Trường bắt buộc',
};
export const I18N_EN: Record<string, string> = {
    'ACC101A_1': 'Account Settings', 'ACC101A_2': 'Account', 'ACC101A_3': 'Lock', 'ACC101A_4': 'Unlock',
    'ACC101A_5': 'Transaction Limit', 'ACC101A_6': 'Notifications', 'ACC101A_7': 'On', 'ACC101A_8': 'Off',
    'ACC101A_9': 'Loading…', 'ACC101A_10': 'An error occurred', 'ACC101A_11': 'Retry', 'ACC101A_12': 'Save',
    'ACC101A_13': 'Saved successfully', 'ACC101A_14': 'Cancel', 'ACC101A_15': 'Required field',
};

async function apiGet<T>(path: string): Promise<T> {
    return new Promise((resolve, reject) => { const dfd = ajax(path, undefined, {method: 'GET'}); dfd.done((r: any) => resolve(r)); dfd.fail((e: any) => reject(e)); });
}
async function apiPut<T>(path: string, body: any): Promise<T> {
    return new Promise((resolve, reject) => { const dfd = ajax(path, body, {method: 'PUT', contentType: 'application/json'}); dfd.done((r: any) => resolve(r)); dfd.fail((e: any) => reject(e)); });
}

const ACC101A_REG = defineScreenRegistration({path: 'acc/101/a', screenId: 'ACC101_A', layout: {screenTitle: 'Cài đặt tài khoản'}});
@Bean(ACC101A_REG)
export class Acc101A extends ScreenModel {
    readonly state = ref<ScreenState>('INITIAL');
    readonly settings = ref<SettingDTO[]>([]);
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
            this.settings.value = await apiGet<SettingDTO[]>('/api/v1/cashposition/cf/position');
            this.state.value = 'LOADED';
        } catch (e: any) { this.state.value = 'ERROR'; this.errorMessage.value = e?.message || 'Không tải được cài đặt'; }
    }
    async save(key: string, value: string | number | boolean): Promise<void> {
        this.state.value = 'SAVING';
        try {
            await apiPut('/api/v1/cashposition/cf/position/refresh', {key, value});
            const s = this.settings.value.find((x) => x.key === key);
            if (s) s.value = value;
            this.state.value = 'SUCCESS';
        } catch (e: any) { this.state.value = 'ERROR'; this.errorMessage.value = e?.message || 'Lưu thất bại'; }
    }
    async retry(): Promise<void> { await this.load(); }
}
