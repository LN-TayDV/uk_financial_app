/**
 * specialColumn ? base.web ntsgrid-jquery-ext specialColumn equivalent
 */
import type {Ref} from 'vue';
import {resolveComboOptions} from '../control-options';
import type {TGridColumn, TGridNtsControl, TGridOptions, TGridRowId} from '../types';
import type {TGridColumnsApi} from './useTGridColumns';
import type {TGridControlsApi} from './useTGridControls';

export const SPECIAL_CODE = 'code';
export const SPECIAL_COMBO_CODE = 'comboCode';

export interface SpecialColumnDef {
    type: string;
    onChange: (
        columnKey: string,
        rowId: TGridRowId,
        value: unknown,
        prevData: Record<string, unknown>,
    ) => Promise<unknown>;
}

function comboCodeIdentity(_key: string, _id: any, value: unknown): Promise<unknown> {
    if (value == null || value === '') return Promise.resolve('-1');
    return Promise.resolve(value);
}

export function buildSpecialColumnMaps(columns: TGridColumn[]): {
    specialTypes: Record<string, SpecialColumnDef>;
    bounceCombos: Record<string, string>;
} {
    const specialTypes: Record<string, SpecialColumnDef> = {};
    const bounceCombos: Record<string, string> = {};
    const flat = columns.filter((c) => !c.group?.length);

    flat.forEach((col, index) => {
        if (!col.ntsType) return;
        if (col.ntsType === SPECIAL_CODE) {
            specialTypes[col.key] = {
                type: col.ntsType,
                onChange: col.onChange ?? comboCodeIdentity,
            };
        } else if (col.ntsType === SPECIAL_COMBO_CODE) {
            specialTypes[col.key] = {type: col.ntsType, onChange: comboCodeIdentity};
            const next = flat[index + 1];
            if (next) bounceCombos[next.key] = col.key;
        }
    });
    return {specialTypes, bounceCombos};
}

export function useTGridSpecialColumn(
    optionsRef: Ref<TGridOptions>,
    columns: TGridColumnsApi,
    controls: TGridControlsApi,
    getCellValue: (row: Record<string, unknown>, col: TGridColumn) => any,
    getRowById: (id: TGridRowId) => Record<string, unknown> | undefined,
    updateCell: (id: any, key: string, value: unknown) => boolean,
) {
    function nextColumnKey(columnKey: string): string | null {
        const flat = columns.activeFlatColumns.value;
        const idx = flat.findIndex((c) => c.key === columnKey);
        if (idx < 0 || idx + 1 >= flat.length) return null;
        return flat[idx + 1].key;
    }

    function getControlDef(name: string | null | undefined): TGridNtsControl | undefined {
        return controls.getControlDef(name ?? null);
    }

    async function trySpecialPaste(
        rowId: TGridRowId,
        columnKey: string,
        pastedText: string,
        origValue: any,
    ): Promise<boolean> {
        const {specialTypes} = buildSpecialColumnMaps(optionsRef.value.columns);
        const special = specialTypes[columnKey];
        if (!special) return false;

        const nextKey = nextColumnKey(columnKey);
        if (!nextKey) return true;

        const row = getRowById(rowId);
        if (!row) return true;

        let res: unknown;
        try {
            res = await special.onChange(columnKey, rowId, pastedText, origValue);
        } catch {
            return true;
        }

        const nextCol = columns.activeFlatColumns.value.find((c) => c.key === nextKey);
        if (!nextCol) return true;

        if (special.type === SPECIAL_COMBO_CODE) {
            const controlName = controls.getControlName(nextCol, row);
            const controlDef = getControlDef(controlName);
            const ds = resolveComboOptions(controlDef, row, rowId);
            const vKey =
                (controlDef?.optionsValue as string | undefined) ??
                'code';
            const exists = ds.some((item) => String(item[vKey]).trim() === String(res).trim());
            if (!exists) {
                updateCell(rowId, columnKey, '');
                return true;
            }
        }

        const nextValue =
            nextCol.dataType === 'number' ? parseInt(String(res).trim(), 10) : String(res).trim();
        updateCell(rowId, nextKey, nextValue);
        return true;
    }

    return {trySpecialPaste, buildSpecialColumnMaps};
}

/** Global export surface */
export const common_ui_tgrid_composables_useTGridSpecialColumn = {
    buildSpecialColumnMaps,
    useTGridSpecialColumn,
} as const;
