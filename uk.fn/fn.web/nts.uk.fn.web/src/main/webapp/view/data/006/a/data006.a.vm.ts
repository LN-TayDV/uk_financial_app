/**
 * DATA 006 — A: Nạp lịch sử đa kỳ (bulk) (MAIN-DATA-06)
 *
 * BA: .claude/legacy/agents/projects/financial-app/screens/fn-data-006/business-analysis.md
 * Phase 0 — chưa có BE (module `data` mới, domain "new-logic"). MÀN QUAN TRỌNG NHẤT về độ đủ
 * dữ liệu (BA §10): spine 10 quý (2024-Q1 → 2026-Q2), tái dùng ĐÚNG spine của fn-data-001 —
 * 2024-Q3 = "Trống" (khớp UAT-DATA06-02 flag gap H-04), 2026-Q1 = "Thiếu" (thiếu LNST),
 * 2024-Q1/Q2 đã CERT (TrungVersion — khớp UAT-DATA06-03 chặn ghi đè H-05).
 */
import {Bean, defineScreenRegistration, ntsModal, ScreenModel} from '@common/screen';
import {getDialogService} from 'nts.uk.vue.web';
import {computed, ref} from 'vue';

export type Data006Grain = 'M' | 'Q' | 'Y';
export type Data006Validate = 'OK' | 'Thiếu' | 'Trống';

export interface Data006PeriodRow {
    periodId: string;
    dt: boolean;
    lnst: boolean;
    ts: boolean;
    vcsh: boolean;
    validate: Data006Validate;
    trungVersion: boolean; // H-05: đã CERT — chặn ghi đè, cần GOV reopen
}

const DATA006_A_REG = defineScreenRegistration({
    path: 'data/006/a',
    layout: {screenTitle: 'Nạp lịch sử đa kỳ (bulk)'},
});

const MAX_HISTORY: Record<Data006Grain, number> = {Q: 20, M: 60, Y: 10};

// Spine 10 quý — TÁI DÙNG đúng dải + 2024-Q3 "Trống" đã dựng ở fn-data-001 (không tự bịa dải khác — BA §10)
function buildPreviewMatrix(): Data006PeriodRow[] {
    return [
        {periodId: '2024-Q1', dt: true, lnst: true, ts: true, vcsh: true, validate: 'OK', trungVersion: true},
        {periodId: '2024-Q2', dt: true, lnst: true, ts: true, vcsh: true, validate: 'OK', trungVersion: true},
        // H-04: kỳ trống -> flag gap (UAT-DATA06-02)
        {periodId: '2024-Q3', dt: false, lnst: false, ts: false, vcsh: false, validate: 'Trống', trungVersion: false},
        {periodId: '2024-Q4', dt: true, lnst: true, ts: true, vcsh: true, validate: 'OK', trungVersion: false},
        {periodId: '2025-Q1', dt: true, lnst: true, ts: true, vcsh: true, validate: 'OK', trungVersion: false},
        {periodId: '2025-Q2', dt: true, lnst: true, ts: true, vcsh: true, validate: 'OK', trungVersion: false},
        {periodId: '2025-Q3', dt: true, lnst: true, ts: true, vcsh: true, validate: 'OK', trungVersion: false},
        {periodId: '2025-Q4', dt: true, lnst: true, ts: true, vcsh: true, validate: 'OK', trungVersion: false},
        // thiếu LNST -> validate "Thiếu" (khớp mock DATA-01 2026-Q1 bctcStatus 'Thiếu')
        {periodId: '2026-Q1', dt: true, lnst: false, ts: true, vcsh: true, validate: 'Thiếu', trungVersion: false},
        {periodId: '2026-Q2', dt: true, lnst: true, ts: true, vcsh: true, validate: 'OK', trungVersion: false},
    ];
}

function quarterIndex(periodId: string): number {
    const [y, q] = periodId.split('-Q');
    return Number(y) * 4 + Number(q);
}

@Bean(DATA006_A_REG)
export class Data006A extends ScreenModel {
    readonly nguonBulk = ref<'Excel' | 'JSON' | 'API'>('Excel');
    readonly nguonBulkOptions = [
        {value: 'Excel', text: 'File Excel đa sheet'},
        {value: 'JSON', text: 'JSON periods[]'},
        {value: 'API', text: 'API kéo dải'},
    ];

    readonly grain = ref<Data006Grain>('Q');
    readonly grainOptions = [
        {value: 'M', text: 'Tháng (M)'},
        {value: 'Q', text: 'Quý (Q)'},
        {value: 'Y', text: 'Năm (Y)'},
    ];

    readonly tuKy = ref('2024-Q1');
    readonly denKy = ref('2026-Q2');
    readonly ghiDeNhap = ref(false);
    readonly uploadedFileName = ref('');

    readonly matrix = ref<Data006PeriodRow[]>(buildPreviewMatrix());
    readonly lastActionMessage = ref<string | null>(null);

    readonly hasNoOkPeriods = computed(() => this.matrix.value.every((r) => r.validate !== 'OK'));
    readonly hasGapPeriod = computed(() => this.matrix.value.some((r) => r.validate === 'Trống'));
    readonly okPeriods = computed(() => this.matrix.value.filter((r) => r.validate === 'OK'));
    readonly blockedPeriods = computed(() => this.okPeriods.value.filter((r) => r.trungVersion));
    readonly publishablePeriods = computed(() => this.okPeriods.value.filter((r) => !r.trungVersion));

    /** SPEC §8 rule 3 (H-03): dải max MaxHistory hệ thống theo grain (tự quản tại đây) */
    readonly rangeExceedsMax = computed(() => {
        const count = quarterIndex(this.denKy.value) - quarterIndex(this.tuKy.value) + 1;
        return count > MAX_HISTORY[this.grain.value];
    });

    init(): void {
    }

    mount(): void {
    }

    destroy(): void {
    }

    openImportDialog(): void {
        ntsModal('data/006/b').onClosed((data: { imported?: boolean; filename?: string } | undefined) => {
            if (!data?.imported) return;
            this.uploadedFileName.value = data.filename ?? 'bulk.xlsx';
            void this.uploadFile();
        });
    }

    /** OP-05: Tải mẫu đa kỳ — download template theo grain đang chọn */
    downloadTemplate(): void {
        // TODO BE: thay bằng GET /data/bulk/template?grain= thật khi có backend
        const content = JSON.stringify({
            grain: this.grain.value,
            periods: this.matrix.value.map((r) => r.periodId)
        }, null, 2);
        const blob = new Blob([content], {type: 'application/json;charset=utf-8;'});
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `data-bulk-template-${this.grain.value}.json`;
        link.click();
        URL.revokeObjectURL(url);
    }

    /** OP-05: Upload — parse + preview (mock, không gọi API thật). H-03: chặn khi dải > max */
    async uploadFile(): Promise<void> {
        // TODO BE: gọi POST /data/bulk/preview thật khi có backend
        if (this.rangeExceedsMax.value) {
            this.lastActionMessage.value = `Dải ${this.tuKy.value} → ${this.denKy.value} vượt quá MaxHistory (${MAX_HISTORY[this.grain.value]} ${this.grain.value}) — validate từ chối.`;
            return;
        }
        if (!this.uploadedFileName.value) {
            this.lastActionMessage.value = 'Không đọc được periods[] — xem mẫu.';
            return;
        }
        this.matrix.value = buildPreviewMatrix();
        this.lastActionMessage.value = `Đã parse ${this.matrix.value.length} kỳ từ ${this.uploadedFileName.value} (mô phỏng).`;
    }

    /** OP-05: Publish nháp từng kỳ đạt — publish riêng lẻ từng kỳ validate OK, bỏ qua kỳ đã CERT (H-05) */
    async publishPartial(): Promise<void> {
        // TODO BE: gọi POST /data/bulk/publish thật khi có backend (partial)
        const published = this.publishablePeriods.value;
        const blocked = this.blockedPeriods.value;
        if (published.length === 0 && blocked.length === 0) {
            this.lastActionMessage.value = 'Không có kỳ nào đạt validate.';
            return;
        }
        let message = `Đã publish nháp ${published.length}/${this.matrix.value.length} kỳ đạt validate.`;
        if (blocked.length > 0) {
            message += ` Bỏ qua: ${blocked.map((r) => `Kỳ ${r.periodId} đã chốt — mở lại GOV trước.`).join(' ')}`;
        }
        this.lastActionMessage.value = message;
        await getDialogService().info({message});
    }

    /** OP-05: Publish tất cả OK — bulk draft 1 lượt, vẫn tôn trọng chặn CERT (H-05) */
    async publishAll(): Promise<void> {
        // TODO BE: gọi POST /data/bulk/publish thật khi có backend (bulk)
        if (this.hasNoOkPeriods.value) {
            this.lastActionMessage.value = 'Không có kỳ nào đạt validate.';
            return;
        }
        const published = this.publishablePeriods.value;
        const blocked = this.blockedPeriods.value;
        const message =
            blocked.length > 0
                ? `Bulk draft ${published.length} kỳ OK. ${blocked.length} kỳ bị chặn: ${blocked.map((r) => r.periodId).join(', ')} đã chốt — mở lại GOV trước.`
                : `Bulk draft ${published.length} kỳ OK thành công.`;
        this.lastActionMessage.value = message;
        await getDialogService().info({message});
    }

    /** OP-05: Tạo lỗ kỳ trống — flag gap trên spine (H-04), giữ nguyên "Trống" thay vì bỏ qua */
    async flagGapPeriods(): Promise<void> {
        // TODO BE: gọi API đánh dấu gap chính thức trên spine khi có backend
        const gapPeriods = this.matrix.value.filter((r) => r.validate === 'Trống').map((r) => r.periodId);
        if (gapPeriods.length === 0) {
            await getDialogService().info({message: 'Không có kỳ trống trên dải hiện tại.'});
            return;
        }
        await getDialogService().info({message: `Đã đánh dấu lỗ kỳ trống trên spine: ${gapPeriods.join(', ')}.`});
    }
}
