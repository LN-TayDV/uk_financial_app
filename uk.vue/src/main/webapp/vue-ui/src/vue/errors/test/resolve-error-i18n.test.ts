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

    it('Æ°u tiÃªn messageParams â€” thay {0}', () => {
        const text = resolveErrorMessageText({
            errorCode: 'MsgB_21',
            message: '{0} káº¿t thÃºc pháº£i sau hoáº·c báº±ng ngÃ y báº¯t Ä‘áº§u.',
            messageParams: ['Ká»³'],
        });
        assert.equal(text, 'Ká»³ káº¿t thÃºc pháº£i sau hoáº·c báº±ng ngÃ y báº¯t Ä‘áº§u.');
    });

    it('nhiá»u tham sá»‘ MsgB_58', () => {
        const text = resolveErrorMessageText({
            errorCode: 'MsgB_58',
            message: '{0} pháº£i trong vÃ²ng {1} nÄƒm.',
            messageParams: ['Giai Ä‘oáº¡n', 3],
        });
        assert.equal(text, 'Giai Ä‘oáº¡n pháº£i trong vÃ²ng 3 nÄƒm.');
    });

    it('chuá»—i Ä‘Ã£ resolve â€” khÃ´ng resolve láº¡i', () => {
        const text = resolveErrorMessageText({
            errorCode: 'MsgB_21',
            message: 'Ká»³ káº¿t thÃºc pháº£i sau hoáº·c báº±ng ngÃ y báº¯t Ä‘áº§u.',
        });
        assert.equal(text, 'Ká»³ káº¿t thÃºc pháº£i sau hoáº·c báº±ng ngÃ y báº¯t Ä‘áº§u.');
    });

    it('hasUnresolvedMessagePlaceholders', () => {
        assert.equal(hasUnresolvedMessagePlaceholders('{0} pháº£i trong vÃ²ng {1} nÄƒm.'), true);
        assert.equal(hasUnresolvedMessagePlaceholders('Ká»³ káº¿t thÃºc pháº£i sau hoáº·c báº±ng ngÃ y báº¯t Ä‘áº§u.'), false);
    });
});
