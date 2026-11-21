import {ref} from 'vue';

import {CONTROL_TYPE, isClickToEditControl} from '../control-types';
import {eventDomElement} from '../dom-ref';
import type {TGridRowId} from '../types';

/** su ? inline edit */

function isEventInsideActiveEditCell(el: Element, ed: TGridActiveEditor): boolean {
    const cell = el.closest('td.mcell');
    if (!(cell instanceof HTMLElement)) return false;
    return (
        cell.getAttribute('data-tg-col-key') === ed.columnKey
        && String(cell.getAttribute('data-tg-row-id')) === String(ed.rowId)
    );
}

export interface TGridActiveEditor {

    rowIndex: number;

    rowId: TGridRowId;

    columnKey: string;

    controlType: string;

}

export function useTGridEditing() {

    const activeEditor = ref<TGridActiveEditor | null>(null);

    /** beginEdit immediate click-through ignore datepicker init + until displayed */
    let editGuardUntil = 0;
    const DATE_EDIT_GUARD_MS = 600;

    let docHandler: ((e: MouseEvent) => void) | null = null;

    function isEditing(rowId: TGridRowId, columnKey: string): boolean {

        const e = activeEditor.value;

        return !!e && e.rowId === rowId && e.columnKey === columnKey;

    }

    function beginEdit(
        rowIndex: number,
        rowId: TGridRowId,
        columnKey: string,
        controlType: string,
        dataType?: string,
    ) {

        activeEditor.value = {rowIndex, rowId, columnKey, controlType};

        const isDateLike =
            controlType === CONTROL_TYPE.DATE_PICKER || dataType === 'date';

        editGuardUntil =
            Date.now() +
            (isDateLike ? DATE_EDIT_GUARD_MS : 200);

    }

    /** su.binding ? TextBox/Time: re-click / Combo / Date: click to edit */

    function tryBeginEdit(
        rowIndex: number,
        rowId: TGridRowId,
        columnKey: string,
        controlType: string,
        alreadySelected: boolean,
        dataType?: string,
    ): boolean {

        if (isClickToEditControl(controlType)) {

            if (isEditing(rowId, columnKey)) {
                const isDateLike =
                    controlType === CONTROL_TYPE.DATE_PICKER || dataType === 'date';
                if (isDateLike) {
                    editGuardUntil = Date.now() + DATE_EDIT_GUARD_MS;
                }
                return true;
            }

            beginEdit(rowIndex, rowId, columnKey, controlType, dataType);

            return true;

        }

        const isTextLike =

            controlType === CONTROL_TYPE.TEXTBOX || dataType === 'time';

        if (!isTextLike) return false;

        if (!alreadySelected) return false;

        if (isEditing(rowId, columnKey)) return true;

        beginEdit(rowIndex, rowId, columnKey, controlType, dataType);

        return true;

    }

    function endEdit() {

        activeEditor.value = null;

    }

    function attachDocumentEndEdit(onEnd: () => void) {

        docHandler = (e: MouseEvent) => {

            if (Date.now() < editGuardUntil) return;

            const ed = activeEditor.value;
            const el = eventDomElement(e.target);

            if (!el) {
                if (ed) onEnd();
                return;
            }

            if (ed && isEventInsideActiveEditCell(el, ed)) return;

            if (

                el.closest('input.medit')

                || el.closest('.medit-container')

                || el.closest('.mcombo-wrapper')

                || el.closest('.mcombo-dropdown')

                || el.closest('.ui-igcombo-dropdown')

                || el.closest('.nts-datepicker-wrapper')

                || el.closest('.datepicker-container')

                || el.closest('.datepicker-dropdown')

                || el.closest('.datepicker-panel')

                || el.closest('.mdatepicker-container')

                || el.closest('.mdatepicker-dropdown')

                || el.closest('.mgrid-col-filter-content')

                || el.closest('[data-tgrid-filter-detail]')

            ) return;

            if (activeEditor.value) onEnd();

        };

        document.addEventListener('mousedown', docHandler, true);

    }

    function detachDocumentEndEdit() {

        if (docHandler) {

            document.removeEventListener('mousedown', docHandler, true);

            docHandler = null;

        }

    }

    return {

        activeEditor,

        isEditing,

        tryBeginEdit,

        beginEdit,

        endEdit,

        attachDocumentEndEdit,

        detachDocumentEndEdit,

    };

}

export type TGridEditingApi = ReturnType<typeof useTGridEditing>;

const common_ui_tgrid_composables_useTGridEditing = {
    useTGridEditing,
};

export {common_ui_tgrid_composables_useTGridEditing};
