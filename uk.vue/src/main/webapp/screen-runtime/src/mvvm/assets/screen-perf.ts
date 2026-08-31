/** Bật bằng window.__UK_SCREEN_PERF__ = true — ghi performance.mark khi debug tốc độ mount */
export function screenPerfMark(name: string): void {
    if (
        typeof performance !== 'undefined' &&
        typeof window !== 'undefined' &&
        !!(window as Window & { __UK_SCREEN_PERF__?: boolean }).__UK_SCREEN_PERF__
    ) {
        performance.mark(name);
    }
}

export function screenPerfMeasure(name: string, start: string, end: string): void {
    if (typeof performance === 'undefined' || typeof window === 'undefined') {
        return;
    }
    if (!(window as Window & { __UK_SCREEN_PERF__?: boolean }).__UK_SCREEN_PERF__) {
        return;
    }
    try {
        performance.measure(name, start, end);
        const entry = performance.getEntriesByName(name).pop();
        if (entry && typeof console !== 'undefined') {
            console.info(`[screen-perf] ${name}: ${Math.round(entry.duration)}ms`);
        }
    } catch {
        /* mark chưa tồn tại — bỏ qua measure */
    }
}
