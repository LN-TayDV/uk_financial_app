<script lang="ts" setup>
/**
 * prettify / markdown binding â€Eclass prettyprint
 */
import {computed, onMounted, ref} from 'vue';

defineOptions({name: 'NtsPrettify'});

const props = withDefaults(
    defineProps<{
        content?: string;
        code?: string;
        markdown?: boolean;
        lang?: 'xml' | 'js' | string;
    }>(),
    {content: '', lang: 'xml', markdown: false},
);

const root = ref<any>(null);
const source = computed(() => props.code ?? props.content ?? '');

const html = computed(() => {
    const c = source.value ?? '';
    if (!props.markdown) {
        return c
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/\n/g, '\n');
    }
    return c
        .replace(/^### (.+)$/gm, '<h3>$1</h3>')
        .replace(/^## (.+)$/gm, '<h2>$1</h2>')
        .replace(/^# (.+)$/gm, '<h1>$1</h1>')
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(/\n/g, '<br/>');
});

onMounted(() => {
    if (!document.querySelector('style[data-uk-prettify]')) {
        const st = document.createElement('style');
        st.setAttribute('data-uk-prettify', '1');
        st.textContent = `
            .prettyprint {
                box-sizing: border-box;
                background: #f5f5f5;
                max-width: 100%;
                padding: 5px !important;
                margin: 10px 0;
                border: none !important;
                overflow: auto;
                border-radius: 5px;
            }
            .prettyprint, .prettyprint * { font-family: Consolas, monospace; }
        `;
        document.head.appendChild(st);
    }
});
</script>

<template>
    <pre
        ref="root"
        :class="{ 'uk-markdown': markdown }"
        :data-lang="lang"
        class="prettyprint"
    ><code v-if="!markdown">{{ source }}</code><span v-else v-html="html"/></pre>
</template>
