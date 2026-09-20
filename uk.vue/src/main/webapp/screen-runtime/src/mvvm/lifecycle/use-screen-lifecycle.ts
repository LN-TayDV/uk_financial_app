import { onBeforeUnmount, onMounted, onUnmounted } from 'vue';
import { runScreenLifecycleHook } from './screen-lifecycle-runner';
import type { ScreenLifecycle } from './screen-lifecycle.types';

/**
 * Gắn lifecycle ScreenModel vào vòng đời Vue component.
 * Ý nghĩa: dev override init/mount/destroy trong *.vm.ts — runtime gọi đúng thứ tự.
 */
export function useScreenLifecycle(lifecycle: ScreenLifecycle): void {
    // [1] init — trước khi DOM hiển thị (modal: reset ref; main: load constraint)
    if (lifecycle.init) {
        void runScreenLifecycleHook('init', lifecycle.init);
    }

    // [2] mount — sau khi gắn DOM — gọi API, subscribe event
    onMounted(() => {
        if (lifecycle.mount) {
            void runScreenLifecycleHook('mount', lifecycle.mount);
        }
    });

    // [3] unmounted — sắp gỡ DOM — dừng timer, hủy listener nhẹ
    onBeforeUnmount(() => {
        if (lifecycle.unmounted) {
            void runScreenLifecycleHook('unmounted', lifecycle.unmounted);
        }
    });

    // [4] destroy — sau gỡ DOM — modal: release VM; popup/grid: teardown nặng
    onUnmounted(() => {
        if (lifecycle.destroy) {
            void runScreenLifecycleHook('destroy', lifecycle.destroy);
        }
    });
}
