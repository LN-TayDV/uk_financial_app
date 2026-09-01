/**
 * DATA-002 — kỳ spine + cây chỉ tiêu (B01/B02/B03/flat).
 *
 * Khóa sổ đa kỳ (không bịa số phá TS=NV / TIEN↔B03):
 * - 2026-Q1 / 2026-Q2: số canonical (PERIOD_VALUES + breakdown).
 * - 2024-Q3: Trống (spine DATA-001) → null, không interpolate.
 * - Quý khác trên spine: scale đều Q1 rồi complete() (cùng hệ số → TS=NV, TIEN=B03 cuối kỳ).
 * - Tháng/ngày: lerp input giữa 2 quý khóa sổ, rồi complete(); không nhân flow × số tháng.
 * - Năm / 5 / 10 / 20 năm: snapshot khóa sổ (quý cuối có số), không ×4 flow thành năm giả.
 */
export type Data002PeriodId = '2026-Q2' | '2026-Q1';
export type Data002PeriodGrain = 'D' | 'M' | 'Q' | 'Y' | 'Y5' | 'Y10' | 'Y20';

export const WC_ERROR = 'V-BCTC-02';
export const EMPTY_QUARTER = '2024-Q3';
export const PERIOD_COL_WIDTH = 120;
export const IDENTITY_CODE_WIDTH = 88;
export const IDENTITY_LABEL_WIDTH = 280;

export interface Data002PeriodColumn {
    id: string;
    label: string;
    empty?: boolean;
}

export interface Data002TreeRow {
    id: string;
    code: string;
    label: string;
    level: number;
    parentId?: string;
    isMemo?: boolean;
    isGroup?: boolean;
    isSubtotal?: boolean;
    loiValidate?: string | null;
    packBatBuoc?: string;
    nguonCotFile?: string;
    values: Record<string, number | null>;
}

export interface Data002FlatMeta {
    code: string;
    nhanVN: string;
    packBatBuoc: string;
    nguonCotFile: string;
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
    isMemo?: boolean;
}

export interface Data002B03Row {
    label: string;
    value: number;
    isMemo?: boolean;
}

export const FLAT_META: Data002FlatMeta[] = [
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
    {code: 'TON_KHO', nhanVN: 'Hàng tồn kho', packBatBuoc: 'WC-Inventory', nguonCotFile: 'col_TON_KHO'},
    {code: 'GVHB', nhanVN: 'Giá vốn hàng bán', packBatBuoc: 'WC-Inventory', nguonCotFile: 'col_GVHB'},
    {code: 'TSCD_NG', nhanVN: 'TSCĐ — Nguyên giá', packBatBuoc: 'CAPEX-PPE', nguonCotFile: 'col_TSCD_NG'},
    {code: 'TSCD_HMLK', nhanVN: 'TSCĐ — Hao mòn lũy kế', packBatBuoc: 'CAPEX-PPE', nguonCotFile: 'col_TSCD_HMLK'},
    {code: 'CAPEX', nhanVN: 'CAPEX kỳ (mua sắm TSCĐ)', packBatBuoc: 'CAPEX-PPE', nguonCotFile: 'col_CAPEX'},
    {code: 'KHAU_HAO', nhanVN: 'Khấu hao TSCĐ kỳ', packBatBuoc: 'CAPEX-PPE', nguonCotFile: 'col_KHAU_HAO'},
];

export const PERIOD_VALUES: Record<Data002PeriodId, Record<string, number>> = {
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
        TON_KHO: 40_000_000_000,
        GVHB: 210_000_000_000,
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
        TON_KHO: 38_000_000_000,
        GVHB: 199_500_000_000,
        TSCD_NG: 201_000_000_000,
        TSCD_HMLK: 66_000_000_000,
        CAPEX: 7_500_000_000,
        KHAU_HAO: 3_000_000_000,
    },
};

export const B01_BREAKDOWN: Record<Data002PeriodId, Data002B01Group[]> = {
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

export const B02_ROWS: Record<Data002PeriodId, Data002B02Row[]> = {
    '2026-Q2': [
        {label: 'Doanh thu thuần', value: 300_000_000_000},
        {label: 'Giá vốn hàng bán', value: 210_000_000_000},
        {label: 'Lợi nhuận gộp', value: 90_000_000_000, isSubtotal: true},
        {label: 'Chi phí bán hàng & QLDN', value: 30_000_000_000},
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
        {label: 'Trong đó: Khấu hao TSCĐ', value: 3_000_000_000, isMemo: true},
        {label: 'EBIT', value: 57_000_000_000, isSubtotal: true},
        {label: 'Chi phí lãi vay', value: 3_562_500_000},
        {label: 'Lợi nhuận trước thuế', value: 53_437_500_000, isSubtotal: true},
        {label: 'Thuế TNDN (20%)', value: 10_687_500_000},
        {label: 'Lợi nhuận sau thuế', value: 42_750_000_000, isSubtotal: true},
        {label: 'Vốn lưu động ròng (WC)', value: 55_000_000_000, loiValidate: WC_ERROR},
    ],
};

export const B03_DATA: Record<Data002PeriodId, { tienDauKy: number; rows: Data002B03Row[] }> = {
    '2026-Q2': {
        tienDauKy: 140_000_000_000,
        rows: [
            {label: 'I. Lưu chuyển tiền từ hoạt động kinh doanh', value: 35_300_000_000},
            {label: 'II. Lưu chuyển tiền từ hoạt động đầu tư', value: -8_000_000_000},
            {label: 'Trong đó: Mua sắm TSCĐ (CAPEX)', value: 8_000_000_000, isMemo: true},
            {label: 'III. Lưu chuyển tiền từ hoạt động tài chính', value: -4_800_000_000},
        ],
    },
    '2026-Q1': {
        tienDauKy: 130_000_000_000,
        rows: [
            {label: 'I. Lưu chuyển tiền từ hoạt động kinh doanh', value: 32_000_000_000},
            {label: 'II. Lưu chuyển tiền từ hoạt động đầu tư', value: -7_500_000_000},
            {label: 'Trong đó: Mua sắm TSCĐ (CAPEX)', value: 7_500_000_000, isMemo: true},
            {label: 'III. Lưu chuyển tiền từ hoạt động tài chính', value: -4_500_000_000},
        ],
    },
};

/** Spine DATA-001 / SYS-05 — 10 quý, 2024-Q3 Trống. */
export const SPINE_QUARTERS = [
    '2024-Q1',
    '2024-Q2',
    '2024-Q3',
    '2024-Q4',
    '2025-Q1',
    '2025-Q2',
    '2025-Q3',
    '2025-Q4',
    '2026-Q1',
    '2026-Q2',
] as const;

const GRAIN_OPTIONS: { value: Data002PeriodGrain; text: string }[] = [
    {value: 'D', text: 'Ngày'},
    {value: 'M', text: 'Tháng'},
    {value: 'Q', text: 'Quý'},
    {value: 'Y', text: 'Năm'},
    {value: 'Y5', text: '5 năm'},
    {value: 'Y10', text: '10 năm'},
    {value: 'Y20', text: '20 năm'},
];

export const PERIOD_GRAIN_OPTIONS = GRAIN_OPTIONS;

interface LineDef {
    id: string;
    code?: string;
    label: string;
    level: number;
    parentId?: string;
    isMemo?: boolean;
    isGroup?: boolean;
    isSubtotal?: boolean;
    loiValidate?: string | null;
}

interface B01Inputs {
    TIEN: number;
    AR: number;
    TON_KHO: number;
    OTHER_NH: number;
    TSCD_NET: number;
    OTHER_DH: number;
    VAY_NH: number;
    AP: number;
    THUE: number;
    NLD: number;
    OTHER_NO_NH: number;
    VAY_DH: number;
    VON: number;
    THANG_DU: number;
    QUY: number;
    LNST_CPP: number;
}

interface B02Inputs {
    DT: number;
    GVHB: number;
    CP_BH_QLDN: number;
    KHAU_HAO: number;
    CP_LAI: number;
    WC: number;
}

interface B03Inputs {
    TIEN_DAU: number;
    I: number;
    II: number;
    III: number;
}

interface FlatExtras {
    TSCD_NG: number;
    TSCD_HMLK: number;
}

interface PeriodInputs {
    b01: B01Inputs;
    b02: B02Inputs;
    b03: B03Inputs;
    extras: FlatExtras;
}

type ValueMap = Record<string, number>;

const B01_DEFS: LineDef[] = [
    {id: 'A', code: 'TS_NHANH', label: 'A. Tài sản ngắn hạn', level: 0, isGroup: true},
    {id: 'TIEN', code: 'TIEN', label: 'Tiền & tương đương tiền', level: 1, parentId: 'A'},
    {id: 'AR', code: 'AR', label: 'Phải thu khách hàng', level: 1, parentId: 'A'},
    {id: 'TON_KHO', code: 'TON_KHO', label: 'Hàng tồn kho', level: 1, parentId: 'A'},
    {id: 'OTHER_NH', label: 'Tài sản ngắn hạn khác', level: 1, parentId: 'A'},
    {id: 'B', label: 'B. Tài sản dài hạn', level: 0, isGroup: true},
    {id: 'TSCD_NET', label: 'TSCĐ (nguyên giá − hao mòn)', level: 1, parentId: 'B'},
    {id: 'OTHER_DH', label: 'Tài sản dài hạn khác', level: 1, parentId: 'B'},
    {id: 'TONG_TS', code: 'TS', label: 'Tổng tài sản', level: 0, isSubtotal: true},
    {id: 'C', code: 'NO', label: 'C. Nợ phải trả', level: 0, isGroup: true},
    {id: 'VAY_NH', label: 'Vay ngắn hạn', level: 1, parentId: 'C'},
    {id: 'AP', code: 'AP', label: 'Phải trả người bán', level: 1, parentId: 'C'},
    {id: 'THUE', label: 'Thuế phải nộp', level: 1, parentId: 'C'},
    {id: 'NLD', label: 'Phải trả người lao động', level: 1, parentId: 'C'},
    {id: 'OTHER_NO_NH', label: 'Nợ ngắn hạn khác', level: 1, parentId: 'C'},
    {id: 'VAY_DH', label: 'Vay dài hạn', level: 1, parentId: 'C'},
    {id: 'D', code: 'VCSH', label: 'D. Vốn chủ sở hữu', level: 0, isGroup: true},
    {id: 'VON', label: 'Vốn góp của chủ sở hữu', level: 1, parentId: 'D'},
    {id: 'THANG_DU', label: 'Thặng dư vốn cổ phần', level: 1, parentId: 'D'},
    {id: 'QUY', label: 'Quỹ đầu tư phát triển', level: 1, parentId: 'D'},
    {id: 'LNST_CPP', code: 'LN_GIU_LAI', label: 'LN sau thuế chưa phân phối', level: 1, parentId: 'D'},
    {id: 'TONG_NV', label: 'Tổng nguồn vốn', level: 0, isSubtotal: true},
];

const B02_DEFS: LineDef[] = [
    {id: 'DT', code: 'DT', label: 'Doanh thu thuần', level: 0},
    {id: 'GVHB', code: 'GVHB', label: 'Giá vốn hàng bán', level: 0},
    {id: 'LN_GOP', label: 'Lợi nhuận gộp', level: 0, isSubtotal: true},
    {id: 'CP_BH_QLDN', label: 'Chi phí bán hàng & QLDN', level: 0},
    {
        id: 'KHAU_HAO',
        code: 'KHAU_HAO',
        label: 'Trong đó: Khấu hao TSCĐ',
        level: 1,
        parentId: 'CP_BH_QLDN',
        isMemo: true
    },
    {id: 'EBIT', code: 'EBIT', label: 'EBIT', level: 0, isSubtotal: true},
    {id: 'CP_LAI', label: 'Chi phí lãi vay', level: 0},
    {id: 'LNTT', label: 'Lợi nhuận trước thuế', level: 0, isSubtotal: true},
    {id: 'THUE_TNDN', label: 'Thuế TNDN (20%)', level: 0},
    {id: 'LNST', code: 'LNST', label: 'Lợi nhuận sau thuế', level: 0, isSubtotal: true},
    {id: 'WC', code: 'WC', label: 'Vốn lưu động ròng (WC)', level: 0, loiValidate: WC_ERROR},
];

const B03_DEFS: LineDef[] = [
    {id: 'TIEN_DAU', label: 'Tiền đầu kỳ', level: 0},
    {id: 'I', code: 'B03_OCF', label: 'I. Lưu chuyển tiền từ hoạt động kinh doanh', level: 0},
    {id: 'II', label: 'II. Lưu chuyển tiền từ hoạt động đầu tư', level: 0},
    {id: 'CAPEX', code: 'CAPEX', label: 'Trong đó: Mua sắm TSCĐ (CAPEX)', level: 1, parentId: 'II', isMemo: true},
    {id: 'III', label: 'III. Lưu chuyển tiền từ hoạt động tài chính', level: 0},
    {id: 'THUAN', label: 'Lưu chuyển tiền thuần trong kỳ', level: 0, isSubtotal: true},
    {id: 'TIEN_CUOI', code: 'TIEN', label: 'Tiền cuối kỳ', level: 0, isSubtotal: true},
];

const CANON_Q1 = inputsFromCanonical('2026-Q1');
const CANON_Q2 = inputsFromCanonical('2026-Q2');

function inputsFromCanonical(period: Data002PeriodId): PeriodInputs {
    const flat = PERIOD_VALUES[period];
    const b01 = B01_BREAKDOWN[period];
    const b02 = B02_ROWS[period];
    const b03 = B03_DATA[period];
    const line = (groups: Data002B01Group[], gi: number, li: number) => groups[gi].lines[li].value;
    const b02v = (label: string) => b02.find((r) => r.label === label)?.value ?? 0;
    return {
        b01: {
            TIEN: line(b01, 0, 0),
            AR: line(b01, 0, 1),
            TON_KHO: line(b01, 0, 2),
            OTHER_NH: line(b01, 0, 3),
            TSCD_NET: line(b01, 1, 0),
            OTHER_DH: line(b01, 1, 1),
            VAY_NH: line(b01, 2, 0),
            AP: line(b01, 2, 1),
            THUE: line(b01, 2, 2),
            NLD: line(b01, 2, 3),
            OTHER_NO_NH: line(b01, 2, 4),
            VAY_DH: line(b01, 2, 5),
            VON: line(b01, 3, 0),
            THANG_DU: line(b01, 3, 1),
            QUY: line(b01, 3, 2),
            LNST_CPP: line(b01, 3, 3),
        },
        b02: {
            DT: b02v('Doanh thu thuần'),
            GVHB: b02v('Giá vốn hàng bán'),
            CP_BH_QLDN: b02v('Chi phí bán hàng & QLDN'),
            KHAU_HAO: b02v('Trong đó: Khấu hao TSCĐ'),
            CP_LAI: b02v('Chi phí lãi vay'),
            WC: b02v('Vốn lưu động ròng (WC)'),
        },
        b03: {
            TIEN_DAU: b03.tienDauKy,
            I: b03.rows[0].value,
            II: b03.rows[1].value,
            III: b03.rows[3].value,
        },
        extras: {TSCD_NG: flat.TSCD_NG, TSCD_HMLK: flat.TSCD_HMLK},
    };
}

function roundN(n: number): number {
    return Math.round(n);
}

function scaleNum(n: number, k: number): number {
    return roundN(n * k);
}

function lerpNum(a: number, b: number, t: number): number {
    return roundN(a + (b - a) * t);
}

function scaleInputs(src: PeriodInputs, k: number): PeriodInputs {
    const map = <T extends Record<string, number>>(obj: T): T => {
        const out = {} as T;
        for (const key of Object.keys(obj) as (keyof T)[]) {
            out[key] = scaleNum(obj[key] as number, k) as T[keyof T];
        }
        return out;
    };
    return {b01: map(src.b01), b02: map(src.b02), b03: map(src.b03), extras: map(src.extras)};
}

function lerpInputs(a: PeriodInputs, b: PeriodInputs, t: number): PeriodInputs {
    const mix = <T extends Record<string, number>>(x: T, y: T): T => {
        const out = {} as T;
        for (const key of Object.keys(x) as (keyof T)[]) {
            out[key] = lerpNum(x[key] as number, y[key] as number, t) as T[keyof T];
        }
        return out;
    };
    return {b01: mix(a.b01, b.b01), b02: mix(a.b02, b.b02), b03: mix(a.b03, b.b03), extras: mix(a.extras, b.extras)};
}

function completeB01(raw: B01Inputs): ValueMap {
    const b01 = {...raw};
    const ts =
        b01.TIEN +
        b01.AR +
        b01.TON_KHO +
        b01.OTHER_NH +
        b01.TSCD_NET +
        b01.OTHER_DH;
    const nv =
        b01.VAY_NH +
        b01.AP +
        b01.THUE +
        b01.NLD +
        b01.OTHER_NO_NH +
        b01.VAY_DH +
        b01.VON +
        b01.THANG_DU +
        b01.QUY +
        b01.LNST_CPP;
    const gap = ts - nv;
    if (gap !== 0) b01.OTHER_NO_NH += gap;
    const A = b01.TIEN + b01.AR + b01.TON_KHO + b01.OTHER_NH;
    const B = b01.TSCD_NET + b01.OTHER_DH;
    const C = b01.VAY_NH + b01.AP + b01.THUE + b01.NLD + b01.OTHER_NO_NH + b01.VAY_DH;
    const D = b01.VON + b01.THANG_DU + b01.QUY + b01.LNST_CPP;
    const tongTs = A + B;
    return {
        ...b01,
        A,
        B,
        C,
        D,
        TONG_TS: tongTs,
        TONG_NV: tongTs,
        NO_NHANH: b01.VAY_NH + b01.AP + b01.THUE + b01.NLD + b01.OTHER_NO_NH,
    };
}

function completeB02(raw: B02Inputs): ValueMap {
    const LN_GOP = raw.DT - raw.GVHB;
    const EBIT = LN_GOP - raw.CP_BH_QLDN;
    const LNTT = EBIT - raw.CP_LAI;
    const THUE_TNDN = roundN(LNTT * 0.2);
    const LNST = LNTT - THUE_TNDN;
    return {
        DT: raw.DT,
        GVHB: raw.GVHB,
        LN_GOP,
        CP_BH_QLDN: raw.CP_BH_QLDN,
        KHAU_HAO: raw.KHAU_HAO,
        EBIT,
        CP_LAI: raw.CP_LAI,
        LNTT,
        THUE_TNDN,
        LNST,
        WC: raw.WC,
    };
}

function completeB03(raw: B03Inputs): ValueMap {
    const CAPEX = -raw.II;
    const THUAN = raw.I + raw.II + raw.III;
    const TIEN_CUOI = raw.TIEN_DAU + THUAN;
    return {
        TIEN_DAU: raw.TIEN_DAU,
        I: raw.I,
        II: raw.II,
        CAPEX,
        III: raw.III,
        THUAN,
        TIEN_CUOI,
    };
}

function completeFlat(b01: ValueMap, b02: ValueMap, b03: ValueMap, extras: FlatExtras): ValueMap {
    return {
        DT: b02.DT,
        LNST: b02.LNST,
        EBIT: b02.EBIT,
        TS: b01.TONG_TS,
        VCSH: b01.D,
        NO: b01.C,
        TS_NHANH: b01.A,
        NO_NHANH: b01.NO_NHANH,
        AR: b01.AR,
        AP: b01.AP,
        TIEN: b03.TIEN_CUOI,
        LN_GIU_LAI: b01.LNST_CPP,
        WC: b02.WC,
        B03_OCF: b03.I,
        B03_FCF: b03.I + b03.II,
        TON_KHO: b01.TON_KHO,
        GVHB: b02.GVHB,
        TSCD_NG: extras.TSCD_NG,
        TSCD_HMLK: extras.TSCD_HMLK,
        CAPEX: b03.CAPEX,
        KHAU_HAO: b02.KHAU_HAO,
    };
}

interface CompletedSnap {
    b01: ValueMap;
    b02: ValueMap;
    b03: ValueMap;
    flat: ValueMap;
}

function completeSnap(inputs: PeriodInputs): CompletedSnap {
    const synced: PeriodInputs = {
        ...inputs,
        b01: {...inputs.b01},
        extras: {...inputs.extras},
    };
    const b03 = completeB03(synced.b03);
    synced.b01.TIEN = b03.TIEN_CUOI;
    synced.b01.TSCD_NET = synced.extras.TSCD_NG - synced.extras.TSCD_HMLK;
    const b01 = completeB01(synced.b01);
    const b02 = completeB02(synced.b02);
    const flat = completeFlat(b01, b02, b03, synced.extras);
    return {b01, b02, b03, flat};
}

function asOfParts(asOf: Data002PeriodId): { year: number; quarter: number } {
    const [y, q] = asOf.split('-Q');
    return {year: Number(y), quarter: Number(q)};
}

function quarterIndex(periodId: string): number {
    const [y, q] = periodId.split('-Q');
    return Number(y) * 4 + Number(q);
}

function quarterId(year: number, quarter: number): string {
    return `${year}-Q${quarter}`;
}

function prevQuarter(periodId: string): string {
    const [y, q] = periodId.split('-Q').map(Number);
    if (q === 1) return `${y - 1}-Q4`;
    return `${y}-Q${q - 1}`;
}

function isEmptyQuarter(periodId: string): boolean {
    return periodId === EMPTY_QUARTER;
}

/** Quý trên spine có số (không Trống, không sau as-of). */
function quarterOnSpine(periodId: string, asOf: Data002PeriodId): boolean {
    return SPINE_QUARTERS.includes(periodId as (typeof SPINE_QUARTERS)[number]) && quarterIndex(periodId) <= quarterIndex(asOf);
}

const SCALE_PATH = ['2024-Q1', '2024-Q2', '2024-Q4', '2025-Q1', '2025-Q2', '2025-Q3', '2025-Q4'] as const;

function scaleKForQuarter(periodId: string): number {
    const i = SCALE_PATH.indexOf(periodId as (typeof SCALE_PATH)[number]);
    if (i < 0) return 0.88;
    return 0.88 + (0.12 * i) / SCALE_PATH.length;
}

function lastNonEmptyQuarter(year: number, asOf: Data002PeriodId): string | null {
    const {year: asOfY, quarter: asOfQ} = asOfParts(asOf);
    const maxQ = year < asOfY ? 4 : year === asOfY ? asOfQ : 0;
    for (let q = maxQ; q >= 1; q--) {
        const id = quarterId(year, q);
        if (!isEmptyQuarter(id)) return id;
    }
    return null;
}

function canonicalInputs(periodId: string): PeriodInputs | null {
    if (periodId === '2026-Q1') return CANON_Q1;
    if (periodId === '2026-Q2') return CANON_Q2;
    return null;
}

function inputsForQuarter(periodId: string, asOf: Data002PeriodId): PeriodInputs | null {
    if (isEmptyQuarter(periodId)) return null;
    if (quarterIndex(periodId) > quarterIndex(asOf)) return null;
    const canon = canonicalInputs(periodId);
    if (canon) return canon;
    if (quarterOnSpine(periodId, asOf) || SCALE_PATH.includes(periodId as (typeof SCALE_PATH)[number])) {
        return scaleInputs(CANON_Q1, scaleKForQuarter(periodId));
    }
    return scaleInputs(CANON_Q1, scaleKForQuarter('2024-Q1'));
}

function monthEndDay(year: number, month: number): number {
    return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

function inputsForMonth(year: number, month: number, asOf: Data002PeriodId): PeriodInputs | null {
    const q = Math.ceil(month / 3);
    const monthInQ = month - (q - 1) * 3;
    const currentQ = quarterId(year, q);
    if (quarterIndex(currentQ) > quarterIndex(asOf)) return null;
    if (isEmptyQuarter(currentQ)) return null;
    const cur = inputsForQuarter(currentQ, asOf);
    if (!cur) return null;
    if (monthInQ === 3) return cur;
    const prev = prevQuarter(currentQ);
    if (isEmptyQuarter(prev) || quarterIndex(prev) > quarterIndex(asOf)) return cur;
    const prevInputs = inputsForQuarter(prev, asOf);
    if (!prevInputs) return cur;
    return lerpInputs(prevInputs, cur, monthInQ / 3);
}

function inputsForYear(year: number, asOf: Data002PeriodId): PeriodInputs | null {
    const {year: asOfY} = asOfParts(asOf);
    if (year > asOfY) return null;
    const qid = lastNonEmptyQuarter(year, asOf);
    if (qid) return inputsForQuarter(qid, asOf);
    const yearsBefore2024 = 2024 - year;
    const k = scaleKForQuarter('2024-Q1') * Math.pow(0.97, Math.max(0, yearsBefore2024));
    return scaleInputs(CANON_Q1, k);
}

function inputsForPeriodId(periodId: string, asOf: Data002PeriodId): PeriodInputs | null {
    if (/^\d{4}-Q[1-4]$/.test(periodId)) return inputsForQuarter(periodId, asOf);
    if (/^\d{4}-\d{2}-\d{2}$/.test(periodId)) {
        const [y, m] = periodId.split('-').map(Number);
        return inputsForMonth(y, m, asOf);
    }
    if (/^\d{4}-\d{2}$/.test(periodId)) {
        const [y, m] = periodId.split('-').map(Number);
        return inputsForMonth(y, m, asOf);
    }
    if (/^\d{4}$/.test(periodId)) return inputsForYear(Number(periodId), asOf);
    return null;
}

const snapCache = new Map<string, CompletedSnap | null>();

function snapshotFor(periodId: string, asOf: Data002PeriodId, empty?: boolean): CompletedSnap | null {
    if (empty) return null;
    const key = `${asOf}::${periodId}`;
    if (snapCache.has(key)) return snapCache.get(key) ?? null;
    const inputs = inputsForPeriodId(periodId, asOf);
    const snap = inputs ? completeSnap(inputs) : null;
    snapCache.set(key, snap);
    return snap;
}

export function buildPeriodColumns(grain: Data002PeriodGrain, asOf: Data002PeriodId): Data002PeriodColumn[] {
    const {year: asOfY, quarter: asOfQ} = asOfParts(asOf);
    if (grain === 'Q') {
        return SPINE_QUARTERS.filter((id) => quarterIndex(id) <= quarterIndex(asOf)).map((id) => ({
            id,
            label: id,
            empty: isEmptyQuarter(id),
        }));
    }
    if (grain === 'Y' || grain === 'Y5' || grain === 'Y10' || grain === 'Y20') {
        const span = grain === 'Y' ? asOfY - 2024 + 1 : grain === 'Y5' ? 5 : grain === 'Y10' ? 10 : 20;
        const start = asOfY - span + 1;
        const cols: Data002PeriodColumn[] = [];
        for (let y = start; y <= asOfY; y++) {
            cols.push({id: String(y), label: String(y)});
        }
        return cols;
    }
    if (grain === 'M') {
        const cols: Data002PeriodColumn[] = [];
        let y = asOfY;
        let m = asOfQ * 3;
        for (let i = 0; i < 12; i++) {
            const id = `${y}-${String(m).padStart(2, '0')}`;
            cols.push({id, label: id, empty: isEmptyQuarter(quarterId(y, Math.ceil(m / 3)))});
            m -= 1;
            if (m === 0) {
                m = 12;
                y -= 1;
            }
        }
        return cols.reverse();
    }
    const cols: Data002PeriodColumn[] = [];
    let y = asOfY;
    let m = asOfQ * 3;
    for (let i = 0; i < 6; i++) {
        const day = monthEndDay(y, m);
        const id = `${y}-${String(m).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        cols.push({
            id,
            label: id.split('-').reverse().join('/'),
            empty: isEmptyQuarter(quarterId(y, Math.ceil(m / 3))),
        });
        m -= 1;
        if (m === 0) {
            m = 12;
            y -= 1;
        }
    }
    return cols.reverse();
}

function fillTree(defs: LineDef[], bucket: 'b01' | 'b02' | 'b03' | 'flat', columns: Data002PeriodColumn[], asOf: Data002PeriodId): Data002TreeRow[] {
    return defs.map((d) => {
        const values: Record<string, number | null> = {};
        for (const col of columns) {
            const snap = snapshotFor(col.id, asOf, col.empty);
            const n = snap ? snap[bucket][d.id] : null;
            values[col.id] = n == null ? null : n;
        }
        return {
            id: d.id,
            code: d.code ?? '',
            label: d.label,
            level: d.level,
            parentId: d.parentId,
            isMemo: d.isMemo,
            isGroup: d.isGroup,
            isSubtotal: d.isSubtotal,
            loiValidate: d.loiValidate ?? null,
            values,
        };
    });
}

export function buildB01Tree(columns: Data002PeriodColumn[], asOf: Data002PeriodId): Data002TreeRow[] {
    return fillTree(B01_DEFS, 'b01', columns, asOf);
}

export function buildB02Tree(columns: Data002PeriodColumn[], asOf: Data002PeriodId): Data002TreeRow[] {
    return fillTree(B02_DEFS, 'b02', columns, asOf);
}

export function buildB03Tree(columns: Data002PeriodColumn[], asOf: Data002PeriodId): Data002TreeRow[] {
    return fillTree(B03_DEFS, 'b03', columns, asOf);
}

export function buildFlatTree(columns: Data002PeriodColumn[], asOf: Data002PeriodId): Data002TreeRow[] {
    const defs: LineDef[] = FLAT_META.map((m) => ({
        id: m.code,
        code: m.code,
        label: m.nhanVN,
        level: 0,
        loiValidate: m.code === 'WC' ? WC_ERROR : null,
    }));
    const rows = fillTree(defs, 'flat', columns, asOf);
    return rows.map((r, i) => ({
        ...r,
        packBatBuoc: FLAT_META[i].packBatBuoc,
        nguonCotFile: FLAT_META[i].nguonCotFile,
    }));
}

export function treeToGridRows(rows: Data002TreeRow[], columns: Data002PeriodColumn[]): Record<string, unknown>[] {
    return rows.map((r) => {
        const out: Record<string, unknown> = {
            id: r.id,
            code: r.code,
            label: r.label,
            level: r.level,
            parentId: r.parentId,
            isMemo: !!r.isMemo,
            isGroup: !!r.isGroup,
            isSubtotal: !!r.isSubtotal,
            loiValidate: r.loiValidate,
            packBatBuoc: r.packBatBuoc,
            nguonCotFile: r.nguonCotFile,
        };
        for (const col of columns) out[col.id] = r.values[col.id] ?? null;
        return out;
    });
}

export function statementGridWidth(periodCount: number, extra = 0): number {
    return IDENTITY_CODE_WIDTH + IDENTITY_LABEL_WIDTH + periodCount * PERIOD_COL_WIDTH + extra;
}
