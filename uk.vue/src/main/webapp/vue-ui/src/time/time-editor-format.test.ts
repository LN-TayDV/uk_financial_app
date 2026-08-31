import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {viLocale} from '../locale/vi';
import {
    resolveTimeEditorFormats,
    toTimeEditorDisplay,
    toTimeEditorModelValue,
} from './time-editor-format';

describe('resolveTimeEditorFormats', () => {
    it('date — dd/MM hiển thị, YYYY/MM/DD model', () => {
        const f = resolveTimeEditorFormats('date');
        assert.equal(f.displayFormat, viLocale.time.displayDate);
        assert.equal(f.valueFormat, viLocale.time.valueDate);
    });

    it('mặc định — tháng/năm MM/yyyy', () => {
        const f = resolveTimeEditorFormats();
        assert.equal(f.displayFormat, viLocale.time.displayYearMonth);
        assert.equal(f.valueFormat, viLocale.time.valueYearMonth);
    });
});

describe('toTimeEditorDisplay / toTimeEditorModelValue', () => {
    it('ngày — model → hiển thị dd/MM/yyyy', () => {
        const f = resolveTimeEditorFormats('date');
        assert.equal(toTimeEditorDisplay('2026/06/08', f), '08/06/2026');
    });

    it('ngày — nhập dd/MM/yyyy → model', () => {
        const f = resolveTimeEditorFormats('date');
        assert.equal(toTimeEditorModelValue('08/06/2026', f), '2026/06/08');
    });

    it('tháng/năm — model → MM/yyyy', () => {
        const f = resolveTimeEditorFormats();
        assert.equal(toTimeEditorDisplay('2026/06', f), '06/2026');
    });

    it('tháng/năm — nhập MM/yyyy → model', () => {
        const f = resolveTimeEditorFormats();
        assert.equal(toTimeEditorModelValue('06/2026', f), '2026/06');
    });
});
