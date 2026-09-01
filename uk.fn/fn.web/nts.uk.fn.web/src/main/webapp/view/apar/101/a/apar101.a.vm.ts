/**
 * APAR 101 — A: Hạn mức tín dụng & kỳ hạn (SET-APAR-01)
 *
 * BA: .claude/legacy/agents/projects/financial-app/screens/fn-apar-101/business-analysis.md
 * Phase 0 — chưa có BE (module `apar` mới, domain "new-logic"). Toàn bộ dữ liệu mock hard-code.
 *
 * SỐ LIỆU CANONICAL (BA §10, KHÔNG bịa lại): 9 đối tác (5 KH + 4 NCC) — tên khớp CHÍNH XÁC
 * `data004.a.vm.ts` (`AR_INVOICES`/`AP_INVOICES`). Hạn mức tín dụng 5 KH chọn để 3/5 KH vượt ngưỡng
 * cảnh báo 80% (Cty CP ABC = đúng ngưỡng, Cty CP Đại Nam/Cty TNHH Miền Đông vượt cao) — dùng ở
 * `apar001.a.vm.ts` (UAT-APAR01-02). %CK sớm 4 NCC (2%/1,5%/1%/0%) dùng ở `apar002.a.vm.ts`
 * (UAT-APAR02-03, tổng tiết kiệm 630 triệu ₫). `HanMucTinDung`/`SoNgayChoNo`/`ChietKhauThanhToanSom`
 * không có catalog #1–510 hay nguồn thật khác — Coder chọn số minh hoạ nhất quán 3 màn (giống cách
 * `cfo004.a.vm.ts` chọn baseline DSO/DPO khi SPEC không cho số cụ thể).
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {getDialogService} from 'nts.uk.vue.web';
import {computed, ref} from 'vue';

export type Apar101LoaiDoiTac = 'KH' | 'NCC';
export type Apar101Tab = 'hanMuc' | 'chuanAging';
export type Apar101BucketId = 'CURRENT' | 'PD1_30' | 'PD31_60' | 'PD61_90' | 'PD90P';

export interface Apar101Partner {
    id: string;
    doiTac: string;
    loaiDoiTac: Apar101LoaiDoiTac;
    hanMucTinDung: number;
    soNgayChoNo: number;
    chietKhauThanhToanSom: number; // %
    canhBaoDatPhanTram: number; // %
}

export interface Apar101AgingStandardRow {
    bucketId: Apar101BucketId;
    nhanVN: string;
    daysPastDue: string;
}

const APAR101_A_REG = defineScreenRegistration({
    path: 'apar/101/a',
    layout: {screenTitle: 'Hạn mức tín dụng & kỳ hạn'},
});

// TODO BE: nạp thật từ GET /settings/apar/credit-limits khi có backend
// Tên đối tác khớp CHÍNH XÁC data004.a.vm.ts (AR_INVOICES/AP_INVOICES) — không tự bịa tên khác.
const PARTNERS: Apar101Partner[] = [
    {
        id: 'kh-1',
        doiTac: 'Cty CP ABC',
        loaiDoiTac: 'KH',
        hanMucTinDung: 25_000_000_000,
        soNgayChoNo: 30,
        chietKhauThanhToanSom: 0,
        canhBaoDatPhanTram: 80
    },
    {
        id: 'kh-2',
        doiTac: 'Cty TNHH XYZ',
        loaiDoiTac: 'KH',
        hanMucTinDung: 30_000_000_000,
        soNgayChoNo: 30,
        chietKhauThanhToanSom: 0,
        canhBaoDatPhanTram: 80
    },
    {
        id: 'kh-3',
        doiTac: 'Cty CP Đại Nam',
        loaiDoiTac: 'KH',
        hanMucTinDung: 8_500_000_000,
        soNgayChoNo: 30,
        chietKhauThanhToanSom: 0,
        canhBaoDatPhanTram: 80
    },
    {
        id: 'kh-4',
        doiTac: 'Cty TNHH Miền Đông',
        loaiDoiTac: 'KH',
        hanMucTinDung: 6_000_000_000,
        soNgayChoNo: 30,
        chietKhauThanhToanSom: 0,
        canhBaoDatPhanTram: 80
    },
    {
        id: 'kh-5',
        doiTac: 'Cty CP Sao Mai',
        loaiDoiTac: 'KH',
        hanMucTinDung: 10_000_000_000,
        soNgayChoNo: 30,
        chietKhauThanhToanSom: 0,
        canhBaoDatPhanTram: 80
    },
    {
        id: 'ncc-1',
        doiTac: 'NCC Vật tư Miền Bắc',
        loaiDoiTac: 'NCC',
        hanMucTinDung: 40_000_000_000,
        soNgayChoNo: 30,
        chietKhauThanhToanSom: 2.0,
        canhBaoDatPhanTram: 80
    },
    {
        id: 'ncc-2',
        doiTac: 'NCC Thép Miền Trung',
        loaiDoiTac: 'NCC',
        hanMucTinDung: 30_000_000_000,
        soNgayChoNo: 30,
        chietKhauThanhToanSom: 1.5,
        canhBaoDatPhanTram: 80
    },
    {
        id: 'ncc-3',
        doiTac: 'NCC Bao bì ABC',
        loaiDoiTac: 'NCC',
        hanMucTinDung: 20_000_000_000,
        soNgayChoNo: 45,
        chietKhauThanhToanSom: 1.0,
        canhBaoDatPhanTram: 80
    },
    {
        id: 'ncc-4',
        doiTac: 'NCC Vận tải Miền Nam',
        loaiDoiTac: 'NCC',
        hanMucTinDung: 15_000_000_000,
        soNgayChoNo: 30,
        chietKhauThanhToanSom: 0,
        canhBaoDatPhanTram: 80
    },
];

// Đối tác gợi ý cho <datalist> — khớp CHÍNH XÁC tên trong data004.a.vm.ts (BA §2.2, SPEC §12 mục 5)
const KH_OPTIONS = ['Cty CP ABC', 'Cty TNHH XYZ', 'Cty CP Đại Nam', 'Cty TNHH Miền Đông', 'Cty CP Sao Mai'];
const NCC_OPTIONS = ['NCC Vật tư Miền Bắc', 'NCC Thép Miền Trung', 'NCC Bao bì ABC', 'NCC Vận tải Miền Nam'];

// Chuẩn aging cố định (SSOT G3) — copy y hệt apar001/apar002 §5.1 SPEC, readonly, không cho sửa cutoffs
const AGING_STANDARD: Apar101AgingStandardRow[] = [
    {bucketId: 'CURRENT', nhanVN: 'Trong hạn', daysPastDue: '≤ 0'},
    {bucketId: 'PD1_30', nhanVN: 'Quá hạn 1–30 ngày', daysPastDue: '1–30'},
    {bucketId: 'PD31_60', nhanVN: 'Quá hạn 31–60 ngày', daysPastDue: '31–60'},
    {bucketId: 'PD61_90', nhanVN: 'Quá hạn 61–90 ngày', daysPastDue: '61–90'},
    {bucketId: 'PD90P', nhanVN: 'Quá hạn >90 ngày', daysPastDue: '> 90'},
];

function emptyForm(): Apar101Partner {
    return {
        id: '',
        doiTac: '',
        loaiDoiTac: 'KH',
        hanMucTinDung: 0,
        soNgayChoNo: 30,
        chietKhauThanhToanSom: 0,
        canhBaoDatPhanTram: 80,
    };
}

@Bean(APAR101_A_REG)
export class Apar101A extends ScreenModel {
    readonly activeTab = ref<Apar101Tab>('hanMuc');
    readonly tabs = [
        {id: 'hanMuc', title: 'Hạn mức đối tác'},
        {id: 'chuanAging', title: 'Chuẩn aging (readonly)'},
    ] as const;
    readonly partners = ref<Apar101Partner[]>(PARTNERS);
    readonly agingStandard = AGING_STANDARD;
    readonly khOptions = KH_OPTIONS;
    readonly nccOptions = NCC_OPTIONS;

    readonly selectedId = ref<string | null>(null);
    readonly form = ref<Apar101Partner>(emptyForm());
    readonly isNew = ref(false);
    readonly errorMessage = ref<string | null>(null);

    /** Grid dùng chuỗi hạn mức đã format sẵn — không format số trong View */
    readonly partnersForGrid = computed(() =>
        this.partners.value.map((p) => ({...p, hanMucTinDungFmt: p.hanMucTinDung.toLocaleString('vi-VN')})),
    );

    /** Đối tác gợi ý cho <datalist> theo loại đang chọn trong form (KH/NCC) */
    readonly partnerOptionsForForm = computed(() => (this.form.value.loaiDoiTac === 'KH' ? this.khOptions : this.nccOptions));

    init(): void {
    }

    mount(): void {
    }

    destroy(): void {
    }

    setTab(tab: Apar101Tab): void {
        this.activeTab.value = tab;
    }

    addNew(): void {
        this.selectedId.value = null;
        this.isNew.value = true;
        this.form.value = emptyForm();
        this.errorMessage.value = null;
    }

    editPartner(id: string): void {
        const partner = this.partners.value.find((p) => p.id === id);
        if (!partner) return;
        this.selectedId.value = id;
        this.isNew.value = false;
        this.form.value = {...partner};
        this.errorMessage.value = null;
    }

    cancelEdit(): void {
        this.selectedId.value = null;
        this.isNew.value = false;
        this.form.value = emptyForm();
        this.errorMessage.value = null;
    }

    /** OP-05: validate SPEC §8 (HanMuc>0, CanhBao 1–100%, đối tác unique per loại) trước khi Lưu */
    async savePartner(): Promise<void> {
        const form = this.form.value;
        if (!form.doiTac.trim()) {
            this.errorMessage.value = 'Vui lòng chọn đối tác.';
            return;
        }
        if (form.hanMucTinDung <= 0) {
            this.errorMessage.value = 'Hạn mức tín dụng phải lớn hơn 0.';
            return;
        }
        if (form.canhBaoDatPhanTram < 1 || form.canhBaoDatPhanTram > 100) {
            this.errorMessage.value = '% cảnh báo phải trong khoảng 1–100%.';
            return;
        }
        const duplicate = this.partners.value.some(
            (p) => p.doiTac === form.doiTac && p.loaiDoiTac === form.loaiDoiTac && p.id !== this.selectedId.value,
        );
        if (duplicate) {
            this.errorMessage.value = 'Đối tác đã tồn tại trong cùng loại KH/NCC — không được trùng.';
            return;
        }
        this.errorMessage.value = null;
        if (this.isNew.value) {
            const id = `partner-${Date.now()}`;
            this.partners.value.push({...form, id});
        } else if (this.selectedId.value) {
            const idx = this.partners.value.findIndex((p) => p.id === this.selectedId.value);
            if (idx >= 0) this.partners.value[idx] = {...form, id: this.selectedId.value};
        }
        await getDialogService().info({message: 'Đã lưu cấu hình hạn mức đối tác.'});
        this.cancelEdit();
    }

    /** SPEC §7 "Import master" — P1, chưa có bulk import thật */
    async importMaster(): Promise<void> {
        // TODO BE: thay bằng import file/API thật khi có backend (P1, SPEC §12 mục 1)
        await getDialogService().info({message: 'Import master từ ERP — P1, chưa triển khai (chỉ ghi chú, không có bulk import thật ở Phase 0 này).'});
    }
}
