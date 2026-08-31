/**
 * SYS 102 — A: Thuế suất mô hình (SET-SYS-02)
 *
 * BA: .claude/legacy/agents/projects/financial-app/screens/fn-sys-102/business-analysis.md
 * Phase 0 — chưa có BE/API `/settings/sys/tax-model` thật. Bảng lộ trình thuế TNDN: 2 năm quá
 * khứ readonly, năm hiện tại + 2 năm tới sửa được. KHÔNG implement feed thật tới SET-CFO-01
 * (module CFO chưa bootstrap) — chỉ mock UI độc lập.
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {getDialogService} from 'nts.uk.vue.web';
import {ref} from 'vue';

export interface Sys102TaxYearRow {
    year: number;
    thueSuatTNDN: number;
    readonly: boolean;
}

const SYS102_A_REG = defineScreenRegistration({
    path: 'sys/102/a',
    layout: {screenTitle: 'Thuế suất mô hình'},
});

// Neo theo năm hiện tại của hệ thống — 2 năm quá khứ readonly, năm hiện tại + 2 năm tới editable
const CURRENT_YEAR = new Date().getFullYear();

function buildDefaultTaxTable(): Sys102TaxYearRow[] {
    const years = [CURRENT_YEAR - 2, CURRENT_YEAR - 1, CURRENT_YEAR, CURRENT_YEAR + 1, CURRENT_YEAR + 2];
    return years.map((year) => ({
        year,
        thueSuatTNDN: 20, // SPEC §10 — mặc định 20% mọi năm nếu chưa lưu
        readonly: year < CURRENT_YEAR,
    }));
}

@Bean(SYS102_A_REG)
export class Sys102A extends ScreenModel {
    // TODO BE: nạp từ API GET /settings/sys/tax-model khi có backend — hiện mock cố định 20%
    readonly taxTable = ref<Sys102TaxYearRow[]>(buildDefaultTaxTable());
    readonly phuongPhapVAT = ref('KHAU_TRU');
    readonly kyKeKhaiVAT = ref('QUY');
    readonly errorMessage = ref<string | null>(null);

    private savedTaxTable: Sys102TaxYearRow[] = buildDefaultTaxTable();
    private savedPhuongPhapVAT = 'KHAU_TRU';
    private savedKyKeKhaiVAT = 'QUY';

    readonly phuongPhapVATOptions = [
        {value: 'KHAU_TRU', text: 'Khấu trừ'},
        {value: 'TRUC_TIEP', text: 'Trực tiếp'},
    ];

    readonly kyKeKhaiVATOptions = [
        {value: 'THANG', text: 'Theo tháng'},
        {value: 'QUY', text: 'Theo quý'},
    ];

    init(): void {
    }

    mount(): void {
    }

    destroy(): void {
    }

    /** OP-02: chỉ cho sửa năm không-readonly (năm hiện tại + 2 năm tới) */
    updateTaxRate(year: number, value: number): void {
        const row = this.taxTable.value.find((r) => r.year === year);
        if (!row || row.readonly) return;
        row.thueSuatTNDN = value;
    }

    /** OP-01: validate % trong khoảng 0–50 trước khi Lưu (SPEC §8) */
    async saveTaxModel(): Promise<void> {
        const invalid = this.taxTable.value.some(
            (r) => !r.readonly && (r.thueSuatTNDN < 0 || r.thueSuatTNDN > 50),
        );
        if (invalid) {
            this.errorMessage.value = 'Thuế suất TNDN phải trong khoảng 0–50%.';
            return;
        }
        this.errorMessage.value = null;
        // TODO BE: gọi API PUT /settings/sys/tax-model thật thay vì lưu vào snapshot cục bộ
        this.savedTaxTable = this.taxTable.value.map((r) => ({...r}));
        this.savedPhuongPhapVAT = this.phuongPhapVAT.value;
        this.savedKyKeKhaiVAT = this.kyKeKhaiVAT.value;
        await getDialogService().info({message: 'Đã lưu thuế suất mô hình.'});
    }

    cancelEdit(): void {
        this.taxTable.value = this.savedTaxTable.map((r) => ({...r}));
        this.phuongPhapVAT.value = this.savedPhuongPhapVAT;
        this.kyKeKhaiVAT.value = this.savedKyKeKhaiVAT;
        this.errorMessage.value = null;
    }
}
