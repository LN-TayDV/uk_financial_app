/**
 * DATA 004 — A: Công nợ mở (Phải thu / Phải trả) (MAIN-DATA-04)
 *
 * BA: .claude/legacy/agents/projects/financial-app/screens/fn-data-004/business-analysis.md
 *
 * T-022 (docs/research/system_audit/FINAL_IMPLEMENTATION_ORDER.md): tab "Phải thu" (AR) nay đọc
 * hoá đơn THẬT từ func.ws.invoice (T-020 InvoiceStore) qua invoiceApi.fetchInvoices() — không còn
 * mảng AR_INVOICES hard-code, và KHÔNG còn dòng lỗi demo E-DATA004-01 (INV-AR-2026-115) vì Invoice
 * thật luôn hợp lệ (bất biến do backend enforce — không có khái niệm "còn nợ > gốc" ở T-020). Chỉ
 * status=OPEN được tính là công nợ mở.
 *
 * Tab "Phải trả" (AP) — KHÔNG wire (T-022 audit): T-020 chỉ dựng Invoice phía phải thu, không có
 * Payable/AP entity nào trong hệ thống (xác nhận lại ở TRANSACTION_CAPTURE_GAP_FINAL.md). Tab AP
 * vẫn dùng AP_INVOICES mock, nguyên trạng — bao gồm nguyên `AS_OF_AP_MOCK` cố định 2026-06-30 (đổi
 * `asOf` dùng chung sang ngày hiện tại thật cho tab AR sẽ đẩy AP mock — vốn thiết kế cho mốc cố
 * định 30/06/2026 — sang bucket quá hạn sai; tách hai `asOf` độc lập để không phá vỡ AP demo).
 */
import {Bean, defineScreenRegistration, navigateToScreenId, ntsModal, ScreenModel} from '@common/screen';
import {getDialogService} from 'nts.uk.vue.web';
import {computed, reactive, ref} from 'vue';
import {formatInvoiceError, invoiceApi, type Invoice} from '../../../apar/invoice-api';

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

/**
 * AP tab vẫn Phase-0 mock (T-022 audit — không có Payable entity thật) — mốc snapshot CỐ ĐỊNH,
 * tách khỏi `asOf` thật (nay = hôm nay, dùng cho tab AR) để không phá vỡ bucket AP demo đã thiết kế
 * quanh mốc 30/06/2026.
 */
const AS_OF_AP_MOCK = '2026-06-30'; // Ngày snapshot EOM — khớp wireframe SPEC §4 "asOf: 30/06/2026"

function invoiceToData004Row(inv: Invoice): Data004Invoice {
    return {
        invoiceId: inv.id,
        doiTac: inv.customerName,
        ngayPhatHanh: inv.issueDate,
        hanThanhToan: inv.dueDate,
        soTienGoc: inv.amount,
        soTienConNo: inv.amount, // T-020 chưa có khái niệm thanh toán một phần
        loiValidate: null, // Invoice thật luôn hợp lệ (backend enforce) — không còn dòng lỗi demo
    };
}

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

/** Ngày hiện tại thật (local, KHÔNG dùng toISOString() — lệch múi giờ UTC/VN+7 vào cuối ngày). */
function todayIsoVN(): string {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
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
    /** T-022 — asOf thật (hôm nay), CHỈ áp dụng tab AR. Tab AP dùng AS_OF_AP_MOCK cố định. */
    readonly asOf = ref(todayIsoVN());
    readonly activeTab = ref<Data004Loai>('AR');
    readonly tabs = [
        {id: 'AR', title: 'Phải thu'},
        {id: 'AP', title: 'Phải trả'},
    ] as const;
    readonly certificationBadge = ref<'Nháp' | 'Đã chốt'>('Nháp');
    readonly bucketLabel = BUCKET_LABEL;

    /** T-022 — hoá đơn AR thật, status=OPEN, nạp từ invoiceApi.fetchInvoices() trong mount(). */
    readonly arInvoices = reactive<Invoice[]>([]);
    readonly loading = ref(true);
    readonly errorMessage = ref('');

    readonly arRows = computed<Data004InvoiceRow[]>(() =>
        toRows(this.arInvoices.filter((i) => i.status === 'OPEN').map(invoiceToData004Row), this.asOf.value),
    );
    readonly apRows = computed<Data004InvoiceRow[]>(() => toRows(AP_INVOICES, AS_OF_AP_MOCK));

    readonly currentRows = computed<Data004InvoiceRow[]>(() => (this.activeTab.value === 'AR' ? this.arRows.value : this.apRows.value));

    readonly validRows = computed(() => this.currentRows.value.filter((r) => !r.loiValidate));
    readonly errorRows = computed(() => this.currentRows.value.filter((r) => r.loiValidate));

    readonly tongMo = computed(() => this.validRows.value.reduce((sum, r) => sum + r.soTienConNo, 0));
    readonly soDong = computed(() => this.currentRows.value.length);
    readonly soLoiValidate = computed(() => this.errorRows.value.length);

    init(): void {
    }

    async mount(): Promise<void> {
        await this.reload();
    }

    destroy(): void {
    }

    /** T-022 — nạp hoá đơn AR thật từ InvoiceStore (T-020) qua invoiceApi.fetchInvoices(). */
    async reload(): Promise<void> {
        this.loading.value = true;
        this.errorMessage.value = '';
        try {
            const rows = await invoiceApi.fetchInvoices();
            this.arInvoices.splice(0, this.arInvoices.length, ...rows);
        } catch (e) {
            this.errorMessage.value = formatInvoiceError(e);
        } finally {
            this.loading.value = false;
        }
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

    /** T-022 — empty-state CTA: nơi thật để tạo hoá đơn phải thu (T-021 Invoice Capture). */
    goToInvoiceCapture(): void {
        navigateToScreenId('APAR004_A');
    }
}
