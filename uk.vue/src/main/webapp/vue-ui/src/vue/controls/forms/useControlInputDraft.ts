import {type ComputedRef, ref, type Ref, watch} from 'vue';

type ModelValue = string | number | null | undefined;

export function formatModelAsInputText(value: ModelValue): string {
    if (value == null || value === '') {
        return '';
    }
    return String(value);
}

/**
 * フォーカス中は draft を維持E E:value と model の競合で入力が消える�Eを防ぁE
 */
export function useControlInputDraft(
    modelValue: Ref<ModelValue> | ComputedRef<ModelValue>,
) {
    const draftText = ref('');
    const isFocused = ref(false);

    watch(
        modelValue,
        (v) => {
            if (!isFocused.value) {
                draftText.value = formatModelAsInputText(v);
            }
        },
        {immediate: true},
    );

    const onFocus = () => {
        isFocused.value = true;
    };

    const releaseFocus = () => {
        isFocused.value = false;
    };

    const syncDraftFromModel = () => {
        draftText.value = formatModelAsInputText(modelValue.value);
    };

    return {
        draftText,
        isFocused,
        onFocus,
        releaseFocus,
        syncDraftFromModel,
    };
}

/** 数値 editor  E入力途中は model 更新を保留�E�Ekip�E�E*/
export function resolveNumberModelEmit(raw: string): number | null | 'skip' {
    if (raw === '') {
        return null;
    }
    if (raw === '-' || raw === '.' || raw.endsWith('.')) {
        return 'skip';
    }
    const n = Number(raw);
    if (Number.isNaN(n)) {
        return 'skip';
    }
    return n;
}
