/**
 * ImageEditorHelper ? t??ng ???ng base.web imageeditor-ko.ext
 */
import {trunc} from '@/number';
import {ajax} from '@/request/ajax';
import {isNullOrEmpty, isNullOrUndefined} from '@/util/object';
import type {SrcChangeQuery} from './types';

const DEFAULT_EXTENSIONS = ['.png', '.PNG', '.jpg', '.JPG', '.JPEG', '.jpeg'];

function promiseFromJq<T = any>(p: any): Promise<T> {
    return new Promise((resolve, reject) => {
        const jqP = p as { done?: (fn: (v: T) => void) => { fail?: (fn: (e: any) => void) => void } };
        if (jqP?.done) {
            jqP.done((v) => resolve(v)).fail?.((e) => reject(e));
            return;
        }
        Promise.resolve(p as T).then(resolve, reject);
    });
}

export class ImageEditorHelper {
    readonly extensions: string[];
    readonly msgIdForUnknownFile: string;
    readonly maxSize?: number;
    data: SrcChangeQuery | undefined;

    constructor(
        extensions?: string[],
        msgIdForUnknownFile = 'Msg_77',
        query?: SrcChangeQuery,
        maxSize?: number,
    ) {
        this.msgIdForUnknownFile = msgIdForUnknownFile;
        this.maxSize = maxSize;
        this.data = query;
        if (!isNullOrEmpty(extensions)) {
            this.extensions = [];
            for (const ex of extensions!) {
                this.extensions.push(ex.toLowerCase(), ex.toUpperCase());
            }
        } else {
            this.extensions = [...DEFAULT_EXTENSIONS];
        }
    }

    toStringExtension(): string {
        return this.extensions.join(', ');
    }

    getMsgIdForUnknownFile(): string {
        return this.msgIdForUnknownFile;
    }

    getFirstFile(files: FileList | File[]): File | undefined {
        const list = Array.from(files);
        return list.find((file) =>
            this.extensions.some((ie) => {
                const isType = file.type === ie.replace('.', '');
                const isType2 = file.name.substring(file.name.lastIndexOf('.')) === ie;
                return isType || isType2;
            }),
        );
    }

    getFileSize(originalSize: number): string {
        const units = ['BYTE', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];
        let i = 0;
        let result = originalSize;
        while (result > 5 * 1024) {
            result /= 1024;
            i++;
        }
        const idx = i < units.length ? i : units.length - 1;
        return `${trunc(result)}${units[idx]}`;
    }

    getUrl(query?: SrcChangeQuery): string {
        if (!isNullOrUndefined(query)) {
            this.data = query;
        }
        if (!this.data) return '';
        if (!this.isOutSiteUrl(this.data.url)) {
            return this.data.url;
        }
        return `http://cors-anywhere.herokuapp.com/${this.data.url}`;
    }

    async getFileNameFromUrl(): Promise<string> {
        if (!this.data) return '';
        const urlElements = this.data.url.split('/');
        const fileName = urlElements[urlElements.length - 1];
        if (this.data.isOutSiteUrl) {
            return fileName;
        }
        const res = await promiseFromJq<{ originalName?: string }>(
            ajax(`/shr/infra/file/storage/infor/${fileName}`),
        );
        return res.originalName ?? fileName;
    }

    private isOutSiteUrl(url: string): boolean {
        const siteRoot = (window as Window & {
            nts?: { uk?: { request?: { location?: { siteRoot?: { rawUrl?: string } } } } }
        })
            .nts?.uk?.request?.location?.siteRoot?.rawUrl;
        if (!siteRoot) return url.startsWith('http');
        return url.indexOf(siteRoot) < 0;
    }
}

/** B? m?t global cong khai */
export const common_ui_image_editor_helper = {
    ImageEditorHelper,
} as const;

/** B? m?t global cong khai (window.nts.uk ? ???c registerNtsUkGlobals tham chi?u. Khong ???c xoa) */
export const common_ui_image_editor_image_editor_helper = {
    ImageEditorHelper,
} as const;
