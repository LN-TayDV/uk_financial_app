import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {comboDisplayLabel, getOptionKeys, referDisplayLabel, resolveComboOptions,} from '../control-options';

describe('getOptionKeys', () => {
    it('defaults to name / code', () => {
        assert.deepEqual(getOptionKeys(), {textKey: 'name', valueKey: 'code'});
    });

    it('optionsText / optionsValue take precedence', () => {
        assert.deepEqual(
            getOptionKeys({optionsText: 'label', optionsValue: 'id'} as any),
            {textKey: 'label', valueKey: 'id'},
        );
    });
});

describe('resolveComboOptions', () => {
    it('options column array return', () => {
        const opts = [{code: '1', name: 'A'}];
        assert.deepEqual(resolveComboOptions({options: opts} as any, {}, 'r1'), opts);
    });

    it('list + pattern rowId per bucket return', () => {
        const resolved = resolveComboOptions(
            {
                list: {r1: 'typeA', r2: 'typeB'},
                pattern: {
                    typeA: [{code: 'a', name: 'Alpha'}],
                    typeB: [{code: 'b', name: 'Beta'}],
                },
            } as any,
            {},
            'r2',
        );
        assert.deepEqual(resolved, [{code: 'b', name: 'Beta'}]);
    });
});

describe('comboDisplayLabel / referDisplayLabel', () => {
    it('combo  â€” value from display label', () => {
        const options = [{code: 'x', name: 'X-Ray'}];
        assert.equal(comboDisplayLabel({optionsValue: 'code', optionsText: 'name'} as any, 'x', options), 'X-Ray');
        assert.equal(comboDisplayLabel(undefined, 'missing', options), 'missing');
    });

    it('refer  â€” pattern/list from label', () => {
        const label = referDisplayLabel(
            {
                list: {r1: 't1'},
                pattern: {t1: [{code: 10, name: 'Ten'}]},
                optionsValue: 'code',
                optionsText: 'name',
            } as any,
            10,
            'r1',
        );
        assert.equal(label, 'Ten');
    });
});
