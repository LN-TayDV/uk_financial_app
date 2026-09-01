/**
 * DATA 004 — A: Công nợ mở (Phải thu / Phải trả) (MAIN-DATA-04)
 *
 * BA: .claude/legacy/agents/projects/financial-app/screens/fn-data-004/business-analysis.md
 * Phase 0 — chưa có BE (module `data` mới, domain "new-logic"). Toàn bộ dữ liệu mock hard-code
 * theo field BA §2.1 (schema AR/AP open items — IMPORT-SCHEMAS.md §3/§4).
 *
 * Ghi chú khớp số liệu: Tổng "Còn nợ" hợp lệ của tab Phải thu = 50 tỷ, tab Phải trả = 45 tỷ —
 * khớp đúng field phẳng AR/AP đã dùng ở `view/data/002/a/data002.a.vm.ts` (kỳ 2026-Q2), chuẩn bị
 * sẵn cho khi APAR-01/02 bootstrap (module APAR chưa có trong registry — theo BA §9, chỉ mock
 * router path, không tạo route thật). `bucket_id`/`QuaHanNgay` tính động từ `asOf` (không hard-code
 * tay) theo đúng công thức IMPORT-SCHEMAS.md §3 "Aging snapshot": max(0, asOf − Hạn thanh toán).
 */
import {Bean, defineScreenRegistration, navigateToScreenId, ntsModal, ScreenModel} from '@common/screen';
import {getDialogService} from 'nts.uk.vue.web';
import {computed, ref} from 'vue';

export type Data004Loai = 'AR' | 'AP';
export type Data004BucketId = 'CURRENT' | 'PD1_30' | 'PD31_60' | 'PD61_90' | 'PD90P';

export interface Data004Invoice {
    invoiceId: string;
    doiTac: string;
    ngayPhatHanh: string; // ISO yyyy-MM-dd
    hanThanhToan: string; // ISO yyyy-MM-dd
    soTienGoc: number;
    soTienConNo: number;
    loiValidate: string | null;
}

export interface Data004InvoiceRow extends Data004Invoice {
    quaHanNgay: number;
    bucketId: Data004BucketId;
}

const DATA004_A_REG = defineScreenRegistration({
    path: 'data/004/a',
    layout: {screenTitle: 'Công nợ mở (Phải thu / Phải trả)'},
});

const AS_OF = '2026-06-30'; // Ngày snapshot EOM — khớp wireframe SPEC §4 "asOf: 30/06/2026"

// TODO BE: nạp thật từ GET /data/arap?type=AR&asOf= khi có backend
// Tổng openAmount 5 dòng hợp lệ = 50 tỷ, khớp field AR ở data002.a.vm.ts (kỳ 2026-Q2).
const AR_INVOICES: Data004Invoice[] = [
    {
        invoiceId: 'INV-AR-2026-101',
        doiTac: 'Cty CP ABC',
        ngayPhatHanh: '2026-05-15',
        hanThanhToan: '2026-06-14',
        soTienGoc: 20_000_000_000,
        soTienConNo: 20_000_000_000,
        loiValidate: null
    },
    {
        invoiceId: 'INV-AR-2026-102',
        doiTac: 'Cty TNHH XYZ',
        ngayPhatHanh: '2026-06-01',
        hanThanhToan: '2026-07-01',
        soTienGoc: 15_000_000_000,
        soTienConNo: 15_000_000_000,
        loiValidate: null
    },
    {
        invoiceId: 'INV-AR-2026-088',
        doiTac: 'Cty CP Đại Nam',
        ngayPhatHanh: '2026-03-20',
        hanThanhToan: '2026-04-19',
        soTienGoc: 8_000_000_000,
        soTienConNo: 8_000_000_000,
        loiValidate: null
    },
    {
        invoiceId: 'INV-AR-2026-075',
        doiTac: 'Cty TNHH Miền Đông',
        ngayPhatHanh: '2026-02-10',
        hanThanhToan: '2026-03-11',
        soTienGoc: 5_000_000_000,
        soTienConNo: 5_000_000_000,
        loiValidate: null
    },
    {
        invoiceId: 'INV-AR-2026-110',
        doiTac: 'Cty CP Sao Mai',
        ngayPhatHanh: '2026-06-10',
        hanThanhToan: '2026-06-25',
        soTienGoc: 2_000_000_000,
        soTienConNo: 2_000_000_000,
        loiValidate: null
    },
    // E-DATA004-01 — demo dòng lỗi V-AR-01 (còn nợ > gốc), phục vụ UAT-DATA04-02 + nút "Xuất lỗi dòng".
    // Cố ý loại khỏi tổng hợp lệ (50 tỷ) cho tới khi được sửa — KHÔNG tự sửa cho hết lỗi.
    {
        invoiceId: 'INV-AR-2026-115',
        doiTac: 'Cty CP Lỗi Demo',
        ngayPhatHanh: '2026-06-20',
        hanThanhToan: '2026-07-20',
        soTienGoc: 3_000_000_000,
        soTienConNo: 3_500_000_000,
        loiValidate: 'V-AR-01'
    },
];

// TODO BE: nạp thật từ GET /data/arap?type=AP&asOf= khi có backend
// Tổng openAmount 4 dòng = 45 tỷ, khớp field AP ở data002.a.vm.ts (kỳ 2026-Q2).
const AP_INVOICES: Data004Invoice[] = [
    {
        invoiceId: 'INV-AP-2026-201',
        doiTac: 'NCC Vật tư Miền Bắc',
        ngayPhatHanh: '2026-06-05',
        hanThanhToan: '2026-07-05',
        soTienGoc: 18_000_000_000,
        soTienConNo: 18_000_000_000,
        loiValidate: null
    },
    {
        invoiceId: 'INV-AP-2026-188',
        doiTac: 'NCC Thép Miền Trung',
        ngayPhatHanh: '2026-05-01',
        hanThanhToan: '2026-05-31',
        soTienGoc: 12_000_000_000,
        soTienConNo: 12_000_000_000,
        loiValidate: null
    },
    {
        invoiceId: 'INV-AP-2026-165',
        doiTac: 'NCC Bao bì ABC',
        ngayPhatHanh: '2026-03-15',
        hanThanhToan: '2026-04-14',
        soTienGoc: 9_000_000_000,
        soTienConNo: 9_000_000_000,
        loiValidate: null
    },
    {
        invoiceId: 'INV-AP-2026-140',
        doiTac: 'NCC Vận tải Miền Nam',
        ngayPhatHanh: '2026-02-01',
        hanThanhToan: '2026-03-02',
        soTienGoc: 6_000_000_000,
        soTienConNo: 6_000_000_000,
        loiValidate: null
    },
];

function computeBucket(dpd: number): Data004BucketId {
    if (dpd <= 0) return 'CURRENT';
    if (dpd <= 30) return 'PD1_30';
    if (dpd <= 60) return 'PD31_60';
    if (dpd <= 90) return 'PD61_90';
    return 'PD90P';
}

function diffDays(asOfIso: string, dueIso: string): number {
    const asOf = new Date(asOfIso).getTime();
    const due = new Date(dueIso).getTime();
    return Math.round((asOf - due) / 86_400_000);
}

function toRows(invoices: Data004Invoice[], asOf: string): Data004InvoiceRow[] {
    return invoices.map((inv) => {
        const dpd = Math.max(0, diffDays(asOf, inv.hanThanhToan));
        return {...inv, quaHanNgay: dpd, bucketId: computeBucket(dpd)};
    });
}

const BUCKET_LABEL: Record<Data004BucketId, string> = {
    CURRENT: 'Chưa đến hạn',
    PD1_30: '1–30 ngày',
    PD31_60: '31–60 ngày',
    PD61_90: '61–90 ngày',
    PD90P: '>90 ngày',
};

@Bean(DATA004_A_REG)
export class Data004A extends ScreenModel {
    readonly asOf = ref(AS_OF);
    readonly activeTab = ref<Data004Loai>('AR');
    readonly tabs = [
        {id: 'AR', title: 'Phải thu'},
        {id: 'AP', title: 'Phải trả'},
    ] as const;
    readonly certificationBadge = ref<'Nháp' | 'Đã chốt'>('Nháp');
    readonly bucketLabel = BUCKET_LABEL;

    readonly arRows = computed<Data004InvoiceRow[]>(() => toRows(AR_INVOICES, this.asOf.value));
    readonly apRows = computed<Data004InvoiceRow[]>(() => toRows(AP_INVOICES, this.asOf.value));

    readonly currentRows = computed<Data004InvoiceRow[]>(() => (this.activeTab.value === 'AR' ? this.arRows.value : this.apRows.value));

    readonly validRows = computed(() => this.currentRows.value.filter((r) => !r.loiValidate));
    readonly errorRows = computed(() => this.currentRows.value.filter((r) => r.loiValidate));

    readonly tongMo = computed(() => this.validRows.value.reduce((sum, r) => sum + r.soTienConNo, 0));
    readonly soDong = computed(() => this.currentRows.value.length);
    readonly soLoiValidate = computed(() => this.errorRows.value.length);

    init(): void {
    }

    mount(): void {
    }

    destroy(): void {
    }

    setTab(tab: Data004Loai): void {
        this.activeTab.value = tab;
    }

    openImportDialog(): void {
        ntsModal('data/004/b').onClosed((data: { imported?: boolean } | undefined) => {
            if (!data?.imported) return;
            void this.importFile();
        });
    }

    /** OP-05: Import — mock validate V-AR-01/02, chưa gọi API thật */
    // TODO BE: gọi POST /data/arap/import thật khi có backend
    async importFile(): Promise<void> {
        if (this.soLoiValidate.value > 0) {
            await getDialogService().info({
                message: `${this.soLoiValidate.value} dòng không hợp lệ (còn nợ > gốc) — xem [Xuất lỗi dòng].`,
            });
            return;
        }
        await getDialogService().info({message: `Đã import & validate công nợ mở ${this.activeTab.value} (mô phỏng).`});
    }

    /** OP-01: Xem trước — preview bucket trước khi publish */
    async previewData(): Promise<void> {
        await getDialogService().info({
            message: `Xem trước ${this.activeTab.value}: Tổng mở ${this.tongMo.value.toLocaleString('vi-VN')} ₫, ${this.soDong.value} dòng.`,
        });
    }

    /** OP-05: Publish nháp AR/AP — cập nhật DATA-01 (mock, chưa gọi API) */
    // TODO BE: gọi POST /data/arap/publish-draft thật khi có backend
    async publishDraft(): Promise<void> {
        if (this.soLoiValidate.value > 0) {
            const ok = await getDialogService().confirm({
                message: `Còn ${this.soLoiValidate.value} dòng lỗi validate. Vẫn publish nháp (bỏ qua dòng lỗi)?`,
            });
            if (!ok) return;
        }
        this.certificationBadge.value = 'Nháp';
        await getDialogService().info({message: `Đã publish nháp ${this.activeTab.value} cho kỳ asOf ${this.asOf.value}.`});
    }

    /** OP-03: xuất Excel các dòng lỗi validate — client-side, chưa phải blob BE thật */
    exportErrorRows(): void {
        // TODO BE: thay bằng gọi API export Excel lỗi thật (blob response) khi có backend
        if (this.errorRows.value.length === 0) return;
        const header = 'Mã HĐ,Đối tác,Ngày PH,Hạn TT,Gốc,Còn nợ,Lỗi\n';
        const rows = this.errorRows.value
            .map((r) => `${r.invoiceId},"${r.doiTac}",${r.ngayPhatHanh},${r.hanThanhToan},${r.soTienGoc},${r.soTienConNo},${r.loiValidate}`)
            .join('\n');
        const blob = new Blob([header + rows], {type: 'text/csv;charset=utf-8;'});
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `arap-loi-${this.activeTab.value}.csv`;
        link.click();
        URL.revokeObjectURL(url);
    }

    /** SPEC §7 "Mở APAR insight" — module APAR chưa bootstrap, mock router path (BA §9), no-op an toàn */
    goToAparInsight(): void {
        navigateToScreenId(this.activeTab.value === 'AR' ? 'APAR001_A' : 'APAR002_A');
    }

    goToDataMatrix(): void {
        navigateToScreenId('DATA001_A');
    }
}
