import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {fmtNum, fmtPct, fmtRatio} from './fmt';

describe('fmtNum', () => {
    it('decimals=4 vá»›i giÃ¡ trá»‹ cÃ³ ~4 chá»¯ sá»‘ tháº­p phÃ¢n thá»±c â€” khÃ´ng bá»‹ lá»‡ch scale (regression)', () => {
        // TrÆ°á»›c fix: formatNumber coi '.' cá»§a String(number) nhÆ° groupSeperator vi-VN
        // vÃ  strip nÃ³, gá»™p pháº§n tháº­p phÃ¢n vÃ o pháº§n nguyÃªn -> "107.299,0000".
        assert.equal(fmtNum(10.729927007299231, 4), '10,7299');
    });

    it('decimals=3', () => {
        assert.equal(fmtNum(1.2345, 3), '1,234');
    });

    it('decimals=2/1 vá»›i pháº§n tháº­p phÃ¢n khÃ¡c 0 â€” khÃ´ng chá»‰ Ä‘Ãºng khi giÃ¡ trá»‹ lÃ  sá»‘ nguyÃªn', () => {
        assert.equal(fmtNum(10.5, 2), '10,50');
        assert.equal(fmtNum(45.6, 1), '45,6');
    });

    it('giÃ¡ trá»‹ nguyÃªn váº«n Ä‘Ãºng nhÆ° trÆ°á»›c', () => {
        assert.equal(fmtNum(45, 2), '45,00');
    });

    it('giÃ¡ trá»‹ Ã¢m', () => {
        assert.equal(fmtNum(-10.7299, 4), '-10,7299');
    });

    it('null/undefined/khÃ´ng há»£p lá»‡ -> â€”', () => {
        assert.equal(fmtNum(null, 2), 'â€”');
        assert.equal(fmtNum(undefined, 2), 'â€”');
        assert.equal(fmtNum(NaN, 2), 'â€”');
    });
});

describe('fmtRatio / fmtPct â€” decimals máº·c Ä‘á»‹nh qua fmtNum', () => {
    it('fmtRatio máº·c Ä‘á»‹nh 2 láº»', () => {
        assert.equal(fmtRatio(1.5), '1,50');
    });

    it('fmtPct máº·c Ä‘á»‹nh 1 láº», khÃ´ng nhÃ¢n 100', () => {
        assert.equal(fmtPct(12.5), '12,5%');
    });
});
