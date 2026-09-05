/**
 * CFO 002 — A: Đánh giá Sức khỏe Tài chính (Z-Score) (MAIN-CFO-02)
 *
 * BA: .claude/legacy/agents/projects/financial-app/screens/fn-cfo-002/business-analysis.md
 * Phase 0 — chưa có BE. Gauge kỳ chọn + bảng/chart X1–X5 (Altman Z″ `#256`, mặc định cho DN chưa
 * niêm yết) RANGE 12Q; tab phụ Covenant headroom (ICR/Debt-EBITDA/DSCR); Lớp cảnh báo 2 độc lập
 * (nợ quá hạn >3 tháng — VB-14); Merton/KMV proxy (MertonDD/MertonPD) từ độ lệch chuẩn CF HĐKD.
 *
 * SỐ LIỆU CANONICAL (BA §10, KHÔNG bịa lại): chuỗi Z 12Q giảm dần từ 3,35 (An toàn, 2023-Q3) →
 * 2,71 (Cảnh báo, 2026-Q2 hiện tại); CAGR ≈ −6,8%/năm; chuyển vùng thực tế tại 2025-Q1 (Z=2,88).
 * 2025-Q3 (Z=2,85) và 2025-Q4 (Z=2,78) PHẢI badge "Cảnh báo" (Z<2,9) — không lặp lại bug cũ gắn
 * nhầm "An toàn". Ngưỡng Covenant PHẢI khớp `fn-cfo-102` (SET-CFO-02): ICR min≥3,0, Nợ/EBITDA
 * max≤3,5, DSCR min≥1,25; LGD 35% (Vietcombank — NH chính, đồng bộ `fn-cfo-103`).
 */
import {Bean, defineScreenRegistration, navigateToScreenId, publishNotification, resolveNotification, ScreenModel} from '@common/screen';
import {computed, ref, watch} from 'vue';
import {formatRequestError, postFormulaEvaluate,} from '../../../func/001/a/finance-formulas/utils/finance-formula-api';

export type Cfo002Tab = 'zscore' | 'covenant';
export type Cfo002BoTrongSo = 'z2' | 'z1';

export interface Cfo002ZRow {
    period: string;
    x1: number; // WC/TA
    x2: number; // RE/TA
    x3: number; // EBIT/TA
    x4: number; // BVE/TL (Z″) — khác MVE/TL của Z gốc
    x5: number; // DT/TA — chỉ tham khảo, không dùng trong Z″
    z: number;
    delta: number | null; // Δ so kỳ trước (QoQ) — null ở kỳ đầu dải
    yoy: number | null; // Δ so cùng kỳ năm trước (4 quý trước) — null nếu chưa đủ 4 quý
}

const CFO002_A_REG = defineScreenRegistration({
    path: 'cfo/002/a',
    layout: {screenTitle: 'Đánh giá Sức khỏe Tài chính (Z-Score)'},
});

// Ngưỡng vùng Altman Z″ (#256) — nguồn SPEC §8, chuẩn hoá cho DN VN chưa niêm yết
const NGUONG_AN_TOAN = 2.9;
const NGUONG_NGUY_HIEM = 1.1;

// Ngưỡng Covenant — PHẢI khớp fn-cfo-102 (SET-CFO-02, covenant Vietcombank — NH chính)
const ICR_TOI_THIEU = 3.0;
const NO_EBITDA_TOI_DA = 3.5;
const DSCR_TOI_THIEU = 1.25;
const LGD_VCB = 35; // % — Vietcombank, tyLeTonThatVoNo từ fn-cfo-102

// Chuỗi Z 12Q canonical (BA §10) — 2023-Q3 → 2026-Q2, giảm dần, chuyển vùng tại 2025-Q1
const Z_CANONICAL: { period: string; z: number }[] = [
    {period: '2023-Q3', z: 3.35},
    {period: '2023-Q4', z: 3.28},
    {period: '2024-Q1', z: 3.2},
    {period: '2024-Q2', z: 3.12},
    {period: '2024-Q3', z: 3.04},
    {period: '2024-Q4', z: 2.96},
    {period: '2025-Q1', z: 2.88},
    {period: '2025-Q2', z: 2.87},
    {period: '2025-Q3', z: 2.85},
    {period: '2025-Q4', z: 2.78},
    {period: '2026-Q1', z: 2.74},
    {period: '2026-Q2', z: 2.71},
];

// X1/X2/X4 minh hoạ giảm dần (Coder chọn — SPEC không cho số cụ thể từng kỳ), X3 GIẢI ra từ công
// thức Z″ = 6,56X1+3,26X2+6,72X3+1,05X4 để Z hiển thị luôn khớp đúng canonical ở trên (tính live).
function buildZRows(): Cfo002ZRow[] {
    const n = Z_CANONICAL.length;
    return Z_CANONICAL.map(({period, z}, i) => {
        const x1 = 0.2 - (i * (0.2 - 0.15)) / (n - 1);
        const x2 = 0.15 - (i * (0.15 - 0.1)) / (n - 1);
        const x4 = 0.9 - (i * (0.9 - 0.55)) / (n - 1);
        const x5 = 1.05 - (i * (1.05 - 0.95)) / (n - 1); // tham khảo, không dùng trong Z″
        const x3 = (z - 6.56 * x1 - 3.26 * x2 - 1.05 * x4) / 6.72;
        // Δ (QoQ) / YoY — bổ sung theo SPEC §12 (rule "bảng đa kỳ nên có ít nhất 1 loại Δ")
        const delta = i > 0 ? z - Z_CANONICAL[i - 1].z : null;
        const yoy = i >= 4 ? z - Z_CANONICAL[i - 4].z : null;
        return {period, x1, x2, x3, x4, x5, z, delta, yoy};
    });
}

// CF HĐKD 12Q (tỷ ₫) — mock cho proxy Merton/KMV (độ lệch chuẩn thay biến động vốn hoá thị trường)
const CF_HDKD_12Q = [7.8, 7.2, 6.9, 6.5, 6.8, 6.1, 5.9, 6.3, 5.6, 5.2, 5.8, 5.4];

@Bean(CFO002_A_REG)
export class Cfo002A extends ScreenModel {
    readonly activeTab = ref<Cfo002Tab>('zscore');
    readonly tabs = computed(() => [
        {id: 'zscore', title: 'Z-Score'},
        {id: 'covenant', title: 'Covenant headroom'},
    ]);
    readonly boTrongSo = ref<Cfo002BoTrongSo>('z2');
    readonly coCoPhieuNiemYet = ref(false); // gate chọn Altman gốc (#236) — SPEC §8 rule 2
    readonly explainOpen = ref(false);

    readonly zRows = buildZRows();
    readonly selectedPeriod = ref(this.zRows.at(-1)!.period);

    // Lớp cảnh báo 2 (VB-14 Điều 4/87) — độc lập hoàn toàn với vùng Z-Score
    readonly ngayQuaHan = ref(95);
    readonly nguongKichHoatLop2 = 90;

    readonly heSoBetaNganh = ref(1.1);

    readonly icrToiThieu = ICR_TOI_THIEU;
    readonly noEbitdaToiDa = NO_EBITDA_TOI_DA;
    readonly dscrToiThieu = DSCR_TOI_THIEU;
    readonly lgd = LGD_VCB;

    // Covenant kỳ hiện tại — mock có headroom, chưa vi phạm (độc lập vùng Z-Score)
    readonly icrHienTai = ref(3.8);
    readonly noEbitdaHienTai = ref(2.9);
    readonly dscrHienTai = ref(1.42);

    readonly selectedRow = computed(() => this.zRows.find((r) => r.period === this.selectedPeriod.value) ?? this.zRows.at(-1)!);

    readonly vungRuiRo = computed(() => vungOf(this.selectedRow.value.z));

    // KPI strip Z kỳ hiện tại (kỳ cuối dải, không phải kỳ đang chọn ở bảng) — SPEC §12: "Z hiện tại/
    // ΔQoQ/YoY/CAGR 12Q" phía trên bảng, đóng gap "bảng đa kỳ thiếu mọi phép so kỳ".
    readonly zHienTai = computed(() => this.zRows.at(-1)!);
    readonly zDeltaQoQ = computed(() => this.zHienTai.value.delta);
    readonly zDeltaYoY = computed(() => this.zHienTai.value.yoy);
    readonly zCagr12Q = computed(() => {
        const rows = this.zRows;
        const first = rows[0].z;
        const years = (rows.length - 1) / 4;
        if (first <= 0 || years <= 0) return null;
        return (Math.pow(this.zHienTai.value.z / first, 1 / years) - 1) * 100;
    });

    readonly coNoQuaHan = computed(() => this.ngayQuaHan.value > this.nguongKichHoatLop2);

    // Merton/KMV proxy — DD = trung bình CF HĐKD / (độ lệch chuẩn × hệ số beta ngành)
    readonly cfMean = computed(() => CF_HDKD_12Q.reduce((s, v) => s + v, 0) / CF_HDKD_12Q.length);
    readonly cfStdev = computed(() => {
        const mean = this.cfMean.value;
        const variance = CF_HDKD_12Q.reduce((s, v) => s + (v - mean) ** 2, 0) / CF_HDKD_12Q.length;
        return Math.sqrt(variance);
    });
    readonly mertonDD = computed(() => this.cfMean.value / (this.cfStdev.value * this.heSoBetaNganh.value));
    /** PD% — evaluate #261; fallback local CDF. CẤM #260 (structural ≠ proxy DD). Z″ GIỮ BA. */
    readonly beMertonPdPct = ref<number | null>(null);
    readonly beMertonNote = ref('');
    readonly mertonPD = computed(() => this.beMertonPdPct.value ?? fallbackNormalCdf(-this.mertonDD.value) * 100);

    readonly icrHeadroom = computed(() => ((this.icrHienTai.value - ICR_TOI_THIEU) / ICR_TOI_THIEU) * 100);
    readonly noEbitdaHeadroom = computed(() => ((NO_EBITDA_TOI_DA - this.noEbitdaHienTai.value) / NO_EBITDA_TOI_DA) * 100);
    readonly dscrHeadroom = computed(() => ((this.dscrHienTai.value - DSCR_TOI_THIEU) / DSCR_TOI_THIEU) * 100);

    readonly chartOption = computed(() => ({
        grid: {left: 48, right: 16, top: 24, bottom: 32},
        tooltip: {trigger: 'axis'},
        xAxis: {type: 'category', data: this.zRows.map((r) => r.period)},
        yAxis: {type: 'value', name: 'Z'},
        series: [
            {name: 'Z-Score', type: 'line', data: this.zRows.map((r) => r.z), smooth: true, areaStyle: {opacity: 0.08}},
            {
                name: 'Ngưỡng An toàn',
                type: 'line',
                data: this.zRows.map(() => NGUONG_AN_TOAN),
                lineStyle: {type: 'dashed'},
                symbol: 'none'
            },
            {
                name: 'Ngưỡng Nguy hiểm',
                type: 'line',
                data: this.zRows.map(() => NGUONG_NGUY_HIEM),
                lineStyle: {type: 'dashed'},
                symbol: 'none'
            },
        ],
    }));

    readonly gaugeOption = computed(() => ({
        series: [
            {
                type: 'gauge',
                min: 0,
                max: 5,
                splitNumber: 5,
                axisLine: {
                    lineStyle: {
                        width: 14,
                        color: [
                            [NGUONG_NGUY_HIEM / 5, '#c0392b'],
                            [NGUONG_AN_TOAN / 5, '#d4a017'],
                            [1, '#1e8e5a'],
                        ],
                    },
                },
                pointer: {width: 4},
                detail: {formatter: (v: number) => v.toFixed(2), fontSize: 20},
                data: [{value: this.selectedRow.value.z, name: this.selectedRow.value.period}],
            },
        ],
    }));

    init(): void {
    }

    mount(): void {
        void this.refreshMertonPdFromFormula261();
        watch([this.vungRuiRo, this.zHienTai], () => this.syncZScoreNotification(), {immediate: true});
        watch(this.dscrHeadroom, () => this.syncCovenantNotification(), {immediate: true});
    }

    destroy(): void {
    }

    /**
     * T-001 (docs/research/system_audit/ALERT_TRUST_FINAL.md): zHienTai/vungRuiRo derive from
     * buildZRows(), a hardcoded 12Q mock series — CRITICAL/WARNING severity is not permitted for
     * fabricated financial data (no fake alert may render identically to a real one). Downgraded
     * to INFO with an explicit disclosure until Transaction Capture (T-020..023) makes this real.
     */
    private syncZScoreNotification(): void {
        const vung = this.vungRuiRo.value;
        if (vung === 'An toàn') {
            resolveNotification('CFO_ZSCORE_DISTRESS_ZONE');
            return;
        }
        publishNotification({
            code: 'CFO_ZSCORE_DISTRESS_ZONE',
            severity: 'INFO',
            title: `[Minh hoạ] Z″ vùng ${vung}`,
            message: `Z″ hiện tại ${this.zHienTai.value.z.toFixed(2)} — dưới ngưỡng an toàn 2,90. Dữ liệu minh hoạ cục bộ (chưa kết nối số liệu tài chính thật) — không phải cảnh báo dựa trên dữ liệu thật.`,
            source: {module: 'cfo', screen: 'CFO002_A', rule: 'CFO_ZSCORE_DISTRESS_ZONE'},
            persistent: false,
            actionable: true,
            action: {label: 'Xem', screenId: 'CFO002_A'},
        });
    }

    /**
     * T-001: dscrHienTai is a hardcoded constant (ref(1.42)), not derived from any real EBIT/debt
     * data — same downgrade as syncZScoreNotification, same reasoning.
     */
    private syncCovenantNotification(): void {
        const headroom = this.dscrHeadroom.value;
        if (headroom >= 20) {
            resolveNotification('CFO_COVENANT_HEADROOM_NARROW');
            return;
        }
        publishNotification({
            code: 'CFO_COVENANT_HEADROOM_NARROW',
            severity: 'INFO',
            title: `[Minh hoạ] ${headroom < 0 ? 'Đã vi phạm covenant DSCR' : 'Sát cam kết vay (DSCR)'}`,
            message: `DSCR ${this.dscrHienTai.value.toFixed(2)} lần (tối thiểu ${this.dscrToiThieu.toFixed(2)}) — dư địa còn ~${headroom.toFixed(1)}%. Dữ liệu minh hoạ cục bộ (chưa kết nối số liệu tài chính thật) — không phải cảnh báo dựa trên dữ liệu thật.`,
            source: {module: 'cfo', screen: 'CFO002_A', rule: 'CFO_COVENANT_HEADROOM_NARROW'},
            persistent: false,
            actionable: true,
            action: {label: 'Xem', screenId: 'CFO002_A'},
        });
    }

    /** #261 mertonDefaultProbability(distanceToDefault) = N(-DD). Z″ không evaluate #256/#257. */
    async refreshMertonPdFromFormula261(): Promise<void> {
        try {
            const res = await postFormulaEvaluate({
                formulaNumber: 261,
                params: {distanceToDefault: this.mertonDD.value},
            });
            const raw = res.result ?? (res as { value?: number }).value;
            if (res.supported !== false && typeof raw === 'number' && Number.isFinite(raw)) {
                this.beMertonPdPct.value = raw * 100;
                this.beMertonNote.value = 'MertonPD ← tính theo công thức #261';
                return;
            }
            this.beMertonPdPct.value = null;
            this.beMertonNote.value = res.message || 'tính theo công thức #261 lỗi — CDF local';
        } catch (e) {
            this.beMertonPdPct.value = null;
            this.beMertonNote.value = formatRequestError(e);
        }
    }

    setTab(tab: Cfo002Tab): void {
        this.activeTab.value = tab;
    }

    selectPeriod(period: string): void {
        this.selectedPeriod.value = period;
    }

    toggleExplain(): void {
        this.explainOpen.value = !this.explainOpen.value;
    }

    exportExcel(): void {
        const header = 'Kỳ,X1,X2,X3,X4,X5,Z,Δ,YoY,Vùng\n';
        const rows = this.zRows
            .map(
                (r) =>
                    `${r.period},${r.x1.toFixed(3)},${r.x2.toFixed(3)},${r.x3.toFixed(3)},${r.x4.toFixed(3)},${r.x5.toFixed(3)},${r.z.toFixed(2)},${r.delta === null ? '' : r.delta.toFixed(2)},${r.yoy === null ? '' : r.yoy.toFixed(2)},${vungOf(r.z)}`,
            )
            .join('\n');
        const blob = new Blob([header + rows], {type: 'text/csv;charset=utf-8;'});
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'z-score-12q.csv';
        link.click();
        URL.revokeObjectURL(url);
    }

    goToCovenantSettings(): void {
        navigateToScreenId('CFO102_A');
    }
}

function vungOf(z: number): 'An toàn' | 'Cảnh báo' | 'Nguy hiểm' {
    if (z >= NGUONG_AN_TOAN) return 'An toàn';
    if (z >= NGUONG_NGUY_HIEM) return 'Cảnh báo';
    return 'Nguy hiểm';
}

// Xấp xỉ CDF chuẩn (Abramowitz-Stegun 7.1.26) — fallback khi #261 lỗi
function fallbackNormalCdf(x: number): number {
    const t = 1 / (1 + 0.2316419 * Math.abs(x));
    const d = 0.3989423 * Math.exp((-x * x) / 2);
    let p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
    if (x > 0) p = 1 - p;
    return p;
}
