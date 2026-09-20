/**
 * File API â€” triá»ƒn khai fetch (khÃ´ng phá»¥ thuá»™c jQuery.ajax / legacy-request)
 */
import {ajax, getCsrfToken} from './ajax';
import {buildWebApiUrl, location, WEB_APP_NAME} from './locator';

const LIVE_VIEW_PATH = '/webapi/shr/infra/file/storage/liveview/';
const LIVE_VIEW_IMAGE_PATH = '/webapi/shr/infra/file/storage/liveview/image/';

function resolveAppId(): keyof typeof WEB_APP_NAME {
    return location.isHcWeb() ? 'hc' : 'com';
}

/** URL live view */
export function liveViewUrl(fileId: string, entryName?: string): string {
    const locator = location.siteRoot
        .mergeRelativePath(`${WEB_APP_NAME[resolveAppId()]}/`)
        .mergeRelativePath(LIVE_VIEW_PATH);

    if (entryName === undefined) {
        return locator.mergeRelativePath(fileId).serialize();
    }
    return locator.mergeRelativePath(`${fileId}/`).mergeRelativePath(entryName).serialize();
}

export function liveView(fileId: string): string {
    return liveViewUrl(fileId);
}

export function liveViewImage(fileId: string): string {
    return location.siteRoot
        .mergeRelativePath(`${WEB_APP_NAME.com}/`)
        .mergeRelativePath(LIVE_VIEW_IMAGE_PATH)
        .mergeRelativePath(fileId)
        .serialize();
}

/** Upload file â€” POST FormData */
export async function uploadFile(data: FormData): Promise<unknown> {
    const appId = resolveAppId();
    const path = appId === 'hc'
        ? 'share/file/upload'
        : 'ntscommons/arc/filegate/upload';
    const url = buildWebApiUrl(path, appId);

    const subSessionId =
        (window as Window & { nts?: { uk?: { request?: { subSession?: { currentId?: string } } } } })
            .nts?.uk?.request?.subSession?.currentId ?? '';

    const res = await fetch(url, {
        method: 'POST',
        body: data,
        credentials: 'same-origin',
        headers: {
            'PG-Path': location.current.serialize(),
            'X-CSRF-TOKEN': getCsrfToken(),
            'X-SubSessionId': subSessionId,
        },
    });

    if (!res.ok) {
        throw {status: res.status, statusText: res.statusText};
    }
    const ct = res.headers.get('content-type') ?? '';
    if (ct.includes('json')) {
        return res.json();
    }
    return res.text();
}

export function removeFile(fileId: string) {
    return ajax('com', `/shr/infra/file/storage/delete/${fileId}`);
}

export function isFileExist(fileId: string) {
    return ajax('com', `/shr/infra/file/storage/isexist/${fileId}`);
}

/** Bá» máº·t global cÃ´ng khai */
export const common_request_file_api = {
    liveView,
    liveViewImage,
    liveViewUrl,
    uploadFile,
    removeFile,
    isFileExist,
} as const;
