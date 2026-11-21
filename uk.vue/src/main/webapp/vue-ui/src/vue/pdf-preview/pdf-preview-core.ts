/**
 * Logic chung PDF preview ? t??ng ???ng base.web pdf-preview-jquery-ext
 */
/* eslint-disable @typescript-eslint/no-explicit-any */

import {ajax} from '@/request/ajax';
import {liveView} from '@/request/file-api';
import {randomId} from '../../util/browser';
import {loadScriptOnce} from '../load-script';
import {staticUrl, VUE_WEB_STATIC} from '../static-path';

export interface PdfPreviewInputFile {
    name?: string;
    url?: string;
}

export type PdfPreviewFileSource = string | File | Blob | PdfPreviewInputFile;

export interface PdfPreviewFileItem {
    fileName: string;
    file: PdfPreviewFileSource;
    fileId: string;
}

export interface PdfPreviewLoadError {
    fileId: string;
    reason: string;
    raw?: any;
}

export interface PdfPreviewOptions {
    fileIds?: string[];
    files?: PdfPreviewFileSource[];
    height?: number;
    width?: number;
}

interface PdfJsLib {
    GlobalWorkerOptions?: { workerSrc: string };
    getDocument: (src: any) => { promise: Promise<PdfDocument> };
}

interface PdfDocument {
    numPages: number;
    getPage: (num: number) => Promise<PdfPage>;
}

interface PdfPage {
    getViewport: (opts: { scale: number }) => { width: number; height: number };
    render: (ctx: { canvasContext: CanvasRenderingContext2D | null; viewport: any }) => {
        promise: Promise<void>;
    };
}

let pdfJsPromise: Promise<PdfJsLib> | null = null;

function uiBlock(action: 'grayout' | 'clear'): void {
    const block = (window as any).nts?.uk?.ui?.block;
    block?.[action]?.();
}

export function pdfPreviewBlockGrayout(): void {
    uiBlock('grayout');
}

export function pdfPreviewBlockClear(): void {
    uiBlock('clear');
}

/** N?p pdf.js (tranh trung) â€” vendor t?i vue-ui/public/lib/generic/pdfjs (restore-vendor-libs) */
export function ensurePdfJsLib(staticPrefix = VUE_WEB_STATIC): Promise<PdfJsLib> {
    const w = window as Window & { pdfjsLib?: PdfJsLib };
    if (w.pdfjsLib) return Promise.resolve(w.pdfjsLib);

    if (!pdfJsPromise) {
        const base = staticPrefix.replace(/\/$/, '');
        const pdfJsUrl = `${base}/generic/pdfjs/pdf.js`.replace(/^\/\//, '/');
        const workerUrl = `${base}/generic/pdfjs/pdf.worker.js`.replace(/^\/\//, '/');

        pdfJsPromise = loadScriptOnce(pdfJsUrl)
            .then(() => {
                const lib = w.pdfjsLib;
                if (!lib?.getDocument) {
                    throw new Error(
                        '[NtsPdfPreview] pdf.js failed to load â€” cháº¡y npm install trọng uk.vue/src/main/webapp (restore-vendor-libs)',
                    );
                }
                if (lib.GlobalWorkerOptions) {
                    lib.GlobalWorkerOptions.workerSrc = workerUrl;
                }
                return lib;
            });
    }
    return pdfJsPromise;
}

/** L?y ten hi?n th? t? input */
export function getPdfPreviewFileName(input: PdfPreviewFileSource): string {
    if (typeof input === 'string') {
        return input.split('/').pop() ?? input;
    }
    if (input instanceof File || input instanceof Blob) {
        return (input as File).name ?? 'file';
    }
    if (input && typeof input === 'object' && 'name' in input && input.name) {
        return String(input.name);
    }
    return 'file';
}

/** Chu?n hoa source truy?n cho pdf.js */
export function resolvePdfDocumentSource(source: PdfPreviewFileSource): any {
    if (typeof source === 'string') return source;
    if (source instanceof File || source instanceof Blob) return source;
    if (source && typeof source === 'object') {
        if ('url' in source && source.url) return {url: source.url};
        if ('name' in source && 'url' in source) return source;
    }
    return source;
}

/** Xac nh?n ch? ky PDF b?ng 5 byte ??u */
export function checkRealPdf(source: PdfPreviewFileSource): Promise<boolean> {
    return new Promise((resolve) => {
        const checkBytes = (buffer: ArrayBuffer) => {
            try {
                const arr = new Uint8Array(buffer);
                resolve(
                    arr.length >= 5 &&
                    arr[0] === 0x25 &&
                    arr[1] === 0x50 &&
                    arr[2] === 0x44 &&
                    arr[3] === 0x46 &&
                    arr[4] === 0x2d,
                );
            } catch {
                resolve(false);
            }
        };

        if (source instanceof File || source instanceof Blob) {
            const reader = new FileReader();
            reader.onload = (e) => checkBytes(e.target?.result as ArrayBuffer);
            reader.onerror = () => resolve(false);
            reader.readAsArrayBuffer(source.slice(0, 5));
            return;
        }

        const url =
            typeof source === 'string'
                ? source
                : source && typeof source === 'object' && 'url' in source
                    ? String(source.url)
                    : null;

        if (url) {
            fetch(url, {headers: {Range: 'bytes=0-4'}})
                .then((r) => r.arrayBuffer())
                .then(checkBytes)
                .catch(() => resolve(true));
            return;
        }

        resolve(true);
    });
}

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

/** Chuy?n fileIds / files local thanh PdfPreviewFileItem[] */
export async function processPdfPreviewFiles(
    fileIds: string[],
    files: PdfPreviewFileSource[],
): Promise<{ items: PdfPreviewFileItem[]; loadErrors: PdfPreviewLoadError[] }> {
    const items: PdfPreviewFileItem[] = [];
    const loadErrors: PdfPreviewLoadError[] = [];

    files.forEach((f) => {
        items.push({
            fileName: getPdfPreviewFileName(f),
            file: f,
            fileId: randomId(),
        });
    });

    if (fileIds.length === 0) {
        return {items, loadErrors};
    }

    const ordered: (PdfPreviewFileItem | undefined)[] = new Array(fileIds.length);
    const tasks: Promise<void>[] = [];

    fileIds.forEach((id, idx) => {
        const task = (async () => {
            try {
                if (nts.uk.request.location.isHcWeb()) {
                    const res = await promiseFromJq<{ name?: string } | null>(
                        ajax('hc', `/share/file/meta/${id}`),
                    );
                    if (!res) {
                        loadErrors.push({fileId: id, reason: 'NO_CONTENT'});
                        return;
                    }
                    const name = res?.name;
                    if (!name) {
                        loadErrors.push({fileId: id, reason: 'EMPTY_META'});
                        return;
                    }
                    ordered[idx] = {
                        fileName: name,
                        file: `${nts.uk.request.location.appRoot.rawUrl}${nts.uk.request.location.ajaxRootDir}share/file/adl/${id}`,
                        fileId: id,
                    };
                } else {
                    const res = await promiseFromJq<{ originalName?: string }>(
                        ajax(`/shr/infra/file/storage/infor/${id}`),
                    );
                    const name = res?.originalName;
                    if (!name) {
                        loadErrors.push({fileId: id, reason: 'EMPTY_INFO'});
                        return;
                    }
                    ordered[idx] = {
                        fileName: name,
                        file: liveView(id),
                        fileId: id,
                    };
                }
            } catch (err) {
                loadErrors.push({fileId: id, reason: 'AJAX_FAIL', raw: err});
            }
        })();
        tasks.push(task);
    });

    await Promise.all(tasks);
    ordered.filter(Boolean).forEach((x) => items.push(x!));

    return {items, loadErrors};
}

/** Gom ID n?p th?t b?i */
export function collectFailedFileIds(loadErrors: PdfPreviewLoadError[]): string[] {
    return [...new Set(loadErrors.map((x) => x.fileId).filter(Boolean))];
}

/** V? trang len canvas */
export async function renderPdfPage(
    pdfDoc: PdfDocument,
    pageNum: number,
    canvas: HTMLCanvasElement,
    scale = 2.0,
): Promise<void> {
    const page = await pdfDoc.getPage(pageNum);
    const viewport = page.getViewport({scale});
    canvas.height = viewport.height;
    canvas.width = viewport.width;
    await page.render({
        canvasContext: canvas.getContext('2d'),
        viewport,
    }).promise;
}

/** Render PDF vÃ o buffer rá»“i swap â€” giá»¯ ná»™i dung cÅ© Ä‘áº¿n khi render xong (prev/next khÃ´ng chá»›p). */
export async function renderPdfDocumentBuffered(
    pdfjsLib: PdfJsLib,
    item: PdfPreviewFileItem,
    container: HTMLElement,
    scale = 2.0,
): Promise<{ numPages: number; pageOffsets: number[] }> {
    const buffer = document.createElement('div');
    const {numPages} = await renderPdfDocument(pdfjsLib, item, buffer, scale);
    container.replaceChildren(...buffer.childNodes);
    const pageOffsets = Array.from(container.querySelectorAll('.pdf-page')).map(
        (el) => (el as HTMLElement).offsetTop,
    );
    return {numPages, pageOffsets};
}

/** V? toan b? trang PDF */
export async function renderPdfDocument(
    pdfjsLib: PdfJsLib,
    item: PdfPreviewFileItem,
    container: HTMLElement,
    scale = 2.0,
): Promise<{ numPages: number; pageOffsets: number[] }> {
    const src = resolvePdfDocumentSource(item.file);
    const pdf = await pdfjsLib.getDocument(src).promise;
    container.replaceChildren();

    const canvases: HTMLCanvasElement[] = [];
    for (let i = 1; i <= pdf.numPages; i++) {
        const pageView = document.createElement('div');
        pageView.className = 'page-view';
        const canvas = document.createElement('canvas');
        canvas.className = 'pdf-page';
        canvas.style.width = '100%';
        pageView.appendChild(canvas);
        container.appendChild(pageView);
        canvases.push(canvas);
    }

    await Promise.all(canvases.map((canvas, idx) => renderPdfPage(pdf, idx + 1, canvas, scale)));

    const pageOffsets = Array.from(container.querySelectorAll('.pdf-page')).map(
        (el) => (el as HTMLElement).offsetTop,
    );

    return {numPages: pdf.numPages, pageOffsets};
}

/** URL icon m?i ten */
export function pdfPreviewArrowUrl(name: 'prev-arrow.png' | 'next-arrow.png'): string {
    return staticUrl(`nittsu/ui/style/stylesheets/images/icons/${name}`);
}

/** Bề mặt global công khai (window.nts.uk — được registerNtsUkGlobals tham chiếu. Không được xóa) */
export const common_ui_pdf_preview_pdf_preview_core = {
    ensurePdfJsLib,
    processPdfPreviewFiles,
    renderPdfDocument,
    renderPdfDocumentBuffered,
    checkRealPdf,
} as const;
