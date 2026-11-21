/**
 * ntsColorPicker ? tri?n khai Vue thu?n (không ph? thuộc spectrum)
 */
import {onMounted, onUnmounted, ref, type Ref, watch} from 'vue';
import {NTS_COLOR_PICKER_I18N, NTS_COLOR_PICKER_PALETTE} from './colorpicker-palette';

export interface UseVueColorPickerOptions {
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

export function useVueColorPicker(opts: UseVueColorPickerOptions) {
    const open = ref(false);
    let panel: HTMLElement | null = null;

    const emitHex = (hex: string | null) => {
        opts.onUpdate(hex);
        opts.onChange?.(hex);
    };

    function applyWidth(): void {
        const container = opts.containerRef.value;
        const w = opts.width?.value;
        if (!container || w == null) return;
        container.style.width = `${w}px`;
    }

    function buildPanel(): HTMLElement {
        const el = document.createElement('div');
        el.className = 'sp-container sp-light sp-input-disabled sp-clear-enabled sp-palette-only';
        el.style.position = 'absolute';
        el.style.zIndex = '11000';
        el.style.display = 'none';

        const palette = document.createElement('div');
        palette.className = 'sp-palette';
        for (const row of NTS_COLOR_PICKER_PALETTE) {
            const rowEl = document.createElement('div');
            rowEl.className = 'sp-palette-row sp-palette-row-0';
            for (const color of row) {
                const swatch = document.createElement('span');
                swatch.className = 'sp-thumb-el sp-thumb-dark';
                swatch.title = color;
                swatch.style.background = color;
                swatch.addEventListener('click', (e) => {
                    e.preventDefault();
                    selectColor(color);
                });
                rowEl.appendChild(swatch);
            }
            palette.appendChild(rowEl);
        }

        const actions = document.createElement('div');
        actions.className = 'sp-button-container sp-cf';
        const clearBtn = document.createElement('button');
        clearBtn.type = 'button';
        clearBtn.className = 'sp-clear';
        clearBtn.textContent = NTS_COLOR_PICKER_I18N.cancel;
        clearBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (!opts.required.value) selectColor(null);
        });
        actions.appendChild(clearBtn);

        el.appendChild(palette);
        el.appendChild(actions);
        return el;
    }

    function selectColor(color: string | null): void {
        const input = opts.inputRef.value;
        if (input) input.value = color ?? '';
        emitHex(color);
        closePanel();
    }

    function positionPanel(): void {
        const container = opts.containerRef.value;
        if (!container || !panel) return;
        const rect = container.getBoundingClientRect();
        panel.style.top = `${rect.bottom + 4}px`;
        panel.style.left = `${rect.left}px`;
    }

    function openPanel(): void {
        if (!opts.enable.value) return;
        if (!panel) {
            panel = buildPanel();
            document.body.appendChild(panel);
        }
        panel.style.display = 'block';
        positionPanel();
        open.value = true;
    }

    function closePanel(): void {
        if (panel) panel.style.display = 'none';
        open.value = false;
    }

    function onDocClick(e: MouseEvent): void {
        const t = e.target as Node;
        if (opts.containerRef.value?.contains(t) || panel?.contains(t)) return;
        closePanel();
    }

    onMounted(() => {
        const container = opts.containerRef.value;
        const input = opts.inputRef.value;
        if (!container || !input) return;

        input.readOnly = true;
        input.value = opts.modelValue.value ?? '';
        if (opts.name?.value) input.setAttribute('data-name', opts.name.value);

        container.addEventListener('click', openPanel);
        document.addEventListener('click', onDocClick);
        applyWidth();
    });

    watch(() => opts.modelValue.value, (v) => {
        const input = opts.inputRef.value;
        if (input) input.value = v ?? '';
    });

    watch(() => opts.enable.value, (en) => {
        const input = opts.inputRef.value;
        if (input) input.disabled = !en;
        if (!en) closePanel();
    });

    watch(() => opts.width?.value, applyWidth);

    onUnmounted(() => {
        opts.containerRef.value?.removeEventListener('click', openPanel);
        document.removeEventListener('click', onDocClick);
        panel?.remove();
        panel = null;
    });
}

export const common_ui_colorpicker_useVueColorPicker = {
    useVueColorPicker,
} as const;
