<script lang="ts" setup>
/**
 * Form page â€” help aside + fields + action bar (Ant Design Pro settings)
 */
import {onMounted, ref} from 'vue';

defineOptions({name: 'AppFormLayout'});

withDefaults(
    defineProps<{
      /** Aside column width (px) */
      asideWidth?: number;
      /** Pin action bar to bottom of scroll area â€” chá»‰ Ã¡p dá»¥ng khi khÃ´ng teleport lÃªn function-area */
      stickyActions?: boolean;
    }>(),
    {
      asideWidth: 240,
      stickyActions: true,
    },
);

/** #functions-area do ScreenLayout dá»±ng sáºµn â€” khÃ´ng cÃ³ (dialog/catalog demo) thÃ¬ rÆ¡i vá» footer cÅ© */
const teleportToFunctionsArea = ref(false);
onMounted(() => {
  teleportToFunctionsArea.value = !!document.querySelector('#functions-area .button-group');
});
</script>

<template>
  <div class="app-form-layout">
    <aside
        v-if="$slots.aside"
        :style="{ flexBasis: `${asideWidth}px`, width: `${asideWidth}px` }"
        class="app-form-layout__aside"
    >
      <slot name="aside"/>
    </aside>

    <div class="app-form-layout__main">
      <div class="app-form-layout__fields">
        <slot/>
      </div>

      <Teleport v-if="$slots.actions && teleportToFunctionsArea" to="#functions-area .button-group">
        <slot name="actions"/>
      </Teleport>

      <footer
          v-if="$slots.actions && !teleportToFunctionsArea"
          :class="{ 'is-sticky': stickyActions }"
          class="app-form-layout__actions"
      >
        <slot name="actions"/>
      </footer>
    </div>
  </div>
</template>
