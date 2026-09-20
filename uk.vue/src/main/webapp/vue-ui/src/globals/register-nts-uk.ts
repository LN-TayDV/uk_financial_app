/**
 * Bridge tÆ°Æ¡ng thÃ­ch window.nts.uk (giá»¯ global API base.web)
 * Khi khá»Ÿi Ä‘á»™ng Vue app: import { registerNtsUkGlobals } from 'nts.uk.vue.web'; registerNtsUkGlobals();
 */
import * as ukUtil from '../util';
import * as ukText from '../text';
import * as ukNumber from '../number';
import * as ukTime from '../time';
import * as ukValidation from '../vue/validation';
import * as ukErrors from '../vue/errors/error-service';
import {DATA_CLEAR_ERROR_STYLE, DATA_HAS_ERROR, DATA_SET_ERROR_STYLE} from '@/vue/errors/constants';
import {attachGlobalViewContext, getViewContext} from '@/view-context';
import {installNtsErrorShim} from '@/jquery-shims/nts-error-shim';
import {installNtsPopupShim} from '@/jquery-shims/nts-popup-shim';
import {assertNtsUkGlobalSurfaces, ntsUkModuleSurfaces} from './nts-uk-module-surfaces';
import {getControlName as resolveControlName} from '../resource/get-control-name';
import {createI18nResourceApi} from '../resource/i18n-resource';
import {getLegacyRequestApi, wireLegacyGlobals} from './wire-legacy-globals';
import {loadPrimitiveConstraints} from '../request/load-primitive-constraints';

export interface NtsUkGlobals {
    util: typeof ukUtil & Record<string, unknown>;
    text: typeof ukText;
    ntsNumber: typeof ukNumber;
    request: ReturnType<typeof getLegacyRequestApi> & {
        loadPrimitiveConstraints: typeof loadPrimitiveConstraints;
    };
    time: typeof ukTime;
    sessionStorage?: Record<string, unknown>;
    localStorage?: Record<string, unknown>;
    cookie?: Record<string, unknown>;
    deferred?: Record<string, unknown>;
    characteristics?: Record<string, unknown>;
    types?: Record<string, unknown>;
    KeyCodes?: Record<string, unknown>;
    ui: {
        validation: typeof ukValidation;
        errors: typeof ukErrors;
        DATA_HAS_ERROR: string;
        DATA_SET_ERROR_STYLE: string;
        DATA_CLEAR_ERROR_STYLE: string;
        [key: string]: unknown;
    };
    resource?: {
        getText: (id: string, params?: any[]) => string;
        getMessage: (id: string, params?: any[]) => string;
        getControlName: (name: string) => string;
        getTextOrMes?: (id: string, params?: any[]) => string;
    };
}

export function registerNtsUkGlobals(resourceApi?: NtsUkGlobals['resource']): void {
    assertNtsUkGlobalSurfaces(ntsUkModuleSurfaces);
    attachGlobalViewContext();

    // Sau khi náº¡p jQuery â€” jquery-request / base-web-archive / cookie / sessionStorage
    wireLegacyGlobals();
    const legacyRequest = getLegacyRequestApi();

    const w = window as any as Window & {
        nts?: { uk: Partial<NtsUkGlobals> };
        __viewContext?: ReturnType<typeof getViewContext>;
    };
    const wiredUk = w.nts?.uk ?? {};

    const uk: NtsUkGlobals = {
        util: {...ukUtil, ...(wiredUk.util as object | undefined)},
        text: ukText,
        ntsNumber: ukNumber,
        request: {...legacyRequest, loadPrimitiveConstraints},
        time: ukTime,
        sessionStorage: wiredUk.sessionStorage,
        localStorage: wiredUk.localStorage,
        cookie: wiredUk.cookie,
        deferred: wiredUk.deferred as NtsUkGlobals['deferred'],
        characteristics: wiredUk.characteristics as NtsUkGlobals['characteristics'],
        types: wiredUk.types as NtsUkGlobals['types'],
        KeyCodes: wiredUk.KeyCodes as NtsUkGlobals['KeyCodes'],
        ui: {
            ...(wiredUk.ui as object | undefined),
            validation: ukValidation,
            errors: ukErrors,
            DATA_HAS_ERROR,
            DATA_SET_ERROR_STYLE,
            DATA_CLEAR_ERROR_STYLE,
        },
        resource: resourceApi ?? {
            ...createI18nResourceApi(),
            getControlName: resolveControlName,
        },
    };

    w.nts = w.nts ?? {uk};
    w.nts.uk = {...wiredUk, ...uk};
    w.__viewContext = getViewContext() as any as typeof w.__viewContext;
    installNtsErrorShim();
    installNtsPopupShim();
}
