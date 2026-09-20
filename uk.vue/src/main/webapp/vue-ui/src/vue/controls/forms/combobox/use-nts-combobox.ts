/**
 * Composable NtsComboBox â€” má»Ÿ/Ä‘Ã³ng, lá»c, vá»‹ trÃ­ dropdown, phÃ­m táº¯t
 */
import {computed, nextTick, onMounted, onUnmounted, ref, watch} from 'vue';

import type {ComboColumn, ComboOption, ComboScalar} from './combobox.types';
import {
    COMBO_DROPDOWN_BODY_Z_INDEX,
    COMBO_DROPDOWN_INLINE_Z_INDEX,
    comboHasRequiredError,
    comboListHolderStyle,
    comboListNeedsScroll,
    comboTextKey,
    comboValueKey,
    computeComboColumnWidths,
    effectiveComboColumns,
    filterComboOptions,
    findComboSelectedRow,
    resolveComboLayoutWidthPx,
    resolveDefaultComboValue,
    resolveEffectiveVisibleItemsCount,
    validComboOptions,
} from './combobox-logic';

export interface UseNtsComboBoxProps {
    modelValue: ComboScalar;
    options: ComboOption[];
    optionsText?: string;
    optionsValue?: string;
    columns?: ComboColumn[];
    enable: boolean;
    editable: boolean;
    required: boolean;
    nullText?: string;
    visibleItemsCount?: number;
    dropDownAttachedToBody: boolean;
    width?: number | string;
    selectFirstIfNull: boolean;
}

export interface UseNtsComboBoxEmit {
    onUpdate: (value: ComboScalar) => void;
    onChange: (value: ComboScalar) => void;
}

export function useNtsComboBox(props: UseNtsComboBoxProps, emit: UseNtsComboBoxEmit) {
    const open = ref(false);
    const rootRef = ref<HTMLElement | null>(null);
    const dropdownRef = ref<HTMLElement | null>(null);
    const filterText = ref('');
    const dropdownPos = ref({top: 0, left: 0, width: 0});

    const textKey = computed(() => comboTextKey(props.optionsText));
    const valueKey = computed(() => comboValueKey(props.optionsValue));

    const validOptions = computed(() => validComboOptions(props.options));

    const columns = computed(() =>
        effectiveComboColumns(props.columns, textKey.value),
    );

    const columnWidths = computed(() =>
        computeComboColumnWidths(columns.value, validOptions.value),
    );

    const filtered = computed(() =>
        filterComboOptions(
            validOptions.value,
            columns.value,
            filterText.value,
            props.editable,
        ),
    );

    const selectedRow = computed(() =>
        findComboSelectedRow(validOptions.value, valueKey.value, props.modelValue),
    );

    const hasError = computed(() =>
        comboHasRequiredError(props.required, props.enable, props.modelValue),
    );

    const comboLayoutWidthPx = computed(() =>
        resolveComboLayoutWidthPx(props.width, columnWidths.value),
    );

    const wrapperStyle = computed(() => {
        const px = `${comboLayoutWidthPx.value}px`;
        return {
            height: '31px',
            display: 'inline-block',
            verticalAlign: 'middle',
            width: px,
            minWidth: px,
            maxWidth: px,
        };
    });

    const maxVisible = computed(() =>
        resolveEffectiveVisibleItemsCount(props.visibleItemsCount),
    );

    const listNeedsScroll = computed(() =>
        comboListNeedsScroll(filtered.value.length, maxVisible.value),
    );

    const listHolderStyle = computed(() =>
        comboListHolderStyle(filtered.value.length, maxVisible.value),
    );

    const comboModeClass = computed(() =>
        props.editable ? '' : 'ui-igcombo-mode-readonlylist',
    );

    const showColumnStyle = (col: ComboColumn, index: number, total: number) => {
        const style: Record<string, string> = {
            height: '31px',
            lineHeight: '31px',
        };
        if (index < total - 1) {
            style.width = `${columnWidths.value[col.prop]}px`;
        }
        return style;
    };

    const listColumnStyle = (col: ComboColumn) => ({
        width: `${columnWidths.value[col.prop]}px`,
        maxWidth: `${columnWidths.value[col.prop]}px`,
        flex: '0 0 auto',
    });

    const ensureDefaultValue = () => {
        const next = resolveDefaultComboValue(
            validOptions.value,
            valueKey.value,
            props.modelValue,
            props.selectFirstIfNull,
        );
        if (next !== undefined) {
            emit.onUpdate(next);
            emit.onChange(next);
        }
    };

    const updateDropdownPosition = async () => {
        await nextTick();
        const el = rootRef.value;
        if (!el) {
            return;
        }
        const rect = el.getBoundingClientRect();
        const width = comboLayoutWidthPx.value;
        dropdownPos.value = {
            top: rect.bottom + 3,
            left: rect.left,
            width,
        };
    };

    const dropdownAttachedStyle = computed(() => ({
        position: 'fixed' as const,
        top: `${dropdownPos.value.top}px`,
        left: `${dropdownPos.value.left}px`,
        width: `${dropdownPos.value.width}px`,
        minWidth: `${dropdownPos.value.width}px`,
        maxWidth: `${dropdownPos.value.width}px`,
        zIndex: COMBO_DROPDOWN_BODY_Z_INDEX,
        boxSizing: 'border-box' as const,
    }));

    const dropdownInlineStyle = {
        position: 'absolute',
        top: 'calc(100% + 3px)',
        left: '0',
        width: '100%',
        maxWidth: '100%',
        right: 'auto',
        marginTop: '0',
        zIndex: COMBO_DROPDOWN_INLINE_Z_INDEX,
        boxSizing: 'border-box',
    } as const;

    const toggleOpen = async () => {
        if (!props.enable) {
            return;
        }
        open.value = !open.value;
        if (open.value) {
            if (props.editable) {
                filterText.value = '';
            }
            await updateDropdownPosition();
        }
    };

    const select = (row: ComboOption) => {
        const value = row[valueKey.value];
        emit.onUpdate(value);
        emit.onChange(value);
        filterText.value = '';
        open.value = false;
    };

    const onOutside = (event: MouseEvent) => {
        const target = event.target as Node;
        if (rootRef.value?.contains(target)) {
            return;
        }
        if (dropdownRef.value?.contains(target)) {
            return;
        }
        open.value = false;
    };

    const onKeydown = (event: KeyboardEvent) => {
        if (!props.enable) {
            return;
        }
        if (
            event.key === 'Enter' ||
            event.key === ' ' ||
            event.key === 'ArrowUp' ||
            event.key === 'ArrowDown'
        ) {
            event.preventDefault();
            void toggleOpen();
        } else if (event.key === 'Escape') {
            open.value = false;
        }
    };

    const onScrollOrResize = () => {
        if (open.value) {
            void updateDropdownPosition();
        }
    };

    onMounted(() => {
        ensureDefaultValue();
        document.addEventListener('click', onOutside, true);
        window.addEventListener('scroll', onScrollOrResize, true);
        window.addEventListener('resize', onScrollOrResize);
    });

    onUnmounted(() => {
        document.removeEventListener('click', onOutside, true);
        window.removeEventListener('scroll', onScrollOrResize, true);
        window.removeEventListener('resize', onScrollOrResize);
    });

    watch(
        () => props.options,
        () => ensureDefaultValue(),
        {deep: true},
    );

    watch(open, (isOpen) => {
        if (isOpen) {
            void updateDropdownPosition();
        }
    });

    return {
        open,
        rootRef,
        dropdownRef,
        filterText,
        textKey,
        valueKey,
        columns,
        columnWidths,
        filtered,
        selectedRow,
        hasError,
        wrapperStyle,
        listNeedsScroll,
        listHolderStyle,
        comboModeClass,
        showColumnStyle,
        listColumnStyle,
        dropdownAttachedStyle,
        dropdownInlineStyle,
        toggleOpen,
        select,
        onKeydown,
    };
}
