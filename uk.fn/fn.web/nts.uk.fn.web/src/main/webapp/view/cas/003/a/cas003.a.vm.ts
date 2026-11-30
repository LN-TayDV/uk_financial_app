/**
 * CAS 003 — A: B03 Report (Báo cáo B03)
 * Backend: GET `/api/v1/b03report/cf/b03?periodId=`, POST generate, GET export/pdf.
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref, reactive} from 'vue';
import {ajax} from '../../../../../../uk.vue/src/main/webapp/vue-ui/src/request/ajax';

export interface B03DTO { periodId: string; method: string; status: string; filedAt?: string; amount: number; }

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'SAVING' | 'SUCCESS' | 'ERROR';

export const I18N_VI: Record<string, string> = {
    'CAS003A_1': 'Báo cáo B03', 'CAS003A_2': 'Kỳ báo cáo', 'CAS003A_3': 'Phương thức', 'CAS003A_4': 'Trạng thái',
    'CAS003A_5': 'Số tiền', 'CAS003A_6': 'Ngày nộp', 'CAS003A_7': 'Tạo báo cáo', 'CAS003A_8': 'Xuất PDF',
    'CAS003A_9': 'Đang tải…', 'CAS003A_10': 'Có lỗi xảy ra', 'CAS003A_11': 'Thử lại', 'CAS003A_12': 'Tạo thành công',
};
export const I18N_EN: Record<string, string> = {
    'CAS003A_1': 'B03 Report', 'CAS003A_2': 'Reporting Period', 'CAS003A_3': 'Method', 'CAS003A_4': 'Status',
    'CAS003A_5': 'Amount', 'CAS003A_6': 'Filed At', 'CAS003A_7': 'Generate Report', 'CAS003A_8': 'Export PDF',
    'CAS003A_9': 'Loading…', 'CAS003A_10': 'An error occurred', 'CAS003A_11': 'Retry', 'CAS003A_12': 'Generated successfully',
};

async function apiGet<T>(path: string): Promise<T> {
    return new Promise((resolve, reject) => { const dfd = ajax(path, undefined, {method: 'GET'}); dfd.done((r: any) => resolve(r)); dfd.fail((e: any) => reject(e)); });
}
async function apiPost<T>(path: string, body: any): Promise<T> {
    return new Promise((resolve, reject) => { const dfd = ajax(path, body, {method: 'POST', contentType: 'application/json'}); dfd.done((r: any) => resolve(r)); dfd.fail((e: any) => reject(e)); });
}

const CAS003A_REG = defineScreenRegistration({path: 'cas/003/a', screenId: 'CAS003_A', layout: {screenTitle: 'Báo cáo B03'}});
@Bean(CAS003A_REG)
export class Cas003A extends ScreenModel {
    readonly state = ref<ScreenState>('INITIAL');
    readonly filing = ref<B03DTO | null>(null);
    readonly errorMessage = ref<string>('');
    readonly query = reactive<{periodId: string; method: string}>({periodId: '2026-Q3', method: 'DIRECT'});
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
            this.filing.value = await apiGet<B03DTO>(`/api/v1/b03report/cf/b03?periodId=${this.query.periodId}&method=${this.query.method}`);
            this.state.value = 'LOADED';
        } catch (e: any) { this.state.value = 'ERROR'; this.errorMessage.value = e?.message || 'Không tải được B03'; }
    }
    async generate(): Promise<void> {
        this.state.value = 'SAVING';
        try {
            await apiPost('/api/v1/b03report/cf/b03/generate', {periodId: this.query.periodId, method: this.query.method});
            await this.load();
            this.state.value = 'SUCCESS';
        } catch (e: any) { this.state.value = 'ERROR'; this.errorMessage.value = e?.message || 'Tạo báo cáo thất bại'; }
    }
    async exportPdf(): Promise<void> {
        window.open(`/api/v1/b03report/cf/b03/export/pdf?periodId=${this.query.periodId}`, '_blank');
    }
    async retry(): Promise<void> { await this.load(); }
}
