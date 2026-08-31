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
            {LABEL_A: 'Nhãn A', NEST: 'Giá trị {0}'},
            {
                MsgB_1: 'Thông báo lỗi',
                MsgB_2: 'Trường {0} không hợp lệ',
                msgb_3: 'Không phân biệt hoa thường',
            },
        );
    });

    it('getText — tra cứu names', () => {
        const api = createI18nResourceApi();
        assert.equal(api.getText('LABEL_A'), 'Nhãn A');
        assert.equal(api.getText('MISSING'), 'MISSING');
    });

    it('getText — thay placeholder {0}', () => {
        const api = createI18nResourceApi();
        assert.equal(api.getText('NEST', ['X']), 'Giá trị X');
    });

    it('getMessage — không phân biệt hoa thường', () => {
        const api = createI18nResourceApi();
        assert.equal(api.getMessage('MsgB_3'), 'Không phân biệt hoa thường');
    });

    it('getMessage — bỏ qua bản chưa dịch (giá trị trùng khóa)', () => {
        installMaps({}, {Msg_999: 'Msg_999'});
        const api = createI18nResourceApi();
        assert.equal(api.getMessage('Msg_999'), 'Msg_999');
    });

    it('getTextOrMes — ưu tiên messages', () => {
        installMaps({MsgB_1: 'Tên'}, {MsgB_1: 'Thông báo'});
        const api = createI18nResourceApi();
        assert.equal(api.getTextOrMes('MsgB_1'), 'Thông báo');
    });
});

describe('isResourceMessageId', () => {
    it('MsgB_1 — hợp lệ', () => {
        assert.equal(isResourceMessageId('MsgB_1'), true);
    });

    it('Msg3512 — hợp lệ (không có chữ cái giữa)', () => {
        assert.equal(isResourceMessageId('Msg3512'), true);
    });

    it('MsgA_12 — hợp lệ', () => {
        assert.equal(isResourceMessageId('MsgA_12'), true);
    });

    it('LABEL_A — không phải message id', () => {
        assert.equal(isResourceMessageId('LABEL_A'), false);
    });

    it('null / rỗng — false', () => {
        assert.equal(isResourceMessageId(null), false);
        assert.equal(isResourceMessageId(''), false);
    });
});

describe('getControlName', () => {
    beforeEach(() => {
        installNtsUkResourceMock({CMN001: 'Nhãn chung', PARAM: 'Tham số'});
    });

    it('literal — giữ nguyên', () => {
        assert.equal(getControlName('Chữ cố định'), 'Chữ cố định');
    });

    it('#{Code} — tra cứu i18n', () => {
        assert.equal(getControlName('#{CMN001}'), 'Nhãn chung');
    });

    it('#{Code,param} — tham số lồng', () => {
        assert.equal(getControlName('#{CMN001,PARAM}'), 'Nhãn chung');
    });

    it('chuỗi rỗng', () => {
        assert.equal(getControlName(''), '');
    });
});
