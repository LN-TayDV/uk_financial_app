import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {resolveI18nKey} from '../useI18n';

describe('resolveI18nKey', () => {
    it('giữ nguyên chuỗi thường', () => {
        assert.equal(resolveI18nKey('Xin chào'), 'Xin chào');
    });

    it('nhận dạng i18n(KEY) — fallback messageId khi không có nts.uk', () => {
        assert.equal(resolveI18nKey("i18n('Msg_123')"), 'Msg_123');
    });

    it('chuỗi rỗng', () => {
        assert.equal(resolveI18nKey(''), '');
        assert.equal(resolveI18nKey(undefined as never), '');
    });
});
