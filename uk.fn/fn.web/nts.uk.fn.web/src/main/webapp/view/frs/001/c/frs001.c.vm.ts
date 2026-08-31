/**
 * FRS 001 — C: Setting — Trần lãi vay NĐ132
 * FE scaffold — chưa nối API lưu cấu hình (BE pending)
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {ref} from 'vue';

const FRS001_C_REG = defineScreenRegistration({
    path: 'frs/001/c',
    layout: {screenTitle: 'Setting: Trần lãi vay NĐ132'},
});

@Bean(FRS001_C_REG)
export class Frs001C extends ScreenModel {
    readonly capApplied = ref<boolean>(true);
    readonly hasRelatedPartyTransaction = ref<boolean>(false);

    readonly decreeVersion = ref('nd132-2020');
    readonly decreeVersionOptions = [
        {value: 'nd132-2020', text: 'Nghị định 132/2020'},
        {value: 'nd20-2025', text: 'Nghị định 20/2025'},
    ];

    readonly excessInterestCarryPeriods = ref<number | null>(5);

    init(): void {
    }

    mount(): void {
    }

    destroy(): void {
    }

    save(): void {
        // TODO BE: lưu cấu hình trần lãi vay NĐ132/NĐ20 theo company
    }
}
