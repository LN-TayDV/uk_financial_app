/**
 * APAR 003 — A: Phân tích Hàng tồn kho (MAIN-APAR-03)
 *
 * BA: .claude/agents/projects/financial-app/screens/fn-apar-003/business-analysis.md
 * Phase 0 — chưa có BE (module `apar` mới, domain "new-logic"). Toàn bộ dữ liệu mock hard-code.
 *
 * SỐ LIỆU CANONICAL (BA §2.2, KHÔNG bịa lại):
 * - 2 kỳ THẬT `2026-Q1` (Tồn kho 38,0 tỷ / GVHB 199,5 tỷ) và `2026-Q2` (Tồn kho 40,0 tỷ / GVHB 210,0
 *   tỷ) — khớp CHÍNH XÁC `data002.a.vm.ts` (B01 dòng "Hàng tồn kho" + B02 dòng "Giá vốn hàng bán",
 *   nay cũng đã lên field phẳng `TON_KHO`/`GVHB`).
 * - 6 kỳ còn lại (2024-Q3 → 2025-Q4) là chuỗi MINH HOẠ tự thiết kế (data002 chỉ có 2 kỳ canonical) —
 *   tăng dần đều, nhất quán DT/LNST tăng dần đã thấy ở data002 (BA §10). Đánh dấu `isThat: false`,
 *   UI phải gắn badge "Minh hoạ" — không được hiển thị lẫn với 2 kỳ thật.
 * - DIO/Vòng quay là công thức tự thiết kế (không có canonical ngành, kể cả trong Excel nguồn —
 *   BA §9 điểm 1): DIO = Tồn kho bình quân / GVHB kỳ × 91 ngày (91 = số ngày/quý, KHÔNG annualize
 *   ×4). Vòng quay = GVHB kỳ / Tồn kho bình quân — đơn vị "lần/quý".
 * - Kỳ đầu tiên (2024-Q3) không có kỳ trước → dùng tồn kho cuối kỳ thay tồn kho bình quân (BA §2.3.1).
 * - DIO kỳ hiện tại (2026-Q2) = 16,9 ngày — là nguồn "sự thật" cho CCC ở `apar001.a.vm.ts` (đọc theo
 *   pattern hard-code riêng, KHÔNG import chéo VM — xem comment ở apar001.a.vm.ts).
 */
import {Bean, defineScreenRegistration, navigateToScreenId, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';

export interface Apar003QuarterPoint {
    period: string; // yyyy-Qn
    tonKho: number;
    gvhb: number;
    isThat: boolean; // true = số liệu thật khớp data002.a.vm.ts, false = minh hoạ (BA §2.2)
}

export interface Apar003TrendRow extends Apar003QuarterPoint {
    tonKhoBQ: number;
    vongQuay: number | null; // null khi GVHB = 0 (BA §2.6, chia 0)
    dio: number | null; // null khi GVHB = 0 (BA §2.6, chia 0)
    deltaQoQAbs: number | null;
    deltaQoQPct: number | null;
}

const APAR003_A_REG = defineScreenRegistration({
    path: 'apar/003/a',
    layout: {screenTitle: 'Phân tích Hàng tồn kho'},
});

const AS_OF = '2026-Q2'; // Khớp asOf của data002.a.vm.ts (kỳ báo cáo mặc định)
const SO_NGAY_QUY = 91; // BA §2.3 quy tắc 1 — số ngày/quý thật, KHÔNG annualize ×4

// TODO BE: nạp thật từ GET /apar/inventory/analysis?asOf= khi có backend
// 8 quý (2024-Q3 → 2026-Q2) — 2 kỳ cuối THẬT khớp data002.a.vm.ts, 6 kỳ đầu MINH HOẠ (BA §2.2/§10).
const QUARTERS: Apar003QuarterPoint[] = [
    {period: '2024-Q3', tonKho: 30_000_000_000, gvhb: 165_000_000_000, isThat: false},
    {period: '2024-Q4', tonKho: 32_000_000_000, gvhb: 172_000_000_000, isThat: false},
    {period: '2025-Q1', tonKho: 33_000_000_000, gvhb: 178_000_000_000, isThat: false},
    {period: '2025-Q2', tonKho: 35_000_000_000, gvhb: 185_000_000_000, isThat: false},
    {period: '2025-Q3', tonKho: 36_000_000_000, gvhb: 190_000_000_000, isThat: false},
    {period: '2025-Q4', tonKho: 37_000_000_000, gvhb: 195_000_000_000, isThat: false},
    {period: '2026-Q1', tonKho: 38_000_000_000, gvhb: 199_500_000_000, isThat: true},
    {period: '2026-Q2', tonKho: 40_000_000_000, gvhb: 210_000_000_000, isThat: true},
];

/** BA §2.3 quy tắc 1+2. GVHB = 0 → trả null (BA §2.6: hiện "—", không Infinity/NaN). */
function computeTurnoverDio(tonKhoBQ: number, gvhb: number): {vongQuay: number | null; dio: number | null} {
    if (gvhb <= 0) return {vongQuay: null, dio: null};
    return {
        vongQuay: gvhb / tonKhoBQ,
        dio: (tonKhoBQ / gvhb) * SO_NGAY_QUY,
    };
}

function buildTrendRows(quarters: Apar003QuarterPoint[]): Apar003TrendRow[] {
    return quarters.map((q, i) => {
        const prev = i > 0 ? quarters[i - 1] : null;
        // Kỳ đầu tiên không có kỳ trước → dùng tồn kho cuối kỳ thay tồn kho bình quân (BA §2.3.1)
        const tonKhoBQ = prev ? (q.tonKho + prev.tonKho) / 2 : q.tonKho;
        const {vongQuay, dio} = computeTurnoverDio(tonKhoBQ, q.gvhb);
        const deltaQoQAbs = prev ? q.tonKho - prev.tonKho : null;
        const deltaQoQPct = prev && prev.tonKho > 0 ? ((q.tonKho - prev.tonKho) / prev.tonKho) * 100 : null;
        return {...q, tonKhoBQ, vongQuay, dio, deltaQoQAbs, deltaQoQPct};
    });
}

@Bean(APAR003_A_REG)
export class Apar003A extends ScreenModel {
    readonly asOf = ref(AS_OF);
    readonly explainOpen = ref(false);

    readonly trendRows = computed<Apar003TrendRow[]>(() => buildTrendRows(QUARTERS));

    readonly kyHienTai = computed(() => this.trendRows.value.at(-1)!);

    // 4 KPI card (BA §2.1) — kỳ hiện tại 2026-Q2
    readonly tonKhoHienTai = computed(() => this.kyHienTai.value.tonKho);
    readonly vongQuayHienTai = computed(() => this.kyHienTai.value.vongQuay);
    readonly dioHienTai = computed(() => this.kyHienTai.value.dio);
    readonly deltaQoQ = computed(() => ({
        abs: this.kyHienTai.value.deltaQoQAbs,
        pct: this.kyHienTai.value.deltaQoQPct,
    }));

    readonly hasData = computed(() => this.trendRows.value.length > 0);

    readonly trendChartOption = computed(() => ({
        grid: {left: 64, right: 56, top: 24, bottom: 32},
        tooltip: {trigger: 'axis' as const},
        legend: {top: 0},
        xAxis: {type: 'category' as const, data: this.trendRows.value.map((r) => r.period)},
        yAxis: [
            {type: 'value' as const, name: '₫', position: 'left' as const},
            {type: 'value' as const, name: 'ngày', position: 'right' as const},
        ],
        series: [
            {
                name: 'Tồn kho',
                type: 'line' as const,
                yAxisIndex: 0,
                data: this.trendRows.value.map((r) => r.tonKho),
                smooth: true,
                areaStyle: {opacity: 0.08},
            },
            {
                name: 'DIO',
                type: 'line' as const,
                yAxisIndex: 1,
                data: this.trendRows.value.map((r) => r.dio),
                smooth: true,
            },
        ],
    }));

    init(): void {
    }

    mount(): void {
    }

    destroy(): void {
    }

    toggleExplain(): void {
        this.explainOpen.value = !this.explainOpen.value;
    }

    /** BA §2.4 "Xuất Excel" — bảng xu hướng 8 quý, client-side CSV mock */
    exportExcel(): void {
        // TODO BE: thay bằng gọi API export Excel thật (blob response) khi có backend
        const header = 'Kỳ,Tồn kho,GVHB,Tồn kho BQ,Vòng quay,DIO (ngày),Δ QoQ,Nguồn\n';
        const rows = this.trendRows.value
            .map(
                (r) =>
                    `${r.period},${r.tonKho},${r.gvhb},${r.tonKhoBQ},${r.vongQuay === null ? '' : r.vongQuay.toFixed(2)},${r.dio === null ? '' : r.dio.toFixed(1)},${r.deltaQoQPct === null ? '' : r.deltaQoQPct.toFixed(1) + '%'},${r.isThat ? 'Thật' : 'Minh hoạ'}`,
            )
            .join('\n');
        const blob = new Blob([header + rows], {type: 'text/csv;charset=utf-8;'});
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'apar-inventory-trend.csv';
        link.click();
        URL.revokeObjectURL(url);
    }

    /** BA §2.4 "Mở nguồn dữ liệu" — fn-data-002 đã bootstrap thật */
    goToDataSource(): void {
        navigateToScreenId('DATA002_A');
    }

    /** BA §2.4 "→ Xem CCC ở APAR-01" — fn-apar-001 đã bootstrap thật, CCC đã đóng vòng nhờ màn này */
    goToApar001(): void {
        navigateToScreenId('APAR001_A');
    }
}
