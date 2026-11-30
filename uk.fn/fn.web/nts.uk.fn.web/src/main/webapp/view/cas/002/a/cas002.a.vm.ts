/**
 * CAS 002 — A: Cash Flow Forecast (Dự báo dòng tiền)
 * Backend: POST `/api/v1/cashforecast/cf/forecast/run`, GET versions.
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref, reactive} from 'vue';
import {ajax} from '../../../../../../uk.vue/src/main/webapp/vue-ui/src/request/ajax';

export interface ForecastDTO { scenarioId: string; scenarioName: string; horizonDays: number; totalInflow: number; totalOutflow: number; netCashFlow: number; }

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'SAVING' | 'SUCCESS' | 'ERROR';

export const I18N_VI: Record<string, string> = {
    'CAS002A_1': 'Dự báo dòng tiền', 'CAS002A_2': 'Kịch bản', 'CAS002A_3': 'Số ngày', 'CAS002A_4': 'Thu nhập tổng',
    'CAS002A_5': 'Chi xuất tổng', 'CAS002A_6': 'Dòng tiền ròng', 'CAS002A_7': 'Chạy dự báo', 'CAS002A_8': 'Đang tải…',
    'CAS002A_9': 'Có lỗi xảy ra', 'CAS002A_10': 'Thử lại', 'CAS002A_11': 'Dự báo thành công',
};
export const I18N_EN: Record<string, string> = {
    'CAS002A_1': 'Cash Flow Forecast', 'CAS002A_2': 'Scenario', 'CAS002A_3': 'Days', 'CAS002A_4': 'Total Inflow',
    'CAS002A_5': 'Total Outflow', 'CAS002A_6': 'Net Cash Flow', 'CAS002A_7': 'Run Forecast', 'CAS002A_8': 'Loading…',
    'CAS002A_9': 'An error occurred', 'CAS002A_10': 'Retry', 'CAS002A_11': 'Forecast succeeded',
};

async function apiPost<T>(path: string, body: any): Promise<T> {
    return new Promise((resolve, reject) => { const dfd = ajax(path, body, {method: 'POST', contentType: 'application/json'}); dfd.done((r: any) => resolve(r)); dfd.fail((e: any) => reject(e)); });
}
async function apiGet<T>(path: string): Promise<T> {
    return new Promise((resolve, reject) => { const dfd = ajax(path, undefined, {method: 'GET'}); dfd.done((r: any) => resolve(r)); dfd.fail((e: any) => reject(e)); });
}

const CAS002A_REG = defineScreenRegistration({path: 'cas/002/a', screenId: 'CAS002_A', layout: {screenTitle: 'Dự báo dòng tiền'}});
@Bean(CAS002A_REG)
export class Cas002A extends ScreenModel {
    readonly state = ref<ScreenState>('INITIAL');
    readonly forecast = ref<ForecastDTO | null>(null);
    readonly errorMessage = ref<string>('');
    readonly query = reactive<{scenarioId: string; horizonDays: number}>({scenarioId: 'BASE', horizonDays: 91});
    readonly t = (key: string) => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const vi = (window as any).__I18N_VI__ || I18N_VI;
        return vi[key] ?? key;
    };
    async init(): Promise<void> { this.state.value = 'INITIAL'; }
    async mount(): Promise<void> { await this.run(); }
    destroy(): void {}
    setupView(): void { void this.run(); }
    async run(): Promise<void> {
        this.state.value = 'LOADING'; this.errorMessage.value = '';
        try {
            this.forecast.value = await apiPost<ForecastDTO>('/api/v1/cashforecast/cf/forecast/run', {
                scenarioId: this.query.scenarioId, horizonDays: this.query.horizonDays,
            });
            this.state.value = 'LOADED';
        } catch (e: any) { this.state.value = 'ERROR'; this.errorMessage.value = e?.message || 'Dự báo thất bại'; }
    }
    async retry(): Promise<void> { await this.run(); }
}
