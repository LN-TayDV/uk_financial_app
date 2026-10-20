/**
 * formula/variables.ts — FRM SystemVariable catalog (Aggregate Root: SystemVariable).
 *
 * DOMAIN TRACE
 *   .claude/screens/FRM/101/a/entity/design.md → Entity: SystemVariable (Aggregate Root)
 *   .claude/screens/FRM/101/a/domain/design.md → Bounded Context: Formula Library (Variable Mgmt)
 *
 * FRM-101 owns this catalog; FRM-002 consumes it for the variable library
 * panel and for expression validation; FRM-102 consumes it to resolve the
 * input values of a test case.
 *
 * INVARIANTS (entity/design.md)
 *   SYSTEM      → không đổi maBienSo / loaiBienSo / nguonDuLieu
 *   CALCULATED  → chỉ đổi congThucNguon
 *   USER        → sửa toàn bộ
 */

import {computed, ref} from 'vue'

export type LoaiBienSo = 'SYSTEM' | 'CALCULATED' | 'USER'
export type NguonDuLieu = 'BCTC' | 'NH' | 'AR' | 'AP' | 'VAY' | 'WACC_PARAMS' | 'COVENANT' | 'MANUAL'
export type DonVi = 'VND' | 'LAN' | 'PCT' | 'DAY'

export interface SystemVariable {
    id: string
    maBienSo: string
    tenBienSo: string
    loaiBienSo: LoaiBienSo
    nguonDuLieu: NguonDuLieu
    donVi: DonVi
    /** Biểu thức nguồn (chỉ dùng khi loaiBienSo = CALCULATED). */
    congThucNguon?: string
    moTa?: string
    /** Mã chỉ tiêu BCTC (Thông tư 133/2016) khi nguonDuLieu = BCTC. */
    maChiTieuBCTC?: string
    /** Trường bị khóa theo loaiBienSo (computed, không lưu trữ). */
    readOnlyFields: string[]
}

/**
 * Trường bị khoá theo loại biến (entity/design.md — Invariant):
 *   SYSTEM     → không đổi maBienSo / loaiBienSo / nguonDuLieu
 *   CALCULATED → chỉ đổi congThucNguon
 *   USER       → sửa tự do (trừ maBienSo là primary key)
 */
function readonlyFields(loai: LoaiBienSo): string[] {
    if (loai === 'SYSTEM') return ['maBienSo', 'loaiBienSo', 'nguonDuLieu']
    if (loai === 'CALCULATED') {
        return [
            'maBienSo',
            'tenBienSo',
            'loaiBienSo',
            'nguonDuLieu',
            'donVi',
            'maChiTieuBCTC',
            'moTa',
        ]
    }
    return ['maBienSo']
}

/**
 * Seed catalog.
 * `maChiTieuBCTC` được đối chiếu với bảng mã chỉ tiêu BCTC trong
 * .claude/knowledge/references/legal/133_2016_tt-btc_1_284997.pdf
 * (Thông tư 133/2016/TT-BTC).
 */
const SEED_VARIABLES: SystemVariable[] = [
    {
        id: '1',
        maBienSo: 'NetIncome',
        tenBienSo: 'Lợi nhuận sau thuế',
        loaiBienSo: 'SYSTEM',
        nguonDuLieu: 'BCTC',
        donVi: 'VND',
        maChiTieuBCTC: '52',
        moTa: 'Lợi nhuận sau thuế thu nhập doanh nghiệp (BCTC B02-KQKD, mã 52).',
        readOnlyFields: readonlyFields('SYSTEM'),
    },
    {
        id: '2',
        maBienSo: 'Revenue',
        tenBienSo: 'Doanh thu thuần',
        loaiBienSo: 'SYSTEM',
        nguonDuLieu: 'BCTC',
        donVi: 'VND',
        maChiTieuBCTC: '01',
        moTa: 'Doanh thu thuần từ hoạt động sản xuất kinh doanh (BCTC B02-KQKD, mã 01).',
        readOnlyFields: readonlyFields('SYSTEM'),
    },
    {
        id: '3',
        maBienSo: 'COGS',
        tenBienSo: 'Giá vốn hàng bán',
        loaiBienSo: 'SYSTEM',
        nguonDuLieu: 'BCTC',
        donVi: 'VND',
        maChiTieuBCTC: '02',
        moTa: 'Giá vốn hàng bán và dịch vụ (BCTC B02-KQKD, mã 02).',
        readOnlyFields: readonlyFields('SYSTEM'),
    },
    {
        id: '4',
        maBienSo: 'ShareholdersEquity',
        tenBienSo: 'Vốn chủ sở hữu',
        loaiBienSo: 'SYSTEM',
        nguonDuLieu: 'BCTC',
        donVi: 'VND',
        maChiTieuBCTC: '411',
        moTa: 'Tổng cộng vốn chủ sở hữu (BCTC B01-CDKT, mã 411).',
        readOnlyFields: readonlyFields('SYSTEM'),
    },
    {
        id: '5',
        maBienSo: 'TotalAssets',
        tenBienSo: 'Tổng tài sản',
        loaiBienSo: 'SYSTEM',
        nguonDuLieu: 'BCTC',
        donVi: 'VND',
        maChiTieuBCTC: '270',
        moTa: 'Tổng cộng tài sản (BCTC B01-CDKT, mã 270).',
        readOnlyFields: readonlyFields('SYSTEM'),
    },
    {
        id: '6',
        maBienSo: 'CurrentAssets',
        tenBienSo: 'Tài sản ngắn hạn',
        loaiBienSo: 'SYSTEM',
        nguonDuLieu: 'BCTC',
        donVi: 'VND',
        maChiTieuBCTC: '100',
        moTa: 'Tổng cộng tài sản ngắn hạn (BCTC B01-CDKT, mã 100).',
        readOnlyFields: readonlyFields('SYSTEM'),
    },
    {
        id: '7',
        maBienSo: 'CurrentLiabilities',
        tenBienSo: 'Nợ ngắn hạn',
        loaiBienSo: 'SYSTEM',
        nguonDuLieu: 'BCTC',
        donVi: 'VND',
        maChiTieuBCTC: '300',
        moTa: 'Tổng cộng nợ ngắn hạn (BCTC B01-CDKT, mã 300).',
        readOnlyFields: readonlyFields('SYSTEM'),
    },
    {
        id: '8',
        maBienSo: 'TotalDebt',
        tenBienSo: 'Tổng nợ vay',
        loaiBienSo: 'SYSTEM',
        nguonDuLieu: 'VAY',
        donVi: 'VND',
        moTa: 'Tổng nợ vay (nguồn hệ thống VAY).',
        readOnlyFields: readonlyFields('SYSTEM'),
    },
    {
        id: '9',
        maBienSo: 'TotalEquity',
        tenBienSo: 'Tổng vốn chủ sở hữu',
        loaiBienSo: 'SYSTEM',
        nguonDuLieu: 'BCTC',
        donVi: 'VND',
        maChiTieuBCTC: '411',
        moTa: 'Tổng cộng vốn chủ sở hữu (BCTC B01-CDKT, mã 411).',
        readOnlyFields: readonlyFields('SYSTEM'),
    },
    {
        id: '10',
        maBienSo: 'EBITDA',
        tenBienSo: 'EBITDA',
        loaiBienSo: 'CALCULATED',
        nguonDuLieu: 'BCTC',
        donVi: 'VND',
        congThucNguon: 'EBIT + DepreciationAmortization',
        moTa: 'EBIT + Khấu hao & phân bổ (FINANCIAL_CONCEPT_CATALOG §36 — VERIFIED).',
        readOnlyFields: readonlyFields('CALCULATED'),
    },
    {
        id: '11',
        maBienSo: 'CostOfEquity',
        tenBienSo: 'Chi phí vốn cổ phần (Ke)',
        loaiBienSo: 'SYSTEM',
        nguonDuLieu: 'WACC_PARAMS',
        donVi: 'PCT',
        moTa: 'Ke = Rf + β_L × ERP (EXTRACTION_MATRIX wacccalc — VERIFIED).',
        readOnlyFields: readonlyFields('SYSTEM'),
    },
    {
        id: '12',
        maBienSo: 'CostOfDebt',
        tenBienSo: 'Chi phí vốn vay (Kd)',
        loaiBienSo: 'SYSTEM',
        nguonDuLieu: 'WACC_PARAMS',
        donVi: 'PCT',
        moTa: 'Kd = Rf + Default Spread theo rating (EXTRACTION_MATRIX wacccalc — VERIFIED).',
        readOnlyFields: readonlyFields('SYSTEM'),
    },
    {
        id: '13',
        maBienSo: 'TaxRate',
        tenBienSo: 'Thuế suất thuế TNDN',
        loaiBienSo: 'USER',
        nguonDuLieu: 'MANUAL',
        donVi: 'PCT',
        moTa: 'Thuế suất thuế TNDN áp dụng (nhập tay hoặc lấy từ bộ phận Thuế).',
        readOnlyFields: readonlyFields('USER'),
    },
    {
        id: '14',
        maBienSo: 'w_e',
        tenBienSo: 'Trọng số vốn cổ phần',
        loaiBienSo: 'USER',
        nguonDuLieu: 'MANUAL',
        donVi: 'PCT',
        moTa: 'Tỷ trọng vốn cổ phần trong tổng vốn đầu tư (w_e trong WACC).',
        readOnlyFields: readonlyFields('USER'),
    },
    {
        id: '15',
        maBienSo: 'w_d',
        tenBienSo: 'Trọng số nợ vay',
        loaiBienSo: 'USER',
        nguonDuLieu: 'MANUAL',
        donVi: 'PCT',
        moTa: 'Tỷ trọng nợ vay trong tổng vốn đầu tư (w_d trong WACC).',
        readOnlyFields: readonlyFields('USER'),
    },
]

export const systemVariables = ref<SystemVariable[]>(
    SEED_VARIABLES.map(v => ({...v, readOnlyFields: [...v.readOnlyFields]})),
)

export const variableCatalog = computed(() => systemVariables.value)

export function getVariableByCode(code: string | null | undefined): SystemVariable | null {
    if (!code) return null
    return systemVariables.value.find(v => v.maBienSo === code) ?? null
}

export function isKnownVariable(code: string): boolean {
    return getVariableByCode(code) !== null
}

/** Tạo biến mới (UC-FRM-005). SYSTEM/CALCULATED giữ nguyên invariant. */
export function createVariable(input: {
    maBienSo: string
    tenBienSo: string
    loaiBienSo: LoaiBienSo
    nguonDuLieu: NguonDuLieu
    donVi: DonVi
    congThucNguon?: string
    maChiTieuBCTC?: string
    moTa?: string
}): {ok: boolean; error?: string} {
    const code = input.maBienSo?.trim()
    if (!code) return {ok: false, error: 'maBienSo is required'}
    if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(code)) {
        return {ok: false, error: 'maBienSo must be a valid identifier'}
    }
    if (isKnownVariable(code)) return {ok: false, error: `duplicate maBienSo: ${code}`}
    const id = String(systemVariables.value.length + 1)
    systemVariables.value.push({
        id,
        maBienSo: code,
        tenBienSo: input.tenBienSo?.trim() || code,
        loaiBienSo: input.loaiBienSo,
        nguonDuLieu: input.nguonDuLieu,
        donVi: input.donVi,
        congThucNguon: input.loaiBienSo === 'CALCULATED' ? input.congThucNguon : undefined,
        maChiTieuBCTC: input.maChiTieuBCTC,
        moTa: input.moTa,
        readOnlyFields: readonlyFields(input.loaiBienSo),
    })
    return {ok: true}
}

/**
 * Sửa biến theo invariant của entity (entity/design.md):
 *   SYSTEM → chỉ cho đổi tenBienSo / donVi / moTa
 *   CALCULATED → chỉ cho đổi congThucNguon
 *   USER → đổi tự do (trừ maBienSo)
 */
export function updateVariable(
    code: string,
    patch: Partial<Pick<SystemVariable, 'tenBienSo' | 'donVi' | 'moTa' | 'congThucNguon' | 'maChiTieuBCTC' | 'nguonDuLieu' | 'loaiBienSo'>>,
): {ok: boolean; error?: string} {
    const idx = systemVariables.value.findIndex(v => v.maBienSo === code)
    if (idx === -1) return {ok: false, error: `unknown variable: ${code}`}
    const current = systemVariables.value[idx]
    const locked = new Set(current.readOnlyFields)
    const applied: Record<string, unknown> = {}
    for (const key of Object.keys(patch) as Array<keyof typeof patch>) {
        const value = patch[key]
        // undefined = "không đổi" (form không gửi field) — không được xoá dữ liệu đang có.
        if (value === undefined) continue
        if (locked.has(key as string)) {
            return {ok: false, error: `field is read-only for ${current.loaiBienSo} variable: ${key}`}
        }
        applied[key as string] = value
    }
    systemVariables.value[idx] = {...current, ...applied, readOnlyFields: [...current.readOnlyFields]}
    return {ok: true}
}

export function deleteVariable(code: string): {ok: boolean; error?: string} {
    const idx = systemVariables.value.findIndex(v => v.maBienSo === code)
    if (idx === -1) return {ok: false, error: `unknown variable: ${code}`}
    if (systemVariables.value[idx].loaiBienSo === 'SYSTEM') {
        return {ok: false, error: 'SYSTEM variable cannot be deleted'}
    }
    systemVariables.value.splice(idx, 1)
    return {ok: true}
}
