/**
 * CF 003 — A: Báo cáo Lưu chuyển Tiền tệ B03 (MAIN-CF-03)
 *
 * BA: .claude/legacy/agents/projects/financial-app/screens/fn-cf-003/business-analysis.md
 * Phase 0 — chưa có BE. **Chốt G4 (19/07/2026) — dual view bắt buộc giữ đủ 2 chế độ:**
 * `RANGE_5Y` (mặc định — bảng 5 năm + line 5Y + waterfall kỳ neo, dùng phân tích xu hướng) và
 * `FILING_2COL` (Năm nay|Năm trước — layout mẫu nộp chuẩn). Xuất PDF LUÔN build FILING_2COL cho
 * kỳ đang neo (`kyBaoCao`), bất kể UI đang ở view nào. Đổi ViewMode PHẢI giữ nguyên `kyBaoCao`.
 */
import {Bean, defineScreenRegistration, navigateToScreenId, ScreenModel} from '@common/screen';
import {getDialogService} from 'nts.uk.vue.web';
import {computed, ref} from 'vue';

export type Cf003ViewMode = 'RANGE_5Y' | 'FILING_2COL';
export type Cf003PhuongPhap = 'TRUC_TIEP' | 'GIAN_TIEP';

export interface Cf003Row {
    code: string;
    label: string;
    values: Record<string, number | null>;
}

const CF003_A_REG = defineScreenRegistration({
    path: 'cf/003/a',
    layout: {screenTitle: 'Báo cáo Lưu chuyển Tiền tệ (B03)'},
});

// 5 năm mock — 2022 cố ý THIẾU dữ liệu (values/tienDauKy = null) để demo badge "Thiếu" (E-CF003-02)
const YEARS = ['2022', '2023', '2024', '2025', '2026'];

// #4 OCF, #5 CFFA(tài chính), #10 FCF — mock giá trị, KHÔNG hiện mã CT trần trụi trên UI
const MOCK_ROWS: Cf003Row[] = [
    {
        code: 'I',
        label: 'I. Lưu chuyển tiền từ hoạt động kinh doanh (OCF)',
        values: {'2022': null, '2023': 18.2, '2024': 21.6, '2025': 24.1, '2026': 27.4},
    },
    {
        code: 'II',
        label: 'II. Lưu chuyển tiền từ hoạt động đầu tư',
        values: {'2022': null, '2023': -8.4, '2024': -9.1, '2025': -6.8, '2026': -10.2},
    },
    {
        code: 'III',
        label: 'III. Lưu chuyển tiền từ hoạt động tài chính',
        values: {'2022': null, '2023': -3.1, '2024': -4.5, '2025': -5.2, '2026': -4.0},
    },
];

const TIEN_DAU_KY: Record<string, number | null> = {
    '2022': null,
    '2023': 9.8,
    '2024': 16.5,
    '2025': 24.5,
    '2026': 38.6
};

@Bean(CF003_A_REG)
export class Cf003A extends ScreenModel {
    readonly years = YEARS;
    readonly kyBaoCao = ref<string>('2026');
    readonly viewMode = ref<Cf003ViewMode>('RANGE_5Y');
    readonly phuongPhap = ref<Cf003PhuongPhap>('GIAN_TIEP');
    readonly cheDoKeToan = ref('TT200/2014/TT-BTC'); // mock local — TODO BE: nối SET-SYS-01 khi có API
    readonly rows = ref<Cf003Row[]>(MOCK_ROWS);
    readonly tienDauKy = ref<Record<string, number | null>>(TIEN_DAU_KY);
    readonly tienCuoiKy = computed<Record<string, number | null>>(() => {
        const result: Record<string, number | null> = {};
        for (const y of this.years) {
            const dau = this.tienDauKy.value[y];
            const thuan = this.luuChuyenThuan.value[y];
            result[y] = dau === null || thuan === null ? null : Number((dau + thuan).toFixed(1));
        }
        return result;
    });
    /** FILING_2COL: năm nay = kyBaoCao, năm trước = kyBaoCao - 1 */
    readonly filingYears = computed<[string, string]>(() => {
        const nam = Number(this.kyBaoCao.value);
        return [String(nam), String(nam - 1)];
    });
    readonly displayYears = computed<string[]>(() =>
        this.viewMode.value === 'RANGE_5Y' ? this.years : this.filingYears.value,
    );
    readonly trendChartOption = computed(() => ({
        grid: {left: 48, right: 16, top: 24, bottom: 32},
        tooltip: {trigger: 'axis'},
        xAxis: {type: 'category', data: this.years},
        yAxis: {type: 'value', name: 'tỷ'},
        series: [
            {
                name: 'Tiền cuối kỳ',
                type: 'line',
                data: this.years.map((y) => this.tienCuoiKy.value[y]),
                connectNulls: false,
                smooth: true,
            },
        ],
    }));
    readonly anchorWaterfallOption = computed(() => {
        const y = this.kyBaoCao.value;
        return {
            grid: {left: 48, right: 16, top: 24, bottom: 32},
            tooltip: {trigger: 'axis'},
            xAxis: {type: 'category', data: ['Đầu kỳ', 'HĐKD', 'HĐĐT', 'HĐTC', 'Cuối kỳ']},
            yAxis: {type: 'value', name: 'tỷ'},
            series: [
                {
                    name: `Cấu phần kỳ ${y}`,
                    type: 'bar',
                    data: [
                        this.tienDauKy.value[y],
                        this.rows.value[0]?.values[y] ?? null,
                        this.rows.value[1]?.values[y] ?? null,
                        this.rows.value[2]?.values[y] ?? null,
                        this.tienCuoiKy.value[y],
                    ],
                },
            ],
        };
    });
    // Đối chiếu CF-01 (mock 2 nguồn độc lập — chỉ ghi chú UI là demo, không đối chiếu thật)
    readonly lechCf001 = computed(() => 0.5);

    readonly isYearMissing = (year: string): boolean => this.tienDauKy.value[year] === null;

    readonly luuChuyenThuan = computed<Record<string, number | null>>(() => {
        const result: Record<string, number | null> = {};
        for (const y of this.years) {
            if (this.isYearMissing(y)) {
                result[y] = null;
                continue;
            }
            result[y] = this.rows.value.reduce((sum, r) => sum + (r.values[y] ?? 0), 0);
        }
        return result;
    });

    init(): void {
    }

    mount(): void {
    }

    destroy(): void {
    }

    setViewMode(mode: Cf003ViewMode): void {
        // Giữ nguyên kyBaoCao khi đổi ViewMode — bug đã cảnh báo ở risk-matrix, không được để mất giá trị
        this.viewMode.value = mode;
    }

    /** SPEC §7 "Tạo/tải báo cáo" — từ DATA B03 (Trực tiếp) hoặc tính GT (Gián tiếp) */
    // TODO BE: gọi API tạo/tải báo cáo B03 thật (DATA-02 import hoặc tính Gián tiếp) — hiện chỉ mock reload từ MOCK_ROWS
    async generateReport(): Promise<void> {
        this.rows.value = MOCK_ROWS;
        this.tienDauKy.value = TIEN_DAU_KY;
        await getDialogService().info({
            message: `Đã tạo báo cáo B03 (${this.phuongPhap.value === 'GIAN_TIEP' ? 'Gián tiếp' : 'Trực tiếp'}) cho kỳ ${this.kyBaoCao.value}.`,
        });
    }

    /** SPEC §10 "Thiếu B03 năm {yyyy} — [Nạp DATA-06]" — deep-link, DATA chưa có màn thật nên sẽ no-op tới khi DATA-06 build xong */
    goToDataImport(): void {
        navigateToScreenId('DATA006_A');
    }

    /** OP-03: luôn build FILING_2COL cho kyBaoCao, kể cả khi UI đang RANGE_5Y (chốt G4) */
    exportPdf(): void {
        // TODO BE: render PDF thật theo mẫu B03 chuẩn TT200/99 — hiện chỉ mock text export
        const [namNay, namTruoc] = this.filingYears.value;
        const lines = [`Báo cáo B03 — kỳ ${namNay} (đối chiếu ${namTruoc})`, ''];
        for (const r of this.rows.value) {
            lines.push(`${r.label}: ${r.values[namNay] ?? '—'} | ${r.values[namTruoc] ?? '—'}`);
        }
        lines.push(`Tiền cuối kỳ: ${this.tienCuoiKy.value[namNay] ?? '—'} | ${this.tienCuoiKy.value[namTruoc] ?? '—'}`);
        const blob = new Blob([lines.join('\n')], {type: 'text/plain;charset=utf-8;'});
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `b03-filing-${namNay}.txt`;
        link.click();
        URL.revokeObjectURL(url);
    }

    goToCashPosition(): void {
        navigateToScreenId('CF001_A');
    }
}
