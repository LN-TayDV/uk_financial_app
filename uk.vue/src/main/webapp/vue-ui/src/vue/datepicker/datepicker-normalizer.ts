/**
 * datepicker-ko-ext DatePickerNormalizer ?EcssRanger / ??? / jump ??
 */
import {isNullOrUndefined} from '@/util/object';
import {DATEPICKER_FISCAL_SUFFIX, DATEPICKER_MONTH_SUFFIX, DATEPICKER_YEAR_SUFFIX,} from './datepicker-locale';
import {applyVietnamesePickerLabels} from './datepicker-vi-labels';
import {viLocale} from '@/locale/vi';
import {
    type CssRanger,
    type DatepickerOptions,
    type FuncChangeYearOnTooltip,
    jq,
    type ParsedDate,
    ViewLocation,
} from './datepicker-normalizer-types';

export type {CssRanger, FuncChangeYearOnTooltip} from './datepicker-normalizer-types';

/**
 * datepicker-ko-ext DatePickerNormalizer
 * ??????? cssRanger ?????????Eprev/next jump ???E */
export class DatePickerNormalizer {
    private $input!: JQuery;
    private $prev?: JQuery;
    private $next?: JQuery;
    private funcChangeYearOnTooltip?: FuncChangeYearOnTooltip;

    /** ???????El ???E*/
    private $view!: JQuery;
    /** ????E????/??E*/
    private $currentView!: JQuery;
    private options: DatepickerOptions | undefined;
    /** years | months | days ?E????????? */
    private selectedView!: string;
    private viewYear = 0;
    private viewMonth = 0;
    private year = 0;
    private month = 0;
    private date = 0;
    private cssRanger: CssRanger | undefined;
    /** ????????E?Eonths or days?E?E*/
    private colorLevel!: string;
    private defaultCss = '';
    private fiscalMonth = 1;
    private defaultMonths: string[] = [];

    private isBackDone = true;
    private isNextDone = true;
    /** jump ??? debounce ???E?Es?E??E ????E*/
    private jumpClickTimeButtons = 0;

    private readonly NAMESPACE = 'datepicker';
    private readonly YEARS = 'years';
    private readonly MONTHS = 'months';
    private readonly DAYS = 'days';
    private readonly WEEK = 'week';
    private readonly PICKER = ' picker';
    private readonly YEAR = 'year';
    private readonly MONTH = 'month';
    private readonly DAY = 'day';
    private readonly YEAR_TEXT = DATEPICKER_YEAR_SUFFIX;
    private readonly MONTH_TEXT = DATEPICKER_MONTH_SUFFIX;
    private readonly PERIOD_TEXT = DATEPICKER_FISCAL_SUFFIX;
    private readonly structure: Record<number, string>;
    private readonly EVENT_SHOW: string;
    private readonly EVENT_KEYUP: string;
    private readonly EVENT_PICK: string;
    private readonly EVENT_CLICK = 'click';
    private readonly Y_FORMAT = 'YYYY';
    private readonly YM_FORMAT = 'YYYY/MM';
    private readonly YMD_FORMAT = 'YYYY/MM/DD';
    private readonly DATE_SPLITTER = '/';

    constructor() {
        this.structure = {
            0: this.YEARS,
            1: this.MONTHS,
            2: this.DAYS,
        };
        this.EVENT_SHOW = `show.${this.NAMESPACE}`;
        this.EVENT_KEYUP = `keyup.${this.NAMESPACE}`;
        this.EVENT_PICK = `pick.${this.NAMESPACE}`;
    }

    /** ????? ?Eshow/keyup/pick/jump ????? */
    static getInstance(
        $input: JQuery,
        $prev?: JQuery,
        $next?: JQuery,
        clickTimeButtons?: number,
        funcChangeYearOnTooltip?: FuncChangeYearOnTooltip,
    ): DatePickerNormalizer {
        const instance = new DatePickerNormalizer();
        instance.$input = $input;
        instance.$prev = $prev;
        instance.$next = $next;
        instance.funcChangeYearOnTooltip = funcChangeYearOnTooltip;
        // KO: clickTimeButtons == 0 ? onJump ??? ? 0 ? falsy ??? ?? 0
        return instance
            .onShow()
            .onKeyup()
            .onPick()
            .onJump(clickTimeButtons ?? 0);
    }

    setCssRanger(range: CssRanger | undefined): this {
        this.cssRanger = range;
        return this;
    }

    setFiscalMonth(month: number): this {
        this.fiscalMonth = month;
        return this;
    }

    setDefaultCss(clazz: string): this {
        this.defaultCss = clazz;
        return this;
    }

    fiscalMonthsMode(value: boolean): this {
        if (value === true) this.setFiscalMonth(4);
        return this;
    }

    /** cssRanger ???????????????E*/
    color(): void {
        if (this.cssRanger === undefined) return;
        // ???????
        if (Array.isArray(this.cssRanger)) {
            this.cssRanger.forEach((cell) => this.colorCell(cell, ViewLocation.CURRENT, -1));
            return;
        }
        this.colorNode(this.cssRanger as Record<string, any>, ViewLocation.CURRENT, 0);
        this.colorNode(this.cssRanger as Record<string, any>, ViewLocation.NEXT, 0);
        this.colorNode(this.cssRanger as Record<string, any>, ViewLocation.PREV, 0);
    }

    /** ???? ?E????E???E4 ??????????E*/
    fillFiscalMonthsInYear(): void {
        if (this.fiscalMonth === 1) return;
        const nextYearMonths = this.defaultMonths.slice(0, this.fiscalMonth - 1);
        const currentYearMonths = this.defaultMonths.slice(this.fiscalMonth - 1);
        const newMonths = [...currentYearMonths, ...nextYearMonths];
        const nextYearMark = 12 - this.fiscalMonth;
        this.getMonthsBoard().children().each((idx: number, elm: Element) => {
            const $elm = jq(elm);
            $elm.text(newMonths[idx]);
            if (idx > nextYearMark) {
                $elm
                    .addClass(this.getMutedClass())
                    .attr('data-view', 'fiscalMonth next')
                    .data('view', 'fiscalMonth next')
                    .css('font-size', 'inherit');
            }
        });

        const $currentYear = this.getCurrentYear();
        if ($currentYear.length > 0) {
            $currentYear.text(
                viLocale.datepicker.formatYear(this.viewYear, this.fiscalMonth !== 1),
            );
        }
    }

    allowPickMonth(): boolean {
        return (
            (this.viewMonth < this.fiscalMonth && this.viewYear === this.year - 1)
            || (this.viewMonth >= this.fiscalMonth && this.viewYear === this.year)
        );
    }

    allowPickDate(): boolean {
        return this.viewYear === this.year && this.viewMonth === this.month;
    }

    pickMonth(): void {
        if (this.fiscalMonth === 1) return;
        const month = this.month + this.MONTH_TEXT;
        this.getMonthsBoard().children().each((_idx: number, elm: Element) => {
            const $elm = jq(elm);
            let view: string;
            if ($elm.text() === month.toString()) {
                view = 'month picked';
                $elm.addClass(this.getPickedClass()).attr('data-view', view).data('view', view);
            } else if ($elm.hasClass(this.getPickedClass())) {
                view = String($elm.data('view')).split(' ')[0];
                $elm.removeClass(this.getPickedClass()).attr('data-view', view).data('view', view);
            }
        });
    }

    pickDate(): void {
        if (this.colorLevel !== this.DAYS || this.fiscalMonth === 1) return;
        const pickedDate = this.date;
        this.$view.children().each((_idx: number, elm: Element) => {
            const $elm = jq(elm);
            const view = String($elm.data('view') ?? '');
            if (
                $elm.text() === pickedDate.toString()
                && view.indexOf('prev') === -1
                && view.indexOf('next') === -1
            ) {
                $elm.addClass(this.getPickedClass()).attr('data-view', 'day picked').data('view', 'day picked');
            } else if ($elm.hasClass(this.getPickedClass())) {
                $elm.removeClass(this.getPickedClass()).attr('data-view', 'day').data('view', 'day');
            }
        });
    }

    clearPicked(): void {
        const view = this.colorLevel === this.MONTHS ? 'month' : 'day';
        let $selectedBoard: JQuery | undefined;
        if (this.selectedView === this.MONTHS) {
            $selectedBoard = this.getMonthsBoard();
        } else if (this.selectedView === this.DAYS) {
            $selectedBoard = this.getYearsBoard();
        }
        if ($selectedBoard === undefined) return;
        $selectedBoard
            .children()
            .filter((_idx: number, elm: Element) => {
                return String(jq(elm).data('view')).indexOf('picked') !== -1;
            })
            .removeClass(this.getPickedClass())
            .attr('data-view', view)
            .data('view', view);
    }

    yearText(): string {
        return this.fiscalMonth !== 1 ? this.YEAR_TEXT + this.PERIOD_TEXT : this.YEAR_TEXT;
    }

    onClick(): void {
        const picker = this.getPicker();
        picker.off('click', this._clickHandler);
        picker.on('click', this._clickHandler);
    }

    _click(evt: Event): void {
        const $target = jq(evt.target as HTMLElement);
        const view = $target.data('view');
        switch (view) {
            case 'years prev':
            case 'years next':
                this.updateYearsView();
                break;
            case 'year prev':
                this.viewYear--;
                if (this.funcChangeYearOnTooltip !== undefined) {
                    this.funcChangeYearOnTooltip(this.viewYear).done(() => {
                        this.updateMonthsView();
                    });
                } else {
                    this.updateMonthsView();
                }
                break;
            case 'year next':
                this.viewYear++;
                if (this.funcChangeYearOnTooltip !== undefined) {
                    this.funcChangeYearOnTooltip(this.viewYear).done(() => {
                        this.updateMonthsView();
                    });
                } else {
                    this.updateMonthsView();
                }
                break;
            case 'month prev':
                if (this.viewMonth == 1) {
                    this.viewMonth = 12;
                    this.viewYear--;
                } else this.viewMonth--;
                this.updateDaysView();
                break;
            case 'month next':
                if (this.viewMonth == 12) {
                    this.viewMonth = 1;
                    this.viewYear++;
                } else this.viewMonth++;
                this.updateDaysView();
                break;
            case 'day prev':
                this.updateDaysView();
                break;
            case 'day next':
                this.updateDaysView();
                break;
            case 'fiscalMonth next':
                if ($target.hasClass(this.getPickedClass())) return;
                this._clickFiscalNextMonth(this.defaultMonths.indexOf($target.text()));
                this.$input.datepicker('hide');
                if (this.colorLevel === this.DAYS) {
                    this.$input.datepicker('show');
                }
                break;
            case 'year current':
                this.selectedView = this.YEARS;
                break;
            case 'month current':
                this.selectedView = this.MONTHS;
                if (this.viewMonth < this.fiscalMonth) this.viewYear--;
                this.updateMonthsView();
                break;
            default:
                break;
        }
    }

    updateYearsView(): void {
        this.color();
        this.applyViLabels();
    }

    updateMonthsView(): void {
        if (this.fiscalMonth !== 1) {
            this.fillFiscalMonthsInYear();
        }
        if (this.colorLevel === this.MONTHS) {
            this.color();
        }
        if (this.allowPickMonth()) this.pickMonth();

        if (this.viewMonth < this.fiscalMonth && this.viewYear === this.year) this.clearPicked();
        this.applyViLabels();
    }

    updateDaysView(): void {
        if (this.colorLevel === this.DAYS) {
            this.color();
        }
        if (this.allowPickDate()) this.pickDate();
        this.applyViLabels();
    }

    parseDate(date: string): ParsedDate | undefined {
        const exp = /\d+(\/\d+)?(\/\d+)?/;
        if (exp.test(date) === false) return undefined;
        const dateParts = date.split(this.DATE_SPLITTER);
        return {
            year: parseInt(dateParts[0], 10),
            month: parseInt(dateParts[1], 10),
            date: dateParts[2] !== undefined ? parseInt(dateParts[2], 10) : undefined,
        };
    }

    onShow(): this {
        this.$input.on(this.EVENT_SHOW, () => {
            window.setTimeout(() => {
                if (!this.validDate()) return;
                this._beforeShow();
                this.onClick();
            }, 0);
        });
        return this;
    }

    onKeyup(): this {
        this.$input.on(this.EVENT_KEYUP, () => {
            this.validDate();
        });
        return this;
    }

    validDate(): boolean {
        const ns = this.$input.data(this.NAMESPACE);
        if (!isNaN(ns.date)) return true;
        if (!this.colorLevel) this.setColorLevel();

        let current: JQuery;
        let prev: JQuery;
        let next: JQuery;
        let b: JQuery;

        if (this.colorLevel === this.YEARS) {
            current = ns.$yearsCurrent;
            prev = ns.$yearsPrev;
            next = ns.$yearsNext;
            b = ns.$years;
        } else if (this.colorLevel === this.MONTHS) {
            current = ns.$yearCurrent;
            prev = ns.$yearPrev;
            next = ns.$yearNext;
            b = ns.$months;
        } else {
            current = ns.$monthCurrent;
            prev = ns.$monthPrev;
            next = ns.$monthNext;
            b = ns.$days;
        }

        current.html('');
        current.addClass(ns.options.disabledClass);
        prev.addClass(ns.options.disabledClass);
        next.addClass(ns.options.disabledClass);
        b.find('li').each((_i: number, elm: Element) => {
            const e = jq(elm);
            e.addClass(ns.options.disabledClass);
            if (this.colorLevel === this.YEARS) {
                e.html('');
            }
        });
        return false;
    }

    onPick(): this {
        this.$input.on(this.EVENT_PICK, (evt: Event & { view?: string; date?: Date }) => {
            const view = evt.view;
            if (view === this.DAY && evt.date) {
                this.date = evt.date.getDate();
                this.month = evt.date.getMonth() + 1;
                this.viewMonth = this.month;
                this.year = evt.date.getFullYear();
                this.viewYear = this.year;
            } else if (view === this.MONTH && evt.date) {
                this._clickFiscalNextMonth(evt.date.getMonth());
            } else if (view === this.YEAR && evt.date) {
                window.setTimeout(() => {
                    this.year = evt.date!.getFullYear();
                    this.viewYear = this.year;
                    if (this.colorLevel !== this.YEARS) {
                        this.month = this.viewMonth;
                        if (this.viewMonth < this.fiscalMonth) this.viewYear--;
                        this.updateMonthsView();
                    }
                }, 0);
            }

            if (view != null && view !== '') {
                this.$input.focus();
                if (this.isTerminalPick(view)) {
                    window.setTimeout(() => {
                        this.$input.datepicker('hide');
                    }, 0);
                }
            }
        });
        return this;
    }

    _clickFiscalNextMonth(pickedMonth: number): void {
        this.month = pickedMonth + 1;
        this.viewMonth = this.month;
        if (this.fiscalMonth !== 1) {
            this.year = this.month >= this.fiscalMonth ? this.viewYear : this.viewYear + 1;
            this.viewYear = this.year;
            this.$input.datepicker('setDate', new Date(this.year, this.month - 1, this.date || 1));
        }
    }

    onJump(clickTimeButtons?: number): this {
        this.jumpClickTimeButtons = clickTimeButtons ?? 0;
        if (isNullOrUndefined(this.$prev) || isNullOrUndefined(this.$next)) return this;
        return this.attachJumpHandlers();
    }

    /**
     * jump ??? ref / debounce ???E??
     * - $prev/$next ??: jQuery click ??E?????EO ???E     * - ??E??E jQuery ??????? Vue @click + jumpDate() ?????E???
     */
    rebindJumpButtons($prev?: JQuery, $next?: JQuery, clickTimeButtons?: number): this {
        if ($prev?.length) this.$prev = $prev;
        if ($next?.length) this.$next = $next;
        if (clickTimeButtons !== undefined) this.jumpClickTimeButtons = clickTimeButtons;

        if (!$prev?.length && !$next?.length) {
            this.detachJumpHandlers();
            return this;
        }
        return this.attachJumpHandlers();
    }

    /** Vue @click ???? ?EonPrevJump/onNextJump ??Edebounce ???E?? */
    jumpDate(delta: number): void {
        if (delta < 0) this.onPrevJump();
        else if (delta > 0) this.onNextJump();
    }

    addTime(value: number): void {
        if (this.options === undefined) {
            this.options = this.$input.data(this.NAMESPACE).options;
        }

        let year = 0;
        let month = 0;
        let date = 1;
        const time = this.$input.datepicker('getDate', true);
        const parsedTime = this.parseDate(String(time ?? ''));
        if (parsedTime !== undefined) {
            if (this.options?.format === this.YMD_FORMAT) {
                year = parsedTime.year;
                month = parsedTime.month - 1;
                date = (parsedTime.date ?? 1) + value;
            } else if (this.options?.format === this.YM_FORMAT) {
                const postCalcVal = parsedTime.month + value;
                date = 1;
                if (postCalcVal < 1) {
                    year = parsedTime.year - 1;
                    month = 11;
                } else if (postCalcVal > 12) {
                    year = parsedTime.year + 1;
                    month = postCalcVal - 13;
                } else {
                    year = parsedTime.year;
                    month = postCalcVal - 1;
                }
            } else if (this.options?.format === this.Y_FORMAT) {
                const postCalcVal = parsedTime.year + value;
                if (postCalcVal < 1900) {
                    year = 9999;
                } else if (postCalcVal > 9999) {
                    year = 1900;
                } else year = postCalcVal;
                month = 0;
                date = 1;
            }
        }
        this.$input.datepicker('setDate', new Date(year, month, date));
        // Vue v-model ?? ?Epick().change ?????E????E??
        window.setTimeout(() => {
            this.$input.trigger('change');
        }, 0);
    }

    private applyViLabels(): void {
        applyVietnamesePickerLabels(this.$input, this.fiscalMonth !== 1);
    }

    private isTerminalPick(view: string): boolean {
        if (view === this.DAY && this.colorLevel === this.DAYS) return true;
        if (view === this.MONTH && this.colorLevel === this.MONTHS) return true;
        if (view === this.YEAR && this.colorLevel === this.YEARS) return true;
        return false;
    }

    private readonly _prevJumpHandler = (): void => {
        this.onPrevJump();
    };

    private readonly _nextJumpHandler = (): void => {
        this.onNextJump();
    };

    private readonly _clickHandler = (evt: Event): void => {
        this._click(evt);
    };

    private getPicker(): JQuery {
        return this.$input.data(this.NAMESPACE).$picker;
    }

    private getYearsPicker(): JQuery {
        return this.$input.data(this.NAMESPACE).$yearsPicker;
    }

    private getMonthsPicker(): JQuery {
        return this.$input.data(this.NAMESPACE).$monthsPicker;
    }

    private getYearsBoard(): JQuery {
        return this.$input.data(this.NAMESPACE).$years;
    }

    private getMonthsBoard(): JQuery {
        return this.$input.data(this.NAMESPACE).$months;
    }

    private getCurrentYear(): JQuery {
        return this.$input.data(this.NAMESPACE).$yearCurrent;
    }

    private getView(view: number, isCurrentView?: boolean): JQuery {
        const viewName = this.structure[view];
        let pickerView: string;
        let viewPart: string;
        switch (viewName) {
            case this.YEARS:
                pickerView = this.YEARS + this.PICKER;
                viewPart = this.YEARS;
                break;
            case this.MONTHS:
                pickerView = this.MONTHS + this.PICKER;
                viewPart = this.MONTHS;
                break;
            case this.DAYS:
                pickerView = this.DAYS + this.PICKER;
                viewPart = this.DAYS;
                break;
            case this.WEEK:
                pickerView = this.DAYS + this.PICKER;
                viewPart = this.WEEK;
                break;
            default:
                pickerView = this.DAYS + this.PICKER;
                viewPart = this.DAYS;
        }
        return jq(this.getPicker()[0])
            .children()
            .filter((_idx: number, elm: Element) => jq(elm).data('view') === pickerView)
            .find('ul')
            .filter((idx: number, elm: Element) => {
                if (isCurrentView === true) return idx === 0;
                return jq(elm).data('view') === viewPart;
            });
    }

    private getMutedClass(): string {
        return this.options !== undefined ? String(this.options.mutedClass ?? '') : '';
    }

    private getPickedClass(): string {
        return this.options !== undefined ? String(this.options.pickedClass ?? '') : '';
    }

    private setColorLevel(): void {
        if (this.options?.format === this.Y_FORMAT) this.colorLevel = this.YEARS;
        else if (this.options?.format === this.YM_FORMAT) this.colorLevel = this.MONTHS;
        else if (this.options?.format === this.YMD_FORMAT) this.colorLevel = this.DAYS;
        // ?????? colorLevel ?EselectedView ???
        if (this.selectedView === undefined) this.selectedView = this.colorLevel;
    }

    private colorNode(
        holders: Record<string, any>,
        location: ViewLocation,
        currentLayer = 0,
    ): void {
        let holder: number;
        const handledYear = location === ViewLocation.CURRENT ? this.viewYear : this.viewYear + 1;

        // ????E 1 ???E?????E?E??
        if (this.colorLevel === this.structure[currentLayer + 1]) {
            switch (currentLayer) {
                case 0:
                    holder = handledYear;
                    break;
                case 1:
                    if (location === ViewLocation.CURRENT) holder = this.viewMonth;
                    else if (location === ViewLocation.PREV) holder = this.viewMonth - 1;
                    else holder = this.viewMonth + 1;
                    break;
                case 2:
                    holder = this.date;
                    break;
                default:
                    holder = handledYear;
                    currentLayer = 0;
                    break;
            }
        } else {
            switch (currentLayer) {
                case 0:
                    holder = this.viewYear;
                    break;
                case 1:
                    holder = this.viewMonth;
                    break;
                case 2:
                    holder = this.date;
                    break;
                default:
                    holder = this.viewYear;
                    currentLayer = 0;
                    break;
            }
        }

        if (Object.prototype.hasOwnProperty.call(holders, holder)) {
            const nested = holders[holder];
            if (Array.isArray(nested)) {
                nested.forEach((cell) => this.colorCell(cell, location, currentLayer));
                return;
            }
            currentLayer++;
            this.colorNode(nested as Record<string, any>, location, currentLayer);
        }
    }

    private colorCell(cell: any, location: ViewLocation, layer: number): void {
        const data: string | number =
            typeof cell === 'object' && cell !== null
                ? Object.keys(cell as object)[0]
                : (cell as string | number);
        const $target = this.$view.children().filter((_idx: number, elm: Element) => {
            const $elm = jq(elm);
            const view = String($elm.data('view') ?? '');
            if (this.structure[layer] === this.YEARS) {
                return (
                    $elm.text() === this.defaultMonths[Number(data) - 1]
                    && ((location === ViewLocation.PREV && view.indexOf('prev') !== -1)
                        || (location === ViewLocation.NEXT && view.indexOf('next') !== -1)
                        || (location === ViewLocation.CURRENT
                            && view.indexOf('prev') === -1
                            && view.indexOf('next') === -1))
                );
            }
            if (this.structure[layer] === this.MONTHS) {
                return (
                    $elm.text() === String(data)
                    && ((location === ViewLocation.PREV && view.indexOf('prev') !== -1)
                        || (location === ViewLocation.NEXT && view.indexOf('next') !== -1)
                        || (location === ViewLocation.CURRENT
                            && view.indexOf('prev') === -1
                            && view.indexOf('next') === -1))
                );
            }
            if (layer === -1) {
                return $elm.text() === String(data);
            }
            return false;
        });
        if ($target.length > 0) {
            const cssClass =
                typeof cell === 'object'
                && cell !== null
                && (cell as Record<string, string>)[String(data)] !== undefined
                    ? (cell as Record<string, string>)[String(data)]
                    : this.defaultCss;
            $target.addClass(cssClass);
        }
    }

    private _beforeShow(): void {
        this.options = this.$input.data(this.NAMESPACE).options;
        this.setColorLevel();
        this.defaultMonths = (this.options?.monthsShort as string[]) ?? [];
        const text = String(this.$input.val() ?? '');
        const parsedTextTime = this.parseDate(text);
        if (parsedTextTime !== undefined && parsedTextTime.month === 2) {
            this.viewYear = this.year = parsedTextTime.year;
            this.viewMonth = this.month = parsedTextTime.month;
            this.date = parsedTextTime.date ?? 0;
        } else {
            const initValue = this.$input.datepicker('getDate', true);
            const viewTime = this.$input.data(this.NAMESPACE).viewDate as Date;
            this.viewYear = viewTime.getFullYear();
            this.viewMonth = viewTime.getMonth() + 1;
            const parsedTime = this.parseDate(String(initValue ?? ''));
            if (parsedTime !== undefined) {
                this.year = parsedTime.year;
                this.month = parsedTime.month;
                this.date = parsedTime.date ?? 0;
            } else return;
        }

        let layer = 0;
        if (this.colorLevel === this.YEARS) layer = 0;
        else if (this.colorLevel === this.MONTHS) layer = 1;
        else if (this.colorLevel === this.DAYS) layer = 2;

        this.$view = this.getView(layer);
        this.$currentView = this.getView(layer, true);
        // ???????
        if (this.selectedView === this.MONTHS) {
            if (this.viewMonth < this.fiscalMonth) this.viewYear--;
            this.fillFiscalMonthsInYear();
        }
        this.color();
        if (this.selectedView === this.MONTHS && this.allowPickMonth()) {
            if (this.viewMonth < this.fiscalMonth && this.viewYear === this.year) this.clearPicked();
            this.pickMonth();
        } else if (this.selectedView === this.DAYS && this.allowPickDate()) {
            this.pickDate();
        }
        this.applyViLabels();
    }

    private attachJumpHandlers(): this {
        if (isNullOrUndefined(this.$prev) || isNullOrUndefined(this.$next)) return this;
        if (!this.$prev.length || !this.$next.length) return this;

        this.$prev.off(this.EVENT_CLICK, this._prevJumpHandler);
        this.$next.off(this.EVENT_CLICK, this._nextJumpHandler);
        this.$prev.on(this.EVENT_CLICK, this._prevJumpHandler);
        this.$next.on(this.EVENT_CLICK, this._nextJumpHandler);
        return this;
    }

    private detachJumpHandlers(): void {
        this.$prev?.off(this.EVENT_CLICK, this._prevJumpHandler);
        this.$next?.off(this.EVENT_CLICK, this._nextJumpHandler);
    }

    private onPrevJump(): void {
        const clickTimeButtons = this.jumpClickTimeButtons;
        if (clickTimeButtons == 0) {
            this.addTime(-1);
            return;
        }
        if (this.isBackDone) {
            this.addTime(-1);
            this.isBackDone = false;
        } else {
            return;
        }
        window.setTimeout(() => {
            this.isBackDone = true;
        }, clickTimeButtons);
    }

    private onNextJump(): void {
        const clickTimeButtons = this.jumpClickTimeButtons;
        if (clickTimeButtons == 0) {
            this.addTime(1);
            return;
        }
        if (this.isNextDone) {
            this.addTime(1);
            this.isNextDone = false;
        } else {
            return;
        }
        window.setTimeout(() => {
            this.isNextDone = true;
        }, clickTimeButtons);
    }
}

/** ?????????E?Eindow.nts.uk ?EregisterNtsUkGlobals ?????????E?E*/
export const common_ui_datepicker_datepicker_normalizer = {
    DatePickerNormalizer,
} as const;
