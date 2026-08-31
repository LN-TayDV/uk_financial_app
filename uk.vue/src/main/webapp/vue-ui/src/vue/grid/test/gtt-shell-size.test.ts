import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {parseGttSizePx, resolveGttShellHeightPx, resolveSwapListGridHeightPx,} from '../gtt-shell-size';

describe('gtt-shell-size', () => {
    it('parseGttSizePx — number và string', () => {
        assert.equal(parseGttSizePx(200), 200);
        assert.equal(parseGttSizePx('300px'), 300);
        assert.equal(parseGttSizePx('auto'), undefined);
    });

    it('resolveGttShellHeightPx — rows + header', () => {
        assert.equal(
            resolveGttShellHeightPx({rows: 5, includeHeader: true}),
            5 * 30 + 30,
        );
    });

    it('resolveSwapListGridHeightPx — trừ chrome và search', () => {
        const h = resolveSwapListGridHeightPx({
            height: 300,
            hasSearch: true,
            fallback: 300,
        });
        assert.equal(h, 300 - 20 - 45);
    });
});
