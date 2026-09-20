/** tgrid.ts module dkn ? controlType constants */
import type {TGridColumn} from './types';

export const CONTROL_TYPE = {
    LABEL: 'Label',
    LINK_LABEL: 'LinkLabel',
    CHECKBOX: 'CheckBox',
    SWITCH_BUTTONS: 'SwitchButtons',
    COMBOBOX: 'ComboBox',
    BUTTON: 'Button',
    DELETE_BUTTON: 'DeleteButton',
    REFER_BUTTON: 'ReferButton',
    DATE_PICKER: 'DatePicker',
    TEXTBOX: 'TextBox',
    TEXT_EDITOR: 'TextEditor',
    FLEX_IMAGE: 'FlexImage',
    IMAGE: 'Image',
} as const;

export type ControlTypeName = (typeof CONTROL_TYPE)[keyof typeof CONTROL_TYPE];

/** dkn.findType ? TextEditor treats TextBox as treated as */
export function normalizeControlType(type: string | undefined | null): string {
    if (!type || type === CONTROL_TYPE.TEXT_EDITOR) return CONTROL_TYPE.TEXTBOX;
    return type;
}

/** always interactiveno edit mode */
export function isAlwaysInteractiveControl(type: string): boolean {
    return (
        type === CONTROL_TYPE.CHECKBOX
        || type === CONTROL_TYPE.SWITCH_BUTTONS
        || type === CONTROL_TYPE.LABEL
        || type === CONTROL_TYPE.LINK_LABEL
        || type === CONTROL_TYPE.BUTTON
        || type === CONTROL_TYPE.DELETE_BUTTON
        || type === CONTROL_TYPE.REFER_BUTTON
        || type === CONTROL_TYPE.FLEX_IMAGE
        || type === CONTROL_TYPE.IMAGE
    );
}

/** ƒwƒbƒ_ filter •s—v ? checkbox / button —ñ */
export function isColumnFilterExcluded(
    col: Pick<TGridColumn, 'checkbox' | 'ntsControl' | 'ntsControls'>,
    getControlDef: (name: string | null | undefined) => { controlType?: string } | undefined,
): boolean {
    if (col.checkbox) return true;

    const names: string[] = [];
    if (col.ntsControl) names.push(col.ntsControl);
    for (const n of col.ntsControls ?? []) {
        if (n && !names.includes(n)) names.push(n);
    }
    if (names.length === 0) return false;

    return names.every((name) => {
        const type = normalizeControlType(getControlDef(name)?.controlType);
        return (
            type === CONTROL_TYPE.CHECKBOX
            || type === CONTROL_TYPE.BUTTON
            || type === CONTROL_TYPE.DELETE_BUTTON
            || type === CONTROL_TYPE.SWITCH_BUTTONS
        );
    });
}

/** su.binding ? click opens edit immediately */
export function isClickToEditControl(type: string): boolean {
    return type === CONTROL_TYPE.COMBOBOX || type === CONTROL_TYPE.DATE_PICKER;
}

/** Global export surfacewindow.nts.uk ? registerNtsUkGlobals used bydo not remove */
export const common_ui_tgrid_control_types = {
    CONTROL_TYPE,
    isAlwaysInteractiveControl,
    isColumnFilterExcluded,
    isClickToEditControl,
    normalizeControlType,
} as const;
