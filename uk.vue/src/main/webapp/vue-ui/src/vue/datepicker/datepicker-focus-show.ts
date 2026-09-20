/**
 * UK datepicker.js  Einput focus ↁEshow. ChềEmềEkhi user focus (click/tab), không mềEkhi focus() programmatic.
 */
import type {NtsDatepickerJQueryInstance} from './load-datepicker';

export function patchDatepickerOpenOnUserFocusOnly($input: NtsDatepickerJQueryInstance): void {
    $input.off('focus.datepicker');
    $input.on('focus.datepicker', (e: JQueryEventObject) => {
        const orig = e.originalEvent as FocusEvent | undefined;
        // Chỉ mở khi user focus thật (click/tab). focus() sau pick thường không có originalEvent
        // hoặc isTrusted=false — không được mở lại popup vừa autoHide.
        if (orig?.isTrusted === true) {
            $input.datepicker('show');
        }
    });
}

const common_ui_datepicker_datepicker_focus_show = {
    patchDatepickerOpenOnUserFocusOnly,
};

export {common_ui_datepicker_datepicker_focus_show};
