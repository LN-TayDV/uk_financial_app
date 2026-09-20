/**
 * hpl.ColumnFieldValidator ? columns[].constraint ‚Ì‚Ý‚ÅŒŸØints-input ‚Æ“¯‚¶j
 */
import {createEditorValidator} from '../validation/editor-validator-factory';
import {createNumberEditorValidator} from '../validation/number-editor-validator-factory';
import {getConstraint} from '../validation/validators';
import {TimeValidator, TimeWithDayValidator} from '../validation/validators-full';
import type {IValidator} from '../validation/types';
import type {TGridColumn} from './types';

const NUMBER_VALUE_TYPES = new Set(['Integer', 'HalfInt', 'Decimal', 'Currency']);
const TIME_WITH_DAY_TYPES = new Set(['StandardTimeWithDay', 'TimeWithDay']);
const DATE_TYPES = new Set(['Date']);
const CLOCK_TIME_TYPES = new Set(['Time', 'Clock']);

type ConstraintKind = 'number' | 'timeWithDay' | 'date' | 'time' | 'text';

function resolveFieldName(col: TGridColumn): string {
    const name = col.headerText ?? col.key;
    try {
        return nts.uk.resource.getText(name) || name;
    } catch {
        return name;
    }
}

/** primitive / viewContext.valueType ‚©‚ç validator Ží•Ê‚ðŒˆ’èidataType ‚ÍŽg‚í‚È‚¢j */
function classifyPrimitive(primitive: string): ConstraintKind {
    const ctx = getConstraint(primitive);
    const valueType = String(ctx?.valueType ?? primitive);

    if (NUMBER_VALUE_TYPES.has(valueType)) return 'number';
    if (TIME_WITH_DAY_TYPES.has(valueType) || TIME_WITH_DAY_TYPES.has(primitive)) {
        return 'timeWithDay';
    }
    if (DATE_TYPES.has(valueType) || primitive === 'Date') return 'date';
    if (CLOCK_TIME_TYPES.has(valueType) || CLOCK_TIME_TYPES.has(primitive)) return 'time';
    return 'text';
}

function resolveColumnConstraint(col: TGridColumn): {
    primitive?: string;
    required: boolean;
    checkInputAny: boolean;
    min?: number;
    max?: number;
    decimallength?: number;
} {
    const c = col.constraint;
    const primitive = c?.primitiveValue;
    const ctx = primitive ? getConstraint(primitive) : undefined;

    const toNum = (v: number | string | undefined): number | undefined => {
        if (v == null || v === '') return undefined;
        const n = typeof v === 'number' ? v : Number(v);
        return Number.isFinite(n) ? n : undefined;
    };

    return {
        primitive,
        required: !!(c?.required ?? ctx?.required),
        checkInputAny: !!(c?.checkInputAny ?? ctx?.checkInputAny),
        min: toNum(c?.min ?? ctx?.min),
        max: toNum(c?.max ?? ctx?.max),
        decimallength: c?.decimallength ?? ctx?.mantissaMaxLength,
    };
}

/** DatePicker —ñ ? grid •Û‘¶’l YYYYMMDD */
function createGridDateValidator(
    name: string,
    primitive: string,
    required: boolean,
): IValidator {
    return new TimeValidator(name, primitive, {
        required,
        outputFormat: 'YYYYMMDD',
        valueType: 'string',
        acceptJapaneseCalendar: true,
        // •Û‘¶’l‚Í compact ? YYYY/MM/DD ‚¾‚¯‚¾‚Æ 20250601 ‚ª MsgB_18 ‚É‚È‚é
        inputFormat: 'YYYYMMDD',
    });
}

/** build Validator ? columns[].constraint.primitiveValue ‚ª nts-editor constraint ‚Æ“¯ˆê */
export function createColumnFieldValidator(col: TGridColumn): IValidator | null {
    const name = resolveFieldName(col);
    const {primitive, required, checkInputAny, min, max, decimallength} = resolveColumnConstraint(col);

    if (!primitive) {
        if (required) {
            return createEditorValidator({name, constraint: '', required});
        }
        return null;
    }

    switch (classifyPrimitive(primitive)) {
        case 'number':
            return createNumberEditorValidator({
                name,
                constraint: primitive,
                required,
                min,
                max,
                decimallength,
            });
        case 'timeWithDay':
            return new TimeWithDayValidator(name, primitive, {required});
        case 'date':
            return createGridDateValidator(name, primitive, required);
        case 'time':
            return new TimeValidator(name, primitive, {required, mode: 'time'});
        default:
            return createEditorValidator({
                name,
                constraint: primitive,
                required,
                checkInputAny,
            });
    }
}

export const common_ui_tgrid_useTGridColumnValidator = {
    createColumnFieldValidator,
} as const;
