/**
 * FST 002 — C: Setting — Cấu hình Monte Carlo
 * FE scaffold — chưa nối API lưu cấu hình (BE pending)
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {ref} from 'vue';

const FST002_C_REG = defineScreenRegistration({
    path: 'fst/002/c',
    layout: {screenTitle: 'Setting: Cấu hình Monte Carlo'},
});

@Bean(FST002_C_REG)
export class Fst002C extends ScreenModel {
    readonly inputDistribution = ref('normal');
    readonly iterations = ref<number | null>(null);
    readonly seed = ref<number | null>(null);
    readonly recalculateInterestCapEachRun = ref(true);

    init(): void {
    }

    mount(): void {
    }

    destroy(): void {
    }

    save(): void {
        // TODO BE: lưu cấu hình Monte Carlo theo company/period
    }
}
