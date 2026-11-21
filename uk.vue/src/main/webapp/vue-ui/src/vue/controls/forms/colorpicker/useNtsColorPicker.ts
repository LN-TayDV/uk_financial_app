/**
 * ntsColorPicker ? bridge spectrum (t??ng ???ng colorpicker-ko.ext)
 */
import {onMounted, onUnmounted, type Ref, watch} from 'vue';
import type {NtsSpectrumColor} from './load-spectrum';
import {ensureSpectrum} from './load-spectrum';
import {NTS_COLOR_PICKER_I18N, NTS_COLOR_PICKER_PALETTE} from './colorpicker-palette';
import {useNtsControlError} from '../../../errors/useNtsControlError';

export interface UseNtsColorPickerOptions {
    inputRef: Ref<any>;
    containerRef: Ref<any>;
    modelValue: Ref<string | null | undefined>;
    enable: Ref<boolean>;
    required: Ref<boolean>;
    width?: Ref<number | undefined>;
    name?: Ref<string | undefined>;
    onUpdate: (value: string | null) => void;
    onChange?: (value: string | null) => void;
}

function resolveControlName(name?: string): string {
    return name ?? '';
}

export function useNtsColorPicker(opts: UseNtsColorPickerOptions) {
    let $picker: JQuery | null = null;
    let syncing = false;
    let onValidate: (() => void) | null = null;

    const {setError, clearErrors} = useNtsControlError(opts.inputRef);

    const emitHex = (hex: string | null) => {
        opts.onUpdate(hex);
        opts.onChange?.(hex);
    };

    const validateRequired = () => {
        if (!$picker || !opts.required.value) return;
        clearErrors();
        const value = $picker.spectrum('get');
        if (value == null) {
            const dataName = resolveControlName(opts.name?.value);
            setError(nts.uk.resource.getMessage('MsgB_1', [dataName]), 'MsgB_1');
        }
    };

    const applyWidth = () => {
        if (!$picker || !opts.containerRef.value) return;
        const w = opts.width?.value;
        if (w == null || Number.isNaN(Number(w))) return;
        const $container = $picker.parent();
        $container.width(w);
        $container.find('.sp-replacer').width(w - 10);
        $container.find('.sp-preview').width(w - 30);
    };

    const syncFromModel = () => {
        if (!$picker || syncing) return;
        syncing = true;
        $picker.spectrum('set', opts.modelValue.value ?? null);
        syncing = false;
    };

    const onSpectrumChange = (color: NtsSpectrumColor | null) => {
        if (syncing) return;
        clearErrors();
        if (color != null) {
            emitHex(color.toHexString());
            return;
        }
        if (opts.required.value) {
            validateRequired();
            return;
        }
        emitHex(null);
    };

    const onClearClick = () => {
        if (!$picker) return;
        $picker.spectrum('set', null);
        if (opts.required.value) {
            validateRequired();
        } else {
            emitHex(null);
        }
    };

    const onContainerKeydown = (evt: KeyboardEvent) => {
        if (evt.key !== 'Tab') return;
        if (opts.required.value) {
            validateRequired();
        }
        $picker?.spectrum('hide');
    };

    const init = async () => {
        await ensureSpectrum();
        const el = opts.inputRef.value;
        const container = opts.containerRef.value;
        if (!el || !container) return;

        $picker = $(el);
        const dataName = resolveControlName(opts.name?.value);

        $picker.data('required', opts.required.value).attr('data-name', dataName);

        container.style.minHeight = '32px';
        if (!container.hasAttribute('tabindex')) {
            container.setAttribute('tabindex', '0');
        }

        $picker.spectrum({
            preferredFormat: 'name',
            showPaletteOnly: true,
            togglePaletteOnly: true,
            togglePaletteMoreText: NTS_COLOR_PICKER_I18N.otherColors,
            togglePaletteLessText: NTS_COLOR_PICKER_I18N.hide,
            color: opts.modelValue.value ?? undefined,
            disabled: !opts.enable.value,
            showInput: true,
            showSelectionPalette: true,
            showInitial: true,
            chooseText: NTS_COLOR_PICKER_I18N.decide,
            cancelText: NTS_COLOR_PICKER_I18N.cancel,
            allowEmpty: true,
            showAlpha: false,
            palette: NTS_COLOR_PICKER_PALETTE.map((row) => [...row]),
            change: onSpectrumChange,
        });

        const $spContainer = $picker.spectrum('container') as JQuery;
        $spContainer.find('.sp-clear').on('click', onClearClick);

        onValidate = () => {
            if (opts.required.value) validateRequired();
        };
        container.addEventListener('validate', onValidate);
        container.addEventListener('keydown', onContainerKeydown);
        applyWidth();
        syncFromModel();
    };

    onMounted(() => {
        void init();
    });

    watch(() => opts.modelValue.value, syncFromModel);
    watch(
        () => opts.enable.value,
        (en) => {
            if (!$picker) return;
            $picker.spectrum(en ? 'enable' : 'disable');
        },
    );
    watch(
        () => opts.required.value,
        (r) => {
            $picker?.data('required', r);
        },
    );
    watch(() => opts.width?.value, applyWidth);

    onUnmounted(() => {
        const container = opts.containerRef.value;
        if (container) {
            if (onValidate) container.removeEventListener('validate', onValidate);
            container.removeEventListener('keydown', onContainerKeydown);
        }
        if ($picker) {
            const $spContainer = $picker.spectrum('container') as JQuery;
            $spContainer.find('.sp-clear').off('click', onClearClick);
            $picker.spectrum('destroy');
            $picker = null;
        }
    });
}

/** Bề mặt global công khai (window.nts.uk — được registerNtsUkGlobals tham chiếu. Không được xóa) */
export const common_ui_colorpicker_useNtsColorPicker = {
    useNtsColorPicker,
} as const;
