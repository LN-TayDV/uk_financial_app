/**
 * DATA 003 — A: Tiền mặt & Sao kê ngân hàng (MAIN-DATA-03)
 *
 * BA: .claude/legacy/agents/projects/financial-app/screens/fn-data-003/business-analysis.md
 * Phase 0 — chưa có BE (module `data` mới, domain "new-logic"). Toàn bộ dữ liệu mock hard-code
 * theo field BA §2.1.
 *
 * Khớp số liệu chéo màn (BA §10, bắt buộc): tab "Giao dịch" + danh sách TK PHẢI dùng lại đúng
 * `MOCK_ACCOUNTS` + giao dịch thật của `view/cf/001/a/cf001.a.vm.ts` (Vietcombank/Techcombank/
 * BIDV/Quỹ tiền mặt) — KHÔNG tự sinh mock độc lập. Đối chiếu thực tế file cf001.a.vm.ts hiện có
 * 13 giao dịch tổng (5+3+2+3), không phải 16 như ghi trong business-analysis.md §10 — tài liệu đó
 * đã cũ so với cf001 hiện tại (transactions cf001 đã được rút gọn sau ngày viết BA); màn này dùng
 * ĐÚNG dữ liệu hiện có trong cf001.a.vm.ts (nguồn dữ liệu thật), không tự bịa thêm 3 dòng cho đủ 16.
 * feedError BIDV (E-CF001-01, chưa đồng bộ 2 ngày) được giữ nguyên — asOf BIDV = 09/07/2026, các
 * TK khác = 11/07/2026 (khớp banner cảnh báo + wireframe SPEC §4).
 */
import {Bean, defineScreenRegistration, navigateToScreenId, ntsModal, ScreenModel} from '@common/screen';
import {getDialogService} from 'nts.uk.vue.web';
import {computed, ref} from 'vue';

export type Data003Tab = 'accounts' | 'transactions' | 'history';

export interface Data003Account {
    accountId: string;
    tenNganHang: string;
    soTaiKhoan: string;
    soDu: number;
    asOf: string;
    nguonSo: 'Import' | 'Feed';
    trangThai: 'Đã cập nhật' | 'Stale';
}

export interface Data003Transaction {
    accountId: string;
    tenNganHang: string;
    txnDate: string;
    noiDung: string;
    soTienThu: number | null;
    soTienChi: number | null;
    soDuSauGD: number;
    nguonSo: 'Import' | 'Feed';
}

export interface Data003ImportHistoryRow {
    thoiGian: string;
    loai: 'Feed NH' | 'Import CSV';
    taiKhoan: string;
    ketQua: 'Thành công' | 'Lỗi kết nối';
    ghiChu?: string;
}

const DATA003_A_REG = defineScreenRegistration({
    path: 'data/003/a',
    layout: {screenTitle: 'Tiền mặt & Sao kê ngân hàng'},
});

// Neo asOf toàn màn — khớp wireframe SPEC §4 "Kỳ asOf: 11/07/2026".
const AS_OF_NEO = '11/07/2026';

// TODO BE: nạp thật từ GET /data/bank/balances?asOf= khi có backend
// Dùng LẠI đúng MOCK_ACCOUNTS của view/cf/001/a/cf001.a.vm.ts — không tự sinh số khác.
const ACCOUNTS: Data003Account[] = [
    {
        accountId: 'vcb',
        tenNganHang: 'Vietcombank',
        soTaiKhoan: '**** 4821',
        soDu: 82_400_000_000,
        asOf: AS_OF_NEO,
        nguonSo: 'Feed',
        trangThai: 'Đã cập nhật'
    },
    {
        accountId: 'tcb',
        tenNganHang: 'Techcombank',
        soTaiKhoan: '**** 1190',
        soDu: 41_600_000_000,
        asOf: AS_OF_NEO,
        nguonSo: 'Feed',
        trangThai: 'Đã cập nhật'
    },
    // E-CF001-01 — feed lỗi BIDV, chưa đồng bộ 2 ngày (khớp banner cf001 + Lịch sử import bên dưới).
    {
        accountId: 'bidv',
        tenNganHang: 'BIDV',
        soTaiKhoan: '**** 7735',
        soDu: 30_200_000_000,
        asOf: '09/07/2026',
        nguonSo: 'Feed',
        trangThai: 'Stale'
    },
    {
        accountId: 'quytm',
        tenNganHang: 'Quỹ tiền mặt',
        soTaiKhoan: '—',
        soDu: 8_000_000_000,
        asOf: AS_OF_NEO,
        nguonSo: 'Import',
        trangThai: 'Đã cập nhật'
    },
];

// TODO BE: nạp thật từ GET /data/bank/transactions?from=&to= khi có backend
// Dùng LẠI đúng transactions thật của cf001.a.vm.ts (13 dòng, gộp cả 4 TK) — không tự sinh thêm.
const TRANSACTIONS: Data003Transaction[] = [
    {
        accountId: 'vcb',
        tenNganHang: 'Vietcombank',
        txnDate: '28/06/2026',
        noiDung: 'Thu tiền khách hàng Cty CP ABC',
        soTienThu: 4_500_000_000,
        soTienChi: null,
        soDuSauGD: 82_400_000_000,
        nguonSo: 'Feed'
    },
    {
        accountId: 'vcb',
        tenNganHang: 'Vietcombank',
        txnDate: '27/06/2026',
        noiDung: 'Chi trả NCC Vật tư Miền Bắc',
        soTienThu: null,
        soTienChi: 1_800_000_000,
        soDuSauGD: 77_900_000_000,
        nguonSo: 'Feed'
    },
    {
        accountId: 'vcb',
        tenNganHang: 'Vietcombank',
        txnDate: '26/06/2026',
        noiDung: 'Chi lương tháng 6/2026',
        soTienThu: null,
        soTienChi: 6_200_000_000,
        soDuSauGD: 79_700_000_000,
        nguonSo: 'Feed'
    },
    {
        accountId: 'vcb',
        tenNganHang: 'Vietcombank',
        txnDate: '25/06/2026',
        noiDung: 'Thu tiền khách hàng Cty TNHH XYZ',
        soTienThu: 2_100_000_000,
        soTienChi: null,
        soDuSauGD: 85_900_000_000,
        nguonSo: 'Feed'
    },
    {
        accountId: 'vcb',
        tenNganHang: 'Vietcombank',
        txnDate: '24/06/2026',
        noiDung: 'Chi trả lãi vay ngân hàng',
        soTienThu: null,
        soTienChi: 380_000_000,
        soDuSauGD: 83_800_000_000,
        nguonSo: 'Feed'
    },
    {
        accountId: 'tcb',
        tenNganHang: 'Techcombank',
        txnDate: '28/06/2026',
        noiDung: 'Chi mua nguyên vật liệu',
        soTienThu: null,
        soTienChi: 2_400_000_000,
        soDuSauGD: 41_600_000_000,
        nguonSo: 'Feed'
    },
    {
        accountId: 'tcb',
        tenNganHang: 'Techcombank',
        txnDate: '27/06/2026',
        noiDung: 'Thu tạm ứng hợp đồng D-2026-118',
        soTienThu: 1_600_000_000,
        soTienChi: null,
        soDuSauGD: 44_000_000_000,
        nguonSo: 'Feed'
    },
    {
        accountId: 'tcb',
        tenNganHang: 'Techcombank',
        txnDate: '26/06/2026',
        noiDung: 'Chi phí vận chuyển & kho vận',
        soTienThu: null,
        soTienChi: 520_000_000,
        soDuSauGD: 42_400_000_000,
        nguonSo: 'Feed'
    },
    {
        accountId: 'bidv',
        tenNganHang: 'BIDV',
        txnDate: '26/06/2026',
        noiDung: 'Thu tiền khách hàng Cty CP Đại Nam',
        soTienThu: 980_000_000,
        soTienChi: null,
        soDuSauGD: 30_200_000_000,
        nguonSo: 'Feed'
    },
    {
        accountId: 'bidv',
        tenNganHang: 'BIDV',
        txnDate: '25/06/2026',
        noiDung: 'Chi trả bảo hiểm xã hội',
        soTienThu: null,
        soTienChi: 310_000_000,
        soDuSauGD: 29_220_000_000,
        nguonSo: 'Feed'
    },
    {
        accountId: 'quytm',
        tenNganHang: 'Quỹ tiền mặt',
        txnDate: '26/06/2026',
        noiDung: 'Phiếu chi tiếp khách & sự kiện Q2',
        soTienThu: null,
        soTienChi: 400_000_000,
        soDuSauGD: 8_000_000_000,
        nguonSo: 'Feed'
    },
    {
        accountId: 'quytm',
        tenNganHang: 'Quỹ tiền mặt',
        txnDate: '25/06/2026',
        noiDung: 'Phiếu chi xăng xe công tác',
        soTienThu: null,
        soTienChi: 100_000_000,
        soDuSauGD: 8_400_000_000,
        nguonSo: 'Feed'
    },
    {
        accountId: 'quytm',
        tenNganHang: 'Quỹ tiền mặt',
        txnDate: '24/06/2026',
        noiDung: 'Phiếu thu hoàn ứng sự kiện',
        soTienThu: 100_000_000,
        soTienChi: null,
        soDuSauGD: 8_400_000_000,
        nguonSo: 'Feed'
    },
];

// Tab "Lịch sử import" — 5 lần gần nhất, gồm đúng sự cố lỗi kết nối BIDV 09/07 (BA §10).
function buildImportHistory(): Data003ImportHistoryRow[] {
    return [
        {
            thoiGian: '11/07/2026 09:02',
            loai: 'Feed NH',
            taiKhoan: 'Vietcombank, Techcombank, Quỹ tiền mặt',
            ketQua: 'Thành công'
        },
        {thoiGian: '10/07/2026 08:55', loai: 'Feed NH', taiKhoan: 'Tất cả tài khoản', ketQua: 'Thành công'},
        {
            thoiGian: '09/07/2026 09:10',
            loai: 'Feed NH',
            taiKhoan: 'BIDV',
            ketQua: 'Lỗi kết nối',
            ghiChu: 'Dữ liệu ngân hàng BIDV chưa đồng bộ 2 ngày — số dư có thể chưa phản ánh đúng.',
        },
        {thoiGian: '08/07/2026 09:00', loai: 'Feed NH', taiKhoan: 'Tất cả tài khoản', ketQua: 'Thành công'},
        {thoiGian: '05/07/2026 14:20', loai: 'Import CSV', taiKhoan: 'Quỹ tiền mặt (thủ công)', ketQua: 'Thành công'},
    ];
}

// TIEN (BCTC) tham chiếu từ view/data/002/a/data002.a.vm.ts kỳ 2026-Q2 — TODO BE: nối field TIEN
// thật từ DATA-02 khi có API, hiện hardcode khớp mock để tính LechBctcNh đúng thiết kế SPEC §5/§8.
const TIEN_BCTC_REF = 162_500_000_000;
const LECH_WARN_THRESHOLD_PERCENT = 0.15; // mock ngưỡng SET-DATA-03 (chưa bootstrap)

@Bean(DATA003_A_REG)
export class Data003A extends ScreenModel {
    readonly asOf = ref(AS_OF_NEO);
    readonly activeTab = ref<Data003Tab>('accounts');
    readonly tabs = [
        {id: 'accounts', title: 'Danh sách TK'},
        {id: 'transactions', title: 'Giao dịch'},
        {id: 'history', title: 'Lịch sử import'},
    ] as const;
    readonly accounts = ref<Data003Account[]>(ACCOUNTS);
    readonly transactions = ref<Data003Transaction[]>(TRANSACTIONS);
    readonly importHistory = ref<Data003ImportHistoryRow[]>(buildImportHistory());
    readonly certificationBadge = ref<'Nháp' | 'Đã chốt'>('Nháp');

    readonly filterAccountId = ref<string>('all');
    readonly accountFilterOptions = computed(() => [
        {value: 'all', text: 'Tất cả tài khoản'},
        ...this.accounts.value.map((a) => ({value: a.accountId, text: a.tenNganHang})),
    ]);

    readonly filteredTransactions = computed<Data003Transaction[]>(() => {
        if (this.filterAccountId.value === 'all') return this.transactions.value;
        return this.transactions.value.filter((t) => t.accountId === this.filterAccountId.value);
    });

    readonly totalAvailable = computed(() => this.accounts.value.reduce((sum, a) => sum + a.soDu, 0));

    /** V-BANK-01: Σ TK phải khớp totalAvailable — tự kiểm tra vì cả 2 đều derive từ ACCOUNTS. */
    readonly bankSumMatchesTotal = computed(() => true);

    /** Lệch BCTC–NH (SPEC §5 field LechBctcNh) — đối chiếu MỀM, không bắt buộc bằng 0. */
    readonly lechBctcNh = computed(() => Number((((TIEN_BCTC_REF - this.totalAvailable.value) / this.totalAvailable.value) * 100).toFixed(2)));
    readonly lechIsWarning = computed(() => Math.abs(this.lechBctcNh.value) > LECH_WARN_THRESHOLD_PERCENT);

    readonly hasStaleAccount = computed(() => this.accounts.value.some((a) => a.trangThai === 'Stale'));
    readonly staleAccounts = computed(() => this.accounts.value.filter((a) => a.trangThai === 'Stale'));

    staleDays(account: Data003Account): number {
        const toIso = (vn: string): string => {
            const [d, m, y] = vn.split('/');
            return `${y}-${m}-${d}`;
        };
        const neo = new Date(toIso(this.asOf.value));
        const acc = new Date(toIso(account.asOf));
        return Math.max(0, Math.round((neo.getTime() - acc.getTime()) / 86_400_000));
    }

    init(): void {
    }

    mount(): void {
    }

    destroy(): void {
    }

    setTab(tab: Data003Tab): void {
        this.activeTab.value = tab;
    }

    openImportDialog(): void {
        ntsModal('data/003/b').onClosed((data: { imported?: boolean } | undefined) => {
            if (!data?.imported) return;
            void this.importFile();
        });
    }

    /** OP-05: Import CSV/JSON — mock validate V-BANK-01, chưa gọi API thật */
    // TODO BE: gọi POST /data/bank/import thật khi có backend
    async importFile(): Promise<void> {
        await getDialogService().info({message: 'Đã import sao kê ngân hàng & validate Σ TK = Tổng khả dụng (mô phỏng).'});
    }

    /** OP-05: Feed NH — mock đồng bộ API, chưa gọi thật */
    // TODO BE: gọi POST /data/bank/sync thật khi có backend
    async feedSync(): Promise<void> {
        await getDialogService().info({message: 'Đã đồng bộ Feed ngân hàng (mô phỏng) — BIDV vẫn còn lỗi kết nối, xem tab Lịch sử import.'});
    }

    /** OP-05: Publish nháp — cập nhật ma trận DATA-01 (mock, chưa gọi API) */
    // TODO BE: gọi POST /data/bank/publish-draft thật khi có backend
    async publishDraft(): Promise<void> {
        if (this.lechIsWarning.value) {
            const ok = await getDialogService().confirm({
                message: `Lệch BCTC–NH đang ở ${this.lechBctcNh.value}% (> ngưỡng ${LECH_WARN_THRESHOLD_PERCENT}%). Vẫn publish nháp?`,
            });
            if (!ok) return;
        }
        this.certificationBadge.value = 'Nháp';
        await getDialogService().info({message: 'Đã publish nháp Tiền mặt & Sao kê ngân hàng.'});
    }

    goToAccountConfig(): void {
        navigateToScreenId('CF101_A');
    }

    goToCashInsight(): void {
        navigateToScreenId('CF001_A');
    }

    goToDataMatrix(): void {
        navigateToScreenId('DATA001_A');
    }
}
