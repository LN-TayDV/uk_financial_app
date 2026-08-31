/**
 * FOV 001 — B: Setting — Cấu hình dashboard & thông báo
 * FE scaffold — chưa nối API lưu cấu hình (BE pending)
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {ref} from 'vue';

const FOV001_B_REG = defineScreenRegistration({
    path: 'fov/001/b',
    layout: {screenTitle: 'Setting: Cấu hình dashboard & thông báo'},
});

@Bean(FOV001_B_REG)
export class Fov001B extends ScreenModel {
    readonly signalEnabled = ref<Record<string, boolean>>({
        liquidity: true,
        efficiency: true,
        leverage: true,
        profitability: true,
        compliance: true,
    });

    readonly notifyChannel = ref('in-app');
    readonly defaultComparePeriod = ref('previous-period');

    init(): void {
    }

    mount(): void {
    }

    destroy(): void {
    }

    save(): void {
        // TODO BE: lưu cấu hình dashboard theo user/tenant
    }
}
