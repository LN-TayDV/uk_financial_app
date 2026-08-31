/**
 * FRP 003 — A: Vốn lưu động
 * FE scaffold — dữ liệu tĩnh, chưa nối API (BE pending)
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {ref} from 'vue';

const FRP003_A_REG = defineScreenRegistration({
    path: 'frp/003/a',
    layout: {screenTitle: 'Vốn lưu động'},
});

@Bean(FRP003_A_REG)
export class Frp003A extends ScreenModel {
    readonly activeTab = ref('ccc');
    readonly tabs: {id: string; title: string}[] = [
        {id: 'ccc', title: 'Chu kỳ chuyển đổi tiền mặt (CCC)'},
        {id: 'cong-no', title: 'Công nợ tổng hợp'},
        {id: 'ton-kho', title: 'Tồn kho'},
        {id: 'han-muc-tin-dung', title: 'Hạn mức tín dụng ngắn hạn'},
        {id: 'eoq', title: 'Mô hình đặt hàng kinh tế (EOQ)'},
        {id: 'ton-kho-an-toan', title: 'Tồn kho an toàn & điểm đặt hàng lại'},
    ];

    // CCC = Kỳ tồn kho + Kỳ thu tiền − Kỳ trả tiền
    readonly inventoryPeriod = ref<number | null>(null);
    readonly receivablePeriod = ref<number | null>(null);
    readonly payablePeriod = ref<number | null>(null);

    // Công nợ tổng hợp — DSO, DPO
    readonly dso = ref<number | null>(null);
    readonly dpo = ref<number | null>(null);

    // Tồn kho — vòng quay tồn kho
    readonly avgInventoryValue = ref<number | null>(null);
    readonly inventoryTurnover = ref<number | null>(null);

    // Hạn mức tín dụng ngắn hạn
    readonly creditLimitBasis = ref('inventory-receivable');
    readonly proposedCreditLimit = ref<number | null>(null);

    // EOQ = √(2 × Nhu cầu × Chi phí đặt hàng / Chi phí lưu kho)
    readonly annualDemand = ref<number | null>(null);
    readonly orderCost = ref<number | null>(null);
    readonly holdingCost = ref<number | null>(null);

    // Tồn kho an toàn & ROP = Nhu cầu bình quân × Lead time + Tồn kho an toàn
    readonly avgDemand = ref<number | null>(null);
    readonly leadTime = ref<number | null>(null);
    readonly safetyStock = ref<number | null>(null);

    init(): void {
    }

    mount(): void {
        // TODO BE: gọi API lấy số liệu công nợ/tồn kho theo company/period + tham số (frp-003/b)
    }

    destroy(): void {
    }
}
