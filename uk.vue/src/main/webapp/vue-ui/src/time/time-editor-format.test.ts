import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {viLocale} from '../locale/vi';
import {
    resolveTimeEditorFormats,
    toTimeEditorDisplay,
    toTimeEditorModelValue,
} from './time-editor-format';

describe('resolveTimeEditorFormats', () => {
    it('date â€” dd/MM hiá»ƒn thá»‹, YYYY/MM/DD model', () => {
        const f = resolveTimeEditorFormats('date');
        assert.equal(f.displayFormat, viLocale.time.displayDate);
        assert.equal(f.valueFormat, viLocale.time.valueDate);
    });

    it('máº·c Ä‘á»‹nh â€” thÃ¡ng/nÄƒm MM/yyyy', () => {
        const f = resolveTimeEditorFormats();
        assert.equal(f.displayFormat, viLocale.time.displayYearMonth);
        assert.equal(f.valueFormat, viLocale.time.valueYearMonth);
    });
});

describe('toTimeEditorDisplay / toTimeEditorModelValue', () => {
    it('ngÃ y â€” model â†’ hiá»ƒn thá»‹ dd/MM/yyyy', () => {
        const f = resolveTimeEditorFormats('date');
        assert.equal(toTimeEditorDisplay('2026/06/08', f), '08/06/2026');
    });

    it('ngÃ y â€” nháº­p dd/MM/yyyy â†’ model', () => {
        const f = resolveTimeEditorFormats('date');
        assert.equal(toTimeEditorModelValue('08/06/2026', f), '2026/06/08');
    });

    it('thÃ¡ng/nÄƒm â€” model â†’ MM/yyyy', () => {
        const f = resolveTimeEditorFormats();
        assert.equal(toTimeEditorDisplay('2026/06', f), '06/2026');
    });

    it('thÃ¡ng/nÄƒm â€” nháº­p MM/yyyy â†’ model', () => {
        const f = resolveTimeEditorFormats();
        assert.equal(toTimeEditorModelValue('06/2026', f), '2026/06');
    });
});
