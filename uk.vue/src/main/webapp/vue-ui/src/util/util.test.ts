/**
 * Unit test module util
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {alwaysTrue, isIn, nextSelectionSearch, orDefault, searchArray} from './array-search';
import {compare, deepEqual, findIndex, flatArray, isNullOrEmpty, visitDfs} from './object';
import {KeyCodes} from './key-codes';

describe('searchArray', () => {
    const data = [
        {code: 'A01', name: 'Alpha'},
        {code: 'B02', name: 'Beta'},
    ];

    it('tÃ¬m kiáº¿m chá»©a chuá»—i con', () => {
        assert.equal(searchArray(data, 'alp', ['name']).length, 1);
        assert.equal(searchArray(data, 'alp', ['name'])[0]!.code, 'A01');
    });

    it('term rá»—ng â€” tráº£ vá» táº¥t cáº£', () => {
        assert.equal(searchArray(data, '', ['name']).length, 2);
    });

    it('cÃ¢y cÃ³ node con', () => {
        const tree = [{code: 'p', name: 'Parent', children: [{code: 'c', name: 'Child'}]}];
        const found = searchArray(tree as Record<string, any>[], 'child', ['name'], 'children');
        assert.equal(found.length, 1);
        assert.equal(found[0]!.code, 'c');
    });
});

describe('nextSelectionSearch', () => {
    const arr = [{id: 1}, {id: 2}, {id: 3}];

    it('pháº§n tá»­ káº¿ tiáº¿p', () => {
        assert.equal(nextSelectionSearch(1, arr, 'id'), 2);
    });

    it('cuá»‘i danh sÃ¡ch â€” quay vá» Ä‘áº§u', () => {
        assert.equal(nextSelectionSearch(3, arr, 'id'), 1);
    });

    it('chÆ°a chá»n â€” láº¥y pháº§n tá»­ Ä‘áº§u', () => {
        assert.equal(nextSelectionSearch(null, arr, 'id'), 1);
    });
});

describe('util helpers', () => {
    it('alwaysTrue / isIn / orDefault', () => {
        assert.equal(alwaysTrue(), true);
        assert.equal(isIn('a', ['a', 'b']), true);
        assert.equal(orDefault<number | undefined>(undefined, 9), 9);
        assert.equal(orDefault('x', 'default'), 'x');
    });
});

describe('isNullOrEmpty (object)', () => {
    it('null / undefined / rá»—ng', () => {
        assert.equal(isNullOrEmpty(null), true);
        assert.equal(isNullOrEmpty(''), true);
        assert.equal(isNullOrEmpty(0), false);
    });
});

describe('compare / deepEqual', () => {
    it('so sÃ¡nh object nÃ´ng', () => {
        assert.equal(compare({a: 1, b: 2}, {a: 1, b: 2}), true);
        assert.equal(compare({a: 1}, {a: 2}), false);
    });

    it('deepEqual lá»“ng nhau', () => {
        assert.equal(deepEqual({x: {y: [1]}}, {x: {y: [1]}}), true);
        assert.equal(deepEqual({x: {y: [1]}}, {x: {y: [2]}}), false);
    });

    it('deepEqual máº£ng', () => {
        assert.equal(deepEqual([1, 2], [1, 2]), true);
        assert.equal(deepEqual([1], [1, 2]), false);
    });
});

describe('findIndex', () => {
    it('tÃ¬m theo khÃ³a', () => {
        const arr = [{id: 'a'}, {id: 'b'}];
        assert.equal(findIndex(arr, 'b', 'id'), 1);
        assert.equal(findIndex(arr, 'z', 'id'), -1);
    });
});

describe('visitDfs / flatArray', () => {
    it('lÃ m pháº³ng cÃ¢y', () => {
        const tree = [
            {id: 'root', children: [{id: 'c1', children: []}, {id: 'c2', children: []}]},
        ];
        const flat = flatArray(tree, 'children');
        assert.equal(flat.length, 3);
        assert.equal(flat.map((n) => n.id).join(','), 'root,c1,c2');
    });

    it('visitDfs â€” duyá»‡t má»i node', () => {
        const visited: string[] = [];
        visitDfs({id: 'a', children: [{id: 'b', children: []}]}, (n) => visited.push(n.id), 'children');
        assert.deepEqual(visited, ['a', 'b']);
    });
});

describe('KeyCodes', () => {
    it('háº±ng sá»‘ phÃ­m chÃ­nh', () => {
        assert.equal(KeyCodes.Enter, 13);
        assert.equal(KeyCodes.Tab, 9);
        assert.equal(KeyCodes.Ctrl, 17);
    });

    it('NotValueKeys cÃ³ Tab', () => {
        assert.equal(KeyCodes.NotValueKeys.includes(9), true);
    });
});
