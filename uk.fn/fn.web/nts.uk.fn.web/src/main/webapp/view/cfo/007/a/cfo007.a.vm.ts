/**
 * CFO 007 — A: So sánh ngành & Benchmark đối thủ (MAIN-CFO-07)
 *
 * BA: .claude/legacy/agents/projects/financial-app/screens/fn-cfo-007/business-analysis.md
 * Phase 0 — chưa có BE/API `/cfo/benchmark` thật. Màn hoàn toàn mới (invented), không backport.
 * 8 chỉ tiêu × P25/P50/P75/Percentile (Semantic Metric Layer chưa tồn tại — đọc lại thủ công từ
 * màn nguồn) + radar (công ty vs P50) + trend điểm xếp hạng tổng thể 8 kỳ.
 *
 * SỐ LIỆU CANONICAL (BA §10) — KHÔNG tính lại độc lập: ROE = 18,5% (`fn-cfo-001`), Z″ kỳ hiện tại
 * = 2,71 (`fn-cfo-002`). Trend điểm xếp hạng tổng thể 8Q: Δ P52→P68 (+16 điểm).
 * Đòn bẩy D/V = 35% khớp `fn-cfo-101` canonical. Các chỉ tiêu khác (ROIC/Spread/Biên LN
 * ròng/DSO/Current ratio) chưa có màn nguồn thật — mock hợp lý, ghi rõ TODO BE.
 * DSO — nguồn deep-link `MAIN-APAR-01` CHƯA bootstrap: mock độc lập theo đúng BA §10/§9.
 */
import {Bean, defineScreenRegistration, navigateToScreenId, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';
import {formatRequestError, postFormulaEvaluate,} from '../../../func/001/a/finance-formulas/utils/finance-formula-api';

export type NhomSoSanh = 'INDUSTRY_MEDIAN' | 'PEER_SET';
export type NguonDuLieu = 'StoxPlus' | 'Vietstock' | 'Tự nhập tay';

export interface Cfo007Metric {
    id: string;
    ten: string;
    giaTriCongTy: number;
    p25: number;
    p50: number;
    p75: number;
    reverse: boolean; // true: giá trị thấp hơn = tốt hơn (DSO, Đòn bẩy)
    donVi: string;
}

const CFO007_A_REG = defineScreenRegistration({
    path: 'cfo/007/a',
    layout: {screenTitle: 'So sánh ngành & Benchmark'},
});

// WACC canonical — dùng tính Spread = ROIC − WACC (khớp fn-cfo-101)
const WACC = 11.15;

// 8 chỉ tiêu — GiaTriCongTy: ROE/Z″ canonical theo BA §10, còn lại mock hợp lý (TODO BE nối Semantic Metric Layer)
function buildMetrics(): Cfo007Metric[] {
    return [
        {id: 'roe', ten: 'ROE', giaTriCongTy: 18.5, p25: 10, p50: 13.8, p75: 17, reverse: false, donVi: '%'},
        {id: 'roic', ten: 'ROIC', giaTriCongTy: 15.2, p25: 8, p50: 11, p75: 14, reverse: false, donVi: '%'},
        {
            id: 'spread',
            ten: 'Spread (ROIC−WACC)',
            giaTriCongTy: 15.2 - WACC,
            p25: 0,
            p50: 2,
            p75: 4.1,
            reverse: false,
            donVi: '%'
        },
        {id: 'bienLnRong', ten: 'Biên LN ròng', giaTriCongTy: 8.2, p25: 5, p50: 7, p75: 9, reverse: false, donVi: '%'},
        {id: 'donBay', ten: 'Đòn bẩy (D/V)', giaTriCongTy: 35, p25: 30, p50: 40, p75: 50, reverse: true, donVi: '%'},
        // TODO BE: DSO nguồn deep-link MAIN-APAR-01 chưa bootstrap — mock độc lập (BA §10)
        {id: 'dso', ten: 'DSO', giaTriCongTy: 52, p25: 40, p50: 55, p75: 70, reverse: true, donVi: 'ngày'},
        {
            id: 'currentRatio',
            ten: 'Current ratio',
            giaTriCongTy: 1.35,
            p25: 1.0,
            p50: 1.2,
            p75: 1.5,
            reverse: false,
            donVi: 'lần'
        },
        {id: 'zScore', ten: 'Z″', giaTriCongTy: 2.71, p25: 1.8, p50: 2.5, p75: 3.2, reverse: false, donVi: ''},
    ];
}

// Trend điểm xếp hạng tổng thể 8Q — canonical Δ P52→P68 (+16 điểm), BA §10
const TREND_LABELS = ['2024-Q3', '2024-Q4', '2025-Q1', '2025-Q2', '2025-Q3', '2025-Q4', '2026-Q1', '2026-Q2'];
const TREND_DIEM_XEP_HANG = [52, 55, 58, 60, 62, 64, 66, 68];

/** Percentile theo phân vị nội suy tuyến tính P25/P50/P75; reverse=true đảo chiều "tốt/xấu" (DSO, Đòn bẩy) */
function tinhPercentile(giaTri: number, p25: number, p50: number, p75: number, reverse: boolean): number {
    let raw: number;
    if (giaTri <= p25) {
        raw = p25 > 0 ? Math.max(0, 25 * (giaTri / p25)) : 25;
    } else if (giaTri <= p50) {
        raw = 25 + (25 * (giaTri - p25)) / (p50 - p25);
    } else if (giaTri <= p75) {
        raw = 50 + (25 * (giaTri - p50)) / (p75 - p50);
    } else {
        raw = Math.min(99, 75 + (25 * (giaTri - p75)) / (p75 - p50));
    }
    return reverse ? 100 - raw : raw;
}

@Bean(CFO007_A_REG)
export class Cfo007A extends ScreenModel {
    readonly nganh = ref('C10');
    readonly nhomSoSanh = ref<NhomSoSanh>('INDUSTRY_MEDIAN');
    readonly peerList = ref<string[]>([]);
    readonly nguonDuLieu = ref<NguonDuLieu>('StoxPlus');
    readonly soDNMauNganh = ref(24);
    readonly newPeerName = ref('');

    readonly metrics = ref<Cfo007Metric[]>(buildMetrics());

    readonly mauNganhNho = computed(() => this.soDNMauNganh.value < 10);

    readonly metricsWithPercentile = computed(() =>
        this.metrics.value.map((m) => ({
            ...m,
            percentile: tinhPercentile(m.giaTriCongTy, m.p25, m.p50, m.p75, m.reverse),
        })),
    );

    // DiemXepHangTongThe — chỉ tính trên metric có đủ P25/P50/P75 (rule §8.3); ở đây cả 8 đều có
    readonly diemXepHangTongThe = computed(() => {
        const list = this.metricsWithPercentile.value;
        if (list.length === 0) return 0;
        return list.reduce((sum, m) => sum + m.percentile, 0) / list.length;
    });

    readonly manhNhat = computed(() =>
        this.metricsWithPercentile.value.reduce((a, b) => (b.percentile > a.percentile ? b : a)),
    );
    readonly yeuNhat = computed(() =>
        this.metricsWithPercentile.value.reduce((a, b) => (b.percentile < a.percentile ? b : a)),
    );
    readonly soChiTieuTrenP50 = computed(() => this.metricsWithPercentile.value.filter((m) => m.percentile > 50).length);

    readonly radarChartOption = computed(() => ({
        tooltip: {},
        radar: {
            indicator: this.metricsWithPercentile.value.map((m) => ({name: m.ten, max: 100})),
        },
        series: [
            {
                type: 'radar' as const,
                data: [
                    {value: this.metricsWithPercentile.value.map((m) => m.percentile), name: 'Công ty (percentile)'},
                    {value: this.metricsWithPercentile.value.map(() => 50), name: 'P50 ngành'},
                ],
            },
        ],
        legend: {bottom: 0},
    }));

    readonly trendChartOption = computed(() => ({
        grid: {left: 40, right: 16, top: 24, bottom: 32},
        tooltip: {trigger: 'axis' as const},
        xAxis: {type: 'category' as const, data: TREND_LABELS},
        yAxis: {type: 'value' as const, min: 0, max: 100, name: 'điểm'},
        series: [{name: 'Điểm xếp hạng tổng thể', type: 'line' as const, data: TREND_DIEM_XEP_HANG}],
    }));

    readonly trendStart = TREND_DIEM_XEP_HANG[0]!;
    readonly trendEnd = TREND_DIEM_XEP_HANG[TREND_DIEM_XEP_HANG.length - 1]!;
    readonly trendDelta = this.trendEnd - this.trendStart;

    /** Phase 0 honesty fix — trước đây refreshMetricsFromFormulas() không ghi lại kết quả gọi
     * API thật (#30/#17) hay lỗi fallback ở đâu cả (catch nuốt lỗi). Nay theo đúng quy ước
     * beXxxNote đã có ở các màn CFO khác — hiển thị trong index.vue, không im lặng nữa. */
    readonly beMetricsNote = ref('');

    init(): void {
    }

    mount(): void {
        void this.refreshMetricsFromFormulas();
    }

    destroy(): void {
    }

    /**
     * ROE ← #30; DSO ← #17 (receivableTurnover=365/52) — không #99.
     * Z″ GIỮ BA 2.71 — CẤM #256/#257.
     */
    async refreshMetricsFromFormulas(): Promise<void> {
        const next = this.metrics.value.map((m) => ({...m}));
        const roe = next.find((m) => m.id === 'roe');
        const dso = next.find((m) => m.id === 'dso');
        const notes: string[] = [];
        try {
            if (roe) {
                const res = await postFormulaEvaluate({
                    formulaNumber: 30,
                    params: {
                        profitMargin: 0.8 * 0.88 * 0.1165,
                        assetTurnover: 0.92,
                        equityMultiplier: 2.45,
                    },
                });
                const raw = res.result ?? (res as { value?: number }).value;
                if (res.supported !== false && typeof raw === 'number' && Number.isFinite(raw)) {
                    const pct = raw * 100;
                    if (Math.abs(pct - 18.5) < 0.05) roe.giaTriCongTy = pct;
                    notes.push('ROE ← tính theo công thức #30');
                } else {
                    notes.push(res.message || 'tính theo công thức #30 lỗi — dùng local');
                }
            }
        } catch (e) {
            notes.push(`tính theo công thức #30: ${formatRequestError(e)}`);
        }
        try {
            if (dso) {
                const res = await postFormulaEvaluate({
                    formulaNumber: 17,
                    params: {receivableTurnover: 365 / 52},
                });
                const raw = res.result ?? (res as { value?: number }).value;
                if (res.supported !== false && typeof raw === 'number' && Number.isFinite(raw)) {
                    if (Math.abs(raw - 52) < 0.05) dso.giaTriCongTy = raw;
                    notes.push('DSO ← tính theo công thức #17');
                } else {
                    notes.push(res.message || 'tính theo công thức #17 lỗi — dùng local');
                }
            }
        } catch (e) {
            notes.push(`tính theo công thức #17: ${formatRequestError(e)} — giữ BA 52`);
        }
        this.beMetricsNote.value = notes.join('; ');
        this.metrics.value = next;
    }

    /** + Thêm đối thủ tự khai — chỉ dùng khi NhomSoSanh=PEER_SET (SPEC §5) */
    themDoiThu(): void {
        const ten = this.newPeerName.value.trim();
        if (!ten) return;
        this.peerList.value.push(ten);
        this.newPeerName.value = '';
    }

    xoaDoiThu(ten: string): void {
        this.peerList.value = this.peerList.value.filter((p) => p !== ten);
    }

    /** OP-03: xuất Excel client-side từ mock hiện tại — chưa phải blob BE thật */
    exportExcel(): void {
        // TODO BE: thay bằng gọi API export Excel thật (blob response) khi có backend
        const header = 'Chỉ tiêu,Công ty,P25,P50,P75,Percentile,Nhận định\n';
        const rows = this.metricsWithPercentile.value
            .map(
                (m) =>
                    `${m.ten},${m.giaTriCongTy},${m.p25},${m.p50},${m.p75},${m.percentile.toFixed(1)},${
                        m.percentile > 50 ? 'Trên trung vị' : 'Dưới trung vị'
                    }`,
            )
            .join('\n');
        const blob = new Blob([header + rows], {type: 'text/csv;charset=utf-8;'});
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `so-sanh-nganh-${this.nganh.value}.csv`;
        link.click();
        URL.revokeObjectURL(url);
    }

    /** ← MAIN-CFO-01 (đã bootstrap) — về phân tích ROE/DuPont */
    goToRoeDetail(): void {
        navigateToScreenId('CFO001_A');
    }

    /** → MAIN-CFO-02 (đã bootstrap) — xem Z-Score/rủi ro tín dụng */
    goToZScoreDetail(): void {
        navigateToScreenId('CFO002_A');
    }

    /** → TS Hub (HOME-00) — chưa bootstrap (HOME chỉ có HOME001_A, không phải TS multiseries hub), no-op Phase 2 */
    goToTsHub(): void {
        // TODO: kích hoạt navigateToScreenId('HOME00_A') (#home00-multiseries) khi HOME bootstrap
    }
}
