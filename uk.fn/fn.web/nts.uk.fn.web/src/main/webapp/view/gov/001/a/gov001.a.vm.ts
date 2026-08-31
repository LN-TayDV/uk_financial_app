/**
 * GOV 001 — A: Chốt số kỳ phân tích (MAIN-GOV-01)
 *
 * BA: .claude/legacy/agents/projects/financial-app/screens/fn-gov-001/business-analysis.md
 * Phase 2 — chưa có BE (module `gov` mới, domain "new-logic"). Toàn bộ dữ liệu là mock hard-code
 * theo field BA §2. Ma trận sẵn sàng theo kỳ dùng lại đúng 10-quý spine của `fn-data-001`
 * (2024-Q1 → 2026-Q2, 2024-Q3 cố ý "Trống") — không bịa dải số riêng, khớp domino với tab
 * "Lịch sử đa kỳ" ở DATA-01. `data001.a.vm.ts` (`confirmAndCloseCert()`) đã điều hướng
 * `navigateToScreenId('GOV001_A')` từ trước khi màn này bootstrap — xác nhận đúng screen ID.
 * Không có màn MAIN-GOV-02 — wizard chốt dải kỳ là tab trên chính màn này (SPEC §8 rule 8).
 */
import {Bean, defineScreenRegistration, navigateToScreenId, ScreenModel} from '@common/screen';
import {getDialogService} from 'nts.uk.vue.web';
import {computed, ref} from 'vue';

export type Gov001ReadinessStatus = 'Đủ' | 'Stale' | 'Thiếu' | 'Trống';
export type Gov001PackStatus = 'Đủ' | 'Warn' | 'Thiếu';
export type Gov001CertStatus = 'Nháp' | 'Đã chốt' | 'Mở lại';
export type Gov001StatusTone = 'pending' | 'approved' | 'info' | 'rejected';

export interface Gov001PeriodRow {
    periodId: string;
    bctc: Gov001ReadinessStatus;
    arAp: Gov001ReadinessStatus;
    nh: Gov001ReadinessStatus;
    wacc: Gov001ReadinessStatus;
}

export interface Gov001WizardRow extends Gov001PeriodRow {
    packStatus: Gov001PackStatus;
    included: boolean;
    actionLabel: string;
}

export interface Gov001SourceVersion {
    source: string;
    version: string;
}

export interface Gov001Certification {
    status: Gov001CertStatus;
    certId?: string;
    certifiedBy?: string;
    certifiedAt?: string;
    sources: Gov001SourceVersion[];
}

export interface Gov001AuditEntry {
    periodId: string;
    action: 'Chốt' | 'Mở lại' | 'Chốt hàng loạt';
    user: string;
    at: string;
    note?: string;
}

export interface Gov001BulkResult {
    jobId: string;
    succeeded: string[];
    failed: {periodId: string; reason: string}[];
}

const GOV001_A_REG = defineScreenRegistration({
    path: 'gov/001/a',
    layout: {screenTitle: 'Chốt số kỳ phân tích'},
});

// Không hiện mã công thức "#NN" trần trụi cạnh tên KPI — án lệ đã fix ở fn-cf-001 (HeSoThanhToanNhanh #12)
const KPI_FREEZE_LIST = ['ROE', 'Z-Score (nguy cơ phá sản)', 'DSO', 'DPO', 'Khả năng thanh toán hiện hành', 'WACC', 'CCC'];

const CHECKLIST_LABELS: {key: keyof Pick<Gov001PeriodRow, 'bctc' | 'arAp' | 'nh' | 'wacc'>; label: string}[] = [
    {key: 'bctc', label: 'BCTC đủ Dupont/Z'},
    {key: 'arAp', label: 'AR/AP'},
    {key: 'nh', label: 'NH cân tổng'},
    {key: 'wacc', label: 'WACC params OK'},
];

// Spine 10 quý — dùng lại đúng dải fn-data-001 (2024-Q3 "Trống", khớp UAT-DATA01-03).
// TODO BE: nạp thật từ GET /data/readiness/pack-checklist?periodId= khi có backend
function buildPeriodMatrix(): Gov001PeriodRow[] {
    return [
        {periodId: '2024-Q1', bctc: 'Đủ', arAp: 'Đủ', nh: 'Đủ', wacc: 'Đủ'},
        {periodId: '2024-Q2', bctc: 'Đủ', arAp: 'Đủ', nh: 'Đủ', wacc: 'Đủ'},
        {periodId: '2024-Q3', bctc: 'Trống', arAp: 'Trống', nh: 'Trống', wacc: 'Trống'},
        {periodId: '2024-Q4', bctc: 'Đủ', arAp: 'Đủ', nh: 'Đủ', wacc: 'Đủ'},
        {periodId: '2025-Q1', bctc: 'Đủ', arAp: 'Đủ', nh: 'Đủ', wacc: 'Đủ'},
        {periodId: '2025-Q2', bctc: 'Đủ', arAp: 'Đủ', nh: 'Stale', wacc: 'Đủ'},
        {periodId: '2025-Q3', bctc: 'Đủ', arAp: 'Đủ', nh: 'Đủ', wacc: 'Đủ'},
        {periodId: '2025-Q4', bctc: 'Đủ', arAp: 'Đủ', nh: 'Đủ', wacc: 'Đủ'},
        {periodId: '2026-Q1', bctc: 'Thiếu', arAp: 'Đủ', nh: 'Đủ', wacc: 'Đủ'},
        {periodId: '2026-Q2', bctc: 'Đủ', arAp: 'Đủ', nh: 'Đủ', wacc: 'Đủ'},
    ];
}

function packStatusOf(row: Gov001PeriodRow): Gov001PackStatus {
    const cols: Gov001ReadinessStatus[] = [row.bctc, row.arAp, row.nh, row.wacc];
    if (cols.some((c) => c === 'Thiếu' || c === 'Trống')) return 'Thiếu';
    if (cols.some((c) => c === 'Stale')) return 'Warn';
    return 'Đủ';
}

function buildSources(periodId: string): Gov001SourceVersion[] {
    // TODO BE: nạp version thật từ /data/readiness/pack-checklist?periodId= khi có backend
    return [
        {source: 'BCTC', version: periodId === '2026-Q2' ? 'v3' : 'v2'},
        {source: 'AR', version: 'v2'},
        {source: 'AP', version: 'v2'},
        {source: 'NH', version: 'v1'},
    ];
}

function buildCertifications(rows: Gov001PeriodRow[]): Record<string, Gov001Certification> {
    const map: Record<string, Gov001Certification> = {};
    for (const row of rows) {
        map[row.periodId] = {status: 'Nháp', sources: buildSources(row.periodId)};
    }
    // Demo audit trail có sẵn — kỳ 2025-Q4 đã chốt trước đó (để tab "Chốt một kỳ" không rỗng lịch sử)
    map['2025-Q4'] = {
        status: 'Đã chốt',
        certId: 'CERT-2025Q4-001',
        certifiedBy: 'Nguyễn Văn A (KTT)',
        certifiedAt: '2026-04-05 09:12',
        sources: buildSources('2025-Q4'),
    };
    return map;
}

function nowLabel(): string {
    return new Date().toISOString().slice(0, 16).replace('T', ' ');
}

function downloadTextFile(filename: string, content: string): void {
    const blob = new Blob([content], {type: 'text/plain;charset=utf-8;'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
}

@Bean(GOV001_A_REG)
export class Gov001A extends ScreenModel {
    readonly periodMatrix = ref<Gov001PeriodRow[]>(buildPeriodMatrix());
    readonly periodOptions = [...this.periodMatrix.value].reverse().map((r) => ({value: r.periodId, text: r.periodId}));
    readonly certifications = ref<Record<string, Gov001Certification>>(buildCertifications(this.periodMatrix.value));
    readonly auditLog = ref<Gov001AuditEntry[]>([
        {periodId: '2025-Q4', action: 'Chốt', user: 'Nguyễn Văn A (KTT)', at: '2026-04-05 09:12', note: 'CERT-2025Q4-001'},
    ]);

    readonly activeTab = ref<'single' | 'wizard'>('single');
    readonly tabs = [
        {id: 'single', title: 'Chốt một kỳ'},
        {id: 'wizard', title: 'Wizard chốt dải kỳ'},
    ] as const;
    readonly selectedPeriodId = ref('2026-Q2');
    readonly kpiFreezeList = KPI_FREEZE_LIST;

    readonly showReopenPanel = ref(false);
    readonly reopenScope = ref<'single' | 'bulk'>('single');
    readonly reopenReason = ref('');

    // ----- Wizard state (G5) -----
    readonly wizardStep = ref(0);
    readonly wizardSteps = [
        {content: '.gov001-wizard-step-1', label: 'Chọn dải'},
        {content: '.gov001-wizard-step-2', label: 'Ma trận sẵn sàng'},
        {content: '.gov001-wizard-step-3', label: 'Xác nhận & chạy'},
    ];
    readonly grain = ref<'Q' | 'M'>('Q');
    readonly bulkFrom = ref('2024-Q3');
    readonly bulkTo = ref('2026-Q2');
    readonly acceptStale = ref(false);
    readonly bulkIncludeCcc = ref(true);
    readonly skipPeriodIds = ref<Set<string>>(new Set());
    readonly lastBulkResult = ref<Gov001BulkResult | null>(null);

    // ----- computed: tab "Chốt một kỳ" -----
    readonly selectedRow = computed(() => this.periodMatrix.value.find((r) => r.periodId === this.selectedPeriodId.value));
    readonly selectedCert = computed(() => this.certifications.value[this.selectedPeriodId.value]);
    readonly selectedStatus = computed<Gov001CertStatus>(() => this.selectedCert.value?.status ?? 'Nháp');
    readonly selectedStatusTone = computed<Gov001StatusTone>(() => {
        if (this.selectedStatus.value === 'Đã chốt') return 'approved';
        if (this.selectedStatus.value === 'Mở lại') return 'info';
        return 'pending';
    });
    readonly selectedChecklist = computed(() => {
        const row = this.selectedRow.value;
        return CHECKLIST_LABELS.map(({key, label}) => ({
            label,
            checked: !!row && row[key] !== 'Thiếu' && row[key] !== 'Trống',
        }));
    });
    readonly hasBlockingChecklist = computed(() => this.selectedChecklist.value.some((c) => !c.checked));
    readonly hasStaleSelected = computed(() => {
        const row = this.selectedRow.value;
        if (!row) return false;
        return [row.bctc, row.arAp, row.nh, row.wacc].some((c) => c === 'Stale');
    });
    readonly selectedSourcesLabel = computed(() => {
        const cert = this.selectedCert.value;
        return cert ? cert.sources.map((s) => `${s.source} ${s.version}`).join(' · ') : '';
    });
    readonly auditLogForSelected = computed(() => this.auditLog.value.filter((e) => e.periodId === this.selectedPeriodId.value));

    // ----- computed: tab "Wizard" -----
    readonly wizardMatrix = computed<Gov001WizardRow[]>(() => {
        const ids = this.periodMatrix.value.map((r) => r.periodId);
        const fromIdx = ids.indexOf(this.bulkFrom.value);
        const toIdx = ids.indexOf(this.bulkTo.value);
        if (fromIdx === -1 || toIdx === -1 || fromIdx > toIdx) return [];
        return this.periodMatrix.value.slice(fromIdx, toIdx + 1).map((row): Gov001WizardRow => {
            const packStatus = packStatusOf(row);
            const eligible = packStatus === 'Đủ' || (packStatus === 'Warn' && this.acceptStale.value);
            const included = eligible && !this.skipPeriodIds.value.has(row.periodId);
            const actionLabel = !included ? 'Bỏ qua' : packStatus === 'Warn' ? 'Sẽ chốt — confirm stale' : 'Sẽ chốt';
            return {...row, packStatus, included, actionLabel};
        });
    });
    readonly wizardSummary = computed(() => {
        const rows = this.wizardMatrix.value;
        const ready = rows.filter((r) => r.included).length;
        const warn = rows.filter((r) => r.packStatus === 'Warn').length;
        const skip = rows.filter((r) => !r.included).length;
        return `${ready} sẵn sàng · ${warn} warn · ${skip} bỏ qua`;
    });
    readonly hasEligibleWizardPeriod = computed(() => this.wizardMatrix.value.some((r) => r.included));
    readonly bulkKpiFreezeList = computed(() =>
        this.bulkIncludeCcc.value ? KPI_FREEZE_LIST : KPI_FREEZE_LIST.filter((k) => !k.startsWith('CCC')),
    );

    init(): void {
    }

    mount(): void {
    }

    destroy(): void {
    }

    setTab(tab: 'single' | 'wizard'): void {
        this.activeTab.value = tab;
    }

    goToSource(screenId: string): void {
        navigateToScreenId(screenId);
    }

    /** OP-03: Chốt số kỳ — SPEC §8 rule 1/2/3 (block Thiếu/Lỗi, confirm Stale) */
    async certifySingle(): Promise<void> {
        if (this.hasBlockingChecklist.value) return;
        if (this.hasStaleSelected.value) {
            const ok = await getDialogService().confirm({message: 'Một số nguồn đã cũ. Vẫn chốt?'});
            if (!ok) return;
        }
        const periodId = this.selectedPeriodId.value;
        const certId = `CERT-${periodId.replace('-', '')}-${Math.floor(Math.random() * 900 + 100)}`;
        const at = nowLabel();
        // TODO BE: gọi POST /governance/certification/{periodId}/certify thật khi có backend
        this.certifications.value = {
            ...this.certifications.value,
            [periodId]: {
                status: 'Đã chốt',
                certId,
                certifiedBy: 'Bạn (KTT)',
                certifiedAt: at,
                sources: this.certifications.value[periodId]?.sources ?? buildSources(periodId),
            },
        };
        this.auditLog.value = [...this.auditLog.value, {periodId, action: 'Chốt', user: 'Bạn (KTT)', at, note: certId}];
        await getDialogService().info({message: `Đã chốt kỳ ${periodId} — ${certId}`});
    }

    openReopenSingle(): void {
        this.reopenScope.value = 'single';
        this.reopenReason.value = '';
        this.showReopenPanel.value = true;
    }

    openReopenBulk(): void {
        this.reopenScope.value = 'bulk';
        this.reopenReason.value = '';
        this.showReopenPanel.value = true;
    }

    cancelReopen(): void {
        this.showReopenPanel.value = false;
    }

    /** OP-04: xác nhận Mở lại — SPEC §5 LyDoMoLai bắt buộc, dùng chung cho single + bulk */
    async confirmReopen(): Promise<void> {
        const reason = this.reopenReason.value.trim();
        if (!reason) return;
        const at = nowLabel();
        if (this.reopenScope.value === 'single') {
            const periodId = this.selectedPeriodId.value;
            const current = this.certifications.value[periodId];
            if (!current) return;
            // TODO BE: gọi POST /governance/certification/{periodId}/reopen thật khi có backend
            this.certifications.value = {...this.certifications.value, [periodId]: {...current, status: 'Mở lại'}};
            this.auditLog.value = [...this.auditLog.value, {periodId, action: 'Mở lại', user: 'Bạn (KTT)', at, note: reason}];
            this.showReopenPanel.value = false;
            await getDialogService().info({message: `Đã mở lại kỳ ${periodId}. KPI trở lại trạng thái nháp.`});
            return;
        }
        const result = this.lastBulkResult.value;
        if (!result) return;
        const updates: Record<string, Gov001Certification> = {...this.certifications.value};
        for (const periodId of result.succeeded) {
            const current = updates[periodId];
            if (current) updates[periodId] = {...current, status: 'Mở lại'};
        }
        // TODO BE: gọi POST /governance/certification/bulk/reopen thật khi có backend
        this.certifications.value = updates;
        this.auditLog.value = [
            ...this.auditLog.value,
            ...result.succeeded.map((periodId) => ({periodId, action: 'Mở lại' as const, user: 'Bạn (KTT)', at, note: reason})),
        ];
        this.showReopenPanel.value = false;
        await getDialogService().info({message: 'Đã mở lại dải kỳ đã chốt hàng loạt.'});
    }

    /** Xuất biên bản mock — TODO BE: thay bằng template PDF thật khi có backend */
    exportSinglePdf(): void {
        const cert = this.selectedCert.value;
        const content = [
            `Biên bản chốt số kỳ ${this.selectedPeriodId.value}`,
            `Trạng thái: ${cert?.status ?? 'Nháp'}`,
            `Mã CERT: ${cert?.certId ?? '—'}`,
            `Nguồn: ${this.selectedSourcesLabel.value}`,
            `KPI đóng băng: ${this.kpiFreezeList.join(', ')}`,
        ].join('\n');
        downloadTextFile(`gov-01-bien-ban-${this.selectedPeriodId.value}.txt`, content);
    }

    exportBulkPdf(): void {
        const result = this.lastBulkResult.value;
        const content = result
            ? [
                  `Biên bản chốt dải kỳ — ${result.jobId}`,
                  `Đã chốt: ${result.succeeded.join(', ') || 'không có'}`,
                  `Lỗi: ${result.failed.map((f) => `${f.periodId} (${f.reason})`).join('; ') || 'không có'}`,
              ].join('\n')
            : `Biên bản dải kỳ ${this.bulkFrom.value} → ${this.bulkTo.value} (chưa chạy job)`;
        downloadTextFile(`gov-01-bien-ban-dai-${this.bulkFrom.value}-${this.bulkTo.value}.txt`, content);
    }

    // ----- wizard actions -----
    setGrain(grain: 'Q' | 'M'): void {
        this.grain.value = grain;
    }

    applyPreset(preset: '8Q' | '12Q' | '4Q' | 'spine'): void {
        const ids = this.periodMatrix.value.map((r) => r.periodId);
        const last = ids[ids.length - 1];
        const take = preset === '8Q' ? 8 : preset === '12Q' ? 12 : preset === '4Q' ? 4 : ids.length;
        const from = ids[Math.max(0, ids.length - Math.min(take, ids.length))];
        this.bulkFrom.value = from;
        this.bulkTo.value = last;
        this.skipPeriodIds.value = new Set();
    }

    toggleSkipPeriod(periodId: string): void {
        const next = new Set(this.skipPeriodIds.value);
        if (next.has(periodId)) next.delete(periodId);
        else next.add(periodId);
        this.skipPeriodIds.value = next;
    }

    wizardNext(): void {
        this.wizardStep.value = Math.min(2, this.wizardStep.value + 1);
    }

    wizardPrev(): void {
        this.wizardStep.value = Math.max(0, this.wizardStep.value - 1);
    }

    /** OP-07: Chốt hàng loạt — SPEC §8 rule 3/4. Mock cố định 1 kỳ lỗi (2025-Q4, đã có CERT trước
     * đó) để demo partial success đúng UAT-GOV-06 — các kỳ khác vẫn ra CERT, không rollback. */
    async runBulkCertify(): Promise<void> {
        const eligible = this.wizardMatrix.value.filter((r) => r.included);
        if (eligible.length === 0) return;
        const jobId = `CERT-BULK-${Date.now().toString().slice(-6)}`;
        const succeeded: string[] = [];
        const failed: {periodId: string; reason: string}[] = [];
        const at = nowLabel();
        const certUpdates: Record<string, Gov001Certification> = {...this.certifications.value};
        for (const row of eligible) {
            if (row.periodId === '2025-Q4') {
                failed.push({periodId: row.periodId, reason: 'Xung đột: kỳ đã có CERT hiệu lực, cần Mở lại trước'});
                continue;
            }
            const certId = `CERT-${row.periodId.replace('-', '')}-B${Math.floor(Math.random() * 90 + 10)}`;
            certUpdates[row.periodId] = {
                status: 'Đã chốt',
                certId,
                certifiedBy: 'Bạn (KTT)',
                certifiedAt: at,
                sources: certUpdates[row.periodId]?.sources ?? buildSources(row.periodId),
            };
            succeeded.push(row.periodId);
        }
        // TODO BE: gọi POST /governance/certification/bulk/certify thật khi có backend
        this.certifications.value = certUpdates;
        this.lastBulkResult.value = {jobId, succeeded, failed};
        this.auditLog.value = [
            ...this.auditLog.value,
            ...succeeded.map((periodId) => ({periodId, action: 'Chốt hàng loạt' as const, user: 'Bạn (KTT)', at, note: jobId})),
        ];
        const message =
            failed.length > 0
                ? `${succeeded.length} kỳ đã chốt · ${failed.length} lỗi — xem chi tiết.`
                : `Đã chốt hàng loạt ${succeeded.length} kỳ — ${jobId}`;
        await getDialogService().info({message});
    }
}
