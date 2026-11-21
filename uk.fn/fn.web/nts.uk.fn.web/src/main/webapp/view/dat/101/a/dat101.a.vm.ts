/**
 * DAT 101 — A: Kết nối nguồn dữ liệu
 *
 * Port từ prototype `.claude/screens/prototype/src/views/dat/101/a/dat101.vm.ts`
 * sang contract `uk.vue` MVVM (`@Bean` + `ScreenModel` + `getModel('DAT101_A')`).
 *
 * Nguồn dữ liệu: mock của prototype — CHƯA có BE thật cho danh mục kết nối
 * (`/sys/tax`, `/sys/rbac`… chưa tồn tại; xem `fn.ctx` chỉ có `/sys/enterprise`).
 * Khi BE có contract thật, thay `MOCK_CONNECTIONS` bằng `request()`.
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';

// ============ Types ============

export type ScreenState =
    | 'INITIAL'
    | 'LOADING'
    | 'LOADED'
    | 'TESTING_ALL'
    | 'ADDING'
    | 'ERROR';

export type ConnectionKind = 'api' | 'sftp' | 'database' | 'file';

export type ConnectionStatus = 'ACTIVE' | 'INACTIVE' | 'ERROR';

export interface ConnectionDTO {
    id: string;
    ten: string;
    loai: ConnectionKind;
    host: string;
    port: number;
    status: ConnectionStatus;
    lanKiemTra: string;
}

export interface ToastItem {
    id: number;
    message: string;
    isError: boolean;
}

/** `nts-combo-box` — `Record<string, string | number | boolean | null>[]`. */
export type SelectOption = Record<string, string | number | boolean | null>;

export type ConnTypeFilter = ConnectionKind | 'all';

export type ConnStatusFilter = 'all' | 'active' | 'inactive' | 'error';

// ============ Constants ============

/** Nhãn thông báo — prototype dùng chuỗi tiếng Việt trực tiếp. */
export const DAT101_MSG = {
    summaryOk: 'Có kết nối dữ liệu',
    summaryStale: 'Có kết nối cần kiểm tra',
    loaded: 'Đã tải danh sách kết nối',
    loadFailed: 'Không tải được kết nối',
    addOpened: 'Mở form thêm kết nối',
    testAllDone: 'Đã kiểm tra tất cả kết nối',
    refreshed: 'Đã làm mới kết nối',
    testing: 'Đang kiểm tra kết nối',
    empty: 'Không có kết nối nào.',
} as const;

export const CONN_TYPE_OPTIONS: SelectOption[] = [
    {value: 'all', text: 'Tất cả'},
    {value: 'api', text: 'API'},
    {value: 'sftp', text: 'SFTP'},
    {value: 'database', text: 'Cơ sở dữ liệu'},
    {value: 'file', text: 'File'},
];

export const CONN_STATUS_OPTIONS: SelectOption[] = [
    {value: 'all', text: 'Tất cả'},
    {value: 'active', text: 'Hoạt động'},
    {value: 'inactive', text: 'Không hoạt động'},
    {value: 'error', text: 'Lỗi'},
];

/** Nhãn trạng thái hiển thị trên badge. */
export const CONN_STATUS_LABEL: Record<ConnectionStatus, string> = {
    ACTIVE: 'Hoạt động',
    INACTIVE: 'Không hoạt động',
    ERROR: 'Lỗi',
};

/** Nhãn loại kết nối hiển thị trên bảng. */
export const CONN_KIND_LABEL: Record<ConnectionKind, string> = {
    api: 'API',
    sftp: 'SFTP',
    database: 'Cơ sở dữ liệu',
    file: 'File',
};

/** Mock — prototype không có BE cho danh mục kết nối. */
const MOCK_CONNECTIONS: ConnectionDTO[] = [
    {
        id: 'c1',
        ten: 'ERP Việt Nam',
        loai: 'api',
        host: 'erp.vn.com',
        port: 443,
        status: 'ACTIVE',
        lanKiemTra: '30/05/2026',
    },
    {
        id: 'c2',
        ten: 'Ngân hàng VCB',
        loai: 'sftp',
        host: 'sftp.vcb.vn',
        port: 22,
        status: 'ACTIVE',
        lanKiemTra: '29/05/2026',
    },
    {
        id: 'c3',
        ten: 'AR/AP Hub',
        loai: 'database',
        host: 'db.arap.local',
        port: 5432,
        status: 'ERROR',
        lanKiemTra: '28/05/2026',
    },
    {
        id: 'c4',
        ten: 'Driver File',
        loai: 'file',
        host: 'fileshare/drivers',
        port: 0,
        status: 'INACTIVE',
        lanKiemTra: '27/05/2026',
    },
];

const DAT101_A_REG = defineScreenRegistration({
    path: 'dat/101/a',
    layout: {screenTitle: 'DAT 101'},
});

// ============ ViewModel ============

@Bean(DAT101_A_REG)
export class Dat101A extends ScreenModel {
    // ---- state ----
    readonly state = ref<ScreenState>('INITIAL');
    readonly connType = ref<ConnTypeFilter>('all');
    readonly connStatus = ref<ConnStatusFilter>('all');

    readonly connections = ref<ConnectionDTO[]>([]);
    readonly connSummary = ref<string>(DAT101_MSG.summaryOk);
    readonly toastList = ref<ToastItem[]>([]);

    // ---- options ----
    readonly connTypeOptions = CONN_TYPE_OPTIONS;
    readonly connStatusOptions = CONN_STATUS_OPTIONS;

    /** Bộ đếm toast — chỉ dùng nội bộ VM. */
    private toastCounter = 0;

    /** Ảnh chụp lần kiểm tra gần nhất — so sánh để đổi nhãn tóm tắt. */
    private lastCheckedAt = '';

    // ---- computed ----
    readonly activeCount = computed(
        () => this.connections.value.filter((c) => c.status === 'ACTIVE').length,
    );

    readonly errorCount = computed(
        () => this.connections.value.filter((c) => c.status === 'ERROR').length,
    );

    readonly filteredConnections = computed(() => {
        const {connType, connStatus} = this;
        let result = this.connections.value;

        if (connType.value !== 'all') {
            result = result.filter((c) => c.loai === connType.value);
        }
        if (connStatus.value === 'active') {
            result = result.filter((c) => c.status === 'ACTIVE');
        } else if (connStatus.value === 'inactive') {
            result = result.filter((c) => c.status === 'INACTIVE');
        } else if (connStatus.value === 'error') {
            result = result.filter((c) => c.status === 'ERROR');
        }

        return result;
    });

    readonly certClass = computed(() =>
        this.errorCount.value === 0 ? 'cert--certified' : 'cert--draft',
    );

    readonly isLoading = computed(() => this.state.value === 'LOADING');
    readonly isError = computed(() => this.state.value === 'ERROR');
    readonly isEmpty = computed(() => this.state.value === 'LOADED' && this.connections.value.length === 0);

    // ---- lifecycle ----
    init(): void {}

    mount(): void {
        void this.loadData();
    }

    destroy(): void {
        // Không có timer/listener để dọn.
    }

    // ---- data ----
    /** Nạp danh sách kết nối — hiện tại là mock của prototype. */
    async loadData(): Promise<void> {
        this.state.value = 'LOADING';

        try {
            await new Promise((r) => setTimeout(r, 400));
            this.connections.value = MOCK_CONNECTIONS.map((c) => ({...c}));
            this.refreshSummary();
            this.state.value = 'LOADED';
        } catch {
            this.state.value = 'ERROR';
            this.showToast(DAT101_MSG.loadFailed, true);
        }
    }

    // ---- filters ----
    onConnTypeChange(raw: string | number | boolean | null): void {
        const next = String(raw ?? 'all') as ConnTypeFilter;
        if (next !== this.connType.value) {
            this.connType.value = next;
            this.refreshSummary();
        }
    }

    onConnStatusChange(raw: string | number | boolean | null): void {
        const next = String(raw ?? 'all') as ConnStatusFilter;
        if (next !== this.connStatus.value) {
            this.connStatus.value = next;
            this.refreshSummary();
        }
    }

    /** Nhãn loại kết nối cho bảng. */
    kindLabel(kind: ConnectionKind): string {
        return CONN_KIND_LABEL[kind] ?? kind;
    }

    /** Nhãn trạng thái cho badge. */
    statusLabel(status: ConnectionStatus): string {
        return CONN_STATUS_LABEL[status] ?? status;
    }

    /** Lớp CSS của badge theo trạng thái. */
    statusBadgeClass(status: ConnectionStatus): string {
        if (status === 'ACTIVE') return 'badge--ok';
        if (status === 'ERROR') return 'badge--error';
        return 'badge--outline';
    }

    // ---- actions ----
    addConnection(): void {
        this.state.value = 'ADDING';
        this.showToast(DAT101_MSG.addOpened);
        // Prototype chỉ mở form — quay lại LOADED để không kẹt state.
        this.state.value = 'LOADED';
    }

    testAll(): void {
        this.state.value = 'TESTING_ALL';

        setTimeout(() => {
            this.connections.value = this.connections.value.map((c) => ({
                ...c,
                status: 'ACTIVE' as ConnectionStatus,
                lanKiemTra: '30/05/2026',
            }));
            this.lastCheckedAt = '30/05/2026';
            this.refreshSummary();
            this.state.value = 'LOADED';
            this.showToast(DAT101_MSG.testAllDone);
        }, 600);
    }

    refreshConnections(): void {
        void this.loadData();
        this.showToast(DAT101_MSG.refreshed);
    }

    testConnection(id: string): void {
        this.showToast(`${DAT101_MSG.testing} ${id}...`);
    }

    // ---- helpers ----
    /** Nạp lại tóm tắt sau khi danh sách đổi. */
    private refreshSummary(): void {
        this.connSummary.value =
            this.errorCount.value === 0 ? DAT101_MSG.summaryOk : DAT101_MSG.summaryStale;
    }

    private showToast(message: string, isError = false): void {
        const id = ++this.toastCounter;
        this.toastList.value.push({id, message, isError});
        setTimeout(() => {
            this.toastList.value = this.toastList.value.filter((t) => t.id !== id);
        }, 4000);
    }
}