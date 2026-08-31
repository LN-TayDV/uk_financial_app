/**
 * CFO 102 — A: Cam kết Tín dụng — Covenant (SET-CFO-02)
 *
 * BA: .claude/legacy/agents/projects/financial-app/screens/fn-cfo-102/business-analysis.md
 * Phase 0 — chưa có BE/API `/settings/cfo/covenants` thật. Bảng covenant theo NH + khối "Ngưỡng
 * pháp lý tham chiếu" (readonly, KHÔNG phải covenant hợp đồng) + form "Thêm/sửa covenant" 1 card
 * (đúng `index.html` gốc — không phải grid CRUD nhiều dòng).
 *
 * SỐ LIỆU CANONICAL: ICRToiThieu/DSCRToiThieu PHẢI khớp `fn-cfo-002` khi màn đó build (BA §10) —
 * KHÔNG tự đổi số ở đây một mình. NguongPhapLyDE = 3,0 (VB-10 QĐ13/2018), luôn readonly.
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {getDialogService} from 'nts.uk.vue.web';
import {ref} from 'vue';

export interface Cfo102Covenant {
    id: string;
    tenNganHangVay: string;
    icrToiThieu: number;
    noTrenEBITDAToiDa: number;
    dscrToiThieu: number;
    nguongCanhBao: number;
    tyLeTonThatVoNo: number; // LGD %
}

const CFO102_A_REG = defineScreenRegistration({
    path: 'cfo/102/a',
    layout: {screenTitle: 'Cam kết Tín dụng (Covenant)'},
});

// Ngưỡng pháp lý tham chiếu — VB-10 QĐ13/2018, KHÔNG phải covenant hợp đồng, luôn readonly
export const NGUONG_PHAP_LY_DE = 3.0;

const MOCK_COVENANTS: Cfo102Covenant[] = [
    {
        id: 'cov-1',
        tenNganHangVay: 'Vietcombank',
        icrToiThieu: 3.0,
        noTrenEBITDAToiDa: 3.5,
        dscrToiThieu: 1.25,
        nguongCanhBao: 90,
        tyLeTonThatVoNo: 35,
    },
    {
        id: 'cov-2',
        tenNganHangVay: 'Techcombank',
        icrToiThieu: 2.5,
        noTrenEBITDAToiDa: 4.0,
        dscrToiThieu: 1.2,
        nguongCanhBao: 90,
        tyLeTonThatVoNo: 40,
    },
    {
        id: 'cov-3',
        tenNganHangVay: 'BIDV',
        icrToiThieu: 3.0,
        noTrenEBITDAToiDa: 3.5,
        dscrToiThieu: 1.3,
        nguongCanhBao: 85,
        tyLeTonThatVoNo: 35,
    },
];

const NGAN_HANG_OPTIONS = [
    {value: 'Vietcombank', text: 'Vietcombank'},
    {value: 'Techcombank', text: 'Techcombank'},
    {value: 'BIDV', text: 'BIDV'},
    {value: 'VietinBank', text: 'VietinBank'},
    {value: 'MB Bank', text: 'MB Bank'},
    {value: 'ACB', text: 'ACB'},
];

function emptyForm(): Cfo102Covenant {
    return {
        id: '',
        tenNganHangVay: '',
        icrToiThieu: 3.0,
        noTrenEBITDAToiDa: 3.5,
        dscrToiThieu: 1.25,
        nguongCanhBao: 90,
        tyLeTonThatVoNo: 35,
    };
}

@Bean(CFO102_A_REG)
export class Cfo102A extends ScreenModel {
    readonly covenants = ref<Cfo102Covenant[]>(MOCK_COVENANTS);
    readonly selectedId = ref<string | null>(null);
    readonly form = ref<Cfo102Covenant>(emptyForm());
    readonly isNew = ref(false);
    readonly errorMessage = ref<string | null>(null);

    readonly nganHangOptions = NGAN_HANG_OPTIONS;
    readonly nguongPhapLyDE = NGUONG_PHAP_LY_DE;

    init(): void {
    }

    mount(): void {
    }

    destroy(): void {
    }

    /** "Thêm covenant" — xoá trắng form cho hàng mới (BA §1.2) */
    addNew(): void {
        this.selectedId.value = null;
        this.isNew.value = true;
        this.form.value = emptyForm();
        this.errorMessage.value = null;
    }

    /** "Sửa" 1 hàng — nạp đúng giá trị hàng đó vào form (BA §1.2) */
    editCovenant(id: string): void {
        const item = this.covenants.value.find((c) => c.id === id);
        if (!item) return;
        this.selectedId.value = id;
        this.isNew.value = false;
        this.form.value = {...item};
        this.errorMessage.value = null;
    }

    cancelEdit(): void {
        this.selectedId.value = null;
        this.isNew.value = false;
        this.form.value = emptyForm();
        this.errorMessage.value = null;
    }

    /** SPEC §8.1: mỗi NH cho vay tối đa 1 bộ covenant active */
    async saveCovenant(): Promise<void> {
        const form = this.form.value;
        if (!form.tenNganHangVay || form.icrToiThieu === null || form.noTrenEBITDAToiDa === null || form.dscrToiThieu === null) {
            this.errorMessage.value = 'Vui lòng nhập đủ Ngân hàng, ICR tối thiểu, Nợ/EBITDA tối đa, DSCR tối thiểu.';
            return;
        }
        const duplicate = this.covenants.value.some(
            (c) => c.tenNganHangVay === form.tenNganHangVay && c.id !== this.selectedId.value,
        );
        if (duplicate) {
            this.errorMessage.value = 'Ngân hàng này đã có 1 bộ covenant active — mỗi NH chỉ 1 bộ.';
            return;
        }
        this.errorMessage.value = null;
        // TODO BE: gọi API PUT /settings/cfo/covenants thật thay vì lưu vào state cục bộ
        if (this.isNew.value) {
            this.covenants.value.push({...form, id: `cov-${Date.now()}`});
        } else if (this.selectedId.value) {
            const idx = this.covenants.value.findIndex((c) => c.id === this.selectedId.value);
            if (idx >= 0) this.covenants.value[idx] = {...form, id: this.selectedId.value};
        }
        await getDialogService().info({message: 'Đã lưu cam kết tín dụng.'});
        this.cancelEdit();
    }

    /** "Xóa" — modal xác nhận trước khi xoá (SPEC §7) */
    async deleteCovenant(id: string): Promise<void> {
        const ok = await getDialogService().confirm({message: 'Xóa cam kết tín dụng của ngân hàng này?'});
        if (!ok) return;
        this.covenants.value = this.covenants.value.filter((c) => c.id !== id);
        if (this.selectedId.value === id) this.cancelEdit();
    }
}
