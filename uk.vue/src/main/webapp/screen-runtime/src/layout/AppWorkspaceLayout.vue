<script lang="ts" setup>
/**
 * Sidebar + vÃ¹ng chÃ­nh â€” khung workspace dÃ¹ng chung toÃ n bá»™ mÃ n hÃ¬nh
 *
 * Scroll contract:
 * - KhÃ´ng cÃ³ .app-workspace__scroll-host â†’ .app-workspace__scroll cuá»™n (pane mode)
 * - CÃ³ scroll-host bÃªn trong â†’ scroll á»§y quyá»n cho host; footer cá»‘ Ä‘á»‹nh dÆ°á»›i cÃ¹ng
 */
import {nextTick, onMounted, onUnmounted, ref} from 'vue';
import {useWorkspaceViewportFill} from '../../../vue-ui/src/vue/layout/useWorkspaceViewportFill';

defineOptions({name: 'AppWorkspaceLayout'});

withDefaults(
    defineProps<{
      /** Chiá»u rá»™ng sidebar (px) */
      sidebarWidth?: number;
    }>(),
    {sidebarWidth: 260},
);

const workspaceRef = ref<HTMLElement | null>(null);
const mainRef = ref<HTMLElement | null>(null);
const scrollRef = ref<HTMLElement | null>(null);
const scrollDelegated = ref(false);

useWorkspaceViewportFill(workspaceRef);

/** Báº­t class --delegated khi main cÃ³ scroll-host (Ä‘á»•i page / v-if) */
function syncScrollDelegated(): void {
  const main = mainRef.value;
  const scroll = scrollRef.value;
  if (!main || !scroll) {
    return;
  }
  const delegated = !!main.querySelector('.app-workspace__scroll-host');
  scrollDelegated.value = delegated;
  scroll.classList.toggle('app-workspace__scroll--delegated', delegated);
}

let scrollHostObserver: MutationObserver | undefined;

onMounted(() => {
  void nextTick(syncScrollDelegated);
  const main = mainRef.value;
  if (main) {
    scrollHostObserver = new MutationObserver(() => syncScrollDelegated());
    scrollHostObserver.observe(main, {childList: true, subtree: true});
  }
});

onUnmounted(() => {
  scrollHostObserver?.disconnect();
});

/** Pháº§n tá»­ thá»±c sá»± scroll â€” Æ°u tiÃªn scroll-host bÃªn trong panel */
const resolveScrollEl = (): HTMLElement | null => {
  const root = mainRef.value;
  if (!root) {
    return null;
  }
  const host = root.querySelector<HTMLElement>('.app-workspace__scroll-host');
  if (host) {
    return host;
  }
  const pane = root.querySelector<HTMLElement>('.app-workspace__scroll');
  return pane ?? root;
};

const scrollMainTo = (targetId: string, offset = 12): void => {
  const scrollEl = resolveScrollEl();
  const target = document.getElementById(targetId);
  if (!scrollEl || !target) {
    return;
  }
  const top =
      target.getBoundingClientRect().top -
      scrollEl.getBoundingClientRect().top +
      scrollEl.scrollTop -
      offset;
  scrollEl.scrollTo({top: Math.max(0, top), behavior: 'smooth'});
};

const scrollMainToTop = (behavior: ScrollBehavior = 'auto'): void => {
  resolveScrollEl()?.scrollTo?.({top: 0, behavior});
};

defineExpose({scrollMainTo, scrollMainToTop, mainRef, resolveScrollEl});
</script>

<template>
  <div ref="workspaceRef" class="app-workspace">
    <aside
        v-if="$slots.sidebar"
        :style="{flexBasis: `${sidebarWidth}px`, width: `${sidebarWidth}px`}"
        class="app-workspace__sidebar"
    >
      <slot name="sidebar"/>
    </aside>

    <div ref="mainRef" class="app-workspace__main">
      <div
          ref="scrollRef"
          :class="{'app-workspace__scroll--delegated': scrollDelegated}"
          class="app-workspace__scroll"
      >
        <slot/>
        <div v-if="$slots.footer" class="app-workspace__footer">
          <slot name="footer"/>
        </div>
      </div>
    </div>
  </div>
</template>
