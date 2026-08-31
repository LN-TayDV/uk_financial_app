/**
 * FST 002 — B: Setting — Giả định tài chính
 * FE scaffold — chưa nối API lưu cấu hình (BE pending)
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {ref} from 'vue';

const FST002_B_REG = defineScreenRegistration({
    path: 'fst/002/b',
    layout: {screenTitle: 'Setting: Giả định tài chính'},
});

@Bean(FST002_B_REG)
export class Fst002B extends ScreenModel {
    readonly preferentialTaxRate = ref('20');
    readonly discountRate = ref<number | null>(null);
    readonly expectedGrowthRate = ref<number | null>(null);

    init(): void {
    }

    mount(): void {
    }

    destroy(): void {
    }

    save(): void {
        // TODO BE: lưu giả định tài chính theo company/period
    }
}
