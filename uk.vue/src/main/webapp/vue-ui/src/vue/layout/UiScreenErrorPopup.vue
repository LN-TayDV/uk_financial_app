<script lang="ts" setup>
/**
 * エラーボタン  Epg-area 直下に fixed 表示�E�レイアウト行を増やさなぁE��E
 */
import NtsErrorButton from '../feedback/NtsErrorButton.vue';

defineOptions({name: 'UiScreenErrorPopup'});

withDefaults(
    defineProps<{
        /** header pg-area あり�E�EcreenTitle 等！E*/
        withPgArea?: boolean;
    }>(),
    {withPgArea: true},
);
</script>

<template>
    <Teleport to="body">
        <div
            :class="{'with-pg-area': withPgArea}"
            class="ui-screen-error-popup"
        >
            <NtsErrorButton/>
        </div>
    </Teleport>
</template>
