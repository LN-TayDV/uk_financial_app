<script lang="ts" setup>
import type {PathInputFetchNote} from '@view/demo/001/a/pages/finance-formulas/utils/formula-path-fetch-origin';
import {PATH_ROADMAP_UI} from '@view/demo/001/a/pages/finance-formulas/utils/formula-path-data-thinking';

defineOptions({name: 'FormulaPathInputNote'});

defineProps<{
    note: PathInputFetchNote;
    kindCss: string;
    compact?: boolean;
}>();

const toggleLabel = PATH_ROADMAP_UI.noteToggle;
</script>

<template>
    <details :class="{'fin-path-input-note--compact': compact}" class="fin-path-input-note">
        <summary class="fin-path-input-note__summary">
            <span :class="`fin-path-input-note__badge--${kindCss}`" class="fin-path-input-note__badge">
                {{ note.kindShort }}
            </span>
            <span class="fin-path-input-note__head">
                <strong class="fin-path-input-note__label">{{ note.paramLabel }}</strong>
                <span class="fin-path-input-note__kind">{{ note.kindFull }}</span>
            </span>
            <span class="fin-path-input-note__hint">{{ toggleLabel }}</span>
        </summary>
        <div class="fin-path-input-note__body">
            <dl class="fin-path-input-note__dl">
                <dt>Là gì?</dt>
                <dd>{{ note.what }}</dd>
                <dt>{{ note.kindFull }} — nghĩa là</dt>
                <dd>{{ note.kindExplain }}</dd>
                <dt>Lấy ở đâu?</dt>
                <dd>{{ note.whereToFetch }}</dd>
            </dl>
            <ol v-if="note.steps.length" class="fin-path-input-note__steps">
                <li v-for="(s, i) in note.steps" :key="i">{{ s }}</li>
            </ol>
        </div>
    </details>
</template>
