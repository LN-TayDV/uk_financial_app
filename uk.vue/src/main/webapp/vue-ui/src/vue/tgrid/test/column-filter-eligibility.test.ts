import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {CONTROL_TYPE, isColumnFilterExcluded} from '../control-types';
import type {TGridColumn, TGridNtsControl} from '../types';

function defs(map: Record<string, TGridNtsControl['controlType']>) {
    return (name: string | null | undefined) =>
        name && map[name] ? {controlType: map[name]} : undefined;
}

describe('isColumnFilterExcluded', () => {
    it('checkbox E Efilter', () => {
        const col: TGridColumn = {key: 'done', checkbox: true};
        assert.equal(isColumnFilterExcluded(col, defs({})), true);
    });

    it('Button / DeleteButton E Efilter', () => {
        assert.equal(
            isColumnFilterExcluded(
                {ntsControl: 'goBtn'},
                defs({goBtn: CONTROL_TYPE.BUTTON}),
            ),
            true,
        );
        assert.equal(
            isColumnFilterExcluded(
                {ntsControl: 'delBtn'},
                defs({delBtn: CONTROL_TYPE.DELETE_BUTTON}),
            ),
            true,
        );
    });

    it('チE�Eタ刁E — filter 可', () => {
        assert.equal(
            isColumnFilterExcluded(
                {ntsControl: 'nameLabel'},
                defs({nameLabel: CONTROL_TYPE.LABEL}),
            ),
            false,
        );
        assert.equal(
            isColumnFilterExcluded(
                {ntsControl: 'stateCombo'},
                defs({stateCombo: CONTROL_TYPE.COMBOBOX}),
            ),
            false,
        );
    });

    it('control 未定義  — filter 可', () => {
        assert.equal(isColumnFilterExcluded({}, defs({})), false);
    });
});
