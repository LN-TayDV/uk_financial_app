/**
 * FRS 001 — B: Setting — Ngưỡng D/E · TIE · DOL/DFL
 * FE scaffold — chưa nối API lưu cấu hình (BE pending)
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {ref} from 'vue';

const FRS001_B_REG = defineScreenRegistration({
    path: 'frs/001/b',
    layout: {screenTitle: 'Setting: Ngưỡng D/E · TIE · DOL/DFL'},
});

@Bean(FRS001_B_REG)
export class Frs001B extends ScreenModel {
    readonly deWarningThreshold = ref<number | null>(null);
    readonly tieWarningThreshold = ref<number | null>(null);
    readonly dolWarningThreshold = ref<number | null>(null);
    readonly dflWarningThreshold = ref<number | null>(null);

    readonly industryDeReference = ref<number | null>(null);

    readonly creditLimitDeMilestone = ref<number | null>(3);

    init(): void {
    }

    mount(): void {
    }

    destroy(): void {
    }

    save(): void {
        // TODO BE: lưu ngưỡng D/E · TIE · DOL/DFL theo company
    }
}
