<script lang="ts" setup>
/** TÆ°Æ¡ng Ä‘Æ°Æ¡ng icon-ko-ext ntsIcon â€EURL tá»« static-path (SSOT /lib/...) */
import {computed} from 'vue';
import {numberedIconUrl} from '../static-path';

defineOptions({name: 'NtsIcon'});

const props = withDefaults(
    defineProps<{
        /** Icon sá»E(no cá»§a icon-ko-ext) */
        no?: number | string;
        width?: number | string;
        height?: number | string;
        extension?: string;
    }>(),
    {
        width: '100%',
        height: '100%',
        extension: 'svg',
    },
);

const iconUrl = computed(() =>
    numberedIconUrl(props.no ?? '', props.extension.startsWith('.') ? props.extension : `.${props.extension}`),
);

const w = computed(() => {
    const v = props.width;
    return typeof v === 'number' ? `${v}px` : v;
});

const h = computed(() => {
    const v = props.height;
    return typeof v === 'number' ? `${v}px` : v;
});
</script>

<template>
    <i
        :style="{
            backgroundImage: iconUrl ? `url('${iconUrl}')` : undefined,
            backgroundSize: 'contain',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
            width: w,
            height: h,
            display: 'inline-block',
            verticalAlign: 'middle',
        }"
        class="img-icon nts-icon"
    />
</template>
