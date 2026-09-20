/**
 * useNtsDatepicker  Ekiểu public
 */
import type {MaybeRef, Ref} from 'vue';
import type {DatePickerValueType} from './datepicker-config';
import type {CssRanger, FuncChangeYearOnTooltip} from './datepicker-normalizer-types';

export interface UseNtsDatepickerOptions {
    inputRef: Ref<any>;
    wrapperRef?: Ref<any>;
    prevButtonRef?: Ref<any>;
    nextButtonRef?: Ref<any>;
    modelValue: Ref<string | Date | null | undefined>;
    enable: Ref<boolean>;
    required?: MaybeRef<boolean>;
    name?: MaybeRef<string | undefined>;
    constraint?: MaybeRef<string | undefined>;
    type?: MaybeRef<string | undefined>;
    format?: MaybeRef<string | undefined>;
    valueFormat?: MaybeRef<string | undefined>;
    valueType?: MaybeRef<DatePickerValueType | undefined>;
    startDate?: Ref<string | Date | null | undefined>;
    endDate?: Ref<string | Date | null | undefined>;
    autoHide?: boolean;
    /** Hiển thềEdatepicker sau khởi tạo (tương đương tgrid ramass) */
    autoOpen?: boolean;
    /** false  Egiữ picker trên body (xử lý overflow tgrid) */
    flipPicker?: boolean;
    /** true  Eshow sau khi click ô xong (tránh đóng ngay bởi clickDoc) */
    deferShowUntilClickEnd?: boolean;
    /** z-index picker (TGrid cần cao hơn mgrid overlay) */
    zIndex?: number;
    /** pick.datepicker  Egrid inline commit sau khi chọn ngày trên lịch */
    onPickerPick?: () => void;
    pickOnly?: MaybeRef<boolean>;
    fiscalYear?: MaybeRef<boolean>;
    fiscalMonthsMode?: MaybeRef<boolean>;
    cssRanger?: MaybeRef<CssRanger | undefined>;
    defaultClass?: MaybeRef<string | undefined>;
    acceptJapaneseCalendar?: MaybeRef<boolean>;
    clickTimeButtons?: MaybeRef<number | undefined>;
    funcChangeYearOnTooltip?: FuncChangeYearOnTooltip;
    onDayOfWeekChange?: (label: string) => void;
    onUpdate: (value: string | Date | null) => void;
    onChange?: (value: string | Date | null) => void;
    onValidate?: () => void;
}

export interface UseNtsDatepickerReturn {
    inputId: string;
    dayOfWeekLabel: Ref<string>;
    validate: () => void;
    hasError: () => boolean;
    setInitDate: (date: Date | null) => void;
    jumpDate: (delta: number) => void;
    showPicker: () => void;
}
