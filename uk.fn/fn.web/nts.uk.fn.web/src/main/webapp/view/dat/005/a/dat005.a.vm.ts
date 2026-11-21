/**
 * DAT 005 — A: Dữ liệu driver kinh doanh (Forecast assumption drivers)
 *
 * Port từ `.claude/screens/prototype/src/views/dat/005/a/dat005.vm.ts` sang
 * contract `uk.vue` MVVM (`@Bean` + `ScreenModel` + `getModel('DAT005_A')`).
 *
 * Màn nạp driver vận hành (nhân sự / lượng bán / đơn giá / năng lực), tính
 * thay đổi so với kỳ trước và đánh dấu driver lỗi thời.
 *
 * Backend: mock — prototype dựng `drivers` trong `loadData()`.
 *   SPEC §7 yêu cầu `/data/forecast/drivers/*` (query / import / publish-draft)
 *   — chưa tồn tại (GAP-DAT005-01).
 *
 * Business rule (SPEC §5.2 / domain/design.md §6):
 *   - BR-DAT005-001 — `kyNhap` phải nằm trong spine kỳ (V-FCAST-01).
 *   - BR-DAT005-002 — `giaTri` driver doanh thu ≥ 0 (V-FCAST-02).
 *   - BR-DAT005-003 — `tyLeTangTruong` ∈ [-50, 200] (V-FCAST-03, WARNING).
 *   - BR-DAT005-005 — lệch lớn so với baseline → cảnh báo.
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';

// ============ Types ============

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'REFRESHING' | 'EDITING' | 'ERROR';

/** Loại driver — prototype `driverType`. */
export type DriverType = 'headcount' | 'units' | 'price' | 'capacity';

/** Trạng thái làm mới — prototype `refreshStatus`. */
export type RefreshState = 'PENDING' | 'REFRESHED';

export interface UnitDTO {
    id: string;
    ten: string;
}

/** `ForecastDriverDTO` — một dòng giả định. */
export interface DriverDTO {
    driverId: string;
    maDriver: string;
    tenDriver: string;
    loai: DriverType;
    giaTri: number;
    donVi: string;
    /** Giá trị kỳ trước — `null` khi không có (BR-DAT005-003 guard). */
    kyTruoc: number | null;
    capNhatLanCuoi: string;
    /** Dữ liệu quá hạn làm mới. */
    stale: boolean;
}

/** `DriverRefreshDTO` — kết quả làm mới. */
export interface DriverRefreshDTO {
    driverType: DriverType;
    refreshedAt: string;
    status: 'OK' | 'STALE' | 'ERROR';
}

/** `nts-combo-box` — `Record<string, string | number | boolean | null>[]`. */
export type SelectOption = Record<string, string | number | boolean | null>;

// ============ Constants ============

export const DAT005_MSG = {
    title: 'DAT005A_1',
    list: 'DAT005A_2',
    code: 'DAT005A_3',
    name: 'DAT005A_4',
    refresh: 'DAT005A_5',
    edit: 'DAT005A_6',
    export: 'DAT005A_7',
    empty: 'DAT005A_8',
    error: 'DAT005A_9',
    headcount: 'DAT005A_10',
    units: 'DAT005A_11',
    price: 'DAT005A_12',
    capacity: 'DAT005A_13',
    allUnits: 'DAT005A_14',
    value: 'DAT005A_15',
    changePct: 'DAT005A_16',
    stale: 'DAT005A_17',
    pending: 'DAT005A_18',
    refreshed: 'DAT005A_19',
} as const;

export const DEFAULT_PERIOD = '2026-Q2';

export const DEFAULT_DRIVER_TYPE: DriverType = 'headcount';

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

/** BR-DAT005-003 — biên % tăng trưởng cho phép. */
export const GROWTH_MIN = -50;
export const GROWTH_MAX = 200;

const DAT005_REG = defineScreenRegistration({
    path: 'dat/005/a',
    layout: {screenTitle: 'DAT 005'},
});

// ============ ViewModel ============

@Bean(DAT005_REG)
export class Dat005A extends ScreenModel {
    // ---- state ----
    readonly state = ref<ScreenState>('INITIAL');
    readonly driverType = ref<DriverType>(DEFAULT_DRIVER_TYPE);
    readonly unitId = ref('');
    readonly periodId = ref(DEFAULT_PERIOD);
    readonly drivers = ref<DriverDTO[]>([]);
    readonly refreshStatus = ref<RefreshState>('PENDING');
    readonly refreshedAt = ref<string | null>(null);
    readonly errorMessage = ref<string | null>(null);

    readonly units: readonly UnitDTO[] = [
        {id: 'u1', ten: 'Chi nhánh Hà Nội'},
        {id: 'u2', ten: 'Chi nhánh TP.HCM'},
        {id: 'u3', ten: 'Chi nhánh Đà Nẵng'},
    ];

    // ---- options ----
    readonly typeOptions = computed<SelectOption[]>(() => [
        {text: DAT005_MSG.headcount, value: 'headcount'},
        {text: DAT005_MSG.units, value: 'units'},
        {text: DAT005_MSG.price, value: 'price'},
        {text: DAT005_MSG.capacity, value: 'capacity'},
    ]);

    readonly unitOptions = computed<SelectOption[]>(() => [
        {text: DAT005_MSG.allUnits, value: ''},
        ...this.units.map((u) => ({text: u.ten, value: u.id})),
    ]);

    readonly periodOptions = computed<SelectOption[]>(() => PERIODS.map((p) => ({text: p, value: p})));

    // ---- computed: flags ----
    readonly isLoading = computed(() => this.state.value === 'LOADING');
    readonly isRefreshing = computed(() => this.state.value === 'REFRESHING');
    readonly isEditing = computed(() => this.state.value === 'EDITING');
    readonly isError = computed(() => this.state.value === 'ERROR');
    readonly isRefreshed = computed(() => this.refreshStatus.value === 'REFRESHED');

    readonly isEmpty = computed(
        () => !this.isLoading.value && !this.isError.value && this.drivers.value.length === 0,
    );

    // ---- computed: dữ liệu ----
    /** BR-DAT005-001 — chỉ dòng của loại driver đang chọn. */
    readonly filteredDrivers = computed(() =>
        this.drivers.value.filter((d) => d.loai === this.driverType.value),
    );

    readonly driverValue = computed(() => this.filteredDrivers.value.reduce((sum, d) => sum + d.giaTri, 0));

    /** BR-DAT005-003 — % thay đổi so với kỳ trước; 0 khi không có baseline. */
    readonly changePct = computed(() => {
        const cur = this.filteredDrivers.value.reduce((sum, d) => sum + d.giaTri, 0);
        const prev = this.filteredDrivers.value.reduce((sum, d) => sum + (d.kyTruoc ?? 0), 0);

        return prev === 0 ? 0 : ((cur - prev) / prev) * 100;
    });

    /** BR-DAT005-005 — có driver nào lệch biên tăng trưởng. */
    readonly growthBreach = computed(() =>
        this.filteredDrivers.value.some((d) => {
            const pct = this.growthPctOf(d);
            return pct !== null && (pct < GROWTH_MIN || pct > GROWTH_MAX);
        }),
    );

    readonly staleDrivers = computed(() => this.filteredDrivers.value.filter((d) => d.stale));

    readonly staleDriver = computed(() => this.staleDrivers.value.length > 0);

    readonly selectedUnit = computed(() => this.units.find((u) => u.id === this.unitId.value)?.ten ?? '');

    readonly certLabel = computed(() => (this.isRefreshed.value ? DAT005_MSG.refreshed : DAT005_MSG.pending));

    readonly certClass = computed(() => (this.isRefreshed.value ? 'cert--certified' : 'cert--draft'));

    /** Nhãn "+x.x%" / "-x.x%" cho KPI. */
    readonly changePctLabel = computed(() => {
        const pct = this.changePct.value;
        return `${pct >= 0 ? '+' : ''}${pct.toFixed(1)}%`;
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
            this.drivers.value = await this.fetchDrivers(this.driverType.value);
            this.refreshStatus.value = 'REFRESHED';
            this.refreshedAt.value = new Date().toISOString();
            this.state.value = 'LOADED';
        } catch {
            this.state.value = 'ERROR';
            this.errorMessage.value = DAT005_MSG.error;
        }
    }

    async onRetry(): Promise<void> {
        await this.loadData();
    }

    async onDriverTypeChange(raw: unknown): Promise<void> {
        this.driverType.value = this.normalizeDriverType(raw);
        await this.loadData();
    }

    async onUnitChange(raw: unknown): Promise<void> {
        this.unitId.value = typeof raw === 'string' ? raw : '';
    }

    async onPeriodChange(raw: unknown): Promise<void> {
        this.periodId.value = typeof raw === 'string' && raw.length > 0 ? raw : DEFAULT_PERIOD;
        await this.loadData();
    }

    // ---- actions ----
    /** Prototype `refreshDriver()` — làm mới driver đang xem. */
    async onRefreshDriver(): Promise<void> {
        if (this.isLoading.value || this.isError.value) {
            return;
        }

        this.state.value = 'REFRESHING';

        try {
            const result = await this.refreshDrivers(this.driverType.value);

            this.drivers.value = this.drivers.value.map((d) =>
                d.loai === result.driverType ? {...d, stale: result.status === 'STALE'} : d,
            );
            this.refreshStatus.value = 'REFRESHED';
            this.refreshedAt.value = result.refreshedAt;
            this.state.value = 'LOADED';
        } catch {
            this.state.value = 'ERROR';
            this.errorMessage.value = DAT005_MSG.error;
        }
    }

    /** Prototype `editDriver()` — mở chế độ chỉnh sửa. */
    onEditDriver(): void {
        this.state.value = 'EDITING';
    }

    /** Thoát chế độ chỉnh sửa. */
    onCancelEdit(): void {
        this.state.value = 'LOADED';
    }

    /** Prototype `exportDriver()` — xuất dữ liệu driver. */
    onExportDriver(): void {
        this.navigate(DAT005_MSG.export);
    }

    // ---- helpers ----
    /** BR-DAT005-003 — % tăng trưởng của một dòng; `null` khi không có baseline. */
    growthPctOf(driver: DriverDTO): number | null {
        if (driver.kyTruoc === null || driver.kyTruoc === 0) {
            return null;
        }

        return ((driver.giaTri - driver.kyTruoc) / driver.kyTruoc) * 100;
    }

    /** Class dòng lỗi thời. */
    rowClass(driver: DriverDTO): string {
        return driver.stale ? 'dat005-row--stale' : '';
    }

    /** Format số theo kiểu Việt Nam. */
    formatAmount(value: number): string {
        return value.toLocaleString('vi-VN');
    }

    /** Giá trị kỳ trước — `—` khi không có. */
    formatPrior(driver: DriverDTO): string {
        return driver.kyTruoc === null ? '—' : this.formatAmount(driver.kyTruoc);
    }

    /** Điều hướng nội bộ — thay bằng router khi có shell thật. */
    private navigate(target: string): void {
        this.lastNavigation = target;
    }

    /** đích điều hướng gần nhất — phục vụ test. */
    lastNavigation: string | null = null;

    /** Chuẩn hoá giá trị chọn từ `nts-combo-box`. */
    private normalizeDriverType(raw: unknown): DriverType {
        return raw === 'units' || raw === 'price' || raw === 'capacity' ? raw : 'headcount';
    }

    /**
     * Mock — prototype `loadData()`.
     * TODO(BE): thay bằng `GET /data/forecast/drivers`.
     */
    private async fetchDrivers(loai: DriverType): Promise<DriverDTO[]> {
        await new Promise((resolve) => setTimeout(resolve, 300));

        return MOCK_DRIVERS.filter((d) => d.loai === loai).map((d) => ({...d}));
    }

    /**
     * Mock — prototype `refreshDriver()`.
     * TODO(BE): thay bằng `POST /data/forecast/drivers/refresh`.
     */
    private async refreshDrivers(loai: DriverType): Promise<DriverRefreshDTO> {
        await new Promise((resolve) => setTimeout(resolve, 400));

        const stillStale = MOCK_DRIVERS.some((d) => d.loai === loai && d.stale);

        return {
            driverType: loai,
            refreshedAt: new Date().toISOString(),
            status: stillStale ? 'STALE' : 'OK',
        };
    }
}

// ============ Mock data ============

/** Mock driver — prototype `loadData()`. */
export const MOCK_DRIVERS: readonly DriverDTO[] = [
    {
        driverId: 'drv-hc-001',
        maDriver: 'HC001',
        tenDriver: 'Số lượng nhân viên',
        loai: 'headcount',
        giaTri: 145,
        donVi: 'người',
        kyTruoc: 140,
        capNhatLanCuoi: '30/05/2026',
        stale: false,
    },
    {
        driverId: 'drv-un-002',
        maDriver: 'UN002',
        tenDriver: 'Lượng bán sản phẩm',
        loai: 'units',
        giaTri: 8_500,
        donVi: 'chiếc',
        kyTruoc: 7_800,
        capNhatLanCuoi: '29/05/2026',
        stale: false,
    },
    {
        driverId: 'drv-pr-003',
        maDriver: 'PR003',
        tenDriver: 'Đơn giá trung bình',
        loai: 'price',
        giaTri: 1_250_000,
        donVi: 'VND',
        kyTruoc: 1_200_000,
        capNhatLanCuoi: '28/05/2026',
        stale: true,
    },
    {
        driverId: 'drv-cp-004',
        maDriver: 'CP004',
        tenDriver: 'Công suất tối đa',
        loai: 'capacity',
        giaTri: 12_000,
        donVi: 'sản phẩm/tháng',
        kyTruoc: null,
        capNhatLanCuoi: '27/05/2026',
        stale: false,
    },
];