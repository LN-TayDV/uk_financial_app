<script lang="ts" setup>
/**
 * ã‚¨ãƒ©ãƒ¼ãƒœã‚¿ãƒ³ â€Epg-area ç›´ä¸‹ã« fixed è¡¨ç¤ºï¿½Eï¿½ãƒ¬ã‚¤ã‚¢ã‚¦ãƒˆè¡Œã‚’å¢—ã‚„ã•ãªãEï¿½ï¿½E
 */
import NtsErrorButton from '../feedback/NtsErrorButton.vue';

defineOptions({name: 'UiScreenErrorPopup'});

withDefaults(
    defineProps<{
        /** header pg-area ã‚ã‚Šï¿½Eï¿½EcreenTitle ç­‰ï¼E*/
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
