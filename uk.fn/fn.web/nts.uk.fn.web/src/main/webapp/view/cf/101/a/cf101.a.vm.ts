/**
 * CF 101 — A: Cấu hình Nguồn dữ liệu Dòng tiền (SET-CF-01)
 *
 * BA: .claude/legacy/agents/projects/financial-app/screens/fn-cf-101/business-analysis.md
 * Phase 0 — chưa có BE/API Open Banking thật. CRUD trên mock list local.
 * SET domain code: `code` (Mã tài khoản nguồn) zero-pad 5 — UI ưu tiên code; `id` nội bộ.
 * Layout: horizontal master-detail (pane B edit; không modal edit).
 */
import {
    Bean,
    defineScreenRegistration,
    navigateToScreenId,
    newEntityId,
    nextBusinessCode,
    ScreenModel,
} from '@common/screen';
import {getDialogService} from 'nts.uk.vue.web';
import {computed, ref} from 'vue';

export interface Cf101Account {
    /** PK kỹ thuật — random; không hiển thị làm mã */
    id: string;
    /** Mã tài khoản nguồn — UI (00001…) */
    code: string;
    tenNganHang: string;
    soTaiKhoan: string;
    tenChuTK: string;
    maAPI: string;
    taiKhoanKeToan: string;
    trangThaiKetNoi: 'Hoạt động' | 'Lỗi';
    lanDongBoCuoi: string;
}

const CF101_A_REG = defineScreenRegistration({
    path: 'cf/101/a',
    layout: {screenTitle: 'Cấu hình Nguồn dữ liệu Dòng tiền'},
});

/** Nhãn domain — không dùng 「Mã」chung */
export const CF101_CODE_LABEL = 'Mã tài khoản nguồn';
export const CF101_CODE_PAD = 5;

// TODO BE: tên DN thật lấy từ SET-SYS-01 khi có API — hiện mock cố định
const TEN_DOANH_NGHIEP = 'Công ty TNHH Demo ABC';

const MOCK_ACCOUNTS: Cf101Account[] = [
    {
        id: '8f3c2a1b-4d5e-6f70-8192-a3b4c5d6e701',
        code: '00001',
        tenNganHang: 'Vietcombank',
        soTaiKhoan: '0071001234821',
        tenChuTK: TEN_DOANH_NGHIEP,
        maAPI: '••••••••••••',
        taiKhoanKeToan: '1121',
        trangThaiKetNoi: 'Hoạt động',
        lanDongBoCuoi: '28/06/2026 07:05',
    },
    {
        id: '8f3c2a1b-4d5e-6f70-8192-a3b4c5d6e702',
        code: '00002',
        tenNganHang: 'Techcombank',
        soTaiKhoan: '19021190001190',
        tenChuTK: TEN_DOANH_NGHIEP,
        maAPI: '••••••••••••',
        taiKhoanKeToan: '1121',
        trangThaiKetNoi: 'Hoạt động',
        lanDongBoCuoi: '28/06/2026 07:05',
    },
];

function emptyForm(): Cf101Account {
    return {
        id: '',
        code: '',
        tenNganHang: '',
        soTaiKhoan: '',
        tenChuTK: TEN_DOANH_NGHIEP,
        maAPI: '',
        taiKhoanKeToan: '1111',
        trangThaiKetNoi: 'Lỗi',
        lanDongBoCuoi: '—',
    };
}

@Bean(CF101_A_REG)
export class Cf101A extends ScreenModel {
    readonly codeLabel = CF101_CODE_LABEL;
    readonly accounts = ref<Cf101Account[]>(MOCK_ACCOUNTS);
    readonly selectedId = ref<string | null>(null);
    readonly form = ref<Cf101Account>(emptyForm());
    readonly isNew = ref(false);
    readonly testingConnection = ref(false);
    readonly errorMessage = ref<string | null>(null);

    /** #actions Xóa — enable khi có dòng chọn (không phải nháp Thêm) */
    readonly canDelete = computed(() => !!this.selectedId.value && !this.isNew.value);
    /** #actions Lưu/Hủy form MD */
    readonly formOpen = computed(() => this.isNew.value || !!this.selectedId.value);
    /** Sau lưu: code readonly */
    readonly codeReadonly = computed(() => !this.isNew.value);

    init(): void {
    }

    mount(): void {
        this.ensureListSelection();
    }

    destroy(): void {
    }

    ensureListSelection(): void {
        const list = this.accounts.value;
        if (list.length === 0) {
            this.selectedId.value = null;
            this.isNew.value = false;
            this.form.value = emptyForm();
            this.errorMessage.value = null;
            return;
        }
        if (this.isNew.value) return;
        const id = this.selectedId.value;
        const stillThere = id != null && list.some((a) => a.id === id);
        if (!stillThere) this.selectAccount(list[0].id);
    }

    addNew(): void {
        this.selectedId.value = null;
        this.isNew.value = true;
        this.form.value = {
            ...emptyForm(),
            id: newEntityId(),
            code: nextBusinessCode(
                this.accounts.value.map((a) => a.code),
                CF101_CODE_PAD,
            ),
        };
        this.errorMessage.value = null;
    }

    selectAccount(id: string): void {
        const account = this.accounts.value.find((a) => a.id === id);
        if (!account) return;
        this.selectedId.value = id;
        this.isNew.value = false;
        this.form.value = {...account};
        this.errorMessage.value = null;
    }

    /** @deprecated use selectAccount */
    editAccount(id: string): void {
        this.selectAccount(id);
    }

    cancelEdit(): void {
        this.errorMessage.value = null;
        this.isNew.value = false;
        this.ensureListSelection();
        if (this.selectedId.value) {
            const account = this.accounts.value.find((a) => a.id === this.selectedId.value);
            if (account) this.form.value = {...account};
        }
    }

    async testConnection(): Promise<void> {
        // TODO BE: gọi API kiểm tra kết nối Open Banking thật khi có backend
        this.testingConnection.value = true;
        this.errorMessage.value = null;
        await new Promise((resolve) => setTimeout(resolve, 600));
        this.testingConnection.value = false;
        if (!this.form.value.soTaiKhoan) {
            this.errorMessage.value = 'Kết nối thất bại: chưa nhập số tài khoản.';
            return;
        }
        this.form.value.trangThaiKetNoi = 'Hoạt động';
        this.form.value.lanDongBoCuoi = new Date().toLocaleString('vi-VN');
        await getDialogService().info({message: 'Kết nối thành công (mô phỏng).'});
    }

    async saveAccount(): Promise<void> {
        const form = this.form.value;
        if (!form.code) {
            this.errorMessage.value = `Vui lòng có ${CF101_CODE_LABEL}.`;
            return;
        }
        if (!form.tenNganHang || !form.soTaiKhoan || !form.tenChuTK || !form.maAPI || !form.taiKhoanKeToan) {
            this.errorMessage.value = 'Vui lòng nhập đủ Ngân hàng, Số tài khoản, Tên chủ TK, Mã API và TK kế toán.';
            return;
        }
        const selfId = this.isNew.value ? form.id : this.selectedId.value;
        const duplicateCode = this.accounts.value.some((a) => a.code === form.code && a.id !== selfId);
        if (duplicateCode) {
            this.errorMessage.value = `${CF101_CODE_LABEL} đã tồn tại — không được trùng.`;
            return;
        }
        const duplicate = this.accounts.value.some(
            (a) => a.soTaiKhoan === form.soTaiKhoan && a.id !== selfId,
        );
        if (duplicate) {
            this.errorMessage.value = 'Số tài khoản đã tồn tại — không được trùng.';
            return;
        }
        this.errorMessage.value = null;
        const id = this.isNew.value ? form.id || newEntityId() : this.selectedId.value!;
        const saved: Cf101Account = {...form, id};
        if (this.isNew.value) {
            this.accounts.value.push(saved);
        } else {
            const idx = this.accounts.value.findIndex((a) => a.id === id);
            if (idx >= 0) this.accounts.value[idx] = saved;
        }
        this.selectedId.value = id;
        this.isNew.value = false;
        this.form.value = {...saved};
        await getDialogService().info({message: 'Đã lưu cấu hình tài khoản.'});
    }

    async deleteAccount(id: string): Promise<void> {
        const ok = await getDialogService().confirm({message: 'Xóa liên kết tài khoản này?'});
        if (!ok) return;
        this.accounts.value = this.accounts.value.filter((a) => a.id !== id);
        this.isNew.value = false;
        this.selectedId.value = null;
        this.form.value = emptyForm();
        this.errorMessage.value = null;
        this.ensureListSelection();
    }

    goToCashPosition(): void {
        navigateToScreenId('CF001_A');
    }
}
