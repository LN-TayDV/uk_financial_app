/** tgrid.ts flt ? forceCloseNtsDatePickerAdvanced filter */

type DatepickerJQuery = {
    datepicker: (action: string) => any;
};

type FilterDetailJQuery = {
    (sel: any): {
        find: (s: string) => {
            each: (fn: (i: number, el: Element) => void) => void;
        };
    };
    fn: { datepicker?: any };
    datepicker?: { _hideDatepicker?: () => void };
};

export function forceCloseNtsDatePicker(scope?: ParentNode | null): void {
    const root = scope ?? document.body;
    try {
        const inputs = Array.from(root.querySelectorAll('input')) as HTMLInputElement[];
        inputs.forEach((i) => {
            try {
                i.blur();
            } catch {
                /* ignore */
            }
        });
    } catch {
        /* ignore */
    }

    try {
        const $ = (window as Window & { $?: FilterDetailJQuery }).$;
        if (!$) return;
        const $root = scope ? $(scope as HTMLElement) : $(document);
        const $dateInputs = $root.find(
            "input[data-bind*='ntsDatePicker'], div[data-bind*='ntsDatePicker'] input",
        );
        $dateInputs.each((_, el) => {
            try {
                const $el = $(el) as any as DatepickerJQuery;
                if ($.fn.datepicker && $el.datepicker('instance')) {
                    $el.datepicker('hide');
                }
            } catch {
                /* ignore */
            }
        });
        try {
            $.datepicker?._hideDatepicker?.();
        } catch {
            /* ignore */
        }
    } catch {
        /* ignore */
    }

    try {
        document
            .querySelectorAll('.datepicker-container, .nts-datepicker-wrapper')
            .forEach((el) => el.remove());
    } catch {
        /* ignore */
    }
}

/** Global export surfacewindow.nts.uk ? registerNtsUkGlobals used bydo not remove */
export const common_ui_tgrid_filter_detail_dom = {
    forceCloseNtsDatePicker,
} as const;
