/**
 * formula/catalog.ts — FRM Formula Catalog (Aggregate Root: Formula).
 *
 * DOMAIN TRACE
 *   .claude/screens/FRM/001/a/entity/design.md   → Entity: Formula (Aggregate Root)
 *   .claude/screens/FRM/001/a/domain/design.md   → Bounded Context: Formula Library
 *   .claude/screens/FRM/001/a/domain/service/ALGO-001_search-formulas.md
 *
 * This module is the SINGLE SOURCE OF TRUTH for the formula catalog and is
 * consumed by FRM-001 (catalog), FRM-002 (editor), FRM-101 (variable library)
 * and FRM-102 (test environment). Editing a clone in FRM-002 must never
 * mutate the source formula — cloneFormula() returns a deep copy.
 *
 * PROVENANCE
 *   Every catalog entry carries a `provenance` marker describing how strong
 *   the evidence behind the formula definition is:
 *     VERIFIED           — formula found verbatim in the Damodaran extraction artifacts
 *     DERIVED            — formula derived from verified building blocks by a stated rule
 *     FINANCIAL_REFERENCE— standard financial reference formula (documented in SPEC)
 *     MOCK               — prototype sample data only, NOT a business fact
 *     DOMAIN_GAP         — no evidence available in the repository
 */

import {computed, ref} from 'vue'

export type Provenance = 'VERIFIED' | 'DERIVED' | 'FINANCIAL_REFERENCE' | 'MOCK' | 'DOMAIN_GAP'

export type FormulaStatus = 'ACTIVE' | 'DRAFT' | 'DEPRECATED'

export type TheLoai = 'RATIO' | 'GROWTH' | 'LEVERAGE' | 'CASH_FLOW' | 'CUSTOM'

export interface FormulaDependency {
    /** Mã biến mà công thức phụ thuộc (trùng với SystemVariable.maBienSo). */
    variable: string
    /** Công thức cha (nếu biến này được tính từ công thức khác). */
    derivedFrom?: string
}

export interface Formula {
    id: string
    maCongThuc: string
    tenCongThuc: string
    theLoai: TheLoai
    /** Biểu thức theo cú pháp engine: dùng + - * / ^ và hàm SUM/AVG/IF/MIN/MAX/ABS/SQRT/POWER/ROUND. */
    bieuThuc: string
    /** Biểu thức gốc trong tài liệu (ví dụ dùng \over) — giữ để đối chiếu nguồn. */
    bieuThucGoc?: string
    bienSo: string[]
    moTa: string
    viDuSo?: string
    /** Giá trị ví dụ đã tính sẵn (dùng cho kiểm thử nhanh). */
    exampleValue?: number
    /**
     * Đơn vị hiển thị của giá trị công thức.
     *   PCT — tỷ lệ phần trăm (giá trị lưu dạng thập phân: 0.1848 = 18,48%)
     *   X   — hệ số (ví dụ D/E = 0,45 lần)
     *   LAN — lần
     *   VND — số tiền
     */
    donVi?: 'PCT' | 'X' | 'LAN' | 'VND'
    /** Bộ giá trị đầu vào ví dụ — dùng để chạy thử ngay trên FRM-001/FRM-102. */
    exampleInputs?: Record<string, number>
    phienBan: string
    trangThai: FormulaStatus
    damodaranRef?: string
    /** Evidence marker — xem Provenance. */
    provenance: Provenance
    /** Ghi chú về cách xác lập provenance (truy vết tới artifact). */
    provenanceNote?: string
    dependencies: FormulaDependency[]
    createdAt: string
    updatedAt: string
}

// ============================================================
// CATALOG — seed data
// Provenance markers reference:
//   .claude/archive/docs/excel/EXTRACTION_MATRIX.md
//   .claude/archive/docs/excel/FINANCIAL_CONCEPT_CATALOG.md
// ============================================================
const SEED_FORMULAS: Formula[] = [
    {
        id: '30',
        maCongThuc: '#30',
        tenCongThuc: 'ROE — Lợi nhuận trên vốn chủ sở hữu',
        theLoai: 'RATIO',
        bieuThuc: 'NetIncome / ShareholdersEquity',
        bieuThucGoc: 'NetIncome \\over ShareholdersEquity',
        bienSo: ['NetIncome', 'ShareholdersEquity'],
        moTa: 'Tỷ suất lợi nhuận trên vốn chủ sở hữu — thành phần trong mô hình Dupont.',
        viDuSo: 'NetIncome = 1.234 tỷ / Equity = 6.678 tỷ → ROE = 18,5%',
        exampleValue: 0.1848,
        donVi: 'PCT',
        exampleInputs: {NetIncome: 1234000000000, ShareholdersEquity: 6678000000000},
        phienBan: '1.0',
        trangThai: 'ACTIVE',
        damodaranRef: 'Damodaran Ch.4 — ROE',
        provenance: 'VERIFIED',
        provenanceNote:
            'FINANCIAL_CONCEPT_CATALOG.md §20 "Return on Equity (ROE)": ROE = Net Income / Book Value of Equity. ' +
            'EXTRACTION_MATRIX.md (fundgr03): "ROE = Net Income / BV Equity".',
        dependencies: [
            {variable: 'NetIncome'},
            {variable: 'ShareholdersEquity'},
        ],
        createdAt: '2026-01-10',
        updatedAt: '2026-01-10',
    },
    {
        id: '45',
        maCongThuc: '#45',
        tenCongThuc: 'D/E — Đòn bẩy nợ-vốn',
        theLoai: 'LEVERAGE',
        bieuThuc: 'TotalDebt / TotalEquity',
        bieuThucGoc: 'TotalDebt \\over TotalEquity',
        bienSo: ['TotalDebt', 'TotalEquity'],
        moTa: 'Tỷ lệ nợ trên vốn chủ sở hữu.',
        viDuSo: 'Debt = 3.000 tỷ / Equity = 6.678 tỷ → D/E = 0,45',
        exampleValue: 0.4492,
        donVi: 'X',
        exampleInputs: {TotalDebt: 3000000000000, TotalEquity: 6678000000000},
        phienBan: '1.0',
        trangThai: 'ACTIVE',
        damodaranRef: 'Damodaran Ch.4 — Leverage',
        provenance: 'DERIVED',
        provenanceNote:
            'FINANCIAL_CONCEPT_CATALOG.md (Leverage): "D/E = Market Value Debt / Market Value Equity". ' +
            'Công thức catalog dùng TotalDebt/TotalEquity (giá trị sổ sách) nên KHÁC định nghĩa đã kiểm chứng — ' +
            'được ghi nhận là DERIVED, chưa phải VERIFIED.',
        dependencies: [
            {variable: 'TotalDebt'},
            {variable: 'TotalEquity'},
        ],
        createdAt: '2026-01-10',
        updatedAt: '2026-01-10',
    },
    {
        id: '22',
        maCongThuc: '#22',
        tenCongThuc: 'Biên EBITDA',
        theLoai: 'RATIO',
        bieuThuc: 'EBITDA / Revenue',
        bieuThucGoc: 'EBITDA \\over Revenue',
        bienSo: ['EBITDA', 'Revenue'],
        moTa: 'Biên EBITDA trên doanh thu thuần.',
        viDuSo: 'EBITDA = 1.500 tỷ / Revenue = 8.100 tỷ → 18,5%',
        exampleValue: 0.1852,
        donVi: 'PCT',
        exampleInputs: {EBITDA: 1500000000000, Revenue: 8100000000000},
        phienBan: '1.2',
        trangThai: 'ACTIVE',
        damodaranRef: 'Damodaran Ch.2 — Profitability',
        provenance: 'DERIVED',
        provenanceNote:
            'FINANCIAL_CONCEPT_CATALOG.md §36: "EBITDA = EBIT + D&A" (VERIFIED). ' +
            'Công thức "EBITDA / Revenue" không xuất hiện trực tiếp trong artifact Damodaran — suy ra từ định nghĩa EBITDA đã kiểm chứng.',
        dependencies: [
            {variable: 'EBITDA'},
            {variable: 'Revenue'},
        ],
        createdAt: '2026-02-05',
        updatedAt: '2026-02-05',
    },
    {
        id: '88',
        maCongThuc: '#88',
        tenCongThuc: 'WACC — Chi phí vốn trung bình',
        theLoai: 'CASH_FLOW',
        bieuThuc: 'w_e * CostOfEquity + w_d * CostOfDebt * (1 - TaxRate)',
        bieuThucGoc: 'w_e \\times K_e + w_d \\times K_d \\times (1-t)',
        bienSo: ['w_e', 'CostOfEquity', 'w_d', 'CostOfDebt', 'TaxRate'],
        moTa: 'Chi phí vốn trung bình có trọng số — tỷ suất chiết khấu cho DCF.',
        viDuSo: 'WACC = 0,7 × 11% + 0,3 × 5% × (1 − 20%) = 8,9%',
        exampleValue: 0.089,
        donVi: 'PCT',
        exampleInputs: {
            w_e: 0.7,
            CostOfEquity: 0.11,
            w_d: 0.3,
            CostOfDebt: 0.05,
            TaxRate: 0.2,
        },
        phienBan: '1.0',
        trangThai: 'DRAFT',
        damodaranRef: 'Damodaran Ch.8 — Cost of Capital',
        provenance: 'VERIFIED',
        provenanceNote:
            'EXTRACTION_MATRIX.md (wacccalc.xls): "WACC = W_e × Ke + W_d × Kd × (1-t)"; ' +
            'cùng công thức tại fcffginzu: "WACC = w_e × Ke + w_d × Kd × (1-t)".',
        dependencies: [
            {variable: 'w_e'},
            {variable: 'CostOfEquity'},
            {variable: 'w_d'},
            {variable: 'CostOfDebt'},
            {variable: 'TaxRate'},
        ],
        createdAt: '2026-03-01',
        updatedAt: '2026-03-01',
    },
    {
        id: '17',
        maCongThuc: '#17',
        tenCongThuc: 'Biên EBITDA (bản cũ)',
        theLoai: 'RATIO',
        bieuThuc: 'EBITDA / Revenue',
        bieuThucGoc: 'EBITDA \\over Revenue',
        bienSo: ['EBITDA', 'Revenue'],
        moTa: 'Biên EBITDA trên doanh thu thuần — bản đã đóng băng.',
        viDuSo: 'EBITDA = 1.500 tỷ / Revenue = 8.100 tỷ → 18,5%',
        exampleValue: 0.1852,
        donVi: 'PCT',
        exampleInputs: {EBITDA: 1500000000000, Revenue: 8100000000000},
        phienBan: '1.0',
        trangThai: 'DEPRECATED',
        damodaranRef: 'Damodaran Ch.2 — Profitability',
        provenance: 'DERIVED',
        provenanceNote: 'Bản cũ của #22 — cùng nguồn, đã đóng băng.',
        dependencies: [
            {variable: 'EBITDA'},
            {variable: 'Revenue'},
        ],
        createdAt: '2026-01-15',
        updatedAt: '2026-01-15',
    },
]

// ============================================================
// State (shared between screens — singleton module state)
// ============================================================
export const formulas = ref<Formula[]>(cloneList(SEED_FORMULAS))
export const catalogLoading = ref(false)
export const catalogError = ref<string | null>(null)

function cloneList<T>(list: T[]): T[] {
    return list.map(item => JSON.parse(JSON.stringify(item)) as T)
}

export const formulaCatalog = computed(() => formulas.value)

export function getFormulaById(id: string | null | undefined): Formula | null {
    if (!id) return null
    return formulas.value.find(f => f.id === id) ?? null
}

export function getFormulaByCode(code: string | null | undefined): Formula | null {
    if (!code) return null
    return formulas.value.find(f => f.maCongThuc === code) ?? null
}

/**
 * Tạo bản sao độc lập của một công thức (SPEC FRM-002 AC-5).
 * - Không dùng chung object/tham chiếu với nguồn.
 * - phienBan tăng 1 bậc (v1.0 → v1.1).
 * - trangThai = DRAFT.
 * - id mới = `${id}-COPY-${n}` để không trùng id nguồn.
 */
export function cloneFormula(source: Formula): Formula {
    const clone: Formula = JSON.parse(JSON.stringify(source)) as Formula
    clone.id = nextCloneId(source.id)
    clone.phienBan = bumpVersion(source.phienBan)
    clone.trangThai = 'DRAFT'
    clone.maCongThuc = `${source.maCongThuc}-COPY`
    clone.damodaranRef = source.damodaranRef
    clone.provenance = source.provenance
    clone.provenanceNote = source.provenanceNote
    clone.createdAt = today()
    clone.updatedAt = today()
    return clone
}

function nextCloneId(sourceId: string): string {
    const prefix = `${sourceId}-COPY`
    const existing = formulas.value.filter(f => f.id.startsWith(prefix)).length
    return `${prefix}-${existing + 1}`
}

export function bumpVersion(version: string): string {
    const m = /^v?(\d+)\.(\d+)$/.exec(version.trim())
    if (!m) return 'v1.1'
    return `v${m[1]}.${Number(m[2]) + 1}`
}

function today(): string {
    return new Date().toISOString().slice(0, 10)
}

/** Thêm công thức mới vào catalog (FRM-002 Save). */
export function upsertFormula(formula: Formula): void {
    const idx = formulas.value.findIndex(f => f.id === formula.id)
    const stored: Formula = JSON.parse(JSON.stringify(formula)) as Formula
    stored.updatedAt = today()
    if (idx === -1) {
        formulas.value.push(stored)
    } else {
        formulas.value[idx] = stored
    }
}

export function setFormulaStatus(id: string, status: FormulaStatus): void {
    const idx = formulas.value.findIndex(f => f.id === id)
    if (idx === -1) return
    formulas.value[idx] = {...formulas.value[idx], trangThai: status, updatedAt: today()}
}

/** Sơ đồ phụ thuộc của một công thức (SPEC FRM-001 UC-FRM-002). */
export function getDependencyGraph(formula: Formula): FormulaDependency[] {
    return formula.dependencies.map(d => ({...d}))
}

/**
 * Định dạng giá trị công thức theo đơn vị.
 *   PCT → phần trăm (0.1848 → "18,48%")
 *   X   → hệ số (0.4492 → "0,4492")
 * Giá trị luôn được lưu dạng thập phân gốc trong catalog.
 */
export function formatFormulaValue(
    value: number | null | undefined,
    donVi?: Formula['donVi'],
): string {
    if (value === null || value === undefined || Number.isNaN(value)) return '—'
    if (donVi === 'PCT') {
        return `${(value * 100).toFixed(2).replace('.', ',')}%`
    }
    return value.toLocaleString('vi-VN', {maximumFractionDigits: 4})
}
