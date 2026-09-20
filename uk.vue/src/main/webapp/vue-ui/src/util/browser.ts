/** base.web util — window/frame */

export function randomId(): string {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
        const r = (Math.random() * 16) | 0;
        return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
    });
}

export function isInFrame(): boolean {
    try {
        window.parent.document;
    } catch {
        return false;
    }
    return window.parent !== window;
}

export function getParent(): Window {
    try {
        window.parent.document;
        return window.parent;
    } catch {
        return window;
    }
}

export function getTop(): Window {
    try {
        window.top!.document;
        return window.top!;
    } catch {
        if (window.top!.frames.length === 0) return window.top!;
        return getTopFrame(window.top!.frames as any as Window[], 0) ?? window.top!;
    }
}

export function getTopFrame(frames: Window[], idx: number): Window | undefined {
    try {
        if (idx >= frames.length) return undefined;
        const top = frames[idx];
        top.document;
        return top;
    } catch {
        return getTopFrame(frames, idx + 1);
    }
}

/** Bề mặt global công khai (window.nts.uk — được registerNtsUkGlobals tham chiếu. Không được xóa) */
export const common_util_browser = {
    getParent,
    getTop,
    getTopFrame,
    isInFrame,
    randomId,
} as const;
