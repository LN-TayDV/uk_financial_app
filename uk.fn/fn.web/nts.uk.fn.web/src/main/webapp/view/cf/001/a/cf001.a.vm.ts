/**
 * CF 001 — A: Bảng điều khiển Dòng tiền (MAIN-CF-01)
 *
 * BA: .claude/legacy/agents/projects/financial-app/screens/fn-cf-001/business-analysis.md
 * Phase 0 — chưa có BE/entity thật (module `cf` mới, không dùng lại `ffr` cũ). Toàn bộ dữ liệu
 * là mock hard-code theo field SPEC §5 (giữ đúng tên field VN để giảm rework khi nối BE sau).
 * Mỗi tài khoản NH là 1 tab độc lập (KPI riêng + giao dịch riêng) + tab "Tổng quan danh mục"
 * (donut phân bổ) + tab "+ Thêm tài khoản" (deep-link cấu hình sang fn-cf-101/SET-CF-01).
 */
import {Bean, defineScreenRegistration, navigateToScreenId, ScreenModel} from '@common/screen';
import {getDialogService} from 'nts.uk.vue.web';
import {computed, ref, watch} from 'vue';

export interface Cf001Transaction {
    ngayGiaoDich: string;
    noiDung: string;
    soTienThu: number | null;
    soTienChi: number | null;
    soDuSauGD: number;
    nguonSo: 'Import' | 'Feed';
}

export interface Cf001Account {
    id: string;
    tenTab: string;
    tenNganHang: string;
    soTaiKhoanMasked: string;
    loaiTien: 'VND' | 'USD';
    tongSoDuKhaDung: number;
    dongTienThuanLuyKe: number;
    heSoThanhToanNhanh: number;
    heSoTienMat: number;
    feedError: boolean;
    feedErrorMessage?: string;
    transactions: Cf001Transaction[];
}

const CF001_A_REG = defineScreenRegistration({
    path: 'cf/001/a',
    layout: {screenTitle: 'Bảng điều khiển Dòng tiền'},
});

function buildTransactions(seed: {
    ngay: string;
    noiDung: string;
    thu?: number;
    chi?: number;
    du: number
}[]): Cf001Transaction[] {
    return seed.map((s) => ({
        ngayGiaoDich: s.ngay,
        noiDung: s.noiDung,
        soTienThu: s.thu ?? null,
        soTienChi: s.chi ?? null,
        soDuSauGD: s.du,
        nguonSo: 'Feed',
    }));
}

// Mock TK ngân hàng — TODO BE: nạp thật từ SET-CF-01 (fn-cf-101) khi có API liên kết tài khoản
const MOCK_ACCOUNTS: Cf001Account[] = [
    {
        id: 'vcb',
        tenTab: 'Vietcombank',
        tenNganHang: 'Vietcombank',
        soTaiKhoanMasked: '**** 4821',
        loaiTien: 'VND',
        tongSoDuKhaDung: 82_400_000_000,
        dongTienThuanLuyKe: 3_200_000_000,
        heSoThanhToanNhanh: 1.42,
        heSoTienMat: 0.68,
        feedError: false,
        transactions: buildTransactions([
            {ngay: '28/06/2026', noiDung: 'Thu tiền khách hàng Cty CP ABC', thu: 4_500_000_000, du: 82_400_000_000},
            {ngay: '27/06/2026', noiDung: 'Chi trả NCC Vật tư Miền Bắc', chi: 1_800_000_000, du: 77_900_000_000},
            {ngay: '26/06/2026', noiDung: 'Chi lương tháng 6/2026', chi: 6_200_000_000, du: 79_700_000_000},
            {ngay: '25/06/2026', noiDung: 'Thu tiền khách hàng Cty TNHH XYZ', thu: 2_100_000_000, du: 85_900_000_000},
            {ngay: '24/06/2026', noiDung: 'Chi trả lãi vay ngân hàng', chi: 380_000_000, du: 83_800_000_000},
        ]),
    },
    {
        id: 'tcb',
        tenTab: 'Techcombank',
        tenNganHang: 'Techcombank',
        soTaiKhoanMasked: '**** 1190',
        loaiTien: 'VND',
        tongSoDuKhaDung: 41_600_000_000,
        dongTienThuanLuyKe: -820_000_000,
        heSoThanhToanNhanh: 1.05,
        heSoTienMat: 0.34,
        feedError: false,
        transactions: buildTransactions([
            {ngay: '28/06/2026', noiDung: 'Chi mua nguyên vật liệu', chi: 2_400_000_000, du: 41_600_000_000},
            {ngay: '27/06/2026', noiDung: 'Thu tạm ứng hợp đồng D-2026-118', thu: 1_600_000_000, du: 44_000_000_000},
            {ngay: '26/06/2026', noiDung: 'Chi phí vận chuyển & kho vận', chi: 520_000_000, du: 42_400_000_000},
        ]),
    },
    {
        id: 'bidv',
        tenTab: 'BIDV',
        tenNganHang: 'BIDV',
        soTaiKhoanMasked: '**** 7735',
        loaiTien: 'VND',
        tongSoDuKhaDung: 30_200_000_000,
        dongTienThuanLuyKe: 1_050_000_000,
        heSoThanhToanNhanh: 0.91,
        heSoTienMat: 0.22,
        // E-CF001-01 — feed lỗi: mock cố ý để demo banner cảnh báo (SPEC §10)
        feedError: true,
        feedErrorMessage: 'Dữ liệu ngân hàng BIDV chưa đồng bộ 2 ngày — số dư có thể chưa phản ánh đúng.',
        transactions: buildTransactions([
            {ngay: '26/06/2026', noiDung: 'Thu tiền khách hàng Cty CP Đại Nam', thu: 980_000_000, du: 30_200_000_000},
            {ngay: '25/06/2026', noiDung: 'Chi trả bảo hiểm xã hội', chi: 310_000_000, du: 29_220_000_000},
        ]),
    },
    {
        id: 'quytm',
        tenTab: 'Quỹ tiền mặt',
        tenNganHang: 'Quỹ tiền mặt',
        soTaiKhoanMasked: '—',
        loaiTien: 'VND',
        tongSoDuKhaDung: 8_000_000_000,
        dongTienThuanLuyKe: -700_000_000,
        heSoThanhToanNhanh: 0,
        heSoTienMat: 0,
        feedError: false,
        transactions: buildTransactions([
            {ngay: '26/06/2026', noiDung: 'Phiếu chi tiếp khách & sự kiện Q2', chi: 400_000_000, du: 8_000_000_000},
            {ngay: '25/06/2026', noiDung: 'Phiếu chi xăng xe công tác', chi: 100_000_000, du: 8_400_000_000},
            {ngay: '24/06/2026', noiDung: 'Phiếu thu hoàn ứng sự kiện', thu: 100_000_000, du: 8_400_000_000},
        ]),
    },
];

// Mock Thu/Chi 4 tuần gần nhất (SPEC §4 wireframe "Cột: Thu/Chi theo tuần") — đơn vị tỷ đồng.
// Net theo tuần (Thu-Chi) cộng dồn = +12,8 tỷ, khớp con số "dòng tiền thuần lũy kế 30N" đã công
// bố ở SPEC §12 formula coverage summary, tăng đều qua từng tuần.
const WEEKLY_INOUT_LABELS = ['4 tuần trước', '3 tuần trước', '2 tuần trước', 'Tuần này'];
const WEEKLY_INOUT_THU = [40.0, 44.0, 47.0, 50.0];
const WEEKLY_INOUT_CHI = [38.0, 41.0, 43.4, 45.8];

/**
 * T-030 Phase 2, Bug 2: mock giao dịch cố định ở 24-28/06/2026 (xem MOCK_ACCOUNTS) — mặc định cũ
 * `denNgay = today()`/`tuNgay = daysAgo(30)` tính theo NGÀY HỆ THỐNG THẬT, nên khi "hôm nay" trôi
 * qua xa mốc 06/2026 (đã xác nhận: ngày hệ thống hiện tại nằm sau tháng 6/2026), khoảng mặc định
 * không còn trùng dữ liệu mock nào — bảng giao dịch luôn trống ngay lần tải đầu. ĐÃ VERIFY qua MCP:
 * đây KHÔNG phải lỗi validate/format ngày (dateRangeError luôn null lúc mount, giá trị mặc định
 * không hề bị chính bộ lọc từ chối) — giả thuyết "date-picker format lệch" trong prompt gốc SAI.
 * Sửa đúng chỗ: neo mặc định theo NGÀY GIAO DỊCH MỚI NHẤT có thật trong mock, không theo Date.now().
 */
const MOCK_LATEST_TXN_DATE = '2026-06-28';

@Bean(CF001_A_REG)
export class Cf001A extends ScreenModel {
    readonly accounts = ref<Cf001Account[]>(MOCK_ACCOUNTS);
    readonly activeTab = ref<string>('portfolio');

    readonly boLocTienTe = ref<'VND' | 'USD'>('VND');
    readonly tuNgay = ref(this.daysBefore(MOCK_LATEST_TXN_DATE, 30));
    readonly denNgay = ref(MOCK_LATEST_TXN_DATE);

    readonly addForm = ref({
        tenNganHang: '',
        soTaiKhoan: '',
        chiNhanh: '',
        loaiTaiKhoan: 'Thanh toán',
        loaiTien: 'VND',
    });

    /** BoLocTienTe (§5, SPEC) — lọc thật danh sách tài khoản/giao dịch theo loại tiền đã chọn. */
    readonly filteredAccounts = computed<Cf001Account[]>(() =>
        this.accounts.value.filter((a) => a.loaiTien === this.boLocTienTe.value),
    );

    readonly tabs = computed(() => [
        {id: 'portfolio', title: 'Tổng quan danh mục'},
        ...this.filteredAccounts.value.map((a) => ({id: a.id, title: a.tenTab})),
        {id: 'add', title: '+ Thêm tài khoản'},
    ]);

    readonly selectedAccount = computed<Cf001Account | undefined>(() =>
        this.filteredAccounts.value.find((a) => a.id === this.activeTab.value),
    );

    readonly filteredTransactions = computed<Cf001Transaction[]>(() => {
        const account = this.selectedAccount.value;
        if (!account) return [];
        const from = this.tuNgay.value;
        const to = this.denNgay.value;
        return account.transactions.filter((t) => {
            const iso = this.parseVnDateToIso(t.ngayGiaoDich);
            return iso >= from && iso <= to;
        });
    });

    readonly tongSoDuKhaDungDanhMuc = computed(() =>
        this.filteredAccounts.value.reduce((sum, a) => sum + a.tongSoDuKhaDung, 0),
    );

    readonly dongTienThuanLuyKeDanhMuc = computed(() =>
        this.filteredAccounts.value.reduce((sum, a) => sum + a.dongTienThuanLuyKe, 0),
    );

    readonly portfolioChartOption = computed(() => ({
        tooltip: {trigger: 'item' as const},
        legend: {bottom: 0},
        series: [
            {
                name: 'Phân bổ theo NH',
                type: 'pie' as const,
                radius: ['45%', '70%'],
                data: this.filteredAccounts.value.map((a) => ({name: a.tenTab, value: a.tongSoDuKhaDung})),
            },
        ],
    }));

    /** SPEC §4 wireframe: "Cột: Thu/Chi theo tuần (4 tuần gần nhất)" — bar chart, không phải line. */
    readonly weeklyInOutChartOption = computed(() => ({
        grid: {left: 48, right: 16, top: 24, bottom: 32},
        tooltip: {trigger: 'axis' as const},
        legend: {bottom: 0},
        xAxis: {type: 'category' as const, data: WEEKLY_INOUT_LABELS},
        yAxis: {type: 'value' as const, name: 'tỷ'},
        series: [
            {name: 'Thu', type: 'bar' as const, data: WEEKLY_INOUT_THU},
            {name: 'Chi', type: 'bar' as const, data: WEEKLY_INOUT_CHI},
        ],
    }));

    readonly todayIso = computed(() => this.today());

    /** SPEC §8.3 "TuNgay ≤ DenNgay ≤ hôm nay" — thông báo lỗi khi chọn sai thứ tự. */
    readonly dateRangeError = computed<string | null>(() => {
        if (this.tuNgay.value > this.denNgay.value) return 'Từ ngày phải nhỏ hơn hoặc bằng Đến ngày.';
        if (this.denNgay.value > this.todayIso.value) return 'Đến ngày không được vượt quá hôm nay.';
        return null;
    });

    init(): void {
    }

    mount(): void {
        // BoLocTienTe đổi khiến tab đang chọn không còn khớp filter (vd đang xem TK VND, đổi
        // sang USD) — quay về tab "Tổng quan danh mục" thay vì màn trắng do selectedAccount=undefined.
        watch(this.filteredAccounts, (accounts) => {
            if (this.activeTab.value === 'portfolio' || this.activeTab.value === 'add') return;
            if (!accounts.some((a) => a.id === this.activeTab.value)) {
                this.activeTab.value = 'portfolio';
            }
        });
    }

    destroy(): void {
    }

    selectAccount(id: string): void {
        this.activeTab.value = id;
    }

    /** OP-05: mock refresh — chưa gọi API thật, chỉ toast xác nhận */
    async refreshBalances(): Promise<void> {
        // TODO BE: gọi API đồng bộ số dư thật từ nguồn NH (fn-cf-101) khi có backend
        await getDialogService().info({message: 'Đã làm mới số dư (mô phỏng) — chưa nối nguồn dữ liệu thật.'});
    }

    /** OP-03: xuất Excel client-side từ mock hiện tại — chưa phải blob BE thật */
    exportExcel(): void {
        // TODO BE: thay bằng gọi API export Excel thật (blob response) khi có backend
        const account = this.selectedAccount.value;
        if (!account) return;
        const header = 'Ngày GD,Nội dung,Thu,Chi,Số dư sau GD,Nguồn số\n';
        const rows = account.transactions
            .map((t) => `${t.ngayGiaoDich},"${t.noiDung}",${t.soTienThu ?? ''},${t.soTienChi ?? ''},${t.soDuSauGD},${t.nguonSo}`)
            .join('\n');
        const blob = new Blob([header + rows], {type: 'text/csv;charset=utf-8;'});
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `giao-dich-${account.id}.csv`;
        link.click();
        URL.revokeObjectURL(url);
    }

    saveNewAccount(): void {
        const form = this.addForm.value;
        if (!form.tenNganHang || !form.soTaiKhoan) return;
        const id = `acc-${Date.now()}`;
        this.accounts.value.push({
            id,
            tenTab: form.tenNganHang,
            tenNganHang: form.tenNganHang,
            soTaiKhoanMasked: `**** ${form.soTaiKhoan.slice(-4)}`,
            loaiTien: form.loaiTien as 'VND' | 'USD',
            tongSoDuKhaDung: 0,
            dongTienThuanLuyKe: 0,
            heSoThanhToanNhanh: 0,
            heSoTienMat: 0,
            feedError: false,
            transactions: [],
        });
        this.addForm.value = {
            tenNganHang: '',
            soTaiKhoan: '',
            chiNhanh: '',
            loaiTaiKhoan: 'Thanh toán',
            loaiTien: 'VND'
        };
        this.activeTab.value = id;
    }

    goToFullConfig(): void {
        navigateToScreenId('CF101_A');
    }

    goToForecast(): void {
        navigateToScreenId('CF002_A');
    }

    private today(): string {
        return new Date().toISOString().slice(0, 10);
    }

    private daysAgo(days: number): string {
        const d = new Date();
        d.setDate(d.getDate() - days);
        return d.toISOString().slice(0, 10);
    }

    /** Như daysAgo() nhưng neo theo 1 ngày ISO cho trước thay vì Date.now() — dùng để mặc định
     * tuNgay theo dữ liệu mock cố định, không theo ngày hệ thống thật (xem MOCK_LATEST_TXN_DATE). */
    private daysBefore(iso: string, days: number): string {
        const d = new Date(`${iso}T00:00:00Z`);
        d.setUTCDate(d.getUTCDate() - days);
        return d.toISOString().slice(0, 10);
    }

    /** "dd/MM/yyyy" (mock VN) → "yyyy-MM-dd" để so sánh với input date HTML */
    private parseVnDateToIso(vnDate: string): string {
        const [d, m, y] = vnDate.split('/');
        return `${y}-${m}-${d}`;
    }
}
