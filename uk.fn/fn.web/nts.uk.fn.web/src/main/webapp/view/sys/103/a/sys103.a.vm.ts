/**
 * SYS 103 — A: Tài khoản ngân hàng — MERGE stub (SET-SYS-03)
 *
 * BA: .claude/legacy/agents/projects/financial-app/screens/fn-sys-103/business-analysis.md
 * Phase 0 — KHÔNG CRUD tài khoản (đã MERGE sang SET-CF-01/fn-cf-101). Màn này chỉ chọn 1 TK mặc
 * định hiển thị trên fn-cf-001 + link mở cấu hình chi tiết. Mock list riêng, độc lập với mock
 * của fn-cf-101 (KHÔNG chia sẻ state thật).
 */
import {Bean, defineScreenRegistration, navigateToScreenId, ScreenModel} from '@common/screen';
import {getDialogService} from 'nts.uk.vue.web';
import {ref} from 'vue';

export interface Sys103BankAccountOption {
    id: string;
    label: string;
}

const SYS103_A_REG = defineScreenRegistration({
    path: 'sys/103/a',
    layout: {screenTitle: 'Tài khoản ngân hàng'},
});

// TODO BE: nạp từ API GET /settings/cf/accounts khi có backend — hiện mock độc lập, không liên
// kết state thật với fn-cf-101
const MOCK_ACCOUNT_OPTIONS: Sys103BankAccountOption[] = [
    {id: 'acc-1', label: 'Vietcombank — 0071001234821'},
    {id: 'acc-2', label: 'Techcombank — 19021190001190'},
];

@Bean(SYS103_A_REG)
export class Sys103A extends ScreenModel {
    readonly accountOptions = ref<Sys103BankAccountOption[]>(MOCK_ACCOUNT_OPTIONS);
    readonly taiKhoanMacDinh = ref<string | null>(MOCK_ACCOUNT_OPTIONS[0]?.id ?? null);
    readonly errorMessage = ref<string | null>(null);

    private savedTaiKhoanMacDinh: string | null = MOCK_ACCOUNT_OPTIONS[0]?.id ?? null;

    init(): void {
    }

    mount(): void {
    }

    destroy(): void {
    }

    selectDefaultAccount(id: string): void {
        this.taiKhoanMacDinh.value = id;
    }

    /** OP-01: TK mặc định phải tồn tại trong danh sách mock (SPEC §8) */
    async saveBankDefault(): Promise<void> {
        const exists = this.accountOptions.value.some((a) => a.id === this.taiKhoanMacDinh.value);
        if (!this.taiKhoanMacDinh.value || !exists) {
            this.errorMessage.value = 'Vui lòng chọn tài khoản mặc định hợp lệ.';
            return;
        }
        this.errorMessage.value = null;
        // TODO BE: gọi API PUT /settings/sys/bank-default thật thay vì lưu vào snapshot cục bộ
        this.savedTaiKhoanMacDinh = this.taiKhoanMacDinh.value;
        await getDialogService().info({message: 'Đã lưu tài khoản mặc định.'});
    }

    cancelEdit(): void {
        this.taiKhoanMacDinh.value = this.savedTaiKhoanMacDinh;
        this.errorMessage.value = null;
    }

    /** OP-03: navigate route thật tới fn-cf-101 (đích đã fe-built) */
    openCf101(): void {
        navigateToScreenId('CF101_A');
    }
}
