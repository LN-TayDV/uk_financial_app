<script lang="ts" setup>
/**
 * Form page — help aside + fields + action bar (Ant Design Pro settings)
 */
import {onMounted, ref} from 'vue';

defineOptions({name: 'AppFormLayout'});

withDefaults(
    defineProps<{
      /** Aside column width (px) */
      asideWidth?: number;
      /** Pin action bar to bottom of scroll area — chỉ áp dụng khi không teleport lên function-area */
      stickyActions?: boolean;
    }>(),
    {
      asideWidth: 240,
      stickyActions: true,
    },
);

/** #functions-area do ScreenLayout dựng sẵn — không có (dialog/catalog demo) thì rơi về footer cũ */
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
