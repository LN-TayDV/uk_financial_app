<script lang="ts" setup>
/**
 * Dialog má»ng â€” SoT R-dlg-02: title | content | actions (footer).
 * Map semantics DialogComponent â†’ NtsDialog (Teleport overlay; closed = not in DOM).
 *
 * v-model must be boolean. Reject truthy non-boolean (e.g. accidental Ref object).
 * Explain dialogs: prefer width 520â€“640 (default 560).
 */
import {computed} from 'vue';
// eslint-disable-next-line import/no-relative-packages
import NtsDialog from '../../../vue-ui/src/vue/dialog/NtsDialog.vue';

defineOptions({name: 'AppShellDialog'});

const props = withDefaults(
    defineProps<{
        title?: string;
        /** error title tone (R-dlg-03) */
        error?: boolean;
        width?: number | string;
        modal?: boolean;
    }>(),
    {
        title: '',
        error: false,
        width: 560,
        modal: true,
    },
);

const open = defineModel<boolean>({default: false});

/** Strict boolean â€” Ref/object never counts as open */
const openBool = computed({
    get: () => open.value === true,
    set: (v: boolean) => {
        open.value = v === true;
    },
});

const dialogTitle = computed(() => props.title || (props.error ? 'Lá»—i' : 'ThÃ´ng bÃ¡o'));
</script>

<template>
    <NtsDialog
        v-model="openBool"
        :title="dialogTitle"
        :error="error"
        :width="width"
        :modal="modal"
    >
        <div class="uk-app-shell-dialog__content">
            <slot/>
        </div>
        <template v-if="$slots.actions" #footer>
            <div class="uk-app-shell-dialog__actions">
                <slot name="actions"/>
            </div>
        </template>
    </NtsDialog>
</template>

<style scoped>
.uk-app-shell-dialog__content {
    margin: 0;
    color: var(--uk-app-text, #1f2937);
}

.uk-app-shell-dialog__actions {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 10px;
}

/* R-area-04 / R-dlg â€” chá»‰ min-width, khÃ´ng Ã©p height/width */
.uk-app-shell-dialog__actions :deep(button),
.uk-app-shell-dialog__actions :deep(.nts-button) {
    min-width: 100px;
}
</style>
