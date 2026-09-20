import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {normalizePasteValue} from '../paste-normalize';

describe('normalizePasteValue', () => {
    const row = {id: 'r1'};
    const col = {key: 'val'};

    it('empty string returns empty', () => {
        assert.equal(normalizePasteValue('  ', col, row, 'r1', 'TextBox'), '');
    });

    it('ComboBox  â€” resolve valueKey by display name or code', () => {
        const val = normalizePasteValue(
            'Beta',
            col,
            row,
            'r1',
            'ComboBox',
            {
                options: [
                    {code: 'a', name: 'Alpha'},
                    {code: 'b', name: 'Beta'},
                ],
            } as any,
        );
        assert.equal(val, 'b');
    });

    it('ComboBox  â€” unmatched keeps raw input', () => {
        const val = normalizePasteValue('Unknown', col, row, 'r1', 'ComboBox', {
            options: [{code: 'a', name: 'Alpha'}],
        } as any);
        assert.equal(val, 'Unknown');
    });

    it('DatePicker  â€” normalize date to store format', () => {
        const val = normalizePasteValue('2024/6/8', col, row, 'r1', 'DatePicker', {format: 'ymd'} as any);
        assert.equal(val, '20240608');
    });

    it('plain text is trim only', () => {
        assert.equal(normalizePasteValue('  hello  ', col, row, 'r1', 'TextBox'), 'hello');
    });
});
