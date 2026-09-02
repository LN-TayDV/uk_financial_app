/**
 * SBIZ 002 — A01: Hồ sơ doanh nghiệp & đơn vị tiền tệ (Business Profile & Currency Settings)
 *
 * Per SMALL_BUSINESS_SCREEN_BY_SCREEN_SPEC.md's authoritative numbering (Group A), A01 is business
 * identity ONLY — pure master data, single-record settings form, no grid. Unit-of-measure/category
 * lookups live on SBIZ003A (A02); Material master lives on SBIZ004A (A04) — this screen originally
 * bundled all three in one slice; split apart to match the spec's numbering exactly (see
 * SMALL_BUSINESS_IMPLEMENTATION_PROGRESS.md). Reads/writes through sbiz-api.ts -> func.ws.sbiz
 * (SbizStore, JSON-file persisted at the Python backend).
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {reactive} from 'vue';
import {fetchBusiness, formatSbizError, saveBusiness, type SbizBusiness} from '../../sbiz-api';

const REG = defineScreenRegistration({
    path: 'sbiz/002/a',
    layout: {screenTitle: 'SBIZ — Hồ sơ doanh nghiệp'},
});

@Bean(REG)
export class Sbiz002A extends ScreenModel {
    readonly business = reactive<SbizBusiness>({
        name: '',
        type: '',
        currency: '',
        openedDate: '',
        provenance: 'SEED_DEMO',
        updatedAt: '',
    });

    loading = true;
    errorMessage = '';

    init(): void {
    }

    async mount(): Promise<void> {
        await this.reload();
    }

    destroy(): void {
    }

    async reload(): Promise<void> {
        this.loading = true;
        this.errorMessage = '';
        try {
            const biz = await fetchBusiness();
            Object.assign(this.business, biz);
        } catch (e) {
            this.errorMessage = formatSbizError(e);
        } finally {
            this.loading = false;
        }
    }

    async saveBusinessProfile(): Promise<void> {
        if (!this.business.name.trim()) {
            this.errorMessage = 'Tên doanh nghiệp là bắt buộc.';
            return;
        }
        if (!this.business.currency.trim()) {
            this.errorMessage = 'Đơn vị tiền tệ là bắt buộc.';
            return;
        }
        try {
            const updated = await saveBusiness({
                name: this.business.name,
                type: this.business.type,
                currency: this.business.currency,
                openedDate: this.business.openedDate,
            });
            Object.assign(this.business, updated);
            this.errorMessage = '';
        } catch (e) {
            this.errorMessage = formatSbizError(e);
        }
    }
}
