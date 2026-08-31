<script lang="ts" setup>
/** Khối code catalog — toolbar + copy + monospace */
import {computed, ref} from 'vue';

defineOptions({name: 'CatalogCodeBlock'});

const props = withDefaults(
    defineProps<{
        code: string;
        lang?: string;
        label?: string;
    }>(),
    {lang: 'typescript'},
);

const copied = ref(false);

const displayCode = computed(() => props.code.replace(/\r\n/g, '\n').trimEnd());

const onCopy = async (): Promise<void> => {
    try {
        await navigator.clipboard.writeText(displayCode.value);
        copied.value = true;
        window.setTimeout(() => {
            copied.value = false;
        }, 1600);
    } catch {
        /* clipboard không hỗ trợ */
    }
};
</script>

<template>
    <div class="catalog-code-block-wrap">
        <div class="catalog-code-block__toolbar">
            <span v-if="label" class="catalog-code-block__label">{{ label }}</span>
            <span class="catalog-code-block__lang">{{ lang }}</span>
            <button class="catalog-code-block__copy" type="button" @click="onCopy">
                {{ copied ? 'Copied' : 'Copy' }}
            </button>
        </div>
        <pre class="catalog-code-block" spellcheck="false"><code class="catalog-code-block__code">{{
                displayCode
            }}</code></pre>
    </div>
</template>

<style lang="scss" scoped>
.catalog-code-block-wrap {
    display: block;
    width: 100%;
    max-width: 100%;
    min-width: 0;
    box-sizing: border-box;
    border: 1px solid #d5dce6;
    border-radius: 8px;
    overflow: hidden;
    background: #f6f8fb;
    box-shadow: 0 1px 2px rgba(15, 23, 42, 0.06);
}

.catalog-code-block__toolbar {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
    padding: 8px 12px;
    background: #eef2f7;
    border-bottom: 1px solid #d5dce6;
}

.catalog-code-block__label {
    font-size: 11px;
    font-weight: 600;
    color: #5c6b7e;
    text-transform: uppercase;
    letter-spacing: 0.06em;
}

.catalog-code-block__lang {
    margin-right: auto;
    padding: 2px 8px;
    border-radius: 4px;
    background: #e3f2ef;
    color: #0d6b5c;
    font-size: 10px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.04em;
}

.catalog-code-block__copy {
    padding: 4px 12px;
    border: 1px solid #c5d0de;
    border-radius: 6px;
    background: #fff;
    color: #334155;
    font-size: 11px;
    font-weight: 600;
    cursor: pointer;

    &:hover {
        background: #e8f5f1;
        border-color: #9fd4c8;
    }
}

.catalog-code-block {
    display: block;
    width: 100%;
    max-width: 100%;
    min-width: 0;
    margin: 0;
    padding: 16px 18px;
    overflow-x: auto;
    box-sizing: border-box;
    background: #1e293b !important;
    color: #e2e8f0 !important;
    border-radius: 0;
    box-shadow: none;
}

.catalog-code-block__code {
    display: block;
    font-family: ui-monospace, 'Cascadia Code', 'Consolas', 'Menlo', monospace;
    font-size: 12px;
    line-height: 1.6;
    white-space: pre-wrap;
    word-break: break-word;
    tab-size: 2;
    color: inherit;
}
</style>
