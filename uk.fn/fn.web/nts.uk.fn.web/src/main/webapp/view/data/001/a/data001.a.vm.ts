/**
 * DATA 001 — A: Trung tâm & Ma trận sẵn sàng dữ liệu (MAIN-DATA-01)
 *
 * BA: .claude/legacy/agents/projects/financial-app/screens/fn-data-001/business-analysis.md
 * Phase 0 — chưa có BE (module `data` mới, domain "new-logic"). Toàn bộ dữ liệu là mock hard-code
 * theo field BA §2.1. Ma trận Pack × Nguồn dùng chung 1 bộ kỳ với các màn DATA-02..06 (không tự bịa
 * số độc lập). Tab "Lịch sử đa kỳ" dựng dải 10 quý (2024-Q1 → 2026-Q2) với 2024-Q3 = "Trống" —
 * khớp UAT-DATA01-03 và spine dùng ở fn-data-006.
 */
import {Bean, defineScreenRegistration, navigateToScreenId, ScreenModel} from '@common/screen';
import {getDialogService} from 'nts.uk.vue.web';
import {computed, ref} from 'vue';

export type Data001CellStatus = 'Đủ' | 'Thiếu' | 'Stale' | 'Lỗi' | 'Thiếu kỳ';

export interface Data001MatrixCell {
    nguon: string;
    trangThai: Data001CellStatus;
    targetScreenId?: string;
}

export interface Data001MatrixPack {
    packId: string;
    label: string;
    cells: Data001MatrixCell[];
}

export interface Data001HistoryRow {
    periodId: string;
    bctcStatus: 'Đủ' | 'Thiếu' | 'Trống';
    arApStatus: 'Đủ' | 'Thiếu' | 'Trống';
    tyLePack: number | null;
}

export interface Data001Todo {
    text: string;
    targetScreenId: string;
}

const DATA001_A_REG = defineScreenRegistration({
    path: 'data/001/a',
    layout: {screenTitle: 'Trung tâm & Ma trận sẵn sàng dữ liệu'},
});

// TODO BE: nạp thật từ GET /data/readiness/matrix?periodId= khi có backend
function buildMatrix(): Data001MatrixPack[] {
    return [
        {
            packId: 'dupont',
            label: 'Dupont (ROE)',
            cells: [
                {nguon: 'BCTC', trangThai: 'Đủ', targetScreenId: 'DATA002_A'},
                {nguon: 'Kỳ trước', trangThai: 'Stale', targetScreenId: 'DATA002_A'},
            ],
        },
        {
            packId: 'zscore',
            label: 'Z-Score (phá sản)',
            cells: [{nguon: 'BCTC', trangThai: 'Đủ', targetScreenId: 'DATA002_A'}],
        },
        {
            packId: 'ts-range',
            label: 'TS RANGE (Dupont đa kỳ)',
            cells: [{nguon: 'Lỗ 2024-Q3', trangThai: 'Thiếu kỳ', targetScreenId: 'DATA006_A'}],
        },
        {
            packId: 'cf02',
            label: 'CF-02 (Dự báo 13 tuần)',
            cells: [
                {nguon: 'NH', trangThai: 'Đủ', targetScreenId: 'DATA003_A'},
                {nguon: 'AR', trangThai: 'Đủ', targetScreenId: 'DATA004_A'},
                {nguon: 'AP', trangThai: 'Đủ', targetScreenId: 'DATA004_A'},
                {nguon: 'Vay', trangThai: 'Thiếu', targetScreenId: 'DATA005_A'},
            ],
        },
    ];
}

// Spine 10 quý — 2024-Q3 cố ý "Trống" (khớp UAT-DATA01-03 + spine dùng chung fn-data-006)
function buildHistory(): Data001HistoryRow[] {
    return [
        {periodId: '2024-Q1', bctcStatus: 'Đủ', arApStatus: 'Đủ', tyLePack: 100},
        {periodId: '2024-Q2', bctcStatus: 'Đủ', arApStatus: 'Đủ', tyLePack: 100},
        {periodId: '2024-Q3', bctcStatus: 'Trống', arApStatus: 'Trống', tyLePack: null},
        {periodId: '2024-Q4', bctcStatus: 'Đủ', arApStatus: 'Đủ', tyLePack: 100},
        {periodId: '2025-Q1', bctcStatus: 'Đủ', arApStatus: 'Đủ', tyLePack: 100},
        {periodId: '2025-Q2', bctcStatus: 'Đủ', arApStatus: 'Đủ', tyLePack: 100},
        {periodId: '2025-Q3', bctcStatus: 'Đủ', arApStatus: 'Đủ', tyLePack: 100},
        {periodId: '2025-Q4', bctcStatus: 'Đủ', arApStatus: 'Đủ', tyLePack: 100},
        {periodId: '2026-Q1', bctcStatus: 'Thiếu', arApStatus: 'Đủ', tyLePack: 75},
        {periodId: '2026-Q2', bctcStatus: 'Đủ', arApStatus: 'Đủ', tyLePack: 88},
    ];
}

@Bean(DATA001_A_REG)
export class Data001A extends ScreenModel {
    readonly kyPhanTich = ref('2026-Q2');
    readonly kyOptions = [
        {value: '2026-Q2', text: '2026-Q2'},
        {value: '2026-Q1', text: '2026-Q1'},
        {value: '2025-Q4', text: '2025-Q4'},
        {value: '2025-Q3', text: '2025-Q3'},
    ];
    readonly cheDoKeToan = 'TT99/2025/TT-BTC'; // TODO BE: nối SET-SYS-01 khi có API
    readonly certificationBadge = ref<'Nháp' | 'Đã chốt'>('Nháp');
    readonly activeTab = ref<'current' | 'history'>('current');
    readonly tabs = [
        {id: 'current', title: 'Kỳ hiện tại'},
        {id: 'history', title: 'Lịch sử đa kỳ'},
    ] as const;

    readonly matrix = ref<Data001MatrixPack[]>(buildMatrix());
    readonly history = ref<Data001HistoryRow[]>(buildHistory());

    readonly todos: Data001Todo[] = [
        {text: 'Nạp lại BCTC kỳ trước (đang Stale)', targetScreenId: 'DATA002_A'},
        {text: '[DATA-06] Nạp bulk lịch sử — bù kỳ 2024-Q3 đang trống', targetScreenId: 'DATA006_A'},
        {text: '[DATA-05] Nạp lịch vay — pack CF-02 đang thiếu Vay', targetScreenId: 'DATA005_A'},
    ];

    readonly totalCells = computed(() => this.matrix.value.reduce((sum, p) => sum + p.cells.length, 0));
    readonly readyCells = computed(() =>
        this.matrix.value.reduce((sum, p) => sum + p.cells.filter((c) => c.trangThai === 'Đủ').length, 0),
    );
    readonly tyLeSanSang = computed(() =>
        this.totalCells.value === 0 ? 0 : Math.round((this.readyCells.value / this.totalCells.value) * 100),
    );

    readonly hasBlockingCell = computed(() =>
        this.matrix.value.some((p) => p.cells.some((c) => c.trangThai === 'Thiếu' || c.trangThai === 'Lỗi')),
    );
    readonly hasStaleCell = computed(() => this.matrix.value.some((p) => p.cells.some((c) => c.trangThai === 'Stale')));
    readonly hasGapPeriod = computed(() => this.history.value.some((h) => h.bctcStatus === 'Trống'));

    readonly historyReadyCount = computed(() => this.history.value.filter((h) => h.bctcStatus === 'Đủ').length);

    init(): void {
    }

    mount(): void {
    }

    destroy(): void {
    }

    setTab(tab: 'current' | 'history'): void {
        this.activeTab.value = tab;
    }

    /** OP-01: Làm mới ma trận — mock re-validate, chưa gọi API thật */
    async refreshMatrix(): Promise<void> {
        // TODO BE: gọi POST /data/readiness/refresh thật khi có backend
        this.matrix.value = buildMatrix();
        await getDialogService().info({message: 'Đã làm mới ma trận sẵn sàng (mô phỏng).'});
    }

    goToSource(screenId: string | undefined): void {
        if (!screenId) return;
        navigateToScreenId(screenId);
    }

    /** OP-05: Publish nháp tổng — gắn kỳ nhưng chưa CERT */
    async publishDraft(): Promise<void> {
        // TODO BE: gọi POST /data/publish-draft?periodId= thật khi có backend
        this.certificationBadge.value = 'Nháp';
        await getDialogService().info({message: `Đã publish nháp tổng cho kỳ ${this.kyPhanTich.value}.`});
    }

    /** SPEC §8 rule 1/2: block khi có ô Thiếu/Lỗi; Stale vẫn chốt được nhưng cần xác nhận modal */
    async confirmAndCloseCert(): Promise<void> {
        if (this.hasBlockingCell.value) return;
        if (this.hasStaleCell.value) {
            const ok = await getDialogService().confirm({
                message: 'Một số ô đang Stale (dữ liệu cũ). Vẫn tiếp tục chốt số kỳ?',
            });
            if (!ok) return;
        }
        // TODO BE: điều hướng MAIN-GOV-01 thật khi module GOV bootstrap — hiện chỉ mock router
        navigateToScreenId('GOV001_A');
    }

    downloadSamples(): void {
        // TODO BE: thay bằng link tải mẫu thật (samples/*.json) khi có backend
        const content = 'Bộ mẫu import DATA-01: bctc_q2_2026.json, bank_cash.json, ar_open_items.json, ap_open_items.json, cf_drivers.json';
        const blob = new Blob([content], {type: 'text/plain;charset=utf-8;'});
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'data-01-mau-import.txt';
        link.click();
        URL.revokeObjectURL(url);
    }
}
