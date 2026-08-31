/**
 * FRP 003 — B: Setting — Tham số vốn lưu động
 * FE scaffold — chưa nối API lưu cấu hình (BE pending)
 * Ghi chú: nhóm này không có ràng buộc pháp lý cứng — thuần công thức quản trị,
 * không cần Setting theo ngày hiệu lực.
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {ref} from 'vue';

const FRP003_B_REG = defineScreenRegistration({
    path: 'frp/003/b',
    layout: {screenTitle: 'Setting: Tham số vốn lưu động'},
});

@Bean(FRP003_B_REG)
export class Frp003B extends ScreenModel {
    readonly orderCostPerOrder = ref<number | null>(null);
    readonly holdingCostPerUnit = ref<number | null>(null);
    readonly leadTime = ref<number | null>(null);
    readonly serviceLevel = ref<number | null>(null);

    init(): void {
    }

    mount(): void {
    }

    destroy(): void {
    }

    save(): void {
        // TODO BE: lưu tham số EOQ/ROP (chi phí đặt hàng, chi phí lưu kho, lead time, mức phục vụ)
    }
}
