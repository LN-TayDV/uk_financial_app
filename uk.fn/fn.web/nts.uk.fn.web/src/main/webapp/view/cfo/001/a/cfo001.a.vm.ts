/**
 * CFO 001 — A: Phân tích Dupont (ROE) (MAIN-CFO-01)
 *
 * BA: .claude/legacy/agents/projects/financial-app/screens/fn-cfo-001/business-analysis.md
 * Phase 0 — chưa có BE. Bảng + chart RANGE 8Q (2024-Q3 → 2026-Q2, cột 2024-Q3 "Trống" để test rule
 * "Thiếu kỳ giữa dải → cột —"), toggle "Mở rộng 5 nhân tố" (Extended DuPont), tab phụ ROIC/Kinh tế
 * (ROIC, Spread ROIC−WACC, EVA), banner SGR khi RevGrowth (YoY) > SGR.
 *
 * SỐ LIỆU CANONICAL (BA §10, KHÔNG bịa lại): Doanh thu thuần 238,9 tỷ ₫, Gánh nặng thuế 0,80,
 * Gánh nặng lãi vay 0,88, Biên LN hoạt động 11,65% (kỳ hiện tại 2026-Q2) → Biên LN ròng ≈ 8,2% →
 * ROE kỳ hiện tại = 18,5% (Vòng quay TS 0,92 lần × Đòn bẩy 2,45 lần — 2 driver này Phase 0 không có
 * canonical riêng, chọn để khớp đúng ROE=18,5%). WACC = 11,15% (`fn-cfo-101`). EVA kỳ hiện tại =
 * 4.283.000.000₫. Thuế suất TNDN 20% khớp `fn-sys-102`.
 */
import {Bean, defineScreenRegistration, navigateToScreenId, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';
import {formatRequestError, postFormulaEvaluate,} from '../../../func/001/a/finance-formulas/utils/finance-formula-api';

export type Cfo001Tab = 'dupont' | 'roic';

export interface Cfo001PeriodDriver {
    period: string;
    missing?: boolean;
    ganhNangThue: number; // Gánh nặng thuế (LNST/LN trước thuế)
    ganhNangLaiVay: number; // Gánh nặng lãi vay (LN trước thuế/EBIT)
    bienLNHoatDong: number; // % — EBIT/Doanh thu
    vongQuayTaiSan: number; // lần
    heSoDonBay: number; // lần
}

export interface Cfo001RoicPeriod {
    period: string;
    missing?: boolean;
    roic: number; // %
    eva: number; // ₫
}

const CFO001_A_REG = defineScreenRegistration({
    path: 'cfo/001/a',
    layout: {screenTitle: 'Phân tích Dupont (ROE)'},
});

// TODO BE: đọc readonly từ GET /settings/sys/tax-model (fn-sys-102) khi có API cross-module thật
const THUE_SUAT_TNDN = 20;

// WACC canonical — SET-CFO-01; ưu tiên evaluate #88 nếu ≈11.15%, không thì freeze BA
const WACC_CANONICAL = 11.15;

// RANGE 8Q — 2024-Q3 cố ý "Trống" (thiếu BCTC) để test UAT-CFO01-02; spine chung fn-data-001/fn-gov-001
// bắt đầu 2024-Q1 nhưng 8 kỳ gần nhất trong dải hiện có là 2024-Q3 → 2026-Q2 (BA §10)
const DUPONT_DRIVERS: Cfo001PeriodDriver[] = [
    {
        period: '2024-Q3',
        missing: true,
        ganhNangThue: 0,
        ganhNangLaiVay: 0,
        bienLNHoatDong: 0,
        vongQuayTaiSan: 0,
        heSoDonBay: 0
    },
    {
        period: '2024-Q4',
        ganhNangThue: 0.78,
        ganhNangLaiVay: 0.85,
        bienLNHoatDong: 10.2,
        vongQuayTaiSan: 0.88,
        heSoDonBay: 2.3
    },
    {
        period: '2025-Q1',
        ganhNangThue: 0.78,
        ganhNangLaiVay: 0.86,
        bienLNHoatDong: 10.45,
        vongQuayTaiSan: 0.89,
        heSoDonBay: 2.34
    },
    {
        period: '2025-Q2',
        ganhNangThue: 0.79,
        ganhNangLaiVay: 0.86,
        bienLNHoatDong: 10.7,
        vongQuayTaiSan: 0.9,
        heSoDonBay: 2.36
    },
    {
        period: '2025-Q3',
        ganhNangThue: 0.79,
        ganhNangLaiVay: 0.87,
        bienLNHoatDong: 10.95,
        vongQuayTaiSan: 0.9,
        heSoDonBay: 2.38
    },
    {
        period: '2025-Q4',
        ganhNangThue: 0.8,
        ganhNangLaiVay: 0.87,
        bienLNHoatDong: 11.2,
        vongQuayTaiSan: 0.91,
        heSoDonBay: 2.4
    },
    {
        period: '2026-Q1',
        ganhNangThue: 0.8,
        ganhNangLaiVay: 0.88,
        bienLNHoatDong: 11.4,
        vongQuayTaiSan: 0.91,
        heSoDonBay: 2.42
    },
    // Kỳ hiện tại — CANONICAL: margin ≈8,2% (0,80×0,88×11,65%), ROE = 18,5% (BA §10)
    {
        period: '2026-Q2',
        ganhNangThue: 0.8,
        ganhNangLaiVay: 0.88,
        bienLNHoatDong: 11.65,
        vongQuayTaiSan: 0.92,
        heSoDonBay: 2.45
    },
];

// Tab ROIC/Kinh tế — 7 kỳ minh hoạ độc lập (bảng hiển thị, không phải input tính lại); kỳ hiện tại
// tính LIVE qua NOPAT/InvestedCapital bên dưới để khớp đúng EVA canonical 4.283.000.000₫
const ROIC_HISTORY: Cfo001RoicPeriod[] = [
    {period: '2024-Q3', missing: true, roic: 0, eva: 0},
    {period: '2024-Q4', roic: 10.4, eva: -620_000_000},
    {period: '2025-Q1', roic: 11.1, eva: -20_000_000},
    {period: '2025-Q2', roic: 11.9, eva: 930_000_000},
    {period: '2025-Q3', roic: 12.6, eva: 1_940_000_000},
    {period: '2025-Q4', roic: 13.2, eva: 2_790_000_000},
    {period: '2026-Q1', roic: 13.8, eva: 3_550_000_000},
];

// NOPAT/Invested Capital kỳ hiện tại — chọn để EVA = NOPAT − WACC×IC ≈ 4.283.000.000₫ (canonical BA §10)
const NOPAT_HIEN_TAI = 19_600_000_000;
const INVESTED_CAPITAL_HIEN_TAI = 137_370_000_000;

type Cfo001DupontRowValue = Cfo001PeriodDriver & { bienLNRong: number | null; roe: number | null };
type Cfo001DupontUnit = 'percent' | 'times' | 'ratio';

interface Cfo001DupontMetricDef {
    id: string;
    label: string;
    unit: Cfo001DupontUnit;
    extendedOnly: boolean;
    pick: (r: Cfo001DupontRowValue) => number | null;
}

// R-fmt-01…03 / R-table-05 (SoT): format tại VM trước khi bind grid — table* không có formatter cột.
// Không dùng fmtNum/fmtPct/fmtRatio (@common/screen): formatNumber() dưới đó strip() ký tự '.' của
// String(jsNumber) như group-separator rồi ghép lộn số nguyên/thập phân (vd 0.78 → "78,00" thay vì
// "0,78") — bug với input là number thô (chỉ đúng khi input đã là chuỗi format sẵn). cbm-format.ts
// đã né bug này bằng toLocaleString('vi-VN', …) — theo cùng cách ở đây thay vì sửa util dùng chung.
function fmtDecimal(value: number | null, digits: number): string {
    if (value === null || !Number.isFinite(value)) return '—';
    return value.toLocaleString('vi-VN', {minimumFractionDigits: digits, maximumFractionDigits: digits});
}

function formatPercent(value: number | null, digits = 2): string {
    const s = fmtDecimal(value, digits);
    return s === '—' ? s : `${s}%`;
}

function formatDupontMetric(unit: Cfo001DupontUnit, value: number | null): string {
    if (unit === 'percent') return formatPercent(value);
    if (unit === 'times') {
        const s = fmtDecimal(value, 2);
        return s === '—' ? s : `${s} lần`;
    }
    return fmtDecimal(value, 2);
}

function formatEvaValue(value: number | null): string {
    const s = fmtDecimal(value === null ? null : Math.round(value), 0);
    return s === '—' ? s : `${s}₫`;
}

// Bảng Dupont là ma trận nhân tố (hàng) × quý (cột) — Pattern K (uk-design.md §C5).
// 3 hàng cuối luôn hiện; 3 hàng "Gánh nặng…"/"Biên LN hoạt động" chỉ hiện khi bật "Mở rộng 5 nhân tố".
const DUPONT_METRIC_DEFS: Cfo001DupontMetricDef[] = [
    {
        id: 'ganhNangThue',
        label: 'Gánh nặng thuế',
        unit: 'ratio',
        extendedOnly: true,
        pick: (r) => (r.missing ? null : r.ganhNangThue)
    },
    {
        id: 'ganhNangLaiVay',
        label: 'Gánh nặng lãi vay',
        unit: 'ratio',
        extendedOnly: true,
        pick: (r) => (r.missing ? null : r.ganhNangLaiVay)
    },
    {
        id: 'bienLNHoatDong',
        label: 'Biên LN hoạt động (%)',
        unit: 'percent',
        extendedOnly: true,
        pick: (r) => (r.missing ? null : r.bienLNHoatDong)
    },
    {id: 'bienLNRong', label: 'Biên LN ròng (%)', unit: 'percent', extendedOnly: false, pick: (r) => r.bienLNRong},
    {
        id: 'vongQuayTaiSan',
        label: 'Vòng quay tài sản',
        unit: 'times',
        extendedOnly: false,
        pick: (r) => (r.missing ? null : r.vongQuayTaiSan)
    },
    {
        id: 'heSoDonBay',
        label: 'Đòn bẩy tài chính',
        unit: 'times',
        extendedOnly: false,
        pick: (r) => (r.missing ? null : r.heSoDonBay)
    },
    {id: 'roe', label: 'ROE (%)', unit: 'percent', extendedOnly: false, pick: (r) => r.roe},
];

@Bean(CFO001_A_REG)
export class Cfo001A extends ScreenModel {
    readonly activeTab = ref<Cfo001Tab>('dupont');
    readonly tabs = computed(() => [
        {id: 'dupont', title: 'Dupont ROE'},
        {id: 'roic', title: 'ROIC / Kinh tế'},
    ]);
    readonly extendedDupont = ref(true);
    readonly explainOpen = ref(false);

    readonly thueSuatTNDN = THUE_SUAT_TNDN;
    /** Mutated on successful #88 / settings; tests read plain number. */
    wacc = WACC_CANONICAL;
    readonly drivers = DUPONT_DRIVERS;
    readonly roicHistory = ROIC_HISTORY;

    /** KPI ROE kỳ hiện tại từ BE `evaluate(#30)` — fallback local nếu API lỗi. */
    readonly beRoePct = ref<number | null>(null);
    readonly beRoeSource = ref('local');
    readonly beRoeNote = ref('');
    readonly beWaccNote = ref('');

    // Bảng Dupont hiển thị Biên LN ròng / ROE tính live theo từng kỳ (kỳ Trống trả về null)
    readonly rows = computed<Cfo001DupontRowValue[]>(() =>
        this.drivers.map((d) => {
            if (d.missing) return {...d, bienLNRong: null as number | null, roe: null as number | null};
            const bienLNRong = d.ganhNangThue * d.ganhNangLaiVay * (d.bienLNHoatDong / 100);
            const roe = bienLNRong * d.vongQuayTaiSan * d.heSoDonBay;
            return {...d, bienLNRong: bienLNRong * 100, roe: roe * 100};
        }),
    );

    // Grid Bảng Dupont (nts-t-grid, Wave F) — matrix nhân tố × quý; index.vue watch(vm.dupontGrid*)
    // bind vào dupontGrid.columns/dataSource (primaryKey 'id', fixIdentityKeys ['metric']).
    readonly dupontGridColumns = computed(() => [
        {key: 'metric', headerText: 'Nhân tố', width: 220},
        ...this.drivers.map((d) => ({key: d.period, headerText: d.period, width: 96})),
    ]);

    readonly dupontGridRows = computed(() => {
        const defs = DUPONT_METRIC_DEFS.filter((m) => !m.extendedOnly || this.extendedDupont.value);
        const periods = this.rows.value;
        return defs.map((def) => {
            const row: Record<string, unknown> = {id: `dupont-${def.id}`, metric: def.label};
            for (const r of periods) row[r.period] = formatDupontMetric(def.unit, def.pick(r));
            return row;
        });
    });

    readonly kyHienTai = computed(() => this.rows.value.at(-1)!);
    readonly roeHienTai = computed(() => this.beRoePct.value ?? this.kyHienTai.value.roe ?? 0);
    readonly bienLNRongHienTai = computed(() => this.kyHienTai.value.bienLNRong ?? 0);

    // ΔQoQ/ΔYoY/CAGR ROE (wireframe §4: "ROE kỳ cuối 18,5% | ΔQoQ | ΔYoY | CAGR") — tính live theo
    // mảng rows đã có, không bịa số riêng. QoQ = so kỳ liền trước (.at(-2)); YoY = so cùng kỳ năm
    // trước, tức 4 quý trước kỳ hiện tại (.at(-5), vì kỳ hiện tại là .at(-1)).
    readonly deltaQoQ = computed(() => {
        const rows = this.rows.value;
        const prev = rows.at(-2);
        if (!prev || prev.roe === null) return null;
        return this.roeHienTai.value - prev.roe;
    });
    readonly deltaYoY = computed(() => {
        const rows = this.rows.value;
        const prevYear = rows.at(-5); // 4 quý trước kỳ hiện tại (cùng quý năm trước)
        if (!prevYear || prevYear.roe === null) return null;
        return this.roeHienTai.value - prevYear.roe;
    });
    // CAGR từ kỳ đầu tiên KHÔNG "Trống" trong dải đến kỳ hiện tại (RANGE 8Q có thể có kỳ thiếu đầu dải)
    readonly cagr = computed(() => {
        const rows = this.rows.value;
        const firstIdx = rows.findIndex((r) => !r.missing && r.roe !== null);
        const lastIdx = rows.length - 1;
        if (firstIdx < 0 || firstIdx >= lastIdx) return null;
        const first = rows[firstIdx].roe as number;
        const years = (lastIdx - firstIdx) / 4; // 4 quý/năm
        if (first <= 0 || years <= 0) return null;
        return (Math.pow(this.roeHienTai.value / first, 1 / years) - 1) * 100;
    });

    // Tab ROIC/Kinh tế — kỳ hiện tại tính live từ NOPAT/Invested Capital (BA §10)
    readonly nopatHienTai = NOPAT_HIEN_TAI;
    readonly investedCapitalHienTai = INVESTED_CAPITAL_HIEN_TAI;
    readonly roicHienTai = computed(() => (this.nopatHienTai / this.investedCapitalHienTai) * 100);
    readonly evaHienTai = computed(() => this.nopatHienTai - (this.wacc / 100) * this.investedCapitalHienTai);
    readonly spreadHienTai = computed(() => this.roicHienTai.value - this.wacc);

    readonly roicRows = computed(() => [
        ...this.roicHistory,
        {period: this.kyHienTai.value.period, roic: this.roicHienTai.value, eva: this.evaHienTai.value},
    ]);

    // Grid Bảng ROIC (nts-t-grid, Wave F) — matrix 2 chỉ tiêu (ROIC/EVA) × quý.
    readonly roicGridColumns = computed(() => [
        {key: 'metric', headerText: 'Chỉ tiêu', width: 220},
        ...this.roicRows.value.map((r) => ({key: r.period, headerText: r.period, width: 96})),
    ]);

    readonly roicGridRows = computed(() => {
        const periods = this.roicRows.value;
        const roicRow: Record<string, unknown> = {id: 'roic-roic', metric: 'ROIC (%)'};
        const evaRow: Record<string, unknown> = {id: 'roic-eva', metric: 'EVA (₫)'};
        for (const r of periods) {
            roicRow[r.period] = formatPercent(r.missing ? null : r.roic);
            evaRow[r.period] = formatEvaValue(r.missing ? null : r.eva);
        }
        return [roicRow, evaRow];
    });

    // SGR = ROE × tỷ lệ giữ lại (retention). RevGrowth (YoY) minh hoạ cao hơn SGR để demo banner
    // cảnh báo (UAT-CFO01-06) — TODO BE: khi có BCTC YoY thật, tính RevGrowth từ Doanh thu thực tế.
    readonly tyLeGiuLai = ref(0.65); // 1 − tỷ lệ chia cổ tức (mock 35%)
    readonly sgr = computed(() => this.roeHienTai.value * this.tyLeGiuLai.value);
    readonly revGrowthYoY = ref(14.2);
    readonly sgrBreach = computed(() => this.revGrowthYoY.value > this.sgr.value);

    readonly weekChartOption = computed(() => {
        const rows = this.rows.value;
        return {
            grid: {left: 48, right: 16, top: 24, bottom: 32},
            tooltip: {trigger: 'axis'},
            xAxis: {type: 'category', data: rows.map((r) => r.period)},
            yAxis: {type: 'value', name: '%'},
            series: [
                {
                    name: 'ROE (%)',
                    type: 'line',
                    data: rows.map((r) => r.roe),
                    smooth: true,
                    connectNulls: false,
                    areaStyle: {opacity: 0.08},
                },
            ],
        };
    });

    readonly roicChartOption = computed(() => {
        const rows = this.roicRows.value;
        return {
            grid: {left: 56, right: 16, top: 24, bottom: 32},
            tooltip: {trigger: 'axis'},
            xAxis: {type: 'category', data: rows.map((r) => r.period)},
            yAxis: [
                {type: 'value', name: '%'},
                {type: 'value', name: '₫'},
            ],
            series: [
                {
                    name: 'ROIC (%)',
                    type: 'line',
                    yAxisIndex: 0,
                    data: rows.map((r) => (r.missing ? null : r.roic)),
                    connectNulls: false
                },
                {
                    name: 'WACC (%)',
                    type: 'line',
                    yAxisIndex: 0,
                    data: rows.map(() => this.wacc),
                    lineStyle: {type: 'dashed'},
                    symbol: 'none'
                },
                {name: 'EVA (₫)', type: 'bar', yAxisIndex: 1, data: rows.map((r) => (r.missing ? null : r.eva))},
            ],
        };
    });

    init(): void {
    }

    mount(): void {
        void this.refreshRoeFromFormula30();
        void this.refreshWaccFromFormula88();
    }

    destroy(): void {
    }

    /**
     * WACC display ← evaluate #88 when within 0.05pp of BA 11.15%; else keep freeze.
     * Params mirror SET-CFO-01 baseline (no preferred).
     */
    async refreshWaccFromFormula88(): Promise<void> {
        try {
            const res = await postFormulaEvaluate({
                formulaNumber: 88,
                params: {
                    weightDebt: 0.35,
                    costDebt: 0.098,
                    taxRate: 0.2,
                    weightPreferred: 0,
                    costPreferred: 0,
                    weightEquity: 0.65,
                    costEquity: 0.12825,
                },
            });
            const raw = res.result ?? (res as { value?: number }).value;
            if (res.supported !== false && typeof raw === 'number' && Number.isFinite(raw)) {
                const pct = raw * 100;
                if (Math.abs(pct - WACC_CANONICAL) < 0.05) {
                    this.wacc = pct;
                    this.beWaccNote.value = 'WACC ← tính theo công thức #88';
                    return;
                }
                this.wacc = WACC_CANONICAL;
                this.beWaccNote.value = `tính theo công thức #88=${pct.toFixed(2)}% ≠ BA ${WACC_CANONICAL}% — giữ freeze`;
                return;
            }
            this.wacc = WACC_CANONICAL;
            this.beWaccNote.value = res.message || 'tính theo công thức #88 lỗi — giữ WACC freeze BA';
        } catch (e) {
            this.wacc = WACC_CANONICAL;
            this.beWaccNote.value = formatRequestError(e);
        }
    }

    /**
     * P0 wire: ROE kỳ hiện tại = dom.formula #30 (DuPont 3-factor).
     * profitMargin = taxBurden × interestBurden × EBIT margin (decimal).
     */
    async refreshRoeFromFormula30(): Promise<void> {
        const k = this.kyHienTai.value;
        if (k.missing) {
            this.beRoePct.value = null;
            this.beRoeSource.value = 'local';
            return;
        }
        const profitMargin = k.ganhNangThue * k.ganhNangLaiVay * (k.bienLNHoatDong / 100);
        try {
            const res = await postFormulaEvaluate({
                formulaNumber: 30,
                params: {
                    profitMargin,
                    assetTurnover: k.vongQuayTaiSan,
                    equityMultiplier: k.heSoDonBay,
                },
            });
            const raw = res.result ?? (res as { value?: number }).value;
            if (res.supported !== false && typeof raw === 'number' && Number.isFinite(raw)) {
                this.beRoePct.value = raw * 100;
                this.beRoeSource.value = 'tính theo công thức #30';
                this.beRoeNote.value = 'ROE kỳ hiện tại ← tính theo công thức #30';
                return;
            }
            this.beRoePct.value = null;
            this.beRoeSource.value = 'local';
            this.beRoeNote.value = res.message || 'tính theo công thức #30 lỗi — dùng local Dupont';
        } catch (e) {
            this.beRoePct.value = null;
            this.beRoeSource.value = 'local';
            this.beRoeNote.value = formatRequestError(e);
        }
    }

    setTab(tab: Cfo001Tab): void {
        this.activeTab.value = tab;
    }

    toggleExplain(): void {
        this.explainOpen.value = !this.explainOpen.value;
    }

    /** Xuất Excel — mock client-side, chưa có API export thật */
    exportExcel(): void {
        const header = 'Kỳ,Biên LN ròng (%),Vòng quay TS,Đòn bẩy,ROE (%)\n';
        const rows = this.rows.value
            .map((r) => `${r.period},${r.missing ? '' : r.bienLNRong?.toFixed(2)},${r.missing ? '' : r.vongQuayTaiSan},${r.missing ? '' : r.heSoDonBay},${r.missing ? '' : r.roe?.toFixed(2)}`)
            .join('\n');
        const blob = new Blob([header + rows], {type: 'text/csv;charset=utf-8;'});
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'dupont-roe.csv';
        link.click();
        URL.revokeObjectURL(url);
    }

    /** "Xem BCTC gốc" — DATA-02 đã bootstrap thật */
    goToBctcGoc(): void {
        navigateToScreenId('DATA002_A');
    }
}
