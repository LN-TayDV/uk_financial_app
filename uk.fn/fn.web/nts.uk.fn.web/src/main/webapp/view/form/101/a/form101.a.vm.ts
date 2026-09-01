/**
 * FORM 101 — A: Quản lý Biến số Hệ thống (SET-FORM-01)
 *
 * BA: .claude/legacy/agents/projects/financial-app/screens/fn-form-101/business-analysis.md
 * Phase 0 — chưa có BE (module `form` mới, domain "new-logic"). Toàn bộ dữ liệu mock hard-code.
 * Danh mục biến chuẩn map trực tiếp field phẳng BCTC của `view/data/002/a/data002.a.vm.ts`
 * (PERIOD_VALUES['2026-Q2']) — không tự bịa mã chỉ tiêu khác. Dùng bởi FORM-01 (Tính thử),
 * FORM-02 (Soạn thảo) và FORM-02-Setting (Kiểm thử).
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {getDialogService} from 'nts.uk.vue.web';
import {ref} from 'vue';

export type Form101KieuDuLieu = 'Tiền' | '%' | 'Số' | 'Ngày';
export type Form101NguonDuLieu = 'BCTC' | 'Nhập tay' | 'API';

export interface Form101Variable {
    maBien: string;
    tenBien: string;
    kieuDuLieu: Form101KieuDuLieu;
    nguonDuLieu: Form101NguonDuLieu;
    duongDanBCTC: string;
    moTa: string;
    /** Mã công thức (SPEC §5 MAIN-FORM-01) đang dùng biến này — chặn xoá nếu còn công thức Hoạt động */
    dungBoiCongThuc: number[];
}

const FORM101_A_REG = defineScreenRegistration({
    path: 'form/101/a',
    layout: {screenTitle: 'Quản lý Biến số Hệ thống'},
});

// TODO BE: nạp thật từ GET /settings/form/variables khi có backend
// Nguồn số liệu: view/data/002/a/data002.a.vm.ts FLAT_META + PERIOD_VALUES['2026-Q2']
function buildDefaultVariables(): Form101Variable[] {
    return [
        {
            maBien: '{DoanhThu}',
            tenBien: 'Doanh thu thuần',
            kieuDuLieu: 'Tiền',
            nguonDuLieu: 'BCTC',
            duongDanBCTC: 'DATA-02 · col_DT (DT)',
            moTa: 'Doanh thu thuần kỳ báo cáo — B02',
            dungBoiCongThuc: [17, 19, 22, 25, 30]
        },
        {
            maBien: '{LNST}',
            tenBien: 'Lợi nhuận sau thuế',
            kieuDuLieu: 'Tiền',
            nguonDuLieu: 'BCTC',
            duongDanBCTC: 'DATA-02 · col_LNST (LNST)',
            moTa: 'Lợi nhuận sau thuế kỳ báo cáo — B02',
            dungBoiCongThuc: [22, 23, 24, 30]
        },
        {
            maBien: '{EBIT}',
            tenBien: 'EBIT',
            kieuDuLieu: 'Tiền',
            nguonDuLieu: 'BCTC',
            duongDanBCTC: 'DATA-02 · col_EBIT (EBIT)',
            moTa: 'Lợi nhuận trước thuế và lãi vay — B02',
            dungBoiCongThuc: [25, 186, 187]
        },
        {
            maBien: '{TS}',
            tenBien: 'Tổng tài sản',
            kieuDuLieu: 'Tiền',
            nguonDuLieu: 'BCTC',
            duongDanBCTC: 'DATA-02 · col_TS (TS)',
            moTa: 'Tổng tài sản — B01',
            dungBoiCongThuc: [23, 30]
        },
        {
            maBien: '{VCSH}',
            tenBien: 'Vốn chủ sở hữu',
            kieuDuLieu: 'Tiền',
            nguonDuLieu: 'BCTC',
            duongDanBCTC: 'DATA-02 · col_VCSH (VCSH)',
            moTa: 'Vốn chủ sở hữu — B01',
            dungBoiCongThuc: [24, 30]
        },
        {
            maBien: '{CA}',
            tenBien: 'Tài sản ngắn hạn',
            kieuDuLieu: 'Tiền',
            nguonDuLieu: 'BCTC',
            duongDanBCTC: 'DATA-02 · col_TS_NHANH (TS_NHANH)',
            moTa: 'Tài sản ngắn hạn — B01',
            dungBoiCongThuc: [1, 2, 11, 12]
        },
        {
            maBien: '{CL}',
            tenBien: 'Nợ ngắn hạn',
            kieuDuLieu: 'Tiền',
            nguonDuLieu: 'BCTC',
            duongDanBCTC: 'DATA-02 · col_NO_NHANH (NO_NHANH)',
            moTa: 'Nợ ngắn hạn — B01',
            dungBoiCongThuc: [1, 2, 11, 12, 13]
        },
        {
            maBien: '{AR}',
            tenBien: 'Phải thu khách hàng',
            kieuDuLieu: 'Tiền',
            nguonDuLieu: 'BCTC',
            duongDanBCTC: 'DATA-02 · col_AR (AR)',
            moTa: 'Phải thu khách hàng — B01',
            dungBoiCongThuc: [12, 17]
        },
        {
            maBien: '{AP}',
            tenBien: 'Phải trả người bán',
            kieuDuLieu: 'Tiền',
            nguonDuLieu: 'BCTC',
            duongDanBCTC: 'DATA-02 · col_AP (AP)',
            moTa: 'Phải trả người bán — B01',
            dungBoiCongThuc: [19]
        },
        {
            maBien: '{Tien}',
            tenBien: 'Tiền & tương đương tiền',
            kieuDuLieu: 'Tiền',
            nguonDuLieu: 'BCTC',
            duongDanBCTC: 'DATA-02 · col_TIEN (TIEN)',
            moTa: 'Tiền & tương đương tiền — B01',
            dungBoiCongThuc: [12, 13]
        },
        {
            maBien: '{WC}',
            tenBien: 'Vốn lưu động ròng',
            kieuDuLieu: 'Tiền',
            nguonDuLieu: 'BCTC',
            duongDanBCTC: 'DATA-02 · col_WC (WC)',
            moTa: 'Vốn lưu động ròng (đối chiếu #1 NWC) — B01',
            dungBoiCongThuc: [1, 2]
        },
        {
            maBien: '{OCF}',
            tenBien: 'LCTT hoạt động kinh doanh',
            kieuDuLieu: 'Tiền',
            nguonDuLieu: 'BCTC',
            duongDanBCTC: 'DATA-02 · col_B03_OCF (B03_OCF)',
            moTa: 'Lưu chuyển tiền thuần HĐKD — B03',
            dungBoiCongThuc: [4]
        },
        {
            maBien: '{FCF}',
            tenBien: 'Dòng tiền tự do',
            kieuDuLieu: 'Tiền',
            nguonDuLieu: 'BCTC',
            duongDanBCTC: 'DATA-02 · col_B03_FCF (B03_FCF)',
            moTa: 'Dòng tiền tự do — B03',
            dungBoiCongThuc: [10]
        },
        {
            maBien: '{ThueSuatTNDN}',
            tenBien: 'Thuế suất TNDN',
            kieuDuLieu: '%',
            nguonDuLieu: 'API',
            duongDanBCTC: 'SET-SYS-02 · thueSuatTNDN',
            moTa: 'Thuế suất TNDN mô hình — nạp từ fn-sys-102 (mặc định 20%)',
            dungBoiCongThuc: [186, 187]
        },
    ];
}

function emptyForm(): Form101Variable {
    return {
        maBien: '',
        tenBien: '',
        kieuDuLieu: 'Tiền',
        nguonDuLieu: 'BCTC',
        duongDanBCTC: '',
        moTa: '',
        dungBoiCongThuc: [],
    };
}

@Bean(FORM101_A_REG)
export class Form101A extends ScreenModel {
    readonly variables = ref<Form101Variable[]>(buildDefaultVariables());
    readonly selectedMaBien = ref<string | null>(null);
    readonly form = ref<Form101Variable>(emptyForm());
    readonly isNew = ref(false);
    readonly errorMessage = ref<string | null>(null);

    init(): void {
    }

    mount(): void {
    }

    destroy(): void {
    }

    addNew(): void {
        this.selectedMaBien.value = null;
        this.isNew.value = true;
        this.form.value = emptyForm();
        this.errorMessage.value = null;
    }

    editVariable(maBien: string): void {
        const found = this.variables.value.find((v) => v.maBien === maBien);
        if (!found) return;
        this.selectedMaBien.value = maBien;
        this.isNew.value = false;
        this.form.value = {...found, dungBoiCongThuc: [...found.dungBoiCongThuc]};
        this.errorMessage.value = null;
    }

    cancelEdit(): void {
        this.selectedMaBien.value = null;
        this.isNew.value = false;
        this.form.value = emptyForm();
        this.errorMessage.value = null;
    }

    /** SPEC §8 rule 1/2: format {Name} unique, nguồn BCTC bắt buộc DuongDanBCTC */
    async saveVariable(): Promise<void> {
        const form = this.form.value;
        if (!form.maBien || !form.tenBien || !form.kieuDuLieu || !form.nguonDuLieu) {
            this.errorMessage.value = 'Vui lòng nhập đủ Mã biến, Tên hiển thị, Kiểu và Nguồn.';
            return;
        }
        if (!/^\{[A-Za-z0-9_]+\}$/.test(form.maBien)) {
            this.errorMessage.value = 'Mã biến phải đúng định dạng {Ten} — ví dụ {DoanhThu}.';
            return;
        }
        if (form.nguonDuLieu === 'BCTC' && !form.duongDanBCTC) {
            this.errorMessage.value = 'Nguồn BCTC bắt buộc phải điền Chỉ tiêu BCTC (vd DATA-02 · DT).';
            return;
        }
        const duplicate = this.variables.value.some(
            (v) => v.maBien === form.maBien && v.maBien !== this.selectedMaBien.value,
        );
        if (duplicate) {
            this.errorMessage.value = 'Mã biến đã tồn tại — không được trùng.';
            return;
        }
        this.errorMessage.value = null;
        if (this.isNew.value) {
            this.variables.value.push({...form});
        } else if (this.selectedMaBien.value) {
            const idx = this.variables.value.findIndex((v) => v.maBien === this.selectedMaBien.value);
            if (idx >= 0) this.variables.value[idx] = {...form};
        }
        await getDialogService().info({message: 'Đã lưu biến số.'});
        this.cancelEdit();
    }

    /** SPEC §8 rule 3: không xóa biến đang dùng công thức Hoạt động */
    async deleteVariable(maBien: string): Promise<void> {
        const found = this.variables.value.find((v) => v.maBien === maBien);
        if (!found) return;
        if (found.dungBoiCongThuc.length > 0) {
            this.errorMessage.value = `Biến đang được công thức #${found.dungBoiCongThuc.join(', #')} sử dụng.`;
            return;
        }
        const ok = await getDialogService().confirm({message: `Xóa biến ${maBien}?`});
        if (!ok) return;
        this.variables.value = this.variables.value.filter((v) => v.maBien !== maBien);
        if (this.selectedMaBien.value === maBien) this.cancelEdit();
    }
}
