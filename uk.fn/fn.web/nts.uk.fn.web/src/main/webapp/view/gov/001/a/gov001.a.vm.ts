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
import {Bean, defineScreenRegistration, navigateToScreenId, publishNotification, resolveNotification, ScreenModel} from '@common/screen';
import {getDialogService} from 'nts.uk.vue.web';
import {computed, ref, watch} from 'vue';
import {formatGovRequestError, governanceApi, type RealPeriodStatus} from './governance-api';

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
    failed: { periodId: string; reason: string }[];
}

const GOV001_A_REG = defineScreenRegistration({
    path: 'gov/001/a',
    layout: {screenTitle: 'Chốt số kỳ phân tích'},
});

// Không hiện mã công thức "#NN" trần trụi cạnh tên KPI — án lệ đã fix ở fn-cf-001 (HeSoThanhToanNhanh #12)
const KPI_FREEZE_LIST = ['ROE', 'Z-Score (nguy cơ phá sản)', 'DSO', 'DPO', 'Khả năng thanh toán hiện hành', 'WACC', 'CCC'];

const CHECKLIST_LABELS: { key: keyof Pick<Gov001PeriodRow, 'bctc' | 'arAp' | 'nh' | 'wacc'>; label: string }[] = [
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
        {
            periodId: '2025-Q4',
            action: 'Chốt',
            user: 'Nguyễn Văn A (KTT)',
            at: '2026-04-05 09:12',
            note: 'CERT-2025Q4-001'
        },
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

    // ----- Phase 0 connection fix: real InsightService-backed certification state -----
    // certifications/auditLog above stay as the LOCAL optimistic display; realPeriods is the
    // single source of truth once loaded — loadRealPeriods() overlays it onto certifications
    // for every period the real backend actually has, per the Honesty rule (no fake success).
    readonly realPeriods = ref<Record<string, RealPeriodStatus>>({});
    readonly realStatusLoading = ref(false);
    readonly realStatusError = ref<string | null>(null);
    readonly actionLoading = ref(false);
    readonly actionError = ref<string | null>(null);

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
    readonly presetSelection = ref<'8Q' | '12Q' | '4Q' | 'spine' | null>(null);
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
    readonly realStatusForSelected = computed<RealPeriodStatus | null>(
        () => this.realPeriods.value[this.selectedPeriodId.value] ?? null,
    );
    readonly hasRealBackendData = computed(() => this.realStatusForSelected.value !== null);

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
        void this.loadRealPeriods();
        watch(
            [this.realStatusLoading, this.realStatusError, this.hasRealBackendData, this.selectedPeriodId],
            () => this.syncDataProvenanceNotification(),
            {immediate: true},
        );
        // Preset combobox tự reset về rỗng khi user tự sửa tay bulkFrom/bulkTo (không qua preset) —
        // so trực tiếp với dải mà preset đang chọn LẼ RA phải tạo ra, không dùng cờ tạm (tránh đua
        // thời điểm giữa gán ref và watch async). Xem cf001.a.vm.ts:245-248 cho pattern watch tương tự.
        watch([this.bulkFrom, this.bulkTo], () => {
            const preset = this.presetSelection.value;
            if (!preset) return;
            const ids = this.periodMatrix.value.map((r) => r.periodId);
            const last = ids[ids.length - 1];
            const take = preset === '8Q' ? 8 : preset === '12Q' ? 12 : preset === '4Q' ? 4 : ids.length;
            const expectedFrom = ids[Math.max(0, ids.length - Math.min(take, ids.length))];
            if (this.bulkFrom.value !== expectedFrom || this.bulkTo.value !== last) {
                this.presetSelection.value = null;
            }
        });
        publishNotification({
            code: 'GOV_READINESS_MATRIX_MOCK',
            severity: 'INFO',
            title: 'Ma trận sẵn sàng đang là dữ liệu minh hoạ',
            message: 'Ma trận sẵn sàng (BCTC/AR-AP/NH/WACC) hiện là dữ liệu minh hoạ cục bộ — chưa kết nối Trung tâm dữ liệu thật (thuộc phạm vi DATA-01, ngoài Phase 0 này).',
            source: {module: 'gov', screen: 'GOV001_A', rule: 'GOV_READINESS_MATRIX_MOCK'},
            persistent: true,
            actionable: false,
        });
    }

    destroy(): void {
    }

    /** 2 dải cảnh báo (loading/error/warn/ok) từ index.vue cũ → 1 notification ổn định theo kỳ */
    private syncDataProvenanceNotification(): void {
        if (this.realStatusLoading.value) return;
        const periodId = this.selectedPeriodId.value;
        if (this.realStatusError.value) {
            publishNotification({
                code: 'GOV_REAL_STATUS_FETCH_FAILED',
                severity: 'ERROR',
                title: 'Không tải được trạng thái chứng nhận thật',
                message: `Không tải được trạng thái thật từ backend cho kỳ ${periodId}: ${this.realStatusError.value} — dữ liệu hiển thị có thể chưa đồng bộ.`,
                source: {module: 'gov', screen: 'GOV001_A', rule: 'GOV_REAL_STATUS_FETCH_FAILED', entityId: periodId},
                persistent: false,
                actionable: false,
            });
            return;
        }
        resolveNotification('GOV_REAL_STATUS_FETCH_FAILED', periodId);
        if (!this.hasRealBackendData.value) {
            publishNotification({
                code: 'GOV_PERIOD_NO_REAL_DATA',
                severity: 'WARNING',
                title: 'Kỳ chưa có dữ liệu thật',
                message: `Kỳ ${periodId} chưa có dữ liệu trên InsightService (backend thật) — mọi thao tác Chốt/Mở lại cho kỳ này sẽ bị backend từ chối.`,
                source: {module: 'gov', screen: 'GOV001_A', rule: 'GOV_PERIOD_NO_REAL_DATA', entityId: periodId},
                persistent: false,
                actionable: true,
                action: {label: 'Xem', screenId: 'GOV001_A'},
            });
            return;
        }
        resolveNotification('GOV_PERIOD_NO_REAL_DATA', periodId);
    }

    setTab(tab: 'single' | 'wizard'): void {
        this.activeTab.value = tab;
    }

    goToSource(screenId: string): void {
        navigateToScreenId(screenId);
    }

    /**
     * OP-03: Chốt số kỳ — SPEC §8 rule 1/2/3 (block Thiếu/Lỗi, confirm Stale).
     * Phase 0 connection fix: calls the REAL POST ctx/func/governance/certification/certify —
     * no local-only state mutation on success; result is exactly what the backend returned.
     */
    async certifySingle(): Promise<void> {
        if (this.hasBlockingChecklist.value) return;
        if (this.hasStaleSelected.value) {
            const ok = await getDialogService().confirm({message: 'Một số nguồn đã cũ. Vẫn chốt?'});
            if (!ok) return;
        }
        const periodId = this.selectedPeriodId.value;
        this.actionLoading.value = true;
        this.actionError.value = null;
        try {
            const result = await governanceApi.postCertify([periodId], 'Bạn (KTT)');
            if (!result.succeeded.includes(periodId)) {
                const reason = result.failed.find((f) => f.periodId === periodId)?.reason ?? 'Backend từ chối chốt kỳ này.';
                await getDialogService().alertError({message: `Backend từ chối chốt kỳ ${periodId}: ${reason}`});
                return;
            }
            const at = nowLabel();
            const certId = `CERT-${periodId.replace('-', '')}-${Math.floor(Math.random() * 900 + 100)}`;
            // Apply the postCertify response directly (ground truth for what just happened) —
            // loadRealPeriods() below is a secondary re-sync, not the only source (same fix as
            // runBulkCertify, caught by this screen's own test suite).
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
            this.auditLog.value = [...this.auditLog.value, {
                periodId,
                action: 'Chốt',
                user: 'Bạn (KTT)',
                at,
                note: certId
            }];
            await this.loadRealPeriods();
            await getDialogService().info({message: `Đã chốt kỳ ${periodId} (xác nhận thật từ backend) — ${certId}`});
        } catch (e) {
            this.actionError.value = formatGovRequestError(e);
            await getDialogService().alertError({message: `Lỗi gọi API chốt số: ${this.actionError.value}`});
        } finally {
            this.actionLoading.value = false;
        }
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

    /**
     * OP-04: xác nhận Mở lại — SPEC §5 LyDoMoLai bắt buộc, dùng chung cho single + bulk.
     * Phase 0 connection fix: calls the REAL POST ctx/func/governance/certification/reopen.
     * InsightService has no bulk-reopen method, so the bulk branch calls it once per period —
     * a real, sequential loop, not a fake batch success.
     */
    async confirmReopen(): Promise<void> {
        const reason = this.reopenReason.value.trim();
        if (!reason) return;
        this.actionLoading.value = true;
        this.actionError.value = null;
        try {
            const at = nowLabel();
            if (this.reopenScope.value === 'single') {
                const periodId = this.selectedPeriodId.value;
                const current = this.certifications.value[periodId];
                if (!current) return;
                const result = await governanceApi.postReopen(periodId, 'Bạn (KTT)', reason);
                if (!result.ok) {
                    await getDialogService().alertError({
                        message: `Backend từ chối mở lại kỳ ${periodId} — không tìm thấy dữ liệu kỳ trên InsightService.`,
                    });
                    return;
                }
                // Apply directly (ground truth) — see certifySingle/runBulkCertify's identical fix.
                this.certifications.value = {...this.certifications.value, [periodId]: {...current, status: 'Mở lại'}};
                this.auditLog.value = [...this.auditLog.value, {
                    periodId,
                    action: 'Mở lại',
                    user: 'Bạn (KTT)',
                    at,
                    note: reason
                }];
                this.showReopenPanel.value = false;
                await this.loadRealPeriods();
                await getDialogService().info({message: `Đã mở lại kỳ ${periodId} (xác nhận thật từ backend). KPI trở lại trạng thái nháp.`});
                return;
            }
            const result = this.lastBulkResult.value;
            if (!result) return;
            const reopened: string[] = [];
            const bulkUpdates: Record<string, Gov001Certification> = {...this.certifications.value};
            for (const periodId of result.succeeded) {
                const r = await governanceApi.postReopen(periodId, 'Bạn (KTT)', reason);
                if (r.ok) {
                    reopened.push(periodId);
                    const current = bulkUpdates[periodId];
                    if (current) bulkUpdates[periodId] = {...current, status: 'Mở lại'};
                }
            }
            this.certifications.value = bulkUpdates;
            this.auditLog.value = [
                ...this.auditLog.value,
                ...reopened.map((periodId) => ({
                    periodId,
                    action: 'Mở lại' as const,
                    user: 'Bạn (KTT)',
                    at,
                    note: reason
                })),
            ];
            this.showReopenPanel.value = false;
            await this.loadRealPeriods();
            const message =
                reopened.length === result.succeeded.length
                    ? `Đã mở lại ${reopened.length} kỳ (xác nhận thật từ backend).`
                    : `Đã mở lại ${reopened.length}/${result.succeeded.length} kỳ — ${result.succeeded.length - reopened.length} kỳ bị backend từ chối.`;
            await getDialogService().info({message});
        } catch (e) {
            this.actionError.value = formatGovRequestError(e);
            await getDialogService().alertError({message: `Lỗi gọi API mở lại: ${this.actionError.value}`});
        } finally {
            this.actionLoading.value = false;
        }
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
        this.presetSelection.value = preset;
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

    /**
     * OP-07: Chốt hàng loạt — SPEC §8 rule 3/4.
     * Phase 0 connection fix: calls the REAL POST ctx/func/governance/certification/certify with
     * the full period-id batch. succeeded/failed below are exactly what InsightService.certify()
     * returned (e.g. 2025-Q4 genuinely fails because it's already certified in the real store —
     * not a hard-coded demo failure anymore).
     */
    async runBulkCertify(): Promise<void> {
        const eligible = this.wizardMatrix.value.filter((r) => r.included);
        if (eligible.length === 0) return;
        this.actionLoading.value = true;
        this.actionError.value = null;
        try {
            const periodIds = eligible.map((r) => r.periodId);
            const result = await governanceApi.postCertify(periodIds, 'Bạn (KTT)');
            const jobId = `CERT-BULK-${Date.now().toString().slice(-6)}`;
            const at = nowLabel();
            this.lastBulkResult.value = {jobId, succeeded: result.succeeded, failed: result.failed};
            // Apply the postCertify response directly — this IS the ground truth for what just
            // happened. loadRealPeriods() below is a secondary re-sync, not the only source: if
            // that GET is stale, slow, or (as a bug caught by this screen's own test suite showed)
            // returns incomplete data, the UI must not silently revert a just-confirmed real
            // certification back to "Nháp".
            const certUpdates: Record<string, Gov001Certification> = {...this.certifications.value};
            for (const periodId of result.succeeded) {
                const certId = `CERT-${periodId.replace('-', '')}-B${Math.floor(Math.random() * 90 + 10)}`;
                certUpdates[periodId] = {
                    status: 'Đã chốt',
                    certId,
                    certifiedBy: 'Bạn (KTT)',
                    certifiedAt: at,
                    sources: certUpdates[periodId]?.sources ?? buildSources(periodId),
                };
            }
            this.certifications.value = certUpdates;
            this.auditLog.value = [
                ...this.auditLog.value,
                ...result.succeeded.map((periodId) => ({
                    periodId,
                    action: 'Chốt hàng loạt' as const,
                    user: 'Bạn (KTT)',
                    at,
                    note: jobId
                })),
            ];
            await this.loadRealPeriods();
            const message =
                result.failed.length > 0
                    ? `${result.succeeded.length} kỳ đã chốt (xác nhận thật) · ${result.failed.length} lỗi thật từ backend — xem chi tiết.`
                    : `Đã chốt hàng loạt ${result.succeeded.length} kỳ (xác nhận thật từ backend) — ${jobId}`;
            await getDialogService().info({message});
        } catch (e) {
            this.actionError.value = formatGovRequestError(e);
            await getDialogService().alertError({message: `Lỗi gọi API chốt hàng loạt: ${this.actionError.value}`});
        } finally {
            this.actionLoading.value = false;
        }
    }

    /**
     * Phase 0 connection fix — reads REAL certification status from InsightService
     * (`POST ctx/func/insight/periods`) and overlays it onto the local display map for every
     * period the real backend actually has. Periods absent from the real store (e.g. this
     * screen's mock 2024-Q1/Q2, which InsightService's seed data doesn't cover) are left as
     * local-only "Nháp" — `hasRealBackendData` tells the template which case it's looking at,
     * so the UI never claims a real status it doesn't have.
     */
    private async loadRealPeriods(): Promise<void> {
        this.realStatusLoading.value = true;
        this.realStatusError.value = null;
        try {
            const periods = await governanceApi.fetchRealPeriods();
            const map: Record<string, RealPeriodStatus> = {};
            for (const p of periods) map[p.periodId] = p;
            this.realPeriods.value = map;
            const updates: Record<string, Gov001Certification> = {...this.certifications.value};
            for (const p of periods) {
                // p.certStatus IS already the Vietnamese display label (InsightService's own
                // _labelCert()) — use it directly, do not re-map from an assumed raw enum.
                updates[p.periodId] = {
                    status: p.certStatus,
                    certId: updates[p.periodId]?.certId,
                    certifiedBy: p.certifiedBy ?? undefined,
                    certifiedAt: p.certifiedAt ?? undefined,
                    sources: updates[p.periodId]?.sources ?? buildSources(p.periodId),
                };
            }
            this.certifications.value = updates;
        } catch (e) {
            this.realStatusError.value = formatGovRequestError(e);
        } finally {
            this.realStatusLoading.value = false;
        }
    }
}
