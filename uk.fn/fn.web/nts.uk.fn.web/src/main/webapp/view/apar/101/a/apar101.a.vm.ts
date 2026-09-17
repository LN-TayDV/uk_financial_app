/**
 * APAR 101 — A: Hạn mức tín dụng & kỳ hạn (SET-APAR-01)
 *
 * BA: .claude/legacy/agents/projects/financial-app/screens/fn-apar-101/business-analysis.md
 *
 * T-025 (docs/research/system_audit/T024_GLOBAL_DATA_CONNECTIVITY_AUDIT.md §6): các dòng KH
 * (khách hàng) nay đọc/ghi Customer THẬT qua func.ws.customer (T-025 CustomerStore) — không còn
 * mảng PARTNERS hard-code cho KH. `apar001.a.vm.ts`'s CREDIT_LIMITS lookup (T-022/T-023's permanent
 * mock limitation) nay có thể đọc từ store này thay vì hard-code riêng.
 *
 * Các dòng NCC (nhà cung cấp) KHÔNG wire (cùng lý do T-022 không wire APAR002A/DATA004A's AP tab —
 * không có Payable/Supplier entity thật nào trong hệ thống). NCC vẫn dùng PARTNERS_NCC_MOCK, nguyên
 * trạng — %CK sớm 4 NCC vẫn dùng ở `apar002.a.vm.ts` (UAT-APAR02-03) không đổi.
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {getDialogService} from 'nts.uk.vue.web';
import {computed, reactive, ref} from 'vue';
import {customerApi, formatCustomerError, type Customer} from '../../customer-api';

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

// T-025: NCC (Phải trả) vẫn KHÔNG có entity thật — giữ nguyên mock, chỉ đổi tên hằng số
// (PARTNERS → PARTNERS_NCC_MOCK) để phản ánh đúng phạm vi còn lại sau khi KH đã chuyển sang real.
const PARTNERS_NCC_MOCK: Apar101Partner[] = [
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

// Đối tác gợi ý cho <datalist> khi thêm NCC mới — NCC vẫn mock nên vẫn cần list gợi ý cố định.
const NCC_OPTIONS = ['NCC Vật tư Miền Bắc', 'NCC Thép Miền Trung', 'NCC Bao bì ABC', 'NCC Vận tải Miền Nam'];

function customerToPartner(c: Customer): Apar101Partner {
    return {
        id: c.id,
        doiTac: c.name,
        loaiDoiTac: 'KH',
        hanMucTinDung: c.creditLimit,
        soNgayChoNo: c.paymentTermDays,
        chietKhauThanhToanSom: c.earlyPaymentDiscountPercent,
        canhBaoDatPhanTram: c.alertThresholdPercent,
    };
}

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
    /** T-025 — khách hàng thật, nạp từ customerApi.fetchCustomers() trong mount(). */
    readonly customers = reactive<Customer[]>([]);
    readonly nccPartners = ref<Apar101Partner[]>(PARTNERS_NCC_MOCK);
    readonly loading = ref(true);
    readonly agingStandard = AGING_STANDARD;
    readonly nccOptions = NCC_OPTIONS;

    /** KH thật (từ customers) + NCC mock — cùng hiển thị 1 bảng như trước T-025. */
    readonly partners = computed<Apar101Partner[]>(() => [
        ...this.customers.map(customerToPartner),
        ...this.nccPartners.value,
    ]);

    readonly selectedId = ref<string | null>(null);
    readonly form = ref<Apar101Partner>(emptyForm());
    readonly isNew = ref(false);
    readonly errorMessage = ref<string | null>(null);

    /** Grid dùng chuỗi hạn mức đã format sẵn — không format số trong View */
    readonly partnersForGrid = computed(() =>
        this.partners.value.map((p) => ({...p, hanMucTinDungFmt: p.hanMucTinDung.toLocaleString('vi-VN')})),
    );

    /**
     * Đối tác gợi ý cho <datalist> theo loại đang chọn trong form. KH nay là entity thật — không
     * còn danh sách tên cố định để gợi ý (tên KH mới hợp lệ là bất kỳ tên nào chưa tồn tại); chỉ
     * NCC (vẫn mock) còn danh sách gợi ý cố định.
     */
    readonly partnerOptionsForForm = computed(() => (this.form.value.loaiDoiTac === 'KH' ? [] : this.nccOptions));

    init(): void {
    }

    async mount(): Promise<void> {
        await this.reload();
    }

    destroy(): void {
    }

    /** T-025 — nạp khách hàng thật từ CustomerStore (T-025) qua customerApi.fetchCustomers(). */
    async reload(): Promise<void> {
        this.loading.value = true;
        try {
            const rows = await customerApi.fetchCustomers();
            this.customers.splice(0, this.customers.length, ...rows);
        } catch (e) {
            this.errorMessage.value = formatCustomerError(e);
        } finally {
            this.loading.value = false;
        }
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

    /**
     * OP-05: validate SPEC §8 (HanMuc>0, CanhBao 1–100%, đối tác unique per loại) trước khi Lưu.
     * T-025: KH → customerApi thật (CustomerStore); NCC → vẫn mutate nccPartners.value tại chỗ,
     * đúng hành vi cũ (không có entity thật, Supplier vẫn ngoài phạm vi — xem T-022/T-024).
     */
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

        if (form.loaiDoiTac === 'NCC') {
            this.errorMessage.value = null;
            if (this.isNew.value) {
                const id = `partner-${Date.now()}`;
                this.nccPartners.value.push({...form, id});
            } else if (this.selectedId.value) {
                const idx = this.nccPartners.value.findIndex((p) => p.id === this.selectedId.value);
                if (idx >= 0) this.nccPartners.value[idx] = {...form, id: this.selectedId.value};
            }
            await getDialogService().info({message: 'Đã lưu cấu hình hạn mức đối tác.'});
            this.cancelEdit();
            return;
        }

        // KH — real Customer, T-025.
        try {
            const payload = {
                name: form.doiTac.trim(),
                creditLimit: form.hanMucTinDung,
                paymentTermDays: form.soNgayChoNo,
                earlyPaymentDiscountPercent: form.chietKhauThanhToanSom,
                alertThresholdPercent: form.canhBaoDatPhanTram,
            };
            const saved = this.isNew.value
                ? await customerApi.saveCustomer(payload)
                : await customerApi.updateCustomer({id: this.selectedId.value as string, ...payload});
            const idx = this.customers.findIndex((c) => c.id === saved.id);
            if (idx >= 0) {
                Object.assign(this.customers[idx], saved);
            } else {
                this.customers.push(saved);
            }
            this.errorMessage.value = null;
            await getDialogService().info({message: 'Đã lưu cấu hình hạn mức đối tác.'});
            this.cancelEdit();
        } catch (e) {
            this.errorMessage.value = formatCustomerError(e);
        }
    }

    /** SPEC §7 "Import master" — P1, chưa có bulk import thật */
    async importMaster(): Promise<void> {
        // TODO BE: thay bằng import file/API thật khi có backend (P1, SPEC §12 mục 1)
        await getDialogService().info({message: 'Import master từ ERP — P1, chưa triển khai (chỉ ghi chú, không có bulk import thật ở Phase 0 này).'});
    }
}
