/// <reference path="../generic.d.ts/jquery.d.ts" />
/// <reference path="../generic.d.ts/jquery.steps.d.ts" />
/// <reference path="../generic.d.ts/igniteui.d.ts" />
/// <reference path="../generic.d.ts/jqueryui.d.ts" />
/// <reference path="../generic.d.ts/knockout.d.ts" />
/// <reference path="../generic.d.ts/knockout.mapping.d.ts" />
/// <reference path="../generic.d.ts/lodash.d.ts" />
/// <reference path="../generic.d.ts/moment.d.ts" />
/// <reference path="../generic.d.ts/require.d.ts" />
/// <reference path="../ui/viewcontext.d.ts" />
declare module nts.uk.util {
    class browser {
        static get portrait(): boolean;
        static get landscapse(): boolean;
        static get mobile(): boolean;
        static get tablet(): boolean;
        static get safari(): boolean;
        static get ipad(): boolean;
        static get isZooming(): boolean;
        /**
         * Mobile and portrait
         */
        static get mp(): boolean;
        /**
         * Mobile and landscapse
         */
        static get ml(): boolean;
        static get ios(): boolean;
        static get width(): number;
        static get height(): number;
        static set tabletWidth(wv: any);
        static get version(): string;
        static get private(): JQueryPromise<boolean>;
        static adjustView(): void;
        private static checkNotError;
        private static fixViewIpad9;
    }
}
declare const b: typeof nts.uk.util.browser;
declare module nts.uk.ntsNumber {
    var trunc: (value: number) => number;
    function applyFormat(format: string, target: string, formatter: NumberFormatter): any;
    class NumberFormatter {
        numberSeparate(target: string): any;
        isNumberFormat(format: string): boolean;
    }
    function getFormatter(): NumberFormatter;
}
declare module nts.uk {
    module KeyCodes {
        const Tab = 9;
        const Enter = 13;
        const Ctrl = 17;
        const NotValueKeys: number[];
    }
    module util {
        /**
         * Get parent.
         */
        function getParent(): Window;
        /**
         * Get top.
         */
        function getTop(): any;
        /**
         * Get top frame.
         */
        function getTopFrame(frames: any, idx: number): any;
        class TreeObject {
            value: string;
            isOperator: boolean;
            children: Array<TreeObject>[];
            index: number;
            constructor(value?: string, children?: Array<TreeObject>[], index?: number, isOperator?: boolean);
        }
        /**
         * Like Java Optional
         */
        module optional {
            class Optional<V> {
                value: V;
                constructor(value: V);
                ifPresent(consumer: (value: V) => void): this;
                ifEmpty(action: () => void): this;
                map<M>(mapper: (value: V) => M): Optional<M>;
                isPresent(): boolean;
                get(): V;
                orElse(stead: V): V;
                orElseThrow(errorBuilder: () => Error): void;
            }
        }
        class Range {
            start: number;
            end: number;
            constructor(start: number, end: number);
            contains(value: number): boolean;
            greaterThan(value: number): boolean;
            greaterThanOrEqualTo(value: number): boolean;
            lessThan(value: number): boolean;
            lessThanOrEqualTo(value: number): boolean;
            distanceFrom(value: number): number;
        }
        module value {
            class DefaultValue {
                static RESET_EVT: string;
                onReset($control: JQuery, koValue: (data?: any) => any): this;
                applyReset($control: JQuery, koValue: (data?: any) => any): any;
                asDefault($control: JQuery, koValue: (data?: any) => any, defaultValue: any, immediateApply: boolean): void;
            }
        }
        module accessor {
            class AccessorDefine {
                obj: any;
                constructor(obj: any);
                get(name: string, func: () => any): this;
            }
        }
        module exception {
        }
    }
    class WebStorageWrapper {
        private nativeStorage;
        constructor(nativeStorage: Storage);
        key(index: number): string;
        setItem(key: string, value: string): void;
        setItemAsJson(key: string, value: any): void;
        containsKey(key: string): boolean;
        getItem(key: string): util.optional.Optional<string>;
        getItemAsJson(key: string): util.optional.Optional<any>;
        getItemAsJsonAndRemove(key: string): util.optional.Optional<any>;
        getItemAndRemove(key: string): util.optional.Optional<string>;
        removeItem(key: string): void;
        clear(): void;
    }
    /**
     * Utilities about jquery deferred
     */
    module deferred {
        module repeater {
            interface IConfiguration {
                /**
                 * Set task returns JQueryPromise.
                 */
                task(taskFunction: () => JQueryPromise<any>): IConfiguration;
                /**
                 * Set condition to repeat task.
                 */
                while(whileCondition: (taskResult: any) => boolean): IConfiguration;
                after(runAfterMilliseconds: number): IConfiguration;
                /**
                 * Set pause time as milliseconds.
                 */
                pause(pauseMilliseconds: number): IConfiguration;
            }
        }
    }
    module resource {
        function getMessageObj(messageId: string, params?: any[]): {
            message: string;
            messageId: string;
        };
    }
    var sessionStorage: WebStorageWrapper;
    var localStorage: WebStorageWrapper;
    module characteristics {
        const LoginMode: {
            /** é€šå¸¸ãƒ­ã‚°ã‚¤ãƒ³ãƒšãƒ¼ã‚¸ã‹ã‚‰ã®ãƒ­ã‚°ã‚¤ãƒ³ */
            readonly NORMAL: "normal";
            /** WindowsLogOn */
            readonly ADSSO: "adsso";
            /** è‡ªå‹•SAMLèªè¨¼ */
            readonly AUTO_SAML: "autoSaml";
        };
    }
    module types {
    }
    module cookie {
        function get(name: string): util.optional.Optional<any>;
        function remove(name: string, attr: any): void;
        function asMap(): any;
    }
}
declare module nts.uk {
    module format {
        interface IFormatter {
            format(source: any): string;
        }
        interface IFormatterOption {
            constraintName: string;
        }
        class NoFormatter implements format.IFormatter {
            format(source: any): string;
        }
    }
    module text {
        function employeeCode(text: string): {
            probe: boolean;
            messageId: string;
        };
        /**
         * Type of characters
         */
        class CharType {
            viewName: string;
            width: number;
            validator: (text: string) => any;
            constructor(viewName: string, width: number, validator: (text: string) => any);
            validate(text: string): ui.validation.ValidationResult;
            buildConstraintText(maxLength: number): string;
            getViewLength(length: any): number;
        }
        class StringFormatter implements format.IFormatter {
            args: any;
            constructor(args: any);
            format(source: any): string;
        }
        class NumberFormatter implements format.IFormatter {
            option: any;
            constructor(option: any);
            format(source: any): string;
        }
        class TimeFormatter implements format.IFormatter {
            option: any;
            constructor(option: any);
            format(source: any): string;
        }
        class TimeWithDayFormatter implements format.IFormatter {
            option: any;
            constructor(option: any);
            format(source: any): string;
        }
        class NumberUnit {
            unitID: string;
            unitText: string;
            language: string;
            position: string;
            constructor(unitID: string, unitText: string, position: string, language?: string);
        }
    }
}
declare module nts.uk.time {
    function today(): moment.Moment;
    function now(): moment.Moment;
    class JapanYear {
        empire: string;
        year: number;
        constructor(empire: string, year: number);
        getEmpire(): string;
        getYear(): number;
        toString(): string;
    }
    class JapanYearMonth extends JapanYear {
        month: number;
        constructor(empire: string, year: number, month: number);
        getMonth(): number;
        toString(): string;
    }
    class JapanDate extends JapanYearMonth {
        date: number;
        constructor(empire: string, year: number, month: number, date: any);
        getDate(): number;
        toString(): string;
    }
    abstract class ParseResult {
        success: boolean;
        constructor(success: any);
        abstract format(): any;
        abstract toValue(): any;
        abstract getMsg(): any;
    }
    class ResultParseTime extends ParseResult {
        minus: boolean;
        hours: number;
        minutes: number;
        msg: string;
        constructor(success: any, minus?: any, hours?: any, minutes?: any, msg?: any);
        static succeeded(minus: any, hours: any, minutes: any): time.ResultParseTime;
        static failed(): time.ResultParseTime;
        format(): string;
        toValue(): number;
        getMsg(): string;
    }
    class ResultParseTimeWithSecond extends ResultParseTime {
        second: number;
        constructor(success: any, minus?: any, hours?: any, minutes?: any, second?: any, msg?: any);
        static succeeded(minus: any, hours: any, minutes: any, second: any): ResultParseTimeWithSecond;
        static failed(): ResultParseTimeWithSecond;
        format(): string;
        toValue(): number;
        getMsg(): string;
    }
    function parseTimeWithSecond(time: any, isMinutes?: boolean): ResultParseTimeWithSecond;
    class ResultParseYearMonth extends ParseResult {
        year: number;
        month: number;
        msg: string;
        constructor(success: any, msg?: any, year?: any, month?: any);
        static succeeded(year: any, month: any): time.ResultParseYearMonth;
        static failed(msg?: any): time.ResultParseYearMonth;
        format(): string;
        toValue(): number;
        getMsg(): string;
    }
    class ResultParseTimeOfTheDay extends ParseResult {
        hour: number;
        minute: number;
        msg: string;
        constructor(success: any, msg?: any, hour?: any, minute?: any);
        static succeeded(hour: any, minute: any): time.ResultParseTimeOfTheDay;
        static failed(msg?: any): time.ResultParseTimeOfTheDay;
        format(): string;
        toValue(): number;
        getMsg(): string;
    }
    class ResultParseYearMonthDate extends ParseResult {
        year: number;
        month: number;
        date: number;
        msg: string;
        constructor(success: any, msg?: any, year?: any, month?: any, date?: any);
        static succeeded(year: any, month: any, date: any): time.ResultParseYearMonthDate;
        static failed(msg?: any): time.ResultParseYearMonthDate;
        format(): string;
        toValue(): number;
        getMsg(): string;
    }
    class MomentResult extends ParseResult {
        momentObject: moment.Moment;
        min: moment.Moment;
        max: moment.Moment;
        outputFormat: string;
        msg: string;
        msgID: string;
        params: Array<string>;
        constructor(momentObject: moment.Moment, outputFormat?: string);
        succeeded(): void;
        failed(msg?: string): void;
        failedWithMessegeId(msgID?: string, params?: Array<string>): void;
        format(): string;
        toValue(): moment.Moment;
        systemMin(): moment.Moment;
        systemMax(): moment.Moment;
        toNumber(outputFormat?: string): number;
        getMsg(): string;
        getEmsg(name?: string): string;
        getMsgID(): string;
    }
    class DateTimeFormatter {
        shortYmdPattern: RegExp;
        shortYmdwPattern: RegExp;
        shortYmPattern: RegExp;
        shortMdPattern: RegExp;
        longYmdPattern: RegExp;
        longYmdwPattern: RegExp;
        longFPattern: RegExp;
        longJmdPattern: RegExp;
        longJmPattern: RegExp;
        fullDateTimeShortPattern: RegExp;
        timeShortHmsPattern: RegExp;
        timeShortHmPattern: RegExp;
        days: string[];
        shortYmd(date: string): string;
        shortYmdw(date: string): string;
        shortYm(date: string): string;
        shortMd(date: string): string;
        longYmd(date: string): string;
        longYmdw(date: string): string;
        toLongJpDate(d: Date): string;
        longF(date: string): string;
        longJmd(date: string): string;
        longJm(date: string): string;
        fullJapaneseDateOf(date: string): string;
        fiscalYearOf(date: Date): number;
        dateOf(dateTime: string): string;
        timeOf(dateTime: string): string;
        timeShortHm(time: string): string;
        timeShortHms(time: string): string;
        clockShortHm(time: string): string;
        fullDateTimeShort(dateTime: string): string;
        format(date: string): string;
    }
}
declare module nts.uk.time {
    module format {
        type DateFormatId = "Short_YMD" | "Short_YMDW" | "Short_YM" | "Short_MD" | "Short_D" | "Short_W" | "Short_MDW" | "Long_YMD" | "Long_YMDW" | "Long_YM" | "Long_MD" | "Long_F" | "Long_JMD" | "Long_JM";
        type DateTimeFormatId = "DateTime_Short_YMDHMS";
        type DurationHmsFormatId = "Time_Short_HMS";
        type FormatId = DateFormatId | DateTimeFormatId | minutesBased.duration.DurationFormatId | minutesBased.clock.ClockFormatId;
    }
}
declare module nts.uk.time {
    module minutesBased {
        const MINUTES_IN_DAY: number;
        interface MinutesBasedTime<T> extends Number {
            isNegative: boolean;
            asMinutes: number;
            minutePart: number;
            minutePartText: string;
            typeName: string;
        }
    }
}
declare module nts.uk.time.minutesBased {
    module duration {
        class ResultParseMiuntesBasedDuration extends time.ParseResult {
            minus: boolean;
            hours: number;
            minutes: number;
            msg: string;
            constructor(success: any, minus?: any, hours?: any, minutes?: any, msg?: any);
            format(): string;
            toValue(): number;
            getMsg(): string;
            static succeeded(minus: any, hours: any, minutes: any): duration.ResultParseMiuntesBasedDuration;
            static failed(): duration.ResultParseMiuntesBasedDuration;
        }
        type DurationFormatId = "Time_Short_HM";
        interface DurationMinutesBasedTime extends MinutesBasedTime<DurationMinutesBasedTime> {
            asHoursDouble: number;
            asHoursInt: number;
            text: string;
            formatById(formatId: DurationFormatId): string;
        }
    }
}
declare module nts.uk.time.minutesBased {
    module clock {
        enum DayAttr {
            THE_PREVIOUS_DAY = 0,
            THE_PRESENT_DAY = 1,
            THE_NEXT_DAY = 2,
            TWO_DAY_LATER = 3
        }
        namespace DayAttr {
        }
        type ClockFormatId = "Clock_Short_HM" | "ClockDay_Short_HM";
        interface ClockMinutesBasedTime extends MinutesBasedTime<ClockMinutesBasedTime> {
            daysOffset: number;
            hourPart: number;
            minutePart: number;
            dayAttr: DayAttr;
            clockTextInDay: string;
            formatById(formatId: ClockFormatId): string;
        }
        /**
         * create new instance
         */
        function create(daysOffset: number, hourPart: number, minutePart: number): ClockMinutesBasedTime;
        function create(minutesFromZeroOclock: number): ClockMinutesBasedTime;
    }
}
declare module nts.uk.time.minutesBased.clock {
    module dayattr {
        const MAX_VALUE: TimeWithDayAttr;
        const MIN_VALUE: TimeWithDayAttr;
        enum DayAttr {
            THE_PREVIOUS_DAY = 0,
            THE_PRESENT_DAY = 1,
            THE_NEXT_DAY = 2,
            TWO_DAY_LATER = 3
        }
        class ResultParseTimeWithDayAttr {
            success: boolean;
            asMinutes: number;
            constructor(success: boolean, asMinutes?: number);
            static succeeded(asMinutes: number): ResultParseTimeWithDayAttr;
            static failed(): ResultParseTimeWithDayAttr;
        }
        interface TimeWithDayAttr extends ClockMinutesBasedTime {
            dayAttr: DayAttr;
            fullText: string;
            shortText: string;
        }
    }
}
declare module nts.uk.time {
    module secondsBased {
        const SECOND_IN_MINUTE = 60;
        const MINUTE_IN_HOUR = 60;
        const HOUR_IN_DAY = 24;
        const SECOND_IN_HOUR: number;
        const SECOND_IN_DAY: number;
        interface SecondsBasedTime<T> extends Number {
            isNegative: boolean;
            asMinutes: number;
            asSeconds: number;
            minutePart: number;
            minutePartText: string;
            secondPart: number;
            secondPartText: string;
            typeName: string;
        }
        function createBase(timeAsSeconds: number): SecondsBasedTime<any>;
    }
}
declare module nts.uk.time.secondsBased {
    module duration {
        class ResultParseSecondsBasedDuration extends time.ParseResult {
            minus: boolean;
            hours: number;
            minutes: number;
            seconds: number;
            msg: string;
            constructor(success: any, minus?: any, hours?: any, minutes?: any, seconds?: any, msg?: any);
            format(): string;
            toValue(): number;
            getMsg(): string;
            static succeeded(minus: any, hours: any, minutes: any, seconds: any): ResultParseSecondsBasedDuration;
            static failed(): ResultParseSecondsBasedDuration;
        }
        function parseString(source: string): ResultParseSecondsBasedDuration;
        type DurationFormatId = "Time_Short_HMS";
        interface DurationSecondsBasedTime extends SecondsBasedTime<DurationSecondsBasedTime> {
            asHoursDouble: number;
            asHoursInt: number;
            text: string;
            formatById(formatId: DurationFormatId): string;
        }
        function create(timeAsSeconds: number): DurationSecondsBasedTime;
    }
}
declare module nts.uk.time.secondsBased {
    module clock {
        type ClockFormatId = "Clock_Short_HMS";
        interface ClockSecondsBasedTime extends SecondsBasedTime<ClockSecondsBasedTime> {
            daysOffset: number;
            hourPart: number;
            minutePart: number;
            secondPart: number;
            clockTextInDay: string;
            formatById(formatId: ClockFormatId): string;
        }
        /**
         * create new instance
         */
        function create(daysOffset: number, hourPart: number, secondPart: number, secondPart: number): ClockSecondsBasedTime;
        function create(secondsFromZeroOclock: number): ClockSecondsBasedTime;
    }
}
declare module nts.uk.request {
    var STORAGE_KEY_TRANSFER_DATA: string;
    var MENU_SET_KEY: string;
    var IS_FROM_MENU: string;
    type WebAppId = 'comjs' | 'com' | 'pr' | 'at' | 'hr' | 'cloud';
    const WEB_APP_NAME: {
        comjs: string;
        com: string;
        pr: string;
        at: string;
        hr: string;
        cloud: string;
        mobile: string;
    };
    class QueryString {
        items: {
            [key: string]: any;
        };
        constructor();
        static parseUrl(url: string): QueryString;
        static build(entriesObj: {
            [key: string]: any;
        }): request.QueryString;
        get(key: string): any;
        set(key: string, value: any): void;
        remove(key: string): void;
        mergeFrom(otherObj: QueryString): void;
        count(): number;
        hasItems(): boolean;
        serialize(): string;
    }
    /**
     * URL and QueryString
     */
    class Locator {
        rawUrl: string;
        queryString: QueryString;
        isFromMenu: boolean;
        constructor(url: string);
        serialize(): string;
        mergeRelativePath(relativePath: any): request.Locator;
    }
    module subSession {
        let currentId: any;
        function getAliveIds(): string[];
    }
    function ajax(path: string, data?: any, options?: any): any;
    function syncAjax(path: string, data?: any, options?: any): any;
    function exportLog(data: any): JQueryPromise<any>;
    module asyncTask {
    }
    module file {
        function liveViewUrl(fileId: string): string;
        function liveViewImageUrl(fileId: string): string;
    }
    function liveViewImage(fileId: string): string;
    module specials {
        module errorPages {
            function stopUse(): void;
        }
    }
    function jumpToNewWindow(path: string, data?: any): any;
    function jumpFromDialogOrFrame(path: string, data?: any): any;
    function jump(path: string, data?: any): any;
    module login {
        function keepUsedLoginPage(webAppId: WebAppId, path: string): any;
        function jumpToUsedSSOLoginPage(): void;
        function jumpToUsedAutoSAMLLoginPage(): void;
    }
    function jumpToSettingPersonalPage(): void;
    module location {
        var current: Locator;
        var appRoot: Locator;
        var siteRoot: Locator;
        var ajaxRootDir: string;
        var currentAppId: WebAppId;
    }
}
declare module nts.uk.ui {
    export interface WindowSize {
        width: number;
        height: number;
    }
    export interface RootViewModel {
        kiban: KibanViewModel;
        content: nts.uk.ui.vm.ViewModel;
        errors: {
            isEmpty: KnockoutComputed<boolean>;
        };
    }
    /** Event to notify document ready to initialize UI. */
    export const documentReady: JQueryCallback;
    /** Event to notify ViewModel built to bind. */
    export const viewModelBuilt: JQueryCallback;
    /** Event to notify ViewModel applied bindings. */
    export const viewModelApplied: JQueryCallback;
    class KibanViewModel {
        title: KnockoutComputed<string>;
        systemName: KnockoutObservable<string>;
        programName: KnockoutObservable<string>;
        errorDialogViewModel: errors.ErrorsViewModel;
        mode: KnockoutObservable<'view' | 'modal'>;
        size: KnockoutObservable<WindowSize>;
        header: KnockoutObservable<boolean | null>;
        notification: KnockoutObservable<string>;
        constructor();
        initErrorModel(dialogOptions?: any): void;
    }
    export const _viewModel: RootViewModel | null;
    export module init {
    }
    export {};
}
declare module nts.uk.ui.validation {
    interface IValidator {
        validate(inputText: string, option?: any): ValidationResult;
    }
    class NoValidator {
        validate(inputText: string, option?: any): ValidationResult;
    }
    class ValidationResult {
        isValid: boolean;
        parsedValue: any;
        errorMessage: string;
        errorCode: string;
        fail(errorMessage: any, errorCode: string): void;
        success(parsedValue: any): void;
    }
    class DepartmentCodeValidator implements IValidator {
        name: string;
        constraint: any;
        charType: nts.uk.text.CharType;
        required: boolean;
        constructor(name: string, primitiveValueName: string, option?: any);
        validate(inputText: string, option?: any): ValidationResult;
    }
    class WorkplaceCodeValidator implements IValidator {
        name: string;
        constraint: any;
        charType: nts.uk.text.CharType;
        required: boolean;
        constructor(name: string, primitiveValueName: string, option?: any);
        validate(inputText: string, option?: any): ValidationResult;
    }
    class PostCodeValidator implements IValidator {
        name: string;
        constraint: any;
        charType: nts.uk.text.CharType;
        required: boolean;
        constructor(name: string, primitiveValueName: string, option?: any);
        validate(inputText: string, option?: any): ValidationResult;
    }
    class PunchCardNoValidator implements IValidator {
        name: string;
        constraint: any;
        charType: nts.uk.text.CharType;
        required: boolean;
        constructor(name: string, primitiveValueName: string, option?: any);
        validate(inputText: string, option?: any): ValidationResult;
    }
    class EmployeeCodeValidator implements IValidator {
        name: string;
        constraint: any;
        charType: text.CharType;
        options: any;
        constructor(name: string, options?: any);
        validate(inputText: string): ValidationResult;
    }
    class StringValidator implements IValidator {
        name: string;
        constraint: any;
        charType: nts.uk.text.CharType;
        required: boolean;
        constructor(name: string, primitiveValueName: string, option?: any);
        validate(inputText: string, option?: any): ValidationResult;
    }
    class OutputCellValidator implements IValidator {
        name: string;
        constraint: any;
        charType: nts.uk.text.CharType;
        required: boolean;
        constructor(name: string, primitiveValueName: string, option?: any);
        validate(inputText: string, option?: any): ValidationResult;
    }
    class OutputColumnValidator implements IValidator {
        name: string;
        constraint: any;
        charType: nts.uk.text.CharType;
        required: boolean;
        constructor(name: string, primitiveValueName: string, option?: any);
        validate(inputText: string, option?: any): ValidationResult;
    }
    class NumberValidator implements IValidator {
        name: string;
        constraint: any;
        option: any;
        constructor(name: string, primitiveValueName: string, option: any);
        validate(inputText: string): ValidationResult;
    }
    class TimeValidator implements IValidator {
        name: string;
        constraint: any;
        outputFormat: string;
        inputFormat: string;
        required: boolean;
        valueType: string;
        mode: string;
        acceptJapaneseCalendar: boolean;
        defaultValue: string;
        constructor(name: string, primitiveValueName: string, option?: any);
        validate(inputText: string): any;
    }
    class TimeWithDayValidator implements IValidator {
        name: string;
        constraint: any;
        required: boolean;
        constructor(name: string, primitiveValueName: string, option?: any);
        validate(inputText: string): any;
    }
    interface ConstraintDescriptor {
        itemCode: string;
        required?: boolean;
    }
    interface StringConstraintDescriptor extends ConstraintDescriptor {
        maxLength: number;
        charType: string;
        paddingCharacter: string;
        isPaddingLeft: boolean;
        isPadding: boolean;
        stringExpression: string;
    }
    interface NumericConstraintDescriptor extends ConstraintDescriptor {
        min: number;
        max: number;
        valueType: string;
        mantissaMaxLength: number;
    }
    interface TimeConstraintDescriptor extends ConstraintDescriptor {
        min: string;
        max: string;
        valueType: string;
    }
}
declare module nts.uk.ui.errors {
    interface ErrorListItem {
        errorCode: string;
        /** OBSOLATE! using messageText instead */
        messageText?: string;
        message?: any;
        location?: string;
        tab?: string;
        $control?: JQuery;
        businessError?: boolean;
    }
    interface ErrorMessage {
        message: string;
        messageId?: string;
        parameterIds?: string[];
    }
    interface GridCellError {
        grid: JQuery;
        rowId: any;
        columnKey: string;
        message: string;
    }
    class ErrorsViewModel {
        title: string;
        occurs: KnockoutComputed<boolean>;
        displayErrors: KnockoutComputed<ErrorListItem[] | GridCellError[]>;
        errors: KnockoutObservableArray<ErrorListItem>;
        gridErrors: KnockoutObservableArray<GridCellError>;
        forGrid: KnockoutObservable<boolean>;
        option: KnockoutObservable<any>;
        allResolved: JQueryCallback;
        allCellsResolved: JQueryCallback;
        constructor(dialogOptions?: JQueryUI.DialogOptions & {
            forGrid?: boolean;
        });
        initErrorModel(dialogOptions?: JQueryUI.DialogOptions & {
            forGrid?: boolean;
        }): void;
        closeButtonClicked(): void;
        open(): void;
        hide(): void;
        addError(error: ErrorListItem): void;
        hasError(): boolean;
        clearError(): void;
        removeErrorByElement($element: JQuery): void;
        removeErrorByCode($element: JQuery, errorCode: string): void;
        removeKibanError($element: JQuery): void;
        getErrorByElement($element: JQuery): ErrorListItem[];
        addCellError(error: GridCellError): void;
        removeCellError($grid: JQuery, rowId: any, columnKey: string): void;
        gridHasError(): boolean;
        clearGridErrors(): void;
        sameCells(one: GridCellError, other: GridCellError): boolean;
        stashMemento(): ErrorViewModelMemento;
        restoreFrom(memento: ErrorViewModelMemento): void;
    }
    class ErrorViewModelMemento {
        errors: ErrorListItem[];
        gridErrors: GridCellError[];
        option: any;
        allResolved: JQueryCallback;
        allCellsResolved: JQueryCallback;
        errorElements: JQuery;
        setErrors(errors: ErrorListItem[]): void;
        setGridErrors(gridErrors: GridCellError[]): void;
        setErrorElements(): void;
        restoreErrorElements(): void;
    }
    class ErrorHeader {
        name: string;
        text: string;
        width: any;
        visible: boolean;
        constructor(name: string, text: string, width: any, visible: boolean);
    }
    function clearAllGridErrors(): void;
}
declare module nts.uk.ui {
    module toBeResource {
        const yes = "\u306F\u3044";
        const no = "\u3044\u3044\u3048";
        const cancel = "\u30AD\u30E3\u30F3\u30BB\u30EB";
        const close = "\u9589\u3058\u308B";
        const info = "\u60C5\u5831";
        const warn = "\u8B66\u544A";
        const error = "\u30A8\u30E9\u30FC";
        const confirm = "\u78BA\u8A8D";
        const unset = "\u672A\u8A2D\u5B9A";
        const errorContent = "\u30A8\u30E9\u30FC\u5185\u5BB9";
        const errorCode = "\u30A8\u30E9\u30FC\u30B3\u30FC\u30C9";
        const errorList = "\u30A8\u30E9\u30FC\u4E00\u89A7";
        const errorPoint = "\u30A8\u30E9\u30FC\u7B87\u6240";
        const errorDetail = "\u30A8\u30E9\u30FC\u8A73\u7D30";
        const tab = "\u30BF\u30D6";
        const plzWait = "\u304A\u5F85\u3061\u304F\u3060\u3055\u3044";
        const targetNotFound = "\u5BFE\u8C61\u30C7\u30FC\u30BF\u304C\u3042\u308A\u307E\u305B\u3093";
        const clear = "\u89E3\u9664";
        const searchBox = "\u691C\u7D22\u30C6\u30AD\u30B9\u30C8\u30DC\u30C3\u30AF\u30B9";
        const addNewRow = "\u65B0\u898F\u884C\u306E\u8FFD\u52A0";
        const deconsteRow = "\u884C\u306E\u524A\u9664";
        const selectMenu = "\u30E1\u30CB\u30E5\u30FC\u9078\u629E";
        const manual = "\u30DE\u30CB\u30E5\u30A2\u30EB";
        const logout = "\u30ED\u30B0\u30A2\u30A6\u30C8";
        const settingPersonal = "\u500B\u4EBA\u60C5\u5831\u306E\u8A2D\u5B9A";
        const weekDaysShort: string[];
        const searchByCodeName = "\u30B3\u30FC\u30C9\u30FB\u540D\u79F0\u3067\u691C\u7D22\u30FB\u30FB\u30FB";
        const search = "\u691C\u7D22";
        const filter = "\u7D5E\u308A\u8FBC\u307F";
        const code = "\u30B3\u30FC\u30C9";
        const codeAndName = "\u30B3\u30FC\u30C9\uFF0F\u540D\u79F0";
        const alphabet = "\u534A\u89D2\u82F1\u5B57";
        const alphaNumeric = "\u534A\u89D2\u82F1\u6570\u5B57";
        const katakana = "\u30AB\u30BF\u30AB\u30CA";
        const kana = "\u30AB\u30CA";
        const otherColors = "\u305D\u306E\u4ED6\u306E\u8272";
        const hide = "\u96A0\u3059";
        const decide = "\u78BA\u5B9A";
        const refer = "\u53C2\u7167";
        const selectViewArea = "\u8868\u793A\u30A8\u30EA\u30A2\u3092\u9078\u629E\u3059\u308B";
        const showInsideAreaToMain = "\u306E\u30A8\u30EA\u30A2\u5185\u3092\u30E1\u30A4\u30F3\u753B\u9762\u306B\u8868\u793A\u3057\u307E\u3059\u3002";
        const dragAndDropToChangeArea = "\u30DE\u30A6\u30B9\u306E\u30C9\u30E9\u30C3\u30B0\uFF06\u30C9\u30ED\u30C3\u30D7\u3067\u30A8\u30EA\u30A2\u3092\u5909\u66F4\u3067\u304D\u307E\u3059\u3002";
        const invalidImageData = "\u4E0D\u6B63\u306A\u753B\u50CF\u30C7\u30FC\u30BF\u3067\u3059\u3002";
        const legendExample = "\u51E1\u4F8B";
    }
    function writeViewConstraint(constraint: any): void;
    const confirmSave: (dirtyChecker: DirtyChecker) => void;
    /**
     * Block UI Module
     * Using for blocking UI when action in progress
     */
    module block {
        function invisibleElement(element: any): void;
        function clearElement(element: any): void;
    }
    class DirtyChecker {
        targetViewModel: KnockoutObservable<any>;
        initialState: string;
        constructor(targetViewModelObservable: KnockoutObservable<any>);
        getCurrentState(): string;
        reset(): void;
        isDirty(): boolean;
    }
    module keyboardStream {
        function lastKey(): {
            code: number;
            time: Date;
        };
        function wasKeyDown(keyCode: number, millisToExpire: number): boolean;
    }
    module loginAlert {
        var LOGIN_SYSTEM: string;
        var LOGIN_ALERT: string;
        var LOGIN_CURRENT: string;
        function loginMark(): void;
        function initAlertSystem(): LoginAlertSystem;
        class LoginAlertSystem {
            loginMark: number;
            const LOGIN_PAGE: string[];
            const DIALOG_KDP002: string[];
            const urlKDP: string[];
            constructor();
            getLoginInfo(): any;
            initSystem(): void;
            isLoginPageNow(): boolean;
            checkDialogKDP002(): boolean;
            getMainContext(): any;
        }
    }
}
declare module nts.uk.ui {
    module windows {
        let iframeNameCounter: number;
        /**
         * Main or Sub Window(dialog)
         */
        class ScreenWindow {
            id: string;
            isRoot: boolean;
            parent: ScreenWindow;
            globalContext: any;
            $dialog: JQuery;
            $iframe: JQuery;
            onClosedHandler: () => void;
            onOpenedHandler: () => void;
            constructor(id: string, isRoot: boolean, parent: ScreenWindow);
            static createMainWindow(): windows.ScreenWindow;
            static createSubWindow(parent: ScreenWindow): windows.ScreenWindow;
            setGlobal(globalContext: any): void;
            setTitle(newTitle: string): void;
            setHeight(height: string | number): void;
            setWidth(width: string | number): void;
            setSize(height: string | number, width: string | number): void;
            setupAsDialog(path: string, options: any): void;
            build$dialog(options: any): void;
            onClosed(callback: () => void): void;
            onOpened(callback: () => void): void;
            close(): void;
            dispose(): void;
            resizeDialog(target: Window, $dialog: JQuery): void;
            changePositionOfError($dialog: JQuery): void;
            changePositionComboBoxDropDown($dialog: JQuery): void;
        }
        /**
         * All ScreenWindows are managed by this container.
         * this instance is singleton in one browser-tab.
         */
        class ScreenWindowContainer {
            windows: {
                [key: string]: ScreenWindow;
            };
            shared: {
                [key: string]: any;
            };
            localShared: {
                [key: string]: any;
            };
            constructor();
            /**
             * All dialog object is in MainWindow.
             */
            createDialog(path: string, options: any, parentId: string): windows.ScreenWindow;
            createDialogNotOpen(path: string, options: any, parentId: string): windows.ScreenWindow;
            mergeOption(options: any): any;
            getShared(key: string): any;
            setShared(key: string, data: any, isRoot: boolean, persist?: boolean): void;
            close(id: string): void;
        }
        var selfId: string;
        var container: ScreenWindowContainer;
        module sub {
            function modal(path: string, options?: any): any;
            function modeless(path: string, options?: any): any;
        }
    }
}
declare module nts.uk.ui {
    /**
     * Dialog Module
     * Using for display info or confirm dialog
     */
    module dialog {
    }
}
declare module nts.uk.ui {
    /**
     * Utilities for IgniteUI
     */
    module ig {
        module grid {
            module virtual {
            }
            module dataSource {
            }
            module header {
            }
        }
        module tree {
            module grid {
            }
            module dataSource {
            }
        }
    }
}
declare module nts.uk.ui.option {
    import ErrorHeader = nts.uk.ui.errors.ErrorHeader;
    export type ButtonSize = "x-large" | "large" | "medium" | "small";
    export type ButtonColor = "" | "danger" | "proceed";
    interface DialogButton {
        text: string;
        "class": string;
        size: ButtonSize;
        color: ButtonColor;
        click: (viewmodel: any, ui: any) => void;
    }
    abstract class DialogOption {
        modal: boolean;
        show: boolean;
        buttons: DialogButton[];
    }
    export interface IDialogOption {
        modal?: boolean;
    }
    export interface IErrorDialogOption {
        headers?: ErrorHeader[];
        modal?: boolean;
        displayrows?: number;
        autoclose?: boolean;
    }
    export class ConfirmDialogOption extends DialogOption {
        constructor(option?: IDialogOption);
    }
    export class DelDialogOption extends DialogOption {
        constructor(option?: IDialogOption);
    }
    export class OKDialogOption extends DialogOption {
        constructor(option?: IDialogOption);
    }
    export class ErrorDialogOption extends DialogOption {
        headers: ErrorHeader[];
        displayrows: number;
        autoclose: boolean;
        constructor(option?: IErrorDialogOption);
    }
    export class ErrorDialogWithTabOption extends ErrorDialogOption {
        constructor(option?: IErrorDialogOption);
    }
    export {};
}
declare module nts.uk.ui.option {
    type TextMode = "text" | "password";
    type FillDirection = "left" | "right";
    type Currency = "JPY" | "USD";
    abstract class EditorOptionBase {
        placeholder: string;
        width: string;
        textalign: string;
    }
    interface ITextEditorOption {
        textmode?: TextMode;
        placeholder?: string;
        width?: string;
        textalign?: string;
        autofill?: boolean;
        filldirection?: FillDirection;
        fillcharacter?: string;
    }
    class TextEditorOption extends EditorOptionBase {
        textmode: TextMode;
        autofill: boolean;
        filldirection: FillDirection;
        fillcharacter: string;
        constructor(option?: ITextEditorOption);
    }
    interface ITimeEditorOption {
        inputFormat?: string;
        placeholder?: string;
        width?: string;
        textalign?: string;
        defaultValue?: string;
    }
    class TimeEditorOption extends EditorOptionBase {
        inputFormat: string;
        defaultValue: string;
        constructor(option?: ITimeEditorOption);
    }
    interface INumberEditorOption {
        groupseperator?: string;
        grouplength?: number;
        decimalseperator?: string;
        decimallength?: number;
        currencyformat?: Currency;
        currencyposition?: string;
        numberGroup?: boolean;
        placeholder?: string;
        width?: string;
        textalign?: string;
        symbolChar?: string;
        symbolPosition?: string;
        defaultValue?: string;
        unitID: string;
    }
    class NumberEditorOption extends EditorOptionBase {
        groupseperator: string;
        grouplength: number;
        numberGroup: boolean;
        decimalseperator: string;
        decimallength: number;
        symbolChar: string;
        symbolPosition: string;
        defaultValue: string;
        unitID: string;
        constructor(option?: INumberEditorOption);
    }
    class CurrencyEditorOption extends NumberEditorOption {
        currencyformat: Currency;
        currencyposition: string;
        constructor(option?: INumberEditorOption);
    }
    interface IMultilineEditorOption {
        resizeable?: boolean;
        placeholder?: string;
        width?: string;
        textalign?: string;
    }
    class MultilineEditorOption extends EditorOptionBase {
        resizeable: boolean;
        constructor(option?: IMultilineEditorOption);
    }
    interface ITimeWithDayAttrEditorOption {
        timeWithDay: boolean;
        placeholder?: string;
        width?: string;
        textalign?: string;
    }
    class TimeWithDayAttrEditorOption extends EditorOptionBase {
        timeWithDay: boolean;
        constructor(option?: ITimeWithDayAttrEditorOption);
    }
}
declare module nts.uk.ui.exTable {
    class ExTable {
        $container: HTMLElement;
        $commander: HTMLElement;
        $follower: HTMLElement;
        headerHeight: string;
        bodyHeight: string;
        bodyRowHeight: string;
        horzSumHeaderHeight: string;
        horzSumBodyHeight: string;
        horzSumBodyRowHeight: string;
        leftmostHeader: any;
        leftmostContent: any;
        middleHeader: any;
        middleContent: any;
        detailHeader: any;
        detailContent: any;
        verticalSumHeader: any;
        verticalSumContent: any;
        leftHorzSumHeader: any;
        leftHorzSumContent: any;
        horizontalSumHeader: any;
        horizontalSumContent: any;
        rightHorzSumHeader: any;
        rightHorzSumContent: any;
        headers: any;
        bodies: any;
        features: any;
        areaResize: boolean;
        remainSizes: boolean;
        heightSetter: any;
        optionsCloned: boolean;
        bodyHeightSetMode: string;
        windowXOccupation: number;
        windowYOccupation: number;
        manipulatorId: string;
        manipulatorKey: string;
        updateMode: string;
        pasteOverWrite: boolean;
        stickOverWrite: boolean;
        viewMode: string;
        copyFrom: Array<any>;
        columnVirtualization: boolean;
        overflowTooltipOn: boolean;
        determination: any;
        modifications: any;
        errorMessagePopup: boolean;
        customValidate: any;
        constructor($container: JQuery, options: any);
        setUpdateMode(updateMode: any): void;
        setViewMode(mode: any): void;
        LeftmostHeader(leftmostHeader: any): this;
        LeftmostContent(leftmostContent: any): this;
        MiddleHeader(middleHeader: any): this;
        MiddleContent(middleContent: any): this;
        DetailHeader(detailHeader: any): this;
        DetailContent(detailContent: any): this;
        VerticalSumHeader(verticalSumHeader: any): this;
        VerticalSumContent(verticalSumContent: any): this;
        LeftHorzSumHeader(leftHorzSumHeader: any): this;
        LeftHorzSumContent(leftHorzSumContent: any): this;
        HorizontalSumHeader(horizontalSumHeader: any): this;
        HorizontalSumContent(horizontalSumContent: any): this;
        RightHorzSumHeader(rightHorzSumHeader: any): this;
        RightHorzSumContent(rightHorzSumContent: any): this;
        setHeaderClass(options: any, part: string): void;
        setBodyClass(options: any, part: string): void;
        getChartRuler(): chart.Ruler;
        /**
         * Create.
         */
        create(): void;
        /**
         * Create horizontal sums.
         */
        createHorzSums(table: any, $detailHeader: any, $detailContent: any, $vertSumHeader: any, $frag: any): void;
        /**
         * Setup crud area.
         */
        setupCrudArea(): void;
        /**
         * General settings.
         */
        generalSettings(headerWrappers: Array<HTMLElement>, bodyWrappers: Array<HTMLElement>): void;
        /**
         * Satisfy prebuild.
         */
        satisfyPrebuild(): boolean;
        /**
         * Set wrapper width.
         */
        setWrapperWidth(options: any, widthParts: any): void;
    }
}
interface JQuery {
    exposeVertically($target: JQuery): any;
    onkey(command: "down" | "up" | "press", keyCode: number, handler: (JQueryEventObject: any) => void): JQuery;
    dialogPositionControl(): JQuery;
    exposeOnTabPanel(): JQuery;
    ctState(name: "selected" | "required" | "name", method: "set" | "get", value?: any): any;
}
declare module nts.uk.ui.jqueryExtentions {
}
declare module nts.uk.ui.koExtentions {
}
declare module nts.uk.ui.koExtentions {
    module checkbox {
        interface CheckBoxAccessor {
            name: string | KnockoutObservable<string>;
            group: string | KnockoutObservable<string>;
            checked: boolean | any | KnockoutObservable<boolean | any>;
            text: string | KnockoutObservable<string>;
            optionText: string | KnockoutObservable<string>;
            optionValue: string | KnockoutObservable<string>;
            value: any | KnockoutObservable<any>;
            readonly: boolean | KnockoutObservable<boolean>;
            enable: boolean | KnockoutObservable<boolean>;
            required: boolean | KnockoutObservable<boolean>;
            style: string | KnockoutObservable<string>;
            hasFocus: boolean | KnockoutObservable<boolean>;
            tabindex: string | number | KnockoutObservable<string | number>;
            test: string | KnockoutObservable<string>;
        }
        export class NtsCheckboxBindingHandler implements KnockoutBindingHandler {
            init(element: HTMLElement, valueAccessor: () => CheckBoxAccessor, allBindingsAccessor: KnockoutAllBindingsAccessor, viewModel: any, bindingContext: KnockoutBindingContext): void | {
                controlsDescendantBindings: boolean;
            };
            update(element: HTMLElement, valueAccessor: () => CheckBoxAccessor, allBindingsAccessor: KnockoutAllBindingsAccessor, viewModel: any, bindingContext: KnockoutBindingContext): void;
        }
        type CheckboxOption = any & {
            enable: boolean | KnockoutObservable<boolean>;
        };
        interface CheckBoxGroupAccessor {
            name: string | KnockoutObservable<string>;
            options: CheckboxOption[] | KnockoutObservableArray<CheckboxOption>;
            optionsText: string | KnockoutObservable<string>;
            optionsValue: string | KnockoutObservable<string>;
            value: KnockoutObservable<any>;
            enable: boolean | KnockoutObservable<boolean>;
            tabindex: string | number | KnockoutObservable<string | number>;
            hasFocus: boolean | KnockoutObservable<boolean>;
            required: boolean | KnockoutObservable<boolean>;
        }
        export class NtsMultiCheckBoxBindingHandler implements KnockoutBindingHandler {
            init(element: HTMLElement, valueAccessor: () => CheckBoxGroupAccessor, allBindingsAccessor: KnockoutAllBindingsAccessor, viewModel: any, bindingContext: KnockoutBindingContext): void | {
                controlsDescendantBindings: boolean;
            };
            update(): void;
        }
        export {};
    }
}
declare module nts.uk.ui.koExtentions {
    class ComboBoxBindingHandler implements KnockoutBindingHandler {
        init: (element: any, valueAccessor: () => any, allBindingsAccessor: () => any, viewModel: any, bindingContext: KnockoutBindingContext) => void;
        update: (element: any, valueAccessor: () => any, allBindingsAccessor: () => any, viewModel: any, bindingContext: KnockoutBindingContext) => void;
    }
}
declare module nts.uk.ui.koExtentions {
}
declare module nts.uk.ui.koExtentions {
    /**
     * Dialog binding handler
     */
    class NtsDialogBindingHandler implements KnockoutBindingHandler {
        update(element: HTMLElement, valueAccessor: () => any, allBindingsAccessor: () => any, viewModel: any, bindingContext: KnockoutBindingContext): void;
    }
    class NtsErrorDialogBindingHandler implements KnockoutBindingHandler {
        /**
         * Init.
         */
        init(element: HTMLElement, valueAccessor: () => any, allBindingsAccessor: () => any, viewModel: any, bindingContext: KnockoutBindingContext): void;
        /**
         * Update
         */
        update(element: HTMLElement, valueAccessor: () => any, allBindingsAccessor: () => any, viewModel: any, bindingContext: KnockoutBindingContext): void;
    }
}
declare module nts.uk.ui.koExtentions {
}
declare module nts.uk.ui.koExtentions {
    module formlabel {
        interface Accessor {
            text?: KnockoutObservable<string> | string;
            inline?: KnockoutObservable<boolean> | boolean;
            enable?: KnockoutObservable<boolean> | boolean;
            required?: KnockoutObservable<boolean> | boolean;
            cssClass?: KnockoutObservable<string> | string;
            constraint?: KnockoutObservable<string | string[]> | string | string[];
        }
        export class NtsFormLabelBindingHandler implements KnockoutBindingHandler {
            init(element: HTMLElement, valueAccessor: () => Accessor, allBindingsAccessor: KnockoutAllBindingsAccessor, _viewModel: any, bindingContext: KnockoutBindingContext): {
                controlsDescendantBindings: boolean;
            };
            update(): void;
        }
        export {};
    }
}
declare module nts.uk.ui.koExtentions {
}
declare module nts.uk.ui.koExtentions {
    module listbox {
        class ListBoxBindingHandler implements KnockoutBindingHandler {
            /**
             * Init.
             */
            init(element: any, valueAccessor: () => any, allBindingsAccessor: () => any, viewModel: any, bindingContext: KnockoutBindingContext): void;
            /**
             * Update
             */
            update(element: any, valueAccessor: () => any, allBindingsAccessor: () => any, viewModel: any, bindingContext: KnockoutBindingContext): void;
        }
    }
}
declare module nts.uk.ui.koExtentions {
    module radio {
        interface RadioBoxAccessor {
            name: string | KnockoutObservable<string>;
            group: string | KnockoutObservable<string>;
            option: string | KnockoutObservable<string>;
            checkedValue: string | KnockoutObservable<string>;
            optionText: string | KnockoutObservable<string>;
            optionValue: string | KnockoutObservable<string>;
            enable: boolean | KnockoutObservable<boolean>;
            checked: any | KnockoutObservable<any>;
            tabindex?: number | string | KnockoutObservable<number | string>;
            hasFocus: boolean | KnockoutObservable<boolean>;
            required: boolean | KnockoutObservable<boolean>;
            dataBind: any;
        }
        export class NtsRadioBoxBindingHandler implements KnockoutBindingHandler {
            init(element: HTMLElement, valueAccessor: () => RadioBoxAccessor, allBindingsAccessor: KnockoutAllBindingsAccessor, viewModel: any, bindingContext: KnockoutBindingContext): void | {
                controlsDescendantBindings: boolean;
            };
            update(element: HTMLElement, valueAccessor: () => RadioBoxAccessor, allBindingsAccessor: KnockoutAllBindingsAccessor, viewModel: any, bindingContext: KnockoutBindingContext): void;
        }
        type RadioOption = any & {
            enable: boolean | KnockoutObservable<boolean>;
        };
        interface RadioBoxGroupAccessor {
            name: string | KnockoutObservable<string>;
            options: RadioOption[] | KnockoutObservableArray<RadioOption>;
            optionsText: string | KnockoutObservable<string>;
            optionsValue: string | KnockoutObservable<string>;
            value: KnockoutObservable<any>;
            enable: boolean | KnockoutObservable<boolean>;
            tabindex: string | number | KnockoutObservable<string | number>;
            hasFocus: boolean | KnockoutObservable<boolean>;
            required: boolean | KnockoutObservable<boolean>;
        }
        export class NtsRadioBoxGroupBindingHandler implements KnockoutBindingHandler {
            init(element: HTMLElement, valueAccessor: () => RadioBoxGroupAccessor, allBindingsAccessor: KnockoutAllBindingsAccessor, viewModel: any, bindingContext: KnockoutBindingContext): void | {
                controlsDescendantBindings: boolean;
            };
            update(): void;
        }
        export {};
    }
}
declare module nts.uk.ui.koExtentions {
    /**
    * SearchBox Binding Handler
    */
    class SearchBox {
        childField: string;
        searchField: Array<string>;
        source: Array<any>;
        key: string;
        constructor(source: Array<any>, searchField: Array<string>, childField?: string, key?: string);
        filter(searchKey: string, ignoreCase?: boolean): Array<any>;
        computeSelectingIndex(dataSource: Array<any>, selectedItems: any, key: string): number;
        search(searchKey: string, selectedItems: Array<any>): any;
        filterWithSource(searchKey: string, source: Array<any>, ignoreCase?: boolean): any;
        setDataSource(source: Array<any>): void;
        getDataSource(): any[];
        private cloneDeep;
        private cloneDeepX;
    }
    class SearchResult {
        options: Array<any>;
        selectItems: Array<any>;
        constructor();
    }
    class SearchPub {
        seachBox: SearchBox;
        mode: string;
        key: string;
        constructor(key: string, mode: string, source: Array<any>, searchField: Array<string>, childField?: string);
        search(searchKey: string, selectedItems: Array<any>, ignoreCase?: boolean): SearchResult;
        setDataSource(source: Array<any>): void;
        getDataSource(): any[];
    }
    interface SelectionChangingData {
        selected: Array<any>;
        searchMode: string;
        options?: Array<any>;
    }
}
declare module nts.uk.ui.koExtentions {
}
declare module nts.uk.ui.koExtentions {
    module switchbox {
        class NtsSwitchButtonBindingHandler implements KnockoutBindingHandler {
            init(element: HTMLElement, valueAccessor: () => any, allBindingsAccessor: KnockoutAllBindingsAccessor, viewModel: any, bindingContext: KnockoutBindingContext): void | {
                controlsDescendantBindings: boolean;
            };
        }
    }
}
declare module nts.uk.ui.koExtentions {
    module tabpanel {
        type TABPANEL_PARAMS = {
            direction: 'horizontal' | 'vertical' | 'vertical-link' | KnockoutObservable<'horizontal' | 'vertical' | 'vertical-link'>;
            active: string | KnockoutObservable<string>;
            dataSource: TabModel[] | KnockoutObservableArray<TabModel>;
        };
        interface TabModel {
            id: string;
            icon: string;
            title: string;
            content: string;
            enable: boolean;
            visible: boolean;
        }
        export class TabPanelBindingHandler implements KnockoutBindingHandler {
            init(element: HTMLElement, valueAccessor: () => TABPANEL_PARAMS, allBindingsAccessor: () => any, viewModel: nts.uk.ui.vm.ViewModel, bindingContext: KnockoutBindingContext & {
                $vm: nts.uk.ui.vm.ViewModel;
            }): {
                controlsDescendantBindings: boolean;
            };
            update(element: HTMLElement, valueAccessor: () => TABPANEL_PARAMS, allBindingsAccessor: () => any, viewModel: nts.uk.ui.vm.ViewModel, bindingContext: KnockoutBindingContext & {
                $vm: nts.uk.ui.vm.ViewModel;
            }): void;
        }
        export {};
    }
}
declare module nts.uk.ui.koExtentions {
    module panel {
        interface ValueAccessor {
            direction?: string | KnockoutObservable<string>;
            showIcon?: boolean | KnockoutObservable<boolean>;
            visible?: boolean | KnockoutObservable<boolean>;
            width?: number | string | KnockoutObservable<number | string>;
            height?: number | string | KnockoutObservable<number | string>;
        }
        export class NtsPanelBindingHandler implements KnockoutBindingHandler {
            init(element: HTMLElement, valueAccessor: () => ValueAccessor, allBindingsAccessor: KnockoutAllBindingsAccessor, viewModel: any, bindingContext: KnockoutBindingContext): void;
        }
        export {};
    }
}
declare module nts.uk.ui.koExtentions {
    class ExpandNodeHolder {
        nodes: Array<any>;
        constructor();
        isEmpty(): boolean;
        addNode(nodeId: any): void;
        removeNodeAndChilds(nodeSource: any, nodeKey: any, nodeChildKey: any): void;
    }
}
declare module nts.uk.ui.koExtentions {
}
declare module nts.uk.ui.koExtentions {
    module wizard {
        type WZ_PARAM = {
            active: number | KnockoutObservable<number>;
            steps: string[] | WZ_STEP[] | KnockoutObservableArray<WZ_STEP | string>;
        };
        interface WZ_STEP {
            content: string;
        }
        export class WizardBindingHandler implements KnockoutBindingHandler {
            init(element: HTMLElement, valueAccessor: () => WZ_PARAM, allBindingsAccessor: () => any, viewModel: any, bindingContext: KnockoutBindingContext): void;
            update(element: HTMLElement, valueAccessor: () => WZ_PARAM, allBindingsAccessor: () => any, viewModel: any, bindingContext: KnockoutBindingContext): void;
        }
        export {};
    }
}
declare module nts.uk.ui.koExtentions {
}
declare module nts.uk.enums {
    var NtsCharset: nts.uk.enums.EnumConstant[];
}
declare module nts.uk.ui.koExtentions {
}
declare module nts.uk.ui {
    module contextmenu {
        class ContextMenu {
            guid: string;
            selector: string;
            items: Array<ContextMenuItem>;
            enable: boolean;
            private target;
            /**
             * Create an instance of ContextMenu. Auto call init() method
             *
             * @constructor
             * @param {selector} Jquery selector for elements need to show ContextMenu
             * @param {items} List ContextMenuItem for ContextMenu
             * @param {enable} (Optinal) Set enable/disable for ContextMenu
             */
            constructor(selector: string, items: Array<ContextMenuItem>, enable?: boolean);
            /**
             * Create ContextMenu and bind event in DOM
             */
            init(): void;
            /**
             * Remove and unbind ContextMenu event
             */
            destroy(): void;
            /**
             * Re-create ContextMenu. Useful when you change various things in ContextMenu.items
             */
            refresh(): void;
            /**
             * Get a ContextMenuItem instance
             *
             * @param {target} Can be string or number. String type will select item by "key", Number type will select item by index
             * @return {any} Return ContextMenuItem if found or undefiend
             */
            getItem(target: any): ContextMenuItem;
            /**
             * Add an ContextMenuItem instance to ContextMenu
             *
             * @param {item} An ContextMenuItem instance
             */
            addItem(item: ContextMenuItem): void;
            /**
             * Remove item with given "key" or index
             *
             * @param {target} Can be string or number. String type will select item by "key", Number type will select item by index
             */
            removeItem(target: any): void;
            /**
             * Enable/Disable ContextMenu. If disable right-click will have default behavior
             *
             * @param {enable} A boolean value set enable/disable
             */
            setEnable(enable: boolean): void;
            /**
             * Enable/Disable item with given "key" or index
             *
             * @param {enable} A boolean value set enable/disable
             * @param {target} Can be string or number. String type will select item by "key", Number type will select item by index
             */
            setEnableItem(enable: boolean, target: any): void;
            /**
             * Show/Hide item with given "key" or index
             *
             * @param {enable} A boolean value set visible/hidden
             * @param {target} Can be string or number. String type will select item by "key", Number type will select item by index
             */
            setVisibleItem(visible: boolean, target: any): void;
            private createMenuItems;
        }
        class ContextMenuItem {
            key: string;
            text: string;
            handler: (ui: any) => void;
            icon: string;
            visible: boolean;
            enable: boolean;
            constructor(key: string, text?: string, handler?: (ui: any) => void, icon?: string, visible?: boolean, enable?: boolean);
        }
    }
}
declare module nts.uk.ui.mgrid {
    module color {
        const Error = "mgrid-error";
        const Alarm = "mgrid-alarm";
        const ManualEditTarget = "mgrid-manual-edit-target";
        const ManualEditOther = "mgrid-manual-edit-other";
        const Reflect = "mgrid-reflect";
        const Calculation = "mgrid-calc";
        const Disable = "mgrid-disable";
        const Lock = "mgrid-lock";
        const Hide = "mgrid-hide";
        const HOVER = "ui-state-hover";
        const ALL: string[];
    }
    class MGrid {
        $container: HTMLElement;
        headers: Array<any>;
        bodies: Array<any>;
        fixedHeader: any;
        fixedBody: any;
        header: any;
        body: any;
        fixedSummaries: any;
        summaries: any;
        rowHeight: string;
        constructor($container: HTMLElement, options: any);
        /**
         * CompreOptions.
         */
        compreOptions(): void;
        setupPages(): any;
        /**
         * Create.
         */
        create(): void;
        /**
         * Start.
         */
        start(): void;
        /**
         * MakeDefault.
         */
        makeDefault(): void;
    }
}
declare module nts.uk.devices {
    export type COMMAND = 'open' | 'close' | 'status' | 'connect' | 'disconnect' | 'read';
    export type CALL_BACK = (command: COMMAND, status: boolean | undefined, cardNo: string | undefined) => void;
    class Felica {
        private socket;
        constructor(once?: boolean);
        status(): number;
        close(): void;
    }
    export function felica(cb: CALL_BACK, once?: boolean): Felica;
    export {};
}
declare module nts.uk.ui.action {
}
declare module nts.uk.ui.file {
    class FileDownload {
        servicePath: string;
        data: any;
        isFinishTask: KnockoutObservable<boolean>;
        taskId: any;
        interval: any;
        deferred: any;
        constructor(servicePath: string, data?: any);
        isTaskFinished(file: any): void;
        print(): any;
        download(): void;
    }
}
declare module nts.uk.ui.chart {
    export let warning: any[], pDiv: HTMLDivElement;
    export class Ruler {
        chartArea: HTMLElement;
        definedType: any;
        gcChart: any;
        lineLock: any;
        slideTrigger: any;
        snatchInterval: number;
        mode: manipulationMode.Type;
        pasteBand: manipulationMode.PasteOptions;
        placeholder: any;
        metaholder: manipulationMode.Metaholder;
        metaresize: manipulationMode.Metaresize;
        constructor(chartArea: HTMLElement);
        loggable(val: any): () => any;
        addType(options: any): void;
        addChart(options?: any): HTMLElement;
        getHoldPos(chart: GanttChart): HOLD_POS;
        addChartWithType(typeName: string, options?: any): HTMLElement;
        setLock(lines: Array<any>, lock: any): void;
        setSnatchInterval(interval: number): void;
        replaceAt(lineNo: number, charts: Array<{
            type: string;
            options: any;
        }>, id?: any): void;
        move(lineNo: number, id: any, start: any): void;
        extend(lineNo: number, id: any, start: any, end?: any): void;
        removeBy(chartInfo: {
            no: any;
            id: string;
        }, shallow?: boolean): void;
        remove(chart: GanttChart, shallow?: boolean): void;
        setMode(modeName: manipulationMode.Type): void;
        pasteChart(options: manipulationMode.PasteOptions): void;
        private _getSnatchInterval;
        private _init;
        private _tailor;
    }
    class GanttChart {
        lineNo: number;
        id: string;
        parent: string;
        children: Array<GanttChart>;
        title: string;
        definedType: string;
        maxArea: number;
        start: number;
        end: number;
        initStart: number;
        initEnd: number;
        zIndex: number;
        color: string;
        origin: Array<any>;
        chartWidth: number;
        lineWidth: number;
        unitToPx: number;
        snatchInterval: number;
        canSlide: boolean;
        limitStartMin: number;
        limitStartMax: number;
        limitEndMin: number;
        limitEndMax: number;
        followParent: boolean;
        fixed: CHART_FIXED;
        drawerSize: number;
        cursor: string;
        bePassedThrough: boolean;
        locked: boolean;
        rollup: boolean;
        pin: boolean;
        pruneOnSlide: boolean;
        unshrinkable: boolean;
        roundEdge: boolean;
        canPaste: boolean;
        onlyPasteInside: boolean;
        canPasteResize: boolean;
        html: HTMLElement;
        resizeFinished: any;
        dropFinished: any;
        pastingResizeFinished: any;
        constructor(options: any);
        newChart(): number;
        reposition(style: any): void;
    }
    module manipulationMode {
        type Type = "normal" | "paste" | "pasteFlex";
        class PasteOptions {
            typeName: string;
            color: string;
            blockSize: number;
            zIndex: number;
        }
        class Metaholder {
            ancestorChart: GanttChart;
            parentChart: GanttChart;
            id: string;
            start: number;
            end: number;
            lineNo: number;
            isPressed: boolean;
        }
        class Metaresize {
            graspPos: HOLD_POS;
            chart: GanttChart;
            start: number;
            end: number;
            adjChart: GanttChart;
            offsetLeft: number;
            isPressed: boolean;
            barrier: GanttChart;
        }
        function pasteMove() {
            let self: Ruler = this;
            if (!self.metaholder.isPressed)
                return;
            let chart = self.metaholder.ancestorChart;
            let startLine = chart.start, endLine = chart.end;
            if (chart.parent) {
                let parent = self.gcChart[chart.lineNo][chart.parent];
                self.metaholder.parentChart = parent;
                if (chart.start < parent.start) {
                    startLine = parent.start;
                }
                if (chart.end > parent.end) {
                    endLine = parent.end;
                }
            }
            let offsetLeft = chart.html.getBoundingClientRect().left + document.body.scrollLeft, nearestLine = Math.round((event.pageX - offsetLeft) / chart.unitToPx) + startLine, children = (self.metaholder.parentChart || self.metaholder.ancestorChart).children;
            if (nearestLine < self.metaholder.start) {
                nearestLine = nearestLine - nearestLine % self._getSnatchInterval(chart);
                let boundChart = _(children).find(c => c.id !== self.metaholder.id && c.onlyPasteInside && c.start <= self.metaholder.start && c.end >= self.metaholder.end), start = Math.max(nearestLine, startLine);
                if (!_.isNil(boundChart)) {
                    start = Math.max(boundChart.start, start);
                }
                else {
                    start = _(children).filter(c => c.id !== self.metaholder.id && c.onlyPasteInside && c.end > start && c.end < self.metaholder.end).map("end").max() || start;
                }
                self.extend(self.metaholder.lineNo, self.metaholder.id, start);
                self.metaholder.tempStart = start;
            }
            else if (nearestLine > self.metaholder.end) {
                nearestLine = nearestLine - nearestLine % self._getSnatchInterval(chart) + self._getSnatchInterval(chart);
                let boundChart = _(children).find(c => c.id != self.metaholder.id && c.onlyPasteInside && c.start <= self.metaholder.start && c.end >= self.metaholder.end), end = Math.min(nearestLine, endLine);
                if (!_.isNil(boundChart)) {
                    end = Math.min(boundChart.end, end);
                }
                else {
                    end = _(children).filter(c => c.id !== self.metaholder.id && c.onlyPasteInside && c.start > self.metaholder.start && c.start < end).map("start").min() || end;
                }
                self.extend(self.metaholder.lineNo, self.metaholder.id, null, end);
                self.metaholder.tempEnd = end;
            }
            else {
                self.extend(self.metaholder.lineNo, self.metaholder.id, self.metaholder.start, self.metaholder.end);
                self.metaholder.tempStart = self.metaholder.start;
                self.metaholder.tempEnd = self.metaholder.end;
            }
        }
        function pasteUp() {
            let self: Ruler = this;
            document.removeEventListenerNS("mousemove.paste");
            document.removeEventListenerNS("mouseup.paste");
            let parent = self.metaholder.parentChart || self.metaholder.ancestorChart;
            let target: GanttChart = self.gcChart[self.metaholder.lineNo][self.metaholder.id], removed = [], edgeBarriersAndBound = _.groupBy(parent.children, c => {
                if (c.onlyPasteInside && (c.start === target.end || c.end === target.start))
                    return "edgeBarriers";
                if (c.onlyPasteInside && (c.start === target.start || c.end === target.end))
                    return "edgeBound";
                return "_";
            });
            _.forEach(parent.children, (child: GanttChart) => {
                if (child.id === self.metaholder.id || child.html.style.display === "none")
                    return;
                if (target.start < child.start) {
                    if (target.end === child.start && child.definedType === target.definedType) {
                        let edgeBarriers = edgeBarriersAndBound.edgeBarriers, edgeBound = edgeBarriersAndBound.edgeBound;
                        if ((_.isNil(edgeBarriers) && (_.isNil(edgeBound) || !_.find(edgeBound, c => c.end === target.end)))
                            || (!_.isNil(edgeBarriers) && !_.find(edgeBarriers, c => c.start === target.end))) {
                            target.reposition({ end: child.end, width: (child.end - target.start) * target.unitToPx - 1 });
                            if (!child.onlyPasteInside) {
                                self.remove(child, true);
                                removed.push(child.id);
                            }
                        }
                    }
                    else if (child.start < target.end && target.end < child.end) {
                        if (!child.canPaste) {
                            target.reposition({ end: child.start, width: (child.start - target.start) * target.unitToPx - 1 });
                        }
                        else if (child.definedType !== target.definedType) {
                            child.reposition({ start: target.end, left: target.end * child.unitToPx, width: (child.end - target.end) * child.unitToPx - 1 });
                        }
                        else {
                            target.reposition({ end: child.end, width: (child.end - target.start) * child.unitToPx - 1 });
                            if (!child.onlyPasteInside) {
                                self.remove(child, true);
                                removed.push(child.id);
                            }
                        }
                    }
                    else if (target.end >= child.end && child.canPaste) {
                        if (!child.onlyPasteInside) {
                            self.remove(child, true);
                            removed.push(child.id);
                        }
                    }
                }
                else if (target.start === child.start) {
                    if (target.end < child.end) {
                        if (target.definedType !== child.definedType) {
                            if (!child.onlyPasteInside) {
                                child.reposition({ start: target.end, left: target.end * child.unitToPx, width: (child.end - target.end) * child.unitToPx - 1 });
                            }
                        }
                        else {
                            self.remove(target, true);
                            removed.push(target.id);
                            return false;
                        }
                    }
                    else {
                        if (!child.onlyPasteInside) {
                            self.remove(child, true);
                            removed.push(child.id);
                        }
                    }
                }
                else if (target.start < child.end) {
                    if (target.end < child.end) {
                        if (target.definedType !== child.definedType) {
                            if (!child.onlyPasteInside) {
                                let id = `pgc${support.replaceAll(util.randomId(), '-', '')}`;
                                self.addChartWithType(child.definedType, {
                                    id: id,
                                    parent: child.parent,
                                    start: target.end,
                                    end: child.end,
                                    lineNo: child.lineNo,
                                    color: child.color,
                                    zIndex: child.zIndex
                                });
                                child.reposition({ end: target.start, width: (target.start - child.start) * child.unitToPx - 1 });
                            }
                        }
                        else {
                            self.remove(target, true);
                            removed.push(target.id);
                            return false;
                        }
                    }
                    else {
                        if (!child.canPaste && !child.onlyPasteInside) {
                            let left = parseFloat(target.html.style.left) + (child.end - target.start) * target.unitToPx;
                            target.reposition({ start: child.end, left: left, width: (target.end - child.end) * target.unitToPx - 1 });
                        }
                        else if (target.definedType !== child.definedType) {
                            if (!child.onlyPasteInside) {
                                child.reposition({ end: target.start, width: (target.start - child.start) * child.unitToPx - 1 });
                            }
                        }
                        else {
                            child.reposition({ end: target.end, width: (target.end - child.start) * child.unitToPx - 1 });
                            self.remove(target, true);
                            removed.push(target.id);
                            target = child;
                        }
                    }
                }
                else if (target.start === child.end && target.definedType === child.definedType) {
                    let edgeBarriers = edgeBarriersAndBound.edgeBarriers, edgeBound = edgeBarriersAndBound.edgeBound;
                    if ((_.isNil(edgeBarriers) && (_.isNil(edgeBound) || !_.find(edgeBound, c => c.start === target.start)))
                        || (!_.isNil(edgeBarriers) && !_.find(edgeBarriers, c => c.end === target.start))) {
                        child.reposition({ end: target.end, width: (target.end - child.start) * child.unitToPx - 1 });
                        self.remove(target, true);
                        removed.push(target.id);
                        target = child;
                    }
                }
            });
            if (removed.length > 0) {
                removed.forEach(r => {
                    delete self.gcChart[parent.lineNo][r];
                });
                _.remove(parent.children, (child: GanttChart) => {
                    return _.some(removed, c => c === child.id);
                });
            }
            if (typeof target.pastingResizeFinished === "function") {
                target.pastingResizeFinished(target.lineNo, target.definedType, _.isNil(self.metaholder.tempStart) ? self.metaholder.start : self.metaholder.tempStart, _.isNil(self.metaholder.tempEnd) ? self.metaholder.end : self.metaholder.tempEnd);
            }
            self.metaholder = {};
        }
        /**
         * No matter a target is in bound chart or not, if adjChart exists, it limits the target.
         * While resizing, if barrier comes first, adjChart doesn't count.
         */
        function resizeMove() {
            let self: Ruler = this;
            let chart = self.metaresize.chart;
            let parent = self.gcChart[chart.lineNo][chart.parent];
            if (!parent)
                return;
            let offsetLeft = self.metaresize.offsetLeft + document.body.scrollLeft, nearestLine = Math.round((event.pageX - offsetLeft) / chart.unitToPx) + self.metaresize.start;
            if (nearestLine % self._getSnatchInterval(chart) !== 0)
                return;
            if (self.metaresize.graspPos === HOLD_POS.END) {
                if (nearestLine > self.metaresize.end) {
                    let cantPasteChart, barrier, minBar = 9999, boundChart = _(parent.children).find(c => c.id !== chart.id && c.onlyPasteInside && c.start <= self.metaresize.start && c.end >= self.metaresize.end);
                    if (!self.metaresize.adjChart) {
                        let minStart = 9999;
                        _.forEach(parent.children, (child: GanttChart) => {
                            if (support.isInvisible(child.html))
                                return;
                            if (nearestLine >= child.start && self.metaresize.start < child.start && child.start < minStart
                                && child.id !== chart.id && child.canPaste) {
                                self.metaresize.adjChart = child;
                                minStart = child.start;
                            }
                            if (!child.canPaste && !child.onlyPasteInside && nearestLine >= child.start && nearestLine <= child.end) {
                                cantPasteChart = child;
                            }
                            if (_.isNil(boundChart) && child.onlyPasteInside && child.id !== chart.id
                                && child.start > self.metaresize.start && child.start <= nearestLine && child.start < minBar) {
                                barrier = child;
                                self.metaresize.barrier = barrier;
                                minBar = child.start;
                            }
                        });
                    }
                    else {
                        _.forEach(parent.children, (child: GanttChart) => {
                            if (support.isInvisible(child.html))
                                return;
                            if (!child.canPaste && !child.onlyPasteInside && nearestLine >= child.start && nearestLine <= child.end) {
                                cantPasteChart = child;
                            }
                            if (_.isNil(boundChart) && child.onlyPasteInside && child.id !== chart.id
                                && child.start > self.metaresize.start && child.start <= nearestLine && child.start < minBar) {
                                barrier = child;
                                self.metaresize.barrier = barrier;
                                minBar = child.start;
                            }
                        });
                    }
                    if (!_.isNil(self.metaresize.adjChart)
                        && ((!_.isNil(self.metaresize.barrier) && self.metaresize.barrier.start < self.metaresize.adjChart.end)
                            || (!_.isNil(boundChart) && self.metaresize.adjChart.end > boundChart.end))) {
                        self.metaresize.adjChart = null;
                    }
                    if (!self.metaresize.adjChart) {
                        let end = Math.min(nearestLine, parent.end);
                        if (cantPasteChart) {
                            end = Math.min(end, cantPasteChart.start);
                        }
                        end = _.min([end, !_.isNil(boundChart) ? boundChart.end : null, !_.isNil(barrier) ? barrier.start : null]);
                        chart.reposition({ end: end, width: (end - self.metaresize.start) * chart.unitToPx - 1 });
                        self.metaresize.tempEnd = end;
                    }
                    else if (self.metaresize.chart.definedType !== self.metaresize.adjChart.definedType) {
                        let adjChart = self.metaresize.adjChart;
                        if (cantPasteChart && adjChart.start >= cantPasteChart.end) {
                            chart.reposition({ end: cantPasteChart.start, width: (cantPasteChart.start - self.metaresize.start) * chart.unitToPx - 1 });
                            self.metaresize.tempEnd = cantPasteChart.start;
                            adjChart.reposition({
                                start: cantPasteChart.end,
                                left: parseFloat(adjChart.html.style.left) + (cantPasteChart.end - adjChart.start) * adjChart.unitToPx,
                                width: (adjChart.end - cantPasteChart.end) * adjChart.unitToPx - 1
                            });
                        }
                        else {
                            let maxAdjStart;
                            if (adjChart.end % self._getSnatchInterval(adjChart) !== 0) {
                                maxAdjStart = adjChart.end - adjChart.end % self._getSnatchInterval(adjChart);
                            }
                            else {
                                maxAdjStart = adjChart.end - self._getSnatchInterval(adjChart);
                            }
                            let end = Math.min(nearestLine, maxAdjStart, parent.end);
                            chart.reposition({ end: end, width: (end - self.metaresize.start) * chart.unitToPx - 1 });
                            self.metaresize.tempEnd = end;
                            self.metaresize.adjChart.reposition({
                                start: end,
                                left: parseFloat(adjChart.html.style.left) + (end - adjChart.start) * adjChart.unitToPx,
                                width: (adjChart.end - end) * adjChart.unitToPx - 1
                            });
                        }
                    }
                    else {
                        let adjChart = self.metaresize.adjChart;
                        let end = Math.min(Math.max(nearestLine, adjChart.end), parent.end);
                        chart.reposition({ end: end, width: (end - self.metaresize.start) * chart.unitToPx - 1 });
                        self.metaresize.tempEnd = end;
                        self.remove(adjChart);
                        self.metaresize.adjChart = null;
                        resizeUp.call(self);
                    }
                }
                else {
                    let minEnd, snatch = self._getSnatchInterval(chart), cantPasteChart, minBar = 9999, barrier, boundChart = _(parent.children).find(c => c.id !== chart.id && c.onlyPasteInside && c.start <= self.metaresize.start && c.end >= self.metaresize.end);
                    _.forEach(parent.children, (child: GanttChart) => {
                        if (support.isInvisible(child.html))
                            return;
                        if (!child.canPaste && !child.onlyPasteInside && child.id !== chart.id && nearestLine >= child.start && nearestLine <= child.end) {
                            cantPasteChart = child;
                        }
                        if (_.isNil(boundChart) && child.onlyPasteInside && child.id !== chart.id
                            && child.start > self.metaresize.start && child.start <= nearestLine && child.start < minBar) {
                            barrier = child;
                            self.metaresize.barrier = barrier;
                            minBar = child.start;
                        }
                    });
                    if (!_.isNil(self.metaresize.adjChart)
                        && ((!_.isNil(self.metaresize.barrier) && self.metaresize.barrier.start < self.metaresize.adjChart.end)
                            || (!_.isNil(boundChart) && self.metaresize.adjChart.end > boundChart.end))) {
                        self.metaresize.adjChart = null;
                    }
                    if (!_.isNil(cantPasteChart) && chart.end <= cantPasteChart.start) {
                        chart.reposition({ end: cantPasteChart.start, width: (cantPasteChart.start - self.metaresize.start) * chart.unitToPx - 1 });
                        self.metaresize.tempEnd = cantPasteChart.start;
                        if (self.metaresize.adjChart && self.metaresize.adjChart.id !== cantPasteChart.id) {
                            let adjChart = self.metaresize.adjChart;
                            self.metaresize.adjChart.reposition({
                                start: cantPasteChart.end,
                                left: parseFloat(adjChart.html.style.left) - (adjChart.start - cantPasteChart.end) * adjChart.unitToPx,
                                width: (adjChart.end - cantPasteChart.end) * adjChart.unitToPx - 1
                            });
                        }
                    }
                    else {
                        if (self.metaresize.start % self._getSnatchInterval(chart) === 0) {
                            minEnd = self.metaresize.start + snatch;
                        }
                        else {
                            minEnd = self.metaresize.start + (snatch - (self.metaresize.start % snatch));
                        }
                        let end = Math.max(nearestLine, minEnd);
                        chart.reposition({ end: end, width: (end - self.metaresize.start) * chart.unitToPx - 1 });
                        self.metaresize.tempEnd = end;
                        if (self.metaresize.adjChart) {
                            let adjChart = self.metaresize.adjChart;
                            self.metaresize.adjChart.reposition({
                                start: end,
                                left: parseFloat(adjChart.html.style.left) - (adjChart.start - end) * adjChart.unitToPx,
                                width: (adjChart.end - end) * adjChart.unitToPx - 1
                            });
                        }
                    }
                }
            }
            else if (self.metaresize.graspPos === HOLD_POS.START) {
                if (nearestLine < self.metaresize.start) {
                    let cantPasteChart, maxBar = 0, barrier, boundChart = _(parent.children).find(c => c.id !== chart.id && c.onlyPasteInside && c.start <= self.metaresize.start && c.end >= self.metaresize.end);
                    if (!self.metaresize.adjChart) {
                        let maxEnd = 0;
                        _.forEach(parent.children, (child: GanttChart) => {
                            if (support.isInvisible(child.html))
                                return;
                            if (nearestLine <= child.end && child.end < self.metaresize.end && child.end > maxEnd
                                && child.id !== chart.id && child.canPaste) {
                                self.metaresize.adjChart = child;
                                maxEnd = child.end;
                            }
                            if (!child.canPaste && !child.onlyPasteInside && nearestLine >= child.start && nearestLine <= child.end) {
                                cantPasteChart = child;
                            }
                            if (_.isNil(boundChart) && child.id !== chart.id && child.onlyPasteInside && nearestLine <= child.end
                                && child.end < self.metaresize.end && child.end > maxBar) {
                                barrier = child;
                                self.metaresize.barrier = barrier;
                                maxBar = child.end;
                            }
                        });
                    }
                    else {
                        _.forEach(parent.children, (child: GanttChart) => {
                            if (support.isInvisible(child.html))
                                return;
                            if (!child.canPaste && !child.onlyPasteInside && nearestLine >= child.start && nearestLine <= child.end) {
                                cantPasteChart = child;
                            }
                            if (_.isNil(boundChart) && child.id !== chart.id && child.onlyPasteInside && nearestLine <= child.end
                                && child.end < self.metaresize.end && child.end > maxBar) {
                                barrier = child;
                                self.metaresize.barrier = barrier;
                                maxBar = child.end;
                            }
                        });
                    }
                    if (!_.isNil(self.metaresize.adjChart)
                        && ((!_.isNil(self.metaresize.barrier) && self.metaresize.barrier.end > self.metaresize.adjChart.start)
                            || (!_.isNil(boundChart) && boundChart.start > self.metaresize.adjChart.start))) {
                        self.metaresize.adjChart = null;
                    }
                    if (!self.metaresize.adjChart) {
                        let start = Math.max(nearestLine, parent.start);
                        if (cantPasteChart) {
                            start = Math.max(start, cantPasteChart.end);
                        }
                        start = _.max([start, !_.isNil(boundChart) ? boundChart.start : null, !_.isNil(barrier) ? barrier.end : null]);
                        chart.reposition({
                            start: start,
                            left: self.metaresize.left - (self.metaresize.start - start) * chart.unitToPx,
                            width: (self.metaresize.end - start) * chart.unitToPx - 1
                        });
                        self.metaresize.tempStart = start;
                    }
                    else if (self.metaresize.chart.definedType !== self.metaresize.adjChart.definedType) {
                        let minAdjEnd, adjChart = self.metaresize.adjChart, snatch = self._getSnatchInterval(chart);
                        if (cantPasteChart && adjChart.end <= cantPasteChart.start) {
                            chart.reposition({
                                start: cantPasteChart.end,
                                left: self.metaresize.left - (self.metaresize.start - cantPasteChart.end) * chart.unitToPx,
                                width: (self.metaresize.end - cantPasteChart.end) * chart.unitToPx - 1
                            });
                            self.metaresize.tempStart = cantPasteChart.end;
                            adjChart.reposition({
                                end: cantPasteChart.start,
                                width: (cantPasteChart.start - adjChart.start) * adjChart.unitToPx - 1
                            });
                        }
                        else {
                            if (adjChart.start % snatch === 0) {
                                minAdjEnd = adjChart.start + snatch;
                            }
                            else {
                                minAdjEnd = adjChart.start + (snatch - (adjChart.start % snatch));
                            }
                            let end = Math.max(nearestLine, minAdjEnd, parent.start);
                            chart.reposition({
                                start: end,
                                left: self.metaresize.left - (self.metaresize.start - end) * chart.unitToPx,
                                width: (self.metaresize.end - end) * chart.unitToPx - 1
                            });
                            self.metaresize.tempStart = end;
                            adjChart.reposition({
                                end: end,
                                width: (end - adjChart.start) * adjChart.unitToPx - 1
                            });
                        }
                    }
                    else {
                        let adjChart = self.metaresize.adjChart;
                        let start = Math.max(Math.min(nearestLine, adjChart.start), parent.start);
                        chart.reposition({
                            start: start,
                            left: self.metaresize.left - (self.metaresize.start - start) * chart.unitToPx,
                            width: (self.metaresize.end - start) * chart.unitToPx - 1
                        });
                        self.metaresize.tempStart = start;
                        self.remove(adjChart);
                        self.metaresize.adjChart = null;
                        resizeUp.call(self);
                    }
                }
                else {
                    let minStart, snatch = self._getSnatchInterval(chart), cantPasteChart, maxBar = 0, barrier, boundChart = _(parent.children).find(c => c.id !== chart.id && c.onlyPasteInside && c.start <= self.metaresize.start && c.end >= self.metaresize.end);
                    _.forEach(parent.children, (child: GanttChart) => {
                        if (support.isInvisible(child.html))
                            return;
                        if (!child.canPaste && !child.onlyPasteInside && nearestLine >= child.start && nearestLine <= child.end) {
                            cantPasteChart = child;
                        }
                        if (_.isNil(boundChart) && child.id !== chart.id && child.onlyPasteInside && nearestLine <= child.end
                            && child.end < self.metaresize.end && child.end > maxBar) {
                            barrier = child;
                            self.metaresize.barrier = barrier;
                            maxBar = child.end;
                        }
                    });
                    if (!_.isNil(self.metaresize.adjChart)
                        && ((!_.isNil(self.metaresize.barrier) && self.metaresize.barrier.end > self.metaresize.adjChart.start)
                            || (!_.isNil(boundChart) && boundChart.start > self.metaresize.adjChart.start))) {
                        self.metaresize.adjChart = null;
                    }
                    if (cantPasteChart && chart.start >= cantPasteChart.end) {
                        chart.reposition({
                            start: cantPasteChart.end,
                            left: self.metaresize.left + (cantPasteChart.end - self.metaresize.start) * chart.unitToPx,
                            width: (self.metaresize.end - cantPasteChart.end) * chart.unitToPx - 1
                        });
                        self.metaresize.tempStart = cantPasteChart.end;
                        let adjChart = self.metaresize.adjChart;
                        if (adjChart) {
                            adjChart.reposition({
                                end: cantPasteChart.start,
                                width: (cantPasteChart.start - adjChart.start) * adjChart.unitToPx - 1
                            });
                        }
                    }
                    else {
                        if (self.metaresize.end % snatch === 0) {
                            minStart = self.metaresize.end - snatch;
                        }
                        else {
                            minStart = self.metaresize.end - self.metaresize.end % snatch;
                        }
                        let start = Math.min(nearestLine, minStart, parent.end);
                        chart.reposition({
                            start: start,
                            left: self.metaresize.left + (start - self.metaresize.start) * chart.unitToPx,
                            width: (self.metaresize.end - start) * chart.unitToPx - 1
                        });
                        self.metaresize.tempStart = start;
                        if (self.metaresize.adjChart) {
                            let adjChart = self.metaresize.adjChart;
                            adjChart.reposition({
                                end: start,
                                width: (start - adjChart.start) * adjChart.unitToPx - 1
                            });
                        }
                    }
                }
            }
        }
        function resizeUp() {
            let self: Ruler = this;
            if (_.isNil(self.metaresize) || _.keys(self.metaresize).length === 0)
                return;
            document.removeEventListenerNS("mousemove.pasteResize");
            document.removeEventListenerNS("mouseup.pasteResize");
            let chart = self.metaresize.chart;
            if (typeof chart.pastingResizeFinished === "function") {
                chart.pastingResizeFinished(chart.lineNo, chart.definedType, self.metaresize.tempStart, self.metaresize.tempEnd);
            }
            self.metaresize = {};
        }
    }
    enum CHART_FIXED {
        NONE = "None",
        START = "Start",
        END = "End",
        BOTH = "Both"
    }
    enum HOLD_POS {
        START = "Start",
        END = "End",
        BODY = "Body",
        OUT = "Out"
    }
    export {};
}
declare module nts.uk.ui.guide {
    export function operateCurrent(path: string, data: any, page: Page): void;
    export function operate(appId: string, path: string, data: any, tabMapping: any, page: Page): void;
    enum Page {
        NORMAL = 0,
        SIDEBAR = 1,
        FREE_LAYOUT = 2
    }
    export {};
}
declare module nts {
    module uk {
        module ui {
            module windows {
                module sub {
                    interface ModalObject {
                        onClosed: (cb: () => void) => void;
                    }
                    function modal(path: string): ModalObject;
                    function modal(path: string, options: any): ModalObject;
                    function modal(webAppId: nts.uk.request.WebAppId, path: string): ModalObject;
                    function modal(webAppId: nts.uk.request.WebAppId, path: string, options: any): ModalObject;
                    function modeless(path: string): ModalObject;
                    function modeless(path: string, options: any): ModalObject;
                    function modeless(webAppId: nts.uk.request.WebAppId, path: string): ModalObject;
                    function modeless(webAppId: nts.uk.request.WebAppId, path: string, options: any): ModalObject;
                }
            }
        }
    }
}
declare module nts.uk.ui.viewmodel {
    const $storage: ($data?: any) => JQueryPromise<any>;
}
declare module nts.uk.ui.koExtentions {
}
declare module nts.uk.ui.jqueryExtentions {
}
interface JQuery {
    ntsButtonTable(method: string, option?: any, option2?: any, option3?: any): any;
}
declare module nts.uk.ui.jqueryExtentions {
}
interface JQuery {
    ntsDatepicker(action: string, param?: any): any;
}
declare module nts.uk.ui.jqueryExtentions {
}
declare module nts.uk.ui.jqueryExtentions {
    module ntsDialogEx {
    }
}
declare module nts.uk.ui.jqueryExtentions {
}
interface JQuery {
    ntsError(action: string, param?: any, errorCode?: string, businessError?: boolean): any;
}
declare module nts.uk.ui {
    const DATA_SET_ERROR_STYLE = "set-error-style";
    const DATA_CLEAR_ERROR_STYLE = "clear-error-style";
    const DATA_HAS_ERROR = "hasError";
    const DATA_GET_ERROR = "getError";
    module bindErrorStyle {
    }
}
declare module nts.uk.ui.jqueryExtentions {
}
interface JQuery {
    ntsFileUpload(options: nts.uk.ui.jqueryExtentions.ntsFileUpload.FileUploadOption): any;
}
declare module nts.uk.ui.jqueryExtentions {
    module ntsFileUpload {
        interface FileUploadOption {
            stereoType: string;
            onSuccess?(): any;
            onFail?(): any;
        }
    }
}
interface JQuery {
    ntsFixedTable(action?: string, param?: any): any;
}
declare module nts.uk.ui.jqueryExtentions {
}
interface JQuery {
    ntsGridList(action: string, param?: any): any;
    ntsGridListFeature(feature: string, action: string, ...params: any[]): any;
}
declare module nts.uk.ui.jqueryExtentions {
}
declare module nts.uk.ui.jqueryExtentions {
}
interface JQuery {
    ntsListBox(action: string, param?: any): any;
    ntsListboxHiring(action: string, param?: any): any;
}
declare module nts.uk.ui.jqueryExtentions {
}
interface JQuery {
    ntsGrid(options: any, ...params: Array<any>): any;
}
declare module nts.uk.ui.jqueryExtentions {
    module ntsGrid {
        module ntsControls {
            export let LABEL: string;
            export let LINK_LABEL: string;
            export let CHECKBOX: string;
            export let SWITCH_BUTTONS: string;
            export let COMBOBOX: string;
            export let BUTTON: string;
            export let DELETE_BUTTON: string;
            export let TEXTBOX: string;
            export let TEXT_EDITOR: string;
            export let FLEX_IMAGE: string;
            export let IMAGE: string;
            export let DATE_PICKER: string;
            export let HEIGHT_CONTROL: string;
            export let COMBO_CLASS: string;
            export const PICKER_HIDE_CLASS = "datepicker-hide";
            export const PICKER_PANEL_CLASS = "datepicker-panel";
            export const MUTED_CLASS = "muted";
            export const PICKED_CLASS = "picked";
            export const YM = "YYYY\u5E74MM\u6708";
            export const Y = "YYYY\u5E74";
            export const WEEK_DAYS: string[];
            /**
             * Get control
             */
            export function getControl(name: string): NtsControlBase;
            /**
             * Draw label
             */
            export function drawLabel($grid: JQuery, column: any, cellFormatter: color.CellFormatter): void;
            /**
             * Create header checkbox.
             */
            export function createHeaderCheckbox(data: any, key: any): any;
            /**
             * Bind cb header columns.
             */
            export function bindCbHeaderColumns(options: any, columns: Array<any>, selectionColumns: any): void;
            abstract class NtsControlBase {
                $containedGrid: JQuery;
                readOnly: boolean;
                abstract containerClass(): string;
                abstract draw(data: any): JQuery;
                abstract enable($container: JQuery): void;
                abstract disable($container: JQuery): void;
                cellBelongTo($input: JQuery): any;
            }
            export module comboBox {
                function getCopiedValue(cell: any, copiedText: string): undefined;
            }
            export {};
        }
        module color {
            let Error: string;
            let Alarm: string;
            let ManualEditTarget: string;
            let ManualEditOther: string;
            let Reflect: string;
            let Calculation: string;
            let Disable: string;
            class CellFormatter {
                $grid: JQuery;
                cellStateFeatureDef: any;
                statesTable: Array<any>;
                rowStates: any;
                rowDisableFeatureDef: any;
                disableRows: any;
                textColorFeatureDef: any;
                textColorsTable: any;
                textStyleFeatureDef: any;
                textStylesTable: any;
                constructor($grid: any, features: any, ntsFeatures: any, flatCols: any);
                /**
                 * Add disable rows.
                 */
                addDisableRows(features: any, ntsFeatures: any, flatCols: any): void;
                /**
                 * Set states table
                 */
                private setStatesTable;
                /**
                 * Set text colors
                 */
                private setTextColorsTableMap;
                /**
                 * Set text styles.
                 */
                private setTextStylesTableMap;
                /**
                 * Format textbox.
                 */
                format(column: any, notTb?: boolean): any;
                /**
                 * Add disable state.
                 */
                addDisableState(id: any, key: any): void;
                /**
                 * Style common controls.
                 */
                style($grid: JQuery, cell: any): void;
                /**
                 * Set text color
                 */
                setTextColor($grid: JQuery, cell: any): void;
                /**
                 * Set text style.
                 */
                setTextStyle($grid: JQuery, cell: any): void;
            }
            /**
             * Mark if edit.
             */
            function markIfEdit($grid: JQuery, cell: any): void;
        }
    }
}
interface JQuery {
    ntsPopup(action?: string, option?: nts.uk.ui.jqueryExtentions.ntsPopup.PopupSetting): JQuery;
}
declare module nts.uk.ui.jqueryExtentions {
    module ntsPopup {
        interface PopupSetting {
            trigger?: string;
            position?: any;
            showOnStart?: boolean;
            dismissible?: boolean;
        }
    }
}
interface JQuery {
    setupSearchScroll(controlType: string, param?: any): any;
}
declare module nts.uk.ui.jqueryExtentions {
}
interface JQuery {
    ntsSideBar(action?: string, param?: any): any;
}
declare module nts.uk.ui.jqueryExtentions {
}
declare module nts.uk.ui.jqueryExtentions {
}
interface JQuery {
    ntsTreeView(action: string, param?: any): any;
    ntsTreeDrag(action: string, param?: any): any;
}
declare module nts.uk.ui.jqueryExtentions {
}
interface JQuery {
    ntsUserGuide(action?: string, param?: any): any;
}
declare module nts.uk.ui.jqueryExtentions {
}
interface JQuery {
    ntsWizard: {
        (act: 'getCurrentStep'): number;
        (act: 'begin' | 'end' | 'next' | 'prev'): JQueryPromise<boolean>;
        (act: 'goto', index: number): JQueryPromise<boolean>;
    };
}
declare module nts.uk.ui.jqueryExtentions {
    module ntsWizard {
    }
}
declare module nts.uk.ui.koExtentions {
}
declare module nts.uk.ui.koExtentions {
}
declare module nts.uk.ui.koExtentions {
    class SafeClickBindingHandler implements KnockoutBindingHandler {
        init: (element: HTMLElement, valueAccessor: () => () => void, allBindingsAccessor: KnockoutAllBindingsAccessor, viewModel: any, bindingContext: KnockoutBindingContext) => void;
    }
}
declare module nts.uk.ui.koExtentions {
}
declare module nts.uk.ui.koExtentions {
    module datetime {
        /**
         * date: KnockoutObservable<Date> | Date;
         * format: KnockoutObservable<string> | string;
         * example: data-bind="date: new Date(), format: 'YYYY-MM-DD'"
         */
        class DateBindingHandler implements KnockoutBindingHandler {
            init(element: HTMLElement, valueAccessor: () => KnockoutObservable<Date> | Date, allBindingsAccessor: KnockoutAllBindingsAccessor, viewModel: any, bindingContext: KnockoutBindingContext): void;
        }
        /**
         * time: KnockoutObservable<number> | number;
         * type: KnockoutObservable<'timewd' | 'duration' | 'timepoint' | 'ClockDay_Short_HM' | 'Clock_Short_HM'> | 'timewd' | 'duration' | 'timepoint' | 'ClockDay_Short_HM' | 'Clock_Short_HM';
         * example: data-bind="time: 60, type: 'timewd'"
         */
        class TimeBindingHandler implements KnockoutBindingHandler {
            init(element: HTMLElement, valueAccessor: () => KnockoutObservable<number> | number, allBindingsAccessor: KnockoutAllBindingsAccessor, viewModel: any, bindingContext: KnockoutBindingContext): void;
        }
    }
}
declare module nts.uk.ui.koExtentions {
}
declare module nts.uk.ui.koExtentions {
}
declare module nts.uk.ui.koExtentions {
}
declare module nts.uk.ui.koExtentions {
    /**
     * Wrapper by ko binding for JqueryUI.Draggable
     * Use: data-bind="draggable: true, enable: true, disable: false"
     * Or use by full options: data-bind="draggable: JQueryUI.DraggableOptions"
     */
    class DraggableBindingHandler implements KnockoutBindingHandler {
        init: (element: HTMLElement, valueAccessor: () => KnockoutObservable<JQueryUI.DraggableOptions>, allBindingsAccessor: KnockoutAllBindingsAccessor, viewModel: any, bindingContext: KnockoutBindingContext) => void;
    }
}
declare module nts.uk.ui.koExtentions {
}
declare module nts.uk.ui.koExtentions {
}
declare module nts.uk.ui.koExtentions {
}
declare module nts.uk.ui.koExtentions {
    module i18n {
        /**
         * i18n: KnockoutObservable<string> | string;
         * params: KnockoutObservableArray<string> | string[];
         * type: KnockoutObservable<'text' | 'message'> | 'text' | 'message';
         * example: data-bind="i18n: 'TEXT_ID', params: [], type: 'text'"
         */
        class I18nBindingHandler implements KnockoutBindingHandler {
            init(element: HTMLElement, valueAccessor: () => string | KnockoutObservable<string>, allBindingsAccessor: KnockoutAllBindingsAccessor, viewModel: any, bindingContext: KnockoutBindingContext): void;
        }
    }
}
declare module nts.uk.ui.koExtentions {
    module icon {
        interface IconBindingParam {
            no: string;
            width: string;
            height: string;
            extension: string;
        }
        export class NtsIconBindingHandler implements KnockoutBindingHandler {
            init(element: HTMLElement, valueAccessor: () => IconBindingParam): void;
        }
        export class IconBindingHandler implements KnockoutBindingHandler {
            update(el: HTMLElement, value: () => KnockoutObservable<number> | number, allBindingsAccessor: KnockoutAllBindingsAccessor): void;
        }
        export {};
    }
}
declare module nts.uk.ui.koExtentions {
}
declare module nts.uk.ui.koExtentions {
    /**
     * Let binding handler
     */
    class NtsLetBindingHandler implements KnockoutBindingHandler {
        init: (element: HTMLElement, valueAccessor: any, _allBindingsAccessor: KnockoutAllBindingsAccessor, _viewModel: any, bindingContext: KnockoutBindingContext) => {
            controlsDescendantBindings: boolean;
        };
    }
}
declare module nts.uk.ui.koExtentions {
}
declare module nts.uk.ui.koExtentions {
}
declare module nts.uk.ui.koExtentions {
    module mutable {
        class MutableBindingHandler implements KnockoutBindingHandler {
            init: (element: HTMLElement, valueAccessor: () => KnockoutObservable<boolean> | KnockoutComputed<boolean> | boolean | undefined, allBindingsAccessor: KnockoutAllBindingsAccessor, viewModel: any, bindingContext: KnockoutBindingContext) => void;
        }
    }
}
declare module nts.uk.ui.bindings {
    class PrettyPrintBindingHandler implements KnockoutBindingHandler {
        init(element: HTMLElement, valueAccessor: () => 'xml' | 'js', allValueAccessor: KnockoutAllBindingsAccessor): {
            controlsDescendantBindings: boolean;
        };
    }
    class MarkdownBindingHandler implements KnockoutBindingHandler {
        init(element: HTMLElement, valueAccessor: () => string, allValueAccessor: KnockoutAllBindingsAccessor): {
            controlsDescendantBindings: boolean;
        };
    }
}
declare class NtsSortableBindingHandler implements KnockoutBindingHandler {
    ITEMKEY: string;
    INDEXKEY: string;
    LISTKEY: string;
    PARENTKEY: string;
    DRAGKEY: string;
    dataSet: (node: Node, key: string, value: any) => void;
    dataGet: (node: Node, key: string) => any;
    version: string;
    hasNestedSortableFix: () => number | boolean;
    constructor();
    addMetaDataAfterRender: (elements: any, data: any) => void;
    updateIndexFromDestroyedItems: (index: any, items: any) => any;
    stripTemplateWhitespace: (element: any, name: any) => void;
    prepareTemplateOptions: (valueAccessor: any, dataName: any) => any;
    init: (element: HTMLElement, valueAccessor: any, allBindingsAccessor: any, viewModel: any, bindingContext: KnockoutBindingContext) => {
        controlsDescendantBindings: boolean;
    };
    update: (element: HTMLElement, valueAccessor: any, allBindingsAccessor: any, viewModel: any, bindingContext: KnockoutBindingContext) => void;
}
declare module nts.uk.ui.koExtentions {
    module tabrounded {
        class TabRoundedBindingHandler implements KnockoutBindingHandler {
            init(element: HTMLElement, valueAccessor: () => KnockoutObservable<boolean>, allBindingsAccessor: KnockoutAllBindingsAccessor, viewModel: any, bindingContext: KnockoutBindingContext): void;
        }
    }
}
declare module nts.uk.ui.koExtentions {
}
declare module nts.uk.knockout.binding.widget {
    class WidgetBindingHandler implements KnockoutBindingHandler {
        init(element: HTMLDivElement, valueAccessor: () => string | KnockoutObservable<string> | {
            name: string;
            params?: any;
        }, allBindingsAccessor: KnockoutAllBindingsAccessor, viewModel: any, bindingContext: KnockoutBindingContext): {
            controlsDescendantBindings: boolean;
        };
    }
    class WidgetResizeContentBindingHandler implements KnockoutBindingHandler {
        init(element: HTMLDivElement, valueAccessor: () => number | undefined | KnockoutObservable<number | undefined>, allBindingsAccessor: KnockoutAllBindingsAccessor, viewModel: nts.uk.ui.vm.ViewModel & {
            widget: string;
        }, bindingContext: KnockoutBindingContext): {
            controlsDescendantBindings: boolean;
        };
    }
}
declare module nts.uk.ui.sharedvm {
    class KibanTimer {
        elapsedSeconds: number;
        formatted: KnockoutObservable<string>;
        targetComponent: string;
        isTimerStart: KnockoutObservable<boolean>;
        oldDated: KnockoutObservable<Date>;
        interval: any;
        timeUnit: number;
        constructor(target: string, timeUnit?: number);
        run(timer: any): void;
        start(): void;
        end(): void;
    }
}
declare module nts.uk.ui.error {
    class ErrorButtonBindingHandler implements KnockoutBindingHandler {
        init(element: HTMLElement, valueAccessor: () => any, allBindingsAccessor: KnockoutAllBindingsAccessor, viewModel: nts.uk.ui.vm.ViewModel, bindingContext: KnockoutBindingContext): {
            controlsDescendantBindings: boolean;
        };
    }
    class ErrorButtonViewModel extends ko.ViewModel {
    }
}
declare module nts.uk.ui.formlabel {
    class NtsFormLabelComponent extends ko.ViewModel {
        private params;
        html: KnockoutComputed<string>;
        constraint: KnockoutComputed<string>;
        constructor(params: any);
        created(): void;
        mounted(): void;
        destroyed(): void;
    }
    module constraint {
        class PopperBindingHandler implements KnockoutBindingHandler {
            init(element: HTMLElement, valueAccessor: () => string | KnockoutObservable<string>, _allBindingsAccessor: KnockoutAllBindingsAccessor, _viewModel: any, bindingContext: KnockoutBindingContext): {
                controlsDescendantBindings: boolean;
            };
        }
    }
}
declare module nts.uk.ui.header {
    export class HeaderViewModel extends ko.ViewModel {
        ctrl: KnockoutObservable<boolean>;
        click: KnockoutObservable<boolean>;
        menuSet: {
            click: KnockoutObservable<boolean>;
            items: KnockoutObservableArray<MenuSet>;
        };
        menuBars: KnockoutComputed<MenuBar[]>;
        countMenuBar: KnockoutObservable<number>;
        userName: KnockoutObservable<string>;
        userNameClick: KnockoutObservable<boolean>;
        companies: KnockoutObservableArray<any>;
        companyName: KnockoutComputed<string>;
        currentCompanyId: KnockoutObservable<string>;
        companyNameClick: KnockoutObservable<boolean>;
        pgName: KnockoutObservable<string>;
        pgId: KnockoutObservable<string>;
        showManual: KnockoutObservable<boolean>;
        showPersonSetting: KnockoutObservable<boolean>;
        created(): void;
        mounted(): void;
        pgNameInit(name: string): void;
        loadData(): void;
        getName(item: MenuTree): KnockoutComputed<string>;
        selectSet(item: MenuSet, resetCountMenu?: boolean): void;
        setDisplayMenu(): void;
        setHoverMenu(): void;
        positionLastMenuItem(): void;
        selectBar(item: MenuBar): void;
        setScrollMenuBar(): void;
        selectMenu(item: MenuTree, bar: MenuBar): void;
        selectCompany(item: any): void;
        showPrevOrNextSlider(): void;
        hambergerClick(): void;
        itemBarHover(item: MenuBar): void;
        itemBarMouseOut(item: MenuBar): void;
        companiesClick(): void;
        userClick(): void;
        setFalseAllClick(): void;
        handleNextSlider(): void;
        handlePrevSlider(): void;
        settingPerson(): void;
        manual(): void;
        logout(): void;
        private getAvatar;
        private setAvatarByName;
    }
    interface MenuSet {
        selected: boolean;
        companyId: string;
        defaultMenu: 0 | 1;
        menuBar: MenuBar[];
        webMenuCode: string;
        webMenuName: string;
    }
    interface MenuBar {
        hover: KnockoutObservable<boolean>;
        canHover: KnockoutObservable<boolean>;
        click: KnockoutObservable<boolean>;
        backgroundColor: string;
        code: string;
        displayOrder: number;
        link: null | string;
        menuBarId: string;
        menuBarName: string;
        menuCls: number;
        selectedAttr: number;
        system: number;
        textColor: string;
        titleMenu: MenuTitle[];
        display: KnockoutObservable<string>;
    }
    interface MenuTitle {
        backgroundColor: string;
        displayOrder: number;
        imageFile: string;
        textColor: string;
        titleMenuAtr: number;
        titleMenuCode: string;
        titleMenuId: string;
        titleMenuName: string;
        treeMenu: MenuTree[];
    }
    interface MenuTree {
        afterLoginDisplay: number;
        classification: number;
        code: string;
        defaultName: string;
        displayName: string;
        displayOrder: number;
        menuAttr: number;
        programId: string;
        queryString: string;
        screenId: string;
        system: number;
        url: string;
    }
    export {};
}
declare module nts.uk.ui.notification {
    class NotificationViewModel extends ko.ViewModel {
        notification: KnockoutObservable<string>;
        created(): void;
        mounted(): void;
        hide(): void;
        toggle(): void;
    }
}
declare module nts.ui.controls.buttons {
    module links {
        type BS_PARAMS = {
            state: any | KnockoutObservable<any> | KnockoutObservableArray<any>;
            value: any | KnockoutObservable<any>;
            text: string | KnockoutObservable<string>;
            icon: string | KnockoutObservable<string>;
            width: number | KnockoutObservable<number>;
            height: number | KnockoutObservable<number>;
            disabled: boolean | KnockoutObservable<boolean>;
        };
        export class ButtonLinkBindingHandler implements KnockoutBindingHandler {
            init(element: SVGElement, valueAccessor: () => string | KnockoutObservable<string>, allBindingsAccessor: KnockoutAllBindingsAccessor, viewModel: nts.uk.ui.vm.ViewModel, bindingContext: KnockoutBindingContext): {
                controlsDescendantBindings: boolean;
            };
        }
        export class ButtonLinkViewModel extends ko.ViewModel {
            private params;
            icon: KnockoutComputed<string>;
            arrowIcon: KnockoutComputed<string>;
            active: KnockoutObservable<boolean>;
            constructor(params: BS_PARAMS);
            mounted(): void;
            destroyed(): void;
        }
        export {};
    }
    module schedules {
        export class ButtonScheduleBindingHandler implements KnockoutBindingHandler {
            init(element: SVGElement, valueAccessor: () => string | KnockoutObservable<string>, allBindingsAccessor: KnockoutAllBindingsAccessor, viewModel: nts.uk.ui.vm.ViewModel, bindingContext: KnockoutBindingContext): {
                controlsDescendantBindings: boolean;
            };
        }
        type BS_PARAMS = {
            state: any | KnockoutObservable<any> | KnockoutObservableArray<any>;
            value: any | KnockoutObservable<any>;
            text: string | KnockoutObservable<string>;
            icon: string | KnockoutObservable<string>;
            width: number | KnockoutObservable<number>;
            height: number | KnockoutObservable<number>;
            disabled: boolean | KnockoutObservable<boolean>;
        };
        export class ButtonScheduleViewModel extends ko.ViewModel {
            private params;
            icon: KnockoutComputed<string>;
            active: KnockoutObservable<boolean>;
            constructor(params: BS_PARAMS);
            mounted(): void;
            destroyed(): void;
        }
        export {};
    }
    module functional {
        interface FunctionalOptions {
            items: string[] | KnockoutObservableArray<string>;
            select: (selected: string) => void;
        }
        interface DropDownItemOption {
            data: FunctionalOptions;
            viewModel: any;
        }
        export class FunctionalBindingHandler implements KnockoutBindingHandler {
            init(element: HTMLElement, valueAccessor: () => FunctionalOptions, allBindingsAccessor: KnockoutAllBindingsAccessor, viewModel: nts.uk.ui.vm.ViewModel, bindingContext: KnockoutBindingContext): {
                controlsDescendantBindings: boolean;
            };
        }
        interface FunctionalParams {
            show: KnockoutObservable<boolean>;
            dropdown: HTMLElement;
        }
        export class FunctionalButtonViewModel extends ko.ViewModel {
            private params;
            constructor(params: FunctionalParams);
            mounted(): void;
            destroyed(): void;
        }
        export class DropdownContentViewModel extends ko.ViewModel {
            private params;
            items: string[] | KnockoutObservableArray<string>;
            constructor(params: DropDownItemOption);
            mounted(): void;
            select(key: string): void;
        }
        export {};
    }
}
declare module nts.ui.icons {
    class SvgIconBindingHandler implements KnockoutBindingHandler {
        init(element: SVGElement, valueAccessor: () => string | KnockoutObservable<string>, allBindingsAccessor: KnockoutAllBindingsAccessor, viewModel: nts.uk.ui.vm.ViewModel, bindingContext: KnockoutBindingContext): {
            controlsDescendantBindings: boolean;
        };
        update(element: SVGElement, valueAccessor: () => string | KnockoutObservable<string>, allBindingsAccessor: KnockoutAllBindingsAccessor, viewModel: nts.uk.ui.vm.ViewModel, bindingContext: KnockoutBindingContext): void;
    }
    const CALENDAR_SWITCH = "<rect x=\"1.50195\" y=\"1.09424\" width=\"14.0589\" height=\"14.0788\" rx=\"1.5\" fill=\"white\" stroke=\"#30CC40\"/>\n    <path d=\"M7.08887 11.493H9.73723V10.8976H8.82922V6.88013H8.28063C8.0158 7.04308 7.70682 7.14963 7.27173 7.23111V7.68864H8.10407V10.8976H7.08887V11.493Z\" fill=\"#30CC40\"/>\n    <path d=\"M1.00195 2.59424C1.00195 1.48967 1.89738 0.594238 3.00195 0.594238H14.0608C15.1654 0.594238 16.0608 1.48967 16.0608 2.59424V4.59955H1.00195V2.59424Z\" fill=\"#30CC40\"/>\n    <rect x=\"18.4434\" y=\"18.0154\" width=\"14.0589\" height=\"14.0788\" rx=\"1.5\" fill=\"white\" stroke=\"#30CC40\"/>\n    <path d=\"M24.0163 28.2646H27.0115V27.6504H25.8513C25.6243 27.6504 25.3342 27.6692 25.0946 27.6943C26.0783 26.7604 26.7908 25.8391 26.7908 24.9491C26.7908 24.1155 26.2422 23.564 25.391 23.564C24.7856 23.564 24.3758 23.8272 23.9785 24.2534L24.3884 24.6545C24.6343 24.3725 24.937 24.1406 25.3027 24.1406C25.8198 24.1406 26.0909 24.4853 26.0909 24.9867C26.0909 25.7451 25.3847 26.6413 24.0163 27.8447V28.2646Z\" fill=\"#30CC40\"/>\n    <path d=\"M17.9434 19.5154C17.9434 18.4108 18.8388 17.5154 19.9434 17.5154H31.0022C32.1068 17.5154 33.0022 18.4108 33.0022 19.5154V21.5207H17.9434V19.5154Z\" fill=\"#30CC40\"/>\n    <path d=\"M32.9055 15.6753V4.36621L18.0845 4.36621\" stroke=\"#30CC40\" stroke-linecap=\"round\"/>\n    <path d=\"M21.7459 0.634398L18.019 4.36621L21.7459 8.09802\" stroke=\"#30CC40\" stroke-linecap=\"round\"/>\n    <path d=\"M1.0022 17.5154V28.8245L15.8232 28.8245\" stroke=\"#30CC40\" stroke-linecap=\"round\"/>\n    <path d=\"M12.1618 32.5563L15.8887 28.8245L12.1618 25.0926\" stroke=\"#30CC40\" stroke-linecap=\"round\"/>";
    const ARROW_LEFT_SQUARE = "<rect width=\"20\" height=\"20\" rx=\"2\" transform=\"matrix(-1 0 0 1 20 0)\" fill=\"white\"/>\n    <path d=\"M14 10.5C14.2761 10.5 14.5 10.2761 14.5 10C14.5 9.72386 14.2761 9.5 14 9.5V10.5ZM5.64645 9.64645C5.45118 9.84171 5.45118 10.1583 5.64645 10.3536L8.82843 13.5355C9.02369 13.7308 9.34027 13.7308 9.53553 13.5355C9.7308 13.3403 9.7308 13.0237 9.53553 12.8284L6.70711 10L9.53553 7.17157C9.7308 6.97631 9.7308 6.65973 9.53553 6.46447C9.34027 6.2692 9.02369 6.2692 8.82843 6.46447L5.64645 9.64645ZM14 9.5H6V10.5H14V9.5Z\" fill=\"#30CC40\"/>";
    const ARROW_LEFT_SQUARE_DISABLE = "<rect x=\"0.5\" y=\"1.4834\" width=\"19\" height=\"19\" rx=\"1.5\" fill=\"white\" stroke=\"#EAE8F2\"/>\n    <path d=\"M14 11.4834C14.2761 11.4834 14.5 11.2595 14.5 10.9834C14.5 10.7073 14.2761 10.4834 14 10.4834V11.4834ZM5.64645 10.6298C5.45118 10.8251 5.45118 11.1417 5.64645 11.337L8.82843 14.5189C9.02369 14.7142 9.34027 14.7142 9.53553 14.5189C9.7308 14.3237 9.7308 14.0071 9.53553 13.8118L6.70711 10.9834L9.53553 8.15497C9.7308 7.95971 9.7308 7.64313 9.53553 7.44786C9.34027 7.2526 9.02369 7.2526 8.82843 7.44786L5.64645 10.6298ZM14 10.4834H6V11.4834H14V10.4834Z\" fill=\"#C6C6D1\"/>";
    const ARROW_RIGHT_SQUARE = "<rect x=\"0.5\" y=\"1.4834\" width=\"19\" height=\"19\" rx=\"1.5\" fill=\"white\" stroke=\"#30CC40\"/>\n    <path d=\"M6 11.4834C5.72386 11.4834 5.5 11.2595 5.5 10.9834C5.5 10.7073 5.72386 10.4834 6 10.4834V11.4834ZM14.3536 10.6298C14.5488 10.8251 14.5488 11.1417 14.3536 11.337L11.1716 14.5189C10.9763 14.7142 10.6597 14.7142 10.4645 14.5189C10.2692 14.3237 10.2692 14.0071 10.4645 13.8118L13.2929 10.9834L10.4645 8.15497C10.2692 7.95971 10.2692 7.64313 10.4645 7.44786C10.6597 7.2526 10.9763 7.2526 11.1716 7.44786L14.3536 10.6298ZM6 10.4834H14V11.4834H6V10.4834Z\" fill=\"#30CC40\"/>";
    const ARROW_RIGHT = "<path d=\"M1 4.5C0.723858 4.5 0.5 4.27614 0.5 4C0.5 3.72386 0.723858 3.5 1 3.5L1 4.5ZM9.35355 3.64645C9.54882 3.84171 9.54882 4.15829 9.35355 4.35355L6.17157 7.53553C5.97631 7.7308 5.65973 7.7308 5.46447 7.53553C5.2692 7.34027 5.2692 7.02369 5.46447 6.82843L8.29289 4L5.46447 1.17157C5.2692 0.976311 5.2692 0.659728 5.46447 0.464466C5.65973 0.269204 5.97631 0.269204 6.17157 0.464466L9.35355 3.64645ZM1 3.5L9 3.5V4.5H1L1 3.5Z\" fill=\"#30CC40\"/>";
    const ARROW_RIGHT_SELECT = "<path d=\"M0.824219 4.21533C0.548076 4.21533 0.324219 3.99147 0.324219 3.71533C0.324219 3.43919 0.548076 3.21533 0.824219 3.21533L0.824219 4.21533ZM9.17777 3.36178C9.37303 3.55704 9.37303 3.87362 9.17777 4.06889L5.99579 7.25087C5.80053 7.44613 5.48395 7.44613 5.28868 7.25087C5.09342 7.0556 5.09342 6.73902 5.28868 6.54376L8.11711 3.71533L5.28868 0.886905C5.09342 0.691643 5.09342 0.37506 5.28868 0.179798C5.48395 -0.0154641 5.80053 -0.0154641 5.99579 0.179798L9.17777 3.36178ZM0.824219 3.21533L8.82422 3.21533V4.21533H0.824219L0.824219 3.21533Z\" fill=\"white\"/>";
    const ARROW_RIGHT_UNSELECT = "<path d=\"M0.824219 4.21533C0.548076 4.21533 0.324219 3.99147 0.324219 3.71533C0.324219 3.43919 0.548076 3.21533 0.824219 3.21533L0.824219 4.21533ZM9.17777 3.36178C9.37303 3.55704 9.37303 3.87362 9.17777 4.06889L5.99579 7.25087C5.80053 7.44613 5.48395 7.44613 5.28868 7.25087C5.09342 7.0556 5.09342 6.73902 5.28868 6.54376L8.11711 3.71533L5.28868 0.886905C5.09342 0.691643 5.09342 0.37506 5.28868 0.179798C5.48395 -0.0154641 5.80053 -0.0154641 5.99579 0.179798L9.17777 3.36178ZM0.824219 3.21533L8.82422 3.21533V4.21533H0.824219L0.824219 3.21533Z\" fill=\"#30CC40\"/>";
    const AR = "<path d=\"M1.38867 4.59155C1.11253 4.59155 0.888672 4.3677 0.888672 4.09155C0.888672 3.81541 1.11253 3.59155 1.38867 3.59155L1.38867 4.59155ZM9.74223 3.738C9.93749 3.93326 9.93749 4.24984 9.74223 4.44511L6.56024 7.62709C6.36498 7.82235 6.0484 7.82235 5.85314 7.62709C5.65788 7.43182 5.65788 7.11524 5.85314 6.91998L8.68157 4.09155L5.85314 1.26313C5.65788 1.06786 5.65788 0.751281 5.85314 0.556019C6.0484 0.360757 6.36498 0.360757 6.56024 0.556019L9.74223 3.738ZM1.38867 3.59155L9.38867 3.59155V4.59155H1.38867L1.38867 3.59155Z\" fill=\"#30CC40\"/>";
    const CHECKBOX = "<rect x=\"0.388672\" y=\"0.715332\" width=\"32\" height=\"32\" rx=\"2\" fill=\"#44E08C\"/>\n    <path d=\"M21.7 13.8868C22.0906 13.4962 22.0906 12.8631 21.7 12.4726C21.3095 12.082 20.6764 12.082 20.2858 12.4726L21.7 13.8868ZM14.629 20.9578L21.7 13.8868L20.2858 12.4726L13.2148 19.5436L14.629 20.9578Z\" fill=\"white\"/>\n    <path d=\"M12.4923 16.6874C12.1017 16.2969 11.4686 16.2969 11.078 16.6874C10.6875 17.0779 10.6875 17.7111 11.078 18.1016L12.4923 16.6874ZM11.078 18.1016L14.2802 21.3038L15.6944 19.8896L12.4923 16.6874L11.078 18.1016Z\" fill=\"white\"/>";
    const CHECKBOX_SELECT = "<rect x=\"0.388672\" y=\"0.715332\" width=\"32\" height=\"32\" rx=\"2\" fill=\"#FFF\"/>\n    <path d=\"M21.7 13.8868C22.0906 13.4962 22.0906 12.8631 21.7 12.4726C21.3095 12.082 20.6764 12.082 20.2858 12.4726L21.7 13.8868ZM14.629 20.9578L21.7 13.8868L20.2858 12.4726L13.2148 19.5436L14.629 20.9578Z\" fill=\"#44E08C\"/>\n    <path d=\"M12.4923 16.6874C12.1017 16.2969 11.4686 16.2969 11.078 16.6874C10.6875 17.0779 10.6875 17.7111 11.078 18.1016L12.4923 16.6874ZM11.078 18.1016L14.2802 21.3038L15.6944 19.8896L12.4923 16.6874L11.078 18.1016Z\" fill=\"#44E08C\"/>";
    const CHECKBOX_UNSELECT = "<rect x=\"0.388672\" y=\"0.715332\" width=\"32\" height=\"32\" rx=\"2\" fill=\"#44E08C\"/>\n    <path d=\"M21.7 13.8868C22.0906 13.4962 22.0906 12.8631 21.7 12.4726C21.3095 12.082 20.6764 12.082 20.2858 12.4726L21.7 13.8868ZM14.629 20.9578L21.7 13.8868L20.2858 12.4726L13.2148 19.5436L14.629 20.9578Z\" fill=\"white\"/>\n    <path d=\"M12.4923 16.6874C12.1017 16.2969 11.4686 16.2969 11.078 16.6874C10.6875 17.0779 10.6875 17.7111 11.078 18.1016L12.4923 16.6874ZM11.078 18.1016L14.2802 21.3038L15.6944 19.8896L12.4923 16.6874L11.078 18.1016Z\" fill=\"white\"/>";
    const PEOPLES = "<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M15.5445 4C14.9922 4 14.5445 4.44772 14.5445 5V11C14.5445 11.5523 14.9922 12 15.5445 12H21.5245C22.0768 12 22.5245 11.5523 22.5245 11V5C22.5245 4.44772 22.0768 4 21.5245 4H15.5445ZM12.9697 15.9992C12.4174 15.9992 11.9697 16.4469 11.9697 16.9992V31.9992H24.9372V16.9992C24.9372 16.4469 24.4894 15.9992 23.9372 15.9992H12.9697Z\" fill=\"#30CC40\"/>\n        <path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M9.55455 1H3.57459L3.57459 7H9.55455L9.55455 1ZM3.57459 0C3.02231 0 2.57459 0.447715 2.57459 1V7C2.57459 7.55228 3.0223 8 3.57459 8H9.55455C10.1068 8 10.5546 7.55228 10.5546 7V1C10.5546 0.447715 10.1068 0 9.55455 0H3.57459ZM11.9674 13.4119H1L1 27.4119H10V28.4119H1H0V27.4119V13.4119C0 12.8596 0.447715 12.4119 1 12.4119H11.9674C12.5197 12.4119 12.9674 12.8596 12.9674 13.4119V14.051H12.112C12.063 14.051 12.0148 14.0516 11.9674 14.053V13.4119ZM27 28.4119H35.9999H36.9999V27.4119V13.4119C36.9999 12.8596 36.5522 12.4119 35.9999 12.4119H25.0324C24.4801 12.4119 24.0324 12.8596 24.0324 13.4119V14.051H25.0324V13.4119H35.9999V27.4119H27V28.4119ZM27.6082 1H33.5882V7H27.6082V1ZM26.6082 1C26.6082 0.447715 27.0559 0 27.6082 0H33.5882C34.1404 0 34.5882 0.447715 34.5882 1V7C34.5882 7.55228 34.1404 8 33.5882 8H27.6082C27.0559 8 26.6082 7.55228 26.6082 7V1Z\" fill=\"#30CC40\"/>";
    const PEOPLES_SELECT = "<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M16.992 4.78955C16.4397 4.78955 15.992 5.23727 15.992 5.78955V13.0985C15.992 13.6508 16.4397 14.0985 16.992 14.0985H23.7913C24.3436 14.0985 24.7913 13.6508 24.7913 13.0985V5.78955C24.7913 5.23727 24.3436 4.78955 23.7913 4.78955H16.992ZM14.0576 17.2003C13.5053 17.2003 13.0576 17.6481 13.0576 18.2003V32.7153H27.7231V18.2003C27.7231 17.6481 27.2754 17.2003 26.7231 17.2003H14.0576Z\" fill=\"white\"/>\n        <path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M11.1208 1.71533H4.32147V9.02432L11.1208 9.02432V1.71533ZM4.32147 0.715332C3.76919 0.715332 3.32147 1.16305 3.32147 1.71533V9.02432C3.32147 9.5766 3.76919 10.0243 4.32147 10.0243H11.1208C11.673 10.0243 12.1208 9.5766 12.1208 9.02432V1.71533C12.1208 1.16305 11.673 0.715332 11.1208 0.715332H4.32147ZM14.0551 14.1272H1.38965V27.6422H11.0591V28.6422H1.38965H0.389648V27.6422V14.1272C0.389648 13.5749 0.837364 13.1272 1.38965 13.1272H14.0551C14.0794 13.1272 14.1035 13.1281 14.1274 13.1298C14.297 13.7679 14.6203 14.3433 15.0551 14.8139V15.2004H14.0551V14.1272ZM25.7243 14.8167C26.1605 14.3456 26.4848 13.769 26.6547 13.1296C26.6777 13.128 26.7009 13.1272 26.7243 13.1272H39.3898C39.942 13.1272 40.3898 13.5749 40.3898 14.1272V27.6422V28.6422H39.3898H29.7207V27.6422H39.3898V14.1272H26.7243V15.2004H25.7243V14.8167ZM29.6561 1.71533H36.4554V9.02432L29.6561 9.02432V1.71533ZM28.6561 1.71533C28.6561 1.16305 29.1038 0.715332 29.6561 0.715332H36.4554C37.0076 0.715332 37.4554 1.16305 37.4554 1.71533V9.02432C37.4554 9.5766 37.0076 10.0243 36.4554 10.0243H29.6561C29.1038 10.0243 28.6561 9.5766 28.6561 9.02432V1.71533Z\" fill=\"white\"/>";
    const PEOPLES_UNSELECT = "<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M16.992 4.78955C16.4397 4.78955 15.992 5.23727 15.992 5.78955V13.0985C15.992 13.6508 16.4397 14.0985 16.992 14.0985H23.7913C24.3436 14.0985 24.7913 13.6508 24.7913 13.0985V5.78955C24.7913 5.23727 24.3436 4.78955 23.7913 4.78955H16.992ZM14.0576 17.2003C13.5053 17.2003 13.0576 17.6481 13.0576 18.2003V32.7153H27.7231V18.2003C27.7231 17.6481 27.2754 17.2003 26.7231 17.2003H14.0576Z\" fill=\"#30CC40\"/>\n        <path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M11.1208 1.71533H4.32147V9.02432L11.1208 9.02432V1.71533ZM4.32147 0.715332C3.76919 0.715332 3.32147 1.16305 3.32147 1.71533V9.02432C3.32147 9.5766 3.76919 10.0243 4.32147 10.0243H11.1208C11.673 10.0243 12.1208 9.5766 12.1208 9.02432V1.71533C12.1208 1.16305 11.673 0.715332 11.1208 0.715332H4.32147ZM14.0551 14.1272H1.38965V27.6422H11.0591V28.6422H1.38965H0.389648V27.6422V14.1272C0.389648 13.5749 0.837364 13.1272 1.38965 13.1272H14.0551C14.0794 13.1272 14.1035 13.1281 14.1274 13.1298C14.297 13.7679 14.6203 14.3433 15.0551 14.8139V15.2004H14.0551V14.1272ZM25.7243 14.8167C26.1605 14.3456 26.4848 13.769 26.6547 13.1296C26.6777 13.128 26.7009 13.1272 26.7243 13.1272H39.3898C39.942 13.1272 40.3898 13.5749 40.3898 14.1272V27.6422V28.6422H39.3898H29.7207V27.6422H39.3898V14.1272H26.7243V15.2004H25.7243V14.8167ZM29.6561 1.71533H36.4554V9.02432L29.6561 9.02432V1.71533ZM28.6561 1.71533C28.6561 1.16305 29.1038 0.715332 29.6561 0.715332H36.4554C37.0076 0.715332 37.4554 1.16305 37.4554 1.71533V9.02432C37.4554 9.5766 37.0076 10.0243 36.4554 10.0243H29.6561C29.1038 10.0243 28.6561 9.5766 28.6561 9.02432V1.71533Z\" fill=\"#30CC40\"/>";
    const BUILDING = "<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M23 14.5C23 14.2239 23.2239 14 23.5 14H36.5C36.7761 14 37 14.2239 37 14.5V31.5C37 31.7761 36.7761 32 36.5 32H23.5C23.2239 32 23 31.7761 23 31.5V14.5ZM26 17H29V20H26V17ZM29 21H26V24H29V21ZM31 17H34V20H31V17ZM34 21H31V24H34V21Z\" fill=\"white\"/>\n        <path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M0.5 0C0.223858 0 0 0.223858 0 0.5V31.5C0 31.7761 0.223857 32 0.5 32H9V27H15V32H23.5C23.7761 32 24 31.7761 24 31.5V0.5C24 0.223858 23.7761 0 23.5 0H0.5ZM6 5H3V8H6V5ZM3 9H6V12H3V9ZM6 13H3V16H6V13ZM3 17H6V20H3V17ZM6 21H3V24H6V21ZM8 5H11V8H8V5ZM11 9H8V12H11V9ZM8 13H11V16H8V13ZM11 17H8V20H11V17ZM8 21H11V24H8V21ZM16 5H13V8H16V5ZM13 9H16V12H13V9ZM16 13H13V16H16V13ZM13 17H16V20H13V17ZM16 21H13V24H16V21ZM21 5H18V8H21V5ZM18 9H21V12H18V9ZM21 13H18V16H21V13ZM18 17H21V20H18V17ZM21 21H18V24H21V21Z\" fill=\"white\"/>";
    const NETWORK = "<path d=\"M20.0786 11.167L20.0786 15.6503\" stroke=\"#30CC40\" stroke-linecap=\"round\"/>\n        <path d=\"M6.08447 15.6509L6.08447 20.9198\" stroke=\"#30CC40\" stroke-linecap=\"round\"/>\n        <path d=\"M20.0786 15.6509L20.0786 20.9198\" stroke=\"#30CC40\" stroke-linecap=\"round\"/>\n        <path d=\"M33.918 15.6509L33.918 20.9198\" stroke=\"#30CC40\" stroke-linecap=\"round\"/>\n        <path d=\"M6.08447 15.6509L33.9171 15.6509\" stroke=\"#30CC40\" stroke-linecap=\"round\"/>\n        <rect x=\"14.5786\" y=\"0.5\" width=\"11\" height=\"11\" rx=\"0.5\" fill=\"white\" stroke=\"#30CC40\"/>\n        <rect x=\"14.0786\" y=\"20\" width=\"12\" height=\"12\" rx=\"1\" fill=\"#30CC40\"/>\n        <rect x=\"0.000488281\" y=\"20\" width=\"12\" height=\"12\" rx=\"1\" fill=\"#30CC40\"/>\n        <rect x=\"28.0005\" y=\"20\" width=\"12\" height=\"12\" rx=\"1\" fill=\"#30CC40\"/>";
    const COPY = "<rect x=\"0.5\" y=\"0.5\" width=\"15\" height=\"15\" rx=\"0.5\" stroke=\"white\"/>\n        <rect x=\"5\" y=\"4\" width=\"16\" height=\"16\" rx=\"1\" fill=\"white\"/>";
    const PASTE = "<mask id=\"path-1-inside-1\" fill=\"white\">\n        <rect y=\"2\" width=\"16\" height=\"16\" rx=\"0.5\"/>\n        </mask>\n        <rect y=\"2\" width=\"16\" height=\"16\" rx=\"0.5\" stroke=\"#30CC40\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" mask=\"url(#path-1-inside-1)\"/>\n        <rect x=\"5\" y=\"6\" width=\"16\" height=\"16\" rx=\"0.5\" fill=\"#30CC40\"/>\n        <path d=\"M9 11H17\" stroke=\"white\" stroke-linecap=\"round\"/>\n        <path d=\"M9 13H17\" stroke=\"white\" stroke-linecap=\"round\"/>\n        <path d=\"M9 15H17\" stroke=\"white\" stroke-linecap=\"round\"/>\n        <path d=\"M9 17H17\" stroke=\"white\" stroke-linecap=\"round\"/>\n        <rect x=\"4\" width=\"8\" height=\"3\" rx=\"1\" fill=\"#30CC40\"/>";
    const THREE_DOT = "<rect x=\"14\" y=\"7\" width=\"3\" height=\"3\" fill=\"#30CC40\"/>\n        <rect x=\"14\" y=\"13\" width=\"3\" height=\"3\" fill=\"#30CC40\"/>\n        <rect x=\"14\" y=\"19\" width=\"3\" height=\"3\" fill=\"#30CC40\"/>";
    const PAINT = "<mask id=\"mask0\" mask-type=\"alpha\" maskUnits=\"userSpaceOnUse\" x=\"3\" y=\"3\" width=\"9\" height=\"10\">\n        <rect width=\"7\" height=\"7\" rx=\"1\" transform=\"matrix(0.842033 0.539426 -0.535035 0.84483 6.48047 3.27661)\" fill=\"#C4C4C4\"/>\n        </mask>\n        <g mask=\"url(#mask0)\">\n        <path d=\"M7.55496 8.12151L12.3747 7.05259L8.62946 12.9664L2.73522 9.19042L7.55496 8.12151Z\" fill=\"#30CC40\"/>\n        </g>\n        <path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M8.18265 5.55454L10.9977 7.35793L8.32254 11.5821L4.11237 8.88495L6.78603 4.6632L8.13598 5.52802C8.15123 5.53779 8.16681 5.54662 8.18265 5.55454ZM7.25711 3.7774C7.27923 3.78934 7.30107 3.80219 7.32258 3.81597L11.5327 6.5131C11.9978 6.81102 12.1352 7.43077 11.8397 7.89736L9.16457 12.1215C8.86908 12.5881 8.25254 12.7248 7.7875 12.4269L3.57734 9.72978C3.1123 9.43187 2.97485 8.81211 3.27034 8.34553L5.94399 4.12378L4.87616 3.4397C4.64364 3.29074 4.57492 2.98086 4.72266 2.74757C4.87041 2.51428 5.17867 2.44591 5.4112 2.59487L7.25711 3.7774Z\" fill=\"#30CC40\"/>\n        <path d=\"M14.5448 10.6187C14.7042 11.3376 14.1778 12.0658 13.3691 12.2451C12.5603 12.4245 11.7754 11.9871 11.616 11.2682C11.4565 10.5493 12.503 8.34002 12.503 8.34002C12.503 8.34002 14.3854 9.89974 14.5448 10.6187Z\" fill=\"#30CC40\"/>";
    const LIST_PLUS = "<path d=\"M0.5 2C0.5 1.17157 1.17157 0.5 2 0.5H25C25.8284 0.5 26.5 1.17157 26.5 2V3.5H0.5V2Z\" stroke=\"#30CC40\"/>\n        <path d=\"M0.5 2C0.5 1.17157 1.17157 0.5 2 0.5H9.5V3.5H0.5V2Z\" fill=\"#30CC40\" stroke=\"#30CC40\"/>\n        <rect x=\"0.5\" y=\"8.5\" width=\"26\" height=\"3\" stroke=\"#30CC40\"/>\n        <rect x=\"0.5\" y=\"8.5\" width=\"9\" height=\"3\" fill=\"#30CC40\" stroke=\"#30CC40\"/>\n        <rect x=\"0.5\" y=\"16.5\" width=\"26\" height=\"3\" stroke=\"#30CC40\"/>\n        <rect x=\"0.5\" y=\"16.5\" width=\"9\" height=\"3\" fill=\"#30CC40\" stroke=\"#30CC40\"/>\n        <path d=\"M0.5 24.5H26.5V26C26.5 26.8284 25.8284 27.5 25 27.5H2C1.17157 27.5 0.5 26.8284 0.5 26V24.5Z\" stroke=\"#30CC40\"/>\n        <path d=\"M0.5 24.5H9.5V27.5H2C1.17157 27.5 0.5 26.8284 0.5 26V24.5Z\" fill=\"#30CC40\" stroke=\"#30CC40\"/>\n        <rect x=\"33.5\" y=\"31.5\" width=\"17\" height=\"17\" rx=\"1.5\" transform=\"rotate(-180 33.5 31.5)\" fill=\"#30CC40\" stroke=\"#30CC40\"/>\n        <path d=\"M25 19.5173V26.4835\" stroke=\"#F2FFCF\" stroke-linecap=\"round\"/>\n        <path d=\"M21.5168 23L28.4831 23\" stroke=\"#F2FFCF\" stroke-linecap=\"round\"/>";
    const LIST_PLUS_UNSELECT = "<path d=\"M0.5 2C0.5 1.17157 1.17157 0.5 2 0.5H25C25.8284 0.5 26.5 1.17157 26.5 2V3.5H0.5V2Z\" stroke=\"#30CC40\"/>\n        <path d=\"M0.5 2C0.5 1.17157 1.17157 0.5 2 0.5H9.5V3.5H0.5V2Z\" fill=\"#30CC40\" stroke=\"#30CC40\"/>\n        <rect x=\"0.5\" y=\"8.5\" width=\"26\" height=\"3\" stroke=\"#30CC40\"/>\n        <rect x=\"0.5\" y=\"8.5\" width=\"9\" height=\"3\" fill=\"#30CC40\" stroke=\"#30CC40\"/>\n        <rect x=\"0.5\" y=\"16.5\" width=\"26\" height=\"3\" stroke=\"#30CC40\"/>\n        <rect x=\"0.5\" y=\"16.5\" width=\"9\" height=\"3\" fill=\"#30CC40\" stroke=\"#30CC40\"/>\n        <path d=\"M0.5 24.5H26.5V26C26.5 26.8284 25.8284 27.5 25 27.5H2C1.17157 27.5 0.5 26.8284 0.5 26V24.5Z\" stroke=\"#30CC40\"/>\n        <path d=\"M0.5 24.5H9.5V27.5H2C1.17157 27.5 0.5 26.8284 0.5 26V24.5Z\" fill=\"#30CC40\" stroke=\"#30CC40\"/>\n        <rect x=\"33.5\" y=\"31.5\" width=\"17\" height=\"17\" rx=\"1.5\" transform=\"rotate(-180 33.5 31.5)\" fill=\"#30CC40\" stroke=\"#30CC40\"/>\n        <path d=\"M25 19.5173V26.4835\" stroke=\"#F2FFCF\" stroke-linecap=\"round\"/>\n        <path d=\"M21.5168 23L28.4831 23\" stroke=\"#F2FFCF\" stroke-linecap=\"round\"/>";
    const LIST_PLUS_SELECT = "<path d=\"M0.5 2C0.5 1.17157 1.17157 0.5 2 0.5H25C25.8284 0.5 26.5 1.17157 26.5 2V3.5H0.5V2Z\" stroke=\"#FFF\"/>\n        <path d=\"M0.5 2C0.5 1.17157 1.17157 0.5 2 0.5H9.5V3.5H0.5V2Z\" fill=\"#FFF\" stroke=\"#FFF\"/>\n        <rect x=\"0.5\" y=\"8.5\" width=\"26\" height=\"3\" stroke=\"#FFF\"/>\n        <rect x=\"0.5\" y=\"8.5\" width=\"9\" height=\"3\" fill=\"#FFF\" stroke=\"#FFF\"/>\n        <rect x=\"0.5\" y=\"16.5\" width=\"26\" height=\"3\" stroke=\"#FFF\"/>\n        <rect x=\"0.5\" y=\"16.5\" width=\"9\" height=\"3\" fill=\"#FFF\" stroke=\"#FFF\"/>\n        <path d=\"M0.5 24.5H26.5V26C26.5 26.8284 25.8284 27.5 25 27.5H2C1.17157 27.5 0.5 26.8284 0.5 26V24.5Z\" stroke=\"#FFF\"/>\n        <path d=\"M0.5 24.5H9.5V27.5H2C1.17157 27.5 0.5 26.8284 0.5 26V24.5Z\" fill=\"#FFF\" stroke=\"#FFF\"/>\n        <rect x=\"33.5\" y=\"31.5\" width=\"17\" height=\"17\" rx=\"1.5\" transform=\"rotate(-180 33.5 31.5)\" fill=\"#FFF\" stroke=\"#FFF\"/>\n        <path d=\"M25 19.5173V26.4835\" stroke=\"#30CC40\" stroke-linecap=\"round\"/>\n        <path d=\"M21.5168 23L28.4831 23\" stroke=\"#30CC40\" stroke-linecap=\"round\"/>";
    const PLUS_SQUARE = "<rect width=\"30\" height=\"30\" rx=\"2\" fill=\"white\"/>\n        <path d=\"M15 10V20\" stroke=\"#44E08C\" stroke-width=\"2\" stroke-linecap=\"square\"/>\n        <path d=\"M10 15L20 15\" stroke=\"#44E08C\" stroke-width=\"2\" stroke-linecap=\"square\"/>";
    const LOCATION = "<mask id=\"path-1-outside-1\" maskUnits=\"userSpaceOnUse\" x=\"2\" y=\"0\" width=\"8\" height=\"10\" fill=\"black\">\n        <rect fill=\"white\" x=\"2\" width=\"8\" height=\"10\"/>\n        <path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M6 9C6 9 9 6 9 4C9 2.34315 7.65685 1 6 1C4.34315 1 3 2.34315 3 4C3 6 6 9 6 9ZM6 5C5.44772 5 5 4.55228 5 4C5 3.44772 5.44772 3 6 3C6.55228 3 7 3.44772 7 4C7 4.55228 6.55228 5 6 5Z\"/>\n        </mask>\n        <path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M6 9C6 9 9 6 9 4C9 2.34315 7.65685 1 6 1C4.34315 1 3 2.34315 3 4C3 6 6 9 6 9ZM6 5C5.44772 5 5 4.55228 5 4C5 3.44772 5.44772 3 6 3C6.55228 3 7 3.44772 7 4C7 4.55228 6.55228 5 6 5Z\" fill=\"#30CC40\"/>\n        <path d=\"M6 9L5.29289 9.70711C5.68342 10.0976 6.31658 10.0976 6.70711 9.70711L6 9ZM8 4C8 4.27342 7.88977 4.67189 7.63682 5.17779C7.39199 5.66745 7.05468 6.1771 6.7 6.65C6.34775 7.11967 5.99309 7.53366 5.72546 7.83104C5.59215 7.97916 5.48168 8.09695 5.40555 8.17671C5.36751 8.21656 5.33813 8.24682 5.31886 8.26653C5.30922 8.27638 5.30212 8.28358 5.29773 8.28802C5.29553 8.29024 5.29402 8.29176 5.2932 8.29258C5.2928 8.29299 5.29257 8.29322 5.29251 8.29327C5.29249 8.2933 5.29251 8.29328 5.29257 8.29322C5.2926 8.29319 5.29268 8.29311 5.2927 8.29309C5.29279 8.293 5.29289 8.29289 6 9C6.70711 9.70711 6.70723 9.70698 6.70737 9.70684C6.70743 9.70678 6.70758 9.70663 6.70771 9.70651C6.70795 9.70626 6.70824 9.70597 6.70858 9.70563C6.70925 9.70496 6.71011 9.7041 6.71114 9.70306C6.71321 9.70098 6.716 9.69817 6.71948 9.69465C6.72645 9.68761 6.73619 9.67772 6.74853 9.66511C6.77319 9.6399 6.80827 9.60375 6.85226 9.55766C6.94019 9.46555 7.0641 9.33334 7.21204 9.16896C7.50691 8.84134 7.90225 8.38033 8.3 7.85C8.69532 7.3229 9.10801 6.70755 9.42568 6.07221C9.73523 5.45311 10 4.72658 10 4H8ZM6 2C7.10457 2 8 2.89543 8 4H10C10 1.79086 8.20914 0 6 0V2ZM4 4C4 2.89543 4.89543 2 6 2V0C3.79086 0 2 1.79086 2 4H4ZM6 9C6.70711 8.29289 6.70721 8.293 6.7073 8.29309C6.70732 8.29311 6.7074 8.29319 6.70743 8.29322C6.70749 8.29328 6.70751 8.2933 6.70749 8.29327C6.70743 8.29322 6.7072 8.29299 6.7068 8.29258C6.70598 8.29176 6.70447 8.29024 6.70227 8.28802C6.69788 8.28358 6.69078 8.27638 6.68114 8.26653C6.66187 8.24682 6.63249 8.21656 6.59445 8.17671C6.51832 8.09695 6.40785 7.97916 6.27454 7.83104C6.00691 7.53366 5.65225 7.11967 5.3 6.65C4.94532 6.1771 4.60801 5.66745 4.36318 5.17779C4.11023 4.67189 4 4.27342 4 4H2C2 4.72658 2.26477 5.45311 2.57432 6.07221C2.89199 6.70755 3.30468 7.3229 3.7 7.85C4.09775 8.38033 4.49309 8.84134 4.78796 9.16896C4.9359 9.33334 5.05981 9.46555 5.14774 9.55766C5.19173 9.60375 5.22681 9.6399 5.25147 9.66511C5.26381 9.67772 5.27355 9.68761 5.28052 9.69465C5.284 9.69817 5.28679 9.70098 5.28886 9.70306C5.28989 9.7041 5.29075 9.70496 5.29142 9.70563C5.29176 9.70597 5.29205 9.70626 5.29229 9.70651C5.29242 9.70663 5.29257 9.70678 5.29263 9.70684C5.29277 9.70698 5.29289 9.70711 6 9ZM4 4C4 5.10457 4.89543 6 6 6V4H4ZM6 2C4.89543 2 4 2.89543 4 4H6V2ZM8 4C8 2.89543 7.10457 2 6 2V4H8ZM6 6C7.10457 6 8 5.10457 8 4H6V6Z\" fill=\"white\" mask=\"url(#path-1-outside-1)\"/>\n        <path d=\"M1 11H11\" stroke=\"#30CC40\" stroke-linecap=\"round\" stroke-dasharray=\"3 3\"/>";
    const FILE_PLUS = "<path d=\"M0 1C0 0.734784 0.105357 0.48043 0.292893 0.292893C0.48043 0.105357 0.734784 0 1 0H5C5.1326 2.83187e-05 5.25975 0.0527253 5.3535 0.1465L7.8535 2.6465C7.94728 2.74025 7.99997 2.8674 8 3V9C8 9.26522 7.89464 9.51957 7.70711 9.70711C7.51957 9.89464 7.26522 10 7 10H1C0.734784 10 0.48043 9.89464 0.292893 9.70711C0.105357 9.51957 0 9.26522 0 9V1ZM6.793 3L5 1.207V3H6.793ZM4 1H1V9H7V4H4.5C4.36739 4 4.24021 3.94732 4.14645 3.85355C4.05268 3.75979 4 3.63261 4 3.5V1ZM4 5C4.13261 5 4.25979 5.05268 4.35355 5.14645C4.44732 5.24021 4.5 5.36739 4.5 5.5V6H5C5.13261 6 5.25979 6.05268 5.35355 6.14645C5.44732 6.24021 5.5 6.36739 5.5 6.5C5.5 6.63261 5.44732 6.75979 5.35355 6.85355C5.25979 6.94732 5.13261 7 5 7H4.5V7.5C4.5 7.63261 4.44732 7.75979 4.35355 7.85355C4.25979 7.94732 4.13261 8 4 8C3.86739 8 3.74021 7.94732 3.64645 7.85355C3.55268 7.75979 3.5 7.63261 3.5 7.5V7H3C2.86739 7 2.74021 6.94732 2.64645 6.85355C2.55268 6.75979 2.5 6.63261 2.5 6.5C2.5 6.36739 2.55268 6.24021 2.64645 6.14645C2.74021 6.05268 2.86739 6 3 6H3.5V5.5C3.5 5.36739 3.55268 5.24021 3.64645 5.14645C3.74021 5.05268 3.86739 5 4 5Z\" fill=\"#30CC40\"/>";
    const PRINTER = "<path d=\"M2.36621 0.3125C2.36621 0.139911 2.49446 0 2.65267 0H7.31785C7.47605 0 7.60431 0.139911 7.60431 0.3125V2.07792H2.36621V0.3125Z\" fill=\"#30CC40\"/>\n        <path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M7.31785 0.3125H2.65267V1.76542H7.31785V0.3125ZM2.65267 0C2.49446 0 2.36621 0.139911 2.36621 0.3125V2.07792H7.60431V0.3125C7.60431 0.139911 7.47605 0 7.31785 0H2.65267Z\" fill=\"#30CC40\"/>\n        <path d=\"M0 2.96265C0 2.61747 0.256504 2.33765 0.572917 2.33765H9.42708C9.74349 2.33765 10 2.61747 10 2.96265V7.5568C10 7.90198 9.7435 8.1818 9.42708 8.1818H0.572917C0.256504 8.1818 0 7.90198 0 7.5568V2.96265Z\" fill=\"#30CC40\"/>\n        <path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M9.42708 2.65015H0.572917C0.41471 2.65015 0.286458 2.79006 0.286458 2.96265V7.5568C0.286458 7.72939 0.41471 7.8693 0.572917 7.8693H9.42708C9.58529 7.8693 9.71354 7.72939 9.71354 7.5568V2.96265C9.71354 2.79006 9.58529 2.65015 9.42708 2.65015ZM0.572917 2.33765C0.256504 2.33765 0 2.61747 0 2.96265V7.5568C0 7.90198 0.256504 8.1818 0.572917 8.1818H9.42708C9.7435 8.1818 10 7.90198 10 7.5568V2.96265C10 2.61747 9.7435 2.33765 9.42708 2.33765H0.572917Z\" fill=\"#30CC40\"/>\n        <path d=\"M2.38086 4.91064C2.38086 4.56547 2.63736 4.28564 2.95378 4.28564H7.04604C7.36245 4.28564 7.61895 4.56547 7.61895 4.91064V9.37493C7.61895 9.72011 7.36245 9.99993 7.04604 9.99993H2.95378C2.63736 9.99993 2.38086 9.72011 2.38086 9.37493V4.91064Z\" fill=\"white\"/>\n        <path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M7.04604 4.59814H2.95378C2.79557 4.59814 2.66732 4.73806 2.66732 4.91064V9.37493C2.66732 9.54752 2.79557 9.68743 2.95378 9.68743H7.04604C7.20424 9.68743 7.3325 9.54752 7.3325 9.37493V4.91064C7.3325 4.73806 7.20424 4.59814 7.04604 4.59814ZM2.95378 4.28564C2.63736 4.28564 2.38086 4.56547 2.38086 4.91064V9.37493C2.38086 9.72011 2.63736 9.99993 2.95378 9.99993H7.04604C7.36245 9.99993 7.61895 9.72011 7.61895 9.37493V4.91064C7.61895 4.56547 7.36245 4.28564 7.04604 4.28564H2.95378Z\" fill=\"#30CC40\"/>\n        <path d=\"M8.00879 4.12939C8.00879 3.95681 8.13704 3.81689 8.29525 3.81689H8.58171C8.73991 3.81689 8.86816 3.95681 8.86816 4.12939V4.44189C8.86816 4.61448 8.73991 4.75439 8.58171 4.75439H8.29525C8.13704 4.75439 8.00879 4.61448 8.00879 4.44189V4.12939Z\" fill=\"#F1FDFB\"/>";
    const NO_IMAGE = "<rect width=\"106\" height=\"106\" rx=\"2\" transform=\"matrix(-1 0 0 1 106 0)\" fill=\"#EAE8F2\"/>\n        <path d=\"M23.9872 85.8994H25.8072V82.0384C25.8072 80.9334 25.6642 79.7244 25.5732 78.6844H25.6382L26.6132 80.7514L29.3952 85.8994H31.3452V76.2664H29.5252V80.1144C29.5252 81.2064 29.6812 82.4804 29.7722 83.4814H29.7072L28.7452 81.4014L25.9502 76.2664H23.9872V85.8994ZM36.6105 86.0814C38.4305 86.0814 40.1075 84.6774 40.1075 82.2594C40.1075 79.8414 38.4305 78.4374 36.6105 78.4374C34.7905 78.4374 33.1135 79.8414 33.1135 82.2594C33.1135 84.6774 34.7905 86.0814 36.6105 86.0814ZM36.6105 84.5214C35.6225 84.5214 35.0635 83.6374 35.0635 82.2594C35.0635 80.8944 35.6225 79.9974 36.6105 79.9974C37.5985 79.9974 38.1575 80.8944 38.1575 82.2594C38.1575 83.6374 37.5985 84.5214 36.6105 84.5214ZM44.8075 85.8994H46.7315V76.2664H44.8075V85.8994ZM48.9425 85.8994H50.8535V80.8944C51.3605 80.3484 51.8285 80.0754 52.2445 80.0754C52.9335 80.0754 53.2715 80.4654 53.2715 81.5964V85.8994H55.1695V80.8944C55.6895 80.3484 56.1575 80.0754 56.5735 80.0754C57.2625 80.0754 57.5875 80.4654 57.5875 81.5964V85.8994H59.4985V81.3624C59.4985 79.5294 58.7835 78.4374 57.2365 78.4374C56.2875 78.4374 55.5855 79.0094 54.9225 79.7114C54.5715 78.9054 53.9605 78.4374 52.9205 78.4374C51.9715 78.4374 51.2955 78.9574 50.6845 79.5944H50.6455L50.5025 78.6194H48.9425V85.8994ZM63.2668 86.0814C64.0988 86.0814 64.8268 85.6654 65.4638 85.1194H65.5158L65.6458 85.8994H67.2058V81.6484C67.2058 79.5424 66.2568 78.4374 64.4108 78.4374C63.2668 78.4374 62.2268 78.8664 61.3688 79.3994L62.0578 80.6604C62.7338 80.2704 63.3838 79.9714 64.0598 79.9714C64.9568 79.9714 65.2688 80.5174 65.3078 81.2324C62.3698 81.5444 61.1088 82.3634 61.1088 83.9234C61.1088 85.1584 61.9668 86.0814 63.2668 86.0814ZM63.8908 84.5864C63.3318 84.5864 62.9288 84.3394 62.9288 83.7674C62.9288 83.1174 63.5268 82.6234 65.3078 82.4024V83.8714C64.8398 84.3264 64.4368 84.5864 63.8908 84.5864ZM71.7145 89.0584C74.1455 89.0584 75.6795 87.9404 75.6795 86.4714C75.6795 85.1974 74.7175 84.6514 72.9625 84.6514H71.7275C70.8695 84.6514 70.5835 84.4434 70.5835 84.0534C70.5835 83.7544 70.7005 83.5984 70.8955 83.4294C71.2075 83.5334 71.5455 83.5984 71.8315 83.5984C73.3915 83.5984 74.6395 82.7664 74.6395 81.1284C74.6395 80.6734 74.4965 80.2704 74.3145 80.0234H75.5495V78.6194H72.9235C72.6245 78.5154 72.2345 78.4374 71.8315 78.4374C70.2845 78.4374 68.8935 79.3604 68.8935 81.0634C68.8935 81.9214 69.3615 82.6104 69.8685 82.9744V83.0264C69.4265 83.3384 69.0495 83.8454 69.0495 84.3914C69.0495 84.9894 69.3355 85.3664 69.7125 85.6134V85.6784C69.0495 86.0554 68.6725 86.5754 68.6725 87.1864C68.6725 88.4734 69.9985 89.0584 71.7145 89.0584ZM71.8315 82.4154C71.1945 82.4154 70.6875 81.9344 70.6875 81.0634C70.6875 80.2184 71.1815 79.7374 71.8315 79.7374C72.4815 79.7374 72.9755 80.2184 72.9755 81.0634C72.9755 81.9344 72.4685 82.4154 71.8315 82.4154ZM72.0005 87.8494C70.9475 87.8494 70.2715 87.4984 70.2715 86.8874C70.2715 86.5884 70.4145 86.3024 70.7395 86.0424C70.9995 86.1074 71.3115 86.1464 71.7535 86.1464H72.6375C73.4175 86.1464 73.8465 86.2764 73.8465 86.7964C73.8465 87.3684 73.0925 87.8494 72.0005 87.8494ZM79.8411 86.0814C80.7381 86.0814 81.6611 85.7694 82.3761 85.2754L81.7261 84.1054C81.2061 84.4304 80.6861 84.6124 80.0881 84.6124C79.0091 84.6124 78.2291 83.9884 78.0731 82.7924H82.5581C82.6101 82.6234 82.6491 82.2724 82.6491 81.9084C82.6491 79.9064 81.6091 78.4374 79.6071 78.4374C77.8781 78.4374 76.2141 79.9064 76.2141 82.2594C76.2141 84.6644 77.8001 86.0814 79.8411 86.0814ZM78.0471 81.5184C78.1901 80.4654 78.8661 79.9194 79.6331 79.9194C80.5691 79.9194 81.0111 80.5434 81.0111 81.5184H78.0471Z\" fill=\"white\"/>\n        <rect x=\"45\" y=\"20\" width=\"16\" height=\"16\" rx=\"4\" fill=\"white\"/>\n        <path d=\"M36 44.8994C36 42.6903 37.7909 40.8994 40 40.8994H65.3642C67.5733 40.8994 69.3642 42.6903 69.3642 44.8994V62.8994H36V44.8994Z\" fill=\"white\"/>";
    const SELECTED_UNSELECT = "<path d=\"M14.168 9.35705L6.78567 6.5993C6.73303 6.57952 6.67583 6.5753 6.62086 6.58713C6.56589 6.59896 6.51547 6.62635 6.47556 6.66605C6.43565 6.70575 6.40794 6.75609 6.39571 6.81111C6.38348 6.86612 6.38725 6.9235 6.40656 6.97643L9.17201 14.3893C9.19347 14.4468 9.23227 14.496 9.28299 14.5303C9.33371 14.5645 9.39383 14.5821 9.45496 14.5805C9.5161 14.5788 9.57521 14.5581 9.62405 14.5212C9.67289 14.4843 9.70904 14.4331 9.72745 14.3746L10.518 11.7966L13.1982 14.4188C13.2533 14.4737 13.3278 14.5045 13.4054 14.5045C13.483 14.5045 13.5575 14.4737 13.6126 14.4188L14.3032 13.7264C14.3579 13.6712 14.3887 13.5966 14.3887 13.5187C14.3887 13.4409 14.3579 13.3662 14.3032 13.311L11.6318 10.7006L14.168 9.9139C14.2258 9.89386 14.2759 9.85628 14.3113 9.80638C14.3467 9.75647 14.3658 9.69674 14.3658 9.63547C14.3658 9.57421 14.3467 9.51447 14.3113 9.46457C14.2759 9.41467 14.2258 9.37708 14.168 9.35705Z\" fill=\"#30CC40\"/>\n        <mask id=\"path-2-inside-1\" fill=\"white\">\n        <rect x=\"0.388672\" y=\"0.580566\" width=\"20\" height=\"20\" rx=\"0.5\"/>\n        </mask>\n        <rect x=\"0.388672\" y=\"0.580566\" width=\"20\" height=\"20\" rx=\"0.5\" stroke=\"#30CC40\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"5 5\" mask=\"url(#path-2-inside-1)\"/>";
    const SELECTED_SELECT = "<path d=\"M14.168 9.35705L6.78567 6.5993C6.73303 6.57952 6.67583 6.5753 6.62086 6.58713C6.56589 6.59896 6.51547 6.62635 6.47556 6.66605C6.43565 6.70575 6.40794 6.75609 6.39571 6.81111C6.38348 6.86612 6.38725 6.9235 6.40656 6.97643L9.17201 14.3893C9.19347 14.4468 9.23227 14.496 9.28299 14.5303C9.33371 14.5645 9.39383 14.5821 9.45496 14.5805C9.5161 14.5788 9.57521 14.5581 9.62405 14.5212C9.67289 14.4843 9.70904 14.4331 9.72745 14.3746L10.518 11.7966L13.1982 14.4188C13.2533 14.4737 13.3278 14.5045 13.4054 14.5045C13.483 14.5045 13.5575 14.4737 13.6126 14.4188L14.3032 13.7264C14.3579 13.6712 14.3887 13.5966 14.3887 13.5187C14.3887 13.4409 14.3579 13.3662 14.3032 13.311L11.6318 10.7006L14.168 9.9139C14.2258 9.89386 14.2759 9.85628 14.3113 9.80638C14.3467 9.75647 14.3658 9.69674 14.3658 9.63547C14.3658 9.57421 14.3467 9.51447 14.3113 9.46457C14.2759 9.41467 14.2258 9.37708 14.168 9.35705Z\" fill=\"white\"/>\n        <mask id=\"path-2-inside-1\" fill=\"white\">\n        <rect x=\"0.388672\" y=\"0.580566\" width=\"20\" height=\"20\" rx=\"0.5\"/>\n        </mask>\n        <rect x=\"0.388672\" y=\"0.580566\" width=\"20\" height=\"20\" rx=\"0.5\" stroke=\"white\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"5 5\" mask=\"url(#path-2-inside-1)\"/>";
    const PASTE_UNSELECT = "<mask id=\"path-1-inside-1\" fill=\"white\">\n    <rect x=\"0.737305\" y=\"2.58057\" width=\"16\" height=\"16\" rx=\"0.5\"/>\n    </mask>\n    <rect x=\"0.737305\" y=\"2.58057\" width=\"16\" height=\"16\" rx=\"0.5\" stroke=\"#30CC40\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" mask=\"url(#path-1-inside-1)\"/>\n    <rect x=\"5.7373\" y=\"6.58057\" width=\"16\" height=\"16\" rx=\"0.5\" fill=\"#30CC40\"/>\n    <path d=\"M9.7373 11.5806H17.7373\" stroke=\"white\" stroke-linecap=\"round\"/>\n    <path d=\"M9.7373 13.5806H17.7373\" stroke=\"white\" stroke-linecap=\"round\"/>\n    <path d=\"M9.7373 15.5806H17.7373\" stroke=\"white\" stroke-linecap=\"round\"/>\n    <path d=\"M9.7373 17.5806H17.7373\" stroke=\"white\" stroke-linecap=\"round\"/>\n    <rect x=\"4.7373\" y=\"0.580566\" width=\"8\" height=\"3\" rx=\"1\" fill=\"#30CC40\"/>";
    const PASTE_SELECT = "<mask id=\"path-1-inside-1\" fill=\"white\">\n    <rect x=\"0.737305\" y=\"2.58057\" width=\"16\" height=\"16\" rx=\"0.5\"/>\n    </mask>\n    <rect x=\"0.737305\" y=\"2.58057\" width=\"16\" height=\"16\" rx=\"0.5\" stroke=\"white\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" mask=\"url(#path-1-inside-1)\"/>\n    <rect x=\"5.7373\" y=\"6.58057\" width=\"16\" height=\"16\" rx=\"0.5\" fill=\"white\"/>\n    <path d=\"M9.7373 11.5806H17.7373\" stroke=\"#30CC40\" stroke-linecap=\"round\"/>\n    <path d=\"M9.7373 13.5806H17.7373\" stroke=\"#30CC40\" stroke-linecap=\"round\"/>\n    <path d=\"M9.7373 15.5806H17.7373\" stroke=\"#30CC40\" stroke-linecap=\"round\"/>\n    <path d=\"M9.7373 17.5806H17.7373\" stroke=\"#30CC40\" stroke-linecap=\"round\"/>\n    <rect x=\"4.7373\" y=\"0.580566\" width=\"8\" height=\"3\" rx=\"1\" fill=\"white\"/>";
    const INFO = "<circle cx=\"6\" cy=\"6\" r=\"6\" fill=\"#30CC40\"/><path d=\"M5.15051 9.80005V4.61005H6.85051V9.80005H5.15051ZM6.85051 2.66005V3.96005H5.15051V2.66005H6.85051Z\" fill=\"white\"/>";
}
declare module nts.uk.ui.layout {
    class MasterUIViewModelBindingHandler implements KnockoutBindingHandler {
        init(element: HTMLElement, valueAccessor: () => any, allBindingsAccessor: KnockoutAllBindingsAccessor, viewModel: nts.uk.ui.vm.ViewModel, bindingContext: KnockoutBindingContext): {
            controlsDescendantBindings: boolean;
        };
    }
    class KibanUIViewModelBindingHandler implements KnockoutBindingHandler {
        init(element: HTMLElement, valueAccessor: () => any, allBindingsAccessor: KnockoutAllBindingsAccessor, viewModel: nts.uk.ui.vm.ViewModel, bindingContext: KnockoutBindingContext): {
            controlsDescendantBindings: boolean;
        };
    }
    class MasterUINotificationBindingHandler implements KnockoutBindingHandler {
        init(element: HTMLElement, valueAccessor: () => any, allBindingsAccessor: KnockoutAllBindingsAccessor, viewModel: nts.uk.ui.vm.ViewModel, bindingContext: KnockoutBindingContext): {
            controlsDescendantBindings: boolean;
        };
    }
    class MasterUIHeaderBindingHandler implements KnockoutBindingHandler {
        init(element: HTMLElement, valueAccessor: () => any, allBindingsAccessor: KnockoutAllBindingsAccessor, viewModel: nts.uk.ui.vm.ViewModel, bindingContext: KnockoutBindingContext): {
            controlsDescendantBindings: boolean;
        };
    }
    class MasterUIBindingHandler implements KnockoutBindingHandler {
        init(element: HTMLElement, valueAccessor: () => any, allBindingsAccessor: KnockoutAllBindingsAccessor, viewModel: nts.uk.ui.vm.ViewModel, bindingContext: KnockoutBindingContext): {
            controlsDescendantBindings: boolean;
        };
    }
    class PGNameBindingHandler implements KnockoutBindingHandler {
        init(element: HTMLElement, valueAccessor: () => KnockoutObservable<string | boolean>, allBindingsAccessor: KnockoutAllBindingsAccessor, viewModel: nts.uk.ui.vm.ViewModel, bindingContext: KnockoutBindingContext & {
            $vm: nts.uk.ui.vm.ViewModel;
        }): {
            controlsDescendantBindings: boolean;
        };
    }
    class MasterUIFunctionalBindingHandler implements KnockoutBindingHandler {
        init(element: HTMLElement, valueAccessor: () => 'top' | 'bottom', allBindingsAccessor: KnockoutAllBindingsAccessor, viewModel: nts.uk.ui.vm.ViewModel, bindingContext: KnockoutBindingContext & {
            $vm: nts.uk.ui.vm.ViewModel;
        }): {
            controlsDescendantBindings: boolean;
        };
    }
    class MasterUIContentBindingHandler implements KnockoutBindingHandler {
        init(element: HTMLElement, valueAccessor: () => number, allBindingsAccessor: KnockoutAllBindingsAccessor, viewModel: nts.uk.ui.vm.ViewModel, bindingContext: KnockoutBindingContext): {
            controlsDescendantBindings: boolean;
        };
        update(element: HTMLElement, valueAccessor: () => number, allBindingsAccessor: KnockoutAllBindingsAccessor, viewModel: nts.uk.ui.vm.ViewModel, bindingContext: KnockoutBindingContext): void;
    }
    class FloatingButtonsBindingHandler implements KnockoutBindingHandler {
        init(element: HTMLElement, valueAccessor: () => KnockoutObservable<boolean>, allBindingsAccessor: KnockoutAllBindingsAccessor, viewModel: any, bindingContext: KnockoutBindingContext): void | {
            controlsDescendantBindings: boolean;
        };
    }
}