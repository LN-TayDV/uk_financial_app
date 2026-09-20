/**
 * CFO 011 — A: Lịch sử Gọi vốn & Cơ cấu Sở hữu (MAIN-CFO-11)
 *
 * BA: .claude/projects/financial-app/screens/fn-cfo-011/business-analysis.md
 * Phase 0 — chưa có BE (domain CapTable là "new-logic", ngoài phạm vi). Toàn bộ dữ liệu mock hard-code.
 *
 * ⚠️ ĐỌC BA §1.2 TRƯỚC KHI SỬA TEXT: 4 mốc định giá dưới đây ($870.906 → $2.672.187 → $10.333.757 →
 * $25.025.373 giả định) là quy mô một STARTUP GIAI ĐOẠN ĐẦU tại THỜI ĐIỂM SÁNG LẬP — hoàn toàn KHÔNG
 * phải định giá công ty HIỆN TẠI (công ty đang phân tích trong toàn hệ thống đã trưởng thành, DT thuần
 * 300 tỷ₫/quý). Đây là hồ sơ LỊCH SỬ gọi vốn, đơn vị USD giữ nguyên bản (không quy đổi VNĐ — không có
 * tỷ giá trong Excel để quy đổi, quy đổi sẽ là bịa số). Banner cảnh báo ngữ cảnh này PHẢI hiển thị cố
 * định, không dismissible (khác `ui-notification` — đây là cảnh báo thường trực, không phải toast).
 *
 * SỐ LIỆU CANONICAL — 100% EVIDENCED (BA §2.2/§2.3), copy nguyên giá trị cached trực tiếp từ
 * `FIN-VALUE_DB`/`FIN-VALUE_CWS` trong Excel gốc (đọc bằng `data_only=True`, KHÔNG qua công thức suy
 * diễn nào của BA/Coder) — KHÁC hẳn `fn-apar-003`/`fn-cfo-010` nơi phải tự thiết kế/tách số liệu.
 * KHÔNG được làm tròn khác, KHÔNG được tính lại theo công thức riêng.
 *
 * "Exit" là kịch bản GIẢ ĐỊNH, không phải sự kiện đã xảy ra (công ty vẫn đang hoạt động, có BCTC hàng
 * quý) — mọi chỗ nhắc tới Exit (KPI/bảng/chart) đều phải kèm nhãn "(giả định)".
 *
 * Màn này KHÔNG cross-screen — không sửa file nào khác ngoài 3 file dưới `view/cfo/011/a/`.
 */
import {Bean, defineScreenRegistration, navigateToScreenId, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';

export interface Cfo011CapitalRoundRow {
    vong: string; // "Sáng lập" | "Vòng 1" | "Vòng 2"
    thoiDiem: string; // nhãn tương đối theo Excel gốc — KHÔNG map năm dương lịch (BA §1.2)
    nhaDauTu: string;
    soTienGop: number; // USD
    dinhGiaPostMoney: number; // USD
    phanTramSoHuu: number; // % tại vòng đó (0-100)
    giaPerShare: number; // USD/cổ phần
    coPhanPhatHanh: number;
}

export interface Cfo011ExitRow {
    coDong: string;
    vonGop: number; // USD
    phanTramSoHuuExit: number; // % (0-100)
    giaTriExitGiaDinh: number; // USD — luôn kèm nhãn "(giả định)" khi hiển thị
    roi: number; // lần (x)
    isTotal: boolean; // true = dòng "Tổng", render bold
}

export interface Cfo011BuildUpRow {
    vong: string; // "Vòng 1" | "Vòng 2" | "Exit (giả định)"
    discountRatePct: number; // % (0-100)
    thanhPhanChinh: string;
}

const CFO011_A_REG = defineScreenRegistration({
    path: 'cfo/011/a',
    layout: {screenTitle: 'Lịch sử Gọi vốn & Cơ cấu Sở hữu'},
});

// TODO BE: nạp thật từ GET /cfo/cap-table/history khi có backend (BA §2.7 — KHÔNG tạo ở Phase 2)
// Bảng Lịch sử Gọi vốn (BA §2.2) — 4 dòng, 100% EVIDENCED, trích thẳng FIN-VALUE_CWS rows 42-65.
const CAPITAL_HISTORY_ROWS: Cfo011CapitalRoundRow[] = [
    {
        vong: 'Sáng lập',
        thoiDiem: 'Năm 0',
        nhaDauTu: 'Nhà sáng lập 1',
        soTienGop: 435_453,
        dinhGiaPostMoney: 870_906,
        phanTramSoHuu: 50.0,
        giaPerShare: 8.71,
        coPhanPhatHanh: 50_000,
    },
    {
        vong: 'Sáng lập',
        thoiDiem: 'Năm 0',
        nhaDauTu: 'Nhà sáng lập 2',
        soTienGop: 435_453,
        dinhGiaPostMoney: 870_906,
        phanTramSoHuu: 50.0,
        giaPerShare: 8.71,
        coPhanPhatHanh: 50_000,
    },
    {
        vong: 'Vòng 1',
        thoiDiem: 'Năm 1 - Tháng 5',
        nhaDauTu: 'Nhà đầu tư 1',
        soTienGop: 1_096_803,
        dinhGiaPostMoney: 2_672_187,
        phanTramSoHuu: 41.05,
        giaPerShare: 15.75,
        coPhanPhatHanh: 69_621,
    },
    {
        vong: 'Vòng 2',
        thoiDiem: 'Năm 1 - Tháng 11',
        nhaDauTu: 'Nhà đầu tư 2',
        soTienGop: 612_970,
        dinhGiaPostMoney: 10_333_757,
        phanTramSoHuu: 5.93,
        giaPerShare: 57.31,
        coPhanPhatHanh: 10_696,
    },
];

// Bảng Cơ cấu sở hữu tại Exit & ROI giả định (BA §2.3) — 5 dòng, FIN-VALUE_CWS rows 70-75.
const EXIT_SCENARIO_ROWS: Cfo011ExitRow[] = [
    {
        coDong: 'Nhà sáng lập 1',
        vonGop: 435_453,
        phanTramSoHuuExit: 27.73,
        giaTriExitGiaDinh: 6_939_264,
        roi: 15.94,
        isTotal: false
    },
    {
        coDong: 'Nhà sáng lập 2',
        vonGop: 435_453,
        phanTramSoHuuExit: 27.73,
        giaTriExitGiaDinh: 6_939_264,
        roi: 15.94,
        isTotal: false
    },
    {
        coDong: 'Nhà đầu tư 1',
        vonGop: 1_096_803,
        phanTramSoHuuExit: 38.61,
        giaTriExitGiaDinh: 9_662_409,
        roi: 8.81,
        isTotal: false
    },
    {
        coDong: 'Nhà đầu tư 2',
        vonGop: 612_970,
        phanTramSoHuuExit: 5.93,
        giaTriExitGiaDinh: 1_484_436,
        roi: 2.42,
        isTotal: false
    },
    {
        coDong: 'Tổng',
        vonGop: 2_580_679,
        phanTramSoHuuExit: 100,
        giaTriExitGiaDinh: 25_025_373,
        roi: 9.70,
        isTotal: true
    },
];

// Phương pháp Build-up — discount rate 3 vòng (BA §2.4), [EVIDENCED] FIN-VALUE_DB rows 4-6, 12-39.
const BUILD_UP_ROWS: Cfo011BuildUpRow[] = [
    {
        vong: 'Vòng 1',
        discountRatePct: 75.5,
        thanhPhanChinh: 'Rf 6% + Phần bù rủi ro quy mô nhỏ 10% + 12 yếu tố rủi ro riêng công ty (Nhà sáng lập/Vốn/Đội ngũ/Công nghệ/Sản xuất/Nhà cung cấp/Cạnh tranh/Tăng trưởng ngành/Chính sách...)',
    },
    {
        vong: 'Vòng 2',
        discountRatePct: 48.0,
        thanhPhanChinh: 'Rủi ro giảm dần khi công ty đã qua giai đoạn chứng minh (POP — Proof of Product)',
    },
    {
        vong: 'Exit (giả định)',
        discountRatePct: 25.0,
        thanhPhanChinh: 'Rủi ro thấp nhất — gần với chi phí vốn của DN trưởng thành',
    },
];

@Bean(CFO011_A_REG)
export class Cfo011A extends ScreenModel {
    readonly explainOpen = ref(false);

    readonly capitalHistoryRows = computed<Cfo011CapitalRoundRow[]>(() => CAPITAL_HISTORY_ROWS);
    readonly exitScenarioRows = computed<Cfo011ExitRow[]>(() => EXIT_SCENARIO_ROWS);
    readonly buildUpRows = computed<Cfo011BuildUpRow[]>(() => BUILD_UP_ROWS);

    // 4 KPI card (BA §2.1) — copy CHÍNH XÁC, không tính lại
    readonly tongVonDaHuyDong = computed(() => 2_580_679);
    readonly dinhGiaVongGanNhat = computed(() => 10_333_757);
    readonly soHuuNhaSangLap = computed(() => 55.46); // = 27,73% × 2 (FIN-VALUE_CWS!G42/G43)
    readonly roiExitGiaDinh = computed(() => 9.70); // FIN-VALUE_CWS!F75

    readonly hasData = computed(() => this.capitalHistoryRows.value.length > 0);

    // Chart 1 — Pha loãng sở hữu qua từng vòng (stacked bar): Sáng lập → Vòng 1 → Vòng 2.
    // Founder1/Founder2 tại "Sáng lập" và "Vòng 2" là EVIDENCED trực tiếp (BA §2.2/§2.3). Tại "Vòng 1",
    // Excel chỉ cho % sở hữu của Nhà đầu tư 1 tại vòng đó (41,05% — EVIDENCED); phần còn lại (58,95%)
    // được chia đều cho 2 Nhà sáng lập — suy ra cơ học từ đúng số EVIDENCED, nhất quán với việc 2 Nhà
    // sáng lập luôn sở hữu bằng nhau ở cả 2 mốc đã biết (Sáng lập 50/50, Vòng 2 27,73/27,73) — KHÔNG
    // phải số tự chọn.
    readonly ownershipDilutionChartOption = computed(() => {
        const investor1AtRound1 = 41.05;
        const foundersAtRound1 = (100 - investor1AtRound1) / 2;
        const stages = ['Sáng lập', 'Vòng 1', 'Vòng 2'];
        const founder1 = [50.0, foundersAtRound1, 27.73];
        const founder2 = [50.0, foundersAtRound1, 27.73];
        const investor1 = [0, investor1AtRound1, 38.61];
        const investor2 = [0, 0, 5.93];
        return {
            grid: {left: 56, right: 24, top: 32, bottom: 32},
            tooltip: {trigger: 'axis' as const},
            legend: {top: 0},
            xAxis: {type: 'category' as const, data: stages},
            yAxis: [{type: 'value' as const, name: '%', max: 100}],
            series: [
                {name: 'Nhà sáng lập 1', type: 'bar' as const, stack: 'ownership', data: founder1},
                {name: 'Nhà sáng lập 2', type: 'bar' as const, stack: 'ownership', data: founder2},
                {name: 'Nhà đầu tư 1', type: 'bar' as const, stack: 'ownership', data: investor1},
                {name: 'Nhà đầu tư 2', type: 'bar' as const, stack: 'ownership', data: investor2},
            ],
        };
    });

    // Chart 2 — Định giá công ty qua từng mốc (BA §1.2/§2.2/§2.3), Exit luôn kèm nhãn "(giả định)".
    readonly valuationGrowthChartOption = computed(() => ({
        grid: {left: 72, right: 24, top: 32, bottom: 32},
        tooltip: {trigger: 'axis' as const},
        xAxis: {type: 'category' as const, data: ['Sáng lập', 'Vòng 1', 'Vòng 2', 'Exit (giả định)']},
        yAxis: [{type: 'value' as const, name: 'USD'}],
        series: [
            {
                name: 'Định giá công ty (USD)',
                type: 'bar' as const,
                data: [870_906, 2_672_187, 10_333_757, 25_025_373],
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

    /** BA §2.6 "Xuất Excel" — 2 bảng lịch sử gọi vốn + Exit scenario, client-side CSV mock */
    exportExcel(): void {
        // TODO BE: thay bằng gọi API export Excel thật (blob response) khi có backend
        const header1 = 'Vòng,Thời điểm,Nhà đầu tư,Số tiền góp (USD),Định giá post-money (USD),% Sở hữu,Giá/cổ phần (USD),Cổ phần phát hành\n';
        const rows1 = this.capitalHistoryRows.value
            .map(
                (r) =>
                    `${r.vong},${r.thoiDiem},${r.nhaDauTu},${r.soTienGop},${r.dinhGiaPostMoney},${r.phanTramSoHuu.toFixed(2)}%,${r.giaPerShare},${r.coPhanPhatHanh}`,
            )
            .join('\n');
        const header2 = '\n\nCổ đông,Vốn góp (USD),% Sở hữu tại Exit (giả định),Giá trị tại Exit (giả định) (USD),ROI (x)\n';
        const rows2 = this.exitScenarioRows.value
            .map((r) => `${r.coDong},${r.vonGop},${r.phanTramSoHuuExit.toFixed(2)}%,${r.giaTriExitGiaDinh},${r.roi.toFixed(2)}x`)
            .join('\n');
        const blob = new Blob([header1 + rows1 + header2 + rows2], {type: 'text/csv;charset=utf-8;'});
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'cfo-cap-table-history.csv';
        link.click();
        URL.revokeObjectURL(url);
    }

    /** BA §2.6 "→ Xem Cổ tức/Phát hành" — fn-cfo-009 đã bootstrap thật, 1 chiều, KHÔNG sửa cfo009 */
    goToCfo009(): void {
        navigateToScreenId('CFO009_A');
    }
}
