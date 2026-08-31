/**
 * sortable-ko-ext ? jQuery UI .sortable lazy load
 */
import {ensureJQueryUi} from '@/jquery-shims/load-jquery-ui';
import {VUE_WEB_STATIC} from '../static-path';

export function ensureSortable(staticPrefix: string = VUE_WEB_STATIC): Promise<void> {
    return ensureJQueryUi(staticPrefix);
}

/** B? m?t global cong khai */
export const common_ui_sortable_load_sortable = {
    ensureSortable,
} as const;
