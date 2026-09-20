/**
 * Unit test module resource
 */
import assert from 'node:assert/strict';
import {beforeEach, describe, it} from 'node:test';

import {createI18nResourceApi} from './i18n-resource';
import {isResourceMessageId} from './message-id';
import {getControlName} from './get-control-name';
import {installNtsUkResourceMock} from '../test/test-harness';

function installMaps(names: Record<string, string>, messages: Record<string, string>): void {
    const g = globalThis as Record<string, unknown>;
    g.window = g;
    g.names = names;
    g.messages = messages;
}

describe('createI18nResourceApi', () => {
    beforeEach(() => {
        installMaps(
            {LABEL_A: 'NhÃ£n A', NEST: 'GiÃ¡ trá»‹ {0}'},
            {
                MsgB_1: 'ThÃ´ng bÃ¡o lá»—i',
                MsgB_2: 'TrÆ°á»ng {0} khÃ´ng há»£p lá»‡',
                msgb_3: 'KhÃ´ng phÃ¢n biá»‡t hoa thÆ°á»ng',
            },
        );
    });

    it('getText â€” tra cá»©u names', () => {
        const api = createI18nResourceApi();
        assert.equal(api.getText('LABEL_A'), 'NhÃ£n A');
        assert.equal(api.getText('MISSING'), 'MISSING');
    });

    it('getText â€” thay placeholder {0}', () => {
        const api = createI18nResourceApi();
        assert.equal(api.getText('NEST', ['X']), 'GiÃ¡ trá»‹ X');
    });

    it('getMessage â€” khÃ´ng phÃ¢n biá»‡t hoa thÆ°á»ng', () => {
        const api = createI18nResourceApi();
        assert.equal(api.getMessage('MsgB_3'), 'KhÃ´ng phÃ¢n biá»‡t hoa thÆ°á»ng');
    });

    it('getMessage â€” bá» qua báº£n chÆ°a dá»‹ch (giÃ¡ trá»‹ trÃ¹ng khÃ³a)', () => {
        installMaps({}, {Msg_999: 'Msg_999'});
        const api = createI18nResourceApi();
        assert.equal(api.getMessage('Msg_999'), 'Msg_999');
    });

    it('getTextOrMes â€” Æ°u tiÃªn messages', () => {
        installMaps({MsgB_1: 'TÃªn'}, {MsgB_1: 'ThÃ´ng bÃ¡o'});
        const api = createI18nResourceApi();
        assert.equal(api.getTextOrMes('MsgB_1'), 'ThÃ´ng bÃ¡o');
    });
});

describe('isResourceMessageId', () => {
    it('MsgB_1 â€” há»£p lá»‡', () => {
        assert.equal(isResourceMessageId('MsgB_1'), true);
    });

    it('Msg3512 â€” há»£p lá»‡ (khÃ´ng cÃ³ chá»¯ cÃ¡i giá»¯a)', () => {
        assert.equal(isResourceMessageId('Msg3512'), true);
    });

    it('MsgA_12 â€” há»£p lá»‡', () => {
        assert.equal(isResourceMessageId('MsgA_12'), true);
    });

    it('LABEL_A â€” khÃ´ng pháº£i message id', () => {
        assert.equal(isResourceMessageId('LABEL_A'), false);
    });

    it('null / rá»—ng â€” false', () => {
        assert.equal(isResourceMessageId(null), false);
        assert.equal(isResourceMessageId(''), false);
    });
});

describe('getControlName', () => {
    beforeEach(() => {
        installNtsUkResourceMock({CMN001: 'NhÃ£n chung', PARAM: 'Tham sá»‘'});
    });

    it('literal â€” giá»¯ nguyÃªn', () => {
        assert.equal(getControlName('Chá»¯ cá»‘ Ä‘á»‹nh'), 'Chá»¯ cá»‘ Ä‘á»‹nh');
    });

    it('#{Code} â€” tra cá»©u i18n', () => {
        assert.equal(getControlName('#{CMN001}'), 'NhÃ£n chung');
    });

    it('#{Code,param} â€” tham sá»‘ lá»“ng', () => {
        assert.equal(getControlName('#{CMN001,PARAM}'), 'NhÃ£n chung');
    });

    it('chuá»—i rá»—ng', () => {
        assert.equal(getControlName(''), '');
    });
});
