/** Ki?u validation (ph?n core base.web validation.ts) */

export interface IValidator {
    validate(inputText: string, option?: ValidationOption): ValidationResult;
}

export interface ValidationOption {
    required?: boolean;
    isCheckExpression?: boolean;
}

export class ValidationResult {
    isValid = false;
    parsedValue: any;
    errorMessage = 'error message';
    errorCode = '';

    fail(errorMessage: string, errorCode: string): void {
        this.errorCode = errorCode;
        this.errorMessage = errorMessage;
        this.isValid = false;
    }

    success(parsedValue: any): void {
        this.parsedValue = parsedValue;
        this.isValid = true;
    }
}

export class NoValidator implements IValidator {
    validate(inputText: string): ValidationResult {
        const result = new ValidationResult();
        result.success(inputText);
        return result;
    }
}

/** B? m?t global cong khai (window.nts.uk ? ???c registerNtsUkGlobals tham chi?u. Khong ???c xoa) */
export const common_ui_validation_types = {
    NoValidator,
    ValidationResult,
} as const;
