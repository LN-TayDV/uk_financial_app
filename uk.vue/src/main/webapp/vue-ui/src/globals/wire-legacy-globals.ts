/**
 * Tương thích base.web — nối jquery-request / base-web-archive / cookie / sessionStorage lên window
 */
/* eslint-disable @typescript-eslint/no-explicit-any */

import {
    bindLegacyRequestRuntimeGlobals,
    resolveLegacyCookie,
    resolveLegacyJQuery,
    resolveLegacyLodash,
    resolveLegacyUk,
    resolveLegacyViewContext,
} from '@/request/jquery-runtime';
import * as legacyRequest from '@/request/jquery-request';
import {wireLegacyUtilToWindow} from '@/util/base-web-archive';

let wired = false;

/** Dùng tham chiếu bare `request` / `deferred` bên trong legacy-request */
function attachLegacyRequestAliases(w: Record<string, any>): void {
    w.request = w.nts.uk.request;
    w.deferred = w.nts.uk.deferred;
}

/** Gọi 1 lần sau khi nạp jQuery — ngay trước initCommon → registerNtsUkGlobals */
export function wireLegacyGlobals(): void {
    if (wired) {
        return;
    }
    wired = true;

    const w = globalThis as typeof globalThis & Record<string, any>;

    bindLegacyRequestRuntimeGlobals();

    if (!w._?.takeRight) {
        w._ = resolveLegacyLodash();
    }
    if (!w.__viewContext) {
        w.__viewContext = resolveLegacyViewContext();
    }
    if (!w.cookie?.get) {
        w.cookie = resolveLegacyCookie();
    }
    if (!w.uk?.sessionStorage?.getItem) {
        w.uk = resolveLegacyUk();
    }
    // ajax legacy-request bắt buộc jQuery thật
    w.$ = resolveLegacyJQuery();
    w.jQuery = w.jQuery ?? w.$;

    // Thứ tự util → request (subSession / ajax tham chiếu nts.uk.util)
    wireLegacyUtilToWindow();

    w.nts = w.nts ?? {};
    w.nts.uk = w.nts.uk ?? {};

    const requestApi = legacyRequest as Record<string, unknown>;
    const ntsUk = w.nts.uk as Record<string, unknown>;
    ntsUk.request = {...(ntsUk.request as Record<string, unknown> | undefined), ...requestApi};
    w.uk.request = ntsUk.request;

    if (!ntsUk.sessionStorage) {
        ntsUk.sessionStorage = w.uk.sessionStorage;
    }
    if (!ntsUk.localStorage) {
        ntsUk.localStorage = w.uk.localStorage;
    }
    if (!ntsUk.cookie) {
        ntsUk.cookie = w.cookie;
    }

    attachLegacyRequestAliases(w);
}

export function getLegacyRequestApi(): typeof legacyRequest {
    wireLegacyGlobals();
    return legacyRequest;
}

/** Bề mặt global công khai (window.nts.uk — được registerNtsUkGlobals tham chiếu. Không được xóa) */
export const common_globals_wire_legacy_globals = {
    wireLegacyGlobals,
    getLegacyRequestApi,
} as const;
