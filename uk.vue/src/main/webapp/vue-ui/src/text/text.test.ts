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
        assert.equal(ct.validate('ã‚').isValid, false);
    });

    it('Any â€” cho phÃ©p má»i kÃ½ tá»±', () => {
        assert.equal(getCharTypeByType('Any').validate('ã‚ã„').isValid, true);
    });
});

describe('getCharType', () => {
    beforeEach(() => resetViewContext());

    it('constraint â€” giáº£i CharType', () => {
        writeConstraint('CODE1', {itemCode: 'CODE1', charType: 'Numeric'});
        const ct = getCharType('CODE1');
        assert.equal(ct?.viewName, viLocale.constraint.numeric);
    });
});

describe('char-validators', () => {
    it('anyChar â€” luÃ´n há»£p lá»‡', () => {
        assert.equal(anyChar('ã‚ã„').probe, true);
        assert.equal(anyChar('').probe, true);
    });

    it('allHalfNumeric â€” chá»‰ chá»¯ sá»‘ ná»­a width', () => {
        assert.equal(allHalfNumeric('123').probe, true);
        assert.equal(allHalfNumeric('12a').probe, false);
    });

    it('allHalfAlphanumeric', () => {
        assert.equal(allHalfAlphanumeric('Abc09').probe, true);
        assert.equal(allHalfAlphanumeric('ã‚').probe, false);
    });

    it('allHalf â€” Ä‘áº¿m half-width', () => {
        assert.equal(allHalf('abc').probe, true);
        assert.equal(allHalf('ã‚').probe, false);
    });

    it('workplaceCode â€” mÃ£ 1â€“10 kÃ½ tá»±', () => {
        assert.equal(workplaceCode('A1_b').probe, true);
        assert.equal(workplaceCode('').probe, false);
    });
});

describe('countHalf', () => {
    it('ná»­a chiá»u = 1, toÃ n chiá»u = 2', () => {
        assert.equal(countHalf('abc'), 3);
        assert.equal(countHalf('ã‚'), 2);
        assert.equal(countHalf('aã‚'), 3);
    });

    it('isNullOrEmpty', () => {
        assert.equal(countHalfIsEmpty(null), true);
        assert.equal(countHalfIsEmpty('x'), false);
    });
});

describe('kana conversion', () => {
    it('hiragana â†’ katakana', () => {
        assert.equal(hiraganaToKatakana('ã‚ã„'), 'ã‚¢ã‚¤');
    });

    it('katakana â†’ hiragana', () => {
        assert.equal(katakanaToHiragana('ã‚¢ã‚¤'), 'ã‚ã„');
    });

    it('full-width â†’ ná»­a chiá»u', () => {
        assert.equal(toOneByteAlphaNumberic('ï¼¡ï¼¢'), 'AB');
    });

    it('ná»­a chiá»u â†’ full-width', () => {
        assert.equal(toTwoByteAlphaNumberic('AB'), 'ï¼¡ï¼¢');
    });
});

describe('limitText', () => {
    it('cáº¯t theo Ä‘á»™ rá»™ng half-width', () => {
        assert.equal(limitText('abcdef', 3), 'abc');
    });

    it('kÃ½ tá»± full-width Ä‘áº¿m 2', () => {
        assert.equal(limitText('ã‚ã„', 3), 'ã‚');
        assert.equal(limitText('ã‚ã„', 4), 'ã‚ã„');
    });
});

describe('padStart / padEnd', () => {
    it('pad trÃ¡i', () => {
        assert.equal(padStart('1', '0', 3), '001');
    });

    it('pad pháº£i', () => {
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
