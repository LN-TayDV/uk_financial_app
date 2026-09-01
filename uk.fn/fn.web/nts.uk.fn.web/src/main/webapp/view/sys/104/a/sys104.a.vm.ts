/**
 * SYS 104 — A: Phân quyền màn hình (SET-SYS-04)
 *
 * BA: .claude/legacy/agents/projects/financial-app/screens/fn-sys-104/business-analysis.md
 * Phase 0 — chưa có BE/API `/settings/sys/permissions` thật, KHÔNG đụng cơ chế RBAC thật của
 * `uk.core`. Ma trận 8 module × 4 vai trò (KTT/CFO/GD/QTV) — QTV luôn "Cấu hình", không được tự
 * thu hẹp (SPEC §8 mục 1).
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {getDialogService} from 'nts.uk.vue.web';
import {ref} from 'vue';

export type PermissionLevel = 'khong' | 'xem' | 'cauhinh';
export type PermissionRole = 'ktt' | 'cfo' | 'gd' | 'qtv';
export type PermissionModuleCode = 'HOME' | 'CFO' | 'FORM' | 'CF' | 'APAR' | 'DATA' | 'GOV' | 'SET';

export interface Sys104MatrixRow {
    module: PermissionModuleCode;
    label: string;
    ktt: PermissionLevel;
    cfo: PermissionLevel;
    gd: PermissionLevel;
    qtv: PermissionLevel;
}

const SYS104_A_REG = defineScreenRegistration({
    path: 'sys/104/a',
    layout: {screenTitle: 'Phân quyền màn hình'},
});

/**
 * Ma trận mặc định — đúng 8 dòng module theo SPEC §5 + §12 mục 2 (bổ sung APAR):
 * KTT DATA=Cấu hình; CFO CFO-*=Cấu hình; GD=Xem (không vào SET theo user story §2); QTV=Cấu hình
 * mọi module. Module thứ 8 (ngoài HOME/CFO/FORM/CF/APAR/DATA/SET) lấy GOV (Tuân thủ & Quản trị) —
 * mock cấp module, chưa xuống 41 màn thật.
 */
function buildDefaultMatrix(): Sys104MatrixRow[] {
    return [
        {module: 'HOME', label: 'Trang chủ (HOME)', ktt: 'xem', cfo: 'xem', gd: 'xem', qtv: 'cauhinh'},
        {module: 'CFO', label: 'Phân tích CFO', ktt: 'xem', cfo: 'cauhinh', gd: 'xem', qtv: 'cauhinh'},
        {module: 'FORM', label: 'Nhập liệu BCTC (FORM)', ktt: 'cauhinh', cfo: 'xem', gd: 'xem', qtv: 'cauhinh'},
        {module: 'CF', label: 'Dòng tiền (CF)', ktt: 'cauhinh', cfo: 'xem', gd: 'xem', qtv: 'cauhinh'},
        {module: 'APAR', label: 'Công nợ AP/AR (APAR)', ktt: 'xem', cfo: 'cauhinh', gd: 'xem', qtv: 'cauhinh'},
        {module: 'DATA', label: 'Dữ liệu (DATA)', ktt: 'cauhinh', cfo: 'xem', gd: 'xem', qtv: 'cauhinh'},
        {module: 'GOV', label: 'Tuân thủ & Quản trị (GOV)', ktt: 'xem', cfo: 'xem', gd: 'xem', qtv: 'cauhinh'},
        {module: 'SET', label: 'Cài đặt hệ thống (SET)', ktt: 'khong', cfo: 'khong', gd: 'khong', qtv: 'cauhinh'},
    ];
}

function cloneMatrix(matrix: Sys104MatrixRow[]): Sys104MatrixRow[] {
    return matrix.map((row) => ({...row}));
}

@Bean(SYS104_A_REG)
export class Sys104A extends ScreenModel {
    // TODO BE: nạp từ API GET /settings/sys/permissions khi có backend — hiện mock cố định
    readonly matrix = ref<Sys104MatrixRow[]>(buildDefaultMatrix());
    readonly errorMessage = ref<string | null>(null);
    readonly roles: { key: PermissionRole; label: string }[] = [
        {key: 'ktt', label: 'KTT'},
        {key: 'cfo', label: 'CFO'},
        {key: 'gd', label: 'GD'},
        {key: 'qtv', label: 'QTV'},
    ];
    readonly levelOptions: { value: PermissionLevel; text: string }[] = [
        {value: 'khong', text: 'Không'},
        {value: 'xem', text: 'Xem'},
        {value: 'cauhinh', text: 'Cấu hình'},
    ];
    private readonly defaultMatrix: Sys104MatrixRow[] = buildDefaultMatrix();
    private originalMatrix: Sys104MatrixRow[] = buildDefaultMatrix();

    init(): void {
    }

    mount(): void {
    }

    destroy(): void {
    }

    getPermission(module: PermissionModuleCode, role: PermissionRole): PermissionLevel {
        return this.matrix.value.find((r) => r.module === module)?.[role] ?? 'khong';
    }

    /** OP-01: chặn thu hẹp quyền QTV — QTV luôn phải là "Cấu hình" (SPEC §8 mục 1) */
    updatePermission(module: PermissionModuleCode, role: PermissionRole, raw: string | number | boolean | null): void {
        const value = raw as PermissionLevel;
        if (role === 'qtv' && value !== 'cauhinh') {
            this.errorMessage.value = 'Không thể thu hẹp quyền QTV — QTV luôn giữ mức Cấu hình.';
            return;
        }
        const row = this.matrix.value.find((r) => r.module === module);
        if (!row) return;
        this.errorMessage.value = null;
        row[role] = value;
    }

    /** OP-02: Lưu ma trận — chốt làm baseline mới cho Hủy lần sau */
    async savePermissionMatrix(): Promise<void> {
        const violatesQtv = this.matrix.value.some((r) => r.qtv !== 'cauhinh');
        if (violatesQtv) {
            this.errorMessage.value = 'Không thể thu hẹp quyền QTV — QTV luôn giữ mức Cấu hình.';
            return;
        }
        this.errorMessage.value = null;
        // TODO BE: gọi API PUT /settings/sys/permissions thật thay vì lưu vào snapshot cục bộ
        this.originalMatrix = cloneMatrix(this.matrix.value);
        await getDialogService().info({message: 'Đã lưu ma trận phân quyền.'});
    }

    /** OP-03: Khôi phục mặc định — reset toàn bộ về ma trận factory */
    restoreDefaultMatrix(): void {
        this.matrix.value = cloneMatrix(this.defaultMatrix);
        this.errorMessage.value = null;
    }

    /** OP-04: Hủy — khôi phục về ma trận trước khi sửa lần này (baseline đã lưu gần nhất) */
    cancelEdit(): void {
        this.matrix.value = cloneMatrix(this.originalMatrix);
        this.errorMessage.value = null;
    }
}
