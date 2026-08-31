/**
 * FRP 002 — B: Setting — Tham số tiền mặt (Miller-Orr)
 * API `ctx/ffr/cashflow/setting` — lưu thật (không phải fake data), dùng chung repository
 * với tab "Số dư tiền mặt tối ưu" ở frp002/a.
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {useAjax} from 'nts.uk.vue.web';
import {ref} from 'vue';

const FRP002_B_REG = defineScreenRegistration({
    path: 'frp/002/b',
    layout: {screenTitle: 'Setting: Tham số tiền mặt'},
});

interface CashFlowSettingDto {
    transactionCost: number | null;
    cashFlowVariance: number | null;
    opportunityCost: number | null;
    lowerLimit: number | null;
    configured: boolean;
}

@Bean(FRP002_B_REG)
export class Frp002B extends ScreenModel {
    readonly transactionCost = ref<number | null>(null);
    readonly dailyCashFlowVariance = ref<number | null>(null);
    readonly opportunityCost = ref<number | null>(null);
    readonly minCashBalance = ref<number | null>(null);
    readonly dataSource = ref('frp-001-c');

    private readonly settingAjax = useAjax<CashFlowSettingDto>();

    init(): void {
    }

    mount(): void {
        void this.load();
    }

    destroy(): void {
    }

    async load(): Promise<void> {
        const dto = await this.settingAjax.execute('ctx/ffr/cashflow/setting');
        this.transactionCost.value = dto.transactionCost;
        this.dailyCashFlowVariance.value = dto.cashFlowVariance;
        this.opportunityCost.value = dto.opportunityCost;
        this.minCashBalance.value = dto.lowerLimit;
    }

    async save(): Promise<void> {
        await this.settingAjax.execute('ctx/ffr/cashflow/setting/save', {
            transactionCost: this.transactionCost.value,
            cashFlowVariance: this.dailyCashFlowVariance.value,
            opportunityCost: this.opportunityCost.value,
            lowerLimit: this.minCashBalance.value,
        });
    }
}
