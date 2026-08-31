/**
 * FRS 004 — B: Setting — Ngưỡng cảnh báo phá sản
 * FE scaffold — chưa nối API lưu cấu hình (BE pending)
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {ref} from 'vue';

const FRS004_B_REG = defineScreenRegistration({
    path: 'frs/004/b',
    layout: {screenTitle: 'Setting: Ngưỡng cảnh báo phá sản'},
});

@Bean(FRS004_B_REG)
export class Frs004B extends ScreenModel {
    // Lớp 1 — Ngưỡng vùng Altman Z'
    readonly zSafeThreshold = ref<number | null>(2.9);
    readonly zGreyThreshold = ref<number | null>(1.23);
    readonly zDangerThreshold = ref<number | null>(1.1);

    // Lớp 2 — số ngày quá hạn kích hoạt (VB-14)
    readonly overdueDaysTrigger = ref<number | null>(90);
    readonly overdueDataSource = ref('frs-002-loan-schedule');
    readonly overdueDataSourceOptions = [
        {value: 'frs-002-loan-schedule', text: 'Khoản vay & lịch trả nợ (frs-002/a)'},
    ];

    init(): void {
    }

    mount(): void {
    }

    destroy(): void {
    }

    save(): void {
        // TODO BE: lưu ngưỡng cảnh báo phá sản (Lớp 1 Altman Z' + Lớp 2 VB-14)
    }
}
