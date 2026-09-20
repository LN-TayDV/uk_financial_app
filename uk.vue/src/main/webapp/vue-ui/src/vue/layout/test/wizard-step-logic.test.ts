import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {
    isWizardStepInRange,
    resolveWizardStepCount,
    stepContentSelector,
    stepSidebarLabel,
} from '../../controls/layout/wizard-step-logic';

describe('wizard-step-logic', () => {
    it('stepContentSelector / stepSidebarLabel', () => {
        assert.equal(stepContentSelector('.step-a'), '.step-a');
        assert.equal(stepContentSelector({content: '.x', label: 'BÆ°á»›c 1'}), '.x');
        assert.equal(stepSidebarLabel({content: '.x', label: 'BÆ°á»›c 1'}), 'BÆ°á»›c 1');
        assert.equal(stepSidebarLabel('.only'), '');
    });

    it('resolveWizardStepCount', () => {
        assert.equal(resolveWizardStepCount(['.a', '.b'], 5), 2);
        assert.equal(resolveWizardStepCount([], 3), 3);
    });

    it('isWizardStepInRange', () => {
        assert.equal(isWizardStepInRange(0, 2), true);
        assert.equal(isWizardStepInRange(2, 2), false);
    });
});
