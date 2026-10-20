/**
 * sysFixtures — Bản sao **nguyên văn** contract của backend cho nhóm SYS.
 *
 * ⚠ MOCK — không phải dữ liệu production.
 *
 * Nguồn: `uk.core/fixtures/api_registry/sys-*.json`
 *   - sys-enterprise-profile.json
 *   - sys-tax-params.json
 *   - sys-coa-defaults.json
 *   - sys-rbac.json
 *   - sys-period.json
 *   - sys-locale.json
 *
 * Backend đọc/ghi đúng các file này qua `uk.core/application/web/fixtures.py`
 * (GET → đọc JSON; PUT → ghi overlay in-memory, KHÔNG ghi đĩa).
 * Vì vậy shape ở đây là **contract thật của API** — mọi màn SYS phải parse theo shape này,
 * không được tự chế DTO khác (xem `.claude/screens/SYS/SYS_DOMAIN_RESET.md` §4).
 *
 * Quy tắc: chỉ sửa file này khi backend fixture đổi. Không nhân bản fixture vào từng màn.
 */

export const SYS_FIXTURE_SOURCE = 'uk.core/fixtures/api_registry/sys-*.json' as const

// ============ SYS-101 — Company profile (C1) ============

export interface EnterpriseProfile {
    name: string
    taxId: string
    address: string
    industryCode: string
    industryLabel: string
    entityType: string
    bctcCircular: string
    fiscalYearStartMonth: number
}

export interface EnterpriseProfileResponse {
    sourceClass: string
    source: string
    how: string
    enterprise: EnterpriseProfile
    quality: string
    links: {feedsDecision: string[]; setting: string[]}
}

export const MOCK_ENTERPRISE_PROFILE: EnterpriseProfileResponse = {
    sourceClass: 'C',
    source: 'Enterprise registry · TT99 BCTC statutory mode',
    how: 'GET profile + circular mapping (TT99/TT200/TT133)',
    enterprise: {
        name: 'Công ty TNHH Demo ABC',
        taxId: '0123456789',
        address: '123 Nguyễn Huệ, Q.1, TP.HCM',
        industryCode: '6201',
        industryLabel: 'Lập trình máy vi tính',
        entityType: 'SME',
        bctcCircular: 'TT99',
        fiscalYearStartMonth: 1,
    },
    quality: 'draft-ok',
    links: {
        feedsDecision: ['HOME-00', 'MAIN-DATA-01', 'MAIN-DATA-02', 'MAIN-CFO-01', 'MAIN-CF-01', 'MAIN-APAR-01'],
        setting: ['SET-SYS-01'],
    },
}

// ============ SYS-102 — Model tax params (C2) ============

export interface CitLadderEntry {
    year: number
    citPct: number
    sourceClass: string
    current?: boolean
}

export interface VatReference {
    method: string
    filingPeriod: string
    note: string
}

export interface TaxParamsResponse {
    sourceClass: string
    source: string
    how: string
    policyBaseline: {sourceClass: string; source: string; defaultCitPct: number}
    citLadder: CitLadderEntry[]
    vatReference: VatReference
    links: {feedsDecision: string[]; setting: string[]}
}

export const MOCK_TAX_PARAMS: TaxParamsResponse = {
    sourceClass: 'A',
    source: 'Luật TNDN · NĐ 217/2020 · GTGT reference',
    how: 'Desk ladder by fiscal year + optional incentive schedule',
    policyBaseline: {
        sourceClass: 'D',
        source: 'Tax desk · WACC Tc input',
        defaultCitPct: 20,
    },
    citLadder: [
        {year: 2024, citPct: 20, sourceClass: 'A'},
        {year: 2025, citPct: 20, sourceClass: 'A'},
        {year: 2026, citPct: 20, sourceClass: 'A', current: true},
        {year: 2027, citPct: 20, sourceClass: 'A'},
        {year: 2028, citPct: 20, sourceClass: 'A'},
    ],
    vatReference: {
        method: 'deduction',
        filingPeriod: 'Q',
        note: 'Reference only — not in WACC formula',
    },
    links: {
        feedsDecision: ['SET-CFO-01', 'MAIN-CFO-01', 'MAIN-CFO-03'],
        setting: ['SET-SYS-02'],
    },
}

// ============ SYS-103 — Liquidity default (C6) ============

export interface CashAccount {
    accountId: string
    bank: string
    glCode: string
    currency: string
    isDefault: boolean
}

export interface CoaDefaultsResponse {
    sourceClass: string
    source: string
    how: string
    defaultCf01AccountId: string
    cashAccounts: CashAccount[]
    coaTemplate: string
    links: {feedsDecision: string[]; setting: string[]}
}

export const MOCK_COA_DEFAULTS: CoaDefaultsResponse = {
    sourceClass: 'C',
    source: 'Chart of accounts template · cash rollup defaults',
    how: 'GET default bank GL map → SET-CF-01 bank link list',
    defaultCf01AccountId: 'VCB-0123456789',
    cashAccounts: [
        {accountId: 'VCB-0123456789', bank: 'VCB', glCode: '1121', currency: 'VND', isDefault: true},
        {accountId: 'TCB-9876543210', bank: 'TCB', glCode: '1121', currency: 'VND', isDefault: false},
    ],
    coaTemplate: 'VN-TT99-SME',
    links: {
        feedsDecision: ['SET-CF-01', 'MAIN-CF-01'],
        setting: ['SET-SYS-03'],
    },
}

// ============ SYS-104 — Permission matrix (C3) ============

export type RbacLevel = 'none' | 'view' | 'config' | 'partial' | 'partial-cfo'

export interface RbacRow {
    screen: string
    KTT: RbacLevel
    CFO: RbacLevel
    GD: RbacLevel
    QTV: RbacLevel
}

export interface RbacResponse {
    sourceClass: string
    source: string
    how: string
    roles: string[]
    matrix: RbacRow[]
    links: {feedsDecision: string[]; setting: string[]}
}

export const MOCK_RBAC: RbacResponse = {
    sourceClass: 'D',
    source: 'Policy ops · role × screen visibility',
    how: 'GET matrix · QTV column locked Config',
    roles: ['KTT', 'CFO', 'GD', 'QTV'],
    matrix: [
        {screen: 'HOME', KTT: 'view', CFO: 'view', GD: 'view', QTV: 'config'},
        {screen: 'CFO-*', KTT: 'view', CFO: 'config', GD: 'view', QTV: 'config'},
        {screen: 'FORM', KTT: 'view', CFO: 'config', GD: 'none', QTV: 'config'},
        {screen: 'CF', KTT: 'view', CFO: 'config', GD: 'view', QTV: 'config'},
        {screen: 'APAR', KTT: 'view', CFO: 'config', GD: 'view', QTV: 'config'},
        {screen: 'DATA', KTT: 'config', CFO: 'view', GD: 'none', QTV: 'config'},
        {screen: 'SET-*', KTT: 'partial', CFO: 'partial-cfo', GD: 'none', QTV: 'config'},
    ],
    links: {
        feedsDecision: ['HOME-00'],
        setting: ['SET-SYS-04'],
    },
}

// ============ SYS-105 — Current period (C4) ============

export interface PeriodResponse {
    sourceClass: string
    source: string
    how: string
    periodId: string
    periodLabel: string
    asOf: string
    grain: string
    compareSpan: string
    dataStatus: string
    availablePeriods: string[]
    links: {feedsDecision: string[]; setting: string[]}
}

export const MOCK_PERIOD: PeriodResponse = {
    sourceClass: 'C',
    source: 'Fiscal calendar · analysis period spine',
    how: 'GET periodId + asOf + grain + compare span',
    periodId: '2026-Q2',
    periodLabel: 'Quý II/2026',
    asOf: '2026-06-30',
    grain: 'Q',
    compareSpan: 'qoq',
    dataStatus: 'has_bctc',
    availablePeriods: ['2026-Q1', '2026-Q2', '2026-Q3', '2026-06'],
    links: {
        feedsDecision: ['HOME-00', 'MAIN-CF-01', 'MAIN-APAR-01', 'MAIN-CFO-01', 'MAIN-DATA-02'],
        setting: ['SET-SYS-05'],
    },
}

// ============ SYS-106 — Display policy (C5) ============

export interface LocaleResponse {
    sourceClass: string
    source: string
    how: string
    locale: string
    language: string
    dateFormat: string
    numberFormat: string
    currencySymbol: string
    currencyCode: string
    links: {feedsDecision: string[]; setting: string[]}
}

export const MOCK_LOCALE: LocaleResponse = {
    sourceClass: 'D',
    source: 'Display policy desk · VN formatting',
    how: 'GET locale + number/date/currency format',
    locale: 'vi-VN',
    language: 'Tiếng Việt',
    dateFormat: 'dd/MM/yyyy',
    numberFormat: '#.###',
    currencySymbol: '₫',
    currencyCode: 'VND',
    links: {
        feedsDecision: ['HOME-00', 'MAIN-GOV-01'],
        setting: ['SET-SYS-07'],
    },
}
