/**
 * useNtsDatepicker â€Ekiá»ƒu public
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
    /** Hiá»ƒn thá»Edatepicker sau khá»Ÿi táº¡o (tÆ°Æ¡ng Ä‘Æ°Æ¡ng tgrid ramass) */
    autoOpen?: boolean;
    /** false â€Egiá»¯ picker trÃªn body (xá»­ lÃ½ overflow tgrid) */
    flipPicker?: boolean;
    /** true â€Eshow sau khi click Ã´ xong (trÃ¡nh Ä‘Ã³ng ngay bá»Ÿi clickDoc) */
    deferShowUntilClickEnd?: boolean;
    /** z-index picker (TGrid cáº§n cao hÆ¡n mgrid overlay) */
    zIndex?: number;
    /** pick.datepicker â€Egrid inline commit sau khi chá»n ngÃ y trÃªn lá»‹ch */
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
