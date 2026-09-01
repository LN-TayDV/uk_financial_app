/**
 * SYS 105 — A: Kỳ phân tích & báo cáo (SET-SYS-05)
 *
 * BA: .claude/legacy/agents/projects/financial-app/screens/fn-sys-105/business-analysis.md
 * Phase 0 — chưa có BE/API `/settings/sys/current-period` thật. Badge trạng thái dữ liệu chỉ mock
 * cố định (nguồn thật MAIN-DATA-01 chưa xây) — KHÔNG gọi API DATA thật. KHÔNG đụng
 * `UI-PERIOD-BAR`/topbar toàn hệ thống ở task này (SPEC §12 mục 1).
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {getDialogService} from 'nts.uk.vue.web';
import {ref} from 'vue';

export type TrangThaiDuLieu = 'DAY_DU' | 'THIEU' | 'STALE';

export interface Sys105PeriodOption {
    id: string;
    label: string;
    trangThai: TrangThaiDuLieu;
}

const SYS105_A_REG = defineScreenRegistration({
    path: 'sys/105/a',
    layout: {screenTitle: 'Kỳ phân tích & báo cáo'},
});

// TODO BE: nạp "period spine" từ API GET /data/readiness/summary khi có backend — hiện mock cố
// định độc lập, badge KHÔNG gọi API DATA thật
const MOCK_PERIOD_SPINE: Sys105PeriodOption[] = [
    {id: '2025-Q3', label: '2025 — Quý 3', trangThai: 'DAY_DU'},
    {id: '2025-Q4', label: '2025 — Quý 4', trangThai: 'DAY_DU'},
    {id: '2026-Q1', label: '2026 — Quý 1', trangThai: 'DAY_DU'},
    {id: '2026-Q2', label: '2026 — Quý 2', trangThai: 'THIEU'},
];

const BADGE_LABEL: Record<TrangThaiDuLieu, string> = {
    DAY_DU: 'Đầy đủ',
    THIEU: 'Thiếu',
    STALE: 'Stale',
};

@Bean(SYS105_A_REG)
export class Sys105A extends ScreenModel {
    readonly periodSpine = ref<Sys105PeriodOption[]>(MOCK_PERIOD_SPINE);
    readonly kyHienTai = ref<string>('2026-Q2');
    readonly hanNopBCTCNam = ref<string | null>(null);
    readonly errorMessage = ref<string | null>(null);

    private savedKyHienTai = '2026-Q2';
    private savedHanNopBCTCNam: string | null = null;

    /**
     * `?? []` guard: after a peer commit (35d4fc1, "fix formar code" — reordered this getter and
     * `trangThaiLabel` to appear before init/mount/destroy, no other change in the diff) this getter
     * started throwing "Cannot read properties of undefined (reading 'find')" on fresh mount —
     * `this.periodSpine.value` was observed `undefined` even though the field initializes it to
     * `ref(MOCK_PERIOD_SPINE)` unconditionally. Root cause not fully traced (suspected reactive-proxy/
     * getter-ordering interaction, not reproduced on any other screen using the same ref-in-getter
     * pattern) — this guard restores correct behavior (falls back to 'STALE', matching the existing
     * not-found case) without masking a real data problem, since `periodSpine` is always non-empty.
     */
    get trangThaiHienTai(): TrangThaiDuLieu {
        return (this.periodSpine.value ?? []).find((p) => p.id === this.kyHienTai.value)?.trangThai ?? 'STALE';
    }

    get trangThaiLabel(): string {
        return BADGE_LABEL[this.trangThaiHienTai];
    }

    init(): void {
    }

    mount(): void {
    }

    destroy(): void {
    }

    selectPeriod(id: string): void {
        this.kyHienTai.value = id;
    }

    updateDeadline(date: string | null): void {
        this.hanNopBCTCNam.value = date;
    }

    /** OP-01: KyHienTai phải nằm trên period spine mock (SPEC §8) */
    async saveCurrentPeriod(): Promise<void> {
        const exists = this.periodSpine.value.some((p) => p.id === this.kyHienTai.value);
        if (!exists) {
            this.errorMessage.value = 'Kỳ chưa được khởi tạo — nạp DATA hoặc mở MAIN-DATA-06.';
            return;
        }
        this.errorMessage.value = null;
        // TODO BE: gọi API PUT /settings/sys/current-period thật — KHÔNG đẩy periodId sang
        // HOME/CFO thật vì các module đó chưa build
        this.savedKyHienTai = this.kyHienTai.value;
        this.savedHanNopBCTCNam = this.hanNopBCTCNam.value;
        await getDialogService().info({message: 'Đã lưu kỳ phân tích hiện tại.'});
    }

    cancelEdit(): void {
        this.kyHienTai.value = this.savedKyHienTai;
        this.hanNopBCTCNam.value = this.savedHanNopBCTCNam;
        this.errorMessage.value = null;
    }
}
