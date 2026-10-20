/**
 * sysApi — Adapter duy nhất cho nhóm SYS.
 *
 * Mọi màn SYS-101…106 đọc/ghi qua đây, không tự chế fixture riêng.
 *
 * Chế độ:
 *   - `mock` (mặc định): trả về bản sao contract backend từ `sysFixtures.ts`.
 *     ⚠ MOCK — không phải dữ liệu production.
 *   - `live`: gọi `GET/PUT /api/v1/sys/*` (prefix do `uk.core/config/api.py` mount).
 *
 * Bật live (chạy backend + set trước khi mount app):
 *   ;(globalThis as any).__FINORA_SYS_API_MODE__ = 'live'
 *
 * Bằng chứng contract: `.claude/screens/SYS/SYS_DOMAIN_RESET.md` §4, §7.
 *
 * ⚠ Sai lệch mock ↔ backend đã biết (DOMAIN_GAP-01):
 *   Backend `putFixtureData()` **thay thế toàn bộ** `data` bằng payload nên làm mất envelope
 *   (`sourceClass`, `links`, …). Mock ở đây **merge** payload lên seed để UI không mất envelope.
 *   Đây là khác biệt có chủ đích, không phải hành vi backend.
 */

import {
    MOCK_COA_DEFAULTS,
    MOCK_ENTERPRISE_PROFILE,
    MOCK_LOCALE,
    MOCK_PERIOD,
    MOCK_RBAC,
    MOCK_TAX_PARAMS,
    type CoaDefaultsResponse,
    type EnterpriseProfileResponse,
    type LocaleResponse,
    type PeriodResponse,
    type RbacResponse,
    type TaxParamsResponse,
} from '@/services/sysFixtures'

export type SysApiMode = 'mock' | 'live'

export const SYS_API_BASE = '/api/v1/sys'
export const SYS_API_SOURCE = 'uk.fn/fn.ctx/func/ws/syssettings/syssettings_web_service.py'

function resolveMode(): SysApiMode {
    const g = globalThis as {__FINORA_SYS_API_MODE__?: SysApiMode}
    return g.__FINORA_SYS_API_MODE__ === 'live' ? 'live' : 'mock'
}

export function sysApiMode(): SysApiMode {
    return resolveMode()
}

export function isSysApiMock(): boolean {
    return resolveMode() === 'mock'
}

function clone<T>(value: T): T {
    return JSON.parse(JSON.stringify(value)) as T
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/** Merge payload lên seed (mock-only, giữ envelope). */
function mergePayload(seed: unknown, payload: unknown): unknown {
    if (!isPlainObject(seed) || !isPlainObject(payload)) return clone(payload)
    const result: Record<string, unknown> = {...seed}
    for (const [key, value] of Object.entries(payload)) {
        result[key] = isPlainObject(value) && isPlainObject(seed[key])
            ? mergePayload(seed[key], value)
            : clone(value)
    }
    return result
}

/** Bảng mapping endpoint → fixture, dùng làm seed cho cả GET và PUT (mock). */
const MOCK_ROUTES: Record<string, unknown> = {
    enterprise: MOCK_ENTERPRISE_PROFILE,
    tax: MOCK_TAX_PARAMS,
    'coa-defaults': MOCK_COA_DEFAULTS,
    rbac: MOCK_RBAC,
    period: MOCK_PERIOD,
    locale: MOCK_LOCALE,
}

/** Overlay in-memory — mô phỏng `putFixtureData` của backend (không ghi đĩa). */
const overlay = new Map<string, unknown>()

async function request<T>(path: string, init?: RequestInit): Promise<T> {
    const method = (init?.method ?? 'GET').toUpperCase()

    if (resolveMode() === 'mock') {
        // Mô phỏng latency mạng để state machine LOADING/SAVING có ý nghĩa.
        await new Promise(resolve => setTimeout(resolve, 150))
        const seed = MOCK_ROUTES[path]
        if (seed === undefined) {
            throw new Error(`[sysApi] MOCK: không có route "${path}"`)
        }
        if (method === 'GET') {
            return clone((overlay.get(path) ?? seed)) as T
        }
        const body = init?.body ? JSON.parse(String(init.body)) : {}
        const merged = mergePayload(seed, body)
        overlay.set(path, merged)
        return clone(merged) as T
    }

    const res = await fetch(`${SYS_API_BASE}/${path}`, {
        headers: {'Content-Type': 'application/json'},
        ...init,
    })
    if (!res.ok) {
        throw new Error(`[sysApi] ${res.status} ${res.statusText} — ${path}`)
    }
    return (await res.json()) as T
}

// ============ C1 — Company profile (SYS-101) ============

export function getEnterpriseProfile(): Promise<EnterpriseProfileResponse> {
    return request<EnterpriseProfileResponse>('enterprise')
}

export function updateEnterpriseProfile(
    payload: EnterpriseProfileResponse['enterprise'],
): Promise<EnterpriseProfileResponse> {
    return request<EnterpriseProfileResponse>('enterprise', {
        method: 'PUT',
        body: JSON.stringify({enterprise: payload}),
    })
}

// ============ C2 — Model tax params (SYS-102) ============

export function getTaxParams(): Promise<TaxParamsResponse> {
    return request<TaxParamsResponse>('tax')
}

export function updateTaxParams(payload: {
    citLadder: TaxParamsResponse['citLadder']
    vatReference: TaxParamsResponse['vatReference']
}): Promise<TaxParamsResponse> {
    return request<TaxParamsResponse>('tax', {
        method: 'PUT',
        body: JSON.stringify(payload),
    })
}

// ============ C3 — Permission matrix (SYS-104) ============

export function getRbacMatrix(): Promise<RbacResponse> {
    return request<RbacResponse>('rbac')
}

export function updateRbacMatrix(matrix: RbacResponse['matrix']): Promise<RbacResponse> {
    return request<RbacResponse>('rbac', {
        method: 'PUT',
        body: JSON.stringify({matrix}),
    })
}

// ============ C4 — Current period (SYS-105) ============

export function getCurrentPeriod(): Promise<PeriodResponse> {
    return request<PeriodResponse>('period')
}

export function updateCurrentPeriod(payload: {
    periodId: string
    periodLabel: string
}): Promise<PeriodResponse> {
    return request<PeriodResponse>('period', {
        method: 'PUT',
        body: JSON.stringify(payload),
    })
}

// ============ C5 — Display policy (SYS-106) ============

export function getDisplayPolicy(): Promise<LocaleResponse> {
    return request<LocaleResponse>('locale')
}

export function updateDisplayPolicy(payload: {
    locale: string
    language: string
    dateFormat: string
    numberFormat: string
    currencySymbol: string
    currencyCode: string
}): Promise<LocaleResponse> {
    return request<LocaleResponse>('locale', {
        method: 'PUT',
        body: JSON.stringify(payload),
    })
}

// ============ C6 — Liquidity default (SYS-103) ============

export function getCoaDefaults(): Promise<CoaDefaultsResponse> {
    return request<CoaDefaultsResponse>('coa-defaults')
}

export function updateCoaDefaults(payload: {
    defaultCf01AccountId: string
}): Promise<CoaDefaultsResponse> {
    return request<CoaDefaultsResponse>('coa-defaults', {
        method: 'PUT',
        body: JSON.stringify(payload),
    })
}

/** Chỉ dùng trong test — xoá overlay để mỗi test bắt đầu từ trạng thái fixture gốc. */
export function resetSysApiOverlay(): void {
    overlay.clear()
}
