<script lang="ts" setup>
import {computed} from 'vue';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import {
    equationToLatex,
    extractRenderableEquation,
    isProseEquation
} from '@view/demo/001/a/pages/finance-formulas/utils/formula-equation-latex';

defineOptions({name: 'FormulaMath'});

type EquationVariant = 'inline' | 'list' | 'table' | 'head';

const props = withDefaults(
    defineProps<{
        equation: string;
        displayMode?: boolean;
        variant?: EquationVariant;
    }>(),
    {
        displayMode: false,
        variant: 'inline',
    },
);

const useDisplayMode = computed(() => {
    if (props.displayMode) return true;
    return props.variant === 'head';
});

const escapeHtml = (raw: string) =>
    raw
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');

const renderedHtml = computed(() => {
    const raw = props.equation?.trim() ?? '';
    if (!raw) return '';

    if (isProseEquation(raw)) {
        return `<span class="fin-calc__eq-fallback">${escapeHtml(raw)}</span>`;
    }

    const mathRaw = extractRenderableEquation(raw);
    const latex = equationToLatex(mathRaw);
    if (!latex) return `<span class="fin-calc__eq-fallback">${escapeHtml(raw)}</span>`;

    try {
        const html = katex.renderToString(latex, {
            throwOnError: false,
            displayMode: useDisplayMode.value,
            output: 'html',
            strict: 'ignore',
        });
        if (html.includes('katex-error')) {
            return `<span class="fin-calc__eq-fallback">${escapeHtml(raw)}</span>`;
        }
        return html;
    } catch {
        return `<span class="fin-calc__eq-fallback">${escapeHtml(raw)}</span>`;
    }
});

const isFallback = computed(() => renderedHtml.value.includes('fin-calc__eq-fallback'));
</script>

<template>
    <span
        v-if="renderedHtml"
        :class="[
            `fin-calc__eq-math--${variant}`,
            {'fin-calc__eq-math--block': useDisplayMode},
            {'fin-calc__eq-math--fallback': isFallback},
        ]"
        class="fin-calc__eq-math"
        v-html="renderedHtml"
    />
</template>
