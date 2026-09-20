import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {formatFunctionPanelWidth, resolveFunctionPanelItems,} from '../../controls/misc/function-panel-logic';

describe('function-panel-logic', () => {
    it('resolveFunctionPanelItems â€” Æ°u tiÃªn dataSource', () => {
        const items = [{text: 'A'}];
        const dataSource = [{text: 'B'}];
        assert.deepEqual(resolveFunctionPanelItems(dataSource, items), dataSource);
        assert.deepEqual(resolveFunctionPanelItems([], items), items);
    });

    it('formatFunctionPanelWidth', () => {
        assert.equal(formatFunctionPanelWidth(120), '120px');
        assert.equal(formatFunctionPanelWidth('50%'), '50%');
    });
});
