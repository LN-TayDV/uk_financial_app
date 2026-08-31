import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {viLocale} from '@/locale/vi';
import {formatPdfFileNotFoundMessage} from '../../../pdf-preview/pdf-preview-messages';

describe('pdf-preview-messages', () => {
    it('formatPdfFileNotFoundMessage', () => {
        assert.equal(
            formatPdfFileNotFoundMessage(['a', 'b']),
            viLocale.pdf.fileNotFound('a, b'),
        );
    });
});
