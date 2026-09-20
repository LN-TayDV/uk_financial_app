/**
 * datepicker-jquery-ext.ts bindFlip â€Emá»Erá»™ng 1:1 KO
 * Thay UK place() â€Ebody + fixed (trÃ¡nh cáº¯t overflow/nháº£y layout)
 */
import type {NtsDatepickerJQueryInstance} from './load-datepicker';

const CONTAINER_CLASSES: string[] = ['arrow-bottom', 'arrow-top', 'arrow-right', 'arrow-left'];

/** Margin cho phÃ¡n Ä‘oÃ¡n láº­t viewport */
const FLIP_MARGIN = 10;
const PICKER_ARROW_GAP = 5;

const PICKER_CLASSES: string[] = [
    'datepicker-top-left',
    'datepicker-top-right',
    'datepicker-bottom-left',
    'datepicker-bottom-right',
];

interface FlipCleanupHolder {
    _ntsFlipCleanup?: () => void;
}

interface DatepickerInstanceData {
    $picker?: NtsDatepickerJQueryInstance;
    place?: () => void;
    isInline?: boolean;
    _ntsOriginalPlace?: () => void;
}

interface FlipState {
    revealNextPlace: boolean;
    openedAt: number;
    scrollTimer: ReturnType<typeof setTimeout> | null;
}

const flipStateByInput = new WeakMap<NtsDatepickerJQueryInstance, FlipState>();

function getFlipState($input: NtsDatepickerJQueryInstance): FlipState {
    let state = flipStateByInput.get($input);
    if (!state) {
        state = {revealNextPlace: false, openedAt: 0, scrollTimer: null};
        flipStateByInput.set($input, state);
    }
    return state;
}

export function attachDatepickerFlip($input: NtsDatepickerJQueryInstance): void {
    patchPlaceMethod($input);

    $input.on('show.datepicker', () => {
        $input.data('showed', true);
        const state = getFlipState($input);
        state.revealNextPlace = true;
        state.openedAt = Date.now();
    });

    $input.on('hide.datepicker', () => {
        $input.data('showed', false);
        const state = getFlipState($input);
        state.revealNextPlace = false;
        if (state.scrollTimer) {
            clearTimeout(state.scrollTimer);
            state.scrollTimer = null;
        }
        removeContainerClasses($input.parent());
        const $picker = getVisiblePicker($input);
        $picker?.css({opacity: '', transition: ''});
    });

    const onViewportChange = (): void => {
        if (!$input.data('showed')) {
            return;
        }
        const state = getFlipState($input);
        if (Date.now() - state.openedAt < 200) {
            return;
        }
        if (state.scrollTimer) {
            clearTimeout(state.scrollTimer);
        }
        state.scrollTimer = setTimeout(() => {
            applyFixedPickerPosition($input, {reveal: false});
        }, 48);
    };

    const onResize = (): void => {
        if ($input.data('showed')) {
            applyFixedPickerPosition($input, {reveal: false});
        }
    };

    window.addEventListener('resize', onResize);
    document.addEventListener('scroll', onViewportChange, true);

    ($input as any as FlipCleanupHolder)._ntsFlipCleanup = (): void => {
        window.removeEventListener('resize', onResize);
        document.removeEventListener('scroll', onViewportChange, true);
        unpatchPlaceMethod($input);
    };
}

export function detachDatepickerFlip($input: NtsDatepickerJQueryInstance): void {
    ($input as any as FlipCleanupHolder)._ntsFlipCleanup?.();
}

/** Ghi Ä‘Ã¨ UK place() â€EtrÃ¡nh nháº£y do Ä‘áº·t kÃ©p */
function patchPlaceMethod($input: NtsDatepickerJQueryInstance): void {
    const dp = $input.data('datepicker') as DatepickerInstanceData | undefined;
    if (!dp || dp._ntsOriginalPlace) {
        return;
    }
    dp._ntsOriginalPlace = dp.place?.bind(dp);
    dp.place = function (this: DatepickerInstanceData) {
        if (this.isInline) {
            return;
        }
        const state = getFlipState($input);
        applyFixedPickerPosition($input, {reveal: state.revealNextPlace});
        state.revealNextPlace = false;
    };
}

function unpatchPlaceMethod($input: NtsDatepickerJQueryInstance): void {
    const dp = $input.data('datepicker') as DatepickerInstanceData | undefined;
    if (dp?._ntsOriginalPlace) {
        dp.place = dp._ntsOriginalPlace;
        delete dp._ntsOriginalPlace;
    }
}

function getVisiblePicker($input: NtsDatepickerJQueryInstance): NtsDatepickerJQueryInstance | null {
    const data = $input.data('datepicker') as DatepickerInstanceData | undefined;
    const $picker = data?.$picker;
    if (!$picker?.length) {
        return null;
    }
    if (($picker[0] as HTMLElement).classList.contains('datepicker-hide')) {
        return null;
    }
    return $picker;
}

function ensurePickerOnBody($picker: NtsDatepickerJQueryInstance): void {
    const pickerEl = $picker[0] as HTMLElement;
    if (pickerEl.parentElement !== document.body) {
        document.body.appendChild(pickerEl);
    }
}

function clearWrapperArrowStyle($container: NtsDatepickerJQueryInstance): void {
    const el = $container[0] as HTMLElement | undefined;
    el?.style.removeProperty('--nts-dp-arrow-top');
    el?.style.removeProperty('--nts-dp-arrow-left');
}

function removeContainerClasses($container: NtsDatepickerJQueryInstance): void {
    clearWrapperArrowStyle($container);
    const cur: string = String($container.attr('class') ?? '');
    const next: string = CONTAINER_CLASSES.reduce(
        (c: string, cls: string) => c.replace(new RegExp(`\\b${cls}\\b`, 'g'), '').replace(/\s+/g, ' ').trim(),
        cur,
    );
    $container.attr('class', next);
}

function resolveFixedCoords(
    inputRect: DOMRect,
    pickerW: number,
    pickerH: number,
): { top: number; left: number } {
    const vh = document.documentElement.clientHeight;
    const vw = document.documentElement.clientWidth;
    const spaceBottom = vh - inputRect.bottom;
    const spaceTop = inputRect.top;
    const spaceRight = vw - inputRect.right;
    const spaceLeft = inputRect.left;

    if (pickerH + FLIP_MARGIN <= spaceBottom) {
        return {top: inputRect.bottom + PICKER_ARROW_GAP, left: inputRect.left};
    }
    if (pickerH + FLIP_MARGIN <= spaceTop) {
        return {top: inputRect.top - pickerH - PICKER_ARROW_GAP, left: inputRect.left};
    }
    if (pickerW + FLIP_MARGIN <= spaceRight) {
        return {top: inputRect.top, left: inputRect.right + FLIP_MARGIN};
    }
    if (pickerW + FLIP_MARGIN <= spaceLeft) {
        return {top: inputRect.top, left: inputRect.left - FLIP_MARGIN - pickerW};
    }
    return {top: inputRect.bottom + PICKER_ARROW_GAP, left: inputRect.left};
}

/** Äáº·t body + fixed (fade-in chá»Ekhi má»E */
function applyFixedPickerPosition(
    $input: NtsDatepickerJQueryInstance,
    opts: { reveal: boolean },
): void {
    const $picker = getVisiblePicker($input);
    if (!$picker) {
        return;
    }

    const $wrapper = $input.parent();
    ensurePickerOnBody($picker);
    removeContainerClasses($wrapper);
    PICKER_CLASSES.forEach((cls: string) => ($picker[0] as HTMLElement).classList.remove(cls));

    if (opts.reveal) {
        $picker.css({opacity: 0, transition: 'none'});
    }

    const inputRect = ($input[0] as HTMLElement).getBoundingClientRect();
    const pickerH = $picker.outerHeight(true);
    const pickerW = $picker.outerWidth(true);
    const {top, left} = resolveFixedCoords(inputRect, pickerW, pickerH);

    const pickerZIndex =
        Number($input.data('ntsPickerZIndex')) || 11000;

    $picker.css({
        position: 'fixed',
        zIndex: pickerZIndex,
        top,
        left,
    });

    if (opts.reveal) {
        requestAnimationFrame(() => {
            $picker.css({transition: 'opacity 0.14s ease-out', opacity: 1});
        });
    }
}

const common_ui_datepicker_datepicker_flip = {
    attachDatepickerFlip,
    detachDatepickerFlip,
};

export {common_ui_datepicker_datepicker_flip};
