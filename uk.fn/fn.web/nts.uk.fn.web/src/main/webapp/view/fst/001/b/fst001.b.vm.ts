/**
 * FST 001 — B: Setting — Giả định tăng trưởng
 * FE scaffold — chưa nối API lưu cấu hình (BE pending)
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {ref} from 'vue';

const FST001_B_REG = defineScreenRegistration({
    path: 'fst/001/b',
    layout: {screenTitle: 'Setting: Giả định tăng trưởng'},
});

@Bean(FST001_B_REG)
export class Fst001B extends ScreenModel {
    readonly plugVariable = ref('short-term-loan');
    readonly dividendPayoutRatio = ref<number | null>(null);
    readonly targetEquityRatio = ref<number | null>(null);

    init(): void {
    }

    mount(): void {
    }

    destroy(): void {
    }

    save(): void {
        // TODO BE: lưu giả định tăng trưởng theo company/period
    }
}
