/**
 * DATA 005 — A: Giả định vận hành phục vụ dự báo (MAIN-DATA-05)
 *
 * BA: .claude/legacy/agents/projects/financial-app/screens/fn-data-005/business-analysis.md
 * Phase 0 — chưa có BE (module `data` mới, domain "new-logic"). Toàn bộ dữ liệu là mock hard-code
 * theo field BA §2.1. Mock ≥2 khoản vay lệch tuần nhau + 1 khoản vay quá hạn (rule 1 — warn) +
 * ≥1 chi định kỳ active để Preview 13W không phẳng (BA §10).
 */
import {Bean, defineScreenRegistration, navigateToScreenId, ScreenModel} from '@common/screen';
import {getDialogService} from 'nts.uk.vue.web';
import {computed, ref} from 'vue';

export type Data005DriverStatus = 'Due' | 'Paid';

export interface Data005Loan {
    id: string;
    loanId: string;
    bankName: string;
    dueDate: string; // yyyy-MM-dd
    principal: number;
    interest: number;
    status: Data005DriverStatus;
}

export interface Data005Recurring {
    id: string;
    name: string;
    amount: number;
    dayOfMonth: number;
    active: boolean;
    currency: string;
}

const DATA005_A_REG = defineScreenRegistration({
    path: 'data/005/a',
    layout: {screenTitle: 'Giả định vận hành phục vụ dự báo'},
});

// Mốc asOf cho Preview 13 tuần (mock) — SPEC §6 AnalysisMode = "Preview calendar 13W"
const ANCHOR_DATE = new Date('2026-07-01T00:00:00');
const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

// TODO BE: nạp thật từ GET /data/drivers/loans khi có backend
function buildLoans(): Data005Loan[] {
    return [
        {
            id: 'loan-1',
            loanId: 'HD-2026-001',
            bankName: 'Vietcombank',
            dueDate: '2026-07-08',
            principal: 500_000_000,
            interest: 12_000_000,
            status: 'Due'
        },
        {
            id: 'loan-2',
            loanId: 'HD-2026-002',
            bankName: 'Techcombank',
            dueDate: '2026-08-12',
            principal: 300_000_000,
            interest: 8_000_000,
            status: 'Due'
        },
        // quá khứ + status=Due -> SPEC §8 rule 1: warn, không block publish
        {
            id: 'loan-3',
            loanId: 'HD-2025-014',
            bankName: 'BIDV',
            dueDate: '2026-06-20',
            principal: 150_000_000,
            interest: 4_000_000,
            status: 'Due'
        },
        // Paid -> SPEC §8 rule 5: không cộng vào Preview 13W (UAT-DATA05-03)
        {
            id: 'loan-4',
            loanId: 'HD-2026-003',
            bankName: 'MB Bank',
            dueDate: '2026-07-22',
            principal: 200_000_000,
            interest: 5_000_000,
            status: 'Paid'
        },
    ];
}

// TODO BE: nạp thật từ GET /data/drivers/recurring khi có backend
function buildRecurring(): Data005Recurring[] {
    return [
        {id: 'rec-1', name: 'Lương nhân viên', amount: 350_000_000, dayOfMonth: 5, active: true, currency: 'VND'},
        {id: 'rec-2', name: 'Thuê văn phòng', amount: 80_000_000, dayOfMonth: 1, active: true, currency: 'VND'},
        // active=false -> không cộng vào preview/feed CF-02
        {id: 'rec-3', name: 'Bảo trì phần mềm', amount: 15_000_000, dayOfMonth: 20, active: false, currency: 'VND'},
    ];
}

function weekIndexOf(dateStr: string): number {
    const d = new Date(`${dateStr}T00:00:00`);
    return Math.floor((d.getTime() - ANCHOR_DATE.getTime()) / WEEK_MS);
}

@Bean(DATA005_A_REG)
export class Data005A extends ScreenModel {
    readonly activeTab = ref<'loans' | 'recurring'>('loans');
    readonly tabs: { id: string; title: string }[] = [
        {id: 'loans', title: 'Lịch vay'},
        {id: 'recurring', title: 'Chi định kỳ'},
    ];

    readonly loans = ref<Data005Loan[]>(buildLoans());
    readonly recurring = ref<Data005Recurring[]>(buildRecurring());
    readonly importErrorCount = ref(0);
    readonly published = ref(false);

    readonly hasNoDrivers = computed(() => this.loans.value.length === 0 && this.recurring.value.length === 0);

    /** SPEC §8 rule 1: dueDate quá khứ + status=Due -> warn (không block publish) */
    readonly pastDueWarnLoans = computed(() => this.loans.value.filter((l) => l.status === 'Due' && weekIndexOf(l.dueDate) < 0));

    /** SPEC §8 rule 3: unique (loanId, dueDate) */
    readonly duplicateLoanWarning = computed(() => {
        const seen = new Set<string>();
        for (const l of this.loans.value) {
            const key = `${l.loanId}__${l.dueDate}`;
            if (seen.has(key)) return true;
            seen.add(key);
        }
        return false;
    });

    /** Preview calendar 13W: Tổng chi chắc = gốc+lãi (Due, trong horizon) + recurring active theo dayOfMonth rơi vào tuần (SPEC §8 rule 4/5) */
    readonly preview13w = computed(() => {
        const weeks = Array.from({length: 13}, (_, i) => ({tuan: `Tuần ${i + 1}`, tuVay: 0, tuDinhKy: 0}));
        for (const loan of this.loans.value) {
            if (loan.status !== 'Due') continue; // rule 5
            const idx = weekIndexOf(loan.dueDate);
            if (idx >= 0 && idx < 13) weeks[idx].tuVay += loan.principal + loan.interest;
        }
        for (const rec of this.recurring.value) {
            if (!rec.active) continue;
            for (let i = 0; i < 13; i++) {
                const weekStart = ANCHOR_DATE.getTime() + i * WEEK_MS;
                for (let d = 0; d < 7; d++) {
                    const day = new Date(weekStart + d * 24 * 60 * 60 * 1000);
                    if (day.getDate() === rec.dayOfMonth) weeks[i].tuDinhKy += rec.amount;
                }
            }
        }
        return weeks.map((w) => ({...w, tong: w.tuVay + w.tuDinhKy}));
    });

    readonly tongTuVay = computed(() => this.preview13w.value.reduce((s, w) => s + w.tuVay, 0));
    readonly tongTuDinhKy = computed(() => this.preview13w.value.reduce((s, w) => s + w.tuDinhKy, 0));
    readonly tongChiChac = computed(() => this.tongTuVay.value + this.tongTuDinhKy.value);

    readonly preview13wChartOption = computed(() => ({
        grid: {left: 60, right: 16, top: 24, bottom: 32},
        tooltip: {trigger: 'axis'},
        legend: {data: ['Từ vay', 'Từ định kỳ']},
        xAxis: {type: 'category', data: this.preview13w.value.map((w) => w.tuan)},
        yAxis: {type: 'value', name: 'VND'},
        series: [
            {name: 'Từ vay', type: 'bar', stack: 'chi', data: this.preview13w.value.map((w) => w.tuVay)},
            {name: 'Từ định kỳ', type: 'bar', stack: 'chi', data: this.preview13w.value.map((w) => w.tuDinhKy)},
        ],
    }));

    init(): void {
    }

    mount(): void {
    }

    destroy(): void {
    }

    setTab(tab: 'loans' | 'recurring'): void {
        this.activeTab.value = tab;
    }

    /** OP-05: Tải mẫu — cf_drivers.json (SPEC §7) */
    downloadSample(): void {
        // TODO BE: thay bằng link tải mẫu thật (samples/cf_drivers.json) khi có backend
        const content = JSON.stringify({loans: this.loans.value, recurring: this.recurring.value}, null, 2);
        const blob = new Blob([content], {type: 'application/json;charset=utf-8;'});
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'cf_drivers.json';
        link.click();
        URL.revokeObjectURL(url);
    }

    /** OP-05: Import lịch vay — validate V-DRV-* (mock parse, không gọi API thật) */
    async importLoans(): Promise<void> {
        // TODO BE: gọi POST /data/drivers/import thật khi có backend
        const incoming: Data005Loan = {
            id: `loan-${Date.now()}`,
            loanId: 'HD-2026-004',
            bankName: 'ACB',
            dueDate: '2026-07-15',
            principal: 100_000_000,
            interest: 2_500_000,
            status: 'Due',
        };
        this.loans.value = [...this.loans.value, incoming];
        this.importErrorCount.value = 0;
        await getDialogService().info({message: 'Đã import lịch vay (mô phỏng) — 1 dòng mới, 0 lỗi.'});
    }

    /** OP-05: Import chi định kỳ — mock 1 dòng lỗi V-DRV-03 (dayOfMonth=31) khớp UAT-DATA05-04 */
    async importRecurring(): Promise<void> {
        // TODO BE: gọi POST /data/drivers/import thật khi có backend
        const invalidDayOfMonth = 31;
        if (invalidDayOfMonth < 1 || invalidDayOfMonth > 28) {
            this.importErrorCount.value = 1;
            await getDialogService().info({message: '1 dòng lỗi — V-DRV-03: dayOfMonth phải trong khoảng 1–28.'});
            return;
        }
        this.importErrorCount.value = 0;
    }

    /** SPEC §7 "Thêm dòng": row mới trống trên tab đang chọn */
    addLoanRow(): void {
        this.loans.value = [...this.loans.value, {
            id: `loan-${Date.now()}`,
            loanId: '',
            bankName: '',
            dueDate: '',
            principal: 0,
            interest: 0,
            status: 'Due'
        }];
    }

    addRecurringRow(): void {
        this.recurring.value = [...this.recurring.value, {
            id: `rec-${Date.now()}`,
            name: '',
            amount: 0,
            dayOfMonth: 1,
            active: true,
            currency: 'VND'
        }];
    }

    /** OP-05: Publish nháp drivers — feed DATA-01 pack CF-02 (mock, chưa gọi API) */
    async publishDraft(): Promise<void> {
        // TODO BE: gọi POST /data/drivers/publish-draft thật khi có backend
        this.published.value = true;
        await getDialogService().info({message: 'Đã publish nháp drivers — DATA-01 pack CF-02 sẽ cập nhật Vay = Đủ (mô phỏng).'});
    }

    /** OP-05: Xem trên CF-02 — deep-link forecast */
    goToCf02(): void {
        navigateToScreenId('CF002_A');
    }
}
