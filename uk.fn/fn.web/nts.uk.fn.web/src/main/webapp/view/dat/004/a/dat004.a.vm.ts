/**
 * DAT 004 — A: Công nợ mở (Phải thu / Phải trả)
 *
 * Port từ `.claude/screens/prototype/src/views/dat/004/a/dat004.vm.ts` sang
 * contract `uk.vue` MVVM (`@Bean` + `ScreenModel` + `getModel('DAT004_A')`).
 *
 * Màn nạp open items AR/AP, tính aging bucket + EAR tag, và đánh dấu đã thanh.
 *
 * Backend: mock — prototype dựng `items` trong `loadData()`.
 *   SPEC §7 yêu cầu `GET /data/arap?type=&asOf=`,
 *   `GET /data/arap/summary-by-bucket`, `POST /data/arap/publish-draft`
 *   — chưa tồn tại (GAP-DAT004-01).
 *
 * Business rule (SPEC §5.2 / domain/design.md §6):
 *   - BR-DAT004-001 — mã khách hàng phải tồn tại (V-ARAP-01).
 *   - BR-DAT004-002 — `soTienConNo >= 0` (V-ARAP-02).
 *   - BR-DAT004-005 — bucket dẫn xuất tất định từ `soNgayQuaHan`.
 *   - BR-DAT004-006 — earTag dẫn xuất tất định từ `soNgayQuaHan`.
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';

// ============ Types ============

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'AGING' | 'MARKING' | 'ERROR';

/** `LoaiCongNo` — AR = phải thu, AP = phải trả. */
export type LoaiCongNo = 'AR' | 'AP';

/** `AgingBucket` — 5 mức theo số ngày quá hạn. */
export type AgingBucket = 'CURRENT' | 'BUCKET_1_30' | 'BUCKET_31_60' | 'BUCKET_61_90' | 'BUCKET_90P';

/** `EARTag` — nhãn màu theo mức quá hạn. */
export type EarTag = 'ON_TIME' | 'WARNING' | 'OVERDUE';

/** `CertificationStatus` — SPEC §7.3. */
export type CertificationStatus = 'DRAFT' | 'CERTIFIED';

export interface PartnerDTO {
    id: string;
    ten: string;
    loai: 'KH' | 'NCC';
}

/** `OpenItemDTO` — một dòng công nợ mở. */
export interface OpenItemDTO {
    openItemId: string;
    loaiCongNo: LoaiCongNo;
    maKhachHang: string;
    tenDoiTuong: string;
    /** Ngày phát hành — ISO `yyyy-MM-dd`. */
    ngayPhatHanh: string;
    /** Hạn thanh toán — ISO `yyyy-MM-dd`. */
    hanTra: string;
    soTienGoc: number;
    soTienConNo: number;
    /** `max(0, asOf - hanTra)` — âm bị kẹp về 0. */
    soNgayQuaHan: number;
    bucket: AgingBucket;
    earTag: EarTag;
    nguonLoai: 'Invoice' | 'Manual' | 'Import';
}

/** `ARAPSummaryDTO` — tổng hợp theo loại công nợ. */
export interface ARAPSummaryDTO {
    loaiCongNo: LoaiCongNo;
    itemCount: number;
    totalOutstanding: number;
    overdueCount: number;
    overdueAmount: number;
}

/** `nts-combo-box` — `Record<string, string | number | boolean | null>[]`. */
export type SelectOption = Record<string, string | number | boolean | null>;

// ============ Constants ============

export const DAT004_MSG = {
    title: 'DAT004A_1',
    listAr: 'DAT004A_17',
    listAp: 'DAT004A_2',
    arLabel: 'DAT004A_10',
    apLabel: 'DAT004A_11',
    allPartners: 'DAT004A_12',
    totalArOpen: 'DAT004A_13',
    totalApOpen: 'DAT004A_14',
    overdueAmount: 'DAT004A_15',
    overdueItems: 'DAT004A_16',
    itemCount: 'DAT004A_3',
    partner: 'DAT004A_4',
    aging: 'DAT004A_5',
    exportAging: 'DAT004A_6',
    markPaid: 'DAT004A_7',
    empty: 'DAT004A_8',
    error: 'DAT004A_9',
    draft: 'DAT004A_18',
    certified: 'DAT004A_19',
} as const;

export const DEFAULT_PERIOD = '2026-Q2';

export const DEFAULT_AS_OF = '2026-06-30';

/** Danh sách kỳ — prototype `periods`. */
export const PERIODS: readonly string[] = [
    '2024-Q1',
    '2024-Q2',
    '2024-Q3',
    '2024-Q4',
    '2025-Q1',
    '2025-Q2',
    '2025-Q3',
    '2025-Q4',
    '2026-Q1',
    '2026-Q2',
];

const DAT004_REG = defineScreenRegistration({
    path: 'dat/004/a',
    layout: {screenTitle: 'DAT 004'},
});

// ============ ViewModel ============

@Bean(DAT004_REG)
export class Dat004A extends ScreenModel {
    // ---- state ----
    readonly state = ref<ScreenState>('INITIAL');
    readonly loaiCongNo = ref<LoaiCongNo>('AR');
    readonly partnerId = ref('');
    readonly periodId = ref(DEFAULT_PERIOD);
    readonly asOf = ref(DEFAULT_AS_OF);
    readonly showOverdueOnly = ref(false);
    readonly items = ref<OpenItemDTO[]>([]);
    readonly errorMessage = ref<string | null>(null);

    readonly partners: readonly PartnerDTO[] = [
        {id: 'p1', ten: 'CÔNG TY TNHH A', loai: 'KH'},
        {id: 'p2', ten: 'CÔNG TY CỔ PHẦN B', loai: 'KH'},
        {id: 'p3', ten: 'CÔNG TY TNHH C', loai: 'NCC'},
        {id: 'p4', ten: 'CÔNG TY CỔ PHẦN D', loai: 'NCC'},
    ];

    // ---- options ----
    readonly typeOptions = computed<SelectOption[]>(() => [
        {text: DAT004_MSG.arLabel, value: 'AR'},
        {text: DAT004_MSG.apLabel, value: 'AP'},
    ]);

    readonly partnerOptions = computed<SelectOption[]>(() => [
        {text: DAT004_MSG.allPartners, value: ''},
        ...this.partners.map((p) => ({text: p.ten, value: p.id})),
    ]);

    readonly periodOptions = computed<SelectOption[]>(() => PERIODS.map((p) => ({text: p, value: p})));

    // ---- computed: flags ----
    readonly isLoading = computed(() => this.state.value === 'LOADING');
    readonly isAging = computed(() => this.state.value === 'AGING');
    readonly isMarking = computed(() => this.state.value === 'MARKING');
    readonly isError = computed(() => this.state.value === 'ERROR');
    readonly isAr = computed(() => this.loaiCongNo.value === 'AR');

    /** Nhãn danh sách theo loại công nợ. */
    readonly listTitle = computed(() => (this.isAr.value ? DAT004_MSG.listAr : DAT004_MSG.listAp));

    // ---- computed: dữ liệu ----
    /** Dòng của loại đang chọn (AR hoặc AP). */
    readonly typedItems = computed(() => this.items.value.filter((i) => i.loaiCongNo === this.loaiCongNo.value));

    /** BR-DAT004-005/006 — lọc thêm theo đối tác và cờ "chỉ quá hạn". */
    readonly filteredItems = computed(() => {
        let list = this.typedItems.value;

        if (this.partnerId.value) {
            list = list.filter((i) => i.maKhachHang === this.partnerId.value);
        }

        if (this.showOverdueOnly.value) {
            list = list.filter((i) => i.earTag === 'OVERDUE');
        }

        return list;
    });

    readonly isEmpty = computed(
        () => !this.isLoading.value && !this.isError.value && this.filteredItems.value.length === 0,
    );

    readonly summary = computed<ARAPSummaryDTO>(() => {
        const list = this.typedItems.value;
        const overdue = list.filter((i) => i.earTag === 'OVERDUE');

        return {
            loaiCongNo: this.loaiCongNo.value,
            itemCount: list.length,
            totalOutstanding: list.reduce((sum, i) => sum + i.soTienConNo, 0),
            overdueCount: overdue.length,
            overdueAmount: overdue.reduce((sum, i) => sum + i.soTienConNo, 0),
        };
    });

    readonly totalOutstanding = computed(() => this.summary.value.totalOutstanding);

    readonly overdueCount = computed(() => this.summary.value.overdueCount);

    readonly overdueAmount = computed(() => this.summary.value.overdueAmount);

    readonly openCount = computed(() => this.summary.value.itemCount);

    /** Tổng phải thu mở — KPI của tab AR (prototype `openAmount` cho AR). */
    readonly totalArOpen = computed(() =>
        this.items.value.filter((i) => i.loaiCongNo === 'AR').reduce((sum, i) => sum + i.soTienConNo, 0),
    );

    /** Tổng phải trả mở — KPI của tab AP. */
    readonly totalApOpen = computed(() =>
        this.items.value.filter((i) => i.loaiCongNo === 'AP').reduce((sum, i) => sum + i.soTienConNo, 0),
    );

    /** KPI tổng đang mở theo tab hiện tại. */
    readonly openAmount = computed(() => (this.isAr.value ? this.totalArOpen.value : this.totalApOpen.value));

    /** Nhãn KPI tổng theo tab. */
    readonly totalLabel = computed(() => (this.isAr.value ? DAT004_MSG.totalArOpen : DAT004_MSG.totalApOpen));

    /**
     * Trạng thái chứng nhận — SPEC §7.3 `CertificationStatus`.
     * Mock: dữ liệu luôn là DRAFT vì chưa có `POST /data/arap/publish-draft`.
     */
    readonly certificationStatus = ref<CertificationStatus>('DRAFT');

    readonly certLabel = computed(() =>
        this.certificationStatus.value === 'CERTIFIED' ? DAT004_MSG.certified : DAT004_MSG.draft,
    );

    readonly certClass = computed(() =>
        this.certificationStatus.value === 'CERTIFIED' ? 'cert--certified' : 'cert--draft',
    );

    // ---- lifecycle ----
    init(): void {}

    mount(): void {
        void this.loadData();
    }

    destroy(): void {}

    // ---- data ----
    async loadData(): Promise<void> {
        this.state.value = 'LOADING';
        this.errorMessage.value = null;

        try {
            this.items.value = await this.fetchOpenItems(this.loaiCongNo.value, this.asOf.value);
            this.state.value = 'LOADED';
        } catch {
            this.state.value = 'ERROR';
            this.errorMessage.value = DAT004_MSG.error;
        }
    }

    async onRetry(): Promise<void> {
        await this.loadData();
    }

    /** Đổi loại công nợ → nạp lại. */
    async onLoaiChange(raw: unknown): Promise<void> {
        this.loaiCongNo.value = raw === 'AP' ? 'AP' : 'AR';
        await this.loadData();
    }

    async onPartnerChange(raw: unknown): Promise<void> {
        this.partnerId.value = typeof raw === 'string' ? raw : '';
    }

    async onPeriodChange(raw: unknown): Promise<void> {
        this.periodId.value = typeof raw === 'string' && raw.length > 0 ? raw : DEFAULT_PERIOD;
        await this.loadData();
    }

    /** Bật/tắt lọc chỉ quá hạn. */
    toggleOverdueOnly(): void {
        this.showOverdueOnly.value = !this.showOverdueOnly.value;
    }

    /** Đặt trực tiếp giá trị lọc (checkbox phát `unknown`). */
    onOverdueFilterChange(raw: unknown): void {
        this.showOverdueOnly.value = raw === true;
    }

    // ---- actions ----
    /** Prototype `aging()` — tính lại aging (mock: giữ nguyên, chỉ đổi state). */
    async onComputeAging(): Promise<void> {
        if (this.isLoading.value || this.isError.value) {
            return;
        }

        this.state.value = 'AGING';

        try {
            this.items.value = await this.recomputeAging(this.items.value);
            this.state.value = 'LOADED';
        } catch {
            this.state.value = 'ERROR';
            this.errorMessage.value = DAT004_MSG.error;
        }
    }

    /** Prototype `exportAging()` — xuất báo cáo aging. */
    onExportAging(): void {
        this.navigate(DAT004_MSG.exportAging);
    }

    /** Prototype `markPaid()` — đánh dấu toàn bộ dòng đang xem là đã thanh. */
    async onMarkPaid(): Promise<void> {
        if (this.filteredItems.value.length === 0) {
            return;
        }

        this.state.value = 'MARKING';

        try {
            const ids = new Set(this.filteredItems.value.map((i) => i.openItemId));
            this.items.value = await this.markItemsPaid(this.items.value, ids);
            this.state.value = 'LOADED';
        } catch {
            this.state.value = 'ERROR';
            this.errorMessage.value = DAT004_MSG.error;
        }
    }

    // ---- helpers ----
    /** BR-DAT004-005 — bucket theo `soNgayQuaHan`. */
    bucketOf(soNgayQuaHan: number): AgingBucket {
        if (soNgayQuaHan <= 0) {
            return 'CURRENT';
        }
        if (soNgayQuaHan <= 30) {
            return 'BUCKET_1_30';
        }
        if (soNgayQuaHan <= 60) {
            return 'BUCKET_31_60';
        }
        if (soNgayQuaHan <= 90) {
            return 'BUCKET_61_90';
        }
        return 'BUCKET_90P';
    }

    /** BR-DAT004-006 — earTag theo `soNgayQuaHan`. */
    earTagOf(soNgayQuaHan: number): EarTag {
        if (soNgayQuaHan <= 0) {
            return 'ON_TIME';
        }
        if (soNgayQuaHan <= 30) {
            return 'WARNING';
        }
        return 'OVERDUE';
    }

    /** BR-DAT004-002 — số ngày quá hạn không âm. */
    daysPastDue(hanTra: string, asOf: string): number {
        const due = Date.parse(hanTra);
        const base = Date.parse(asOf);

        if (Number.isNaN(due) || Number.isNaN(base)) {
            return 0;
        }

        const diff = Math.floor((base - due) / 86_400_000);
        return diff > 0 ? diff : 0;
    }

    /** Class badge theo earTag. */
    earTagClass(tag: EarTag): string {
        if (tag === 'OVERDUE') {
            return 'dat004-badge--error';
        }
        if (tag === 'WARNING') {
            return 'dat004-badge--warn';
        }
        return 'dat004-badge--ok';
    }

    /** Class dòng quá hạn. */
    rowClass(item: OpenItemDTO): string {
        return item.earTag === 'OVERDUE' ? 'dat004-row--overdue' : '';
    }

    /** Format số tiền theo kiểu Việt Nam. */
    formatAmount(value: number): string {
        return value.toLocaleString('vi-VN');
    }

    /** Điều hướng nội bộ — thay bằng router khi có shell thật. */
    private navigate(target: string): void {
        this.lastNavigation = target;
    }

    /** đích điều hướng gần nhất — phục vụ test. */
    lastNavigation: string | null = null;

    /**
     * Mock — prototype `loadData()`.
     * TODO(BE): thay bằng `GET /data/arap?type=&asOf=`.
     */
    private async fetchOpenItems(loai: LoaiCongNo, asOf: string): Promise<OpenItemDTO[]> {
        await new Promise((resolve) => setTimeout(resolve, 300));

        return MOCK_ARAP_ITEMS.filter((i) => i.loaiCongNo === loai).map((i) => this.withDerived(i, asOf));
    }

    /** Tính lại aging — mock: giữ nguyên dữ liệu, chỉ chuẩn hoá dẫn xuất. */
    private async recomputeAging(list: OpenItemDTO[]): Promise<OpenItemDTO[]> {
        await new Promise((resolve) => setTimeout(resolve, 300));
        return list.map((i) => this.withDerived(i, this.asOf.value));
    }

    /** Đánh dấu đã thanh — mock: loại các dòng được chọn khỏi danh sách mở. */
    private async markItemsPaid(list: OpenItemDTO[], ids: Set<string>): Promise<OpenItemDTO[]> {
        await new Promise((resolve) => setTimeout(resolve, 400));
        return list.filter((i) => !ids.has(i.openItemId));
    }

    /** Gắn `soNgayQuaHan`/`bucket`/`earTag` dẫn xuất cho một dòng. */
    private withDerived(item: OpenItemDTO, asOf: string): OpenItemDTO {
        const soNgayQuaHan = this.daysPastDue(item.hanTra, asOf);

        return {
            ...item,
            soNgayQuaHan,
            bucket: this.bucketOf(soNgayQuaHan),
            earTag: this.earTagOf(soNgayQuaHan),
        };
    }
}

// ============ Mock data ============

/** Dựng item open — `hanTra` tính theo `asOf` để bucket/earTag ổn định. */
function item(
    openItemId: string,
    loaiCongNo: LoaiCongNo,
    maKhachHang: string,
    tenDoiTuong: string,
    ngayPhatHanh: string,
    hanTra: string,
    soTienGoc: number,
    soTienConNo: number,
): OpenItemDTO {
    return {
        openItemId,
        loaiCongNo,
        maKhachHang,
        tenDoiTuong,
        ngayPhatHanh,
        hanTra,
        soTienGoc,
        soTienConNo,
        soNgayQuaHan: 0,
        bucket: 'CURRENT',
        earTag: 'ON_TIME',
        nguonLoai: 'Import',
    };
}

/** Mock open items AR + AP — prototype `loadData()` + §4.3 wireframe. */
export const MOCK_ARAP_ITEMS: readonly OpenItemDTO[] = [
    // AR — CURRENT (hạn 30/06/2026 = asOf)
    item('AR-001', 'AR', 'p1', 'CÔNG TY TNHH A', '2026-05-01', '2026-06-30', 500_000_000, 500_000_000),
    // AR — PD31_60 (46 ngày quá hạn)
    item('AR-002', 'AR', 'p2', 'CÔNG TY CỔ PHẦN B', '2026-04-15', '2026-05-15', 300_000_000, 300_000_000),
    // AR — PD90P (91 ngày quá hạn)
    item('AR-003', 'AR', 'p3', 'CÔNG TY TNHH C', '2026-02-28', '2026-03-31', 800_000_000, 800_000_000),
    // AR — PD1_30 (10 ngày quá hạn)
    item('AR-004', 'AR', 'p4', 'CÔNG TY CỔ PHẦN D', '2026-06-10', '2026-06-20', 120_000_000, 120_000_000),
    // AP — CURRENT
    item('AP-001', 'AP', 'p1', 'CÔNG TY TNHH A', '2026-06-01', '2026-06-30', 200_000_000, 200_000_000),
    // AP — PD61_90 (75 ngày quá hạn)
    item('AP-002', 'AP', 'p2', 'CÔNG TY CỔ PHẦN B', '2026-03-20', '2026-04-16', 450_000_000, 450_000_000),
];