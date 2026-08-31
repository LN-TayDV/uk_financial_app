/** wiget-ko-ext ? l?u tr? `${employeeId}.WIDGET_SIZE` */

export type WidgetSizeEntry = { set: boolean; value: string };

export type WidgetSizeStorage = Record<string, WidgetSizeEntry>;

function storageKey(): string {
    const empId =
        (typeof window !== 'undefined' &&
            (window as Window & { __viewContext?: { user?: { employeeId?: string } } }).__viewContext
                ?.user?.employeeId) ||
        'guest';
    return `${empId}.WIDGET_SIZE`;
}

export function readWidgetSizes(): WidgetSizeStorage {
    try {
        const raw = localStorage.getItem(storageKey());
        return raw ? (JSON.parse(raw) as WidgetSizeStorage) : {};
    } catch {
        return {};
    }
}

export function writeWidgetSize(widgetId: string, entry: WidgetSizeEntry): void {
    const all = readWidgetSizes();
    all[widgetId] = entry;
    try {
        localStorage.setItem(storageKey(), JSON.stringify(all));
    } catch {
        /* ignore quota */
    }
}

export function loadWidgetHeight(widgetId: string): WidgetSizeEntry | undefined {
    return readWidgetSizes()[widgetId];
}

/** B? m?t global cong khai (window.nts.uk ? ???c registerNtsUkGlobals tham chi?u. Khong ???c xoa) */
export const common_ui_controls_layout_widget_storage = {
    loadWidgetHeight,
    readWidgetSizes,
    writeWidgetSize,
} as const;
