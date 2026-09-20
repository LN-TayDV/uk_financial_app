<script lang="ts" setup>
/** Ã” tÃ¬m kiáº¿m / lá»c â€” port searchbox-ko-ext; nhÃ£n nÃºt qua viLocale + i18n BE */
import {computed, ref, useAttrs, watch} from 'vue';

import {resolveI18nKey} from '../../composables/useI18n';
import {viLocale} from '@/locale/vi';

import {createSearchBoxController} from './search-box-api';
import {useSearchBoxWidthSync} from './search-box-width-sync';
import type {SearchTargetApi, SearchTargetMode} from './search-target-registry';

defineOptions({name: 'NtsSearchBox', inheritAttrs: false});

const props = withDefaults(
    defineProps<{
        modelValue?: string;
        searchMode?: 'filter' | 'highlight';
        mode?: 'filter' | 'search' | SearchTargetMode | 'listbox';
        placeholder?: string;
        searchText?: string;
        enable?: boolean;
        tabindex?: number | string;
        comId?: string;
        targetKey?: string;
        fields?: string[];
        items?: Record<string, unknown>[];
        childField?: string;
        ignoreCase?: boolean;
        target?: SearchTargetApi;
    }>(),
    {modelValue: '', searchMode: 'highlight', enable: true},
);

const attrs = useAttrs();

const emit = defineEmits<{
    'update:modelValue': [value: string];
    search: [value: string];
    clear: [];
}>();

const effectiveMode = () =>
    props.searchMode ?? (props.mode === 'filter' ? 'filter' : 'highlight');

const text = ref(props.modelValue);
const enabled = ref(props.enable);

watch(() => props.modelValue, (value) => {
    text.value = value ?? '';
});

watch(() => props.enable, (value) => {
    enabled.value = value ?? true;
});

const buttonLabel = computed(() => {
    if (props.searchText != null && props.searchText !== '') {
        return props.searchText;
    }
    return effectiveMode() === 'filter' ? viLocale.common.filter : viLocale.common.search;
});

const initOptions = computed(() => ({
    comId: props.comId,
    targetKey: props.targetKey,
    fields: props.fields,
    items: props.items,
    childField: props.childField,
    searchMode: effectiveMode(),
    mode: props.mode,
    ignoreCase: props.ignoreCase,
    target: props.target,
}));

const controller = createSearchBoxController(text, enabled, initOptions.value);
watch(initOptions, (opts) => controller.reinit(opts), {deep: true});

const onInput = (event: Event) => {
    const value = (event.target as HTMLInputElement).value;
    text.value = value;
    emit('update:modelValue', value);
    if (effectiveMode() === 'filter' && !props.comId && !props.target) {
        emit('search', value);
    }
};

const inputRef = ref<HTMLInputElement | null>(null);
const wrapperRef = ref<HTMLElement | null>(null);

const isIgTreeTarget = computed(
    () => !!props.comId && String(props.mode ?? '').toLowerCase() === 'igtree',
);

const isGridListTarget = computed(
    () =>
        !!props.comId
        && !isIgTreeTarget.value
        && (effectiveMode() === 'filter'
            || String(props.mode ?? '').toLowerCase() === 'listbox'),
);

useSearchBoxWidthSync({
    wrapperRef,
    comId: () => props.comId,
    shouldSync: () => !!props.comId,
    isIgTreeTarget: () => isIgTreeTarget.value,
});

const focusInput = () => {
    queueMicrotask(() => inputRef.value?.focus());
};

const doSearch = () => {
    if (props.comId || props.target || props.targetKey) {
        const ok = controller.nextSearch(initOptions.value);
        if (ok) {
            emit('search', text.value);
            focusInput();
        }
        return;
    }
    emit('search', text.value);
};

const clear = () => {
    if (props.comId || props.target) {
        controller.clearFilter(initOptions.value);
    } else {
        text.value = '';
        emit('update:modelValue', '');
        emit('search', '');
    }
    emit('clear');
};

const ph = () => {
    const legacy = attrs.placeHolder ?? attrs.placeholder;
    const raw =
        props.placeholder
        ?? (typeof legacy === 'string' ? legacy : undefined);
    return resolveI18nKey(raw);
};

defineExpose({
    setDataSource: (source: Record<string, unknown>[]) => controller.setDataSource(source),
    setEnable: (enable: boolean) => controller.setEnable(enable),
    ntsSearchBox: controller.ntsSearchBox,
    nextSearch: () => controller.nextSearch(initOptions.value),
});
</script>

<script lang="ts">
export {setupSearchScroll} from './search-scroll';
</script>

<template>
    <div
        ref="wrapperRef"
        :class="[
            'nts-searchbbox-wrapper',
            'ntsSearchArea',
            {'nts-searchbbox-wrapper--ig-tree': isIgTreeTarget},
            {'nts-searchbbox-wrapper--sync-gridlist': isGridListTarget},
        ]"
    >
        <div class="nts-searchbbox-filter-bar">
            <div
                :class="{'nts-searchbbox-input-cell': isGridListTarget}"
                class="input-wrapper"
            >
                <span class="nts-editor-wrapped ntsControl">
                    <input
                        ref="inputRef"
                        :class="{'fit-to-right': isGridListTarget}"
                        :disabled="!enabled"
                        :placeholder="ph()"
                        :tabindex="tabindex"
                        :value="text"
                        class="ntsSearchBox nts-editor ntsSearchBox_Component"
                        type="text"
                        @input="onInput"
                        @keydown.enter.prevent="doSearch"
                    />
                </span>
                <button
                    v-if="isGridListTarget"
                    :disabled="!enabled"
                    class="search-btn fit-to-left fit-to-editor ntsSearchBox_Component"
                    type="button"
                    @click="doSearch"
                >
                    {{ buttonLabel }}
                </button>
            </div>
            <div
                v-if="isGridListTarget && effectiveMode() === 'filter'"
                class="nts-searchbbox-clear-cell"
            >
                <button
                    :disabled="!enabled"
                    class="clear-icon ntsSearchBox_Component"
                    type="button"
                    @click="clear"
                />
            </div>
            <button
                v-if="!isGridListTarget"
                :disabled="!enabled"
                class="search-btn fit-to-editor ntsSearchBox_Component"
                type="button"
                @click="doSearch"
            >
                {{ buttonLabel }}
            </button>
        </div>
        <button
            v-if="effectiveMode() === 'filter' && !isGridListTarget"
            :disabled="!enabled"
            class="clear-icon ntsSearchBox_Component"
            type="button"
            @click="clear"
        />
    </div>
</template>
