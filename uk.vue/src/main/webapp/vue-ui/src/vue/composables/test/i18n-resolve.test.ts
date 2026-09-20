import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {resolveI18nKey} from '../useI18n';

describe('resolveI18nKey', () => {
    it('giá»¯ nguyÃªn chuá»—i thÆ°á»ng', () => {
        assert.equal(resolveI18nKey('Xin chÃ o'), 'Xin chÃ o');
    });

    it('nháº­n dáº¡ng i18n(KEY) â€” fallback messageId khi khÃ´ng cÃ³ nts.uk', () => {
        assert.equal(resolveI18nKey("i18n('Msg_123')"), 'Msg_123');
    });

    it('chuá»—i rá»—ng', () => {
        assert.equal(resolveI18nKey(''), '');
        assert.equal(resolveI18nKey(undefined as never), '');
    });
});
