/**
 * DAT 200 — A: Chi tiết tập dữ liệu (Dataset Detail)
 *
 * Port từ `.claude/screens/prototype/src/views/dat/200/a/dat200.vm.ts` sang
 * contract `uk.vue` MVVM (`@Bean` + `ScreenModel` + `getModel('DAT200_A')`).
 *
 * Xem chi tiết một tập dữ liệu: schema, mẫu dữ liệu, chất lượng và liên quan
 * tới quy trình xử lý dữ liệu (SPEC §1/§4 SDL-A T2 — Detail + Tabs).
 *
 * Backend: mock — SPEC §7 yêu cầu `GET /data/datasets/{id}` và
 * `GET /data/datasets/{id}/export`; chưa tồn tại (GAP-DAT200-01).
 *
 * Business rule (SPEC là placeholder nên bộ BR dưới đây là local, chốt theo §4–§9):
 *   - BR-DAT200-001 — `datasetId` không có trong store → EMPTY (§8).
 *   - BR-DAT200-002 — `soDong ≥ 0`, `soCot ≥ 1` (chặn dữ liệu BE vô nghĩa).
 *   - BR-DAT200-003 — `sample.length ≤ soDong`, `cells.length === sampleColumns.length`.
 *   - BR-DAT200-004 — `kieuDuLieu` thuộc enum; `batBuoc` là boolean.
 *   - BR-DAT200-005 — `fillRate ∈ [0,100]`, `validRows = soDong − dongTrung ≥ 0`.
 *   - BR-DAT200-006 — đổi tab không gọi lại BE, không đổi state.
 *   - BR-DAT200-007 — export chỉ khi LOADED và có dữ liệu; chặn double-submit.
 *   - BR-DAT200-008 — refresh lỗi → ERROR + [Thử lại] (§9).
 *
 * Khác prototype: prototype dựng màn "Chỉ số FKB" (list metric + KPI), không
 * phải chi tiết tập dữ liệu của SPEC §4. Port bám SPEC; phần FKB của prototype
 * không thuộc màn này (xem ghi chú trong PORT_PLAN.md).
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';

// ============ Types ============

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'EXPORTING' | 'ERROR';

/** Tab Z-WORK — SPEC §4.2. */
export type DatasetTabId = 'OVERVIEW' | 'SCHEMA' | 'SAMPLE' | 'QUALITY';

export type FieldType = 'STRING' | 'NUMBER' | 'DATE' | 'BOOLEAN';

export type MetricUnit = 'PCT' | 'COUNT';

/** Một trường trong schema tập dữ liệu (§7.2 `schema`). */
export interface DatasetSchemaField {
    tenTruong: string;
    kieuDuLieu: FieldType;
    batBuoc: boolean;
}

/** Một dòng mẫu — `cells` khớp `sampleColumns` theo thứ tự. */
export interface DatasetSampleRow {
    cells: string[];
}

/** `DatasetDTO` (SPEC §7.2). */
export interface DatasetDTO {
    maTap: string;
    tenTap: string;
    soDong: number;
    soCot: number;
    ngayTao: string;
    capNhatLanCuoi: string;
    schema: DatasetSchemaField[];
    sampleColumns: string[];
    sample: DatasetSampleRow[];
    /** Tổng ô rỗng — đầu vào `fillRate`. */
    oTrong: number;
    /** Số dòng trùng — đầu vào `validRows`. */
    dongTrung: number;
}

/** `DatasetRequest` (SPEC §7.1) — `requiredParams: datasetId`. */
export interface DatasetRequest {
    datasetId: string;
}

/** Một dòng chỉ số chất lượng (tab Chất lượng). */
export interface DatasetQualityMetric {
    maChiSo: string;
    label: string;
    value: number;
    unit: MetricUnit;
}

// ============ Constants ============

export const DAT200_MSG = {
    title: 'DAT200A_1',
    back: 'DAT200A_2',
    exportDataset: 'DAT200A_3',
    refresh: 'DAT200A_4',
    tabOverview: 'DAT200A_5',
    tabSchema: 'DAT200A_6',
    tabSample: 'DAT200A_7',
    tabQuality: 'DAT200A_8',
    maTap: 'DAT200A_9',
    tenTap: 'DAT200A_10',
    soDong: 'DAT200A_11',
    ngayTao: 'DAT200A_12',
    loading: 'DAT200A_13',
    exportOk: 'DAT200A_14',
    exportFail: 'DAT200A_15',
    refreshOk: 'DAT200A_16',
    empty: 'DAT200A_17',
    retry: 'DAT200A_18',
    schemaTitle: 'DAT200A_19',
    colTruong: 'DAT200A_20',
    colKieu: 'DAT200A_21',
    colBatBuoc: 'DAT200A_22',
    sampleTitle: 'DAT200A_23',
    qualityTitle: 'DAT200A_24',
    fillRate: 'DAT200A_25',
    nullCells: 'DAT200A_26',
    duplicateRows: 'DAT200A_27',
    validRows: 'DAT200A_28',
    exporting: 'DAT200A_29',
    lastUpdate: 'DAT200A_30',
    soCot: 'DAT200A_31',
    batBuoc: 'DAT200A_32',
    khongBatBuoc: 'DAT200A_33',
    error: 'DAT200A_34',
} as const;

export const TABS: readonly {id: DatasetTabId; label: string}[] = [
    {id: 'OVERVIEW', label: DAT200_MSG.tabOverview},
    {id: 'SCHEMA', label: DAT200_MSG.tabSchema},
    {id: 'SAMPLE', label: DAT200_MSG.tabSample},
    {id: 'QUALITY', label: DAT200_MSG.tabQuality},
];

const FIELD_TYPES: readonly FieldType[] = ['STRING', 'NUMBER', 'DATE', 'BOOLEAN'];

/** Mock store — thay bằng `GET /data/datasets/{id}` (GAP-DAT200-01). */
const DATASET_STORE: Readonly<Record<string, DatasetDTO>> = {
    'DS-200': {
        maTap: 'DS-200',
        tenTap: 'Báo cáo tài chính hợp nhất 2026',
        soDong: 10_000,
        soCot: 10,
        ngayTao: '2026-10-25T08:00:00Z',
        capNhatLanCuoi: '2026-11-10T02:00:00Z',
        schema: [
            {tenTruong: 'MaChiNhanh', kieuDuLieu: 'STRING', batBuoc: true},
            {tenTruong: 'ThangKeToan', kieuDuLieu: 'NUMBER', batBuoc: true},
            {tenTruong: 'LoaiBaoCao', kieuDuLieu: 'STRING', batBuoc: true},
            {tenTruong: 'MaTaiKhoan', kieuDuLieu: 'STRING', batBuoc: true},
            {tenTruong: 'TenTaiKhoan', kieuDuLieu: 'STRING', batBuoc: false},
            {tenTruong: 'SoDuDau', kieuDuLieu: 'NUMBER', batBuoc: false},
            {tenTruong: 'PhatSinhNo', kieuDuLieu: 'NUMBER', batBuoc: false},
            {tenTruong: 'PhatSinhCo', kieuDuLieu: 'NUMBER', batBuoc: false},
            {tenTruong: 'SoDuCuoi', kieuDuLieu: 'NUMBER', batBuoc: false},
            {tenTruong: 'DonViTienTe', kieuDuLieu: 'STRING', batBuoc: true},
        ],
        sampleColumns: [
            'MaChiNhanh',
            'ThangKeToan',
            'MaTaiKhoan',
            'TenTaiKhoan',
            'SoDuCuoi',
            'DonViTienTe',
        ],
        sample: [
            {cells: ['CN001', '10', '111', 'Tiền mặt', '1250000000', 'VND']},
            {cells: ['CN001', '10', '112', 'Đầu tư ngắn hạn', '480000000', 'VND']},
            {cells: ['CN001', '10', '131', 'Phải thu khách hàng', '2310000000', 'VND']},
            {cells: ['CN001', '10', '331', 'Phải trả người bán', '1740000000', 'VND']},
            {cells: ['CN001', '10', '411', 'Vốn chủ sở hữu', '5200000000', 'VND']},
        ],
        oTrong: 412,
        dongTrung: 8,
    },
    'DS-201': {
        maTap: 'DS-201',
        tenTap: 'Số dư ngân hàng theo tháng',
        soDong: 2_400,
        soCot: 6,
        ngayTao: '2026-10-28T09:30:00Z',
        capNhatLanCuoi: '2026-11-12T01:15:00Z',
        schema: [
            {tenTruong: 'MaChiNhanh', kieuDuLieu: 'STRING', batBuoc: true},
            {tenTruong: 'ThangKeToan', kieuDuLieu: 'NUMBER', batBuoc: true},
            {tenTruong: 'SoTaiKhoanNH', kieuDuLieu: 'STRING', batBuoc: true},
            {tenTruong: 'TenNganHang', kieuDuLieu: 'STRING', batBuoc: false},
            {tenTruong: 'SoDuCuoiKy', kieuDuLieu: 'NUMBER', batBuoc: true},
            {tenTruong: 'KyCapNhat', kieuDuLieu: 'DATE', batBuoc: false},
        ],
        sampleColumns: ['MaChiNhanh', 'ThangKeToan', 'SoTaiKhoanNH', 'TenNganHang', 'SoDuCuoiKy'],
        sample: [
            {cells: ['CN001', '10', '0011000123456', 'Vietcombank', '1180000000']},
            {cells: ['CN001', '10', '0026000987654', 'BIDV', '860000000']},
        ],
        oTrong: 0,
        dongTrung: 0,
    },
};

const DAT200_REG = defineScreenRegistration({
    path: 'dat/200/a',
    layout: {screenTitle: 'DAT 200'},
});

// ============ ViewModel ============

@Bean(DAT200_REG)
export class Dat200A extends ScreenModel {
    // ---- state (§9) ----
    readonly state = ref<ScreenState>('INITIAL');
    readonly errorMessage = ref<string | null>(null);

    /** `requiredParams: datasetId` (SPEC §3.2) — deep-link dự phòng `/view/dat/200/a`. */
    readonly datasetId = ref('DS-200');

    readonly dataset = ref<DatasetDTO | null>(null);
    readonly activeTab = ref<DatasetTabId>('OVERVIEW');

    /** Hook test — bật để mock BE trả lỗi (screen chưa có HTTP thật). */
    readonly failMode = ref(false);

    /** Kết quả lần export gần nhất — phục vụ test. */
    exportResult: boolean | null = null;

    /** đích điều hướng gần nhất — phục vụ test. */
    lastNavigation: string | null = null;

    // ---- computed: flags ----
    readonly isLoading = computed(() => this.state.value === 'LOADING');
    readonly isError = computed(() => this.state.value === 'ERROR');
    readonly isExporting = computed(() => this.state.value === 'EXPORTING');
    readonly isLoaded = computed(() => this.state.value === 'LOADED');
    readonly isBusy = computed(() => this.isLoading.value || this.isExporting.value);

    /** BR-DAT200-001 — LOADED nhưng không có dataset. */
    readonly isEmpty = computed(() => this.isLoaded.value && this.dataset.value === null);

    /** BR-DAT200-007 — chỉ export khi LOADED và có dữ liệu. */
    readonly canExport = computed(() => this.isLoaded.value && this.dataset.value !== null);

    readonly statusLabel = computed(() =>
        this.isExporting.value ? DAT200_MSG.exporting : this.isLoading.value ? DAT200_MSG.loading : '',
    );

    readonly tabOptions = computed(() => TABS.map((t) => ({id: t.id, label: t.label})));

    /** BR-DAT200-005 — tỷ lệ điền = 1 − ô rỗng / tổng ô. */
    readonly fillRate = computed(() => {
        const ds = this.dataset.value;
        if (ds === null || ds.soDong === 0 || ds.soCot === 0) {
            return 100;
        }
        const total = ds.soDong * ds.soCot;
        const pct = (1 - ds.oTrong / total) * 100;
        return Math.min(Math.max(pct, 0), 100);
    });

    /** BR-DAT200-005 — dòng hợp lệ = tổng dòng − dòng trùng. */
    readonly validRows = computed(() => {
        const ds = this.dataset.value;
        if (ds === null) {
            return 0;
        }
        return Math.max(ds.soDong - ds.dongTrung, 0);
    });

    readonly qualityRows = computed<DatasetQualityMetric[]>(() => {
        const ds = this.dataset.value;
        if (ds === null) {
            return [];
        }
        return [
            {maChiSo: 'FILL_RATE', label: DAT200_MSG.fillRate, value: this.fillRate.value, unit: 'PCT'},
            {maChiSo: 'NULL_CELLS', label: DAT200_MSG.nullCells, value: ds.oTrong, unit: 'COUNT'},
            {maChiSo: 'DUP_ROWS', label: DAT200_MSG.duplicateRows, value: ds.dongTrung, unit: 'COUNT'},
            {maChiSo: 'VALID_ROWS', label: DAT200_MSG.validRows, value: this.validRows.value, unit: 'COUNT'},
        ];
    });

    /** Số trường bắt buộc — KPI tab Schema. */
    readonly requiredFieldCount = computed(
        () => this.dataset.value?.schema.filter((f) => f.batBuoc).length ?? 0,
    );

    readonly certClass = computed(() => {
        const ds = this.dataset.value;
        if (ds === null) {
            return 'cert--draft';
        }
        return ds.dongTrung === 0 && ds.oTrong === 0 ? 'cert--certified' : 'cert--draft';
    });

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
            const dto = await this.fetchDataset(this.datasetId.value);
            this.dataset.value = dto ?? null;
            this.activeTab.value = 'OVERVIEW';
            this.state.value = 'LOADED';
        } catch {
            this.dataset.value = null;
            this.state.value = 'ERROR';
            this.errorMessage.value = DAT200_MSG.error;
        }
    }

    /** BR-DAT200-008 — retry sau ERROR. */
    async onRetry(): Promise<void> {
        await this.loadData();
    }

    /** SPEC §6 — Làm mới (Z-CMD). */
    async onRefresh(): Promise<void> {
        if (this.isBusy.value) {
            return;
        }
        await this.loadData();
    }

    // ---- tabs ----
    /** BR-DAT200-006 — đổi tab không gọi BE, không đổi state. */
    setTab(tab: DatasetTabId): void {
        this.activeTab.value = tab;
    }

    /** Deep-link `?datasetId=…` (SPEC §3.2). */
    openDataset(datasetId: string): void {
        this.datasetId.value = datasetId;
        void this.loadData();
    }

    // ---- actions ----
    /** SPEC §6 — Xuất (Z-CMD). BR-DAT200-007. */
    async onExport(): Promise<void> {
        if (!this.canExport.value) {
            return;
        }

        const id = this.datasetId.value;
        this.state.value = 'EXPORTING';
        this.errorMessage.value = null;

        try {
            const ok = await this.exportDataset(id);
            this.exportResult = ok;
            this.state.value = 'LOADED';
            if (!ok) {
                this.errorMessage.value = DAT200_MSG.exportFail;
            }
        } catch {
            this.exportResult = false;
            this.state.value = 'ERROR';
            this.errorMessage.value = DAT200_MSG.error;
        }
    }

    /** SPEC §6 — Quay lại DAT-001 (deep-link dự phòng mở DAT-001 với tab tương ứng). */
    onBack(): void {
        this.lastNavigation = 'dat/001/a';
    }

    // ---- helpers ----
    /** dd/MM/yyyy HH:mm — nhãn thời gian ở tab Tổng quan. */
    formatDateTime(iso: string): string {
        const d = new Date(iso);
        if (Number.isNaN(d.getTime())) {
            return '—';
        }
        const pad = (n: number): string => String(n).padStart(2, '0');
        return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
    }

    formatNumber(value: number): string {
        return value.toLocaleString('vi-VN');
    }

    formatMetric(metric: DatasetQualityMetric): string {
        return metric.unit === 'PCT' ? `${metric.value.toFixed(2)}%` : this.formatNumber(metric.value);
    }

    fieldRequiredLabel(field: DatasetSchemaField): string {
        return field.batBuoc ? DAT200_MSG.batBuoc : DAT200_MSG.khongBatBuoc;
    }

    // ---- internals ----
    /**
     * Mock — prototype không có API thật.
     * TODO(BE): `GET /data/datasets/{id}` (GAP-DAT200-01).
     */
    private async fetchDataset(datasetId: string): Promise<DatasetDTO | null> {
        await new Promise((resolve) => setTimeout(resolve, 120));
        if (this.failMode.value) {
            throw new Error('mock-be-failure');
        }
        const hit = DATASET_STORE[datasetId];
        if (hit === undefined) {
            return null;
        }
        return {
            ...hit,
            schema: hit.schema.filter((f) => FIELD_TYPES.includes(f.kieuDuLieu)),
            sampleColumns: [...hit.sampleColumns],
            sample: hit.sample.map((r) => ({cells: [...r.cells]})),
        };
    }

    /**
     * Mock — `GET /data/datasets/{id}/export`.
     * TODO(BE): trả file/URL thay vì boolean (GAP-DAT200-01).
     */
    private async exportDataset(datasetId: string): Promise<boolean> {
        await new Promise((resolve) => setTimeout(resolve, 120));
        return DATASET_STORE[datasetId] !== undefined;
    }
}