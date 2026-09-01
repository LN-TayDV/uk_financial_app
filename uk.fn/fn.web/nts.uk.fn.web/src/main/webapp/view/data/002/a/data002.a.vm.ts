/**
 * DATA 002 — A: Bộ BCTC (B01 / B02 / B03) (MAIN-DATA-02)
 *
 * BA: .claude/legacy/agents/projects/financial-app/screens/fn-data-002/business-analysis.md
 * Phase 0 — chưa có BE (module `data` mới, domain "new-logic"). Toàn bộ dữ liệu mock hard-code
 * theo field BA §2.1 (union 15 field IMPORT-SCHEMAS.md §2.1) + cấu trúc B01/B03 mở rộng §2.1b.
 *
 * Khớp số liệu chéo màn (SPEC §12, bắt buộc):
 * - Tổng TS = Tổng NV = 420 tỷ (TS = VCSH + NO).
 * - TS_NHANH − NO_NHANH = WC (60 tỷ) — dòng WC CỐ Ý giữ lỗi V-BCTC-02 ở cả tab "Bộ chỉ tiêu phẳng"
 *   và tab "B02 KQHĐ" (demo có chủ đích — KHÔNG được tự sửa hết lỗi).
 * - TIEN (162,5 tỷ) đối chiếu mềm với Tổng khả dụng NH ở fn-data-003 (162,2 tỷ, = tổng
 *   MOCK_ACCOUNTS gốc của fn-cf-001) — lệch ~0,2%, đúng cơ chế cảnh báo LechBctcNh (SET-DATA-03),
 *   KHÔNG phải yêu cầu bằng tuyệt đối. Lưu ý: `Cf003A.tienCuoiKy` (kỳ 2026-Q2) hiện tính ra
 *   51,8 tỷ — đây là số nội bộ khác của B03 5 năm ở CF-03 và không tự đối chiếu được với tổng
 *   NH của CF-01/DATA-03 (162,2 tỷ) trong dữ liệu mock hiện tại của module CF — không phải lỗi
 *   phát sinh ở màn này, không tự sửa cf003.a.vm.ts (ngoài phạm vi Phase 2 hiện tại).
 */
import {Bean, defineScreenRegistration, navigateToScreenId, ntsModal, ScreenModel} from '@common/screen';
import {getDialogService} from 'nts.uk.vue.web';
import {computed, ref} from 'vue';

export type Data002Tab = 'flat' | 'b01' | 'b02' | 'b03' | 'history';
export type Data002PeriodId = '2026-Q2' | '2026-Q1';

export interface Data002FlatRow {
    code: string;
    nhanVN: string;
    giaTri: number;
    donVi: string;
    packBatBuoc: string;
    nguonCotFile: string;
    loiValidate: string | null;
    deltaKyTruoc: number | null;
}

export interface Data002B01Line {
    label: string;
    value: number;
}

export interface Data002B01Group {
    label: string;
    lines: Data002B01Line[];
}

export interface Data002B02Row {
    label: string;
    value: number;
    isSubtotal?: boolean;
    loiValidate?: string | null;
    // fn-cfo-010 (2026-08): dòng memo "Trong đó: ..." — chỉ hiển thị, không tham gia tổng nào (B02
    // vốn không có reduce/sum, render thẳng từng dòng) — xem business-analysis.md §1.3.
    isMemo?: boolean;
}

export interface Data002B03Row {
    label: string;
    value: number;
    // fn-cfo-010 (2026-08): dòng memo "Trong đó: ..." — PHẢI bị loại khỏi b03LuuChuyenThuan/
    // b03TienCuoiKy (2 computed dưới dùng reduce cộng toàn bộ rows), nếu không sẽ cộng trùng CAPEX
    // đã có trong dòng "II." cha — xem business-analysis.md §1.3 + risk-matrix.md R-FN-CFO-010-04.
    isMemo?: boolean;
}

export interface Data002VersionRow {
    version: string;
    hash: string;
    publishedAt: string;
    periodId: string;
    cert: 'Đã chốt' | 'Nháp';
}

const DATA002_A_REG = defineScreenRegistration({
    path: 'data/002/a',
    layout: {screenTitle: 'Bộ BCTC (B01 / B02 / B03)'},
});

// TODO BE: nạp thật từ GET /data/bctc/{periodId} khi có backend
// Union 15 field flat theo IMPORT-SCHEMAS.md §2.1 — thứ tự đúng bảng BA §2.1.
const FLAT_META: { code: string; nhanVN: string; packBatBuoc: string; nguonCotFile: string }[] = [
    {code: 'DT', nhanVN: 'Doanh thu thuần', packBatBuoc: 'Dupont, DSO', nguonCotFile: 'col_DT'},
    {code: 'LNST', nhanVN: 'Lợi nhuận sau thuế', packBatBuoc: 'Dupont', nguonCotFile: 'col_LNST'},
    {code: 'EBIT', nhanVN: 'EBIT', packBatBuoc: 'Z, WACC', nguonCotFile: 'col_EBIT'},
    {code: 'TS', nhanVN: 'Tổng tài sản', packBatBuoc: 'Dupont, Z', nguonCotFile: 'col_TS'},
    {code: 'VCSH', nhanVN: 'Vốn chủ sở hữu', packBatBuoc: 'Dupont, Z', nguonCotFile: 'col_VCSH'},
    {code: 'NO', nhanVN: 'Tổng nợ phải trả', packBatBuoc: 'Z', nguonCotFile: 'col_NO'},
    {code: 'TS_NHANH', nhanVN: 'Tài sản ngắn hạn', packBatBuoc: 'Current', nguonCotFile: 'col_TS_NHANH'},
    {code: 'NO_NHANH', nhanVN: 'Nợ ngắn hạn', packBatBuoc: 'Current', nguonCotFile: 'col_NO_NHANH'},
    {code: 'AR', nhanVN: 'Phải thu khách hàng', packBatBuoc: 'WC', nguonCotFile: 'col_AR'},
    {code: 'AP', nhanVN: 'Phải trả người bán', packBatBuoc: 'WC', nguonCotFile: 'col_AP'},
    {code: 'TIEN', nhanVN: 'Tiền & tương đương tiền', packBatBuoc: 'CF', nguonCotFile: 'col_TIEN'},
    {code: 'LN_GIU_LAI', nhanVN: 'LN giữ lại', packBatBuoc: 'Z', nguonCotFile: 'col_LN_GIU_LAI'},
    {code: 'WC', nhanVN: 'Vốn lưu động ròng', packBatBuoc: 'Z', nguonCotFile: 'col_WC'},
    {code: 'B03_OCF', nhanVN: 'LCTT HĐ kinh doanh', packBatBuoc: 'CF-03', nguonCotFile: 'col_B03_OCF'},
    {code: 'B03_FCF', nhanVN: 'Dòng tiền tự do (FCF)', packBatBuoc: '—', nguonCotFile: 'col_B03_FCF'},
    // fn-apar-003 (2026-08): thêm 2 field phẳng Tồn kho/GVHB — nguyên giá trị từ B01_BREAKDOWN
    // (dòng "Hàng tồn kho") / B02_ROWS (dòng "Giá vốn hàng bán") đã có sẵn, KHÔNG đổi số.
    {code: 'TON_KHO', nhanVN: 'Hàng tồn kho', packBatBuoc: 'WC-Inventory', nguonCotFile: 'col_TON_KHO'},
    {code: 'GVHB', nhanVN: 'Giá vốn hàng bán', packBatBuoc: 'WC-Inventory', nguonCotFile: 'col_GVHB'},
    // fn-cfo-010 (2026-08): thêm 4 field phẳng TSCĐ — tách Gross/Hao mòn lũy kế/CAPEX/Khấu hao từ
    // Net PP&E ròng đã có ở B01_BREAKDOWN (dòng "TSCĐ (nguyên giá − hao mòn)", KHÔNG đổi số dòng đó).
    // Toàn bộ 4 field là SUY DIỄN có kiểm chứng toán học — xem business-analysis.md §1.3.
    {code: 'TSCD_NG', nhanVN: 'TSCĐ — Nguyên giá', packBatBuoc: 'CAPEX-PPE', nguonCotFile: 'col_TSCD_NG'},
    {code: 'TSCD_HMLK', nhanVN: 'TSCĐ — Hao mòn lũy kế', packBatBuoc: 'CAPEX-PPE', nguonCotFile: 'col_TSCD_HMLK'},
    {code: 'CAPEX', nhanVN: 'CAPEX kỳ (mua sắm TSCĐ)', packBatBuoc: 'CAPEX-PPE', nguonCotFile: 'col_CAPEX'},
    {code: 'KHAU_HAO', nhanVN: 'Khấu hao TSCĐ kỳ', packBatBuoc: 'CAPEX-PPE', nguonCotFile: 'col_KHAU_HAO'},
];

// E-DATA002-01 — WC cố ý giữ lỗi V-BCTC-02 (demo có chủ đích, không tự sửa) — SPEC §12/BA §9.
const WC_ERROR = 'V-BCTC-02';

const PERIOD_VALUES: Record<Data002PeriodId, Record<string, number>> = {
    '2026-Q2': {
        DT: 300_000_000_000,
        LNST: 45_000_000_000,
        EBIT: 60_000_000_000,
        TS: 420_000_000_000,
        VCSH: 200_000_000_000,
        NO: 220_000_000_000,
        TS_NHANH: 260_000_000_000,
        NO_NHANH: 200_000_000_000,
        AR: 50_000_000_000,
        AP: 45_000_000_000,
        TIEN: 162_500_000_000,
        LN_GIU_LAI: 25_000_000_000,
        WC: 60_000_000_000,
        B03_OCF: 35_300_000_000,
        B03_FCF: 27_300_000_000,
        // fn-apar-003: khớp B01_BREAKDOWN "Hàng tồn kho" / B02_ROWS "Giá vốn hàng bán" kỳ 2026-Q2.
        TON_KHO: 40_000_000_000,
        GVHB: 210_000_000_000,
        // fn-cfo-010: TSCD_NG − TSCD_HMLK = 209,0 − 69,0 = 140,0 tỷ, khớp B01_BREAKDOWN "TSCĐ (nguyên
        // giá − hao mòn)" kỳ 2026-Q2. CAPEX = 8,0 tỷ khớp B03_DATA dòng "II." (business-analysis.md §2.2).
        TSCD_NG: 209_000_000_000,
        TSCD_HMLK: 69_000_000_000,
        CAPEX: 8_000_000_000,
        KHAU_HAO: 3_000_000_000,
    },
    '2026-Q1': {
        DT: 285_000_000_000,
        LNST: 42_750_000_000,
        EBIT: 57_000_000_000,
        TS: 405_000_000_000,
        VCSH: 190_000_000_000,
        NO: 215_000_000_000,
        TS_NHANH: 250_000_000_000,
        NO_NHANH: 195_000_000_000,
        AR: 48_000_000_000,
        AP: 43_000_000_000,
        TIEN: 150_000_000_000,
        LN_GIU_LAI: 22_000_000_000,
        WC: 55_000_000_000,
        B03_OCF: 32_000_000_000,
        B03_FCF: 24_500_000_000,
        // fn-apar-003: khớp B01_BREAKDOWN "Hàng tồn kho" / B02_ROWS "Giá vốn hàng bán" kỳ 2026-Q1.
        TON_KHO: 38_000_000_000,
        GVHB: 199_500_000_000,
        // fn-cfo-010: TSCD_NG − TSCD_HMLK = 201,0 − 66,0 = 135,0 tỷ, khớp B01_BREAKDOWN "TSCĐ (nguyên
        // giá − hao mòn)" kỳ 2026-Q1. CAPEX = 7,5 tỷ khớp B03_DATA dòng "II." (business-analysis.md §2.2).
        TSCD_NG: 201_000_000_000,
        TSCD_HMLK: 66_000_000_000,
        CAPEX: 7_500_000_000,
        KHAU_HAO: 3_000_000_000,
    },
};

const PREV_PERIOD: Record<Data002PeriodId, Data002PeriodId | null> = {
    '2026-Q2': '2026-Q1',
    '2026-Q1': null,
};

// B01 (CĐKT) — khai triển 4 nhóm theo IMPORT-SCHEMAS §2.1b, khớp field phẳng cùng kỳ.
const B01_BREAKDOWN: Record<Data002PeriodId, Data002B01Group[]> = {
    '2026-Q2': [
        {
            label: 'A. Tài sản ngắn hạn',
            lines: [
                {label: 'Tiền & tương đương tiền', value: 162_500_000_000},
                {label: 'Phải thu khách hàng', value: 50_000_000_000},
                {label: 'Hàng tồn kho', value: 40_000_000_000},
                {label: 'Tài sản ngắn hạn khác', value: 7_500_000_000},
            ],
        },
        {
            label: 'B. Tài sản dài hạn',
            lines: [
                {label: 'TSCĐ (nguyên giá − hao mòn)', value: 140_000_000_000},
                {label: 'Tài sản dài hạn khác', value: 20_000_000_000},
            ],
        },
        {
            label: 'C. Nợ phải trả',
            lines: [
                {label: 'Vay ngắn hạn', value: 120_000_000_000},
                {label: 'Phải trả người bán', value: 45_000_000_000},
                {label: 'Thuế phải nộp', value: 10_000_000_000},
                {label: 'Phải trả người lao động', value: 15_000_000_000},
                {label: 'Nợ ngắn hạn khác', value: 10_000_000_000},
                {label: 'Vay dài hạn', value: 20_000_000_000},
            ],
        },
        {
            label: 'D. Vốn chủ sở hữu',
            lines: [
                {label: 'Vốn góp của chủ sở hữu', value: 150_000_000_000},
                {label: 'Thặng dư vốn cổ phần', value: 10_000_000_000},
                {label: 'Quỹ đầu tư phát triển', value: 15_000_000_000},
                {label: 'LN sau thuế chưa phân phối', value: 25_000_000_000},
            ],
        },
    ],
    '2026-Q1': [
        {
            label: 'A. Tài sản ngắn hạn',
            lines: [
                {label: 'Tiền & tương đương tiền', value: 150_000_000_000},
                {label: 'Phải thu khách hàng', value: 48_000_000_000},
                {label: 'Hàng tồn kho', value: 38_000_000_000},
                {label: 'Tài sản ngắn hạn khác', value: 14_000_000_000},
            ],
        },
        {
            label: 'B. Tài sản dài hạn',
            lines: [
                {label: 'TSCĐ (nguyên giá − hao mòn)', value: 135_000_000_000},
                {label: 'Tài sản dài hạn khác', value: 20_000_000_000},
            ],
        },
        {
            label: 'C. Nợ phải trả',
            lines: [
                {label: 'Vay ngắn hạn', value: 115_000_000_000},
                {label: 'Phải trả người bán', value: 43_000_000_000},
                {label: 'Thuế phải nộp', value: 9_000_000_000},
                {label: 'Phải trả người lao động', value: 14_000_000_000},
                {label: 'Nợ ngắn hạn khác', value: 14_000_000_000},
                {label: 'Vay dài hạn', value: 20_000_000_000},
            ],
        },
        {
            label: 'D. Vốn chủ sở hữu',
            lines: [
                {label: 'Vốn góp của chủ sở hữu', value: 145_000_000_000},
                {label: 'Thặng dư vốn cổ phần', value: 8_000_000_000},
                {label: 'Quỹ đầu tư phát triển', value: 15_000_000_000},
                {label: 'LN sau thuế chưa phân phối', value: 22_000_000_000},
            ],
        },
    ],
};

// B02 (KQHĐ) — dòng WC nối đuôi vẫn giữ lỗi V-BCTC-02 (BA §9: "cả 2 tab B02 gốc + Bộ chỉ tiêu phẳng").
const B02_ROWS: Record<Data002PeriodId, Data002B02Row[]> = {
    '2026-Q2': [
        {label: 'Doanh thu thuần', value: 300_000_000_000},
        {label: 'Giá vốn hàng bán', value: 210_000_000_000},
        {label: 'Lợi nhuận gộp', value: 90_000_000_000, isSubtotal: true},
        {label: 'Chi phí bán hàng & QLDN', value: 30_000_000_000},
        // fn-cfo-010 (2026-08): dòng memo — KHÔNG cộng vào EBIT/LNST (B02 render thẳng, không reduce).
        {label: 'Trong đó: Khấu hao TSCĐ', value: 3_000_000_000, isMemo: true},
        {label: 'EBIT', value: 60_000_000_000, isSubtotal: true},
        {label: 'Chi phí lãi vay', value: 3_750_000_000},
        {label: 'Lợi nhuận trước thuế', value: 56_250_000_000, isSubtotal: true},
        {label: 'Thuế TNDN (20%)', value: 11_250_000_000},
        {label: 'Lợi nhuận sau thuế', value: 45_000_000_000, isSubtotal: true},
        {label: 'Vốn lưu động ròng (WC)', value: 60_000_000_000, loiValidate: WC_ERROR},
    ],
    '2026-Q1': [
        {label: 'Doanh thu thuần', value: 285_000_000_000},
        {label: 'Giá vốn hàng bán', value: 199_500_000_000},
        {label: 'Lợi nhuận gộp', value: 85_500_000_000, isSubtotal: true},
        {label: 'Chi phí bán hàng & QLDN', value: 28_500_000_000},
        // fn-cfo-010 (2026-08): dòng memo — KHÔNG cộng vào EBIT/LNST (B02 render thẳng, không reduce).
        {label: 'Trong đó: Khấu hao TSCĐ', value: 3_000_000_000, isMemo: true},
        {label: 'EBIT', value: 57_000_000_000, isSubtotal: true},
        {label: 'Chi phí lãi vay', value: 3_562_500_000},
        {label: 'Lợi nhuận trước thuế', value: 53_437_500_000, isSubtotal: true},
        {label: 'Thuế TNDN (20%)', value: 10_687_500_000},
        {label: 'Lợi nhuận sau thuế', value: 42_750_000_000, isSubtotal: true},
        {label: 'Vốn lưu động ròng (WC)', value: 55_000_000_000, loiValidate: WC_ERROR},
    ],
};

// B03 (LCTT, gián tiếp) — tienCuoiKy = tienDauKy + I + II + III, PHẢI khớp field TIEN cùng kỳ.
const B03_DATA: Record<Data002PeriodId, { tienDauKy: number; rows: Data002B03Row[] }> = {
    '2026-Q2': {
        tienDauKy: 140_000_000_000,
        rows: [
            {label: 'I. Lưu chuyển tiền từ hoạt động kinh doanh', value: 35_300_000_000},
            {label: 'II. Lưu chuyển tiền từ hoạt động đầu tư', value: -8_000_000_000},
            // fn-cfo-010 (2026-08): dòng memo — KHÔNG cộng vào b03LuuChuyenThuan/b03TienCuoiKy (đã
            // nằm trong dòng "II." cha ở trên; reduce phía dưới lọc isMemo để tránh cộng trùng).
            {label: 'Trong đó: Mua sắm TSCĐ (CAPEX)', value: 8_000_000_000, isMemo: true},
            {label: 'III. Lưu chuyển tiền từ hoạt động tài chính', value: -4_800_000_000},
        ],
    },
    '2026-Q1': {
        tienDauKy: 130_000_000_000,
        rows: [
            {label: 'I. Lưu chuyển tiền từ hoạt động kinh doanh', value: 32_000_000_000},
            {label: 'II. Lưu chuyển tiền từ hoạt động đầu tư', value: -7_500_000_000},
            // fn-cfo-010 (2026-08): dòng memo — KHÔNG cộng vào b03LuuChuyenThuan/b03TienCuoiKy (đã
            // nằm trong dòng "II." cha ở trên; reduce phía dưới lọc isMemo để tránh cộng trùng).
            {label: 'Trong đó: Mua sắm TSCĐ (CAPEX)', value: 7_500_000_000, isMemo: true},
            {label: 'III. Lưu chuyển tiền từ hoạt động tài chính', value: -4_500_000_000},
        ],
    },
};

// Tab "Lịch sử version" — ≥4 dòng theo BA §10 (UAT-DATA02-03 cần nhiều hơn 1 dòng).
function buildVersionHistory(): Data002VersionRow[] {
    return [
        {version: 'v1', hash: 'a1b2c3d4', publishedAt: '15/01/2026 10:20', periodId: '2025-Q4', cert: 'Đã chốt'},
        {version: 'v2', hash: 'd4e5f6a7', publishedAt: '14/04/2026 09:05', periodId: '2026-Q1', cert: 'Đã chốt'},
        {version: 'v3', hash: '789abc12', publishedAt: '10/07/2026 14:40', periodId: '2026-Q2', cert: 'Nháp'},
        {version: 'v4', hash: 'def01234', publishedAt: '20/07/2026 08:15', periodId: '2026-Q2', cert: 'Nháp'},
    ];
}

@Bean(DATA002_A_REG)
export class Data002A extends ScreenModel {
    readonly kyBaoCao = ref<Data002PeriodId>('2026-Q2');
    readonly kyOptions: { value: Data002PeriodId; text: string }[] = [
        {value: '2026-Q2', text: '2026-Q2'},
        {value: '2026-Q1', text: '2026-Q1'},
    ];
    readonly cheDoKeToan = 'TT99/2025/TT-BTC'; // TODO BE: nối SET-SYS-01 khi có API
    readonly activeTab = ref<Data002Tab>('flat');
    readonly tabs = [
        {id: 'flat', title: 'Bộ chỉ tiêu phẳng'},
        {id: 'b01', title: 'B01 CĐKT'},
        {id: 'b02', title: 'B02 KQHĐ'},
        {id: 'b03', title: 'B03 LCTT'},
        {id: 'history', title: 'Lịch sử version'},
    ] as const;
    readonly showDelta = ref(false);
    readonly certificationBadge = ref<'Nháp' | 'Đã chốt'>('Nháp');
    readonly importFileName = ref('');

    readonly versionHistory = ref<Data002VersionRow[]>(buildVersionHistory());

    readonly flatRows = computed<Data002FlatRow[]>(() => {
        const period = this.kyBaoCao.value;
        const values = PERIOD_VALUES[period];
        const prevPeriod = PREV_PERIOD[period];
        const prevValues = prevPeriod ? PERIOD_VALUES[prevPeriod] : null;
        return FLAT_META.map((m) => {
            const giaTri = values[m.code];
            const prev = prevValues ? prevValues[m.code] : null;
            const delta = prev ? Number((((giaTri - prev) / prev) * 100).toFixed(1)) : null;
            return {
                code: m.code,
                nhanVN: m.nhanVN,
                giaTri,
                donVi: '₫',
                packBatBuoc: m.packBatBuoc,
                nguonCotFile: m.nguonCotFile,
                loiValidate: m.code === 'WC' ? WC_ERROR : null,
                deltaKyTruoc: delta,
            };
        });
    });

    readonly b01Groups = computed<Data002B01Group[]>(() => B01_BREAKDOWN[this.kyBaoCao.value]);
    readonly b01TongTS = computed(() =>
        this.b01Groups.value.slice(0, 2).reduce((sum, g) => sum + g.lines.reduce((s, l) => s + l.value, 0), 0),
    );
    readonly b01TongNV = computed(() =>
        this.b01Groups.value.slice(2, 4).reduce((sum, g) => sum + g.lines.reduce((s, l) => s + l.value, 0), 0),
    );
    readonly b01Balanced = computed(() => this.b01TongTS.value === this.b01TongNV.value);

    readonly b02Rows = computed<Data002B02Row[]>(() => B02_ROWS[this.kyBaoCao.value]);

    readonly b03Info = computed(() => B03_DATA[this.kyBaoCao.value]);
    // fn-cfo-010 (2026-08): lọc isMemo — dòng memo (vd. "Trong đó: Mua sắm TSCĐ") chỉ hiển thị chi
    // tiết của dòng "II." cha, KHÔNG phải dòng CF độc lập, không được cộng thêm vào tổng.
    readonly b03TienCuoiKy = computed(() =>
        this.b03Info.value.tienDauKy +
        this.b03Info.value.rows.filter((r) => !r.isMemo).reduce((sum, r) => sum + r.value, 0),
    );
    readonly b03LuuChuyenThuan = computed(() =>
        this.b03Info.value.rows.filter((r) => !r.isMemo).reduce((sum, r) => sum + r.value, 0),
    );

    readonly hasValidationError = computed(() => this.flatRows.value.some((r) => r.loiValidate));
    readonly validationErrorCount = computed(() => this.flatRows.value.filter((r) => r.loiValidate).length);

    init(): void {
    }

    mount(): void {
    }

    destroy(): void {
    }

    setTab(tab: Data002Tab): void {
        this.activeTab.value = tab;
    }

    /** OP-02: "So với kỳ trước" — hiện Δ% (SPEC §7) */
    toggleCompare(): void {
        this.showDelta.value = !this.showDelta.value;
    }

    /** OP-05: Import — mở dialog Pattern G (DATA002_B), không upload trên #actions */
    openImportDialog(): void {
        ntsModal('data/002/b', {accept: '.json,.xlsx,.xls'}).onClosed((data: {
            imported?: boolean;
            filename?: string
        } | undefined) => {
            if (!data?.imported) return;
            this.importFileName.value = data.filename ?? '';
            void this.importFile();
        });
    }

    /** OP-05: Import JSON/Excel — mock validate, KHÔNG gọi API thật */
    // TODO BE: gọi POST /data/bctc/import thật khi có backend
    async importFile(): Promise<void> {
        if (this.hasValidationError.value) {
            await getDialogService().info({
                message: `File có ${this.validationErrorCount.value} lỗi — xem chi tiết từng dòng (V-BCTC-02 ở dòng WC).`,
            });
            return;
        }
        await getDialogService().info({message: 'Đã import & validate BCTC (mô phỏng).'});
    }

    /** OP-01: Xem trước — preview trước publish (chưa đổi trạng thái publish) */
    async previewData(): Promise<void> {
        await getDialogService().info({
            message: `Xem trước kỳ ${this.kyBaoCao.value}: TS = ${this.b01TongTS.value.toLocaleString('vi-VN')} ₫, NV = ${this.b01TongNV.value.toLocaleString('vi-VN')} ₫.`,
        });
    }

    /** OP-05: Publish nháp BCTC — cập nhật ma trận DATA-01 (mock, chưa gọi API) */
    // TODO BE: gọi POST /data/bctc/{periodId}/publish-draft thật khi có backend
    async publishDraft(): Promise<void> {
        if (this.hasValidationError.value) {
            const ok = await getDialogService().confirm({
                message: `Kỳ ${this.kyBaoCao.value} còn ${this.validationErrorCount.value} lỗi validate (dòng WC). Vẫn publish nháp?`,
            });
            if (!ok) return;
        }
        this.certificationBadge.value = 'Nháp';
        await getDialogService().info({message: `Đã publish nháp BCTC cho kỳ ${this.kyBaoCao.value}.`});
    }

    downloadSampleTemplate(): void {
        // TODO BE: thay bằng link tải mẫu thật (samples/bctc_q2_2026.json) khi có backend
        const content = 'Mẫu import BCTC: bctc_q2_2026.json (schema IMPORT-SCHEMAS.md §2.1/§2.1b)';
        const blob = new Blob([content], {type: 'text/plain;charset=utf-8;'});
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'data-02-mau-import.txt';
        link.click();
        URL.revokeObjectURL(url);
    }

    goToDataMatrix(): void {
        navigateToScreenId('DATA001_A');
    }

    goToBankCash(): void {
        navigateToScreenId('DATA003_A');
    }
}
