import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {
    comboHasRequiredError,
    comboListHolderStyle,
    comboListNeedsScroll,
    comboTextKey,
    comboValueKey,
    computeComboColumnWidths,
    filterComboOptions,
    resolveComboLayoutWidthPx,
    resolveDefaultComboValue,
    validComboOptions,
} from '../combobox-logic';

describe('combobox-logic', () => {
    const options = [
        {code: 'A', name: 'Alpha'},
        {code: 'B', name: 'Beta'},
        {code: 'C', name: 'Gamma'},
    ];

    it('comboTextKey / comboValueKey — mặc định name/code', () => {
        assert.equal(comboTextKey(), 'name');
        assert.equal(comboValueKey(), 'code');
        assert.equal(comboTextKey('label'), 'label');
        assert.equal(comboValueKey('id'), 'id');
    });

    it('validComboOptions — bỏ phần tử null/không phải object', () => {
        const raw = [options[0], null, undefined, 'x', options[1]] as unknown[];
        assert.deepEqual(validComboOptions(raw as never), [options[0], options[1]]);
    });

    it('filterComboOptions — editable lọc theo cột', () => {
        const columns = [{prop: 'name'}, {prop: 'code'}];
        assert.equal(
            filterComboOptions(options, columns, 'bet', true).length,
            1,
        );
        assert.equal(
            filterComboOptions(options, columns, 'bet', false).length,
            3,
        );
    });

    it('computeComboColumnWidths — tính theo nội dung', () => {
        const widths = computeComboColumnWidths([{prop: 'name'}], options, 9);
        assert.ok(widths.name >= 9 * 'Gamma'.length);
    });

    it('resolveComboLayoutWidthPx — width cố định hoặc tổng cột + 60', () => {
        const widths = {name: 100, code: 80};
        assert.equal(resolveComboLayoutWidthPx(200, widths), 200);
        assert.equal(resolveComboLayoutWidthPx('auto', widths), 240);
    });

    it('comboHasRequiredError — required + enable + rỗng', () => {
        assert.equal(comboHasRequiredError(true, true, null), true);
        assert.equal(comboHasRequiredError(true, true, ''), true);
        assert.equal(comboHasRequiredError(true, false, null), false);
        assert.equal(comboHasRequiredError(false, true, null), false);
        assert.equal(comboHasRequiredError(true, true, 'A'), false);
    });

    it('resolveDefaultComboValue — selectFirstIfNull', () => {
        assert.equal(
            resolveDefaultComboValue(options, 'code', null, true),
            'A',
        );
        assert.equal(
            resolveDefaultComboValue(options, 'code', 'B', true),
            undefined,
        );
        assert.equal(
            resolveDefaultComboValue(options, 'code', 'Z', true),
            'A',
        );
        assert.equal(
            resolveDefaultComboValue(options, 'code', null, false),
            undefined,
        );
    });

    it('comboListNeedsScroll / comboListHolderStyle', () => {
        assert.equal(comboListNeedsScroll(5, 10), false);
        assert.equal(comboListNeedsScroll(11, 10), true);
        assert.deepEqual(comboListHolderStyle(5, 10), {overflowY: 'hidden'});
        assert.equal(comboListHolderStyle(11, 10).overflowY, 'auto');
    });
});
