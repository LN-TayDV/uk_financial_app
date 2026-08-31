/**
 * ntsAccordion ? jQuery UI accordion + lazy load m? r?ng UK
 */
import {ensureJQueryUi} from '@/jquery-shims/load-jquery-ui';
import {patchAccordionWidget} from './accordion-jquery-ext';
import {VUE_WEB_STATIC} from '../../static-path';

let loadPromise: Promise<void> | null = null;

function isAccordionReady(): boolean {
    return typeof $.fn?.accordion === 'function';
}

/** Chu?n b? jQuery UI accordion + accordion-jquery-ext 1 l?n */
export function ensureAccordion(staticPrefix: string = VUE_WEB_STATIC): Promise<void> {
    if (typeof window === 'undefined') {
        return Promise.resolve();
    }
    if (isAccordionReady()) {
        patchAccordionWidget();
        return Promise.resolve();
    }

    if (!loadPromise) {
        loadPromise = ensureJQueryUi(staticPrefix).then(() => {
            patchAccordionWidget();
            if (!isAccordionReady()) {
                throw new Error('jQuery UI accordion failed to load');
            }
        });
    }
    return loadPromise;
}

export const common_ui_controls_layout_load_accordion = {
    ensureAccordion,
    isAccordionReady,
} as const;
