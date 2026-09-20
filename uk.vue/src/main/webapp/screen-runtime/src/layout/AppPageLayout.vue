<script lang="ts" setup>
/**
 * Khung trang cho mÃ n hÃ¬nh nghiá»‡p vá»¥ â€” token uk-app (dÃ¹ng chung toÃ n bá»™ mÃ n hÃ¬nh)
 * C10: desk/list máº·c Ä‘á»‹nh full width + contents inset 15px (shell).
 * Pattern D form háº¹p: truyá»n maxWidth + align="center" â†’ class uk-app-page--narrow (ADR).
 */
import {computed, onMounted, ref} from 'vue';

defineOptions({name: 'AppPageLayout'});

const props = withDefaults(
    defineProps<{
        eyebrow?: string;
        title?: string;
        subtitle?: string;
        /** Chiá»u rá»™ng tá»‘i Ä‘a â€” chá»‰ Pattern D form háº¹p (ADR). Desk/list: Ä‘á»ƒ trá»‘ng = full. */
        maxWidth?: number;
        /** Chá»‰ trong app-workspace â€” á»§y scroll ra ngoÃ i (mÃ n Ä‘Æ¡n láº» Ä‘áº·t false) */
        scrollHost?: boolean;
        /** start = full-bleed desk (máº·c Ä‘á»‹nh); center = form háº¹p vá»›i maxWidth */
        align?: 'center' | 'start';
    }>(),
    {
        scrollHost: false,
        align: 'start',
    },
);

const isNarrow = computed(() => props.align === 'center' && props.maxWidth != null && props.maxWidth > 0);

const rootClass = computed(() => ({
    'uk-app-page': true,
    'uk-app-page--narrow': isNarrow.value,
    'app-workspace__scroll-host': props.scrollHost,
}));

const rootStyle = computed(() => ({
    width: '100%',
    ...(isNarrow.value
        ? {
              '--uk-app-page-max-width': `${props.maxWidth}px`,
              alignSelf: 'center',
              marginInline: 'auto',
          }
        : {
              '--uk-app-page-max-width': 'none',
              alignSelf: 'stretch',
              marginInline: '0',
          }),
}));

/** #functions-area do ScreenLayout dá»±ng sáºµn â€” khÃ´ng cÃ³ (dialog/catalog demo) thÃ¬ rÆ¡i vá» footer táº¡i chá»— */
const teleportToFunctionsArea = ref(false);
onMounted(() => {
    teleportToFunctionsArea.value = !!document.querySelector('#functions-area .button-group');
});
</script>

<template>
    <div :class="rootClass" :style="rootStyle">
        <header v-if="title || subtitle || $slots.header" class="uk-app-page-header">
            <slot name="header">
                <span v-if="eyebrow" class="uk-app-page-header__eyebrow">{{ eyebrow }}</span>
                <h1 v-if="title" class="uk-app-page-header__title">{{ title }}</h1>
                <p v-if="subtitle" class="uk-app-page-header__subtitle">{{ subtitle }}</p>
            </slot>
        </header>

        <div v-if="$slots.default" class="uk-app-gallery">
            <slot/>
        </div>

        <Teleport v-if="$slots.actions && teleportToFunctionsArea" to="#functions-area .button-group">
            <slot name="actions"/>
        </Teleport>

        <footer v-if="$slots.actions && !teleportToFunctionsArea" class="app-form-layout__actions">
            <slot name="actions"/>
        </footer>

        <slot name="footer"/>
    </div>
</template>
