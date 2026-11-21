<script lang="ts" setup>
/**
 * Khung trang cho màn hình nghiệp vụ — token uk-app (dùng chung toàn bộ màn hình)
 * C10: desk/list mặc định full width + contents inset 15px (shell).
 * Pattern D form hẹp: truyền maxWidth + align="center" → class uk-app-page--narrow (ADR).
 */
import {computed, onMounted, ref} from 'vue';

defineOptions({name: 'AppPageLayout'});

const props = withDefaults(
    defineProps<{
        eyebrow?: string;
        title?: string;
        subtitle?: string;
        /** Chiều rộng tối đa — chỉ Pattern D form hẹp (ADR). Desk/list: để trống = full. */
        maxWidth?: number;
        /** Chỉ trong app-workspace — ủy scroll ra ngoài (màn đơn lẻ đặt false) */
        scrollHost?: boolean;
        /** start = full-bleed desk (mặc định); center = form hẹp với maxWidth */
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

/** #functions-area do ScreenLayout dựng sẵn — không có (dialog/catalog demo) thì rơi về footer tại chỗ */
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
