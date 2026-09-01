/**
 * fn-gov governance API — same ajax() cross-webapp pattern as finance-formula-api.ts /
 * econometrics-api.ts. Phase 0 connection fix (Backend↔Frontend Capability & Provenance Audit,
 * `gov/001/a` reference implementation): wires real InsightService.certify()/reopen()/listPeriods()
 * instead of the screen's prior local-state-only mock actions.
 */
import {ajax, type WebAppId} from 'nts.uk.vue.web';

const GOVERNANCE_WEB_APP: WebAppId = 'fn';

async function insightAjax<T>(path: string, body?: unknown): Promise<T> {
    return (await ajax(GOVERNANCE_WEB_APP, `ctx/func/insight/${path}`, body)) as T;
}

/**
 * `func.ws.governance` (the semantically "correct" module for this screen) has no `compat_router`
 * — it's only mounted at `/api/v1/governance`, never under `nts.uk.fn.web/webapi/`, which is the
 * prefix the shared `ajax()` helper is hardwired to (confirmed live: a direct call 404'd). Routing
 * everything through `func.ws.insight` instead — it has both mounts, and its `/certify`/`/reopen`
 * are thin wrappers over the exact same `InsightService.certify()/reopen()` governance's own
 * router calls, so this is a zero-behavior-change, zero-backend-risk substitution, not a different
 * capability. (`insightAjax` below now serves every call this file makes.)
 */

/** Chuyển lỗi ajax/fetch thành chuỗi hiển thị — cùng quy ước econometrics-api.ts. */
export function formatGovRequestError(e: unknown): string {
    if (e instanceof Error) return e.message;
    if (typeof e === 'string') return e;
    if (e && typeof e === 'object') {
        const o = e as Record<string, unknown>;
        const body = (o.responseJSON ?? o.body ?? o) as Record<string, unknown>;
        if (typeof body?.message === 'string' && body.message) return body.message;
        if (typeof o.message === 'string' && o.message) return o.message;
        const status = o.status != null ? String(o.status) : '';
        if (status) return `HTTP ${status}`;
    }
    return 'Lỗi không xác định khi gọi API chứng nhận kỳ.';
}

/**
 * Shape verified live against the real `POST ctx/func/insight/periods` response, not assumed:
 * `InsightService._toStatus()` returns `certStatus` already run through `_labelCert()` — i.e. the
 * Vietnamese display label itself ("Đã chốt"/"Nháp"/"Mở lại"), not the raw Python enum
 * ("CERTIFIED"/"DRAFT"/"REOPENED"). An earlier version of this type assumed the raw enum and
 * silently showed the wrong status badge while `certifiedBy`/`certifiedAt` (which don't go
 * through any relabeling) persisted and displayed correctly — caught by the Phase 0 live
 * before/after verification, not by unit tests (which mocked the assumed-wrong shape).
 */
export type RealPeriodStatus = {
    periodId: string;
    readiness: 'Trống' | 'Đủ' | 'Thiếu';
    certStatus: 'Nháp' | 'Đã chốt' | 'Mở lại';
    dupontReady: boolean;
    certifiedBy: string | null;
    certifiedAt: string | null;
};

export type CertifyResult = { succeeded: string[]; failed: { periodId: string; reason: string }[] };
export type ReopenResult = { ok: boolean };

/**
 * Exported as a single object, not separate named functions — `node:test`'s `mock.method()`
 * needs a real, configurable object property to patch; a namespace import (`import * as api`)
 * over named ESM exports does not reliably expose one once bundled to CJS for the test runner
 * (verified: `mock.method(nsImport, 'fn', ...)` throws `ERR_INVALID_ARG_VALUE` in that shape).
 * `gov001.a.vm.ts` calls through `governanceApi.fetchRealPeriods(...)` etc. for exactly this
 * reason — it is otherwise the same three functions as before, just grouped for testability.
 */
export const governanceApi = {
    /** Đọc trạng thái chứng nhận THẬT từ InsightService — nguồn duy nhất được coi là sự thật. */
    async fetchRealPeriods(): Promise<RealPeriodStatus[]> {
        return insightAjax('periods', {});
    },

    async postCertify(periodIds: string[], actor: string): Promise<CertifyResult> {
        return insightAjax('certify', {periodIds, actor});
    },

    async postReopen(periodId: string, actor: string, note: string): Promise<ReopenResult> {
        return insightAjax('reopen', {periodId, actor, note});
    },
};
