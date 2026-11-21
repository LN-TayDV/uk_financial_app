import assert from 'node:assert/strict';
import {beforeEach, describe, it} from 'node:test';

import {createI18nResourceApi} from '../../../resource/i18n-resource';
import {installMinimalDom} from '../../../test/test-harness';
import {hasUnresolvedMessagePlaceholders, resolveErrorMessageText} from '../resolve-error-i18n';

describe('resolveErrorMessageText', () => {
    beforeEach(() => {
        installMinimalDom();
        const api = createI18nResourceApi();
        (globalThis as { nts?: { uk: { resource: unknown } } }).nts = {
            uk: {resource: api},
        };
    });

    it('ưu tiên messageParams — thay {0}', () => {
        const text = resolveErrorMessageText({
            errorCode: 'MsgB_21',
            message: '{0} kết thúc phải sau hoặc bằng ngày bắt đầu.',
            messageParams: ['Kỳ'],
        });
        assert.equal(text, 'Kỳ kết thúc phải sau hoặc bằng ngày bắt đầu.');
    });

    it('nhiều tham số MsgB_58', () => {
        const text = resolveErrorMessageText({
            errorCode: 'MsgB_58',
            message: '{0} phải trọng vòng {1} năm.',
            messageParams: ['Giai đoạn', 3],
        });
        assert.equal(text, 'Giai đoạn phải trọng vòng 3 năm.');
    });

    it('chuỗi đã resolve — không resolve lại', () => {
        const text = resolveErrorMessageText({
            errorCode: 'MsgB_21',
            message: 'Kỳ kết thúc phải sau hoặc bằng ngày bắt đầu.',
        });
        assert.equal(text, 'Kỳ kết thúc phải sau hoặc bằng ngày bắt đầu.');
    });

    it('hasUnresolvedMessagePlaceholders', () => {
        assert.equal(hasUnresolvedMessagePlaceholders('{0} phải trọng vòng {1} năm.'), true);
        assert.equal(hasUnresolvedMessagePlaceholders('Kỳ kết thúc phải sau hoặc bằng ngày bắt đầu.'), false);
    });
});
