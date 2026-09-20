/**
 * CF 004 — A: Phòng ngừa Rủi ro Tỷ giá (MAIN-CF-04)
 *
 * BA: .claude/legacy/agents/projects/financial-app/screens/fn-cf-004/business-analysis.md
 * Phase 0 — chưa có BE. Danh mục hợp đồng phái sinh (Forward/Swap/Option) đối chiếu **client-side**
 * với mock danh sách TCTD được cấp phép (cục bộ — KHÔNG liên kết thật với fn-cf-103/SET-CF-03).
 * Mock cố ý có ≥1 hợp đồng với TCTD chưa xác minh để badge/banner có ý nghĩa test (E-CF004-01).
 */
import {Bean, defineScreenRegistration, navigateToScreenId, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';

import {
    CF_DON_VI_DECIMALS,
    CF_DON_VI_HIEN_THI_OPTIONS,
    CF_DON_VI_TIEN_TE_OPTIONS,
    type CfDonViHienThi,
    type CfDonViTienTe,
    cfMoneyUnitLabel,
    cfToDisplayAmount,
} from './cf-money-display';

export type LoaiHopDong = 'Forward' | 'Swap' | 'Option';
export type Cf004ViewMode = 'overview' | 'contracts';

export interface Cf004Contract {
    id: string;
    loaiHopDong: LoaiHopDong;
    tctdDoiTac: string;
    ngayDaoHan: string;
    giaTriHopDong: number;
    donViNgoaiTe: 'USD' | 'EUR' | 'JPY';
    tyGiaKyHan: number;
}

const CF004_A_REG = defineScreenRegistration({
    path: 'cf/004/a',
    layout: {screenTitle: 'Phòng ngừa Rủi ro Tỷ giá'},
});

/** Tabs desk — luôn defined (View `.map` ở setup). */
const VIEW_MODE_OPTIONS: ReadonlyArray<{ value: Cf004ViewMode; text: string }> = [
    {value: 'overview', text: 'Tổng quan'},
    {value: 'contracts', text: 'Hợp đồng'},
];

// Mock cục bộ — KHÔNG liên kết thật với fn-cf-103 (SET-CF-03), chỉ đối chiếu tên trong Phase 0
// TODO BE: nối API danh sách TCTD cấp phép thật từ fn-cf-103 khi có backend
const APPROVED_TCTD: string[] = ['Vietcombank', 'Techcombank', 'BIDV', 'MB Bank'];

// SPEC §8 rule 3 — biên độ giao dịch mock cục bộ, mirror giá trị mặc định ±5% của fn-cf-103
// (KHÔNG liên kết thật, chỉ mock để demo flag lệch biên — nối API thật khi có BE)
const MOCK_BIEN_DO_GIAO_DICH_PERCENT = 5;

const MOCK_CONTRACTS: Cf004Contract[] = [
    {
        id: 'hd-01',
        loaiHopDong: 'Forward',
        tctdDoiTac: 'Vietcombank',
        ngayDaoHan: '15/08/2026',
        giaTriHopDong: 500_000,
        donViNgoaiTe: 'USD',
        tyGiaKyHan: 25_480,
    },
    {
        id: 'hd-02',
        loaiHopDong: 'Swap',
        tctdDoiTac: 'Techcombank',
        ngayDaoHan: '30/09/2026',
        giaTriHopDong: 300_000,
        donViNgoaiTe: 'USD',
        tyGiaKyHan: 25_510,
    },
    {
        id: 'hd-03',
        loaiHopDong: 'Option',
        tctdDoiTac: 'Ngân hàng Đầu tư Toàn cầu ABC',
        ngayDaoHan: '20/07/2026',
        giaTriHopDong: 200_000,
        donViNgoaiTe: 'EUR',
        tyGiaKyHan: 27_100,
    },
    {
        id: 'hd-04',
        loaiHopDong: 'Forward',
        tctdDoiTac: 'BIDV',
        ngayDaoHan: '10/10/2026',
        giaTriHopDong: 150_000,
        donViNgoaiTe: 'USD',
        tyGiaKyHan: 25_470,
    },
];

const EXPOSURE_TREND = [
    {thang: '2026-01', exposure: 1.42, daHedge: 0.78},
    {thang: '2026-02', exposure: 1.38, daHedge: 0.8},
    {thang: '2026-03', exposure: 1.5, daHedge: 0.85},
    {thang: '2026-04', exposure: 1.33, daHedge: 0.82},
    {thang: '2026-05', exposure: 1.28, daHedge: 0.79},
    {thang: '2026-06', exposure: 1.25, daHedge: 0.75},
];

@Bean(CF004_A_REG)
export class Cf004A extends ScreenModel {
    /** Desk tabs — View bind `viewMode` + `viewModeOptions` (không được undefined). */
    readonly viewMode = ref<Cf004ViewMode>('overview');
    readonly viewModeOptions = VIEW_MODE_OPTIONS;

    readonly donViTienTe = ref<CfDonViTienTe>('USD');
    readonly donViTienTeOptions = CF_DON_VI_TIEN_TE_OPTIONS;
    readonly donViHienThi = ref<CfDonViHienThi>('trieu');
    readonly donViHienThiOptions = CF_DON_VI_HIEN_THI_OPTIONS;

    readonly exposureRong = ref(1_250_000); // USD
    // UAT-CF04-02: hedge ratio 45% < mục tiêu chính sách 60% → KPI phải hiện cảnh báo vàng
    readonly daHedge = ref(562_500); // USD
    readonly chiPhiHedgeKy = ref(1.2); // tỷ VND
    readonly tyGiaThamChieu = ref(25_450);
    readonly contracts = ref<Cf004Contract[]>([...MOCK_CONTRACTS]);
    readonly exposureTrend = ref([...EXPOSURE_TREND]);

    readonly displayDecimals = computed(() => CF_DON_VI_DECIMALS[this.donViHienThi.value]);

    readonly moneyUnitLabel = computed(() =>
        cfMoneyUnitLabel(this.donViHienThi.value, this.donViTienTe.value),
    );

    readonly hedgeRatio = computed(() => Number(((this.daHedge.value / this.exposureRong.value) * 100).toFixed(1)));

    readonly contractsWithStatus = computed(() =>
        this.contracts.value.map((c) => {
            // SPEC §8 rule 3 — lệch quá biên độ giao dịch thì flag rà soát, không tự động chặn
            const lechPercent = Math.abs((c.tyGiaKyHan - this.tyGiaThamChieu.value) / this.tyGiaThamChieu.value) * 100;
            return {
                ...c,
                trangThaiTCTD: APPROVED_TCTD.includes(c.tctdDoiTac) ? 'Hợp lệ' : 'Chưa xác minh',
                lechBienDo: lechPercent > MOCK_BIEN_DO_GIAO_DICH_PERCENT,
                lechPercent: Number(lechPercent.toFixed(1)),
            };
        }),
    );

    readonly invalidCount = computed(
        () => this.contractsWithStatus.value.filter((c) => c.trangThaiTCTD === 'Chưa xác minh').length,
    );

    readonly bannerMessage = computed(() =>
        this.invalidCount.value > 0
            ? `${this.invalidCount.value} hợp đồng với TCTD chưa nằm trong danh sách được cấp phép — rà soát theo VB-17.`
            : null,
    );

    readonly exposureChartOption = computed(() => ({
        grid: {left: 48, right: 16, top: 24, bottom: 32},
        tooltip: {trigger: 'axis'},
        legend: {bottom: 0},
        xAxis: {type: 'category', data: this.exposureTrend.value.map((r) => r.thang)},
        yAxis: {type: 'value', name: this.moneyUnitLabel.value},
        series: [
            {name: 'Exposure ròng', type: 'line', data: this.exposureTrend.value.map((r) => r.exposure), smooth: true},
            {name: 'Đã hedge', type: 'line', data: this.exposureTrend.value.map((r) => r.daHedge), smooth: true},
        ],
    }));

    /**
     * USD (hoặc số đã quy USD) → số hiển thị theo đơn vị tiền + thang.
     * Phase 0: FX = tyGiaThamChieu (NHNN mock).
     */
    toDisplayUsd(usd: number): number {
        const n = Number(usd);
        if (!Number.isFinite(n)) return NaN;
        const raw = this.donViTienTe.value === 'USD' ? n : n * this.tyGiaThamChieu.value;
        return cfToDisplayAmount(raw, this.donViHienThi.value);
    }

    init(): void {
    }

    mount(): void {
    }

    destroy(): void {
    }

    exportExcel(): void {
        // TODO BE: export Excel thật (blob) khi có API — hiện chỉ mock client-side
        const header = 'Loại hợp đồng,TCTD đối tác,Ngày đáo hạn,Giá trị,Đơn vị,Tỷ giá kỳ hạn,Trạng thái TCTD\n';
        const rows = this.contractsWithStatus.value
            .map((c) => `${c.loaiHopDong},${c.tctdDoiTac},${c.ngayDaoHan},${c.giaTriHopDong},${c.donViNgoaiTe},${c.tyGiaKyHan},${c.trangThaiTCTD}`)
            .join('\n');
        const blob = new Blob([header + rows], {type: 'text/csv;charset=utf-8;'});
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'hop-dong-phong-ngua-ty-gia.csv';
        link.click();
        URL.revokeObjectURL(url);
    }

    goToApprovedList(): void {
        navigateToScreenId('CF103_A');
    }

    goToCashPosition(): void {
        navigateToScreenId('CF001_A');
    }

    goToForecast(): void {
        navigateToScreenId('CF002_A');
    }

    goToB03Report(): void {
        navigateToScreenId('CF003_A');
    }
}
