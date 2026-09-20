import { onBeforeUnmount, onMounted, onUnmounted } from 'vue';
import { runScreenLifecycleHook } from './screen-lifecycle-runner';
import type { ScreenLifecycle } from './screen-lifecycle.types';

/**
 * Gáº¯n lifecycle ScreenModel vÃ o vÃ²ng Ä‘á»i Vue component.
 * Ã nghÄ©a: dev override init/mount/destroy trong *.vm.ts â€” runtime gá»i Ä‘Ãºng thá»© tá»±.
 */
export function useScreenLifecycle(lifecycle: ScreenLifecycle): void {
    // [1] init â€” trÆ°á»›c khi DOM hiá»ƒn thá»‹ (modal: reset ref; main: load constraint)
    if (lifecycle.init) {
        void runScreenLifecycleHook('init', lifecycle.init);
    }

    // [2] mount â€” sau khi gáº¯n DOM â€” gá»i API, subscribe event
    onMounted(() => {
        if (lifecycle.mount) {
            void runScreenLifecycleHook('mount', lifecycle.mount);
        }
    });

    // [3] unmounted â€” sáº¯p gá»¡ DOM â€” dá»«ng timer, há»§y listener nháº¹
    onBeforeUnmount(() => {
        if (lifecycle.unmounted) {
            void runScreenLifecycleHook('unmounted', lifecycle.unmounted);
        }
    });

    // [4] destroy â€” sau gá»¡ DOM â€” modal: release VM; popup/grid: teardown náº·ng
    onUnmounted(() => {
        if (lifecycle.destroy) {
            void runScreenLifecycleHook('destroy', lifecycle.destroy);
        }
    });
}
