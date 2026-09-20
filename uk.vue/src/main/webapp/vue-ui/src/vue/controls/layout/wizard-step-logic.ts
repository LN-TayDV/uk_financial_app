/**
 * Logic thuáº§n NtsWizard â€” bÆ°á»›c, selector ná»™i dung (test khÃ´ng cáº§n DOM)
 */
export interface WizardStepDef {
    content: string;
    label?: string;
}

export type WizardStepInput = string | WizardStepDef;

export function stepContentSelector(step: WizardStepInput): string {
    return typeof step === 'string' ? step : step.content;
}

export function stepSidebarLabel(step: WizardStepInput): string {
    if (typeof step === 'object' && step.label) {
        return step.label;
    }
    return '';
}

export function resolveWizardStepCount(
    configuredSteps: WizardStepInput[],
    contentsChildCount: number,
): number {
    const count = configuredSteps.length;
    return count > 0 ? count : contentsChildCount;
}

export function isWizardStepInRange(index: number, stepCount: number): boolean {
    return index >= 0 && index < stepCount;
}

export const common_ui_controls_wizard_step_logic = {
    stepContentSelector,
    stepSidebarLabel,
    resolveWizardStepCount,
    isWizardStepInRange,
} as const;
