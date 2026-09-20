/**
 * CFO 010 — A: CAPEX & Tài sản cố định (MAIN-CFO-10)
 *
 * BA: .claude/projects/financial-app/screens/fn-cfo-010/business-analysis.md
 * Phase 0 — chưa có BE (module `cfo` mới, domain "new-logic"). Toàn bộ dữ liệu mock hard-code.
 *
 * SỐ LIỆU CANONICAL (BA §2.2, KHÔNG bịa lại):
 * - 2 kỳ THẬT `2026-Q1` (CAPEX 7,5 tỷ / Net PP&E 135,0 tỷ) và `2026-Q2` (CAPEX 8,0 tỷ / Net PP&E
 *   140,0 tỷ) — khớp CHÍNH XÁC `data002.a.vm.ts` (field phẳng `CAPEX`/`TSCD_NG`/`TSCD_HMLK` + B01
 *   dòng "TSCĐ (nguyên giá − hao mòn)" + B03 dòng "II. Lưu chuyển tiền từ hoạt động đầu tư").
 * - 6 kỳ còn lại (2024-Q3 → 2025-Q4) là chuỗi MINH HOẠ tự thiết kế (data002 chỉ có 2 kỳ canonical).
 *   Đánh dấu `isThat: false`, UI phải gắn badge "Minh hoạ" — không được hiển thị lẫn với 2 kỳ thật.
 * - Toàn bộ Nguyên giá/Hao mòn lũy kế 8 kỳ là SUY DIỄN (INFERRED), tách từ 1 số Net PP&E ròng bằng
 *   3 giả định có kiểm chứng toán học (BA §1.3): (1) Khấu hao = 3,0 tỷ/quý cố định trong toàn bộ 8
 *   quý — KHÁC với `fn-cfo-004` Tab2 APV dùng "D&A minh hoạ 3,0 tỷ/NĂM" (2 baseline độc lập có chủ
 *   đích, KHÔNG được âm thầm hợp nhất — BA §1.3 điểm 1, §9 điểm 2); (2) Thanh lý = 0 xuyên suốt;
 *   (3) CAPEX 2026-Q1/Q2 = toàn bộ dòng CF đầu tư gộp của `data002` (không có hoạt động đầu tư nào
 *   khác). Nguyên giá/Hao mòn lũy kế MỞ ĐẦU tại 2024-Q3 (157,5/45,0 tỷ) hoàn toàn tự chọn, chỉ ảnh
 *   hưởng phần trình bày Gross/Hao mòn, KHÔNG ảnh hưởng Net PP&E hay CAPEX.
 * - "Đóng" (Nguyên giá/Hao mòn lũy kế) và Net PP&E/Δ QoQ đều được TÍNH từ "Mở" + CAPEX/Khấu hao
 *   (buildRollForwardRows dưới) — không hard-code trùng lặp — để công thức roll-forward luôn đúng
 *   theo cấu trúc, không thể lệch dù chỉ 1 dòng trong 8 dòng (risk-matrix R-FN-CFO-010-03).
 */
import {Bean, defineScreenRegistration, navigateToScreenId, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';

export interface Cfo010QuarterInput {
    period: string; // yyyy-Qn
    nguyenGiaMo: number;
    capex: number;
    haoMonMo: number;
    khauHao: number;
    isThat: boolean; // true = số liệu thật khớp data002.a.vm.ts, false = minh hoạ (BA §2.2)
}

export interface Cfo010RollForwardRow extends Cfo010QuarterInput {
    nguyenGiaDong: number; // = nguyenGiaMo + capex (không thanh lý — BA §1.3 giả định #2)
    haoMonDong: number; // = haoMonMo + khauHao
    netPPE: number; // = nguyenGiaDong − haoMonDong
    pctDaKhauHao: number | null; // = haoMonDong / nguyenGiaDong — null khi nguyenGiaDong <= 0 (BA §2.6)
    deltaQoQAbs: number | null; // = netPPE kỳ này − netPPE kỳ trước (= CAPEX − Khấu hao)
    deltaQoQPct: number | null;
}

const CFO010_A_REG = defineScreenRegistration({
    path: 'cfo/010/a',
    layout: {screenTitle: 'CAPEX & Tài sản cố định'},
});

const AS_OF = '2026-Q2'; // Khớp asOf của data002.a.vm.ts (kỳ báo cáo mặc định)

// TODO BE: nạp thật từ GET /cfo/capex/register?asOf= khi có backend
// 8 quý (2024-Q3 → 2026-Q2) — 2 kỳ cuối THẬT khớp data002.a.vm.ts, 6 kỳ đầu MINH HOẠ (BA §2.2/§1.3).
// Đơn vị: VNĐ (tỷ × 1_000_000_000). Chỉ lưu "Mở" + CAPEX/Khấu hao — "Đóng"/Net PP&E/Δ QoQ được TÍNH
// (buildRollForwardRows), không hard-code trùng để tránh lệch công thức.
const QUARTERS: Cfo010QuarterInput[] = [
    {
        period: '2024-Q3',
        nguyenGiaMo: 157_500_000_000,
        capex: 5_000_000_000,
        haoMonMo: 45_000_000_000,
        khauHao: 3_000_000_000,
        isThat: false
    },
    {
        period: '2024-Q4',
        nguyenGiaMo: 162_500_000_000,
        capex: 5_500_000_000,
        haoMonMo: 48_000_000_000,
        khauHao: 3_000_000_000,
        isThat: false
    },
    {
        period: '2025-Q1',
        nguyenGiaMo: 168_000_000_000,
        capex: 5_800_000_000,
        haoMonMo: 51_000_000_000,
        khauHao: 3_000_000_000,
        isThat: false
    },
    {
        period: '2025-Q2',
        nguyenGiaMo: 173_800_000_000,
        capex: 6_200_000_000,
        haoMonMo: 54_000_000_000,
        khauHao: 3_000_000_000,
        isThat: false
    },
    {
        period: '2025-Q3',
        nguyenGiaMo: 180_000_000_000,
        capex: 6_500_000_000,
        haoMonMo: 57_000_000_000,
        khauHao: 3_000_000_000,
        isThat: false
    },
    {
        period: '2025-Q4',
        nguyenGiaMo: 186_500_000_000,
        capex: 7_000_000_000,
        haoMonMo: 60_000_000_000,
        khauHao: 3_000_000_000,
        isThat: false
    },
    {
        period: '2026-Q1',
        nguyenGiaMo: 193_500_000_000,
        capex: 7_500_000_000,
        haoMonMo: 63_000_000_000,
        khauHao: 3_000_000_000,
        isThat: true
    },
    {
        period: '2026-Q2',
        nguyenGiaMo: 201_000_000_000,
        capex: 8_000_000_000,
        haoMonMo: 66_000_000_000,
        khauHao: 3_000_000_000,
        isThat: true
    },
];

/** BA §2.3 quy tắc 1/2/4. Đóng/Net PP&E tính từ Mở + CAPEX/Khấu hao — công thức luôn đúng theo cấu trúc. */
function buildRollForwardRows(quarters: Cfo010QuarterInput[]): Cfo010RollForwardRow[] {
    const base = quarters.map((q) => {
        const nguyenGiaDong = q.nguyenGiaMo + q.capex;
        const haoMonDong = q.haoMonMo + q.khauHao;
        const netPPE = nguyenGiaDong - haoMonDong;
        // BA §2.6: Nguyên giá đóng = 0 → "—" thay vì Infinity/NaN
        const pctDaKhauHao = nguyenGiaDong > 0 ? haoMonDong / nguyenGiaDong : null;
        return {...q, nguyenGiaDong, haoMonDong, netPPE, pctDaKhauHao};
    });
    return base.map((row, i) => {
        const prev = i > 0 ? base[i - 1] : null;
        const deltaQoQAbs = prev ? row.netPPE - prev.netPPE : null;
        const deltaQoQPct = prev && prev.netPPE > 0 ? ((row.netPPE - prev.netPPE) / prev.netPPE) * 100 : null;
        return {...row, deltaQoQAbs, deltaQoQPct};
    });
}

@Bean(CFO010_A_REG)
export class Cfo010A extends ScreenModel {
    readonly asOf = ref(AS_OF);
    readonly explainOpen = ref(false);

    readonly rollForwardRows = computed<Cfo010RollForwardRow[]>(() => buildRollForwardRows(QUARTERS));

    readonly kyHienTai = computed(() => this.rollForwardRows.value.at(-1)!);
    readonly tuKy = computed(() => this.rollForwardRows.value[0]?.period ?? '');
    readonly denKy = computed(() => this.kyHienTai.value.period);

    // 4 KPI card (BA §2.1) — kỳ hiện tại 2026-Q2
    readonly capexHienTai = computed(() => this.kyHienTai.value.capex);
    readonly netPpeHienTai = computed(() => this.kyHienTai.value.netPPE);
    readonly heSoTaiDauTu = computed(() =>
        this.kyHienTai.value.khauHao > 0 ? this.kyHienTai.value.capex / this.kyHienTai.value.khauHao : null,
    );
    readonly deltaNetPPEQoQ = computed(() => ({
        abs: this.kyHienTai.value.deltaQoQAbs,
        pct: this.kyHienTai.value.deltaQoQPct,
    }));

    readonly hasData = computed(() => this.rollForwardRows.value.length > 0);

    // Chart 1 — CAPEX (cột) vs Khấu hao (đường) — BA §2.3 rule 3: Hệ số tái đầu tư = CAPEX/Khấu hao
    readonly capexVsKhauHaoChartOption = computed(() => ({
        grid: {left: 64, right: 24, top: 32, bottom: 32},
        tooltip: {trigger: 'axis' as const},
        legend: {top: 0},
        xAxis: {type: 'category' as const, data: this.rollForwardRows.value.map((r) => r.period)},
        yAxis: [{type: 'value' as const, name: '₫'}],
        series: [
            {
                name: 'CAPEX',
                type: 'bar' as const,
                data: this.rollForwardRows.value.map((r) => r.capex),
            },
            {
                name: 'Khấu hao',
                type: 'line' as const,
                data: this.rollForwardRows.value.map((r) => r.khauHao),
                smooth: false,
            },
        ],
    }));

    // Chart 2 — Nguyên giá đóng (vùng) vs Net PP&E (đường)
    readonly grossVsNetChartOption = computed(() => ({
        grid: {left: 64, right: 24, top: 32, bottom: 32},
        tooltip: {trigger: 'axis' as const},
        legend: {top: 0},
        xAxis: {type: 'category' as const, data: this.rollForwardRows.value.map((r) => r.period)},
        yAxis: [{type: 'value' as const, name: '₫'}],
        series: [
            {
                name: 'Nguyên giá (đóng)',
                type: 'line' as const,
                data: this.rollForwardRows.value.map((r) => r.nguyenGiaDong),
                smooth: true,
                areaStyle: {opacity: 0.1},
            },
            {
                name: 'Net PP&E',
                type: 'line' as const,
                data: this.rollForwardRows.value.map((r) => r.netPPE),
                smooth: true,
                areaStyle: {opacity: 0.18},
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

    /** BA §2.4 "Xuất Excel" — bảng roll-forward 8 quý, client-side CSV mock */
    exportExcel(): void {
        // TODO BE: thay bằng gọi API export Excel thật (blob response) khi có backend
        const header = 'Kỳ,Nguyên giá mở,CAPEX,Nguyên giá đóng,Hao mòn LK mở,Khấu hao,Hao mòn LK đóng,Net PP&E,% đã khấu hao,Δ QoQ,Nguồn\n';
        const rows = this.rollForwardRows.value
            .map(
                (r) =>
                    `${r.period},${r.nguyenGiaMo},${r.capex},${r.nguyenGiaDong},${r.haoMonMo},${r.khauHao},${r.haoMonDong},${r.netPPE},${r.pctDaKhauHao === null ? '' : (r.pctDaKhauHao * 100).toFixed(1) + '%'},${r.deltaQoQPct === null ? '' : r.deltaQoQPct.toFixed(1) + '%'},${r.isThat ? 'Thật' : 'Minh hoạ'}`,
            )
            .join('\n');
        const blob = new Blob([header + rows], {type: 'text/csv;charset=utf-8;'});
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'cfo-capex-ppe-rollforward.csv';
        link.click();
        URL.revokeObjectURL(url);
    }

    /** BA §2.4 "Mở nguồn dữ liệu" — fn-data-002 đã bootstrap thật */
    goToDataSource(): void {
        navigateToScreenId('DATA002_A');
    }

    /**
     * BA §2.4 "→ Thuê vs Mua tài sản mới" — fn-cfo-004 Tab3 đã bootstrap thật.
     * navigateToScreenId KHÔNG hỗ trợ query param mở sẵn tab — mở màn mặc định (BA §2.4 nhánh "nếu
     * không thì mở màn mặc định"). 1 chiều — KHÔNG sửa cfo004.a.vm.ts/index.vue.
     */
    goToCfo004(): void {
        navigateToScreenId('CFO004_A');
    }
}
