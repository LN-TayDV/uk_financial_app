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

    it('tìm kiếm chứa chuỗi con', () => {
        assert.equal(searchArray(data, 'alp', ['name']).length, 1);
        assert.equal(searchArray(data, 'alp', ['name'])[0]!.code, 'A01');
    });

    it('term rỗng — trả về tất cả', () => {
        assert.equal(searchArray(data, '', ['name']).length, 2);
    });

    it('cây có node con', () => {
        const tree = [{code: 'p', name: 'Parent', children: [{code: 'c', name: 'Child'}]}];
        const found = searchArray(tree as Record<string, any>[], 'child', ['name'], 'children');
        assert.equal(found.length, 1);
        assert.equal(found[0]!.code, 'c');
    });
});

describe('nextSelectionSearch', () => {
    const arr = [{id: 1}, {id: 2}, {id: 3}];

    it('phần tử kế tiếp', () => {
        assert.equal(nextSelectionSearch(1, arr, 'id'), 2);
    });

    it('cuối danh sách — quay về đầu', () => {
        assert.equal(nextSelectionSearch(3, arr, 'id'), 1);
    });

    it('chưa chọn — lấy phần tử đầu', () => {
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
    it('null / undefined / rỗng', () => {
        assert.equal(isNullOrEmpty(null), true);
        assert.equal(isNullOrEmpty(''), true);
        assert.equal(isNullOrEmpty(0), false);
    });
});

describe('compare / deepEqual', () => {
    it('so sánh object nông', () => {
        assert.equal(compare({a: 1, b: 2}, {a: 1, b: 2}), true);
        assert.equal(compare({a: 1}, {a: 2}), false);
    });

    it('deepEqual lồng nhau', () => {
        assert.equal(deepEqual({x: {y: [1]}}, {x: {y: [1]}}), true);
        assert.equal(deepEqual({x: {y: [1]}}, {x: {y: [2]}}), false);
    });

    it('deepEqual mảng', () => {
        assert.equal(deepEqual([1, 2], [1, 2]), true);
        assert.equal(deepEqual([1], [1, 2]), false);
    });
});

describe('findIndex', () => {
    it('tìm theo khóa', () => {
        const arr = [{id: 'a'}, {id: 'b'}];
        assert.equal(findIndex(arr, 'b', 'id'), 1);
        assert.equal(findIndex(arr, 'z', 'id'), -1);
    });
});

describe('visitDfs / flatArray', () => {
    it('làm phẳng cây', () => {
        const tree = [
            {id: 'root', children: [{id: 'c1', children: []}, {id: 'c2', children: []}]},
        ];
        const flat = flatArray(tree, 'children');
        assert.equal(flat.length, 3);
        assert.equal(flat.map((n) => n.id).join(','), 'root,c1,c2');
    });

    it('visitDfs — duyệt mọi node', () => {
        const visited: string[] = [];
        visitDfs({id: 'a', children: [{id: 'b', children: []}]}, (n) => visited.push(n.id), 'children');
        assert.deepEqual(visited, ['a', 'b']);
    });
});

describe('KeyCodes', () => {
    it('hằng số phím chính', () => {
        assert.equal(KeyCodes.Enter, 13);
        assert.equal(KeyCodes.Tab, 9);
        assert.equal(KeyCodes.Ctrl, 17);
    });

    it('NotValueKeys có Tab', () => {
        assert.equal(KeyCodes.NotValueKeys.includes(9), true);
    });
});
