import {type ComputedRef, ref, type Ref, watch} from 'vue';

type ModelValue = string | number | null | undefined;

export function formatModelAsInputText(value: ModelValue): string {
    if (value == null || value === '') {
        return '';
    }
    return String(value);
}

/**
 * ãƒ•ã‚©ãƒ¼ã‚«ã‚¹ä¸­ã¯ draft ã‚’ç¶­æŒEâ€E:value ã¨ model ã®ç«¶åˆã§å…¥åŠ›ãŒæ¶ˆãˆã‚‹ï¿½Eã‚’é˜²ãE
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

/** æ•°å€¤ editor â€Eå…¥åŠ›é€”ä¸­ã¯ model æ›´æ–°ã‚’ä¿ç•™ï¿½Eï¿½Ekipï¿½Eï¿½E*/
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
