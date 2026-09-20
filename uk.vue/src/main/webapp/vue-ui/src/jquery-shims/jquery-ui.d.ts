/**
 * jQuery UI / plugin UK â€” dÃ¹ng $() sau ensureJQueryUi()
 */
interface JQuery {
    accordion(options?: any): JQuery;

    accordion(method: 'option'): Record<string, any>;

    accordion(method: 'option', name: string, value?: any): JQuery;

    accordion(method: 'refresh' | 'destroy'): void;

    sortable(options?: string | Record<string, any>): any;

    draggable(options?: string | Record<string, any> | boolean): any;

    datepicker(options?: string | Record<string, any>, ...args: any[]): any;

    spectrum(action?: string | Record<string, any>, ...args: any[]): any;
}

interface JQueryStatic {
    ui?: {
        version?: string;
        accordion?: any;
        keyCode?: Record<string, number>;
    };
    widget?: (name: string, base: any, proto: Record<string, any>) => void;
    fn: JQueryFn & {
        accordion?: any;
        sortable?: any;
        draggable?: any;
        datepicker?: any;
        spectrum?: any;
    };
}

interface JQueryFn {
    accordion?: any;
    sortable?: any;
    draggable?: any;
    datepicker?: any;
    spectrum?: any;
}
