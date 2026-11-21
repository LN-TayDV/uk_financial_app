/**
 * T??ng ???ng editor-ko-ext EditorProcessor.getValidator
 */
import type {IValidator, ValidationOption} from './types';
import {
    DepartmentCodeValidator,
    EmployeeCodeValidator,
    OutputCellValidator,
    OutputColumnValidator,
    PostCodeValidator,
    PunchCardNoValidator,
    SelectionCodeValidator,
    StringValidator,
    TaskCodeValidator,
    WorkplaceCodeValidator,
} from './validators-full';

export interface EditorValidatorOptions {
    name?: string;
    constraint?: string;
    required?: boolean;
    checkInputAny?: boolean;
}

function resolveControlName(name?: string): string {
    if (!name) return '';
    try {
        return nts.uk.resource.getText(name) || name;
    } catch {
        return name;
    }
}

/** KO TextEditorProcessor.getValidator */
export function createEditorValidator(opts: EditorValidatorOptions): IValidator {
    const name = resolveControlName(opts.name);
    const required = opts.required ?? false;
    const checkInputAny = opts.checkInputAny ?? false;
    const constraint = opts.constraint ?? '';

    if (constraint === 'WorkplaceCode') {
        return new WorkplaceCodeValidator(name, constraint, {required});
    }
    if (constraint === 'DepartmentCode') {
        return new DepartmentCodeValidator(name, constraint, {required});
    }
    if (constraint === 'PostCode') {
        return new PostCodeValidator(name, constraint, {required});
    }
    if (constraint === 'StampNumber' || constraint === 'SupportCardNumber') {
        return new PunchCardNoValidator(name, constraint, {required});
    }
    if (constraint === 'EmployeeCode') {
        return new EmployeeCodeValidator(name, {required});
    }
    if (constraint === 'OutputCell') {
        return new OutputCellValidator(name, constraint, {required});
    }
    if (constraint === 'OutputColumn') {
        return new OutputColumnValidator(name, constraint, {required});
    }
    if (constraint === 'SelectionCode' || constraint === 'ExternalCode') {
        return new SelectionCodeValidator(name, constraint, {required});
    }
    if (constraint === 'TaskCode') {
        return new TaskCodeValidator(name, constraint, {required});
    }

    return new StringValidator(name, constraint, {required, checkInputAny});
}

export type {ValidationOption};

/** Bề mặt global công khai (window.nts.uk — được registerNtsUkGlobals tham chiếu. Không được xóa) */
export const common_ui_validation_editor_validator_factory = {
    createEditorValidator,
} as const;
