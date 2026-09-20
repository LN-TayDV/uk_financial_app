/**
 * UK datepicker.js â€Einput focus â†Eshow. Chá»Emá»Ekhi user focus (click/tab), khÃ´ng má»Ekhi focus() programmatic.
 */
import type {NtsDatepickerJQueryInstance} from './load-datepicker';

export function patchDatepickerOpenOnUserFocusOnly($input: NtsDatepickerJQueryInstance): void {
    $input.off('focus.datepicker');
    $input.on('focus.datepicker', (e: JQueryEventObject) => {
        const orig = e.originalEvent as FocusEvent | undefined;
        // Chá»‰ má»Ÿ khi user focus tháº­t (click/tab). focus() sau pick thÆ°á»ng khÃ´ng cÃ³ originalEvent
        // hoáº·c isTrusted=false â€” khÃ´ng Ä‘Æ°á»£c má»Ÿ láº¡i popup vá»«a autoHide.
        if (orig?.isTrusted === true) {
            $input.datepicker('show');
        }
    });
}

const common_ui_datepicker_datepicker_focus_show = {
    patchDatepickerOpenOnUserFocusOnly,
};

export {common_ui_datepicker_datepicker_focus_show};
