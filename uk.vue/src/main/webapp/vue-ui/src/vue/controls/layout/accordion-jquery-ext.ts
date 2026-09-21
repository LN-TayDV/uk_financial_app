/**
 * accordion-jquery-ext.ts — port nguyên bản base.web ui/jquery-ext
 */

let patched = false;

const KEY = {
    RIGHT: 39,
    DOWN: 40,
    LEFT: 37,
    UP: 38,
    SPACE: 32,
    ENTER: 13,
    HOME: 36,
    END: 35,
};

/** Mở rộng UK ui.accordion (tabindex / keyboard) */
export function patchAccordionWidget(): void {
    if (patched) return;
    if (typeof $.widget !== 'function' || !$.ui?.accordion) return;

    $.widget('ui.accordion', $.ui.accordion, {
        _create(this: AccordionWidgetInstance) {
            this.tabindex = parseInt(String(this.element.attr('tabindex')), 10);
            this.useTabindex = this.tabindex >= 0;
            this.element.removeAttr('tabindex');
            return this._super();
        },
        _refresh(this: AccordionWidgetInstance) {
            this._super();
            if (this.useTabindex) {
                if (!this.active.length) {
                    this.headers.eq(0).attr('tabindex', this.tabindex);
                } else {
                    this.active.attr({tabIndex: this.tabindex});
                }
            } else {
                this.headers.eq(0).removeAttr('tabindex');
            }
        },
        _toggle(this: AccordionWidgetInstance, data: { newPanel: JQuery }) {
            this._super(data);
            const toShow = data.newPanel;
            if (this.useTabindex) {
                toShow.prev().attr({tabIndex: this.tabindex});
            } else {
                toShow.prev().removeAttr('tabindex');
            }
        },
        _keydown(this: AccordionWidgetInstance, event: KeyboardEvent) {
            if (event.altKey || event.ctrlKey || !this.useTabindex) {
                return;
            }

            const length = this.headers.length;
            const currentIndex = this.headers.index(event.target as HTMLElement);
            let toFocus: HTMLElement | false = false;

            switch (event.keyCode) {
                case KEY.RIGHT:
                case KEY.DOWN:
                    toFocus = (this.headers.eq((currentIndex + 1) % length).get(0) as HTMLElement) ?? false;
                    break;
                case KEY.LEFT:
                case KEY.UP:
                    toFocus = (this.headers.eq((currentIndex - 1 + length) % length).get(0) as HTMLElement) ?? false;
                    break;
                case KEY.SPACE:
                case KEY.ENTER:
                    this._eventHandler(event);
                    break;
                case KEY.HOME:
                    toFocus = (this.headers.eq(0).get(0) as HTMLElement) ?? false;
                    break;
                case KEY.END:
                    toFocus = (this.headers.eq(length - 1).get(0) as HTMLElement) ?? false;
                    break;
                default:
                    break;
            }

            if (toFocus) {
                $(event.target as HTMLElement).removeAttr('tabindex');
                $(toFocus).attr('tabindex', this.tabindex);
                $(toFocus).trigger('focus');
                event.preventDefault();
            }
        },
    });

    patched = true;
}

interface AccordionWidgetInstance {
    tabindex: number;
    useTabindex: boolean;
    element: JQuery;
    headers: JQuery;
    active: JQuery;
    _super: (...args: unknown[]) => unknown;
    _eventHandler: (event: KeyboardEvent) => void;
}

/** Bề mặt global công khai */
export const common_ui_controls_layout_accordion_jquery_ext = {
    patchAccordionWidget,
} as const;
