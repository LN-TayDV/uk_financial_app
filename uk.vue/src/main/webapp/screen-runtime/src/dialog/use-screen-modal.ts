import { computed, inject, unref } from 'vue';
import { SCREEN_DIALOG_CLOSE_KEY, SCREEN_DIALOG_PARAMS_KEY } from './screen-dialog-context';

/** VM mÃ n phá»¥ trong index.vue â€” Ä‘á»c params vÃ  gá»i close(data) tá»« ScreenDialog provide */
export function useScreenModal<TParam = unknown, TResult = unknown>() {
    const paramsSource = inject(SCREEN_DIALOG_PARAMS_KEY, undefined);
    const params = computed(() => unref(paramsSource) as TParam | undefined);
    const close = inject(SCREEN_DIALOG_CLOSE_KEY, () => {}) as (data?: TResult) => void;

    return { params, close };
}
