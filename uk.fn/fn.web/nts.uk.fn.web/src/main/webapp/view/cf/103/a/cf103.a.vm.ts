/**
 * CF 103 — A: TCTD được cấp phép giao dịch phái sinh ngoại hối (SET-CF-03)
 *
 * SET: id = random PK; code = Mã TCTD (00001…). UI chỉ hiện code.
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

export type LoaiHinhPhaiSinh = 'Forward' | 'Swap' | 'Option';

export interface Cf103Counterparty {
    id: string;
    code: string;
    tenTCTD: string;
    loaiHinhDuocPhep: LoaiHinhPhaiSinh[];
    ghiChu: string;
}

const CF103_A_REG = defineScreenRegistration({
    path: 'cf/103/a',
    layout: {screenTitle: 'TCTD được cấp phép phái sinh FX'},
});

export const CF103_CODE_LABEL = 'Mã TCTD';
export const CF103_CODE_PAD = 5;

export const CF103_LOAI_HINH_OPTIONS: {value: LoaiHinhPhaiSinh; text: string}[] = [
    {value: 'Forward', text: 'Forward'},
    {value: 'Swap', text: 'Swap'},
    {value: 'Option', text: 'Option'},
];

const MOCK_COUNTERPARTIES: Cf103Counterparty[] = [
    {
        id: 'c3d4e5f6-a7b8-9012-cdef-103000000001',
        code: '00001',
        tenTCTD: 'Vietcombank',
        loaiHinhDuocPhep: ['Forward', 'Swap', 'Option'],
        ghiChu: 'Đối tác chính',
    },
    {
        id: 'c3d4e5f6-a7b8-9012-cdef-103000000002',
        code: '00002',
        tenTCTD: 'Techcombank',
        loaiHinhDuocPhep: ['Forward', 'Swap'],
        ghiChu: '',
    },
    {
        id: 'c3d4e5f6-a7b8-9012-cdef-103000000003',
        code: '00003',
        tenTCTD: 'BIDV',
        loaiHinhDuocPhep: ['Forward'],
        ghiChu: 'Chỉ giao dịch Forward ngắn hạn',
    },
];

function emptyForm(): Cf103Counterparty {
    return {id: '', code: '', tenTCTD: '', loaiHinhDuocPhep: [], ghiChu: ''};
}

@Bean(CF103_A_REG)
export class Cf103A extends ScreenModel {
    readonly codeLabel = CF103_CODE_LABEL;
    readonly counterparties = ref<Cf103Counterparty[]>(MOCK_COUNTERPARTIES);
    readonly nguonTyGiaTrungTam = ref('NHNN — tỷ giá trung tâm công bố hàng ngày');
    readonly bienDoGiaoDich = ref(5);
    private bienDoGiaoDichDaLuu = 5;

    readonly form = ref<Cf103Counterparty>(emptyForm());
    readonly isNew = ref(false);
    readonly errorMessage = ref<string | null>(null);
    readonly selectedId = ref<string | null>(null);

    readonly loaiHinhOptions = CF103_LOAI_HINH_OPTIONS;

    readonly canDelete = computed(() => !!this.selectedId.value && !this.isNew.value);
    readonly formOpen = computed(() => this.isNew.value || !!this.selectedId.value);
    readonly codeReadonly = computed(() => !this.isNew.value);

    readonly activeTab = ref<'tctd' | 'biendo'>('tctd');
    readonly viewModeOptions = [
        {value: 'tctd', text: 'TCTD'},
        {value: 'biendo', text: 'Biên độ tỷ giá'},
    ];

    init(): void {
    }

    mount(): void {
        this.ensureListSelection();
    }

    destroy(): void {
    }

    ensureListSelection(): void {
        const list = this.counterparties.value;
        if (list.length === 0) {
            this.selectedId.value = null;
            this.isNew.value = false;
            this.form.value = emptyForm();
            this.errorMessage.value = null;
            return;
        }
        if (this.isNew.value) return;
        const id = this.selectedId.value;
        const stillThere = id != null && list.some((c) => c.id === id);
        if (!stillThere) this.selectCounterparty(list[0].id);
    }

    addCounterparty(): void {
        this.selectedId.value = null;
        this.isNew.value = true;
        this.form.value = {
            ...emptyForm(),
            id: newEntityId(),
            code: nextBusinessCode(
                this.counterparties.value.map((c) => c.code),
                CF103_CODE_PAD,
            ),
        };
        this.errorMessage.value = null;
    }

    selectCounterparty(id: string): void {
        const item = this.counterparties.value.find((c) => c.id === id);
        if (!item) return;
        this.selectedId.value = id;
        this.isNew.value = false;
        this.form.value = {...item, loaiHinhDuocPhep: [...item.loaiHinhDuocPhep]};
        this.errorMessage.value = null;
    }

    cancelEdit(): void {
        this.errorMessage.value = null;
        this.isNew.value = false;
        this.ensureListSelection();
        if (this.selectedId.value) {
            const item = this.counterparties.value.find((c) => c.id === this.selectedId.value);
            if (item) {
                this.form.value = {...item, loaiHinhDuocPhep: [...item.loaiHinhDuocPhep]};
            }
        }
    }

    async saveCounterparty(): Promise<void> {
        const form = this.form.value;
        if (!form.code) {
            this.errorMessage.value = `Vui lòng có ${CF103_CODE_LABEL}.`;
            return;
        }
        if (!form.tenTCTD) {
            this.errorMessage.value = 'Vui lòng nhập tên TCTD.';
            return;
        }
        if (!form.loaiHinhDuocPhep || form.loaiHinhDuocPhep.length === 0) {
            this.errorMessage.value = 'Vui lòng chọn ít nhất 1 Loại hình được phép giao dịch.';
            return;
        }
        const selfId = this.isNew.value ? form.id : this.selectedId.value;
        if (this.counterparties.value.some((c) => c.code === form.code && c.id !== selfId)) {
            this.errorMessage.value = `${CF103_CODE_LABEL} đã tồn tại — không được trùng.`;
            return;
        }
        this.errorMessage.value = null;
        const id = this.isNew.value ? form.id || newEntityId() : this.selectedId.value!;
        const saved: Cf103Counterparty = {...form, id, loaiHinhDuocPhep: [...form.loaiHinhDuocPhep]};
        if (this.isNew.value) {
            this.counterparties.value.push(saved);
        } else {
            const idx = this.counterparties.value.findIndex((c) => c.id === id);
            if (idx >= 0) this.counterparties.value[idx] = saved;
        }
        this.selectedId.value = id;
        this.isNew.value = false;
        this.form.value = {...saved, loaiHinhDuocPhep: [...saved.loaiHinhDuocPhep]};
        await getDialogService().info({message: 'Đã lưu TCTD.'});
    }

    async deleteCounterparty(id: string): Promise<void> {
        const ok = await getDialogService().confirm({message: 'Xóa TCTD này khỏi danh sách được cấp phép?'});
        if (!ok) return;
        this.counterparties.value = this.counterparties.value.filter((c) => c.id !== id);
        this.isNew.value = false;
        this.selectedId.value = null;
        this.form.value = emptyForm();
        this.errorMessage.value = null;
        this.ensureListSelection();
    }

    async saveBienDo(): Promise<void> {
        this.bienDoGiaoDichDaLuu = this.bienDoGiaoDich.value;
        await getDialogService().info({message: `Đã lưu biên độ giao dịch: ±${this.bienDoGiaoDich.value}%.`});
    }

    cancelBienDo(): void {
        this.bienDoGiaoDich.value = this.bienDoGiaoDichDaLuu;
    }

    goToFxHedge(): void {
        navigateToScreenId('CF004_A');
    }
}
