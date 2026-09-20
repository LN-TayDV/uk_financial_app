/**
 * Unit test module text
 */
import assert from 'node:assert/strict';
import {beforeEach, describe, it} from 'node:test';

import {viLocale} from '../locale/vi';
import {writeConstraint} from '../view-context';
import {resetViewContext} from '../test/test-harness';
import {getCharType, getCharTypeByType} from './char-type';
import {
    allHalf,
    allHalfAlphanumeric,
    allHalfNumeric,
    anyChar,
    workplaceCode,
} from './char-validators';
import {countHalf, isNullOrEmpty as countHalfIsEmpty} from './count-half';
import {
    hiraganaToKatakana,
    katakanaToHiragana,
    toOneByteAlphaNumberic,
    toTwoByteAlphaNumberic,
} from './kana';
import {limitText} from './limit-text';
import {
    charPadding,
    formatCode,
    formatMsg,
    padEnd,
    padStart,
    removeFromEnd,
    removeFromStart,
    replaceAll,
    reverseDirection,
    splitOrPadRight,
    toLowerCaseFirst,
    toUpperCase,
    toUpperCaseFirst,
} from './string-ops';

describe('getCharTypeByType', () => {
    it('AlphaNumeric', () => {
        const ct = getCharTypeByType('AlphaNumeric');
        assert.equal(ct.viewName, viLocale.constraint.alphaNumeric);
        assert.equal(ct.validate('ABC').isValid, true);
        assert.equal(ct.validate('あ').isValid, false);
    });

    it('Any — cho phép mọi ký tự', () => {
        assert.equal(getCharTypeByType('Any').validate('あい').isValid, true);
    });
});

describe('getCharType', () => {
    beforeEach(() => resetViewContext());

    it('constraint — giải CharType', () => {
        writeConstraint('CODE1', {itemCode: 'CODE1', charType: 'Numeric'});
        const ct = getCharType('CODE1');
        assert.equal(ct?.viewName, viLocale.constraint.numeric);
    });
});

describe('char-validators', () => {
    it('anyChar — luôn hợp lệ', () => {
        assert.equal(anyChar('あい').probe, true);
        assert.equal(anyChar('').probe, true);
    });

    it('allHalfNumeric — chỉ chữ số nửa width', () => {
        assert.equal(allHalfNumeric('123').probe, true);
        assert.equal(allHalfNumeric('12a').probe, false);
    });

    it('allHalfAlphanumeric', () => {
        assert.equal(allHalfAlphanumeric('Abc09').probe, true);
        assert.equal(allHalfAlphanumeric('あ').probe, false);
    });

    it('allHalf — đếm half-width', () => {
        assert.equal(allHalf('abc').probe, true);
        assert.equal(allHalf('あ').probe, false);
    });

    it('workplaceCode — mã 1–10 ký tự', () => {
        assert.equal(workplaceCode('A1_b').probe, true);
        assert.equal(workplaceCode('').probe, false);
    });
});

describe('countHalf', () => {
    it('nửa chiều = 1, toàn chiều = 2', () => {
        assert.equal(countHalf('abc'), 3);
        assert.equal(countHalf('あ'), 2);
        assert.equal(countHalf('aあ'), 3);
    });

    it('isNullOrEmpty', () => {
        assert.equal(countHalfIsEmpty(null), true);
        assert.equal(countHalfIsEmpty('x'), false);
    });
});

describe('kana conversion', () => {
    it('hiragana → katakana', () => {
        assert.equal(hiraganaToKatakana('あい'), 'アイ');
    });

    it('katakana → hiragana', () => {
        assert.equal(katakanaToHiragana('アイ'), 'あい');
    });

    it('full-width → nửa chiều', () => {
        assert.equal(toOneByteAlphaNumberic('ＡＢ'), 'AB');
    });

    it('nửa chiều → full-width', () => {
        assert.equal(toTwoByteAlphaNumberic('AB'), 'ＡＢ');
    });
});

describe('limitText', () => {
    it('cắt theo độ rộng half-width', () => {
        assert.equal(limitText('abcdef', 3), 'abc');
    });

    it('ký tự full-width đếm 2', () => {
        assert.equal(limitText('あい', 3), 'あ');
        assert.equal(limitText('あい', 4), 'あい');
    });
});

describe('padStart / padEnd', () => {
    it('pad trái', () => {
        assert.equal(padStart('1', '0', 3), '001');
    });

    it('pad phải', () => {
        assert.equal(padEnd('a', ' ', 4), 'a   ');
    });
});

describe('string-ops', () => {
    it('charPadding / formatCode', () => {
        assert.equal(charPadding('x', '0', true, 3), '00x');
        assert.equal(formatCode('12', 'left', '0', 4), '0012');
    });

    it('replaceAll / removeFromStart / removeFromEnd', () => {
        assert.equal(replaceAll('a-b-a', 'a', 'z'), 'z-b-z');
        assert.equal(removeFromStart('00012', '0'), '12');
        assert.equal(removeFromEnd('12000', '0'), '12');
    });

    it('formatMsg', () => {
        assert.equal(formatMsg('{a}-{b}', 'X', 'Y'), 'X-Y');
        assert.equal(formatMsg('{name}:{id}', {name: 'A', id: '1'}), 'A:1');
    });

    it('case / direction', () => {
        assert.equal(toLowerCaseFirst('Hello'), 'hello');
        assert.equal(toUpperCaseFirst('hello'), 'Hello');
        assert.equal(toUpperCase('abc'), 'ABC');
        assert.equal(reverseDirection('left'), 'right');
    });

    it('splitOrPadRight', () => {
        assert.equal(splitOrPadRight('ab', 4, '_'), 'ab__');
        assert.equal(splitOrPadRight('abcdef', 3), 'abc');
    });
});
