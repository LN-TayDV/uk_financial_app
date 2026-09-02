/**
 * CF 002 — A: Dự báo Dòng tiền (MAIN-CF-02)
 *
 * BA: .claude/legacy/agents/projects/financial-app/screens/fn-cf-002/business-analysis.md
 * Phase 0 — chưa có BE. Dự phóng 13 tuần theo kịch bản (Cơ sở/Lạc quan/Thận trọng, cấu hình mock
 * đồng bộ tên với fn-cf-102/SET-CF-02) đối chiếu Actual 12 tháng. Cơ chế **E2**: khi
 * `lockStatus=LOCKED` VÀ có `ngayChamNguong≠null` → cảnh báo mức CRITICAL; còn nháp (chưa khóa)
 * nhưng đã chạm ngưỡng → WARNING. Trước đây mock local-only (badge + ui-notification riêng, "KHÔNG
 * publish sang module HOME thật" vì HOME chưa build) — nay HOME đã có và Global Notification Widget
 * đã tồn tại, nên publish qua đó thay vì 3 cách render trùng lặp trong 1 màn (badge/banner/dialog).
 * Mock 13 tuần Cơ sở **cố ý có 1 đợt vi phạm ngưỡng** (tuần 6–12) để demo cơ chế cảnh báo.
 */
import {Bean, defineScreenRegistration, navigateToScreenId, publishNotification, resolveNotification, ScreenModel} from '@common/screen';
import {getDialogService} from 'nts.uk.vue.web';
import {computed, ref, watch} from 'vue';

export interface Cf002WeekRow {
    tuan: string;
    ngay: string;
    thuDuKien: number;
    chiDuKien: number;
    soDuCuoi: number;
}

export interface Cf002MonthActual {
    thang: string;
    soDuTrungBinh: number;
    thieuHutXauNhat: number;
}

export interface Cf002Version {
    id: string;
    nhan: string;
    createdAt: string;
    kichBan: string;
    soDuCuoiKyDuKien: number;
    dayThapNhat: number;
}

type KichBanKey = 'coso' | 'lacquan' | 'thantrong';

const CF002_A_REG = defineScreenRegistration({
    path: 'cf/002/a',
    layout: {screenTitle: 'Dự báo Dòng tiền'},
});

// Mock đồng bộ tên kịch bản với fn-cf-102 (SET-CF-02) — local, chưa nối API thật
const SCENARIO_LABELS: Record<KichBanKey, string> = {
    coso: 'Cơ sở',
    lacquan: 'Lạc quan',
    thantrong: 'Thận trọng',
};

const SCENARIO_FACTORS: Record<KichBanKey, { thu: number; chi: number }> = {
    coso: {thu: 1, chi: 1},
    lacquan: {thu: 1.1, chi: 0.95},
    thantrong: {thu: 0.85, chi: 1.08},
};

// Base thu/chi 13 tuần (tỷ đồng) — tuần 6 có khoản chi lớn (đến hạn trả nợ vay) cố ý gây breach
const BASE_THU = [2.1, 1.9, 2.3, 1.6, 1.5, 1.2, 2.8, 2.0, 2.2, 1.8, 2.4, 1.9, 2.6];
const BASE_CHI = [1.8, 2.0, 1.7, 2.4, 2.6, 9.5, 1.9, 2.1, 1.8, 2.0, 1.9, 2.2, 1.7];
const SO_DU_DAU_KY = 15.4;
const NGUONG_TIEN_MAT_AN_TOAN = 8.0;
// #178 CFaR 95% — mock tĩnh, KHÔNG hiện mã CT trần trụi cạnh KPI trên UI
const CFAR_95 = 3.2;

const ACTUAL_12_THANG: Cf002MonthActual[] = [
    {thang: '2025-07', soDuTrungBinh: 11.2, thieuHutXauNhat: 0.58},
    {thang: '2025-08', soDuTrungBinh: 11.8, thieuHutXauNhat: 0.55},
    {thang: '2025-09', soDuTrungBinh: 12.1, thieuHutXauNhat: 0.53},
    {thang: '2025-10', soDuTrungBinh: 12.6, thieuHutXauNhat: 0.5},
    {thang: '2025-11', soDuTrungBinh: 13.0, thieuHutXauNhat: 0.47},
    {thang: '2025-12', soDuTrungBinh: 13.4, thieuHutXauNhat: 0.45},
    {thang: '2026-01', soDuTrungBinh: 13.1, thieuHutXauNhat: 0.46},
    {thang: '2026-02', soDuTrungBinh: 13.6, thieuHutXauNhat: 0.44},
    {thang: '2026-03', soDuTrungBinh: 14.0, thieuHutXauNhat: 0.42},
    {thang: '2026-04', soDuTrungBinh: 14.3, thieuHutXauNhat: 0.41},
    {thang: '2026-05', soDuTrungBinh: 14.9, thieuHutXauNhat: 0.39},
    {thang: '2026-06', soDuTrungBinh: 15.4, thieuHutXauNhat: 0.41},
];

function buildWeekLabel(index: number, start: Date): { tuan: string; ngay: string } {
    const from = new Date(start);
    from.setDate(from.getDate() + index * 7);
    const to = new Date(from);
    to.setDate(to.getDate() + 6);
    const fmt = (d: Date) => `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`;
    return {tuan: `Tuần ${index + 1}`, ngay: `${fmt(from)}–${fmt(to)}`};
}

@Bean(CF002_A_REG)
export class Cf002A extends ScreenModel {
    // TODO BE: kỳ dự báo hiện chỉ là dropdown UI — chuỗi 13 tuần mock chưa co giãn theo giá trị này
    readonly kyDuBao = ref<'30' | '90' | '180'>('90');
    readonly kichBan = ref<KichBanKey>('coso');
    readonly lockStatus = ref<'LOCKED' | 'UNLOCKED'>('UNLOCKED');
    readonly versions = ref<Cf002Version[]>([]);
    readonly compareVersionIds = ref<[string, string] | null>(null);
    readonly explainOpen = ref(false);
    readonly weeklyRows = ref<Cf002WeekRow[]>([]);
    readonly ngayChamNguong = ref<string | null>(null);
    readonly tienThieuHutToiDa = ref(0);

    readonly actual12Thang = ref<Cf002MonthActual[]>(ACTUAL_12_THANG);
    readonly nguongTienMatAnToan = ref(NGUONG_TIEN_MAT_AN_TOAN);
    readonly cfar95 = ref(CFAR_95);

    readonly soDuDauKy = computed(() => SO_DU_DAU_KY);
    readonly tongThuDuKien = computed(() => this.weeklyRows.value.reduce((s, r) => s + r.thuDuKien, 0));
    readonly tongChiDuKien = computed(() => this.weeklyRows.value.reduce((s, r) => s + r.chiDuKien, 0));
    readonly soDuCuoiKyDuKien = computed(() => this.weeklyRows.value.at(-1)?.soDuCuoi ?? SO_DU_DAU_KY);
    readonly dayThapNhat = computed(() => Math.min(...this.weeklyRows.value.map((r) => r.soDuCuoi)));

    /** E2: chỉ hiện khi ĐÃ khóa VÀ có ngày chạm ngưỡng — mock local, không publish HOME thật */
    readonly homeAlertActive = computed(() => this.lockStatus.value === 'LOCKED' && this.ngayChamNguong.value !== null);

    // SPEC §5 FeedFromApAr — rule 1: Thu từ AR schedule; Chi từ AP + DATA-05 → true (mock tĩnh, DATA/APAR chưa có BE)
    readonly feedFromApAr = ref(true);

    readonly weekChartOption = computed(() => ({
        grid: {left: 48, right: 16, top: 24, bottom: 32},
        tooltip: {trigger: 'axis'},
        xAxis: {type: 'category', data: this.weeklyRows.value.map((r) => r.tuan)},
        yAxis: {type: 'value', name: 'tỷ'},
        series: [
            {
                name: 'Số dư cuối tuần',
                type: 'line',
                data: this.weeklyRows.value.map((r) => r.soDuCuoi),
                smooth: true,
                areaStyle: {opacity: 0.08}
            },
            {
                name: 'Ngưỡng an toàn',
                type: 'line',
                data: this.weeklyRows.value.map(() => this.nguongTienMatAnToan.value),
                lineStyle: {type: 'dashed'},
                symbol: 'none',
            },
        ],
    }));

    init(): void {
    }

    mount(): void {
        this.runForecast();
        watch(
            [this.ngayChamNguong, this.lockStatus],
            () => this.syncLiquidityNotification(),
            {immediate: true},
        );
    }

    destroy(): void {
    }

    /** OP-02: tính lại mock 13 tuần theo kịch bản đang chọn (client-side, không gọi API) */
    runForecast(): void {
        const factor = SCENARIO_FACTORS[this.kichBan.value];
        const start = new Date();
        let running = SO_DU_DAU_KY;
        let breachDate: string | null = null;
        let minBalance = SO_DU_DAU_KY;
        const rows: Cf002WeekRow[] = BASE_THU.map((thuBase, i) => {
            const thu = Number((thuBase * factor.thu).toFixed(2));
            const chi = Number((BASE_CHI[i] * factor.chi).toFixed(2));
            running = Number((running + thu - chi).toFixed(2));
            if (running < minBalance) minBalance = running;
            const {tuan, ngay} = buildWeekLabel(i, start);
            if (running < this.nguongTienMatAnToan.value && breachDate === null) {
                breachDate = ngay;
            }
            return {tuan, ngay, thuDuKien: thu, chiDuKien: chi, soDuCuoi: running};
        });
        this.weeklyRows.value = rows;
        this.ngayChamNguong.value = breachDate;
        this.tienThieuHutToiDa.value = Number((this.nguongTienMatAnToan.value - minBalance).toFixed(2));
    }

    /**
     * T-001 (docs/research/system_audit/ALERT_TRUST_FINAL.md): runForecast() computes this from
     * hardcoded BASE_THU/BASE_CHI constants, client-side, no backend call — CRITICAL/WARNING
     * severity is not permitted for fabricated financial data. Downgraded to INFO with explicit
     * disclosure until Transaction Capture (T-020..023's pattern, extended to cash) makes this real.
     */
    private syncLiquidityNotification(): void {
        if (this.ngayChamNguong.value === null) {
            resolveNotification('CF_LIQUIDITY_THRESHOLD_BREACH');
            return;
        }
        const locked = this.lockStatus.value === 'LOCKED';
        publishNotification({
            code: 'CF_LIQUIDITY_THRESHOLD_BREACH',
            severity: 'INFO',
            title: `[Minh hoạ] ${locked ? 'Thiếu hụt thanh khoản đang phát' : 'Dự báo chạm ngưỡng an toàn (nháp)'}`,
            message: (locked
                ? `Đã khóa phiên bản — dự báo chạm ngưỡng an toàn ngày ${this.ngayChamNguong.value}, thiếu hụt tối đa ${this.tienThieuHutToiDa.value.toFixed(2)} tỷ.`
                : `Dự báo (chưa khóa) chạm ngưỡng an toàn ngày ${this.ngayChamNguong.value} — khóa phiên bản để phát cảnh báo chính thức.`)
                + ' Dữ liệu minh hoạ cục bộ (chưa kết nối số liệu tài chính thật) — không phải cảnh báo dựa trên dữ liệu thật.',
            source: {module: 'cf', screen: 'CF002_A', rule: 'CF_LIQUIDITY_THRESHOLD_BREACH'},
            persistent: false,
            actionable: true,
            action: {label: 'Xem', screenId: 'CF002_A'},
        });
    }

    /** OP-04: khóa phiên bản — confirm hành động; notification tự đồng bộ qua watch ở mount() */
    async toggleLock(): Promise<void> {
        this.lockStatus.value = this.lockStatus.value === 'LOCKED' ? 'UNLOCKED' : 'LOCKED';
        if (this.lockStatus.value === 'LOCKED') {
            await getDialogService().info({
                message: this.homeAlertActive.value
                    ? 'Đã khóa phiên bản — cảnh báo thiếu hụt thanh khoản đã phát trong Thông báo.'
                    : 'Đã khóa phiên bản.',
            });
        }
    }

    saveVersion(): void {
        this.versions.value.push({
            id: `v${this.versions.value.length + 1}`,
            nhan: `Phiên bản ${this.versions.value.length + 1} — ${SCENARIO_LABELS[this.kichBan.value]}`,
            createdAt: new Date().toLocaleString('vi-VN'),
            kichBan: SCENARIO_LABELS[this.kichBan.value],
            soDuCuoiKyDuKien: this.soDuCuoiKyDuKien.value,
            dayThapNhat: this.dayThapNhat.value,
        });
    }

    toggleExplain(): void {
        this.explainOpen.value = !this.explainOpen.value;
    }

    toggleCompare(v1: string, v2: string): void {
        this.compareVersionIds.value = this.compareVersionIds.value ? null : [v1, v2];
    }

    exportReport(): void {
        // TODO BE: xuất báo cáo thật (blob) khi có API — hiện chỉ mock client-side
        const header = 'Tuần,Ngày,Thu dự kiến,Chi dự kiến,Số dư cuối\n';
        const rows = this.weeklyRows.value
            .map((r) => `${r.tuan},${r.ngay},${r.thuDuKien},${r.chiDuKien},${r.soDuCuoi}`)
            .join('\n');
        const blob = new Blob([header + rows], {type: 'text/csv;charset=utf-8;'});
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'du-bao-13-tuan.csv';
        link.click();
        URL.revokeObjectURL(url);
    }

    goToScenarioSettings(): void {
        navigateToScreenId('CF102_A');
    }

    goToCashPosition(): void {
        navigateToScreenId('CF001_A');
    }
}
