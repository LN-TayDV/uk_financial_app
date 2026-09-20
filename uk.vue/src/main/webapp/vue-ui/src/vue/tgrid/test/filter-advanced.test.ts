import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {
    defaultFilterType,
    formToAdvancedState,
    hasAdvancedFilter,
    loadAdvancedForm,
    minutesToTimeInput,
    timeInputToMinutes,
} from '../filter-advanced';

describe('defaultFilterType', () => {
    it('target default per type', () => {
        assert.equal(defaultFilterType('time'), 'specificTime');
        assert.equal(defaultFilterType('date'), 'equals');
        assert.equal(defaultFilterType('text'), 'equals');
    });
});

describe('minutesToTimeInput / timeInputToMinutes', () => {
    it('minutes â†EHH:mm convert', () => {
        assert.equal(minutesToTimeInput(90), '01:30');
        assert.equal(minutesToTimeInput('01:30'), '01:30');
        assert.equal(timeInputToMinutes('01:30'), 90);
    });
});

describe('loadAdvancedForm', () => {
    it('restore form from saved state', () => {
        const form = loadAdvancedForm('date', {
            type: 'between',
            from: '20240101',
            to: '20241231',
        });
        assert.equal(form.type, 'between');
        assert.equal(form.dateFrom, '20240101');
        assert.equal(form.dateTo, '20241231');
    });

    it('time between  â€” timeValue object expand into form', () => {
        const form = loadAdvancedForm('time', {
            type: 'between',
            timeValue: {from: 60, to: 120},
        });
        assert.equal(form.timeFrom, '01:00');
        assert.equal(form.timeTo, '02:00');
    });
});

describe('hasAdvancedFilter', () => {
    it('no input required type truenumber top10', () => {
        assert.equal(
            hasAdvancedFilter('number', {
                type: 'top10',
                value: '',
                valueTo: '',
                dateFrom: '',
                dateTo: '',
                timeValue: '',
                timeFrom: '',
                timeTo: '',
            }),
            true,
        );
    });

    it('date between  â€” from/to required', () => {
        const base = {
            type: 'between',
            value: '',
            valueTo: '',
            dateFrom: '20240101',
            dateTo: '',
            timeValue: '',
            timeFrom: '',
            timeTo: '',
        };
        assert.equal(hasAdvancedFilter('date', base), false);
        assert.equal(hasAdvancedFilter('date', {...base, dateTo: '20241231'}), true);
    });
});

describe('formToAdvancedState', () => {
    it('date  â€” advanced state map to', () => {
        const state = formToAdvancedState(
            'date',
            {
                type: 'equals',
                value: '',
                valueTo: '',
                dateFrom: '20240608',
                dateTo: '',
                timeValue: '',
                timeFrom: '',
                timeTo: '',
            },
            true,
        );
        assert.equal(state.enabled, true);
        assert.equal(state.from, '20240608');
        assert.equal(state.date, '20240608');
    });
});
