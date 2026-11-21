/**
 * SYS 104 — A: Phân quyền màn hình (Screen permission matrix)
 *
 * Pattern học từ `.claude/screens/prototype/src/views/sys/104/a/sys104.vm.ts`
 * (matrix cycle + locked QTV column), port sang contract `uk.vue` MVVM:
 * `@Bean` + `ScreenModel` + `getModel('SYS104_A')`.
 *
 * Capability: C3 — `ScreenPermissionMatrix`.
 * Contract:   `GET/PUT /api/v1/sys/rbac` → `uk.core/fixtures/api_registry/sys-rbac.json`
 *             (`roles[]` + `matrix[{screen, KTT, CFO, GD, QTV}]`)
 * Actor:      QTV (quản trị viên) — entry point độc lập, không phải child của SYS-101.
 *
 * Business rules (`.claude/screens/SYS/SYS_DOMAIN_RESET.md` §5):
 *   - BR-SYS104-01 — cột QTV **luôn** `config`, không khoá/sửa được.
 *   - BR-SYS104-04 — chu kỳ ô quyền: `none → view → config`.
 *   - BR-SYS104-05 — HOME luôn `view` cho mọi vai trò.
 *
 * ⚠ DOMAIN_GAP-07 — invalidate session cache chưa có endpoint → chỉ cảnh báo UI.
 * ⚠ Mức `partial` / `partial-cfo` là mức riêng của contract, không thuộc chu kỳ chuẩn.
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';

// ============ Types ============

export type ScreenState =
    | 'INITIAL'
    | 'LOADING'
    | 'LOADED'
    | 'DIRTY'
    | 'SAVING'
    | 'SAVED'
    | 'ERROR';

/** Mức quyền theo contract. */
export type RbacLevel = 'none' | 'view' | 'config' | 'partial' | 'partial-cfo';

/** Vai trò trong ma trận. */
export type Role = 'KTT' | 'CFO' | 'GD' | 'QTV';

/** Một dòng ma trận — `screen` + mức quyền theo từng vai trò. */
export interface RbacRow {
    screen: string;
    KTT?: RbacLevel;
    CFO?: RbacLevel;
    GD?: RbacLevel;
    QTV?: RbacLevel;
}

export interface RbacResponse {
    roles?: Role[];
    matrix?: Array<Record<string, unknown>>;
}

// ============ Constants ============

export const SYS_API_BASE = '/api/v1/sys';

export const ROLES: readonly Role[] = ['KTT', 'CFO', 'GD', 'QTV'];

/** BR-SYS104-01 — vai trò không được sửa ô quyền. */
export const LOCKED_ROLE: Role = 'QTV';
export const LOCKED_LEVEL: RbacLevel = 'config';

/** BR-SYS104-04 — chu kỳ ô quyền. */
export const CYCLE_ORDER: readonly RbacLevel[] = ['none', 'view', 'config'];

/** Mức đặc biệt — không thuộc chu kỳ, giữ nguyên khi sửa ô khác. */
export const SPECIAL_LEVELS: readonly RbacLevel[] = ['partial', 'partial-cfo'];

export const SYS104_MSG = {
    loading: 'SYS104_LOADING',
    error: 'SYS104_ERROR',
    saved: 'SYS104_SAVED',
    saveFailed: 'SYS104_ERROR_RETRY',
    sectionMatrix: 'SYS104_SECTION_MATRIX',
    colScreen: 'SYS104_COL_SCREEN',
    hint: 'SYS104_HINT',
    locked: 'SYS104_LOCKED',
    sessionNotice: 'SYS104_SESSION_NOTICE',
    restore: 'SYS104_RESTORE',
    levelNone: 'SYS104_LEVEL_NONE',
    levelView: 'SYS104_LEVEL_VIEW',
    levelConfig: 'SYS104_LEVEL_CONFIG',
    levelPartial: 'SYS104_LEVEL_PARTIAL',
    levelPartialCfo: 'SYS104_LEVEL_PARTIAL_CFO',
    roleKtt: 'SYS104_ROLE_KTT',
    roleCfo: 'SYS104_ROLE_CFO',
    roleGd: 'SYS104_ROLE_GD',
    roleQtv: 'SYS104_ROLE_QTV',
} as const;

const SYS104_A_REG = defineScreenRegistration({
    path: 'sys/104/a',
    layout: {screenTitle: 'SYS 104'},
});

// ============ ViewModel ============

@Bean(SYS104_A_REG)
export class Sys104A extends ScreenModel {
    // ---- state ----
    readonly state = ref<ScreenState>('INITIAL');
    readonly matrix = ref<RbacRow[]>([]);
    readonly roles = ref<Role[]>([...ROLES]);
    readonly hasChanges = ref(false);
    readonly loadError = ref<string | null>(null);
    readonly saveError = ref<string | null>(null);

    private originalMatrix: RbacRow[] = [];

    // ---- options ----
    /** Các mức có thể chọn cho ô thường (không gồm mức đặc biệt). */
    readonly levelOptions: Array<Record<string, string>> = CYCLE_ORDER.map((level) => ({
        value: level,
        text: this.levelKey(level),
    }));

    // ---- computed ----
    readonly isLoading = computed(() => this.state.value === 'LOADING');
    readonly isSaving = computed(() => this.state.value === 'SAVING');
    readonly isError = computed(() => this.state.value === 'ERROR');
    readonly isSaved = computed(() => this.state.value === 'SAVED');

    readonly canSave = computed(
        () =>
            (this.state.value === 'LOADED' || this.state.value === 'DIRTY') && this.hasChanges.value,
    );

    /** Băng lỗi hiện hành — load hay save. */
    readonly activeError = computed(() => this.saveError.value ?? this.loadError.value);

    // ---- labels ----
    /** Key i18n của nhãn một mức quyền. */
    levelKey(level: RbacLevel): string {
        switch (level) {
            case 'none':
                return SYS104_MSG.levelNone;
            case 'view':
                return SYS104_MSG.levelView;
            case 'config':
                return SYS104_MSG.levelConfig;
            case 'partial':
                return SYS104_MSG.levelPartial;
            case 'partial-cfo':
                return SYS104_MSG.levelPartialCfo;
        }
    }

    /** Key i18n của nhãn một vai trò. */
    roleKey(role: Role): string {
        switch (role) {
            case 'KTT':
                return SYS104_MSG.roleKtt;
            case 'CFO':
                return SYS104_MSG.roleCfo;
            case 'GD':
                return SYS104_MSG.roleGd;
            case 'QTV':
                return SYS104_MSG.roleQtv;
        }
    }

    /** BR-SYS104-01 — cột QTV bị khoá. */
    isLocked(role: Role): boolean {
        return role === LOCKED_ROLE;
    }

    /** BR-SYS104-01 — ô QTV luôn `config`. */
    cellLevel(row: RbacRow, role: Role): RbacLevel {
        if (role === LOCKED_ROLE) {
            return LOCKED_LEVEL;
        }
        return (row[role] as RbacLevel) ?? 'none';
    }

    // ---- lifecycle ----
    init(): void {}

    mount(): void {
        void this.loadData();
    }

    destroy(): void {}

    // ---- data ----
    /** GET /api/v1/sys/rbac */
    async loadData(): Promise<void> {
        this.state.value = 'LOADING';
        this.loadError.value = null;
        this.saveError.value = null;

        try {
            const raw = await this.request('GET');
            const doc = (raw ?? {}) as RbacResponse;
            const rows = this.toRows(doc.matrix ?? []);

            this.matrix.value = rows;
            this.originalMatrix = this.cloneMatrix(rows);
            if (Array.isArray(doc.roles) && doc.roles.length > 0) {
                this.roles.value = [...doc.roles];
            }
            this.hasChanges.value = false;
            this.state.value = 'LOADED';
        } catch {
            this.loadError.value = SYS104_MSG.error;
            this.state.value = 'ERROR';
        }
    }

    async onRetry(): Promise<void> {
        await this.loadData();
    }

    // ---- actions ----
    /** BR-SYS104-04 — chu kỳ none → view → config → none. */
    cyclePermission(row: RbacRow, role: Role): void {
        if (this.isLocked(role)) {
            return;
        }
        const current = this.cellLevel(row, role);
        const idx = CYCLE_ORDER.indexOf(current);
        const next = idx === -1 ? CYCLE_ORDER[0] : CYCLE_ORDER[(idx + 1) % CYCLE_ORDER.length];
        this.setLevel(row, role, next);
    }

    /** BR-SYS104-01 — không cho sửa cột QTV. */
    setLevel(row: RbacRow, role: Role, level: RbacLevel): void {
        if (this.isLocked(role)) {
            return;
        }
        row[role] = level;
        this.markDirty();
    }

    /** BR-SYS104-05 — HOME luôn `view` cho mọi vai trò. */
    normalizeHomeRow(): void {
        const home = this.matrix.value.find((r) => r.screen === 'HOME');
        if (!home) {
            return;
        }
        for (const role of ROLES) {
            home[role] = 'view';
        }
        this.markDirty();
    }

    /** Test-only — xem snapshot gốc để debug. */
    originalMatrixSnapshot(): RbacRow[] {
        return this.originalMatrix;
    }

    /**
     * Khôi phục ma trận về trạng thái lúc nạp.
     * Ghi tại chỗ trên từng row (giữ nguyên reference) để binding trong template
     * không bị thay đổi identity — tránh re-render toàn bảng.
     */
    restoreOriginal(): void {
        const original = this.cloneMatrix(this.originalMatrix);
        const current = this.matrix.value;

        for (let i = 0; i < current.length; i++) {
            const target = current[i];
            const source = original[i];
            if (!source) {
                continue;
            }
            for (const role of ROLES) {
                target[role] = source[role] ?? 'none';
            }
        }
        this.matrix.value.splice(
            0,
            current.length,
            ...current.slice(0, original.length),
        );

        this.hasChanges.value = false;
        this.state.value = 'LOADED';
    }

    // ---- save ----
    /** PUT /api/v1/sys/rbac */
    async onSave(): Promise<boolean> {
        this.state.value = 'SAVING';
        this.saveError.value = null;

        try {
            const payload = this.matrix.value.map((row) => {
                const out: Record<string, unknown> = {screen: row.screen};
                for (const role of ROLES) {
                    out[role] = this.cellLevel(row, role);
                }
                return out;
            });

            const raw = await this.request('PUT', {matrix: payload});
            const doc = (raw ?? {}) as RbacResponse;

            // BE replace toàn bộ data → chỉ nhận ma trận nếu BE echo lại có dòng.
            const echoed = this.toRows(doc.matrix ?? []);
            if (echoed.length > 0) {
                this.matrix.value = echoed;
            }
            this.originalMatrix = this.cloneMatrix(this.matrix.value);
            this.hasChanges.value = false;
            this.state.value = 'SAVED';
            return true;
        } catch {
            this.saveError.value = SYS104_MSG.saveFailed;
            this.state.value = 'ERROR';
            return false;
        }
    }

    async onCancel(): Promise<void> {
        this.restoreOriginal();
    }

    // ---- helpers ----
    private markDirty(): void {
        this.hasChanges.value = true;
        this.state.value = 'DIRTY';
    }

    private toRows(entries: Array<Record<string, unknown>>): RbacRow[] {
        return entries.map((e) => {
            const row: RbacRow = {screen: String(e.screen ?? '')};
            for (const role of ROLES) {
                const raw = e[role];
                if (typeof raw === 'string') {
                    row[role] = raw as RbacLevel;
                }
            }
            return row;
        });
    }

    private cloneMatrix(rows: RbacRow[]): RbacRow[] {
        return rows.map((r) => ({...r}));
    }

    /**
     * Một cửa gọi BE — dev-proxy route `/api/v1` về Django :8082.
     * Không dùng `ajax()` của vue-ui vì helper đó luôn POST.
     */
    private async request(method: 'GET' | 'PUT', body?: unknown): Promise<unknown> {
        const res = await fetch(`${SYS_API_BASE}/rbac`, {
            method,
            headers: {'Content-Type': 'application/json'},
            ...(body === undefined ? {} : {body: JSON.stringify(body)}),
        });
        if (!res.ok) {
            throw new Error(`[SYS104] ${res.status} ${res.statusText}`);
        }
        const text = await res.text();
        return text ? (JSON.parse(text) as unknown) : {};
    }
}